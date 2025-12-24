import mongoose, { Schema, Document } from 'mongoose';

interface OrderItem {
  productId: string;
  productName: string;
  price: number;
  quantity: number;
}

export interface IOrder extends Document {
  customerName: string;
  customerPhone: string;
  email?: string;
  items: OrderItem[];
  totalPrice: number;
  status: 'pending' | 'completed' | 'cancelled';
  createdAt: Date;
}

const OrderSchema = new Schema<IOrder>(
  {
    customerName: {
      type: String,
      required: [true, 'Mijoz ismi majburiy'],
    },
    customerPhone: {
      type: String,
      required: [true, 'Telefon raqam majburiy'],
    },
    email: {
      type: String,
    },
    items: [
      {
        productId: String,
        productName: String,
        price: Number,
        quantity: Number,
      },
    ],
    totalPrice: {
      type: Number,
      required: true,
    },
    status: {
      type: String,
      enum: ['pending', 'completed', 'cancelled'],
      default: 'pending',
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.models.Order || mongoose.model<IOrder>('Order', OrderSchema);
