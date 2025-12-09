// Enums for status management
export enum UserRole {
  CUSTOMER = 'CUSTOMER',
  RECEPTIONIST = 'RECEPTIONIST',
  ADMIN = 'ADMIN',
  HOUSEKEEPING = 'HOUSEKEEPING',
  MANAGER = 'MANAGER'
}

export enum RoomType {
  SINGLE = 'Single',
  DOUBLE = 'Double',
  SUITE = 'Suite',
  DELUXE = 'Deluxe'
}

export enum RoomStatus {
  AVAILABLE = 'Available',
  OCCUPIED = 'Occupied',
  DIRTY = 'Dirty',
  MAINTENANCE = 'Maintenance'
}

export enum BookingStatus {
  PENDING = 'Pending',
  CONFIRMED = 'Confirmed',
  CHECKED_IN = 'Checked In',
  CHECKED_OUT = 'Checked Out',
  CANCELLED = 'Cancelled'
}

export enum PaymentStatus {
  PENDING = 'Pending',
  COMPLETED = 'Completed',
  FAILED = 'Failed',
  REFUNDED = 'Refunded'
}

// Core Interfaces (Mapping to UML Classes)

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  password?: string; // In a real app, this is hashed
  phone?: string;
}

export interface Room {
  roomId: string;
  roomNumber: string;
  type: RoomType;
  price: number;
  status: RoomStatus;
  description?: string;
  imageUrl?: string;
}

export interface Booking {
  bookingId: string;
  customerId: string;
  roomId: string;
  roomNumber: string; // Denormalized for easier UI
  checkInDate: string; // ISO Date string
  checkOutDate: string; // ISO Date string
  status: BookingStatus;
  totalAmount: number;
  createdAt: string;
}

export interface Payment {
  paymentId: string;
  bookingId: string;
  amount: number;
  method: 'Credit Card' | 'Cash' | 'Transfer';
  status: PaymentStatus;
  date: string;
}

export interface Invoice {
  invoiceId: string;
  bookingId: string;
  amount: number;
  issuedDate: string;
  details: string;
}

// Helper types for state
export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
}

export interface ReportData {
  revenue: { month: string; amount: number }[];
  occupancy: { type: string; value: number }[];
}