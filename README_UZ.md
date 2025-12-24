# E-Commerce Website - Setup and Usage Guide

## 📋 Proyekt Haqida

Bu loyiha **Next.js**, **MongoDB**, va **TypeScript** bilan yaratilgan to'liq e-commerce veb-saytdir.

**Asosiy xususiyatlar:**
- 🛒 Mahsulotlarni ko'rish va savatga qo'shish
- 👤 Telefon va ism bilan kirish (hisob yaratish kerak emas)
- 📦 Buyurtma yaratish va ko'rish
- 🔐 Admin panel - Mahsulot CRUD operatsiyalari
- 💾 MongoDB database integratsiyasi
- 📱 Responsive Tailwind CSS dizayn

---

## 🚀 Boshlang'ich O'rnatish

### 1️⃣ MongoDB Tayyorlash

**Variant A: Mahalliy MongoDB**
```bash
# MongoDB serverini install qiling va ishga tushiring
# Windows: https://docs.mongodb.com/manual/tutorial/install-mongodb-on-windows/
mongod
```

**Variant B: Cloud MongoDB (Atlas)**
1. https://www.mongodb.com/cloud/atlas ga o'ting
2. Hisob oching va cluster yarating
3. Connection string nusxalab `.env.local` ga qo'ying

### 2️⃣ Environment Sozlamasi

`.env.local` faylini edit qiling:
```
MONGODB_URI=mongodb://localhost:27017/ecommerce
```

### 3️⃣ Paketlarni O'rnatish

```bash
cd ecommerce-store
npm install
```

### 4️⃣ Development Serverini Ishga Tushirish

```bash
npm run dev
```

Serverda kirish: **http://localhost:3000**

---

## 📱 Veb-saytdan Foydalanish

### 🏠 Bosh Sahifa (http://localhost:3000)
- Ismingizni va telefon raqamingizni kiriting
- "Do'konni Ochish" tugmasini bosing

### 🛍️ Mahsulotlar Sahifasi (/products)
- Barcha mahsulotlarni ko'rishingiz mumkin
- Har bir mahsulotga **Savatga qo'shish** tugmasi bor
- Quantity ++ va -- qilish mumkin

### 🛒 Buyurtma Qilish (/checkout)
- Savatdagi mahsulotlarni ko'rib chiqing
- Jami narxni hisoblang
- "Buyurtmani Tasdiqlash" tugmasini bosing
- **Buyurtma ID** sizga beriladi

### 🔧 Admin Panel (/admin)
- **Barcha mahsulotlar** ro'yxati
- ✏️ **Tahrirlash** - Mahsulot detallarini o'zgartirish
- 🗑️ **O'chirish** - Mahsulotni o'chirish
- ➕ **Yangi Mahsulot** - Yangi mahsulot qo'shish

---

## 📂 Proyekt Struktura

```
ecommerce-store/
├── src/
│   ├── app/
│   │   ├── page.tsx              # Bosh sahifa (kirish)
│   │   ├── layout.tsx             # Global layout
│   │   ├── admin/                 # Admin panel
│   │   │   ├── page.tsx           # Mahsulotlar ro'yxati
│   │   │   ├── add-product/       # Yangi mahsulot
│   │   │   └── edit-product/      # Tahrirlash
│   │   ├── products/              # Mahsulotlar
│   │   │   └── page.tsx           # Mahsulotlar katalogi
│   │   ├── checkout/              # Buyurtma
│   │   │   └── page.tsx           # Buyurtma tasdiq
│   │   └── api/                   # API Routes
│   │       ├── products/          # Product CRUD
│   │       └── orders/            # Order CRUD
│   ├── lib/
│   │   └── mongodb.ts             # MongoDB ulanish
│   ├── models/
│   │   ├── Product.ts             # Mahsulot modeli
│   │   └── Order.ts               # Buyurtma modeli
│   └── styles/
│       └── globals.css            # Global CSS
├── .env.local                     # Environment variables
├── package.json
└── next.config.js

```

---

## 🔌 API Endpoints

### Mahsulotlar
- `GET /api/products` - Barcha mahsulotlar
- `POST /api/products` - Yangi mahsulot yaratish
- `GET /api/products/[id]` - Bitta mahsulot
- `PUT /api/products/[id]` - Mahsulotni o'zgartirish
- `DELETE /api/products/[id]` - Mahsulotni o'chirish

### Buyurtmalar
- `GET /api/orders` - Barcha buyurtmalar
- `POST /api/orders` - Yangi buyurtma yaratish
- `GET /api/orders/[id]` - Bitta buyurtma
- `PUT /api/orders/[id]` - Buyurtma statusini o'zgartirish
- `DELETE /api/orders/[id]` - Buyurtmani o'chirish

---

## 🧪 Test Mahsulot Qo'shish

Admin panelida:
```
Nomi: iPhone 15
Tavsif: Eng eng eng yangi iPhone
Narx: 15000000
Kategoriya: Elektronika
Soni: 5
Rasm URL: https://via.placeholder.com/300x300?text=iPhone15
```

---

## 🌐 Instagram Linki

Instagram bio da qo'yish uchun link:
```
https://yourdomain.com/products?name=CUSTOMER_NAME&phone=PHONE_NUMBER
```

Misol:
```
https://myshop.com/products?name=Dilshoda&phone=%2B998901234567
```

---

## 📦 Paketlar

- **Next.js 16** - React framework
- **TypeScript** - Type safety
- **MongoDB & Mongoose** - Database
- **Tailwind CSS** - Styling
- **bcryptjs** - Password hashing
- **next-auth** - Authentication

---

## 🔑 Muhim Eslatmalar

1. ✅ MongoDB server doimo ishlamoqda bo'lishi kerak
2. ✅ `.env.local` faylida `MONGODB_URI` to'g'ri o'rnatish kerak
3. ✅ Admin panel hech qanday parol talab qilmaydi (public)
4. ✅ Buyurtmalar `pending`, `completed`, `cancelled` statusiga ega
5. ✅ Savatning ma'lumotlari LocalStorage da saqlanadi

---

## 🚀 Production Deployment

### Vercel ga Deploy (Tavsiya Qilinadi)

```bash
npm install -g vercel
vercel
```

### Environment Variables Sozlash
Vercel Settings → Environment Variables ga qo'ying:
```
MONGODB_URI=<your-mongodb-url>
```

---

## ❓ Muammolar Hal Qilish

### MongoDB Ulana Olmasa
```bash
# Mahalliy MongoDB tekshiring
mongod --version

# Agar install qilmagan bo'lsa:
# https://www.mongodb.com/try/download/community
```

### Port 3000 band bo'lsa
```bash
npm run dev -- -p 3001
```

### Build xatosi
```bash
rm -rf .next node_modules package-lock.json
npm install
npm run build
```

---

## 📞 Kontakt

Agar savollar bo'lsa, ma'lumotlar bazasini o'rganing va Next.js dokumentatsiyasini o'qib chiqing!

**Happy coding! 🎉**
