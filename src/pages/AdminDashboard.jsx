import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useTurf } from '../context/TurfContext';
import api from '../utils/api';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  BarChart,
  Bar,
  Legend
} from 'recharts';
import {
  Shield,
  Calendar,
  DollarSign,
  TrendingUp,
  Users,
  Clock,
  Download,
  Plus,
  Trash2,
  Lock,
  Unlock,
  Search,
  CheckCircle,
  AlertCircle,
  Tag,
  Settings,
  Flame,
  ChevronRight,
  RefreshCw
} from 'lucide-react';

export const AdminDashboard = () => {
  const { user, isAdmin, openAuthModal } = useAuth();
  const { turf, showToast, refreshTurf } = useTurf();

  // Tabs: 'overview' | 'slots' | 'bookings' | 'analytics' | 'coupons' | 'settings'
  const [activeSection, setActiveSection] = useState('overview');

  // Bookings list state
  const [adminBookings, setAdminBookings] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterSport, setFilterSport] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [selectedDate, setSelectedDate] = useState(() => new Date().toISOString().split('T')[0]);
  const [isLoadingBookings, setIsLoadingBookings] = useState(false);

  // Analytics data
  const [analyticsData, setAnalyticsData] = useState(null);
  const [analyticsRange, setAnalyticsRange] = useState('7d');
  const [heatmapData, setHeatmapData] = useState([]);

  // Slot matrix for specific date
  const [dateSlots, setDateSlots] = useState([]);
  const [isBlockModalOpen, setIsBlockModalOpen] = useState(false);
  const [blockStartTime, setBlockStartTime] = useState('18:00');
  const [blockEndTime, setBlockEndTime] = useState('19:00');
  const [blockReason, setBlockReason] = useState('Ground Maintenance / Offline Walk-in');
  const [blockSport, setBlockSport] = useState('cricket');

  // Coupon state
  const [couponsList, setCouponsList] = useState([]);
  const [isCouponModalOpen, setIsCouponModalOpen] = useState(false);
  const [newCouponCode, setNewCouponCode] = useState('');
  const [newCouponType, setNewCouponType] = useState('percentage');
  const [newCouponValue, setNewCouponValue] = useState(15);
  const [newCouponMax, setNewCouponMax] = useState(300);
  const [newCouponDesc, setNewCouponDesc] = useState('');

  // Turf settings edit form
  const [turfPrice, setTurfPrice] = useState(turf?.pricePerHour || 1200);
  const [peakMultiplier, setPeakMultiplier] = useState(turf?.peakHourPricing?.multiplier || 1.35);

  const fetchAdminData = async () => {
    if (!isAdmin) return;
    setIsLoadingBookings(true);
    try {
      // 1. Fetch bookings
      const bookingsRes = await api.get(
        `/admin/bookings?search=${searchTerm}&sportType=${filterSport}&status=${filterStatus}`
      );
      setAdminBookings(bookingsRes.data.bookings || []);

      // 2. Fetch analytics
      const analyticsRes = await api.get(`/admin/analytics/revenue?range=${analyticsRange}`);
      setAnalyticsData(analyticsRes.data);

      // 3. Fetch heatmap
      const heatmapRes = await api.get('/admin/analytics/heatmap');
      setHeatmapData(heatmapRes.data.heatmap || []);

      // 4. Fetch coupons
      const couponsRes = await api.get('/coupons');
      setCouponsList(couponsRes.data.coupons || []);

      // 5. Fetch date slots
      const slotsRes = await api.get(`/bookings/available-slots?date=${selectedDate}`);
      setDateSlots(slotsRes.data.slots || []);
    } catch (err) {
      console.error(err);
      showToast('Failed to load admin telemetry', 'error');
    } finally {
      setIsLoadingBookings(false);
    }
  };

  useEffect(() => {
    if (isAdmin) {
      fetchAdminData();
    }
  }, [isAdmin, analyticsRange, selectedDate]);

  if (!isAdmin) {
    return (
      <div className="min-h-screen py-20 bg-[#FAFAFA] flex items-center justify-center p-4">
        <div className="bg-white p-8 rounded-3xl border border-neutral-200 shadow-xl text-center max-w-md space-y-4">
          <div className="w-14 h-14 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center mx-auto">
            <Shield className="w-8 h-8" />
          </div>
          <h2 className="font-heading font-black text-2xl text-neutral-900">
            Admin Access Required
          </h2>
          <p className="text-xs text-neutral-500">
            Please log in with the administrator or staff credentials to manage ground schedules and revenue analytics.
          </p>
          <button
            onClick={() => openAuthModal('login')}
            className="w-full py-3 bg-neutral-900 text-white font-bold text-xs rounded-xl shadow hover:bg-neutral-800"
          >
            Sign In with Admin Account
          </button>
        </div>
      </div>
    );
  }

  // Action: Block Slot
  const handleBlockSlot = async (e) => {
    e.preventDefault();
    try {
      await api.post('/admin/bookings/block-slot', {
        date: selectedDate,
        startTime: blockStartTime,
        endTime: blockEndTime,
        sportType: blockSport,
        reason: blockReason,
      });
      showToast('Slot blocked successfully', 'success');
      setIsBlockModalOpen(false);
      fetchAdminData();
    } catch (err) {
      showToast(err.response?.data?.error || 'Failed to block slot', 'error');
    }
  };

  // Action: Unbook Slot
  const handleUnbookSlot = async (bookingId) => {
    if (!window.confirm('Are you sure you want to release / unbook this slot?')) return;
    try {
      await api.delete(`/admin/bookings/${bookingId}/unbook`);
      showToast('Slot released and marked Available!', 'success');
      fetchAdminData();
    } catch (err) {
      showToast(err.response?.data?.error || 'Failed to release slot', 'error');
    }
  };

  // Action: Export CSV
  const handleExportCsv = async () => {
    try {
      const response = await api.get('/admin/bookings/export-csv', { responseType: 'blob' });
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `turfzone-bookings-${new Date().toISOString().split('T')[0]}.csv`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      showToast('CSV export downloaded!', 'success');
    } catch (err) {
      showToast('Export failed', 'error');
    }
  };

  // Action: Create Coupon
  const handleCreateCoupon = async (e) => {
    e.preventDefault();
    if (!newCouponCode.trim()) return;
    try {
      await api.post('/coupons', {
        code: newCouponCode,
        discountType: newCouponType,
        discountValue: Number(newCouponValue),
        maxDiscount: Number(newCouponMax),
        description: newCouponDesc || `${newCouponValue}${newCouponType === 'percentage' ? '%' : ' INR'} Off`,
      });
      showToast(`Coupon ${newCouponCode} created!`, 'success');
      setIsCouponModalOpen(false);
      setNewCouponCode('');
      fetchAdminData();
    } catch (err) {
      showToast(err.response?.data?.error || 'Failed to create coupon', 'error');
    }
  };

  // Action: Delete Coupon
  const handleDeleteCoupon = async (couponId) => {
    try {
      await api.delete(`/coupons/${couponId}`);
      showToast('Coupon deleted', 'success');
      fetchAdminData();
    } catch (err) {
      showToast('Failed to delete coupon', 'error');
    }
  };

  // Action: Update Turf Settings
  const handleSaveTurfSettings = async (e) => {
    e.preventDefault();
    try {
      await api.put('/turf', {
        pricePerHour: Number(turfPrice),
        peakHourPricing: {
          ...turf.peakHourPricing,
          multiplier: Number(peakMultiplier),
        },
      });
      showToast('Turf pricing updated successfully!', 'success');
      refreshTurf();
    } catch (err) {
      showToast('Failed to update turf details', 'error');
    }
  };

  const summary = analyticsData?.summary || {
    totalRevenue: 28400,
    totalBookings: adminBookings.length,
    cricketPercentage: 62,
    footballPercentage: 38,
    occupancyRate: '82%',
  };

  return (
    <div className="py-8 bg-[#FAFAFA] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Top Admin Header */}
        <div className="bg-neutral-900 text-white rounded-3xl p-6 sm:p-8 border border-neutral-800 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="bg-amber-500/20 text-amber-300 text-xs font-black uppercase px-3 py-1 rounded-full tracking-wider border border-amber-400/30 inline-flex items-center gap-1.5">
                <Shield className="w-3.5 h-3.5 text-amber-400" />
                Management Console
              </span>
              <span className="text-neutral-500">•</span>
              <span className="text-neutral-300 text-xs font-bold">Single-Venue Operator Mode</span>
            </div>
            <h1 className="font-heading font-black text-3xl sm:text-4xl text-white tracking-tight">
              TURF OPERATIONS & REVENUE
            </h1>
            <p className="text-xs text-neutral-400 mt-1">
              Live ground booking matrix, block/unblock offline slots, pricing multipliers & telemetry.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleExportCsv}
              className="flex items-center gap-2 bg-neutral-800 hover:bg-neutral-700 text-white text-xs font-bold px-4 py-3 rounded-xl border border-neutral-700 transition-colors"
            >
              <Download className="w-4 h-4 text-emerald-400" />
              <span>Export CSV</span>
            </button>
            <button
              onClick={fetchAdminData}
              className="p-3 bg-neutral-800 hover:bg-neutral-700 text-white rounded-xl border border-neutral-700"
              title="Refresh Data"
            >
              <RefreshCw className="w-4 h-4 text-emerald-400" />
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 border-b border-neutral-200">
          {[
            { id: 'overview', label: 'KPIs & Revenue', icon: TrendingUp },
            { id: 'slots', label: 'Slot Matrix & Block', icon: Clock },
            { id: 'bookings', label: `All Bookings (${adminBookings.length})`, icon: Calendar },
            { id: 'coupons', label: 'Promo Coupons', icon: Tag },
            { id: 'settings', label: 'Turf Rates & Settings', icon: Settings },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeSection === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveSection(tab.id)}
                className={`flex items-center gap-2 px-5 py-3 rounded-2xl text-xs font-bold transition-all whitespace-nowrap ${
                  isActive
                    ? 'bg-neutral-900 text-white shadow-sm'
                    : 'bg-white border border-neutral-200 text-neutral-700 hover:bg-neutral-100'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-emerald-400' : 'text-neutral-500'}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* SECTION 1: OVERVIEW & REVENUE ANALYTICS */}
        {activeSection === 'overview' && (
          <div className="space-y-6">
            {/* KPI Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-6 bg-white rounded-3xl border border-neutral-200 shadow-xs space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-neutral-500 uppercase tracking-wider">
                    Total Revenue
                  </span>
                  <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
                    ₹
                  </div>
                </div>
                <div className="font-heading font-black text-3xl text-neutral-900 font-mono">
                  ₹{summary.totalRevenue.toLocaleString()}
                </div>
                <div className="text-[11px] text-emerald-600 font-semibold">
                  +18% vs last week
                </div>
              </div>

              <div className="p-6 bg-white rounded-3xl border border-neutral-200 shadow-xs space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-neutral-500 uppercase tracking-wider">
                    Total Bookings
                  </span>
                  <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
                    🏏
                  </div>
                </div>
                <div className="font-heading font-black text-3xl text-neutral-900 font-mono">
                  {summary.totalBookings}
                </div>
                <div className="text-[11px] text-neutral-500">
                  {summary.cricketPercentage}% Cricket • {summary.footballPercentage}% Football
                </div>
              </div>

              <div className="p-6 bg-white rounded-3xl border border-neutral-200 shadow-xs space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-neutral-500 uppercase tracking-wider">
                    Ground Occupancy
                  </span>
                  <div className="w-8 h-8 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold">
                    🔥
                  </div>
                </div>
                <div className="font-heading font-black text-3xl text-neutral-900 font-mono">
                  {summary.occupancyRate}
                </div>
                <div className="text-[11px] text-neutral-500">
                  Peak hours (6-11PM) 95% booked
                </div>
              </div>

              <div className="p-6 bg-white rounded-3xl border border-neutral-200 shadow-xs space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-neutral-500 uppercase tracking-wider">
                    Active Coupons
                  </span>
                  <div className="w-8 h-8 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold">
                    %
                  </div>
                </div>
                <div className="font-heading font-black text-3xl text-neutral-900 font-mono">
                  {couponsList.filter((c) => c.isActive).length}
                </div>
                <div className="text-[11px] text-neutral-500">
                  Active promo campaigns running
                </div>
              </div>
            </div>

            {/* Revenue Area Chart */}
            <div className="p-6 bg-white rounded-3xl border border-neutral-200 shadow-sm space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="font-heading font-black text-xl text-neutral-900">
                    Revenue & Booking Velocity
                  </h3>
                  <p className="text-xs text-neutral-500">
                    Daily gross booking earnings broken down by Cricket and Football arenas
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setAnalyticsRange('7d')}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold ${
                      analyticsRange === '7d'
                        ? 'bg-neutral-900 text-white'
                        : 'bg-neutral-100 text-neutral-600'
                    }`}
                  >
                    Past 7 Days
                  </button>
                  <button
                    onClick={() => setAnalyticsRange('30d')}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold ${
                      analyticsRange === '30d'
                        ? 'bg-neutral-900 text-white'
                        : 'bg-neutral-100 text-neutral-600'
                    }`}
                  >
                    Past 30 Days
                  </button>
                </div>
              </div>

              <div className="h-72 w-full pt-4">
                {analyticsData?.chartData ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={analyticsData.chartData}>
                      <defs>
                        <linearGradient id="colorTotal" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#10b981" stopOpacity={0.4} />
                          <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                      <XAxis dataKey="dayLabel" stroke="#94a3b8" fontSize={11} />
                      <YAxis stroke="#94a3b8" fontSize={11} tickFormatter={(v) => `₹${v}`} />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: '#0f172a',
                          borderRadius: '16px',
                          border: 'none',
                          color: '#fff',
                          fontSize: '12px',
                        }}
                      />
                      <Area
                        type="monotone"
                        dataKey="totalRevenue"
                        stroke="#10b981"
                        strokeWidth={3}
                        fillOpacity={1}
                        fill="url(#colorTotal)"
                        name="Gross Revenue (INR)"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="h-full flex items-center justify-center text-neutral-400 text-xs">
                    Loading Analytics...
                  </div>
                )}
              </div>
            </div>

            {/* Occupancy Heatmap */}
            <div className="p-6 bg-white rounded-3xl border border-neutral-200 shadow-sm space-y-4">
              <h3 className="font-heading font-black text-xl text-neutral-900">
                Weekly Slot Occupancy Heatmap
              </h3>
              <p className="text-xs text-neutral-500">
                Hourly demand density across days of the week (Darker green = Higher demand)
              </p>

              <div className="overflow-x-auto">
                <div className="min-w-[700px] space-y-1.5">
                  {heatmapData.map((row) => (
                    <div key={row.day} className="flex items-center gap-2">
                      <span className="w-10 text-xs font-bold text-neutral-700">{row.day}</span>
                      <div className="flex-1 grid grid-cols-18 gap-1">
                        {row.hours.map((h, i) => {
                          const occ = h.occupancy;
                          const bg =
                            occ > 80
                              ? 'bg-emerald-600 text-white'
                              : occ > 50
                              ? 'bg-emerald-300 text-neutral-900'
                              : occ > 25
                              ? 'bg-emerald-100 text-neutral-700'
                              : 'bg-neutral-100 text-neutral-400';

                          return (
                            <div
                              key={i}
                              title={`${row.day} ${h.hour}: ${occ}% Occupied`}
                              className={`h-7 rounded text-[9px] font-mono flex items-center justify-center cursor-pointer transition-transform hover:scale-110 ${bg}`}
                            >
                              {occ}%
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* SECTION 2: LIVE SLOT MATRIX & BLOCK / UNBOOK */}
        {activeSection === 'slots' && (
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-3xl border border-neutral-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="font-heading font-black text-xl text-neutral-900">
                  Daily Slot Schedule & Override Matrix
                </h3>
                <p className="text-xs text-neutral-500">
                  Select a date to view reservations, manually block slots for phone walk-ins, or release booked slots.
                </p>
              </div>

              <div className="flex items-center gap-3">
                <input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="px-3.5 py-2 text-xs font-bold border rounded-xl bg-neutral-50 focus:ring-2 focus:ring-emerald-500"
                />
                <button
                  onClick={() => setIsBlockModalOpen(true)}
                  className="flex items-center gap-1.5 bg-neutral-900 hover:bg-neutral-800 text-white text-xs font-bold px-4 py-2.5 rounded-xl shadow transition-colors"
                >
                  <Lock className="w-3.5 h-3.5 text-amber-400" />
                  <span>Block Slot (Offline)</span>
                </button>
              </div>
            </div>

            {/* Slot Matrix Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
              {dateSlots.map((slot) => {
                const isAvailable = slot.isAvailable;
                const isBooked = !isAvailable;

                return (
                  <div
                    key={slot.slotId}
                    className={`p-4 rounded-2xl border transition-all flex flex-col justify-between h-36 ${
                      isAvailable
                        ? 'bg-white border-neutral-200'
                        : 'bg-neutral-900 border-neutral-800 text-white shadow-md'
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="font-heading font-black text-base font-mono">
                          {slot.startTime} - {slot.endTime}
                        </div>
                        <div className="text-[11px] font-semibold mt-0.5">
                          {isAvailable ? (
                            <span className="text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
                              ● Available (₹{slot.price})
                            </span>
                          ) : (
                            <span className="text-amber-300 bg-neutral-800 px-2 py-0.5 rounded flex items-center gap-1 inline-flex">
                              <Lock className="w-2.5 h-2.5" />
                              <span>Booked: {slot.bookedBy || 'Reserved'}</span>
                            </span>
                          )}
                        </div>
                      </div>

                      {slot.isPeak && (
                        <span className="text-[10px] font-bold bg-amber-500/20 text-amber-400 px-1.5 py-0.5 rounded">
                          Peak
                        </span>
                      )}
                    </div>

                    <div className="pt-3 border-t border-dashed border-current/10 flex items-center justify-between text-xs">
                      <span className="text-neutral-500">
                        {slot.bookedSport ? slot.bookedSport.toUpperCase() : 'Single Ground'}
                      </span>

                      {isBooked ? (
                        <button
                          onClick={() => handleUnbookSlot(slot.bookingId)}
                          className="px-2.5 py-1 bg-rose-600 hover:bg-rose-500 text-white rounded-lg font-bold text-[11px] flex items-center gap-1 shadow"
                        >
                          <Unlock className="w-3 h-3" />
                          <span>Release / Unbook</span>
                        </button>
                      ) : (
                        <button
                          onClick={() => {
                            setBlockStartTime(slot.startTime);
                            setBlockEndTime(slot.endTime);
                            setIsBlockModalOpen(true);
                          }}
                          className="px-2.5 py-1 bg-neutral-100 hover:bg-neutral-200 text-neutral-800 rounded-lg font-bold text-[11px]"
                        >
                          Block Slot
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* SECTION 3: ALL BOOKINGS SEARCHABLE TABLE */}
        {activeSection === 'bookings' && (
          <div className="bg-white rounded-3xl p-6 border border-neutral-200 shadow-sm space-y-4">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="relative flex-1 max-w-md">
                <Search className="w-4 h-4 text-neutral-400 absolute left-3 top-3" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  onKeyUp={(e) => e.key === 'Enter' && fetchAdminData()}
                  placeholder="Search player name, phone, code (TZ-XXXX)..."
                  className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-neutral-300 focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div className="flex items-center gap-2">
                <select
                  value={filterSport}
                  onChange={(e) => setFilterSport(e.target.value)}
                  className="px-3 py-2 text-xs font-bold rounded-xl border border-neutral-300 bg-neutral-50"
                >
                  <option value="all">All Sports</option>
                  <option value="cricket">Cricket</option>
                  <option value="football">Football</option>
                </select>

                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="px-3 py-2 text-xs font-bold rounded-xl border border-neutral-300 bg-neutral-50"
                >
                  <option value="all">All Statuses</option>
                  <option value="booked">Booked</option>
                  <option value="cancelled">Cancelled</option>
                </select>
              </div>
            </div>

            {/* Bookings Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-neutral-900 text-white uppercase text-[10px] tracking-wider">
                    <th className="p-3.5 rounded-l-xl">Ref ID</th>
                    <th className="p-3.5">Customer & Phone</th>
                    <th className="p-3.5">Sport</th>
                    <th className="p-3.5">Date & Slot</th>
                    <th className="p-3.5">Amount</th>
                    <th className="p-3.5">Source</th>
                    <th className="p-3.5">Status</th>
                    <th className="p-3.5 rounded-r-xl text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-100 font-medium">
                  {adminBookings.map((b) => (
                    <tr key={b.id} className="hover:bg-neutral-50">
                      <td className="p-3.5 font-mono font-bold text-neutral-900">
                        {b.confirmationCode}
                      </td>
                      <td className="p-3.5">
                        <div className="font-bold text-neutral-900">{b.customerName}</div>
                        <div className="text-[11px] text-neutral-500">{b.customerPhone}</div>
                      </td>
                      <td className="p-3.5">
                        <span className="bg-emerald-50 text-emerald-800 px-2 py-0.5 rounded font-bold uppercase text-[10px]">
                          {b.sportType}
                        </span>
                      </td>
                      <td className="p-3.5">
                        <div className="font-bold text-neutral-900">{b.date}</div>
                        <div className="font-mono text-neutral-500">{b.slotId}</div>
                      </td>
                      <td className="p-3.5 font-mono font-black text-emerald-600">
                        ₹{b.finalAmount || b.price}
                      </td>
                      <td className="p-3.5">
                        <span className="text-[10px] font-semibold text-neutral-600">
                          {b.source === 'offline-admin' ? 'Offline Walk-in' : 'Online Web'}
                        </span>
                      </td>
                      <td className="p-3.5">
                        <span
                          className={`px-2 py-0.5 rounded text-[10px] font-extrabold uppercase ${
                            b.status === 'booked'
                              ? 'bg-emerald-100 text-emerald-800'
                              : 'bg-rose-100 text-rose-800'
                          }`}
                        >
                          {b.status}
                        </span>
                      </td>
                      <td className="p-3.5 text-right">
                        {b.status === 'booked' && (
                          <button
                            onClick={() => handleUnbookSlot(b.id)}
                            className="text-rose-600 hover:text-rose-700 font-bold text-[11px] bg-rose-50 px-2 py-1 rounded"
                          >
                            Unbook / Cancel
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* SECTION 4: COUPON MANAGEMENT */}
        {activeSection === 'coupons' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-heading font-black text-xl text-neutral-900">
                  Promotional Coupon Codes
                </h3>
                <p className="text-xs text-neutral-500">
                  Manage active percentage and flat discounts applied at checkout.
                </p>
              </div>
              <button
                onClick={() => setIsCouponModalOpen(true)}
                className="flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold px-4 py-2.5 rounded-xl shadow"
              >
                <Plus className="w-4 h-4 stroke-[3]" />
                <span>New Coupon</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {couponsList.map((cp) => (
                <div
                  key={cp.id}
                  className="bg-white p-5 rounded-3xl border border-neutral-200 shadow-sm flex flex-col justify-between space-y-4"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <span className="font-mono font-black text-xl text-neutral-900 tracking-wider">
                        {cp.code}
                      </span>
                      <p className="text-xs text-neutral-600 mt-1">{cp.description}</p>
                    </div>
                    <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold uppercase px-2 py-0.5 rounded">
                      {cp.discountValue}
                      {cp.discountType === 'percentage' ? '% Off' : ' INR Off'}
                    </span>
                  </div>

                  <div className="pt-3 border-t border-neutral-100 flex items-center justify-between text-xs text-neutral-500">
                    <span>Used: {cp.usedCount || 0} times</span>
                    <button
                      onClick={() => handleDeleteCoupon(cp.id)}
                      className="text-rose-600 hover:text-rose-700 font-bold flex items-center gap-1"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Delete</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* SECTION 5: TURF SETTINGS */}
        {activeSection === 'settings' && (
          <div className="bg-white p-7 rounded-3xl border border-neutral-200 shadow-sm max-w-2xl space-y-6">
            <div>
              <h3 className="font-heading font-black text-xl text-neutral-900">
                Ground Configuration & Pricing Controls
              </h3>
              <p className="text-xs text-neutral-500 mt-0.5">
                Update base rates, peak-hour multiplier, and operating hours.
              </p>
            </div>

            <form onSubmit={handleSaveTurfSettings} className="space-y-4 text-xs font-semibold">
              <div>
                <label className="block text-neutral-700 mb-1">Base Price Per Hour (INR)</label>
                <input
                  type="number"
                  value={turfPrice}
                  onChange={(e) => setTurfPrice(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-neutral-300 font-bold"
                />
              </div>

              <div>
                <label className="block text-neutral-700 mb-1">Peak Hour Multiplier (6 PM – 11 PM)</label>
                <input
                  type="number"
                  step="0.05"
                  value={peakMultiplier}
                  onChange={(e) => setPeakMultiplier(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-neutral-300 font-bold"
                />
                <span className="text-[11px] text-neutral-400 font-normal mt-1 block">
                  Current calculated peak rate: ₹{Math.round(turfPrice * peakMultiplier)}/hr
                </span>
              </div>

              <button
                type="submit"
                className="py-3 px-6 bg-neutral-900 hover:bg-neutral-800 text-white font-bold text-xs rounded-xl shadow"
              >
                Save Turf Configuration
              </button>
            </form>
          </div>
        )}

        {/* BLOCK SLOT MODAL */}
        {isBlockModalOpen && (
          <div className="fixed inset-0 z-50 bg-neutral-950/80 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl w-full max-w-md p-6 shadow-2xl border border-neutral-200 space-y-4">
              <h3 className="font-heading font-black text-lg text-neutral-900">
                Block Slot for {selectedDate}
              </h3>
              <form onSubmit={handleBlockSlot} className="space-y-3 text-xs">
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="font-bold block mb-1">Start Time</label>
                    <input
                      type="text"
                      value={blockStartTime}
                      onChange={(e) => setBlockStartTime(e.target.value)}
                      className="w-full px-3 py-2 border rounded-xl font-mono font-bold"
                    />
                  </div>
                  <div>
                    <label className="font-bold block mb-1">End Time</label>
                    <input
                      type="text"
                      value={blockEndTime}
                      onChange={(e) => setBlockEndTime(e.target.value)}
                      className="w-full px-3 py-2 border rounded-xl font-mono font-bold"
                    />
                  </div>
                </div>

                <div>
                  <label className="font-bold block mb-1">Sport Arena</label>
                  <select
                    value={blockSport}
                    onChange={(e) => setBlockSport(e.target.value)}
                    className="w-full px-3 py-2 border rounded-xl font-bold"
                  >
                    <option value="cricket">Cricket Arena</option>
                    <option value="football">Football Arena</option>
                    <option value="all">Full Ground (Maintenance)</option>
                  </select>
                </div>

                <div>
                  <label className="font-bold block mb-1">Reason / Notes</label>
                  <input
                    type="text"
                    value={blockReason}
                    onChange={(e) => setBlockReason(e.target.value)}
                    placeholder="e.g. Phone walk-in by Ramesh"
                    className="w-full px-3 py-2 border rounded-xl"
                  />
                </div>

                <div className="flex gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setIsBlockModalOpen(false)}
                    className="flex-1 py-2.5 bg-neutral-100 text-neutral-800 font-bold rounded-xl"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 py-2.5 bg-neutral-900 text-white font-bold rounded-xl"
                  >
                    Confirm Block
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* CREATE COUPON MODAL */}
        {isCouponModalOpen && (
          <div className="fixed inset-0 z-50 bg-neutral-950/80 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl w-full max-w-md p-6 shadow-2xl border border-neutral-200 space-y-4">
              <h3 className="font-heading font-black text-lg text-neutral-900">
                Create Promo Coupon
              </h3>
              <form onSubmit={handleCreateCoupon} className="space-y-3 text-xs">
                <div>
                  <label className="font-bold block mb-1">Coupon Code (Uppercase)</label>
                  <input
                    type="text"
                    required
                    value={newCouponCode}
                    onChange={(e) => setNewCouponCode(e.target.value.toUpperCase())}
                    placeholder="e.g. WEEKEND25"
                    className="w-full px-3 py-2 border rounded-xl font-mono font-bold uppercase"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="font-bold block mb-1">Discount Type</label>
                    <select
                      value={newCouponType}
                      onChange={(e) => setNewCouponType(e.target.value)}
                      className="w-full px-3 py-2 border rounded-xl font-bold"
                    >
                      <option value="percentage">Percentage (%)</option>
                      <option value="flat">Flat (INR)</option>
                    </select>
                  </div>
                  <div>
                    <label className="font-bold block mb-1">Discount Value</label>
                    <input
                      type="number"
                      required
                      value={newCouponValue}
                      onChange={(e) => setNewCouponValue(e.target.value)}
                      className="w-full px-3 py-2 border rounded-xl font-bold"
                    />
                  </div>
                </div>

                <div>
                  <label className="font-bold block mb-1">Description</label>
                  <input
                    type="text"
                    value={newCouponDesc}
                    onChange={(e) => setNewCouponDesc(e.target.value)}
                    placeholder="e.g. 20% discount on first match"
                    className="w-full px-3 py-2 border rounded-xl"
                  />
                </div>

                <div className="flex gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setIsCouponModalOpen(false)}
                    className="flex-1 py-2.5 bg-neutral-100 text-neutral-800 font-bold rounded-xl"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 py-2.5 bg-emerald-600 text-white font-bold rounded-xl"
                  >
                    Publish Coupon
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
