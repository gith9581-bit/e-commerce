'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

interface OrderItem {
  productId: string;
  productName: string;
  price: number;
  quantity: number;
}

interface Order {
  _id: string;
  customerName: string;
  customerPhone: string;
  email?: string;
  items: OrderItem[];
  totalPrice: number;
  status: 'pending' | 'completed' | 'cancelled';
  createdAt: string;
}

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'all' | 'pending' | 'completed' | 'cancelled'>('all');

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await fetch('/api/orders');
        if (res.ok) {
          const data = await res.json();
          setOrders(data);
        }
      } catch (error) {
        console.error('Buyurtmalarni olishda xato:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  const handleStatusChange = async (orderId: string, newStatus: string) => {
    try {
      const res = await fetch(`/api/orders/${orderId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      });

      if (res.ok) {
        setOrders(orders.map(o => o._id === orderId ? { ...o, status: newStatus as any } : o));
      }
    } catch (error) {
      console.error('Statusni o\'zgartirishda xato:', error);
    }
  };

  const handleDelete = async (orderId: string) => {
    if (!confirm('Buyurtmani o\'chirishni tasdiqlaysizmi?')) return;

    try {
      const res = await fetch(`/api/orders/${orderId}`, {
        method: 'DELETE',
      });

      if (res.ok) {
        setOrders(orders.filter(o => o._id !== orderId));
      }
    } catch (error) {
      console.error('Buyurtmani o\'chirishda xato:', error);
    }
  };

  const filteredOrders = filter === 'all' ? orders : orders.filter(o => o.status === filter);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'pending':
        return 'Kutilmoqda';
      case 'completed':
        return 'Yakunlandi';
      case 'cancelled':
        return 'Bekor qilindi';
      default:
        return status;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-50 to-indigo-100 p-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800">📦 Buyurtmalar</h1>
          <Link
            href="/admin"
            className="bg-gray-500 hover:bg-gray-600 text-white font-bold py-2 px-4 rounded-lg transition"
          >
            ← Admin Panelga qaytish
          </Link>
        </div>

        {/* Filter Buttons */}
        <div className="mb-6 flex gap-2 flex-wrap">
          <button
            onClick={() => setFilter('all')}
            className={`px-4 py-2 rounded-lg font-semibold transition ${
              filter === 'all'
                ? 'bg-indigo-600 text-white'
                : 'bg-white text-gray-800 border-2 border-gray-300'
            }`}
          >
            Barchasi ({orders.length})
          </button>
          <button
            onClick={() => setFilter('pending')}
            className={`px-4 py-2 rounded-lg font-semibold transition ${
              filter === 'pending'
                ? 'bg-yellow-500 text-white'
                : 'bg-white text-gray-800 border-2 border-gray-300'
            }`}
          >
            Kutilmoqda ({orders.filter(o => o.status === 'pending').length})
          </button>
          <button
            onClick={() => setFilter('completed')}
            className={`px-4 py-2 rounded-lg font-semibold transition ${
              filter === 'completed'
                ? 'bg-green-500 text-white'
                : 'bg-white text-gray-800 border-2 border-gray-300'
            }`}
          >
            Yakunlandi ({orders.filter(o => o.status === 'completed').length})
          </button>
          <button
            onClick={() => setFilter('cancelled')}
            className={`px-4 py-2 rounded-lg font-semibold transition ${
              filter === 'cancelled'
                ? 'bg-red-500 text-white'
                : 'bg-white text-gray-800 border-2 border-gray-300'
            }`}
          >
            Bekor qilindi ({orders.filter(o => o.status === 'cancelled').length})
          </button>
        </div>

        {/* Orders Table */}
        <div className="bg-white rounded-lg shadow-xl overflow-hidden">
          {loading ? (
            <div className="p-8 text-center text-gray-600">Yuklanyapti...</div>
          ) : filteredOrders.length === 0 ? (
            <div className="p-8 text-center text-gray-600">Buyurtma topilmadi</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-800 text-white">
                  <tr>
                    <th className="px-6 py-4 text-left font-semibold">Buyurtma ID</th>
                    <th className="px-6 py-4 text-left font-semibold">Mijoz</th>
                    <th className="px-6 py-4 text-left font-semibold">Telefon</th>
                    <th className="px-6 py-4 text-left font-semibold">Mahsulotlar</th>
                    <th className="px-6 py-4 text-left font-semibold">Summa</th>
                    <th className="px-6 py-4 text-left font-semibold">Status</th>
                    <th className="px-6 py-4 text-left font-semibold">Sana</th>
                    <th className="px-6 py-4 text-left font-semibold">Harakatlar</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {filteredOrders.map((order) => (
                    <tr key={order._id} className="hover:bg-gray-50 transition">
                      <td className="px-6 py-4 font-mono text-sm text-gray-600">
                        {order._id.substring(0, 8)}...
                      </td>
                      <td className="px-6 py-4 font-semibold text-gray-800">{order.customerName}</td>
                      <td className="px-6 py-4 text-gray-600">{order.customerPhone}</td>
                      <td className="px-6 py-4">
                        <div className="text-sm">
                          {order.items.map((item, idx) => (
                            <div key={idx} className="text-gray-700">
                              {item.productName} x{item.quantity}
                            </div>
                          ))}
                        </div>
                      </td>
                      <td className="px-6 py-4 font-bold text-indigo-600">
                        {order.totalPrice.toLocaleString('uz-UZ')} so'm
                      </td>
                      <td className="px-6 py-4">
                        <select
                          value={order.status}
                          onChange={(e) => handleStatusChange(order._id, e.target.value)}
                          className={`px-3 py-1 rounded-lg font-semibold cursor-pointer border-0 text-gray-900 ${getStatusColor(
                            order.status
                          )}`}
                        >
                          <option value="pending">Kutilmoqda</option>
                          <option value="completed">Yakunlandi</option>
                          <option value="cancelled">Bekor qilindi</option>
                        </select>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">
                        {new Date(order.createdAt).toLocaleDateString('uz-UZ')}
                      </td>
                      <td className="px-6 py-4">
                        <button
                          onClick={() => handleDelete(order._id)}
                          className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg transition"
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
        </div>
      </div>
    </div>
  );
}
