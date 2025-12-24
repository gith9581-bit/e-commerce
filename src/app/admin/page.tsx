'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

interface Product {
  _id: string;
  name: string;
  price: number;
  stock: number;
  category: string;
}

export default function AdminDashboard() {
  const router = useRouter();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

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

  const handleDelete = async (id: string) => {
    if (window.confirm('Ushbu mahsulotni o\'chirishga ishonchingiz komilmi?')) {
      try {
        const res = await fetch(`/api/products/${id}`, {
          method: 'DELETE',
        });
        if (res.ok) {
          setProducts(products.filter((p) => p._id !== id));
          alert('Mahsulot o\'chirildi');
        }
      } catch (error) {
        console.error('Mahsulotni o\'chirishda xato:', error);
      }
    }
  };

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/admin/login');
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-50 to-indigo-100 p-8">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white rounded-lg shadow-xl p-8">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-4xl font-bold text-gray-800">Admin Panel</h1>
            <div className="flex gap-4">
              <Link
                href="/admin/orders"
                className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-6 rounded-lg transition duration-200"
              >
                📦 Buyurtmalar
              </Link>
              <Link
                href="/admin/add-product"
                className="bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-6 rounded-lg transition duration-200"
              >
                + Yangi Mahsulot
              </Link>
              <button
                onClick={handleLogout}
                className="bg-red-500 hover:bg-red-600 text-white font-bold py-3 px-6 rounded-lg transition duration-200"
              >
                Chiqish
              </button>
            </div>
          </div>

          {loading ? (
            <div className="text-center py-12">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
              <p className="mt-4 text-gray-600">Yuklanyapti...</p>
            </div>
          ) : (
            <>
              {products.length === 0 ? (
                <div className="text-center py-12 bg-gray-50 rounded-lg">
                  <p className="text-gray-500 text-lg">Mahsulotlar mavjud emas</p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse">
                    <thead>
                      <tr className="bg-gray-100 border-b-2 border-gray-300">
                        <th className="px-6 py-3 text-left text-gray-700 font-semibold">Nomi</th>
                        <th className="px-6 py-3 text-left text-gray-700 font-semibold">Narx</th>
                        <th className="px-6 py-3 text-left text-gray-700 font-semibold">Soni</th>
                        <th className="px-6 py-3 text-left text-gray-700 font-semibold">Kategoriya</th>
                        <th className="px-6 py-3 text-center text-gray-700 font-semibold">Amallar</th>
                      </tr>
                    </thead>
                    <tbody>
                      {products.map((product) => (
                        <tr key={product._id} className="border-b border-gray-200 hover:bg-gray-50">
                          <td className="px-6 py-4 text-gray-800">{product.name}</td>
                          <td className="px-6 py-4 text-gray-800">{product.price} so'm</td>
                          <td className="px-6 py-4 text-gray-800">{product.stock}</td>
                          <td className="px-6 py-4 text-gray-800">{product.category}</td>
                          <td className="px-6 py-4 text-center space-x-2">
                            <Link
                              href={`/admin/edit-product/${product._id}`}
                              className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded inline-block transition duration-200"
                            >
                              Tahrirlash
                            </Link>
                            <button
                              onClick={() => handleDelete(product._id)}
                              className="bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded transition duration-200"
                            >
                              O'chirish
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </>
          )}

          <Link
            href="/"
            className="mt-8 inline-block bg-gray-500 hover:bg-gray-600 text-white font-bold py-2 px-6 rounded transition duration-200"
          >
            ← Asosiy sahifaga qaytish
          </Link>
        </div>
      </div>
    </div>
  );
}
