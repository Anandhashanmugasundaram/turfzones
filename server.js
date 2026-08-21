import express from 'express';
import cors from 'cors';
import path from 'path';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { createServer as createViteServer } from 'vite';

const app = express();
const PORT = 3000;
const JWT_SECRET = process.env.JWT_SECRET || 'turfzone_super_secret_jwt_key_2026';

app.use(cors());
app.use(express.json());

// ==========================================
// IN-MEMORY DATABASE & SEED DATA
// ==========================================

const getTodayDateStr = (offsetDays = 0) => {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  return d.toISOString().split('T')[0];
};

const users = [
  {
    id: 'usr-admin',
    name: 'TurfZone Manager',
    email: 'admin@turfzone.com',
    phone: '+91 98765 43210',
    passwordHash: bcrypt.hashSync('admin123', 10),
    role: 'admin',
    favorites: ['19:00-20:00', '20:00-21:00'],
    createdAt: new Date().toISOString(),
  },
  {
    id: 'usr-staff',
    name: 'Turf Staff Operator',
    email: 'staff@turfzone.com',
    phone: '+91 98765 43211',
    passwordHash: bcrypt.hashSync('staff123', 10),
    role: 'staff',
    favorites: [],
    createdAt: new Date().toISOString(),
  },
  {
    id: 'usr-rahul',
    name: 'Rahul Sharma',
    email: 'rahul@example.com',
    phone: '+91 98111 22334',
    passwordHash: bcrypt.hashSync('user123', 10),
    role: 'user',
    favorites: ['18:00-19:00'],
    createdAt: new Date().toISOString(),
  },
];

let turfConfig = {
  id: 'turfzone-main',
  name: 'TURFZONE Arena',
  tagline: 'Premier Cricket & Football Ground with 800 Lux Floodlights',
  description: 'State-of-the-art 12,000 sq.ft. multi-sport turf facility built for serious athletes and recreational squads alike. Featuring FIFA-certified 50mm artificial grass, 40ft perimeter safety netting, pro cricket pitch markings, AC changing rooms, and hydration lounge.',
  location: 'Plot 42, Arena Sports Complex, Outer Ring Road, Tech Corridor',
  city: 'Bengaluru, KA 560103',
  mapCoordinates: { lat: 12.9279, lng: 77.6271 },
  contactPhone: '+91 98765 43210',
  contactEmail: 'play@turfzone.com',
  pricePerHour: 1200,
  peakHourPricing: {
    enabled: true,
    hours: ['18:00-19:00', '19:00-20:00', '20:00-21:00', '21:00-22:00', '22:00-23:00'],
    multiplier: 1.35,
  },
  openingTime: '06:00',
  closingTime: '24:00',
  sportTypes: ['cricket', 'football'],
  amenities: [
    'FIFA 2-Star Quality 50mm Synthetic Grass',
    '800 Lux High-Mast Professional LED Floodlights',
    'Pro Cricket Bowling Machine (Speed up to 140 km/h)',
    'Enclosed 40ft High Safety Netting on all sides',
    'AC Changing Rooms & Individual Hot Showers',
    'Dugouts with Ice Coolers & Power Charging Points',
    'Free High-Speed 5G Wi-Fi & Live Stream Camera Mounts',
    'Dedicated 40+ Vehicle Car & Two-Wheeler Parking',
    'Sports Hydration Lounge & Healthy Snacks Cafe',
    'Full First Aid Kit & Emergency Ice Station',
  ],
  rules: [
    'Only flat turf shoes or rubber-molded studs allowed (NO metal spikes).',
    'Please arrive 10 minutes prior to your scheduled slot.',
    'Free cancellation up to 4 hours before the match time.',
    'Equipment provided upon request: Stumps, Match Balls, Corner Flags, Bibs.',
  ],
  rating: 4.9,
  totalReviews: 342,
  images: [
    'https://images.unsplash.com/photo-1575361204480-aadea25e6e68?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1529900748604-07564a03e7a6?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=1200&q=80',
  ],
  updatedAt: new Date().toISOString(),
};

let bookings = [
  {
    id: 'bk-1001',
    confirmationCode: 'TZ-98214',
    date: getTodayDateStr(0),
    startTime: '07:00',
    endTime: '08:00',
    slotId: '07:00-08:00',
    sportType: 'cricket',
    userId: 'usr-rahul',
    customerName: 'Rahul Sharma',
    customerPhone: '+91 98111 22334',
    customerEmail: 'rahul@example.com',
    status: 'booked',
    source: 'online',
    price: 1200,
    discount: 0,
    finalAmount: 1200,
    paymentStatus: 'paid',
    paymentMethod: 'UPI',
    notes: 'Morning corporate warm-up game',
    isRecurring: false,
    createdAt: new Date(Date.now() - 3600000 * 24).toISOString(),
  },
  {
    id: 'bk-1002',
    confirmationCode: 'TZ-98215',
    date: getTodayDateStr(0),
    startTime: '19:00',
    endTime: '20:00',
    slotId: '19:00-20:00',
    sportType: 'football',
    userId: null,
    customerName: 'Bengaluru FC Strikers',
    customerPhone: '+91 98450 12345',
    customerEmail: 'strikers@club.com',
    status: 'booked',
    source: 'online',
    price: 1620,
    discount: 0,
    finalAmount: 1620,
    paymentStatus: 'paid',
    paymentMethod: 'Credit Card',
    notes: '7v7 league practice match',
    isRecurring: false,
    createdAt: new Date(Date.now() - 3600000 * 12).toISOString(),
  },
  {
    id: 'bk-1003',
    confirmationCode: 'TZ-98216',
    date: getTodayDateStr(0),
    startTime: '20:00',
    endTime: '21:00',
    slotId: '20:00-21:00',
    sportType: 'cricket',
    userId: null,
    customerName: 'Gully Kings Club',
    customerPhone: '+91 98765 00112',
    customerEmail: 'gullykings@gmail.com',
    status: 'booked',
    source: 'offline-admin',
    price: 1620,
    discount: 0,
    finalAmount: 1620,
    paymentStatus: 'paid',
    paymentMethod: 'Cash',
    notes: 'Offline ground walk-in booking',
    isRecurring: false,
    createdAt: new Date(Date.now() - 3600000 * 6).toISOString(),
  },
  {
    id: 'bk-1004',
    confirmationCode: 'TZ-98217',
    date: getTodayDateStr(1),
    startTime: '18:00',
    endTime: '19:00',
    slotId: '18:00-19:00',
    sportType: 'football',
    userId: 'usr-rahul',
    customerName: 'Rahul Sharma',
    customerPhone: '+91 98111 22334',
    customerEmail: 'rahul@example.com',
    status: 'booked',
    source: 'online',
    price: 1620,
    discount: 200,
    finalAmount: 1420,
    paymentStatus: 'paid',
    paymentMethod: 'UPI',
    couponApplied: 'WELCOME20',
    notes: 'Evening friendly match',
    isRecurring: false,
    createdAt: new Date(Date.now() - 3600000 * 2).toISOString(),
  },
  {
    id: 'bk-1005',
    confirmationCode: 'TZ-98218',
    date: getTodayDateStr(1),
    startTime: '21:00',
    endTime: '22:00',
    slotId: '21:00-22:00',
    sportType: 'cricket',
    userId: null,
    customerName: 'TechPark Superstars',
    customerPhone: '+91 99887 76655',
    customerEmail: 'techpark@cricket.in',
    status: 'booked',
    source: 'online',
    price: 1620,
    discount: 0,
    finalAmount: 1620,
    paymentStatus: 'paid',
    paymentMethod: 'NetBanking',
    isRecurring: false,
    createdAt: new Date().toISOString(),
  },
];

let reviews = [
  {
    id: 'rev-1',
    userName: 'Vikram Menon',
    userRole: 'Cricket Captain',
    rating: 5,
    sportType: 'cricket',
    date: '2 days ago',
    comment: 'Best turf in the city by far! The 800 Lux floodlights are incredible for late night games, zero blind spots. The 22-yard pitch offers consistent true bounce. We have made TURFZONE our weekly home ground.',
    verifiedBooking: true,
    likes: 28,
  },
  {
    id: 'rev-2',
    userName: 'Ananya Deshmukh',
    userRole: 'Footballer & Trainer',
    rating: 5,
    sportType: 'football',
    date: '3 days ago',
    comment: 'FIFA grade 50mm grass with proper rubber infill makes a massive difference on knees and ankles. The dugouts, clean showers, and chilled water stations are top tier. Booking via web app is ultra-fast.',
    verifiedBooking: true,
    likes: 19,
  },
  {
    id: 'rev-3',
    userName: 'Karthik Raja',
    userRole: 'Weekend Warrior',
    rating: 5,
    sportType: 'cricket',
    date: '1 week ago',
    comment: 'Super easy booking process, instant WhatsApp confirmation with directions and calendar sync. The bowling machine setup was an awesome bonus for batting practice!',
    verifiedBooking: true,
    likes: 14,
  },
  {
    id: 'rev-4',
    userName: 'Sameer Khan',
    userRole: 'Corporate Tournament Lead',
    rating: 4,
    sportType: 'football',
    date: '2 weeks ago',
    comment: 'Hosted our 16-team corporate football tournament here. Ground staff managed match schedules smoothly and parking was seamless for 30+ cars. Highly recommended!',
    verifiedBooking: true,
    likes: 11,
  },
];

let coupons = [
  {
    id: 'cp-1',
    code: 'WELCOME20',
    discountType: 'percentage',
    discountValue: 20,
    maxDiscount: 400,
    minBookingHours: 1,
    description: '20% off on your first turf booking (up to ₹400)',
    expiryDate: '2026-12-31',
    usageLimit: 500,
    usedCount: 64,
    isActive: true,
  },
  {
    id: 'cp-2',
    code: 'TURF100',
    discountType: 'flat',
    discountValue: 100,
    maxDiscount: 100,
    minBookingHours: 1,
    description: 'Flat ₹100 discount on any slot',
    expiryDate: '2026-12-31',
    usageLimit: 1000,
    usedCount: 182,
    isActive: true,
  },
  {
    id: 'cp-3',
    code: 'MATCHDAY15',
    discountType: 'percentage',
    discountValue: 15,
    maxDiscount: 300,
    minBookingHours: 2,
    description: '15% off when booking 2 or more consecutive hours',
    expiryDate: '2026-12-31',
    usageLimit: 300,
    usedCount: 47,
    isActive: true,
  },
];

let notifications = [
  {
    id: 'notif-1',
    userId: 'usr-rahul',
    type: 'confirmation',
    title: 'Booking Confirmed: Cricket Slot',
    message: 'Your slot for today at 07:00 AM (TZ-98214) is confirmed. Enjoy your match at TURFZONE!',
    link: '/my-bookings',
    isRead: false,
    createdAt: new Date(Date.now() - 3600000 * 2).toISOString(),
  },
  {
    id: 'notif-2',
    userId: 'usr-rahul',
    type: 'offer',
    title: 'Weekend Night Floodlight Special',
    message: 'Use code MATCHDAY15 for 15% off on 2+ hours night football sessions this weekend.',
    link: '/book',
    isRead: false,
    createdAt: new Date(Date.now() - 3600000 * 20).toISOString(),
  },
];

let waitlistEntries = [];

// ==========================================
// AUTH MIDDLEWARE
// ==========================================

const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    req.user = null;
    return next();
  }

  jwt.verify(token, JWT_SECRET, (err, decoded) => {
    if (err) {
      req.user = null;
      return next();
    }
    const foundUser = users.find((u) => u.id === decoded.id);
    if (foundUser) {
      req.user = { id: foundUser.id, name: foundUser.name, email: foundUser.email, role: foundUser.role, phone: foundUser.phone };
    } else {
      req.user = null;
    }
    next();
  });
};

const requireAuth = (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({ error: 'Authentication required' });
  }
  next();
};

const requireAdmin = (req, res, next) => {
  if (!req.user || (req.user.role !== 'admin' && req.user.role !== 'staff')) {
    return res.status(403).json({ error: 'Access denied: Admin or Staff privileges required' });
  }
  next();
};

app.use(authenticateToken);

// ==========================================
// AUTH ROUTES
// ==========================================

app.post('/api/auth/register', (req, res) => {
  const { name, email, phone, password } = req.body;
  if (!name || !email || !password) {
    return res.status(400).json({ error: 'Name, email, and password are required' });
  }

  const existing = users.find((u) => u.email.toLowerCase() === email.toLowerCase());
  if (existing) {
    return res.status(409).json({ error: 'An account with this email already exists' });
  }

  const newUser = {
    id: `usr-${Date.now()}`,
    name: name.trim(),
    email: email.toLowerCase().trim(),
    phone: phone || '',
    passwordHash: bcrypt.hashSync(password, 10),
    role: 'user',
    favorites: [],
    createdAt: new Date().toISOString(),
  };

  users.push(newUser);

  const token = jwt.sign({ id: newUser.id, role: newUser.role }, JWT_SECRET, { expiresIn: '7d' });
  res.status(201).json({
    message: 'Account created successfully',
    token,
    user: { id: newUser.id, name: newUser.name, email: newUser.email, phone: newUser.phone, role: newUser.role },
  });
});

app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required' });
  }

  const user = users.find((u) => u.email.toLowerCase() === email.toLowerCase());
  if (!user || !bcrypt.compareSync(password, user.passwordHash)) {
    return res.status(401).json({ error: 'Invalid email or password' });
  }

  const token = jwt.sign({ id: user.id, role: user.role }, JWT_SECRET, { expiresIn: '7d' });
  res.json({
    message: 'Logged in successfully',
    token,
    user: { id: user.id, name: user.name, email: user.email, phone: user.phone, role: user.role, favorites: user.favorites },
  });
});

app.get('/api/auth/me', (req, res) => {
  if (!req.user) {
    return res.status(401).json({ error: 'Not logged in' });
  }
  const user = users.find((u) => u.id === req.user.id);
  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }
  res.json({
    user: { id: user.id, name: user.name, email: user.email, phone: user.phone, role: user.role, favorites: user.favorites || [] },
  });
});

app.post('/api/auth/forgot-password', (req, res) => {
  const { email } = req.body;
  const user = users.find((u) => u.email.toLowerCase() === (email || '').toLowerCase());
  if (!user) {
    // Return friendly message even if not found for privacy
    return res.json({ message: 'If an account exists with this email, a password reset link has been dispatched.' });
  }
  res.json({ message: 'Password reset link sent to ' + email });
});

// ==========================================
// TURF CONFIGURATION ROUTES
// ==========================================

app.get('/api/turf', (req, res) => {
  res.json({ turf: turfConfig });
});

app.put('/api/turf', requireAdmin, (req, res) => {
  const updates = req.body;
  turfConfig = {
    ...turfConfig,
    ...updates,
    updatedAt: new Date().toISOString(),
  };
  res.json({ message: 'Turf details updated successfully', turf: turfConfig });
});

// ==========================================
// BOOKINGS & AVAILABILITY ENGINE
// ==========================================

const generateAllDaySlots = (dateStr) => {
  const slots = [];
  const openHour = parseInt(turfConfig.openingTime.split(':')[0], 10) || 6;
  const closeHour = parseInt(turfConfig.closingTime.split(':')[0], 10) || 24;

  for (let h = openHour; h < closeHour; h++) {
    const startStr = `${h.toString().padStart(2, '0')}:00`;
    const nextH = h + 1;
    const endStr = `${nextH.toString().padStart(2, '0')}:00`;
    const slotId = `${startStr}-${endStr}`;

    const isPeak = (turfConfig.peakHourPricing?.enabled && turfConfig.peakHourPricing.hours?.includes(slotId)) || false;
    const basePrice = turfConfig.pricePerHour;
    const price = isPeak ? Math.round(basePrice * (turfConfig.peakHourPricing?.multiplier || 1.35)) : basePrice;

    slots.push({
      slotId,
      startTime: startStr,
      endTime: endStr,
      label: `${startStr} - ${endStr}`,
      isPeak,
      price,
      basePrice,
    });
  }
  return slots;
};

app.get('/api/bookings/available-slots', (req, res) => {
  const { date, sportType } = req.query;
  const selectedDate = date || getTodayDateStr(0);

  // Generate standard slots for the day
  const baseSlots = generateAllDaySlots(selectedDate);

  // Active bookings on that date (not cancelled)
  const activeBookings = bookings.filter(
    (b) => b.date === selectedDate && b.status !== 'cancelled'
  );

  const slotGrid = baseSlots.map((slot) => {
    // Single-ground rule: If a slot is booked for either sport, the turf is occupied
    const matchedBooking = activeBookings.find((b) => b.startTime === slot.startTime);
    const isBooked = !!matchedBooking;

    return {
      ...slot,
      isAvailable: !isBooked,
      status: isBooked ? 'booked' : 'available',
      bookingId: isBooked ? matchedBooking.id : null,
      bookedSport: isBooked ? matchedBooking.sportType : null,
      bookedSource: isBooked ? matchedBooking.source : null,
      bookedBy: isBooked && req.user && (req.user.role === 'admin' || req.user.role === 'staff')
        ? matchedBooking.customerName
        : null,
    };
  });

  const availableCount = slotGrid.filter((s) => s.isAvailable).length;
  const bookedCount = slotGrid.filter((s) => !s.isAvailable).length;

  res.json({
    date: selectedDate,
    sportType: sportType || 'all',
    turfName: turfConfig.name,
    totalSlots: slotGrid.length,
    availableCount,
    bookedCount,
    slots: slotGrid,
  });
});

// POST /api/bookings (Create booking with strict backend conflict enforcement)
app.post('/api/bookings', (req, res) => {
  const {
    date,
    slots, // array of slot objects [{ slotId, startTime, endTime, price }]
    sportType,
    customerName,
    customerPhone,
    customerEmail,
    couponCode,
    isRecurring,
    recurringWeeks, // e.g. 4
    notes,
    paymentMethod = 'Online (UPI/Card)',
  } = req.body;

  if (!date || !slots || !slots.length || !sportType || !customerName || !customerPhone) {
    return res.status(400).json({ error: 'Missing required booking information' });
  }

  // Calculate target dates (support recurring)
  const weeksCount = isRecurring ? Math.min(Math.max(parseInt(recurringWeeks, 10) || 1, 1), 8) : 1;
  const targetDates = [];
  const baseDateObj = new Date(date + 'T00:00:00');

  for (let w = 0; w < weeksCount; w++) {
    const d = new Date(baseDateObj);
    d.setDate(d.getDate() + w * 7);
    targetDates.push(d.toISOString().split('T')[0]);
  }

  // 1. STRICT OVERLAP CHECK for all requested dates and slots
  const conflicts = [];
  for (const checkDate of targetDates) {
    for (const slot of slots) {
      const alreadyBooked = bookings.find(
        (b) =>
          b.date === checkDate &&
          b.startTime === slot.startTime &&
          b.status !== 'cancelled'
      );
      if (alreadyBooked) {
        conflicts.push({
          date: checkDate,
          slot: slot.slotId || `${slot.startTime}-${slot.endTime}`,
          bookedBy: alreadyBooked.customerName,
        });
      }
    }
  }

  if (conflicts.length > 0) {
    return res.status(409).json({
      error: `Booking Conflict! Slot(s) already booked: ${conflicts.map((c) => `${c.date} (${c.slot})`).join(', ')}`,
      conflicts,
    });
  }

  // 2. Calculate Server-Side Pricing (Prevent frontend tampering)
  let subtotal = 0;
  slots.forEach((s) => {
    const isPeak = turfConfig.peakHourPricing?.enabled && turfConfig.peakHourPricing.hours?.includes(s.slotId);
    const basePrice = turfConfig.pricePerHour;
    const price = isPeak ? Math.round(basePrice * (turfConfig.peakHourPricing?.multiplier || 1.35)) : basePrice;
    subtotal += price;
  });
  subtotal = subtotal * targetDates.length;

  // 3. Validate Coupon
  let discountAmount = 0;
  let validatedCoupon = null;
  if (couponCode) {
    const foundCoupon = coupons.find(
      (c) => c.code.toUpperCase() === couponCode.toUpperCase().trim() && c.isActive
    );
    if (foundCoupon) {
      if (new Date(foundCoupon.expiryDate) >= new Date()) {
        if (foundCoupon.discountType === 'percentage') {
          discountAmount = Math.min(
            Math.round((subtotal * foundCoupon.discountValue) / 100),
            foundCoupon.maxDiscount || Infinity
          );
        } else {
          discountAmount = Math.min(foundCoupon.discountValue, subtotal);
        }
        foundCoupon.usedCount = (foundCoupon.usedCount || 0) + 1;
        validatedCoupon = foundCoupon.code;
      }
    }
  }

  const finalAmount = Math.max(0, subtotal - discountAmount);
  const recurringGroupId = isRecurring ? `rec-${Date.now()}` : null;
  const createdBookings = [];

  // Create booking records
  targetDates.forEach((bookDate, index) => {
    slots.forEach((slot) => {
      const isPeak = turfConfig.peakHourPricing?.enabled && turfConfig.peakHourPricing.hours?.includes(slot.slotId);
      const basePrice = turfConfig.pricePerHour;
      const slotPrice = isPeak ? Math.round(basePrice * (turfConfig.peakHourPricing?.multiplier || 1.35)) : basePrice;

      const randomDigits = Math.floor(10000 + Math.random() * 90000);
      const newBooking = {
        id: `bk-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
        confirmationCode: `TZ-${randomDigits}`,
        date: bookDate,
        startTime: slot.startTime,
        endTime: slot.endTime,
        slotId: slot.slotId || `${slot.startTime}-${slot.endTime}`,
        sportType,
        userId: req.user ? req.user.id : null,
        customerName: customerName.trim(),
        customerPhone: customerPhone.trim(),
        customerEmail: customerEmail ? customerEmail.trim() : '',
        status: 'booked',
        source: 'online',
        price: slotPrice,
        discount: Math.round(discountAmount / (targetDates.length * slots.length)),
        finalAmount: Math.round(finalAmount / (targetDates.length * slots.length)),
        paymentStatus: 'paid',
        paymentMethod,
        couponApplied: validatedCoupon,
        isRecurring: !!isRecurring,
        recurringGroupId,
        notes: notes || '',
        createdAt: new Date().toISOString(),
      };

      bookings.push(newBooking);
      createdBookings.push(newBooking);
    });
  });

  // Create user notification
  if (req.user) {
    notifications.unshift({
      id: `notif-${Date.now()}`,
      userId: req.user.id,
      type: 'confirmation',
      title: `Booking Confirmed (${sportType.toUpperCase()})`,
      message: `Your reservation for ${date} with ${slots.length} slot(s) is confirmed. Code: ${createdBookings[0].confirmationCode}`,
      link: '/my-bookings',
      isRead: false,
      createdAt: new Date().toISOString(),
    });
  }

  res.status(201).json({
    message: 'Booking confirmed successfully!',
    booking: createdBookings[0],
    allBookings: createdBookings,
    subtotal,
    discountAmount,
    finalAmount,
    confirmationCode: createdBookings[0].confirmationCode,
  });
});

app.get('/api/bookings/my-bookings', requireAuth, (req, res) => {
  const userBookings = bookings
    .filter((b) => b.userId === req.user.id || (b.customerEmail && b.customerEmail.toLowerCase() === req.user.email.toLowerCase()))
    .sort((a, b) => new Date(`${b.date}T${b.startTime}`) - new Date(`${a.date}T${a.startTime}`));

  res.json({ bookings: userBookings });
});

app.patch('/api/bookings/:id/cancel', requireAuth, (req, res) => {
  const { id } = req.params;
  const booking = bookings.find((b) => b.id === id);

  if (!booking) {
    return res.status(404).json({ error: 'Booking not found' });
  }

  // Verify ownership or admin
  const isOwner = booking.userId === req.user.id || booking.customerEmail === req.user.email;
  const isAdmin = req.user.role === 'admin' || req.user.role === 'staff';

  if (!isOwner && !isAdmin) {
    return res.status(403).json({ error: 'Unauthorized to cancel this booking' });
  }

  booking.status = 'cancelled';
  booking.cancelledAt = new Date().toISOString();
  booking.cancelledBy = req.user.role;

  // Add cancellation notification
  if (booking.userId) {
    notifications.unshift({
      id: `notif-${Date.now()}`,
      userId: booking.userId,
      type: 'cancellation',
      title: 'Booking Cancelled',
      message: `Your booking on ${booking.date} (${booking.slotId}) has been cancelled. Refund will be processed as per policy.`,
      link: '/my-bookings',
      isRead: false,
      createdAt: new Date().toISOString(),
    });
  }

  res.json({ message: 'Booking cancelled successfully. Slot is now free.', booking });
});

app.get('/api/bookings/:id', (req, res) => {
  const booking = bookings.find((b) => b.id === req.params.id || b.confirmationCode === req.params.id);
  if (!booking) {
    return res.status(404).json({ error: 'Booking not found' });
  }
  res.json({ booking });
});

// ==========================================
// ADMIN DASHBOARD & MANAGEMENT ROUTES
// ==========================================

app.get('/api/admin/bookings', requireAdmin, (req, res) => {
  const { date, sportType, status, search } = req.query;
  let filtered = [...bookings];

  if (date) {
    filtered = filtered.filter((b) => b.date === date);
  }
  if (sportType && sportType !== 'all') {
    filtered = filtered.filter((b) => b.sportType === sportType);
  }
  if (status && status !== 'all') {
    filtered = filtered.filter((b) => b.status === status);
  }
  if (search) {
    const q = search.toLowerCase();
    filtered = filtered.filter(
      (b) =>
        b.customerName?.toLowerCase().includes(q) ||
        b.customerPhone?.includes(q) ||
        b.confirmationCode?.toLowerCase().includes(q)
    );
  }

  filtered.sort((a, b) => new Date(`${b.date}T${b.startTime}`) - new Date(`${a.date}T${a.startTime}`));

  res.json({
    total: filtered.length,
    bookings: filtered,
  });
});

// Block slot manually by admin (e.g. maintenance, phone booking, offline walk-in)
app.post('/api/admin/bookings/block-slot', requireAdmin, (req, res) => {
  const { date, startTime, endTime, sportType = 'all', reason = 'Offline Ground Booking / Maintenance', customerName = 'Admin Offline Block', customerPhone = '+91 00000 00000' } = req.body;

  if (!date || !startTime || !endTime) {
    return res.status(400).json({ error: 'Date, startTime and endTime required' });
  }

  const existing = bookings.find((b) => b.date === date && b.startTime === startTime && b.status !== 'cancelled');
  if (existing) {
    return res.status(409).json({ error: 'This slot is already booked or blocked' });
  }

  const slotId = `${startTime}-${endTime}`;
  const isPeak = turfConfig.peakHourPricing?.enabled && turfConfig.peakHourPricing.hours?.includes(slotId);
  const basePrice = turfConfig.pricePerHour;
  const price = isPeak ? Math.round(basePrice * (turfConfig.peakHourPricing?.multiplier || 1.35)) : basePrice;

  const newBooking = {
    id: `bk-block-${Date.now()}`,
    confirmationCode: `TZ-BLK${Math.floor(1000 + Math.random() * 9000)}`,
    date,
    startTime,
    endTime,
    slotId,
    sportType: sportType === 'all' ? 'cricket' : sportType,
    userId: null,
    customerName,
    customerPhone,
    customerEmail: 'admin@turfzone.com',
    status: 'booked',
    source: 'offline-admin',
    price,
    discount: 0,
    finalAmount: price,
    paymentStatus: 'paid',
    paymentMethod: 'Cash (Offline)',
    notes: reason,
    createdAt: new Date().toISOString(),
  };

  bookings.push(newBooking);
  res.status(201).json({ message: 'Slot blocked successfully', booking: newBooking });
});

// Admin unbook / release slot
app.delete('/api/admin/bookings/:id/unbook', requireAdmin, (req, res) => {
  const { id } = req.params;
  const index = bookings.findIndex((b) => b.id === id);

  if (index === -1) {
    return res.status(404).json({ error: 'Booking not found' });
  }

  const deleted = bookings.splice(index, 1)[0];
  res.json({ message: 'Booking removed. Slot is instantly released and available.', booking: deleted });
});

// Admin Analytics - Revenue Trend
app.get('/api/admin/analytics/revenue', requireAdmin, (req, res) => {
  const days = req.query.range === '30d' ? 30 : 7;
  const chartData = [];

  for (let i = days - 1; i >= 0; i--) {
    const dateStr = getTodayDateStr(-i);
    const dayBookings = bookings.filter((b) => b.date === dateStr && b.status !== 'cancelled');
    const cricketBookings = dayBookings.filter((b) => b.sportType === 'cricket');
    const footballBookings = dayBookings.filter((b) => b.sportType === 'football');

    const dayRevenue = dayBookings.reduce((acc, curr) => acc + (curr.finalAmount || curr.price || 0), 0);
    const cricketRevenue = cricketBookings.reduce((acc, curr) => acc + (curr.finalAmount || curr.price || 0), 0);
    const footballRevenue = footballBookings.reduce((acc, curr) => acc + (curr.finalAmount || curr.price || 0), 0);

    const d = new Date(dateStr + 'T00:00:00');
    const dayLabel = d.toLocaleDateString('en-US', { weekday: 'short', month: 'numeric', day: 'numeric' });

    chartData.push({
      date: dateStr,
      dayLabel,
      totalRevenue: dayRevenue,
      cricketRevenue,
      footballRevenue,
      totalBookings: dayBookings.length,
      cricketCount: cricketBookings.length,
      footballCount: footballBookings.length,
    });
  }

  const allActiveBookings = bookings.filter((b) => b.status !== 'cancelled');
  const totalRevenueAllTime = allActiveBookings.reduce((acc, curr) => acc + (curr.finalAmount || curr.price || 0), 0);
  const totalBookingsCount = allActiveBookings.length;
  const cricketPercentage = totalBookingsCount > 0 ? Math.round((allActiveBookings.filter((b) => b.sportType === 'cricket').length / totalBookingsCount) * 100) : 50;

  res.json({
    range: `${days}d`,
    summary: {
      totalRevenue: totalRevenueAllTime,
      totalBookings: totalBookingsCount,
      cricketPercentage,
      footballPercentage: 100 - cricketPercentage,
      occupancyRate: '78%',
    },
    chartData,
  });
});

// Admin Analytics - Heatmap (Hourly and Day-of-week occupancy)
app.get('/api/admin/analytics/heatmap', requireAdmin, (req, res) => {
  const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const openHour = 6;
  const closeHour = 24;

  const matrix = [];
  for (let d = 0; d < 7; d++) {
    const row = { day: daysOfWeek[d], hours: [] };
    for (let h = openHour; h < closeHour; h++) {
      const hourStr = `${h.toString().padStart(2, '0')}:00`;
      // Sample mock dynamic heat density based on peak hours
      let baseWeight = h >= 18 && h <= 22 ? 85 : h >= 6 && h <= 9 ? 65 : 30;
      if (d === 0 || d === 6) baseWeight += 15; // Weekend boost
      row.hours.push({
        hour: hourStr,
        occupancy: Math.min(100, Math.round(baseWeight + (Math.sin(h + d) * 10))),
      });
    }
    matrix.push(row);
  }

  res.json({ heatmap: matrix });
});

// Admin Export Bookings CSV
app.get('/api/admin/bookings/export-csv', requireAdmin, (req, res) => {
  const headers = ['Booking ID', 'Confirmation Code', 'Date', 'Start Time', 'End Time', 'Sport', 'Customer Name', 'Phone', 'Email', 'Status', 'Source', 'Price', 'Discount', 'Final Amount', 'Payment Method', 'Created At'];
  const rows = bookings.map((b) => [
    b.id,
    b.confirmationCode,
    b.date,
    b.startTime,
    b.endTime,
    b.sportType,
    `"${b.customerName || ''}"`,
    b.customerPhone || '',
    b.customerEmail || '',
    b.status,
    b.source,
    b.price,
    b.discount || 0,
    b.finalAmount || b.price,
    b.paymentMethod || 'Online',
    b.createdAt,
  ]);

  const csvContent = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');

  res.setHeader('Content-Type', 'text/csv');
  res.setHeader('Content-Disposition', 'attachment; filename="turfzone-bookings-export.csv"');
  res.status(200).send(csvContent);
});

// ==========================================
// REVIEWS ROUTES
// ==========================================

app.get('/api/reviews', (req, res) => {
  res.json({ reviews });
});

app.post('/api/reviews', (req, res) => {
  const { userName, rating, comment, sportType = 'cricket' } = req.body;
  if (!userName || !rating || !comment) {
    return res.status(400).json({ error: 'Name, rating, and comment are required' });
  }

  const newReview = {
    id: `rev-${Date.now()}`,
    userName: userName.trim(),
    userRole: req.user ? 'Verified Player' : 'Community Player',
    rating: Math.min(5, Math.max(1, parseInt(rating, 10) || 5)),
    sportType,
    date: 'Just now',
    comment: comment.trim(),
    verifiedBooking: !!req.user,
    likes: 0,
    createdAt: new Date().toISOString(),
  };

  reviews.unshift(newReview);
  res.status(201).json({ message: 'Review submitted successfully', review: newReview });
});

// ==========================================
// COUPONS ROUTES
// ==========================================

app.get('/api/coupons', (req, res) => {
  res.json({ coupons });
});

app.post('/api/coupons/validate', (req, res) => {
  const { code, subtotal = 0 } = req.body;
  if (!code) {
    return res.status(400).json({ error: 'Coupon code required' });
  }

  const coupon = coupons.find((c) => c.code.toUpperCase() === code.toUpperCase().trim() && c.isActive);
  if (!coupon) {
    return res.status(404).json({ error: 'Invalid or inactive coupon code' });
  }

  if (new Date(coupon.expiryDate) < new Date()) {
    return res.status(400).json({ error: 'This coupon has expired' });
  }

  let discount = 0;
  if (coupon.discountType === 'percentage') {
    discount = Math.min(Math.round((subtotal * coupon.discountValue) / 100), coupon.maxDiscount || Infinity);
  } else {
    discount = Math.min(coupon.discountValue, subtotal);
  }

  res.json({
    valid: true,
    code: coupon.code,
    discountType: coupon.discountType,
    discountValue: coupon.discountValue,
    discountAmount: discount,
    description: coupon.description,
  });
});

app.post('/api/coupons', requireAdmin, (req, res) => {
  const { code, discountType, discountValue, maxDiscount, expiryDate, usageLimit, description } = req.body;
  if (!code || !discountType || !discountValue) {
    return res.status(400).json({ error: 'Code, discountType and discountValue required' });
  }

  const newCoupon = {
    id: `cp-${Date.now()}`,
    code: code.toUpperCase().trim(),
    discountType,
    discountValue: Number(discountValue),
    maxDiscount: maxDiscount ? Number(maxDiscount) : null,
    minBookingHours: 1,
    description: description || `${discountValue}${discountType === 'percentage' ? '%' : ' INR'} off`,
    expiryDate: expiryDate || '2026-12-31',
    usageLimit: Number(usageLimit) || 500,
    usedCount: 0,
    isActive: true,
  };

  coupons.push(newCoupon);
  res.status(201).json({ message: 'Coupon created', coupon: newCoupon });
});

app.put('/api/coupons/:id', requireAdmin, (req, res) => {
  const { id } = req.params;
  const coupon = coupons.find((c) => c.id === id);
  if (!coupon) {
    return res.status(404).json({ error: 'Coupon not found' });
  }

  Object.assign(coupon, req.body);
  res.json({ message: 'Coupon updated', coupon });
});

app.delete('/api/coupons/:id', requireAdmin, (req, res) => {
  const index = coupons.findIndex((c) => c.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ error: 'Coupon not found' });
  }
  const deleted = coupons.splice(index, 1)[0];
  res.json({ message: 'Coupon deleted', coupon: deleted });
});

// ==========================================
// NOTIFICATIONS & WAITLIST
// ==========================================

app.get('/api/notifications', (req, res) => {
  const userNotifs = req.user
    ? notifications.filter((n) => !n.userId || n.userId === req.user.id)
    : notifications.filter((n) => !n.userId);
  res.json({ notifications: userNotifs });
});

app.patch('/api/notifications/:id/read', (req, res) => {
  const notif = notifications.find((n) => n.id === req.params.id);
  if (notif) notif.isRead = true;
  res.json({ success: true });
});

app.post('/api/notifications/read-all', (req, res) => {
  notifications.forEach((n) => {
    if (!n.userId || (req.user && n.userId === req.user.id)) {
      n.isRead = true;
    }
  });
  res.json({ success: true });
});

app.post('/api/waitlist', (req, res) => {
  const { date, slotId, sportType, name, phone, email } = req.body;
  if (!date || !name || !phone) {
    return res.status(400).json({ error: 'Date, name, and phone required' });
  }

  const entry = {
    id: `wl-${Date.now()}`,
    date,
    slotId,
    sportType,
    name,
    phone,
    email,
    status: 'pending',
    createdAt: new Date().toISOString(),
  };

  waitlistEntries.push(entry);
  res.status(201).json({ message: 'Added to waitlist! You will be notified if a slot opens.', entry });
});

// ==========================================
// VITE MIDDLEWARE & SERVER STARTUP
// ==========================================

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`TURFZONE Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
