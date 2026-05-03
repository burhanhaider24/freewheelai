/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef, useMemo } from 'react';
import { 
  Car, 
  Droplets, 
  Search, 
  MapPin, 
  MessageCircle, 
  History, 
  Home as HomeIcon, 
  ChevronRight, 
  User, 
  ArrowLeft, 
  MoreHorizontal, 
  Send, 
  CheckCircle2,
  Star,
  Clock, 
  Map as MapIcon, 
  LayoutDashboard, 
  Calendar,
  X,
  Info,
  TrendingUp,
  ArrowRight,
  ArrowUp,
  ArrowDown,
  Settings,
  ChevronDown,
  BarChart3,
  PieChart as PieIcon,
  Filter
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip as ChartTooltip, 
  BarChart, 
  Bar, 
  Cell 
} from 'recharts';

// --- Types & Data ---

type Screen = 'ONBOARDING' | 'BUSINESS_SELECTION' | 'DASHBOARD' | 'BOOKING' | 'HOME_VISIT' | 'HISTORY' | 'MAP' | 'CHATBOT' | 'ADMIN';
type ServiceType = 'wash' | 'inspection';
type BusinessType = 'wash' | 'inspection' | null;

interface Booking {
  id: string;
  type: string;
  center: string;
  date: string;
  time: string;
  status: 'Pending' | 'Confirmed' | 'Completed' | 'Rejected';
  price: number;
}

const WASH_CENTERS = [
  { id: 'w1', name: 'Blue Area Auto Wash', dist: '1.2 km', rate: 4.8, price: 'Rs.800–1,500' },
  { id: 'w2', name: 'F-10 Express Wash', dist: '2.5 km', rate: 4.5, price: 'Rs.600–1,200' },
  { id: 'w3', name: 'G-9 ProWash Center', dist: '3.1 km', rate: 4.3, price: 'Rs.700–1,400' },
  { id: 'w4', name: 'Bahria Car Spa', dist: '4.8 km', rate: 4.9, price: 'Rs.1,200–2,000' },
];

const INSPECTION_CENTERS = [
  { id: 'i1', name: 'Honda Civic Center Islamabad', dist: '2.0 km', rate: 4.9, price: 'Rs.2,500–6,000' },
  { id: 'i2', name: 'Atlas Honda Workshop', dist: '3.4 km', rate: 4.7, price: 'Rs.3,000–7,000' },
  { id: 'i3', name: 'AutoPro Service Center', dist: '4.1 km', rate: 4.4, price: 'Rs.1,800–4,500' },
];

const MAP_CENTERS = [
  { id: 'w1', x: 30, y: 25 },
  { id: 'i1', x: 25, y: 75 },
  { id: 'w2', x: 75, y: 35 },
  { id: 'i2', x: 65, y: 65 },
  { id: 'w3', x: 15, y: 50 },
  { id: 'i3', x: 90, y: 45 },
  { id: 'w4', x: 60, y: 20 },
];


const TRIVIA = [
  "Did you know? Honda's first car was the T360 delivery truck in 1963.",
  "Islamabad is one of the greenest cities in South Asia, but dust can clog your filter 2x faster!",
  "Regular washing prevents Islamabad's mixed climate from corroding your car's underbody.",
  "90% of overheating issues are caused by low coolant or a faulty fan.",
  "Driving with low tire pressure can increase fuel consumption by up to 5%."
];

const CHAT_QA = [
  { keywords: ['oil', 'oil change'], answer: "🛢️ Change engine oil every 3,000–5,000 km or every 2 months for Honda City/Civic. Use 5W-30 fully synthetic. Ignoring this damages the engine and voids warranty." },
  { keywords: ['tire', 'tyre', 'pressure'], answer: "🔧 Honda City/Civic tire pressure:\nFront: 32–35 PSI, Rear: 30–33 PSI.\nCheck when cold (before driving). Low pressure increases fuel consumption." },
  { keywords: ['overheating', 'overheat', 'temperature'], answer: "🌡️ Pull over immediately. Turn off AC, turn heater ON to drain engine heat. Do NOT open radiator cap while hot. Wait 30 minutes before checking coolant." },
  { keywords: ['start', 'starting'], answer: "🔑 Check these in order:\n1. Battery — is it dead? Jump-start it.\n2. Fuel — is the tank empty?\n3. Starter motor — do you hear a click?\n4. If nothing works, call a mechanic." },
  { keywords: ['battery'], answer: "🔋 Honda batteries last 2–4 years. Signs of a weak battery: slow engine crank, dim headlights at idle, dashboard warning light. If over 3 years old, replace proactively." },
  { keywords: ['brake', 'brakes', 'squeaking'], answer: "🛑 Replace brake pads every 30,000–40,000 km. Warning signs: squealing, grinding, vibration, longer stopping distance. Never ignore brake issues — it's a safety risk." },
  { keywords: ['steering', 'stiff', 'hard'], answer: "🔄 Stiff or heavy steering on Honda City means EPS (Electric Power Steering) motor issue. Do NOT ignore this. Book an inspection at a Honda service center immediately." },
  { keywords: ['filter', 'air filter'], answer: "💨 Replace engine air filter every 15,000–20,000 km. A clogged filter reduces fuel efficiency by 10% and weakens acceleration. Cost: Rs.500–1,500. Quick 10-minute job." },
  { keywords: ['fuel', 'petrol', 'gas'], answer: "⛽ Use RON 92 or higher for Honda City/Civic. Fill at PSO, Shell, or Total branded stations. Avoid roadside pumps — impure fuel damages fuel injectors." },
  { keywords: ['warning', 'light', 'lamp'], answer: "⚠️ Red engine light = go to workshop NOW. Yellow oil can = check oil level immediately. Battery icon = charging system issue today. Temperature gauge red = pull over immediately." },
];

const DAILY_STATS = [
  { label: 'Mon', revenue: 4500, customers: 12 },
  { label: 'Tue', revenue: 5200, customers: 15 },
  { label: 'Wed', revenue: 3800, customers: 10 },
  { label: 'Thu', revenue: 6100, customers: 18 },
  { label: 'Fri', revenue: 7500, customers: 22 },
  { label: 'Sat', revenue: 9200, customers: 28 },
  { label: 'Sun', revenue: 4100, customers: 13 },
];

const WEEKLY_STATS = [
  { label: 'Week 1', revenue: 35000, customers: 85 },
  { label: 'Week 2', revenue: 42000, customers: 110 },
  { label: 'Week 3', revenue: 39000, customers: 95 },
  { label: 'Week 4', revenue: 48000, customers: 120 },
];

const MONTHLY_STATS = [
  { label: 'Jan', revenue: 150000 },
  { label: 'Feb', revenue: 185000 },
  { label: 'Mar', revenue: 210000 },
  { label: 'Apr', revenue: 195000 },
  { label: 'May', revenue: 240000 },
];

// --- Sub-Components ---

const Button = ({ children, onClick, variant = 'primary', className = '', disabled = false }: any) => {
  const variants = {
    primary: 'bg-primary-blue text-white shadow-lg active:scale-[0.98]',
    outline: 'border border-border-dim text-text-primary hover:bg-white/5 active:scale-[0.98]',
    accent: 'bg-accent-teal text-white active:scale-[0.98]',
    danger: 'bg-accent-red text-white active:scale-[0.98]',
    ghost: 'text-text-secondary hover:text-text-primary active:scale-[0.98]'
  };
  return (
    <button 
      onClick={onClick}
      disabled={disabled}
      className={`px-5 py-3.5 rounded-[14px] font-medium transition-all ${variants[variant as keyof typeof variants]} ${disabled ? 'opacity-50 grayscale cursor-not-allowed shadow-none scale-100' : ''} ${className}`}
    >
      {children}
    </button>
  );
};

const Card = ({ children, className = '', ...props }: any) => (
  <div className={`bg-card border border-border-dim rounded-[16px] overflow-hidden ${className}`} {...props}>
    {children}
  </div>
);

// --- Main App Component ---

export default function App() {
  const [screen, setScreen] = useState<Screen>('ONBOARDING');
  const [name, setName] = useState('');
  const [lastOilMonth, setLastOilMonth] = useState('');
  const [lastOilYear, setLastOilYear] = useState('');
  const [userName, setUserName] = useState('');
  const [bookings, setBookings] = useState<Booking[]>([
    { id: 'BK001', type: 'Car Wash', center: 'Blue Area Auto Wash', date: 'Dec 20 2024', time: '10:00 AM', status: 'Completed', price: 1200 },
    { id: 'BK002', type: 'Inspection', center: 'Honda Civic Center', date: 'Nov 15 2024', time: '02:00 PM', status: 'Completed', price: 4500 },
  ]);
  const [bookingSortOrder, setBookingSortOrder] = useState<'asc' | 'desc'>('desc');
  const [bookingType, setBookingType] = useState<ServiceType>('wash');
  const [activeTab, setActiveTab] = useState(0);
  const [selectedCenterId, setSelectedCenterId] = useState<string | null>(null);
  const [mapTranslate, setMapTranslate] = useState({ x: 0, y: 0 });
  const [userLocation, setUserLocation] = useState<{ x: number, y: number } | null>(null);
  const [mapFilter, setMapFilter] = useState<'All' | 'wash' | 'inspection'>('All');
  const [businessType, setBusinessType] = useState<BusinessType>(null);
  
  const locateUser = () => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition((position) => {
        setUserLocation({ x: 50, y: 50 });
        setMapTranslate({ x: 0, y: 0 });
        // Auto-select nearest center if in Map mode
        if (nearestCenterId) {
          setTimeout(() => handleCenterSelect(nearestCenterId), 500);
        }
      }, (error) => {
        setUserLocation({ x: 50, y: 50 });
        setMapTranslate({ x: 0, y: 0 });
        if (nearestCenterId) {
          setTimeout(() => handleCenterSelect(nearestCenterId), 500);
        }
      });
    } else {
      setUserLocation({ x: 50, y: 50 });
      setMapTranslate({ x: 0, y: 0 });
      if (nearestCenterId) {
          setTimeout(() => handleCenterSelect(nearestCenterId), 500);
      }
    }
  };

  useEffect(() => {
    if (activeTab === 3) locateUser();
  }, [activeTab]);

  const [washAppointments, setWashAppointments] = useState<any[]>([]);
  const [inspectionAppointments, setInspectionAppointments] = useState<any[]>([]);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // Initialize independent business data
  useEffect(() => {
    const mockWash = [
      { id: 1, name: 'Ali Raza', type: 'Extreme Wash', time: '10:00 AM', status: 'Confirmed', stage: 'Washing', price: 1200 },
      { id: 2, name: 'Sara Khan', type: 'Interior Polish', time: '11:30 AM', status: 'Confirmed', stage: 'Washing', price: 2500 },
      { id: 3, name: 'Hamza Ahmed', type: 'Standard Wash', time: '12:00 PM', status: 'Pending', stage: 'Reception', price: 800 },
    ];
    const mockInsp = [
      { id: 101, name: 'Usman Sheikh', type: 'Full Diagnostic', time: '09:00 AM', status: 'Confirmed', stage: 'Registration', price: 3500 },
      { id: 102, name: 'Fatima Malik', type: 'Pre-Purchase', time: '10:30 AM', status: 'Confirmed', stage: 'Diagnostic', price: 6000 },
    ];
    setWashAppointments(mockWash);
    setInspectionAppointments(mockInsp);
  }, []);

  // Success states
  const [showSuccess, setShowSuccess] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  // Oil Change Status Logic
  const oilStatus = useMemo(() => {
    if (!lastOilMonth || !lastOilYear) return null;
    const now = new Date();
    const lastDate = new Date(parseInt(lastOilYear), parseInt(lastOilMonth) - 1, 1);
    const diffMonths = (now.getFullYear() - lastDate.getFullYear()) * 12 + (now.getMonth() - lastDate.getMonth());
    
    if (diffMonths <= 1) return { label: 'Green', text: 'Oil OK', color: 'text-accent-teal', border: 'border-accent-teal' };
    if (diffMonths === 2) return { label: 'Orange', text: 'Due Soon', color: 'text-accent-orange', border: 'border-accent-orange' };
    return { label: 'Red', text: 'Overdue', color: 'text-accent-red', border: 'border-accent-red' };
  }, [lastOilMonth, lastOilYear]);

  const sortedCentersByProximity = useMemo(() => {
    const centers = [...WASH_CENTERS, ...INSPECTION_CENTERS];
    // Since user location is mocked at (50, 50) for now
    const userX = 50;
    const userY = 50;
    
    return centers.map(c => {
      const pos = MAP_CENTERS.find(p => p.id === c.id);
      if (!pos) return { ...c, distanceFactor: 999 };
      const dist = Math.sqrt(Math.pow(pos.x - userX, 2) + Math.pow(pos.y - userY, 2));
      return { ...c, distanceFactor: dist };
    }).sort((a, b) => a.distanceFactor - b.distanceFactor);
  }, []);

  const nearestCenterId = sortedCentersByProximity[0]?.id;

  const handleBook = (center: string, priceText: string, time: string) => {
    const newBooking: Booking = {
      id: `BK${Math.floor(1000 + Math.random() * 9000)}`,
      type: bookingType === 'wash' ? 'Car Wash' : 'Inspection',
      center,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      time,
      status: 'Pending',
      price: parseInt(priceText.replace(/[^0-9]/g, '')) || 1000
    };
    setBookings([newBooking, ...bookings]);
    setSuccessMsg('Booking Confirmed! Pay at center.');
    setShowSuccess(true);
  };

  const handleCenterSelect = (id: string | null) => {
    setSelectedCenterId(id);
    if (!id) {
       setMapTranslate({ x: 0, y: 0 });
       return;
    }

    // Map center logic: move the map so the pin is in the center
    const pos = MAP_CENTERS.find(p => p.id === id);
    if (pos) {
      setMapTranslate({ 
        x: (50 - pos.x) * 2, // Multiply for exaggerated movement feel on 200% map
        y: (50 - pos.y) * 2 
      });
    }

    const element = document.getElementById(`center-card-${id}`);
    if (element && scrollContainerRef.current) {
      scrollContainerRef.current.scrollTo({
        left: element.offsetLeft - 24,
        behavior: 'smooth'
      });
    }
  };

  const handleHomeService = (type: string, price: number) => {
    const newBooking: Booking = {
      id: `BK${Math.floor(1000 + Math.random() * 9000)}`,
      type: `Home: ${type}`,
      center: 'Your Address',
      date: 'Today',
      time: 'ETA 25-40 min',
      status: 'Confirmed',
      price
    };
    setBookings([newBooking, ...bookings]);
    setSuccessMsg('Mechanic Assigned! ETA: 25–40 minutes');
    setShowSuccess(true);
  };

  if (showSuccess) {
    return (
      <div className="fixed inset-0 z-50 bg-background flex flex-col items-center justify-center p-8">
        <motion.div 
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="w-24 h-24 bg-accent-teal rounded-full flex items-center justify-center mb-6"
        >
          <CheckCircle2 size={48} className="text-white" />
        </motion.div>
        <h2 className="text-2xl font-bold mb-2 text-center">{successMsg}</h2>
        <p className="text-text-secondary text-center mb-10">We've updated your dash with the latest info.</p>
        <Button className="w-full" onClick={() => { setShowSuccess(false); setScreen('DASHBOARD'); setActiveTab(0); }}>
          Go to Dashboard
        </Button>
      </div>
    );
  }

  return (
    <div className="max-w-[440px] mx-auto min-h-screen relative flex flex-col box-border">
      
      {/* --- SCREENS --- */}
      <AnimatePresence mode="wait">
        
        {/* Onboarding Screen */}
        {screen === 'ONBOARDING' && (
          <motion.div 
            key="onboarding"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="flex-1 flex flex-col p-8 pt-16"
          >
            <div className="flex flex-col items-center mb-12">
<img
  src="/logo.png"
  alt="FreeWheel AI"
  className="w-40 h-auto mb-4 drop-shadow-xl"
/>
<h1 className="text-3xl font-bold tracking-tight">FreeWheel AI</h1>
              <p className="text-text-secondary text-sm mt-1">Islamabad / Rawalpindi</p>
            </div>

            <div className="space-y-6">
              <div className="space-y-3">
                <h2 className="text-xl font-semibold">Welcome, let's get started</h2>
                <div className="relative">
                   <User className="absolute left-4 top-4 text-text-secondary" size={20} />
                   <input 
                    type="text" 
                    placeholder="Enter your name" 
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-card border border-border-dim rounded-[14px] py-4 pl-12 pr-4 focus:outline-none focus:border-primary-blue"
                   />
                </div>
              </div>

              <div className="space-y-3">
                <p className="text-sm font-medium text-text-secondary uppercase tracking-wider">Last Oil Change (Optional)</p>
                <div className="grid grid-cols-2 gap-4">
                  <select 
                    value={lastOilMonth}
                    onChange={(e) => setLastOilMonth(e.target.value)}
                    className="bg-card border border-border-dim rounded-[14px] p-4 text-text-primary outline-none"
                  >
                    <option value="">Month</option>
                    {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].map((m, i) => (
                      <option key={m} value={i + 1}>{m}</option>
                    ))}
                  </select>
                  <select 
                    value={lastOilYear}
                    onChange={(e) => setLastOilYear(e.target.value)}
                    className="bg-card border border-border-dim rounded-[14px] p-4 text-text-primary outline-none"
                  >
                    <option value="">Year</option>
                    {[2023, 2024, 2025, 2026].map(y => <option key={y} value={y}>{y}</option>)}
                  </select>
                </div>
              </div>

              {oilStatus && (
                <Card className={`p-4 border-l-4 ${oilStatus.border} bg-card/50`}>
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="text-xs uppercase font-bold text-text-secondary">Reminder Status</p>
                      <p className={`text-lg font-bold ${oilStatus.color}`}>{oilStatus.text}</p>
                    </div>
                    <div className={`p-2 rounded-full bg-white/5 ${oilStatus.color}`}>
                      <Info size={20} />
                    </div>
                  </div>
                </Card>
              )}
            </div>

            <div className="mt-auto pt-10 space-y-4">
              <Button 
                className="w-full"
                disabled={!name}
                onClick={() => {
                  setUserName(name);
                  setScreen('DASHBOARD');
                }}
              >
                I'm a Car Owner
              </Button>
              <Button variant="outline" className="w-full" onClick={() => setScreen('BUSINESS_SELECTION')}>Business Portal</Button>
            </div>
          </motion.div>
        )}

        {/* Business Selection Screen */}
        {screen === 'BUSINESS_SELECTION' && (
          <motion.div 
            key="business-selection"
            initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }}
            className="flex-1 flex flex-col p-8 pt-16 justify-center"
          >
            <div className="flex items-center gap-4 mb-8">
              <button 
                onClick={() => setScreen('ONBOARDING')}
                className="p-2 bg-card rounded-full border border-border-dim"
              >
                <ArrowLeft size={20} />
              </button>
              <h2 className="text-xl font-bold">Portal Access</h2>
            </div>

            <div className="space-y-6">
              <div className="text-center mb-8">
                <h1 className="text-2xl font-bold mb-2">Identify your Business</h1>
                <p className="text-text-secondary text-sm">Select your center type to manage your appointments and dashboard.</p>
              </div>

              <div className="grid gap-4">
                <Card 
                  className={`p-6 border-2 cursor-pointer transition-all duration-500 hover:border-primary-blue/60 group relative overflow-hidden ${businessType === 'wash' ? 'border-primary-blue bg-primary-blue/5 shadow-[0_0_30px_rgba(61,142,255,0.15)]' : 'border-border-dim bg-card/40'}`}
                  onClick={() => setBusinessType('wash')}
                >
                  <div className="absolute top-0 right-0 p-2 opacity-10">
                    <Droplets size={80} />
                  </div>
                  <div className="flex items-center gap-4 relative z-10">
                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-500 shadow-inner ${businessType === 'wash' ? 'bg-primary-blue text-white scale-110 rotate-3 shadow-[0_0_20px_rgba(61,142,255,0.4)]' : 'bg-primary-blue/10 text-primary-blue group-hover:scale-105'}`}>
                      <Droplets size={28} />
                    </div>
                    <div className="text-left">
                      <h3 className="text-lg font-bold tracking-tight">Extreme Wash</h3>
                      <p className="text-xs text-text-secondary font-medium opacity-70 italic tracking-tight">Multi-Stage Detail Center</p>
                    </div>
                  </div>
                </Card>

                <Card 
                  className={`p-6 border-2 cursor-pointer transition-all duration-500 hover:border-accent-orange/60 group relative overflow-hidden ${businessType === 'inspection' ? 'border-accent-orange bg-accent-orange/5 shadow-[0_0_30px_rgba(245,158,11,0.15)]' : 'border-border-dim bg-card/40'}`}
                  onClick={() => setBusinessType('inspection')}
                >
                  <div className="absolute top-0 right-0 p-2 opacity-10">
                    <Search size={80} />
                  </div>
                  <div className="flex items-center gap-4 relative z-10">
                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-500 shadow-inner ${businessType === 'inspection' ? 'bg-accent-orange text-white scale-110 -rotate-3 shadow-[0_0_20px_rgba(245,158,11,0.4)]' : 'bg-accent-orange/10 text-accent-orange group-hover:scale-105'}`}>
                      <Search size={28} />
                    </div>
                    <div className="text-left">
                      <h3 className="text-lg font-bold tracking-tight">Diagnostic Lab</h3>
                      <p className="text-xs text-text-secondary font-medium opacity-70 italic tracking-tight">Engine & Integrity Audit</p>
                    </div>
                  </div>
                </Card>
              </div>

              <Button 
                className={`w-full mt-6 py-7 text-sm font-black uppercase tracking-[0.2em] transition-all duration-500 shadow-2xl ${
                  businessType 
                    ? (businessType === 'wash' ? 'bg-primary-blue shadow-primary-blue/20 rotate-[0.5deg]' : 'bg-accent-orange shadow-accent-orange/20 -rotate-[0.5deg]') 
                    : 'bg-white/5 opacity-50 grayscale'
                }`}
                onClick={() => {
                  if(!businessType) return;
                  setScreen('ADMIN');
                }}
                disabled={!businessType}
              >
                <div className="flex items-center gap-3">
                  Initialize Console 
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </Button>
            </div>
          </motion.div>
        )}

        {/* User Dashboard */}
        {screen === 'DASHBOARD' && activeTab === 0 && (
          <motion.div 
            key="dashboard-home"
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
            className="flex-1 overflow-y-auto custom-scrollbar pb-24"
          >
            {/* Header */}
            <div className="p-6 pt-12 flex justify-between items-start sticky top-0 bg-background/80 backdrop-blur-lg z-10">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-1">
                  <h1 className="text-2xl font-bold">Salaam, {userName} 👋</h1>
                  <button 
                    onClick={() => setScreen('ONBOARDING')}
                    className="p-1.5 bg-white/5 border border-border-dim rounded-lg text-text-secondary hover:text-accent-red hover:border-accent-red/30 transition-all flex items-center gap-1.5"
                    title="Exit to Home"
                  >
                    <X size={14} />
                    <span className="text-[8px] font-black uppercase tracking-tighter">Exit</span>
                  </button>
                </div>
                <p className="text-text-secondary">What can we help you with today?</p>
              </div>
              <button 
                onClick={() => { setScreen('CHATBOT'); }}
                className="bg-primary-blue/10 p-3 rounded-full text-primary-blue animate-pulse flex-shrink-0"
              >
                <MessageCircle size={24} />
              </button>
            </div>

            <div className="px-6 space-y-6">
              {/* Reminder Card */}
              {oilStatus ? (
                <Card className={`p-5 relative border-l-4 ${oilStatus.border}`}>
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${oilStatus.color.replace('text-', 'bg-')}/10 ${oilStatus.color}`}>
                      <Clock size={24} />
                    </div>
                    <div>
                      <h3 className="font-bold">Next Oil Change</h3>
                      <p className={`text-sm font-semibold ${oilStatus.color}`}>Status: {oilStatus.text}</p>
                    </div>
                  </div>
                </Card>
              ) : (
                <Card className="p-5 bg-gradient-to-r from-primary-blue/20 to-transparent border-primary-blue/30">
                   <div className="flex justify-between items-center">
                    <p className="text-sm font-medium">Add oil change details to get reminders.</p>
                    <Settings 
                      size={18} 
                      className="text-primary-blue cursor-pointer" 
                      onClick={() => setScreen('ONBOARDING')}
                    />
                   </div>
                </Card>
              )}

              {/* Independent Map Overview Card */}
              <Card 
                className="p-5 bg-card/60 backdrop-blur-md border hover:border-primary-blue/50 transition-all cursor-pointer group"
                onClick={() => { setScreen('MAP'); setActiveTab(3); }}
              >
                <div className="flex justify-between items-center mb-4">
                  <div className="flex items-center gap-3">
                    <div className="p-3 bg-primary-blue/10 text-primary-blue rounded-xl">
                      <MapIcon size={24} />
                    </div>
                    <div>
                      <h3 className="font-bold">Independent Map View</h3>
                      <p className="text-[10px] text-text-secondary uppercase font-black tracking-widest leading-none">Find Service Centres</p>
                    </div>
                  </div>
                  <ArrowRight size={20} className="text-text-secondary group-hover:translate-x-1 transition-transform" />
                </div>
                <div className="h-24 bg-white/5 rounded-xl border border-border-dim relative overflow-hidden">
                   <div className="absolute inset-0 opacity-20 pointer-events-none">
                      <svg className="w-full h-full" viewBox="0 0 400 200">
                        <path d="M0,50 Q100,20 200,80 T400,30" stroke="#3D8EFF" strokeWidth="2" fill="none" />
                        <path d="M0,150 Q150,180 300,120 T400,160" stroke="#3D8EFF" strokeWidth="1" fill="none" opacity="0.5" />
                        <circle cx="150" cy="100" r="4" fill="#3D8EFF" />
                        <circle cx="250" cy="60" r="4" fill="#FF8C42" />
                      </svg>
                   </div>
                   <div className="absolute inset-x-0 bottom-4 text-center">
                      <span className="text-[8px] font-black uppercase tracking-[0.2em] opacity-40">Open Detailed Map</span>
                   </div>
                </div>
              </Card>

              {/* Service Grid */}

              <div className="grid grid-cols-2 gap-4">
                <Card 
                  className="p-5 border-none bg-gradient-to-br from-[#3D8EFF] to-[#1A5CC8] text-white cursor-pointer active:scale-95 transition-transform"
                  onClick={() => { setBookingType('wash'); setScreen('BOOKING'); }}
                >
                  <Droplets size={32} className="mb-4 opacity-80" />
                  <h3 className="text-lg font-bold">Car Wash</h3>
                  <p className="text-xs opacity-70">Starting Rs. 600</p>
                </Card>
                <Card 
                  className="p-5 border-none bg-gradient-to-br from-[#FF8C42] to-[#D46B2E] text-white cursor-pointer active:scale-95 transition-transform"
                  onClick={() => { setBookingType('inspection'); setScreen('BOOKING'); }}
                >
                  <Search size={32} className="mb-4 opacity-80" />
                  <h3 className="text-lg font-bold">Inspection</h3>
                  <p className="text-xs opacity-70">Starting Rs. 1,800</p>
                </Card>
              </div>

              {/* Quick Actions */}
              <div className="space-y-3">
                <h3 className="text-sm uppercase font-bold text-text-secondary tracking-wider">Quick Actions</h3>
                <div className="space-y-2">
                  {[
                    { label: 'Mechanic at Home', icon: <HomeIcon size={20}/>, target: 'HOME_VISIT' },
                    { label: 'My Booking History', icon: <History size={20}/>, target: 'HISTORY' },
                    { label: 'Find Nearby Centers', icon: <MapPin size={20}/>, action: () => { setScreen('MAP'); setActiveTab(3); } }
                  ].map((item, idx) => (
                    <div 
                      key={idx}
                      onClick={() => item.action ? item.action() : setScreen(item.target as Screen)}
                      className="flex items-center justify-between p-4 bg-card border border-border-dim rounded-[14px] cursor-pointer hover:border-primary-blue/50 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <div className="text-primary-blue">{item.icon}</div>
                        <span className="font-medium">{item.label}</span>
                      </div>
                      <ChevronRight size={18} className="text-text-secondary" />
                    </div>
                  ))}
                </div>
              </div>

              {/* Trivia Card */}
              <Card className="p-6 bg-accent-teal/5 border-accent-teal/20">
                <div className="flex gap-4">
                   <div className="text-accent-teal flex-shrink-0 pt-1">
                    <Info size={24} />
                   </div>
                   <div className="space-y-1">
                    <p className="text-xs font-bold text-accent-teal uppercase tracking-widest leading-none">Car Trivia</p>
                    <p className="text-sm leading-relaxed italic text-text-primary/90">
                      "{TRIVIA[Math.floor(Math.random() * TRIVIA.length)]}"
                    </p>
                   </div>
                </div>
              </Card>
            </div>
          </motion.div>
        )}

        {/* Booking Screen */}
        {screen === 'BOOKING' && (
          <motion.div 
            key="booking-flow"
            initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
            className="flex-1 flex flex-col gap-0 p-0"
          >
            <div className="p-6 pt-12 flex items-center gap-4">
              <button 
                onClick={() => setScreen('DASHBOARD')}
                className="p-2 bg-card rounded-full border border-border-dim"
              >
                <ArrowLeft size={20} />
              </button>
              <h1 className="text-xl font-bold capitalize">{bookingType === 'wash' ? 'Car Wash' : 'Car Inspection'}</h1>
            </div>

            <div className="flex-1 overflow-y-auto px-6 pb-6 custom-scrollbar space-y-6">
              <section className="space-y-4">
                <h3 className="text-sm font-bold text-text-secondary uppercase">Available Centers in Islamabad</h3>
                <div className="space-y-3">
                  {(bookingType === 'wash' ? WASH_CENTERS : INSPECTION_CENTERS).map((center) => (
                    <label key={center.id} className="block cursor-pointer">
                      <input type="radio" name="center" className="hidden peer" defaultChecked={center.id === (bookingType === 'wash' ? 'w1' : 'i1')} />
                      <Card className="p-4 border-2 border-transparent peer-checked:border-primary-blue peer-checked:bg-primary-blue/5 transition-all">
                        <div className="flex justify-between items-start mb-2">
                          <h4 className="font-bold">{center.name}</h4>
                          <span className="text-accent-teal text-sm font-bold">{center.rate}★</span>
                        </div>
                        <div className="flex justify-between items-center text-sm text-text-secondary">
                          <div className="flex items-center gap-1"><MapPin size={14}/> {center.dist}</div>
                          <div className="font-semibold text-text-primary">{center.price}</div>
                        </div>
                      </Card>
                    </label>
                  ))}
                </div>
              </section>

              <section className="space-y-4">
                <h3 className="text-sm font-bold text-text-secondary uppercase">Select Time Slot</h3>
                <div className="grid grid-cols-3 gap-2">
                  {['9AM', '10AM', '11AM', '12PM', '2PM', '3PM', '4PM'].map(time => (
                    <label key={time} className="block">
                      <input type="radio" name="time" className="hidden peer" defaultChecked={time === '10AM'} id={`time-${time}`} />
                      <div className="p-3 text-center bg-card border border-border-dim rounded-[10px] text-sm font-medium peer-checked:bg-primary-blue peer-checked:border-primary-blue peer-checked:text-white transition-all">
                        {time}
                      </div>
                    </label>
                  ))}
                </div>
              </section>

               <div className="pt-4 border-t border-border-dim">
                <p className="text-xs text-text-secondary mb-4 text-center">Note: Pay at the center. No online payment required for booking.</p>
                <Button className="w-full" onClick={() => {
                   const selCenter = (bookingType === 'wash' ? WASH_CENTERS : INSPECTION_CENTERS)[0];
                   const selTime = '10AM';
                   handleBook(selCenter.name, selCenter.price, selTime);
                }}>
                  Confirm Booking
                </Button>
               </div>
            </div>
          </motion.div>
        )}

        {/* Home Visit Screen */}
        {screen === 'HOME_VISIT' && (
          <motion.div 
            key="home-visit-screen"
            initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
            className="flex-1 flex flex-col"
          >
             <div className="p-6 pt-12 flex items-center gap-4">
              <button onClick={() => setScreen('DASHBOARD')} className="p-2 bg-card rounded-full border border-border-dim"><ArrowLeft size={20} /></button>
              <h1 className="text-xl font-bold">Mechanic at Home</h1>
            </div>

            <div className="flex-1 overflow-y-auto px-6 pb-6 custom-scrollbar space-y-6">
              <Card className="p-5 bg-gradient-to-br from-primary-blue to-[#1A5CC8] text-white border-none">
                <h3 className="text-lg font-bold mb-1">On-Demand Service</h3>
                <p className="text-sm opacity-80">Mechanic comes to your location. Available 9AM–6PM in Islamabad/Rawalpindi.</p>
              </Card>

              <div className="space-y-4">
                 <h3 className="text-sm font-bold text-text-secondary uppercase">Select Service</h3>
                 {[
                   { id: 'h1', name: 'Basic Inspection', desc: 'Oil, tyres, brakes check', price: 800, time: '45 min' },
                   { id: 'h2', name: 'Full Inspection', desc: 'Complete vehicle diagnostic', price: 1500, time: '90 min' },
                   { id: 'h3', name: 'Oil Change (Labor)', desc: 'Engine oil + filter change', price: 1200, time: '30 min' },
                 ].map(svc => (
                   <label key={svc.id}>
                     <input type="radio" name="home-svc" className="hidden peer" defaultChecked={svc.id === 'h1'} />
                     <Card className="p-4 flex justify-between items-center cursor-pointer border-2 border-transparent peer-checked:border-accent-teal peer-checked:bg-accent-teal/5">
                        <div className="space-y-1">
                          <h4 className="font-bold">{svc.name}</h4>
                          <p className="text-xs text-text-secondary">{svc.desc}</p>
                          <div className="flex items-center gap-1 text-[10px] text-accent-teal font-bold uppercase"><Clock size={10}/> {svc.time}</div>
                        </div>
                        <div className="text-right">
                          <p className="font-bold">Rs. {svc.price}</p>
                        </div>
                     </Card>
                   </label>
                 ))}
              </div>

              <div className="space-y-3">
                 <h3 className="text-sm font-bold text-text-secondary uppercase">Service Address</h3>
                 <textarea 
                  placeholder="Enter house no, street, sector..."
                  className="w-full bg-card border border-border-dim rounded-[14px] p-4 h-24 focus:outline-none focus:border-primary-blue"
                 />
              </div>

              <Button className="w-full bg-accent-teal" onClick={() => handleHomeService('Basic Inspection', 800)}>Request Mechanic</Button>
            </div>
          </motion.div>
        )}

        {/* Booking History Screen */}
        {(screen === 'HISTORY' || (screen === 'DASHBOARD' && activeTab === 2)) && (
          <motion.div 
            key="history"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            className="flex-1 flex flex-col overflow-hidden"
          >
            <div className="p-6 pt-12 flex justify-between items-end">
               <div>
                  <h1 className="text-2xl font-bold">Booking History</h1>
                  <p className="text-text-secondary">Keep track of your service records.</p>
               </div>
               <button 
                onClick={() => setBookingSortOrder(bookingSortOrder === 'desc' ? 'asc' : 'desc')}
                className="flex items-center gap-2 p-2 px-3 bg-white/5 border border-border-dim rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-white/10 transition-colors"
               >
                 {bookingSortOrder === 'desc' ? <ArrowDown size={14} /> : <ArrowUp size={14} />}
                 Date
               </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 pb-24 custom-scrollbar space-y-4">
              {bookings.length > 0 ? [...bookings].sort((a, b) => {
                const dateA = new Date(a.date).getTime();
                const dateB = new Date(b.date).getTime();
                return bookingSortOrder === 'desc' ? dateB - dateA : dateA - dateB;
              }).map((b) => (
                <Card key={b.id} className="p-4">
                  <div className="flex gap-4">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${b.type.includes('Wash') ? 'bg-primary-blue/10 text-primary-blue' : 'bg-accent-orange/10 text-accent-orange'}`}>
                      {b.type.includes('Wash') ? <Droplets size={24}/> : <Search size={24}/>}
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between items-start mb-1">
                        <h4 className="font-bold text-sm">{b.center}</h4>
                        <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded-full ${b.status === 'Completed' ? 'bg-accent-teal/10 text-accent-teal' : 'bg-primary-blue/10 text-primary-blue'}`}>
                          {b.status}
                        </span>
                      </div>
                      <p className="text-xs text-text-secondary mb-2">{b.type} • {b.date} • {b.time}</p>
                      <p className="text-sm font-bold text-text-primary">Rs. {b.price.toLocaleString()}</p>
                    </div>
                  </div>
                </Card>
              )) : (
                <div className="h-64 flex flex-col items-center justify-center text-text-secondary opacity-50">
                  <History size={48} className="mb-2" />
                  <p>No bookings yet</p>
                </div>
              )}
            </div>
          </motion.div>
        )}

        {/* Map Screen */}
        {(screen === 'MAP' || (screen === 'DASHBOARD' && activeTab === 3)) && (
          <motion.div 
            key="map"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            className="flex-1 flex flex-col relative overflow-hidden"
          >
        <div className="absolute top-12 left-6 right-6 z-20 space-y-4">
          <div className="flex gap-2">
            <button 
              onClick={() => setActiveTab(0)}
              className="p-3 bg-card/90 backdrop-blur-md border border-border-dim rounded-xl shadow-lg"
            >
              <ArrowLeft size={20} />
            </button>
            <div className="bg-card/90 backdrop-blur-md border border-border-dim rounded-xl p-1.5 flex gap-1 overflow-x-auto no-scrollbar flex-1 shadow-lg">
              {[
                { id: 'All', label: 'All Shops', icon: <MapIcon size={14} /> },
                { id: 'wash', label: 'Car Wash', icon: <Droplets size={14} /> },
                { id: 'inspection', label: 'Inspection', icon: <Search size={14} /> },
              ].map(f => (
                <button 
                  key={f.id} 
                  onClick={() => setMapFilter(f.id as any)}
                  className={`px-4 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest flex items-center gap-2 transition-all duration-300 ${mapFilter === f.id ? 'bg-primary-blue text-white shadow-md' : 'text-text-secondary hover:bg-white/5'}`}
                >
                  {f.icon} {f.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <button 
          onClick={locateUser}
          className="absolute right-6 top-32 z-20 p-4 bg-primary-blue text-white rounded-2xl shadow-2xl active:scale-90 transition-all border border-white/20"
        >
          <MapPin size={24} />
        </button>

             {/* Mock Map with CustomPainter alternative (SVG) */}
             <div className="flex-1 bg-background relative overflow-hidden flex items-center justify-center">
                <motion.div 
                   animate={{ 
                     x: `${mapTranslate.x}%`, 
                     y: `${mapTranslate.y}%` 
                   }}
                   transition={{ type: 'spring', damping: 25, stiffness: 120 }}
                   className="absolute w-[200%] h-[200%] flex items-center justify-center"
                   onClick={() => handleCenterSelect(null)}
                >
                  {/* Grid Lines */}
                  <svg className="absolute inset-0 w-full h-full opacity-10">
                    <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
                      <path d="M 60 0 L 0 0 0 60" fill="none" stroke="white" strokeWidth="1"/>
                    </pattern>
                    <rect width="100%" height="100%" fill="url(#grid)" />
                  </svg>

                  {/* Islamabad Main Roads Style Map */}
                  <svg className="w-full h-full absolute inset-0" viewBox="0 0 800 1200">
                    {/* Parks / Green Areas */}
                    <path d="M100,200 Q150,150 250,200 T400,250 L400,400 Q300,450 150,400 Z" fill="#10B981" fillOpacity="0.05" />
                    <path d="M500,800 Q600,750 750,850 L700,1000 Q550,1100 450,950 Z" fill="#10B981" fillOpacity="0.05" />
                    
                    {/* Building Blocks / Sectors */}
                    <rect x="50" y="50" width="100" height="100" fill="white" fillOpacity="0.03" rx="4" />
                    <rect x="180" y="70" width="120" height="80" fill="white" fillOpacity="0.03" rx="4" />
                    <rect x="350" y="40" width="150" height="120" fill="white" fillOpacity="0.03" rx="4" />
                    <rect x="60" y="900" width="150" height="150" fill="white" fillOpacity="0.03" rx="4" />
                    
                    {/* Main Highway */}
                    <path d="M400,0 V1200" stroke="#3D8EFF" strokeWidth="12" strokeOpacity="0.15" fill="none" strokeDasharray="20 10" />
                    <path d="M100,0 Q200,600 300,1200" stroke="#3D8EFF" strokeWidth="8" strokeOpacity="0.1" fill="none" />
                    
                    {/* Sectors / Blocks Grid */}
                    <path d="M0,200 H800" stroke="white" strokeWidth="1" strokeOpacity="0.05" fill="none" />
                    <path d="M0,400 H800" stroke="white" strokeWidth="2" strokeOpacity="0.08" fill="none" />
                    <path d="M0,600 H800" stroke="white" strokeWidth="1" strokeOpacity="0.05" fill="none" />
                    <path d="M0,800 H800" stroke="white" strokeWidth="2" strokeOpacity="0.08" fill="none" />
                    
                    <path d="M200,0 V1200" stroke="white" strokeWidth="1" strokeOpacity="0.05" fill="none" />
                    <path d="M600,0 V1200" stroke="white" strokeWidth="1" strokeOpacity="0.05" fill="none" />
                  </svg>

                  {/* Compass Indicator */}
                  <div className="absolute bottom-10 right-10 opacity-20 pointer-events-none transform rotate-[-15deg]">
                    <div className="w-16 h-16 border-2 border-white rounded-full flex items-center justify-center relative">
                      <div className="w-1 h-8 bg-white absolute top-2 rounded-full" />
                      <div className="w-1 h-3 bg-red-500 absolute bottom-2 rounded-full" />
                      <span className="absolute top-[-20px] text-[10px] font-black text-white">N</span>
                    </div>
                  </div>

                  {/* Pins */}
                  <div className="absolute inset-0">
                    {/* YOU */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
                        <div className="relative">
                          <div className="w-8 h-8 bg-primary-blue/20 rounded-full animate-ping absolute -inset-1.5" />
                          <div className="w-5 h-5 bg-primary-blue rounded-full border-2 border-white shadow-[0_0_20px_rgba(61,142,255,0.8)] relative z-10" />
                          <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-[8px] font-black tracking-widest text-primary-blue bg-white px-2 py-1 rounded shadow-xl whitespace-nowrap border border-primary-blue/10">MY POSITION</div>
                        </div>
                    </div>
                    
                    {/* Center Pins */}
                    {MAP_CENTERS.filter(p => mapFilter === 'All' || p.id.startsWith(mapFilter === 'wash' ? 'w' : 'i')).map((pos) => {
                      const center = [...WASH_CENTERS, ...INSPECTION_CENTERS].find(c => c.id === pos.id);
                      const isSelected = selectedCenterId === pos.id;
                      const isWash = pos.id.startsWith('w');
                      
                      return (
                        <div 
                          key={pos.id} 
                          style={{ 
                            position: 'absolute', 
                            top: `${pos.y}%`, 
                            left: `${pos.x}%`, 
                            cursor: 'pointer' 
                          }}
                          className={`transition-all duration-300 transform -translate-x-1/2 -translate-y-1/2 ${isSelected ? 'scale-125 z-30' : 'z-20'}`}
                          onClick={(e) => { e.stopPropagation(); handleCenterSelect(isSelected ? null : pos.id); }}
                        >
                          <div className={`relative flex flex-col items-center ${isSelected ? (isWash ? 'text-primary-blue animate-bounce' : 'text-accent-orange animate-bounce') : 'text-text-secondary opacity-60 hover:opacity-100 hover:scale-110'}`}>
                            <MapPin size={isSelected ? 44 : 32} fill={isSelected ? 'currentColor' : 'none'} className="drop-shadow-xl" strokeWidth={isSelected ? 2.5 : 2} />
                            
                            {/* Tooltip Overlay */}
                            <AnimatePresence>
                              {isSelected && center && (
                                <motion.div 
                                  initial={{ opacity: 0, y: 10, scale: 0.8 }}
                                  animate={{ opacity: 1, y: -55, scale: 1 }}
                                  exit={{ opacity: 0, y: 10, scale: 0.8 }}
                                  className="absolute bg-card border-2 border-border-dim p-2 rounded-xl shadow-2xl whitespace-nowrap z-50 min-w-[140px] text-center"
                                  style={{ borderColor: isWash ? '#3D8EFF' : '#FF8C42' }}
                                >
                                    <p className="text-xs font-bold text-white truncate">{center.name}</p>
                                    <p className="text-[9px] font-bold uppercase text-text-secondary mb-1">{isWash ? 'Car Wash' : 'Inspection'}</p>
                                    <div className="flex justify-center items-center gap-1 text-[9px] font-bold text-accent-teal">
                                      {center.rate}★ • {center.dist}
                                    </div>
                                    <div className="absolute bottom-[-8px] left-1/2 -translate-x-1/2 w-3 h-3 bg-card border-r-2 border-b-2 border-inherit rotate-45" />
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </motion.div>
             </div>

             <div 
                ref={scrollContainerRef}
                className="absolute bottom-24 left-0 right-0 p-6 flex gap-4 overflow-x-auto custom-scrollbar scroll-smooth snap-x"
              >
                {[...WASH_CENTERS, ...INSPECTION_CENTERS]
                   .filter(c => mapFilter === 'All' || c.id.startsWith(mapFilter === 'wash' ? 'w' : 'i'))
                   .map(c => {
                  const isSelected = selectedCenterId === c.id;
                  const isWash = c.id.startsWith('w');
                  return (
                    <Card 
                      key={c.id} 
                      id={`center-card-${c.id}`}
                      className={`w-[300px] flex-shrink-0 p-5 transition-all duration-500 snap-center cursor-pointer relative overflow-hidden ${
                        isSelected 
                          ? 'bg-card border-2 border-primary-blue ring-8 ring-primary-blue/5 shadow-[0_20px_50px_rgba(61,142,255,0.25)] scale-[1.08] z-10 translate-y-[-8px]' 
                          : 'bg-card/90 backdrop-blur-md opacity-60 hover:opacity-100 hover:shadow-xl border-border-dim'
                      }`}
                      onClick={() => handleCenterSelect(isSelected ? null : c.id)}
                    >
                       {isSelected && (
                         <>
                           <div className="absolute top-0 left-0 right-0 h-1.5 bg-primary-blue shadow-[0_0_15px_rgba(61,142,255,0.8)]" />
                           <div className="absolute -right-8 -top-8 w-16 h-16 bg-primary-blue/10 rounded-full blur-2xl" />
                           <div className="absolute top-2 right-3 px-2 py-0.5 bg-primary-blue text-white text-[8px] font-black uppercase tracking-tighter rounded-full">Active</div>
                         </>
                       )}
                       <div className="flex justify-between items-start mb-3">
                          <h4 className={`font-bold text-base truncate ${isSelected ? 'text-white' : 'text-text-primary'}`}>{c.name}</h4>
                          <div className="flex flex-col items-end gap-1">
                            <div className={`flex items-center gap-1 text-accent-teal text-xs font-bold ${isSelected ? 'scale-110' : ''}`}>
                              <Star size={12} fill="currentColor" /> {c.rate}
                            </div>
                            {c.id === nearestCenterId && (
                               <div className="bg-primary-blue text-white text-[7px] font-black uppercase px-2 py-0.5 rounded-full tracking-tighter animate-pulse">Closest to you</div>
                            )}
                          </div>
                       </div>
                       <div className="flex justify-between items-center">
                          <div className="flex gap-3 items-center text-[10px] text-text-secondary uppercase font-bold tracking-widest">
                            <div className="flex items-center gap-1"><MapPin size={12}/> {c.dist}</div>
                            <div className={isWash ? 'text-primary-blue' : 'text-accent-orange'}>{isWash ? 'Car Wash' : 'Inspection'}</div>
                          </div>
                          {isSelected && (
                            <button 
                              onClick={(e) => { e.stopPropagation(); setBookingType(isWash ? 'wash' : 'inspection'); setScreen('BOOKING'); }}
                              className="bg-primary-blue text-white text-[10px] font-bold px-3 py-1 rounded-full animate-pulse"
                            >
                              BOOK NOW
                            </button>
                          )}
                       </div>
                    </Card>
                  );
                })}
             </div>
          </motion.div>
        )}

        {/* Chatbot Screen */}
        {screen === 'CHATBOT' && (
          <ChatScreen key="chatbot-screen" onBack={() => setScreen('DASHBOARD')} />
        )}

        {/* Business Dashboard Portal */}
        {screen === 'ADMIN' && (
          <BusinessDashboard 
            key="business-admin-portal"
            initialType={businessType || 'wash'}
            washAppointments={washAppointments}
            inspectionAppointments={inspectionAppointments}
            onUpdateWash={(data) => setWashAppointments(data)}
            onUpdateInspection={(data) => setInspectionAppointments(data)}
            onBack={() => {
              setBusinessType(null);
              setScreen('ONBOARDING');
            }} 
          />
        )}

      </AnimatePresence>

      {/* --- BOTTOM NAVBAR --- */}
      {['DASHBOARD', 'HISTORY', 'MAP'].includes(screen) && (
        <div className="fixed bottom-0 left-0 right-0 max-w-[440px] mx-auto bg-card/80 backdrop-blur-2xl border-t border-border-dim z-30 h-20 flex items-center justify-around px-2">
          {[
            { id: 0, label: 'Home', icon: <HomeIcon size={22}/> },
            { id: 1, label: 'Assistant', icon: <MessageCircle size={22}/>, action: () => setScreen('CHATBOT') },
            { id: 2, label: 'Bookings', icon: <Calendar size={22}/>, action: () => { setActiveTab(2); setScreen('DASHBOARD'); } },
            { id: 3, label: 'Map', icon: <MapIcon size={22}/>, action: () => { setActiveTab(3); setScreen('DASHBOARD'); } }
          ].map((tab) => (
            <button 
              key={tab.id}
              onClick={() => {
                if(tab.action) tab.action();
                else { setActiveTab(tab.id); setScreen('DASHBOARD'); }
              }}
              className={`flex flex-col items-center gap-1 px-4 transition-all ${activeTab === tab.id && screen === 'DASHBOARD' ? 'text-primary-blue' : 'text-text-secondary opacity-60'}`}
            >
              {tab.icon}
              <span className="text-[10px] font-bold uppercase tracking-widest">{tab.label}</span>
            </button>
          ))}
        </div>
      )}

    </div>
  );
}

// --- Chatbot Component ---

function ChatScreen({ onBack }: { onBack: () => void } & any) {
  const [messages, setMessages] = useState<{ role: 'bot' | 'user', text: string }[]>([
    { role: 'bot', text: "Salaam! 👋 I'm your FreeWheels Car Assistant. I can help with Honda car maintenance questions. What would you like to know?" }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if(scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages, isTyping]);

  const handleSend = () => {
    if(!input.trim()) return;
    const userMsg = input.trim();
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      setIsTyping(false);
      const lower = userMsg.toLowerCase();
      const match = CHAT_QA.find(qa => qa.keywords.some(k => lower.includes(k)));
      const reply = match ? match.answer : "🔍 I can help with: oil changes, tyre pressure, overheating, car won't start, battery, brakes, steering, air filter, fuel type, and warning lights. For other issues, please book an inspection with a certified mechanic.";
      setMessages(prev => [...prev, { role: 'bot', text: reply }]);
    }, 800);
  };

  const suggestions = ["When change oil?", "Tire pressure", "My car overheated", "Engine won't start"];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="fixed inset-0 z-40 bg-background flex flex-col max-w-[440px] mx-auto">
      <div className="p-6 pt-12 flex items-center gap-4 bg-background/50 backdrop-blur-md border-b border-border-dim z-10">
        <button onClick={onBack} className="p-2 bg-card rounded-full border border-border-dim"><ArrowLeft size={20} /></button>
        <div>
          <h1 className="text-xl font-bold">Car Assistant</h1>
          <div className="flex items-center gap-1.5"><div className="w-2 h-2 bg-accent-teal rounded-full animate-pulse" /> <span className="text-[10px] text-accent-teal uppercase font-bold tracking-widest">Always Online</span></div>
        </div>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar pb-32">
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] p-4 rounded-2xl relative ${m.role === 'user' ? 'bg-gradient-to-br from-primary-blue to-[#1A5CC8] text-white rounded-br-none shadow-lg' : 'bg-card border border-border-dim rounded-bl-none'}`}>
              <p className="text-[15px] leading-relaxed whitespace-pre-wrap">{m.text}</p>
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="flex justify-start">
             <div className="bg-card border border-border-dim p-4 rounded-2xl rounded-bl-none flex gap-1">
                <div className="w-1.5 h-1.5 bg-text-secondary rounded-full animate-bounce" style={{ animationDelay: '0s' }} />
                <div className="w-1.5 h-1.5 bg-text-secondary rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                <div className="w-1.5 h-1.5 bg-text-secondary rounded-full animate-bounce" style={{ animationDelay: '0.4s' }} />
             </div>
          </div>
        )}
      </div>

      <div className="absolute bottom-0 left-0 right-0 p-4 bg-background/80 backdrop-blur-xl border-t border-border-dim space-y-4">
        {messages.length < 3 && (
          <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2">
            {suggestions.map(s => (
              <button 
                key={s} 
                onClick={() => { setInput(s); }}
                className="px-4 py-2 bg-white/5 border border-border-dim rounded-full text-xs font-medium whitespace-nowrap hover:border-primary-blue/50"
              >
                {s}
              </button>
            ))}
          </div>
        )}
        <div className="flex gap-3">
          <input 
            type="text" 
            placeholder="Ask anything about your Honda..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            className="flex-1 bg-card border border-border-dim rounded-[14px] p-4 text-sm focus:outline-none focus:border-primary-blue"
          />
          <button 
            onClick={handleSend}
            className="w-14 h-14 bg-primary-blue rounded-[14px] flex items-center justify-center text-white active:scale-95 transition-all shadow-lg"
          >
            <Send size={22} />
          </button>
        </div>
      </div>
    </motion.div>
  );
}

// --- Business Dashboard Screen ---

function BusinessDashboard({ 
  initialType, 
  washAppointments, 
  inspectionAppointments,
  onUpdateWash,
  onUpdateInspection,
  onBack 
}: { 
  initialType: ServiceType, 
  washAppointments: any[],
  inspectionAppointments: any[],
  onUpdateWash: (data: any[]) => void,
  onUpdateInspection: (data: any[]) => void,
  onBack: () => void 
} & any) {
  const activeCenter = initialType; // Locked to the choice made at selection
  
  const [adminTab, setAdminTab] = useState<'OVERVIEW' | 'APPTS' | 'WORKFLOW' | 'SLOTS'>('OVERVIEW');
  const [statsRange, setStatsRange] = useState<'DAILY' | 'WEEKLY' | 'MONTHLY'>('DAILY');
  const [selectedSlotCategory, setSelectedSlotCategory] = useState<'MORNING' | 'AFTERNOON' | 'EVENING'>('MORNING');
  const [batchConfirmModal, setBatchConfirmModal] = useState(false);
  const [isLoadingConsole, setIsLoadingConsole] = useState(true);

  // Simulated Console Loading
  useEffect(() => {
    setIsLoadingConsole(true);
    const timer = setTimeout(() => setIsLoadingConsole(false), 800);
    return () => clearTimeout(timer);
  }, [adminTab]);

  const [confirmModal, setConfirmModal] = useState<{
    isOpen: boolean;
    type: 'ACCEPT' | 'REJECT' | null;
    appointmentId: number | null;
  }>({
    isOpen: false,
    type: null,
    appointmentId: null
  });

  const openConfirm = (id: number, type: 'ACCEPT' | 'REJECT') => {
    setConfirmModal({ isOpen: true, type, appointmentId: id });
  };

  const appointments = activeCenter === 'wash' ? washAppointments : inspectionAppointments;
  const setAppointments = activeCenter === 'wash' ? onUpdateWash : onUpdateInspection;

  const washStages = ['Reception', 'Washing', 'Polishing', 'Ready'];
  const inspStages = ['Registration', 'Diagnostic', 'Repair', 'Final Check'];
  const currentStages = activeCenter === 'wash' ? washStages : inspStages;

  const pendingCount = appointments.filter(a => a.status === 'Pending').length;
  const todayRevenue = appointments
    .filter(a => a.status === 'Confirmed' || a.status === 'Completed')
    .reduce((sum, a) => sum + (a.price || 0), 0) + (activeCenter === 'wash' ? 8500 : 15400);

  const currentStats = statsRange === 'DAILY' ? DAILY_STATS : statsRange === 'WEEKLY' ? WEEKLY_STATS : MONTHLY_STATS;
  const primaryColor = activeCenter === 'wash' ? '#3d8eff' : '#F59E0B'; // Consolidating blue

  const handleStatus = (id: number, status: string) => {
    setAppointments(appointments.map(a => a.id === id ? { ...a, status } : a));
  };

  const handleAcceptAll = () => {
    setAppointments(appointments.map(a => a.status === 'Pending' ? { ...a, status: 'Confirmed' } : a));
    setBatchConfirmModal(false);
  };

  const advanceStage = (id: number) => {
    setAppointments(appointments.map(a => {
      if (a.id === id) {
        const currentIndex = currentStages.indexOf(a.stage);
        const nextStage = currentIndex < currentStages.length - 1 ? currentStages[currentIndex + 1] : 'Completed';
        return { ...a, stage: nextStage, status: nextStage === 'Completed' ? 'Completed' : a.status };
      }
      return a;
    }));
  };

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-card border border-border-dim p-2 rounded-lg shadow-xl outline-none">
          <p className="text-[10px] font-bold text-text-secondary uppercase">{label}</p>
          <p className="text-sm font-bold" style={{ color: primaryColor }}>Rs. {payload[0].value.toLocaleString()}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <motion.div key="admin-portal" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-40 bg-background flex flex-col max-w-[440px] mx-auto overflow-hidden">
      
      <div className="p-6 pt-12 flex items-center justify-between bg-card/10 backdrop-blur-md border-b border-border-dim shadow-sm">
        <div className="flex items-center gap-4">
          <div className="flex flex-col">
            <div className="flex items-center gap-3">
              <button 
                onClick={onBack} 
                className="p-1.5 bg-white/5 border border-border-dim rounded-lg text-text-secondary hover:text-accent-red hover:border-accent-red/30 transition-all flex items-center gap-1.5"
                title="Exit to Home"
              >
                <X size={14} />
                <span className="text-[8px] font-black uppercase tracking-tighter">Exit</span>
              </button>
              <h1 className="text-xl font-bold tracking-tight">{activeCenter === 'wash' ? 'Extreme Wash Console' : 'Diagnostic Lab Engine'}
              </h1>
            </div>
            <p className="text-[10px] text-text-secondary uppercase font-black tracking-widest flex items-center gap-1 mt-1">
              <MapPin size={10} className={activeCenter === 'wash' ? 'text-primary-blue' : 'text-accent-orange'} /> {activeCenter === 'wash' ? 'F-10 Branch' : 'Blue Area Central'}
            </p>
          </div>
        </div>
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center border transition-all ${activeCenter === 'wash' ? 'bg-primary-blue/10 text-primary-blue border-primary-blue/20' : 'bg-accent-orange/10 text-accent-orange border-accent-orange/20'}`}>
          {activeCenter === 'wash' ? <Droplets size={20} /> : <Search size={20} />}
        </div>
      </div>

      <div className="px-6 py-4 bg-card/10">
        <div className="flex bg-card p-1 rounded-[14px] border border-border-dim overflow-x-auto no-scrollbar gap-1">
           {['OVERVIEW', 'APPTS', 'WORKFLOW', 'SLOTS'].map(t => (
             <button 
              key={t}
              onClick={() => setAdminTab(t as any)}
              className={`flex-1 py-2 px-3 text-[10px] font-bold uppercase tracking-widest rounded-[10px] transition-all whitespace-nowrap ${adminTab === t ? (activeCenter === 'wash' ? 'bg-primary-blue' : 'bg-accent-orange') + ' text-white shadow-lg' : 'text-text-secondary opacity-60 hover:opacity-100 hover:bg-white/5'}`}
             >
               {t === 'APPTS' ? 'Log' : t}
             </button>
           ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-6 pb-6 custom-scrollbar relative">
        <AnimatePresence>
          {isLoadingConsole && (
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="absolute inset-0 z-30 bg-background/80 backdrop-blur-sm flex flex-col items-center justify-center pointer-events-none"
            >
              <div className="w-12 h-12 border-2 border-border-dim border-t-primary-blue rounded-full animate-spin mb-4" />
              <p className="text-[10px] font-mono font-black uppercase tracking-[0.2em] animate-pulse">Syncing Console Data...</p>
            </motion.div>
          )}
        </AnimatePresence>

        {adminTab === 'OVERVIEW' && (
          <div className="space-y-6 pt-2">
            <div className="grid grid-cols-2 gap-4">
               <Card className={`p-4 border-l-4 ${activeCenter === 'wash' ? 'border-primary-blue' : 'border-accent-orange'} bg-card/60 backdrop-blur-sm shadow-sm relative overflow-hidden group`}>
                  <div className="absolute top-0 left-0 w-full h-full opacity-[0.03] pointer-events-none bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:10px_10px]" />
                  <p className="text-[10px] uppercase font-black tracking-widest text-text-secondary mb-1 opacity-60">Revenue Total</p>
                  <div className="flex items-end justify-between relative z-10">
                    <p className={`text-xl font-mono font-black ${activeCenter === 'wash' ? 'text-primary-blue' : 'text-accent-orange'}`}>
                      <span className="text-xs opacity-50 mr-1 font-sans">PKR</span>
                      {todayRevenue.toLocaleString()}
                    </p>
                    <div className="flex items-center text-[10px] font-black text-accent-teal mb-1 bg-accent-teal/10 px-2 py-0.5 rounded-full border border-accent-teal/20">
                      <TrendingUp size={10} className="mr-0.5" /> 8.2%
                    </div>
                  </div>
               </Card>
               <Card className="p-4 border-l-4 border-accent-teal bg-card/60 backdrop-blur-sm shadow-sm relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-full h-full opacity-[0.03] pointer-events-none bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:10px_10px]" />
                  <p className="text-[10px] uppercase font-black tracking-widest text-text-secondary mb-1 opacity-60">Queue Density</p>
                  <div className="flex items-end justify-between relative z-10">
                    <p className="text-2xl font-mono font-black text-accent-teal leading-none tracking-tighter">
                      {appointments.filter(a => a.stage !== 'Ready' && a.stage !== 'Completed').length}
                      <span className="text-[10px] opacity-30 ml-1 font-sans uppercase tracking-widest">Active</span>
                    </p>
                    <div className="flex items-center text-[10px] font-black text-accent-orange mb-1 bg-accent-orange/10 px-2 py-0.5 rounded-full border border-accent-orange/20">
                      <TrendingUp size={10} className="mr-0.5" /> 2%
                    </div>
                  </div>
               </Card>
            </div>

            {/* Visualized Stats Section */}
            <Card className="p-4 bg-card/40 border-border-dim overflow-hidden">
               <div className="flex justify-between items-center mb-6">
                 <div>
                   <h3 className="text-sm font-bold">Business Growth</h3>
                   <p className="text-[10px] text-text-secondary font-medium">Visualizing {statsRange.toLowerCase()} performance</p>
                 </div>
                 <div className="flex p-0.5 bg-background rounded-lg border border-border-dim">
                    {['DAILY', 'WEEKLY', 'MONTHLY'].map(r => (
                      <button 
                        key={r}
                        onClick={() => setStatsRange(r as any)}
                        className={`px-2 py-1 text-[8px] font-black uppercase rounded-[6px] transition-all ${statsRange === r ? 'bg-white/10 text-white shadow-sm' : 'text-text-secondary opacity-40'}`}
                      >
                        {r === 'WEEKLY' ? 'W' : r === 'DAILY' ? 'D' : 'M'}
                      </button>
                    ))}
                 </div>
               </div>
               
               <div className="h-32 w-full -ml-4">
                 <ResponsiveContainer width="110%" height="100%">
                   <AreaChart data={currentStats}>
                     <defs>
                       <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                         <stop offset="5%" stopColor={primaryColor} stopOpacity={0.3}/>
                         <stop offset="95%" stopColor={primaryColor} stopOpacity={0}/>
                       </linearGradient>
                     </defs>
                     <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#ffffff08" />
                     <XAxis 
                       dataKey="label" 
                       axisLine={false}
                       tickLine={false}
                       tick={{ fontSize: 10, fill: '#64748B', fontWeight: 'bold' }}
                     />
                     <ChartTooltip content={<CustomTooltip />} />
                     <Area 
                       type="monotone" 
                       dataKey="revenue" 
                       stroke={primaryColor} 
                       strokeWidth={3}
                       fillOpacity={1} 
                       fill="url(#colorRev)" 
                       animationDuration={1000}
                     />
                   </AreaChart>
                 </ResponsiveContainer>
               </div>
            </Card>

            <div className="grid grid-cols-2 gap-4">
               <Card className="p-4 border-l-4 border-primary-blue bg-card/60">
                  <p className="text-[10px] uppercase font-bold text-text-secondary mb-1">Growth Index</p>
                  <p className="text-xl font-bold text-primary-blue">+15%</p>
               </Card>
               <Card className="p-4 border-l-4 border-accent-red bg-card/60">
                  <p className="text-[10px] uppercase font-bold text-text-secondary mb-1">Wait Time</p>
                  <p className="text-xl font-bold text-accent-red">15m</p>
               </Card>
            </div>
          </div>
        )}

        {adminTab === 'WORKFLOW' && (
          <div className="space-y-6 pt-2">
            <div className="flex justify-between items-center">
               <h3 className="text-sm font-bold text-text-secondary uppercase">Center Pipeline</h3>
               <p className="text-[10px] font-black uppercase text-accent-teal">{appointments.filter(a => a.status === 'Confirmed').length} Active</p>
            </div>

            <div className="space-y-4">
              {appointments.filter(a => a.status === 'Confirmed' && a.stage !== 'Completed').map(a => (
                <Card key={a.id} className="p-4 bg-white/5 border-border-dim relative group overflow-hidden">
                  <div className="absolute top-0 right-0 py-1 px-3 bg-white/5 border-b border-l border-border-dim rounded-bl-xl text-[8px] font-black uppercase tracking-widest opacity-40">
                    Process ID #0{a.id}
                  </div>
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <h4 className="font-bold text-base tracking-tight">{a.name}</h4>
                      <p className="text-[10px] text-text-secondary uppercase font-black tracking-widest flex items-center gap-1">
                        <Clock size={10} /> {a.time} • {a.type}
                      </p>
                    </div>
                    <div className={`px-3 py-1 rounded-full text-[10px] font-black uppercase shadow-sm border ${activeCenter === 'wash' ? 'bg-primary-blue/10 text-primary-blue border-primary-blue/20' : 'bg-accent-orange/10 text-accent-orange border-accent-orange/20'}`}>
                      {a.stage}
                    </div>
                  </div>

                  <div className="flex items-center gap-1 mb-8">
                    {currentStages.map((stage, idx) => {
                      const stageIdx = currentStages.indexOf(a.stage);
                      const isPast = idx < stageIdx;
                      const isCurrent = idx === stageIdx;
                      return (
                        <div key={idx} className="flex-1 flex flex-col items-center gap-2">
                          <div className={`h-1.5 w-full rounded-full transition-all duration-500 ${isPast || isCurrent ? (activeCenter === 'wash' ? 'bg-primary-blue' : 'bg-accent-orange') : 'bg-white/10'} ${isCurrent ? 'animate-pulse' : ''}`} />
                          <span className={`text-[7px] font-black uppercase tracking-tighter transition-opacity ${isCurrent ? 'opacity-100' : 'opacity-20'}`}>{stage}</span>
                        </div>
                      );
                    })}
                  </div>

                  <Button 
                    variant="primary" 
                    className={`w-full py-3 text-xs font-black uppercase tracking-widest ${activeCenter === 'wash' ? 'bg-primary-blue' : 'bg-accent-orange'}`}
                    onClick={() => advanceStage(a.id)}
                  >
                    {a.stage === currentStages[currentStages.length - 1] ? 'Mark as Ready/Done' : `Move to ${currentStages[currentStages.indexOf(a.stage) + 1]}`}
                  </Button>
                </Card>
              ))}

              {appointments.filter(a => a.status === 'Confirmed' && a.stage !== 'Completed').length === 0 && (
                <div className="p-12 text-center opacity-30 flex flex-col items-center">
                  <BarChart3 size={48} className="mb-4" />
                  <p className="font-bold">No Active Workflow</p>
                  <p className="text-xs">Appointments appear here once accepted.</p>
                </div>
              )}
            </div>
          </div>
        )}

        {adminTab === 'APPTS' && (
          <div className="space-y-4 pt-2">
             <div className="flex justify-between items-center bg-card p-4 rounded-xl border border-border-dim sticky top-0 z-10 gap-4">
                <div className="flex gap-2">
                   <button className="p-2 bg-white/5 rounded-lg border border-border-dim"><Filter size={16} /></button>
                   <button className="px-3 py-2 bg-white/5 rounded-lg border border-border-dim text-[10px] font-bold uppercase">Orders</button>
                </div>
                {pendingCount > 0 && (
                   <button 
                     onClick={() => setBatchConfirmModal(true)}
                     className="px-3 py-2 bg-accent-teal/10 text-accent-teal border border-accent-teal/20 rounded-lg text-[10px] font-black uppercase tracking-tight hover:bg-accent-teal/20 transition-all shadow-sm shadow-accent-teal/5"
                   >
                     Accept All ({pendingCount})
                   </button>
                )}
                <p className="text-[10px] font-bold text-text-secondary uppercase">Total: {appointments.length}</p>
             </div>

             {appointments.length > 0 ? appointments.map(a => (
               <Card key={a.id} className={`p-4 space-y-4 border-2 transition-all ${a.status === 'Confirmed' ? 'border-accent-teal/20 bg-accent-teal/5' : a.status === 'Rejected' ? 'border-accent-red/10 bg-accent-red/5 opacity-70' : a.status === 'Pending' ? 'border-accent-orange/40 bg-accent-orange/5 shadow-lg shadow-accent-orange/5' : 'border-border-dim bg-card/60'}`}>
                  <div className="flex justify-between items-start">
                    <div className="flex items-center gap-3">
                      <div className={`w-12 h-12 rounded-2xl border border-border-dim flex items-center justify-center font-bold text-lg ${activeCenter === 'wash' ? 'bg-primary-blue/10 text-primary-blue' : 'bg-accent-orange/10 text-accent-orange'}`}>
                        {a.name.charAt(0)}
                      </div>
                      <div>
                        <h4 className="font-bold text-base flex items-center gap-2">
                          {a.name}
                          {a.status === 'Confirmed' && <CheckCircle2 size={14} className="text-accent-teal" />}
                        </h4>
                        <p className="text-xs text-text-secondary flex items-center gap-1"><Clock size={12} /> {a.time} • <span className="font-bold text-text-primary px-1 bg-white/10 rounded">{a.type}</span></p>
                      </div>
                    </div>
                    <div className="text-right">
                       <p className="text-sm font-black text-text-primary">Rs. {a.price?.toLocaleString() || '0'}</p>
                       <span className={`text-[9px] uppercase font-black px-2 py-0.5 rounded-full ${a.status === 'Confirmed' ? 'bg-accent-teal/20 text-accent-teal' : a.status === 'Rejected' ? 'bg-accent-red/20 text-accent-red' : 'bg-accent-orange/20 text-accent-orange'}`}>
                         {a.status}
                       </span>
                    </div>
                  </div>
                  
                  {a.status === 'Pending' && (
                    <div className="flex gap-2">
                       <button 
                        onClick={() => openConfirm(a.id, 'ACCEPT')} 
                        className="flex-1 py-3 bg-accent-teal/10 text-accent-teal border border-accent-teal/20 rounded-[12px] text-xs font-bold uppercase transition-all active:scale-95 flex items-center justify-center gap-2 hover:bg-accent-teal/20"
                       >
                         <CheckCircle2 size={14} /> Accept
                       </button>
                       <button 
                        onClick={() => openConfirm(a.id, 'REJECT')} 
                        className="flex-1 py-3 bg-accent-red/10 text-accent-red border border-accent-red/20 rounded-[12px] text-xs font-bold uppercase transition-all active:scale-95 flex items-center justify-center gap-2 hover:bg-accent-red/20"
                       >
                         <X size={14} /> Reject
                       </button>
                    </div>
                  )}
               </Card>
             )) : (
               <div className="p-12 text-center opacity-30 flex flex-col items-center">
                 <Calendar size={64} className="mb-4 text-text-secondary" />
                 <p className="font-bold text-lg">No Log Records</p>
               </div>
             )}
          </div>
        )}

        {adminTab === 'SLOTS' && (
          <div className="space-y-6 pt-2">
            <Card className="p-4 bg-primary-blue/5 border-primary-blue/20 relative overflow-hidden group">
               <div className="flex items-center gap-3 relative z-10">
                  <div className="p-2 bg-primary-blue/10 rounded-lg text-primary-blue">
                    <Info size={20} />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-primary-blue uppercase tracking-widest">Schedule Manager</p>
                    <p className="text-xs text-primary-blue/80 font-medium">Toggle availability for customers.</p>
                  </div>
               </div>
            </Card>

            <div className="flex p-1 bg-card rounded-xl border border-border-dim">
               {['MORNING', 'AFTERNOON', 'EVENING'].map(cat => (
                 <button 
                  key={cat}
                  onClick={() => setSelectedSlotCategory(cat as any)}
                  className={`flex-1 py-2 text-[8px] font-black uppercase rounded-lg transition-all ${selectedSlotCategory === cat ? (activeCenter === 'wash' ? 'bg-primary-blue' : 'bg-accent-orange') + ' text-white' : 'text-text-secondary opacity-40 hover:opacity-100'}`}
                 >
                   {cat}
                 </button>
               ))}
            </div>

            <div className="grid grid-cols-2 gap-3">
               {(selectedSlotCategory === 'MORNING' ? ['9AM', '10AM', '11AM'] : selectedSlotCategory === 'AFTERNOON' ? ['12PM', '1PM', '2PM', '3PM'] : ['4PM', '5PM', '6PM', '7PM']).map(slot => {
                 const isBooked = appointments.some(a => a.time.includes(slot) && (a.status === 'Confirmed' || a.status === 'Pending'));
                 return (
                    <Card key={slot} className={`p-5 text-center border-2 transition-all group cursor-pointer ${isBooked ? 'border-accent-red/30 bg-accent-red/5' : 'border-accent-teal/30 bg-accent-teal/5 hover:border-accent-teal hover:scale-[1.02]'}`}>
                      <p className="text-sm font-bold mb-1 group-hover:scale-110 transition-transform">{slot}</p>
                      <div className="flex items-center justify-center gap-1">
                        <div className={`w-1.5 h-1.5 rounded-full ${isBooked ? 'bg-accent-red' : 'bg-accent-teal'}`} />
                        <p className={`text-[10px] font-black uppercase tracking-widest ${isBooked ? 'text-accent-red' : 'text-accent-teal'}`}>{isBooked ? 'Booked' : 'Open'}</p>
                      </div>
                    </Card>
                 );
               })}
            </div>
          </div>
        )}
      </div>

      <AnimatePresence>
        {confirmModal.isOpen && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center p-6 bg-black/60 backdrop-blur-sm"
          >
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }} 
              animate={{ scale: 1, opacity: 1 }}
              className="bg-card border border-border-dim w-full max-w-xs rounded-2xl overflow-hidden shadow-2xl"
            >
              <div className="p-6 text-center">
                <h3 className="text-lg font-bold mb-2">
                  {confirmModal.type === 'ACCEPT' ? 'Accept Appointment?' : 'Reject Appointment?'}
                </h3>
                <p className="text-sm text-text-secondary">
                  Are you sure you want to {confirmModal.type === 'ACCEPT' ? 'ACCEPT' : 'REJECT'} this appointment for {appointments.find(a => a.id === confirmModal.appointmentId)?.name}?
                </p>
              </div>
              <div className="flex border-t border-border-dim">
                <button 
                  onClick={() => setConfirmModal({ ...confirmModal, isOpen: false })}
                  className="flex-1 py-4 text-sm font-bold border-r border-border-dim hover:bg-white/5 transition-colors"
                >
                  Cancel
                </button>
                <button 
                  onClick={() => {
                    if (confirmModal.appointmentId && confirmModal.type) {
                      handleStatus(confirmModal.appointmentId, confirmModal.type === 'ACCEPT' ? 'Confirmed' : 'Rejected');
                    }
                    setConfirmModal({ ...confirmModal, isOpen: false });
                  }}
                  className={`flex-1 py-4 text-sm font-black uppercase tracking-widest transition-colors ${
                    confirmModal.type === 'REJECT' ? 'text-accent-red hover:bg-accent-red/10' : 'text-accent-teal hover:bg-accent-teal/10'
                  }`}
                >
                  Confirm
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {batchConfirmModal && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center p-6 bg-black/60 backdrop-blur-sm"
          >
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }} 
              animate={{ scale: 1, opacity: 1 }}
              className="bg-card border border-border-dim w-full max-w-xs rounded-2xl overflow-hidden shadow-2xl"
            >
              <div className="p-6 text-center">
                <div className="w-12 h-12 bg-accent-teal/10 text-accent-teal rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 size={24} />
                </div>
                <h3 className="text-lg font-bold mb-2">Accept All Requests?</h3>
                <p className="text-sm text-text-secondary">
                  Are you sure you want to confirm all {pendingCount} pending appointments at once?
                </p>
              </div>
              <div className="flex border-t border-border-dim">
                <button 
                  onClick={() => setBatchConfirmModal(false)}
                  className="flex-1 py-4 text-sm font-bold border-r border-border-dim hover:bg-white/5 transition-colors"
                >
                  Cancel
                </button>
                <button 
                  onClick={handleAcceptAll}
                  className="flex-1 py-4 text-sm font-black uppercase tracking-widest text-accent-teal hover:bg-accent-teal/10 transition-colors"
                >
                  Confirm
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

