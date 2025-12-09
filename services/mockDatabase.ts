import { Booking, BookingStatus, Room, RoomStatus, RoomType, User, UserRole, Payment, PaymentStatus } from '../types';
import { addDays, format, subMonths } from 'date-fns';

// --- Expanded Mock Data ---

const MOCK_USERS: User[] = [
  // Staff - Admin & Management
  { id: 'u1', name: 'Alice Admin', email: 'admin@luxstay.com', role: UserRole.ADMIN },
  { id: 'u5', name: 'Marcus Manager', email: 'manager@luxstay.com', role: UserRole.MANAGER },
  
  // Staff - Reception
  { id: 'u2', name: 'Bob Reception', email: 'reception@luxstay.com', role: UserRole.RECEPTIONIST },
  { id: 'u6', name: 'Jennifer Frontdesk', email: 'jennifer@luxstay.com', role: UserRole.RECEPTIONIST },
  { id: 'u7', name: 'David Nightshift', email: 'david@luxstay.com', role: UserRole.RECEPTIONIST },

  // Staff - Housekeeping
  { id: 'u3', name: 'Charlie Clean', email: 'housekeeping@luxstay.com', role: UserRole.HOUSEKEEPING },
  { id: 'u8', name: 'Maria Maid', email: 'maria@luxstay.com', role: UserRole.HOUSEKEEPING },
  { id: 'u9', name: 'Elena Staff', email: 'elena@luxstay.com', role: UserRole.HOUSEKEEPING },

  // Customers - VIPs & Regulars
  { id: 'u4', name: 'Dave Customer', email: 'dave@gmail.com', role: UserRole.CUSTOMER, phone: '555-0101' },
  { id: 'u10', name: 'John Smith', email: 'john.smith@example.com', role: UserRole.CUSTOMER, phone: '555-1023' },
  { id: 'u11', name: 'Emily Blunt', email: 'emily.b@example.com', role: UserRole.CUSTOMER, phone: '555-4829' },
  { id: 'u12', name: 'Michael Chen', email: 'm.chen@techcorp.com', role: UserRole.CUSTOMER, phone: '555-9922' },
  { id: 'u13', name: 'Jessica Pearson', email: 'jessica@lawfirm.com', role: UserRole.CUSTOMER, phone: '555-1111' },
  { id: 'u14', name: 'Harvey Specter', email: 'harvey@lawfirm.com', role: UserRole.CUSTOMER, phone: '555-2222' },
  { id: 'u15', name: 'Louis Litt', email: 'louis@lawfirm.com', role: UserRole.CUSTOMER, phone: '555-3333' },
  { id: 'u16', name: 'Rachel Zane', email: 'rachel@lawfirm.com', role: UserRole.CUSTOMER, phone: '555-4444' },
  { id: 'u17', name: 'Donna Paulsen', email: 'donna@lawfirm.com', role: UserRole.CUSTOMER, phone: '555-5555' },
  { id: 'u18', name: 'Walter White', email: 'walter@chemistry.com', role: UserRole.CUSTOMER, phone: '555-6666' },
  { id: 'u19', name: 'Jesse Pinkman', email: 'jesse@yo.com', role: UserRole.CUSTOMER, phone: '555-7777' },
];

const MOCK_ROOMS: Room[] = [
  // Floor 1 - Standard & Accessible
  { roomId: 'r101', roomNumber: '101', type: RoomType.SINGLE, price: 100, status: RoomStatus.AVAILABLE, imageUrl: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=800&q=80', description: 'Cozy single room with city view.' },
  { roomId: 'r102', roomNumber: '102', type: RoomType.DOUBLE, price: 150, status: RoomStatus.OCCUPIED, imageUrl: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80', description: 'Spacious double room perfect for couples.' },
  { roomId: 'r103', roomNumber: '103', type: RoomType.SUITE, price: 300, status: RoomStatus.AVAILABLE, imageUrl: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80', description: 'Luxury suite with private balcony and jacuzzi.' },
  { roomId: 'r104', roomNumber: '104', type: RoomType.SINGLE, price: 100, status: RoomStatus.DIRTY, imageUrl: 'https://images.unsplash.com/photo-1505693314120-0d443867891c?auto=format&fit=crop&w=800&q=80', description: 'Standard single room.' },
  { roomId: 'r105', roomNumber: '105', type: RoomType.DOUBLE, price: 160, status: RoomStatus.AVAILABLE, imageUrl: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=800&q=80', description: 'Modern double room with garden view.' },
  { roomId: 'r106', roomNumber: '106', type: RoomType.SINGLE, price: 110, status: RoomStatus.OCCUPIED, imageUrl: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=800&q=80', description: 'Quiet single room near the library.' },
  
  // Floor 2 - Deluxe & Business
  { roomId: 'r201', roomNumber: '201', type: RoomType.DELUXE, price: 220, status: RoomStatus.AVAILABLE, imageUrl: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=800&q=80', description: 'Deluxe room with king size bed.' },
  { roomId: 'r202', roomNumber: '202', type: RoomType.DOUBLE, price: 150, status: RoomStatus.MAINTENANCE, imageUrl: 'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=800&q=80', description: 'Double room (Under Maintenance).' },
  { roomId: 'r203', roomNumber: '203', type: RoomType.DELUXE, price: 230, status: RoomStatus.OCCUPIED, imageUrl: 'https://images.unsplash.com/photo-1591088398332-8a7791972843?auto=format&fit=crop&w=800&q=80', description: 'Corner deluxe room with panoramic view.' },
  { roomId: 'r204', roomNumber: '204', type: RoomType.SUITE, price: 350, status: RoomStatus.AVAILABLE, imageUrl: 'https://images.unsplash.com/photo-1590490359683-65813c23762d?auto=format&fit=crop&w=800&q=80', description: 'Executive suite with meeting area.' },
  { roomId: 'r205', roomNumber: '205', type: RoomType.SINGLE, price: 100, status: RoomStatus.DIRTY, imageUrl: 'https://images.unsplash.com/photo-1631049552057-403cdb8f0658?auto=format&fit=crop&w=800&q=80', description: 'Economic single room.' },
  
  // Floor 3 - Premium & Suites
  { roomId: 'r301', roomNumber: '301', type: RoomType.SUITE, price: 400, status: RoomStatus.AVAILABLE, imageUrl: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=800&q=80', description: 'Presidential style suite.' },
  { roomId: 'r302', roomNumber: '302', type: RoomType.DELUXE, price: 250, status: RoomStatus.OCCUPIED, imageUrl: 'https://images.unsplash.com/photo-1560185127-6a6a4d700346?auto=format&fit=crop&w=800&q=80', description: 'Deluxe room with ocean theme.' },
  { roomId: 'r303', roomNumber: '303', type: RoomType.DOUBLE, price: 180, status: RoomStatus.AVAILABLE, imageUrl: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=800&q=80', description: 'High floor double room.' },
];

const MOCK_BOOKINGS: Booking[] = [
  // --- Past Bookings (History) ---
  {
    bookingId: 'b1',
    customerId: 'u4',
    roomId: 'r102',
    roomNumber: '102',
    checkInDate: format(subMonths(new Date(), 2), 'yyyy-MM-dd'),
    checkOutDate: format(subMonths(new Date(), 2), 'yyyy-MM-dd'),
    status: BookingStatus.CHECKED_OUT,
    totalAmount: 450,
    createdAt: format(subMonths(new Date(), 3), 'yyyy-MM-dd')
  },
  {
    bookingId: 'b_past_1',
    customerId: 'u11', // Emily
    roomId: 'r201',
    roomNumber: '201',
    checkInDate: format(subMonths(new Date(), 1), 'yyyy-MM-dd'),
    checkOutDate: format(addDays(subMonths(new Date(), 1), 3), 'yyyy-MM-dd'),
    status: BookingStatus.CHECKED_OUT,
    totalAmount: 660,
    createdAt: format(subMonths(new Date(), 2), 'yyyy-MM-dd')
  },

  // --- Current Active Bookings (Checked In) ---
  // Matches OCCUPIED rooms: 102, 106, 203, 302
  {
    bookingId: 'b2',
    customerId: 'u10', // John Smith
    roomId: 'r102',
    roomNumber: '102',
    checkInDate: format(new Date(), 'yyyy-MM-dd'),
    checkOutDate: format(addDays(new Date(), 3), 'yyyy-MM-dd'),
    status: BookingStatus.CHECKED_IN,
    totalAmount: 450,
    createdAt: format(subMonths(new Date(), 1), 'yyyy-MM-dd')
  },
  {
    bookingId: 'b3',
    customerId: 'u13', // Jessica
    roomId: 'r106',
    roomNumber: '106',
    checkInDate: format(addDays(new Date(), -1), 'yyyy-MM-dd'),
    checkOutDate: format(addDays(new Date(), 2), 'yyyy-MM-dd'),
    status: BookingStatus.CHECKED_IN,
    totalAmount: 330,
    createdAt: format(subMonths(new Date(), 1), 'yyyy-MM-dd')
  },
  {
    bookingId: 'b4',
    customerId: 'u14', // Harvey
    roomId: 'r203',
    roomNumber: '203',
    checkInDate: format(new Date(), 'yyyy-MM-dd'),
    checkOutDate: format(addDays(new Date(), 2), 'yyyy-MM-dd'),
    status: BookingStatus.CHECKED_IN,
    totalAmount: 460,
    createdAt: format(addDays(new Date(), -5), 'yyyy-MM-dd')
  },
  {
    bookingId: 'b5',
    customerId: 'u15', // Louis
    roomId: 'r302',
    roomNumber: '302',
    checkInDate: format(addDays(new Date(), -2), 'yyyy-MM-dd'),
    checkOutDate: format(addDays(new Date(), 5), 'yyyy-MM-dd'),
    status: BookingStatus.CHECKED_IN,
    totalAmount: 1750,
    createdAt: format(subMonths(new Date(), 1), 'yyyy-MM-dd')
  },

  // --- Future Bookings (Confirmed) ---
  {
    bookingId: 'b6',
    customerId: 'u11', // Emily returning
    roomId: 'r103',
    roomNumber: '103',
    checkInDate: format(addDays(new Date(), 5), 'yyyy-MM-dd'),
    checkOutDate: format(addDays(new Date(), 10), 'yyyy-MM-dd'),
    status: BookingStatus.CONFIRMED,
    totalAmount: 1500,
    createdAt: format(new Date(), 'yyyy-MM-dd')
  },
  {
    bookingId: 'b7',
    customerId: 'u12', // Michael Chen
    roomId: 'r301',
    roomNumber: '301',
    checkInDate: format(addDays(new Date(), 10), 'yyyy-MM-dd'),
    checkOutDate: format(addDays(new Date(), 12), 'yyyy-MM-dd'),
    status: BookingStatus.CONFIRMED,
    totalAmount: 800,
    createdAt: format(addDays(new Date(), -2), 'yyyy-MM-dd')
  },
  {
    bookingId: 'b8',
    customerId: 'u17', // Donna
    roomId: 'r201',
    roomNumber: '201',
    checkInDate: format(addDays(new Date(), 20), 'yyyy-MM-dd'),
    checkOutDate: format(addDays(new Date(), 25), 'yyyy-MM-dd'),
    status: BookingStatus.CONFIRMED,
    totalAmount: 1100,
    createdAt: format(subMonths(new Date(), 1), 'yyyy-MM-dd')
  },

  // --- Cancelled Bookings ---
  {
    bookingId: 'b9',
    customerId: 'u16', // Rachel
    roomId: 'r204',
    roomNumber: '204',
    checkInDate: format(addDays(new Date(), 2), 'yyyy-MM-dd'),
    checkOutDate: format(addDays(new Date(), 3), 'yyyy-MM-dd'),
    status: BookingStatus.CANCELLED,
    totalAmount: 350,
    createdAt: format(addDays(new Date(), -10), 'yyyy-MM-dd')
  },
  {
    bookingId: 'b10',
    customerId: 'u18', // Walter
    roomId: 'r105',
    roomNumber: '105',
    checkInDate: format(addDays(new Date(), 1), 'yyyy-MM-dd'),
    checkOutDate: format(addDays(new Date(), 4), 'yyyy-MM-dd'),
    status: BookingStatus.CANCELLED,
    totalAmount: 480,
    createdAt: format(addDays(new Date(), -1), 'yyyy-MM-dd')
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
      { month: 'Jan', amount: 14500 },
      { month: 'Feb', amount: 12300 },
      { month: 'Mar', amount: 18900 },
      { month: 'Apr', amount: 16500 },
      { month: 'May', amount: 21000 },
      { month: 'Jun', amount: 19500 },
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