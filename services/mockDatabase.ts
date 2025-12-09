import { Booking, BookingStatus, Room, RoomStatus, RoomType, User, UserRole, Payment, PaymentStatus } from '../types';
import { addDays, format, subMonths } from 'date-fns';

// Initial Mock Data
const MOCK_USERS: User[] = [
  { id: 'u1', name: 'Alice Admin', email: 'admin@luxstay.com', role: UserRole.ADMIN },
  { id: 'u2', name: 'Bob Reception', email: 'reception@luxstay.com', role: UserRole.RECEPTIONIST },
  { id: 'u3', name: 'Charlie Clean', email: 'housekeeping@luxstay.com', role: UserRole.HOUSEKEEPING },
  { id: 'u4', name: 'Dave Customer', email: 'dave@gmail.com', role: UserRole.CUSTOMER, phone: '555-0101' },
];

const MOCK_ROOMS: Room[] = [
  { roomId: 'r101', roomNumber: '101', type: RoomType.SINGLE, price: 100, status: RoomStatus.AVAILABLE, imageUrl: 'https://picsum.photos/400/300?random=1', description: 'Cozy single room with city view.' },
  { roomId: 'r102', roomNumber: '102', type: RoomType.DOUBLE, price: 150, status: RoomStatus.OCCUPIED, imageUrl: 'https://picsum.photos/400/300?random=2', description: 'Spacious double room perfect for couples.' },
  { roomId: 'r103', roomNumber: '103', type: RoomType.SUITE, price: 300, status: RoomStatus.AVAILABLE, imageUrl: 'https://picsum.photos/400/300?random=3', description: 'Luxury suite with private balcony and jacuzzi.' },
  { roomId: 'r104', roomNumber: '104', type: RoomType.SINGLE, price: 100, status: RoomStatus.DIRTY, imageUrl: 'https://picsum.photos/400/300?random=4', description: 'Standard single room.' },
  { roomId: 'r201', roomNumber: '201', type: RoomType.DELUXE, price: 220, status: RoomStatus.AVAILABLE, imageUrl: 'https://picsum.photos/400/300?random=5', description: 'Deluxe room with king size bed.' },
  { roomId: 'r202', roomNumber: '202', type: RoomType.DOUBLE, price: 150, status: RoomStatus.MAINTENANCE, imageUrl: 'https://picsum.photos/400/300?random=6', description: 'Double room (Under Maintenance).' },
];

// Generate some past bookings for reports
const MOCK_BOOKINGS: Booking[] = [
  {
    bookingId: 'b1',
    customerId: 'u4',
    roomId: 'r102',
    roomNumber: '102',
    checkInDate: format(new Date(), 'yyyy-MM-dd'),
    checkOutDate: format(addDays(new Date(), 3), 'yyyy-MM-dd'),
    status: BookingStatus.CHECKED_IN,
    totalAmount: 450,
    createdAt: format(subMonths(new Date(), 1), 'yyyy-MM-dd')
  }
];

class MockDatabaseService {
  private users: User[] = MOCK_USERS;
  private rooms: Room[] = MOCK_ROOMS;
  private bookings: Booking[] = MOCK_BOOKINGS;

  // --- Auth ---
  async login(email: string): Promise<User | null> {
    const user = this.users.find(u => u.email === email);
    return user || null;
  }

  async register(name: string, email: string, phone: string): Promise<User> {
    const existing = this.users.find(u => u.email === email);
    if (existing) {
        throw new Error("User with this email already exists.");
    }

    const newUser: User = {
        id: `u${Date.now()}`,
        name,
        email,
        phone,
        role: UserRole.CUSTOMER
    };
    
    this.users.push(newUser);
    return newUser;
  }

  // --- Rooms ---
  getRooms(): Room[] {
    return [...this.rooms];
  }

  getAvailableRooms(type?: RoomType): Room[] {
    return this.rooms.filter(r => 
      r.status === RoomStatus.AVAILABLE && (!type || r.type === type)
    );
  }

  updateRoomStatus(roomId: string, status: RoomStatus): void {
    this.rooms = this.rooms.map(r => r.roomId === roomId ? { ...r, status } : r);
  }

  addRoom(room: Room): void {
    this.rooms.push(room);
  }

  // --- Bookings ---
  getBookings(filter?: { customerId?: string, status?: BookingStatus }): Booking[] {
    let result = this.bookings;
    if (filter?.customerId) {
      result = result.filter(b => b.customerId === filter.customerId);
    }
    if (filter?.status) {
      result = result.filter(b => b.status === filter.status);
    }
    return result;
  }

  createBooking(customerId: string, roomId: string, checkIn: string, checkOut: string, totalAmount: number): Booking {
    const room = this.rooms.find(r => r.roomId === roomId);
    if (!room) throw new Error("Room not found");

    const newBooking: Booking = {
      bookingId: `b${Date.now()}`,
      customerId,
      roomId,
      roomNumber: room.roomNumber,
      checkInDate: checkIn,
      checkOutDate: checkOut,
      status: BookingStatus.CONFIRMED,
      totalAmount,
      createdAt: format(new Date(), 'yyyy-MM-dd')
    };
    
    this.bookings.push(newBooking);
    // Auto update room status
    this.updateRoomStatus(roomId, RoomStatus.OCCUPIED);
    return newBooking;
  }

  cancelBooking(bookingId: string): void {
    const booking = this.bookings.find(b => b.bookingId === bookingId);
    if (booking) {
      booking.status = BookingStatus.CANCELLED;
      this.updateRoomStatus(booking.roomId, RoomStatus.AVAILABLE);
    }
  }

  checkInGuest(bookingId: string): void {
    const booking = this.bookings.find(b => b.bookingId === bookingId);
    if (booking) {
      booking.status = BookingStatus.CHECKED_IN;
      this.updateRoomStatus(booking.roomId, RoomStatus.OCCUPIED);
    }
  }

  checkOutGuest(bookingId: string): void {
    const booking = this.bookings.find(b => b.bookingId === bookingId);
    if (booking) {
      booking.status = BookingStatus.CHECKED_OUT;
      this.updateRoomStatus(booking.roomId, RoomStatus.DIRTY);
    }
  }

  // --- Reports ---
  getRevenueData(): { month: string; amount: number }[] {
    // Simulated aggregation
    return [
      { month: 'Jan', amount: 4000 },
      { month: 'Feb', amount: 3000 },
      { month: 'Mar', amount: 5000 },
      { month: 'Apr', amount: 4500 },
      { month: 'May', amount: 6000 },
      { month: 'Jun', amount: 5500 },
    ];
  }

  getOccupancyData(): { type: string; value: number }[] {
    const occupied = this.rooms.filter(r => r.status === RoomStatus.OCCUPIED).length;
    const available = this.rooms.filter(r => r.status === RoomStatus.AVAILABLE).length;
    const dirty = this.rooms.filter(r => r.status === RoomStatus.DIRTY).length;
    const maintenance = this.rooms.filter(r => r.status === RoomStatus.MAINTENANCE).length;
    
    return [
      { type: 'Occupied', value: occupied },
      { type: 'Available', value: available },
      { type: 'Dirty', value: dirty },
      { type: 'Maintenance', value: maintenance },
    ];
  }
}

export const db = new MockDatabaseService();