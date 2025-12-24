import mongoose, { Schema, Document } from 'mongoose';

export interface IProduct extends Document {
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  stock: number;
  createdAt: Date;
}

const ProductSchema = new Schema<IProduct>(
  {
    name: {
      type: String,
      required: [true, 'Mahsulot nomini kiritish majburiy'],
      maxlength: [100, 'Nom 100 ta belgidan kam bo\'lishi kerak'],
    },
    description: {
      type: String,
      required: [true, 'Tavsif majburiy'],
    },
    price: {
      type: Number,
      required: [true, 'Narx majburiy'],
      min: [0, 'Narx 0 dan katta bo\'lishi kerak'],
    },
    image: {
      type: String,
      required: [true, 'Rasm URL majburiy'],
    },
    category: {
      type: String,
      required: [true, 'Kategoriya majburiy'],
    },
    stock: {
      type: Number,
      required: [true, 'Soni majburiy'],
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.models.Product || mongoose.model<IProduct>('Product', ProductSchema);
