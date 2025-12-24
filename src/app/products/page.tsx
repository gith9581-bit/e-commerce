'use client';

import { useEffect, useState, Suspense } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';

interface Product {
  _id: string;
  name: string;
  price: number;
  image: string;
  category: string;
  description: string;
}

function ProductsContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [customerInfo, setCustomerInfo] = useState<{ name: string; phone: string } | null>(null);
  const [cart, setCart] = useState<{ [key: string]: number }>({});

  useEffect(() => {
    const name = searchParams.get('name');
    const phone = searchParams.get('phone');
    
    if (name && phone) {
      setCustomerInfo({ name, phone });
      localStorage.setItem('customerInfo', JSON.stringify({ name, phone }));
    } else {
      const saved = localStorage.getItem('customerInfo');
      if (saved) {
        setCustomerInfo(JSON.parse(saved));
      }
    }
  }, [searchParams]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch('/api/products');
        if (res.ok) {
          const data = await res.json();
          setProducts(data);
        }
      } catch (error) {
        console.error('Mahsulotlarni olishda xato:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const handleAddToCart = (productId: string) => {
    setCart({
      ...cart,
      [productId]: (cart[productId] || 0) + 1,
    });
  };

  const handleRemoveFromCart = (productId: string) => {
    const newCart = { ...cart };
    if (newCart[productId] > 1) {
      newCart[productId]--;
    } else {
      delete newCart[productId];
    }
    setCart(newCart);
  };

  const getCartCount = () => {
    return Object.values(cart).reduce((a, b) => a + b, 0);
  };

  const getTotalPrice = () => {
    return products
      .filter((p) => cart[p._id])
      .reduce((total, p) => total + p.price * (cart[p._id] || 0), 0);
  };

  if (!customerInfo) {
    return (
      <div className="min-h-screen bg-gradient-to-r from-blue-50 to-indigo-100 flex items-center justify-center p-4">
        <div className="bg-white rounded-lg shadow-xl p-8 max-w-md w-full">
          <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center">
            Do'konimizga xush kelibsiz!
          </h1>
          <p className="text-gray-600 mb-6 text-center">
            Mahsulotlarni ko'rish uchun iltimos ismingiz va telefon raqamingizni kiriting
          </p>
          <Link
            href="/"
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 rounded-lg text-center block transition duration-200"
          >
            ← Bosh sahifaga qaytish
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 py-6 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">Do'konimiz</h1>
            <p className="text-gray-600">
              Xush kelibsiz, <strong>{customerInfo.name}</strong>!
            </p>
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-600">Savatdagi mahsulotlar: <strong>{getCartCount()}</strong></p>
            <p className="text-lg font-bold text-indigo-600">
              Jami: {getTotalPrice().toLocaleString('uz-UZ')} so'm
            </p>
          </div>
        </div>
      </header>

      {/* Products Section */}
      <main className="max-w-7xl mx-auto px-4 py-12">
        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
            <p className="mt-4 text-gray-600">Mahsulotlar yuklanyapti...</p>
          </div>
        ) : products.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-lg">
            <p className="text-gray-500 text-lg">Mahsulotlar mavjud emas</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              <div
                key={product._id}
                className="bg-white rounded-lg shadow-md hover:shadow-xl transition duration-300 overflow-hidden"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-48 object-cover"
                />
                <div className="p-4">
                  <h3 className="text-lg font-semibold text-gray-800 mb-2 line-clamp-2">
                    {product.name}
                  </h3>
                  <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                    {product.description}
                  </p>
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-xl font-bold text-indigo-600">
                      {product.price.toLocaleString('uz-UZ')} so'm
                    </span>
                    <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">
                      {product.category}
                    </span>
                  </div>

                  {cart[product._id] ? (
                    <div className="flex items-center gap-2 bg-gray-100 rounded-lg p-2">
                      <button
                        onClick={() => handleRemoveFromCart(product._id)}
                        className="flex-1 bg-red-500 hover:bg-red-600 text-white font-bold py-1 rounded transition"
                      >
                        −
                      </button>
                      <span className="flex-1 text-center font-bold text-gray-800">
                        {cart[product._id]}
                      </span>
                      <button
                        onClick={() => handleAddToCart(product._id)}
                        className="flex-1 bg-green-500 hover:bg-green-600 text-white font-bold py-1 rounded transition"
                      >
                        +
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => handleAddToCart(product._id)}
                      className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 rounded-lg transition duration-200"
                    >
                      Savatga qo'shish
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* Checkout Section */}
      <footer className="bg-white border-t-2 border-gray-200 mt-12">
        <div className="max-w-7xl mx-auto px-4 py-8 flex justify-between items-center">
          <Link
            href="/"
            className="bg-gray-500 hover:bg-gray-600 text-white font-bold py-2 px-6 rounded-lg transition duration-200"
          >
            ← Bosh sahifaga qaytish
          </Link>
          {getCartCount() > 0 && (
            <button
              onClick={() => router.push(`/checkout?name=${encodeURIComponent(customerInfo.name)}&phone=${encodeURIComponent(customerInfo.phone)}&cart=${encodeURIComponent(JSON.stringify(cart))}`)}
              className="bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-8 rounded-lg transition duration-200 text-lg"
            >
              Buyurtma Qilish ({getCartCount()} mahsulot)
            </button>
          )}
        </div>
      </footer>
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center"><div>Yuklanyapti...</div></div>}>
      <ProductsContent />
    </Suspense>
  );
}
