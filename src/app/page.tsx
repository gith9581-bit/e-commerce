'use client';

import { FormEvent, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function HomePage() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    
    if (!name.trim() || !phone.trim()) {
      alert('Iltimos, ism va telefon raqamini kiriting!');
      return;
    }

    setLoading(true);
    router.push(
      `/products?name=${encodeURIComponent(name)}&phone=${encodeURIComponent(phone)}`
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-indigo-600 to-purple-600 px-8 py-12 text-center">
            <h1 className="text-4xl font-bold text-white mb-2">Do'konimiz</h1>
            <p className="text-indigo-100 text-lg">Eng yaxshi mahsulotlar</p>
          </div>

          {/* Form */}
          <div className="p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-gray-700 font-semibold mb-3 text-lg">
                  Ismingizni kiriting
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Masalan: Ali Karimov"
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition text-gray-900 placeholder-gray-500"
                  disabled={loading}
                />
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-3 text-lg">
                  Telefon raqamingizni kiriting
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+998 (XX) XXX-XX-XX"
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition text-gray-900 placeholder-gray-500"
                  disabled={loading}
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 disabled:from-gray-400 disabled:to-gray-400 text-white font-bold py-3 rounded-lg transition duration-200 text-lg shadow-lg"
              >
                {loading ? 'Yuklanyapti...' : 'Do\'konni Ochish'}
              </button>
            </form>

            {/* Admin Link - Maxfiy */}
            <div className="mt-8 pt-8 border-t border-gray-200 text-center hidden">
              <p className="text-gray-600 mb-3">Admin panelga kirish?</p>
              <Link
                href="/admin/login"
                className="inline-block bg-gray-800 hover:bg-gray-900 text-white font-bold py-2 px-6 rounded-lg transition duration-200"
              >
                Admin Panel
              </Link>
            </div>
          </div>

          {/* Footer */}
          <div className="bg-gray-50 px-8 py-6 text-center border-t border-gray-200">
            <p className="text-gray-600 text-sm">
              📱 Instagram: @ourshop
            </p>
            <p className="text-gray-600 text-sm mt-2">
              ☎️ +998 (XX) XXX-XX-XX
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
