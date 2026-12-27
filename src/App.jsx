import React, { useState, useMemo, useEffect, useRef } from 'react';
import {
  Home,
  FileText,
  CreditCard,
  CheckSquare,
  Users,
  ShoppingBag,
  Receipt,
  Settings,
  Plus,
  Search,
  Globe,
  MessageCircle,
  QrCode,
  X,
  ArrowLeft,
  ChevronRight,
  ChevronLeft,
  ChevronDown,
  LogOut,
  Calendar,
  Pencil,
  Trash2,
  UserPlus,
  Shield,
  MoreHorizontal,
  Printer,
  Copy,
  Check,
  AlertCircle,
  RotateCcw,
  Phone,
  MapPin,
  Clock,
  Ruler,
  Wallet
} from 'lucide-react';

// ============================================================================
// CONSTANTS & LOCALIZATION (EN / GU)
// ============================================================================
const TODAY_STR = '2026-12-27';
const STORAGE_KEY = 'sattika_pwa_state_v3';

const TRANSLATIONS = {
  en: {
    brand: 'Sattika',
    tagline: 'Handloom & bespoke studio',
    home: 'Home',
    invoices: 'Invoices',
    credits: 'Credits',
    tasks: 'Tasks',
    customers: 'Customers',
    products: 'Products',
    expenses: 'Expenses',
    settings: 'Settings',
    more: 'More',
    createInvoice: 'New bill',
    editInvoice: 'Edit bill',
    addCustomer: 'Add customer',
    editCustomer: 'Edit customer',
    addExpense: 'Add expense',
    editExpense: 'Edit expense',
    addProduct: 'Add product',
    editProduct: 'Edit product',
    totalSales: 'Sales',
    collected: 'Collected',
    pending: 'Pending',
    activeOrders: 'Active orders',
    admin: 'Admin',
    employee: 'Employee',
    search: 'Search customer, phone, or bill...',
    save: 'Save',
    cancel: 'Cancel',
    back: 'Back',
    delete: 'Delete',
    nextMeasurements: 'Next: Measurements',
    logout: 'Switch role',
    whatsappBill: 'WhatsApp',
    reminder: 'Remind',
    recordPayment: 'Record payment',
    viewBill: 'View bill',
    printPdf: 'Print / PDF',
    today: 'Today',
    thisMonth: 'This Month',
    lastMonth: 'Last Month',
    allTime: 'All Time',
    all: 'All',
    paid: 'Paid',
    partial: 'Partial',
    unpaid: 'Unpaid',
    overdue: 'Overdue'
  },
  gu: {
    brand: 'સાત્વિકા',
    tagline: 'હેન્ડલૂમ અને બિસ્પોક સ્ટુડિયો',
    home: 'હોમ',
    invoices: 'બિલ',
    credits: 'બાકી',
    tasks: 'કામકાજ',
    customers: 'ગ્રાહકો',
    products: 'પ્રોડક્ટ્સ',
    expenses: 'ખર્ચ',
    settings: 'સેટિંગ્સ',
    more: 'વધુ',
    createInvoice: 'નવું બિલ',
    editInvoice: 'બિલ સુધારો',
    addCustomer: 'ગ્રાહક ઉમેરો',
    editCustomer: 'ગ્રાહક સુધારો',
    addExpense: 'ખર્ચ ઉમેરો',
    editExpense: 'ખર્ચ સુધારો',
    addProduct: 'પ્રોડક્ટ ઉમેરો',
    editProduct: 'પ્રોડક્ટ સુધારો',
    totalSales: 'વેચાણ',
    collected: 'મળેલ',
    pending: 'બાકી',
    activeOrders: 'ચાલુ ઓર્ડર',
    admin: 'એડમિન',
    employee: 'સ્ટાફ',
    search: 'ગ્રાહક, ફોન અથવા બિલ શોધો...',
    save: 'સેવ કરો',
    cancel: 'રદ કરો',
    back: 'પાછળ',
    delete: 'કાઢી નાખો',
    nextMeasurements: 'આગળ: માપ',
    logout: 'રોલ બદલો',
    whatsappBill: 'WhatsApp',
    reminder: 'યાદ અપાવો',
    recordPayment: 'પેમેન્ટ ઉમેરો',
    viewBill: 'બિલ જુઓ',
    printPdf: 'પ્રિન્ટ / PDF',
    today: 'આજે',
    thisMonth: 'આ મહિને',
    lastMonth: 'ગયા મહિને',
    allTime: 'બધા સમય',
    all: 'બધા',
    paid: 'ચૂકવેલ',
    partial: 'અડધું',
    unpaid: 'બાકી',
    overdue: 'મુદત પૂર્ણ'
  }
};

const TASK_STAGES = ['Measured', 'In Handwork', 'Stitching', 'Ready for Trial', 'Delivered'];
const PRODUCT_CATEGORIES = ['Lehenga', 'Blouse', 'Handloom Saree', 'Dupatta', 'Handwork Service'];
const EXPENSE_CATEGORIES = ['Karigar / Handwork', 'Fabric & Zari', 'Shop & Utilities', 'Packaging', 'Other'];

// ============================================================================
// INITIAL REALISTIC DEMO DATA (Nov & Dec 2026, Today = 2026-12-27)
// ============================================================================
const INITIAL_SETTINGS = {
  storeName: 'Sattika Handloom',
  storePhone: '+91 98250 88990',
  storeAddress: '14, Heritage Arcade, Vesu, Surat, Gujarat',
  upiId: 'sattika@icici',
  gstEnabled: false,
  defaultTerms: '50% advance required for custom handwork. Dry clean only. Alterations included before final delivery.',
  permissions: {
    canSeeTotals: false,
    canEditInvoices: true,
    canApplyDiscounts: false,
    canDeleteCustomers: false
  }
};

const INITIAL_USERS = [
  { id: 'U1', name: 'Palak Pitroda', email: 'admin@sattika.in', role: 'admin' },
  { id: 'U2', name: 'Kajal Patel', email: 'kajal@sattika.in', role: 'employee' },
  { id: 'U3', name: 'Neha Desai', email: 'neha@sattika.in', role: 'employee' }
];

const INITIAL_CUSTOMERS = [
  {
    id: 'C1',
    name: 'Priya Desai',
    phone: '9825012345',
    altPhone: '9825012300',
    city: 'Surat',
    type: 'Bridal',
    notes: 'Prefers deep back neck with handmade silk tassels and padded blouse.',
    measurementHistory: [
      {
        date: '2026-12-20',
        unit: 'in',
        blouseLength: '14.5',
        bust: '36',
        waist: '30',
        shoulder: '14',
        frontNeck: '7',
        backNeck: '10.5',
        armhole: '16',
        sleeveLength: '10.5',
        sleeveRound: '11',
        lehengaLength: '42',
        lehengaWaist: '31',
        hip: '39'
      },
      {
        date: '2026-08-14',
        unit: 'in',
        blouseLength: '14.5',
        bust: '35.5',
        waist: '29.5',
        shoulder: '14',
        frontNeck: '7',
        backNeck: '10',
        armhole: '16',
        sleeveLength: '10',
        sleeveRound: '11',
        lehengaLength: '42',
        lehengaWaist: '30.5',
        hip: '38.5'
      }
    ]
  },
  {
    id: 'C2',
    name: 'Meera Shah',
    phone: '9879045678',
    altPhone: '',
    city: 'Ahmedabad',
    type: 'VIP',
    notes: 'Pure cotton handloom lining only. Elbow sleeves with zari border.',
    measurementHistory: [
      {
        date: '2026-12-24',
        unit: 'in',
        blouseLength: '15',
        bust: '38',
        waist: '32',
        shoulder: '14.5',
        frontNeck: '6.5',
        backNeck: '9',
        armhole: '17',
        sleeveLength: '11',
        sleeveRound: '12',
        lehengaLength: '41',
        lehengaWaist: '33',
        hip: '41'
      }
    ]
  },
  {
    id: 'C3',
    name: 'Hetal Joshi',
    phone: '9909123456',
    altPhone: '9909123400',
    city: 'Surat',
    type: 'Regular',
    notes: 'Likes 1 inch extra side margin in blouses.',
    measurementHistory: [
      {
        date: '2026-11-18',
        unit: 'in',
        blouseLength: '14',
        bust: '34',
        waist: '28',
        shoulder: '13.5',
        frontNeck: '7.5',
        backNeck: '9.5',
        armhole: '15.5',
        sleeveLength: '5.5',
        sleeveRound: '11',
        lehengaLength: '40.5',
        lehengaWaist: '29',
        hip: '37'
      }
    ]
  },
  {
    id: 'C4',
    name: 'Ananya Patel',
    phone: '9825144321',
    altPhone: '',
    city: 'Vadodara',
    type: 'Bridal',
    notes: 'Sangeet lehenga + bridal dupatta draping pin loops required.',
    measurementHistory: [
      {
        date: '2026-12-27',
        unit: 'in',
        blouseLength: '14.5',
        bust: '35',
        waist: '29',
        shoulder: '14',
        frontNeck: '7',
        backNeck: '11',
        armhole: '16',
        sleeveLength: '9.5',
        sleeveRound: '11',
        lehengaLength: '41.5',
        lehengaWaist: '30',
        hip: '38'
      }
    ]
  }
];

const INITIAL_PRODUCTS = [
  { id: 'P1', name: 'Handloom Silk Lehenga Set', category: 'Lehenga', type: 'fixed', price: 28500, stock: 3 },
  { id: 'P2', name: 'Custom Zardosi Blouse Work', category: 'Blouse', type: 'variable', price: 6500, stock: null },
  { id: 'P3', name: 'Aari & Mirror Handwork', category: 'Handwork Service', type: 'variable', price: 9200, stock: null },
  { id: 'P4', name: 'Bandhani Dupatta (Pure Gajji)', category: 'Dupatta', type: 'fixed', price: 11500, stock: 6 },
  { id: 'P5', name: 'Patan Patola Handloom Saree', category: 'Handloom Saree', type: 'fixed', price: 42000, stock: 2 }
];

const INITIAL_INVOICES = [
  {
    id: 'INV-1045',
    customerId: 'C4',
    customerName: 'Ananya Patel',
    customerPhone: '9825144321',
    date: '2026-12-27',
    trialDate: '2026-12-30',
    deliveryDate: '2027-01-03',
    items: [
      { name: 'Handloom Silk Lehenga Set', note: 'Crimson bridal shade', qty: 1, price: 28500 },
      { name: 'Aari & Mirror Handwork', note: 'Heavy zardosi neckline + latkan', qty: 1, price: 9200 }
    ],
    discountValue: 700,
    discountType: 'amount',
    gstEnabled: false,
    total: 37000,
    paid: 18500,
    payments: [
      { id: 'PAY-1', date: '2026-12-27', amount: 18500, mode: 'UPI', note: '50% booking advance' }
    ],
    status: 'Measured',
    terms: INITIAL_SETTINGS.defaultTerms
  },
  {
    id: 'INV-1044',
    customerId: 'C2',
    customerName: 'Meera Shah',
    customerPhone: '9879045678',
    date: '2026-12-24',
    trialDate: '2026-12-27',
    deliveryDate: '2026-12-29',
    items: [
      { name: 'Bandhani Dupatta (Pure Gajji)', note: 'Gota patti edging', qty: 1, price: 11500 },
      { name: 'Custom Zardosi Blouse Work', note: 'Elbow sleeves', qty: 1, price: 6500 }
    ],
    discountValue: 0,
    discountType: 'amount',
    gstEnabled: false,
    total: 18000,
    paid: 18000,
    payments: [
      { id: 'PAY-2', date: '2026-12-24', amount: 10000, mode: 'UPI', note: 'Advance' },
      { id: 'PAY-3', date: '2026-12-26', amount: 8000, mode: 'Cash', note: 'Final settlement' }
    ],
    status: 'Ready for Trial',
    terms: INITIAL_SETTINGS.defaultTerms
  },
  {
    id: 'INV-1042',
    customerId: 'C1',
    customerName: 'Priya Desai',
    customerPhone: '9825012345',
    date: '2026-12-20',
    trialDate: '2026-12-28',
    deliveryDate: '2027-01-02',
    items: [
      { name: 'Handloom Silk Lehenga Set', note: 'Emerald silk', qty: 1, price: 28500 },
      { name: 'Custom Zardosi Blouse Work', note: 'Deep back neck + tassels', qty: 1, price: 6500 }
    ],
    discountValue: 0,
    discountType: 'amount',
    gstEnabled: false,
    total: 35000,
    paid: 20000,
    payments: [
      { id: 'PAY-4', date: '2026-12-20', amount: 12000, mode: 'UPI', note: 'UPI advance' },
      { id: 'PAY-5', date: '2026-12-20', amount: 8000, mode: 'Cash', note: 'Cash advance' }
    ],
    status: 'In Handwork',
    terms: INITIAL_SETTINGS.defaultTerms
  },
  {
    id: 'INV-1038',
    customerId: 'C3',
    customerName: 'Hetal Joshi',
    customerPhone: '9909123456',
    date: '2026-11-18',
    trialDate: '2026-11-26',
    deliveryDate: '2026-12-10',
    items: [
      { name: 'Patan Patola Handloom Saree', note: 'Authentic weave', qty: 1, price: 42000 }
    ],
    discountValue: 2000,
    discountType: 'amount',
    gstEnabled: false,
    total: 40000,
    paid: 25000,
    payments: [
      { id: 'PAY-6', date: '2026-11-18', amount: 25000, mode: 'UPI', note: 'Initial payment' }
    ],
    status: 'Stitching',
    terms: INITIAL_SETTINGS.defaultTerms
  },
  {
    id: 'INV-1035',
    customerId: 'C1',
    customerName: 'Priya Desai',
    customerPhone: '9825012345',
    date: '2026-11-09',
    trialDate: '2026-11-15',
    deliveryDate: '2026-11-20',
    items: [
      { name: 'Bandhani Dupatta (Pure Gajji)', note: 'Festive red', qty: 1, price: 11500 }
    ],
    discountValue: 0,
    discountType: 'amount',
    gstEnabled: false,
    total: 11500,
    paid: 11500,
    payments: [
      { id: 'PAY-7', date: '2026-11-09', amount: 11500, mode: 'Cash', note: 'Full payment' }
    ],
    status: 'Delivered',
    terms: INITIAL_SETTINGS.defaultTerms
  }
];

const INITIAL_EXPENSES = [
  { id: 'E1', date: '2026-12-27', category: 'Karigar / Handwork', title: 'Ramesh Karigar — Zardosi payout', amount: 6500, mode: 'Cash', note: 'Priya bridal blouse', by: 'Admin' },
  { id: 'E2', date: '2026-12-25', category: 'Fabric & Zari', title: 'Pure silk threads & antique zari', amount: 4200, mode: 'UPI', note: 'Ring Road market', by: 'Employee' },
  { id: 'E3', date: '2026-12-25', category: 'Packaging', title: 'Cotton garment bags (50 pcs)', amount: 1850, mode: 'UPI', note: 'Sattika branded', by: 'Employee' },
  { id: 'E4', date: '2026-12-18', category: 'Shop & Utilities', title: 'Studio electricity & Wi-Fi', amount: 2400, mode: 'UPI', note: 'Monthly bill', by: 'Admin' },
  { id: 'E5', date: '2026-11-22', category: 'Karigar / Handwork', title: 'Aari work master settlement', amount: 9800, mode: 'Cash', note: 'November batch', by: 'Admin' },
  { id: 'E6', date: '2026-11-12', category: 'Fabric & Zari', title: 'Gajji silk & Bandhani rolls', amount: 14500, mode: 'UPI', note: 'Bhuj weaver parcel', by: 'Admin' }
];

const EMPTY_CUSTOMER_FORM = {
  id: null,
  name: '',
  phone: '',
  altPhone: '',
  city: 'Surat',
  type: 'Regular',
  notes: '',
  unit: 'in',
  blouseLength: '',
  bust: '',
  waist: '',
  shoulder: '',
  frontNeck: '',
  backNeck: '',
  armhole: '',
  sleeveLength: '',
  sleeveRound: '',
  lehengaLength: '',
  lehengaWaist: '',
  hip: ''
};

// ============================================================================
// UTILITY HELPERS
// ============================================================================
const formatINR = (num) => `₹${Math.round(Number(num || 0)).toLocaleString('en-IN')}`;

const formatDisplayDate = (dateStr) => {
  if (!dateStr) return '—';
  const [y, m, d] = dateStr.split('-').map(Number);
  if (!y || !m || !d) return dateStr;
  const dt = new Date(y, m - 1, d);
  return dt.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
};

const getMonthKey = (dateStr) => (dateStr ? dateStr.slice(0, 7) : '');

const formatMonthLabel = (monthKey) => {
  if (!monthKey || monthKey === 'ALL') return 'All Months';
  const [y, m] = monthKey.split('-').map(Number);
  const dt = new Date(y, m - 1, 1);
  return dt.toLocaleDateString('en-GB', { month: 'short', year: 'numeric' });
};

const addDays = (dateStr, days) => {
  const [y, m, d] = dateStr.split('-').map(Number);
  const dt = new Date(y, m - 1, d + days);
  const yy = dt.getFullYear();
  const mm = String(dt.getMonth() + 1).padStart(2, '0');
  const dd = String(dt.getDate()).padStart(2, '0');
  return `${yy}-${mm}-${dd}`;
};

const getPaymentStatus = (inv) => {
  const due = Math.max(0, inv.total - inv.paid);
  if (due === 0) return 'Paid';
  if (inv.paid > 0) return 'Partial';
  return 'Unpaid';
};

const isInvoiceOverdue = (inv) => {
  const due = Math.max(0, inv.total - inv.paid);
  return due > 0 && inv.deliveryDate && inv.deliveryDate < TODAY_STR;
};

const getWaLink = (phone, msg) => {
  const clean = (phone || '').replace(/\D/g, '');
  const intl = clean.length === 10 ? `91${clean}` : clean;
  return `https://wa.me/${intl}?text=${encodeURIComponent(msg)}`;
};

// ============================================================================
// SHARED VISUAL COMPONENTS
// ============================================================================
const SattikaLogo = ({ size = 38 }) => (
  <svg width={size} height={size} viewBox="0 0 120 120" className="shrink-0 select-none" aria-label="Sattika logo">
    <circle cx="60" cy="60" r="56" fill="#FFFFFF" stroke="#B91C1C" strokeWidth="4" />
    <circle cx="60" cy="60" r="48" fill="none" stroke="#B91C1C" strokeWidth="1.5" strokeDasharray="4 3" />
    <circle cx="60" cy="36" r="6" fill="#B91C1C" />
    <text x="60" y="72" textAnchor="middle" fontFamily="Georgia, serif" fontSize="22" fontWeight="700" fill="#111111" letterSpacing="1">
      SATTIKA
    </text>
    <text x="60" y="88" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="8" fontWeight="600" fill="#B91C1C" letterSpacing="2">
      HANDLOOM
    </text>
  </svg>
);

const ProgressRing = ({ percent = 0 }) => {
  const r = 18;
  const circ = 2 * Math.PI * r;
  const clamped = Math.min(100, Math.max(0, percent));
  const offset = circ - (clamped / 100) * circ;
  return (
    <div className="relative w-12 h-12 flex items-center justify-center shrink-0" aria-label={`${clamped}% collected`}>
      <svg className="w-12 h-12 -rotate-90" viewBox="0 0 44 44" aria-hidden="true">
        <circle cx="22" cy="22" r={r} fill="none" stroke="#E5E7EB" strokeWidth="3.5" />
        <circle
          cx="22"
          cy="22"
          r={r}
          fill="none"
          stroke="#10B981"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeDasharray={circ}
          strokeDashoffset={offset}
        />
      </svg>
      <span className="absolute text-[11px] font-semibold text-[#111111] tabular-nums">{clamped}%</span>
    </div>
  );
};

const UpiQrCode = ({ upiId, storeName, amount, note }) => {
  const [imgFailed, setImgFailed] = useState(false);
  const upiUri = `upi://pay?pa=${encodeURIComponent(upiId)}&pn=${encodeURIComponent(storeName)}&am=${Number(amount || 0).toFixed(2)}&cu=INR&tn=${encodeURIComponent(note || 'Sattika')}`;
  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${encodeURIComponent(upiUri)}`;

  if (imgFailed) {
    // Deterministic SVG fallback QR if offline
    const cells = [];
    const size = 21;
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        const finder = (r < 7 && c < 7) || (r < 7 && c >= size - 7) || (r >= size - 7 && c < 7);
        let filled = false;
        if (finder) {
          const lr = r >= size - 7 ? r - (size - 7) : r;
          const lc = c >= size - 7 ? c - (size - 7) : c;
          filled = lr === 0 || lr === 6 || lc === 0 || lc === 6 || (lr >= 2 && lr <= 4 && lc >= 2 && lc <= 4);
        } else {
          filled = (Math.abs(Math.sin((r * 31 + c * 17 + upiUri.length) * 12.9898) * 43758.5453) % 1) > 0.48;
        }
        if (filled) cells.push(<rect key={`${r}-${c}`} x={c * 5} y={r * 5} width="5" height="5" fill="#111111" rx="0.5" />);
      }
    }
    return (
      <div className="p-2.5 bg-white rounded-2xl border border-[#EAECEF] inline-flex">
        <svg width="132" height="132" viewBox={`0 0 ${size * 5} ${size * 5}`} aria-label="UPI QR Code">
          {cells}
        </svg>
      </div>
    );
  }

  return (
    <div className="p-2.5 bg-white rounded-2xl border border-[#EAECEF] inline-flex">
      <img
        src={qrUrl}
        alt={`UPI QR code for ${formatINR(amount)}`}
        width={132}
        height={132}
        onError={() => setImgFailed(true)}
        className="w-[132px] h-[132px] rounded-lg"
      />
    </div>
  );
};

// Interactive women's body measurement silhouette (strictly preserved)
const BodySilhouette = ({ activeZone, setActiveZone }) => (
  <div className="bg-[#F5F6F8] rounded-2xl p-4 flex flex-col items-center justify-center">
    <div className="text-[11px] font-medium text-[#6B7280] mb-2">Tap a zone to view or enter size</div>
    <svg viewBox="0 0 220 340" className="w-44 h-64 select-none" role="img" aria-label="Interactive body measurement silhouette">
      <circle cx="110" cy="34" r="18" fill="#E5E7EB" />
      <rect x="103" y="51" width="14" height="14" rx="4" fill="#E5E7EB" />

      <path
        d="M72 72 Q110 62 148 72 L142 152 Q110 160 78 152 Z"
        onClick={() => setActiveZone('upper')}
        className="cursor-pointer transition-colors"
        fill={activeZone === 'upper' ? '#111111' : '#FFFFFF'}
        stroke={activeZone === 'upper' ? '#111111' : '#D1D5DB'}
        strokeWidth="2"
      />
      <text
        x="110"
        y="115"
        textAnchor="middle"
        fontSize="11"
        fontWeight="600"
        fill={activeZone === 'upper' ? '#FFFFFF' : '#374151'}
        className="pointer-events-none"
      >
        Blouse
      </text>

      <path
        d="M72 74 L46 142 L62 148 L78 96 Z"
        onClick={() => setActiveZone('arms')}
        className="cursor-pointer transition-colors"
        fill={activeZone === 'arms' ? '#4F46E5' : '#FFFFFF'}
        stroke={activeZone === 'arms' ? '#4F46E5' : '#D1D5DB'}
        strokeWidth="2"
      />
      <path
        d="M148 74 L174 142 L158 148 L142 96 Z"
        onClick={() => setActiveZone('arms')}
        className="cursor-pointer transition-colors"
        fill={activeZone === 'arms' ? '#4F46E5' : '#FFFFFF'}
        stroke={activeZone === 'arms' ? '#4F46E5' : '#D1D5DB'}
        strokeWidth="2"
      />

      <path
        d="M78 156 Q110 164 142 156 L170 306 Q110 318 50 306 Z"
        onClick={() => setActiveZone('bottom')}
        className="cursor-pointer transition-colors"
        fill={activeZone === 'bottom' ? '#059669' : '#FFFFFF'}
        stroke={activeZone === 'bottom' ? '#059669' : '#D1D5DB'}
        strokeWidth="2"
      />
      <text
        x="110"
        y="236"
        textAnchor="middle"
        fontSize="11"
        fontWeight="600"
        fill={activeZone === 'bottom' ? '#FFFFFF' : '#374151'}
        className="pointer-events-none"
      >
        Lehenga
      </text>
    </svg>
    <div className="flex flex-wrap justify-center gap-1.5 mt-3">
      {[
        { id: 'upper', label: 'Upper Body', activeCls: 'bg-[#111111] text-white' },
        { id: 'arms', label: 'Arms', activeCls: 'bg-[#4F46E5] text-white' },
        { id: 'bottom', label: 'Lehenga', activeCls: 'bg-[#059669] text-white' }
      ].map((z) => (
        <button
          key={z.id}
          type="button"
          onClick={() => setActiveZone(z.id)}
          className={`min-h-[36px] px-3 rounded-full text-xs font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5] ${
            activeZone === z.id ? z.activeCls : 'bg-white text-[#6B7280] border border-[#EAECEF]'
          }`}
        >
          {z.label}
        </button>
      ))}
    </div>
  </div>
);

const ErrorSummary = ({ errors, summaryRef }) => {
  const list = Object.values(errors).filter(Boolean);
  if (list.length === 0) return null;
  return (
    <div
      ref={summaryRef}
      tabIndex={-1}
      role="alert"
      className="bg-[#FEF2F2] border border-[#FECACA] text-[#B91C1C] rounded-2xl p-3.5 text-xs space-y-1 focus:outline-none focus:ring-2 focus:ring-[#B91C1C]"
    >
      <div className="font-semibold flex items-center gap-1.5">
        <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
        Please fix the following before saving:
      </div>
      <ul className="list-disc pl-5 space-y-0.5">
        {list.map((msg, i) => (
          <li key={i}>{msg}</li>
        ))}
      </ul>
    </div>
  );
};

// ============================================================================
// MAIN APPLICATION
// ============================================================================
export default function App() {
  // Load persisted state safely
  const loadState = () => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch {
      // Fallback to initial data
    }
    return null;
  };
  const saved = useMemo(() => loadState(), []);

  const [role, setRole] = useState(null);
  const [lang, setLang] = useState('en');
  const [tab, setTab] = useState('home');

  // Core persisted entities
  const [settings, setSettings] = useState(saved?.settings || INITIAL_SETTINGS);
  const [users, setUsers] = useState(saved?.users || INITIAL_USERS);
  const [customers, setCustomers] = useState(saved?.customers || INITIAL_CUSTOMERS);
  const [products, setProducts] = useState(saved?.products || INITIAL_PRODUCTS);
  const [invoices, setInvoices] = useState(saved?.invoices || INITIAL_INVOICES);
  const [expenses, setExpenses] = useState(saved?.expenses || INITIAL_EXPENSES);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ settings, users, customers, products, invoices, expenses })
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [settings, users, customers, products, invoices, expenses]);

  // Navigation & UI overlays
  const [actionMenuOpen, setActionMenuOpen] = useState(false);
  const [mobileMoreOpen, setMobileMoreOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const [confirmReset, setConfirmReset] = useState(false);

  // Dashboard filters & interactive calendar
  const [periodFilter, setPeriodFilter] = useState('thisMonth'); // today | thisMonth | lastMonth | allTime
  const [weekStartDate, setWeekStartDate] = useState('2026-12-27');
  const [selectedCalDate, setSelectedCalDate] = useState(TODAY_STR);

  // Screen-level filters
  const [invSearch, setInvSearch] = useState('');
  const [invStatusFilter, setInvStatusFilter] = useState('All');
  const [invMonthFilter, setInvMonthFilter] = useState('ALL');

  const [creditFilter, setCreditFilter] = useState('All Pending');
  const [taskStageFilter, setTaskStageFilter] = useState('All');

  const [custSearch, setCustSearch] = useState('');
  const [custTypeFilter, setCustTypeFilter] = useState('All');

  const [prodSearch, setProdSearch] = useState('');
  const [prodTypeFilter, setProdTypeFilter] = useState('All');

  const [expMonthFilter, setExpMonthFilter] = useState('2026-12');
  const [expCatFilter, setExpCatFilter] = useState('All');

  // Detail & Modal states
  const [viewingInvoiceId, setViewingInvoiceId] = useState(null);
  const [showInvoiceEditor, setShowInvoiceEditor] = useState(false);
  const [editingInvoiceId, setEditingInvoiceId] = useState(null);
  const [paymentModalInvId, setPaymentModalInvId] = useState(null);

  const [viewingCustomerId, setViewingCustomerId] = useState(null);
  const [showCustomerModal, setShowCustomerModal] = useState(false);
  const [showQuickCustModal, setShowQuickCustModal] = useState(false);

  const [showProductModal, setShowProductModal] = useState(false);
  const [editingProductId, setEditingProductId] = useState(null);

  const [showExpenseModal, setShowExpenseModal] = useState(false);
  const [editingExpenseId, setEditingExpenseId] = useState(null);

  // Settings Add User state
  const [newUserName, setNewUserName] = useState('');
  const [newUserEmail, setNewUserEmail] = useState('');
  const [newUserRole, setNewUserRole] = useState('employee');
  const [userFormErr, setUserFormErr] = useState('');

  // Pre-selected customer when clicking "+ New Bill" from Customer Profile
  const [preselectedCustomerId, setPreselectedCustomerId] = useState(null);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2800);
  };

  // Global Escape key handler for closing modals/drawers
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key !== 'Escape') return;
      if (showQuickCustModal) return setShowQuickCustModal(false);
      if (paymentModalInvId) return setPaymentModalInvId(null);
      if (showInvoiceEditor) return setShowInvoiceEditor(false);
      if (viewingInvoiceId) return setViewingInvoiceId(null);
      if (showCustomerModal) return setShowCustomerModal(false);
      if (viewingCustomerId) return setViewingCustomerId(null);
      if (showProductModal) return setShowProductModal(false);
      if (showExpenseModal) return setShowExpenseModal(false);
      if (mobileMoreOpen) return setMobileMoreOpen(false);
      if (actionMenuOpen) return setActionMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    showQuickCustModal,
    paymentModalInvId,
    showInvoiceEditor,
    viewingInvoiceId,
    showCustomerModal,
    viewingCustomerId,
    showProductModal,
    showExpenseModal,
    mobileMoreOpen,
    actionMenuOpen
  ]);

  const t = TRANSLATIONS[lang];
  const isAdmin = role === 'admin';
  const canSeeTotals = isAdmin || settings.permissions.canSeeTotals;
  const canEditInv = isAdmin || settings.permissions.canEditInvoices;
  const canApplyDiscounts = isAdmin || settings.permissions.canApplyDiscounts;
  const canDeleteCust = isAdmin || settings.permissions.canDeleteCustomers;

  // ============================================================================
  // DASHBOARD COMPUTATIONS (Period Filter & Weekly Calendar)
  // ============================================================================
  const periodStats = useMemo(() => {
    const matchPeriod = (dateStr) => {
      if (!dateStr) return false;
      if (periodFilter === 'today') return dateStr === TODAY_STR;
      if (periodFilter === 'thisMonth') return dateStr.startsWith('2026-12');
      if (periodFilter === 'lastMonth') return dateStr.startsWith('2026-11');
      return true;
    };

    const filteredInvs = invoices.filter((i) => matchPeriod(i.date));
    const filteredExps = expenses.filter((e) => matchPeriod(e.date));

    const sales = filteredInvs.reduce((s, i) => s + i.total, 0);
    const collected = filteredInvs.reduce((s, i) => s + i.paid, 0);
    const pending = Math.max(0, sales - collected);
    const expTotal = filteredExps.reduce((s, e) => s + e.amount, 0);
    const paidPercent = sales > 0 ? Math.round((collected / sales) * 100) : 0;
    const activeOrders = invoices.filter((i) => i.status !== 'Delivered').length;

    return {
      sales,
      collected,
      pending,
      expTotal,
      paidPercent,
      activeOrders,
      billCount: filteredInvs.length,
      dueCount: filteredInvs.filter((i) => i.total > i.paid).length
    };
  }, [invoices, expenses, periodFilter]);

  const weekDays = useMemo(() => {
    const labels = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
    return Array.from({ length: 7 }, (_, idx) => {
      const dateStr = addDays(weekStartDate, idx);
      const [y, m, d] = dateStr.split('-').map(Number);
      const dt = new Date(y, m - 1, d);
      const hasEvent = invoices.some(
        (inv) => inv.status !== 'Delivered' && (inv.trialDate === dateStr || inv.deliveryDate === dateStr)
      );
      return {
        dateStr,
        dayLabel: labels[dt.getDay()],
        dayNum: String(d).padStart(2, '0'),
        hasEvent
      };
    });
  }, [weekStartDate, invoices]);

  const calendarSchedule = useMemo(() => {
    const exact = invoices.filter(
      (inv) => inv.status !== 'Delivered' && (inv.trialDate === selectedCalDate || inv.deliveryDate === selectedCalDate)
    );
    if (exact.length > 0) return { mode: 'exact', list: exact };
    const upcoming = invoices
      .filter((inv) => inv.status !== 'Delivered')
      .sort((a, b) => (a.deliveryDate || '9999').localeCompare(b.deliveryDate || '9999'))
      .slice(0, 3);
    return { mode: 'upcoming', list: upcoming };
  }, [invoices, selectedCalDate]);

  const priorityOrder = useMemo(() => {
    return (
      invoices.find((i) => i.status === 'Ready for Trial') ||
      invoices.find((i) => i.status !== 'Delivered') ||
      invoices[0] ||
      null
    );
  }, [invoices]);

  // Available invoice months for filter dropdown
  const invoiceMonths = useMemo(() => {
    const set = new Set(invoices.map((i) => getMonthKey(i.date)).filter(Boolean));
    return ['ALL', ...Array.from(set).sort().reverse()];
  }, [invoices]);

  // Available expense months for pills
  const expenseMonths = useMemo(() => {
    const set = new Set(expenses.map((e) => getMonthKey(e.date)).filter(Boolean));
    return ['ALL', ...Array.from(set).sort().reverse()];
  }, [expenses]);

  // Filtered & date-grouped expenses
  const groupedExpenses = useMemo(() => {
    const filtered = expenses.filter((e) => {
      const mOk = expMonthFilter === 'ALL' || getMonthKey(e.date) === expMonthFilter;
      const cOk = expCatFilter === 'All' || e.category === expCatFilter;
      return mOk && cOk;
    });
    const total = filtered.reduce((s, e) => s + e.amount, 0);
    const byCat = {};
    filtered.forEach((e) => {
      byCat[e.category] = (byCat[e.category] || 0) + e.amount;
    });
    const byDateMap = {};
    filtered
      .sort((a, b) => b.date.localeCompare(a.date))
      .forEach((e) => {
        if (!byDateMap[e.date]) byDateMap[e.date] = { date: e.date, total: 0, items: [] };
        byDateMap[e.date].items.push(e);
        byDateMap[e.date].total += e.amount;
      });
    return {
      total,
      count: filtered.length,
      byCat: Object.entries(byCat).sort((a, b) => b[1] - a[1]),
      groups: Object.values(byDateMap)
    };
  }, [expenses, expMonthFilter, expCatFilter]);

  // ============================================================================
  // ACTIONS
  // ============================================================================
  const openCreateInvoice = (custId = null) => {
    setEditingInvoiceId(null);
    setPreselectedCustomerId(custId || customers[0]?.id || '');
    setShowInvoiceEditor(true);
    setActionMenuOpen(false);
  };

  const openEditInvoice = (inv) => {
    if (!canEditInv) return;
    setViewingInvoiceId(null);
    setEditingInvoiceId(inv.id);
    setPreselectedCustomerId(inv.customerId);
    setShowInvoiceEditor(true);
  };

  const handleSaveInvoice = (invData) => {
    if (editingInvoiceId) {
      setInvoices((prev) => prev.map((i) => (i.id === editingInvoiceId ? invData : i)));
      showToast(`Updated invoice ${invData.id}`);
    } else {
      setInvoices((prev) => [invData, ...prev]);
      showToast(`Created invoice ${invData.id}`);
    }
    setShowInvoiceEditor(false);
    setEditingInvoiceId(null);
    setViewingInvoiceId(invData.id);
  };

  const handleDeleteInvoice = (id) => {
    setInvoices((prev) => prev.filter((i) => i.id !== id));
    setShowInvoiceEditor(false);
    setViewingInvoiceId(null);
    setEditingInvoiceId(null);
    showToast(`Deleted invoice ${id}`);
  };

  const handleRecordPayment = (invId, paymentObj) => {
    setInvoices((prev) =>
      prev.map((inv) => {
        if (inv.id !== invId) return inv;
        const newPaid = Math.min(inv.total, inv.paid + paymentObj.amount);
        return {
          ...inv,
          paid: newPaid,
          payments: [paymentObj, ...(inv.payments || [])]
        };
      })
    );
    setPaymentModalInvId(null);
    showToast(`Recorded ${formatINR(paymentObj.amount)} payment`);
  };

  const handleStatusChange = (invId, newStatus) => {
    setInvoices((prev) => prev.map((i) => (i.id === invId ? { ...i, status: newStatus } : i)));
    showToast(`Order moved to ${newStatus}`);
  };

  const handleSaveCustomer = (custRecord, isEdit) => {
    if (isEdit) {
      setCustomers((prev) => prev.map((c) => (c.id === custRecord.id ? custRecord : c)));
      showToast(`Updated ${custRecord.name}`);
    } else {
      setCustomers((prev) => [custRecord, ...prev]);
      showToast(`Added customer ${custRecord.name}`);
    }
    setShowCustomerModal(false);
  };

  const handleDeleteCustomer = (id) => {
    setCustomers((prev) => prev.filter((c) => c.id !== id));
    setShowCustomerModal(false);
    setViewingCustomerId(null);
    showToast('Customer removed');
  };

  const handleSaveProduct = (prod, isEdit) => {
    if (isEdit) {
      setProducts((prev) => prev.map((p) => (p.id === prod.id ? prod : p)));
      showToast(`Updated ${prod.name}`);
    } else {
      setProducts((prev) => [prod, ...prev]);
      showToast(`Added ${prod.name}`);
    }
    setShowProductModal(false);
    setEditingProductId(null);
  };

  const handleDeleteProduct = (id) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
    setShowProductModal(false);
    setEditingProductId(null);
    showToast('Product deleted');
  };

  const handleSaveExpense = (exp, isEdit) => {
    if (isEdit) {
      setExpenses((prev) => prev.map((e) => (e.id === exp.id ? exp : e)));
      showToast('Expense updated');
    } else {
      setExpenses((prev) => [exp, ...prev]);
      showToast('Expense logged');
    }
    setShowExpenseModal(false);
    setEditingExpenseId(null);
  };

  const handleDeleteExpense = (id) => {
    setExpenses((prev) => prev.filter((e) => e.id !== id));
    setShowExpenseModal(false);
    setEditingExpenseId(null);
    showToast('Expense deleted');
  };

  const handleAddUser = (e) => {
    e.preventDefault();
    if (!newUserName.trim() || !newUserEmail.includes('@')) {
      setUserFormErr('Enter a valid full name and email address.');
      return;
    }
    setUsers((prev) => [
      ...prev,
      { id: `U${Date.now()}`, name: newUserName.trim(), email: newUserEmail.trim(), role: newUserRole }
    ]);
    setNewUserName('');
    setNewUserEmail('');
    setNewUserRole('employee');
    setUserFormErr('');
    showToast('User added');
  };

  const handleResetDemo = () => {
    localStorage.removeItem(STORAGE_KEY);
    setSettings(INITIAL_SETTINGS);
    setUsers(INITIAL_USERS);
    setCustomers(INITIAL_CUSTOMERS);
    setProducts(INITIAL_PRODUCTS);
    setInvoices(INITIAL_INVOICES);
    setExpenses(INITIAL_EXPENSES);
    setConfirmReset(false);
    showToast('Demo data restored');
  };

  // ============================================================================
  // LOGIN / ROLE SWITCHER SCREEN
  // ============================================================================
  if (!role) {
    return (
      <div
        className="min-h-screen bg-[#F2F3F5] flex items-center justify-center p-4"
        style={{ fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif' }}
      >
        <div className="w-full max-w-sm bg-white rounded-3xl p-7 shadow-sm border border-[#EAECEF]">
          <div className="flex flex-col items-center text-center mb-6">
            <SattikaLogo size={76} />
            <h1 className="mt-4 text-2xl font-semibold tracking-tight text-[#111111]">{settings.storeName}</h1>
            <p className="text-sm text-[#6B7280] mt-1">{t.tagline}</p>
          </div>

          <div className="flex justify-center mb-6">
            <button
              type="button"
              onClick={() => setLang(lang === 'en' ? 'gu' : 'en')}
              className="min-h-[44px] inline-flex items-center gap-2 px-4 rounded-full bg-[#F5F6F8] text-xs font-medium text-[#111111] border border-[#EAECEF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5]"
            >
              <Globe className="w-4 h-4 text-[#4F46E5]" aria-hidden="true" />
              {lang === 'en' ? 'English · ગુજરાતી' : 'ગુજરાતી · English'}
            </button>
          </div>

          <div className="space-y-2.5">
            <button
              type="button"
              onClick={() => {
                setRole('admin');
                setTab('home');
              }}
              className="w-full min-h-[48px] bg-[#111111] text-white rounded-full text-sm font-medium hover:bg-[#262626] transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5]"
            >
              Continue as {t.admin} ({users.find((u) => u.role === 'admin')?.name || 'Admin'})
            </button>
            <button
              type="button"
              onClick={() => {
                setRole('employee');
                setTab('home');
              }}
              className="w-full min-h-[48px] bg-[#EEF0FF] text-[#4F46E5] rounded-full text-sm font-medium hover:bg-[#E0E7FF] transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5]"
            >
              Continue as {t.employee} ({users.find((u) => u.role === 'employee')?.name || 'Staff'})
            </button>
          </div>
          <p className="mt-5 text-center text-[11px] text-[#6B7280]">
            {users.length} active studio accounts · Offline-ready PWA
          </p>
        </div>
      </div>
    );
  }

  const navItems = [
    { id: 'home', label: t.home, icon: Home },
    { id: 'invoices', label: t.invoices, icon: FileText },
    { id: 'credits', label: t.credits, icon: CreditCard },
    { id: 'tasks', label: t.tasks, icon: CheckSquare },
    { id: 'customers', label: t.customers, icon: Users },
    { id: 'products', label: t.products, icon: ShoppingBag },
    { id: 'expenses', label: t.expenses, icon: Receipt },
    ...(isAdmin ? [{ id: 'settings', label: t.settings, icon: Settings }] : [])
  ];

  const viewingInvoice = invoices.find((i) => i.id === viewingInvoiceId) || null;
  const editingInvoice = invoices.find((i) => i.id === editingInvoiceId) || null;
  const paymentModalInv = invoices.find((i) => i.id === paymentModalInvId) || null;
  const viewingCustomer = customers.find((c) => c.id === viewingCustomerId) || null;
  const editingProduct = products.find((p) => p.id === editingProductId) || null;
  const editingExpense = expenses.find((e) => e.id === editingExpenseId) || null;

  return (
    <div
      className="min-h-screen bg-[#F2F3F5] p-0 md:p-3 lg:p-4"
      style={{ fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif' }}
    >
      {/* Polite Toast Notification */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed top-4 left-1/2 -translate-x-1/2 z-[100] bg-[#111111] text-white px-4 py-2.5 rounded-full text-xs font-medium shadow-lg flex items-center gap-2"
        >
          <Check className="w-4 h-4 text-[#10B981]" aria-hidden="true" />
          {toast}
        </div>
      )}

      {/* Main Rounded SaaS App Shell */}
      <div className="min-h-screen md:min-h-[calc(100vh-2rem)] bg-white md:rounded-[28px] md:border md:border-[#EAECEF] flex flex-col md:flex-row overflow-hidden">
        {/* Narrow 72px Icon Rail Sidebar (iPad & Desktop) */}
        <aside className="hidden md:flex flex-col items-center justify-between w-[72px] py-5 border-r border-[#EAECEF] bg-white shrink-0">
          <div className="flex flex-col items-center gap-6">
            <button
              type="button"
              onClick={() => setTab('home')}
              aria-label={settings.storeName}
              className="rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5]"
            >
              <SattikaLogo size={38} />
            </button>
            <nav className="flex flex-col items-center gap-2" aria-label="Main navigation">
              {navItems.map((item) => {
                const Icon = item.icon;
                const active = tab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setTab(item.id)}
                    aria-label={item.label}
                    aria-current={active ? 'page' : undefined}
                    title={item.label}
                    className={`w-11 h-11 rounded-2xl flex items-center justify-center transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5] ${
                      active ? 'bg-[#111111] text-white shadow-sm' : 'text-[#6B7280] hover:bg-[#F5F6F8] hover:text-[#111111]'
                    }`}
                  >
                    <Icon className="w-[19px] h-[19px]" strokeWidth={1.9} aria-hidden="true" />
                  </button>
                );
              })}
            </nav>
          </div>
          <button
            type="button"
            onClick={() => setRole(null)}
            aria-label={t.logout}
            title={t.logout}
            className="w-11 h-11 rounded-2xl flex items-center justify-center text-[#B91C1C] hover:bg-[#FEF2F2] transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5]"
          >
            <LogOut className="w-[18px] h-[18px]" aria-hidden="true" />
          </button>
        </aside>

        {/* Main Workspace */}
        <div className="flex-1 flex flex-col min-w-0 pb-[calc(6rem+env(safe-area-inset-bottom))] md:pb-6">
          {/* Top Header */}
          <header className="px-4 md:px-7 pt-4 pb-3 flex items-center justify-between gap-3 border-b border-[#EAECEF] bg-white sticky top-0 z-20">
            <div className="flex items-center gap-3 min-w-0">
              <div className="md:hidden">
                <SattikaLogo size={34} />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-1.5 text-xs text-[#6B7280]">
                  <span className="text-[#B91C1C] font-medium truncate">{settings.storeName}</span>
                  <span aria-hidden="true">/</span>
                  <span className="text-[#111111] font-medium capitalize">
                    {navItems.find((n) => n.id === tab)?.label}
                  </span>
                </div>
                <h1 className="text-lg md:text-xl font-semibold text-[#111111] truncate">
                  {tab === 'home' ? (isAdmin ? 'Overview' : 'Staff desk') : navItems.find((n) => n.id === tab)?.label}
                </h1>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setLang(lang === 'en' ? 'gu' : 'en')}
                className="min-h-[44px] px-3.5 rounded-full bg-[#F5F6F8] hover:bg-[#EAECEF] text-xs font-medium text-[#111111] inline-flex items-center gap-1.5 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5]"
              >
                <Globe className="w-3.5 h-3.5 text-[#4F46E5]" aria-hidden="true" />
                {lang === 'en' ? 'EN' : 'ગુ'}
              </button>

              {/* Split Primary Action Button */}
              <div className="relative flex">
                <button
                  type="button"
                  onClick={() => openCreateInvoice()}
                  className="min-h-[44px] pl-4 pr-3 bg-[#111111] text-white text-xs sm:text-sm font-medium rounded-l-full inline-flex items-center gap-1.5 hover:bg-[#262626] transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5]"
                >
                  <Plus className="w-4 h-4 text-[#A5B4FC]" aria-hidden="true" />
                  <span>{t.createInvoice}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActionMenuOpen(!actionMenuOpen)}
                  aria-label="More creation actions"
                  aria-expanded={actionMenuOpen}
                  className="min-h-[44px] min-w-[40px] px-2.5 bg-[#111111] text-white border-l border-white/20 rounded-r-full hover:bg-[#262626] transition flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5]"
                >
                  <ChevronDown className="w-4 h-4" aria-hidden="true" />
                </button>
                {actionMenuOpen && (
                  <div className="absolute right-0 top-12 w-48 bg-white border border-[#EAECEF] rounded-2xl shadow-lg py-1.5 z-40">
                    <button
                      type="button"
                      onClick={() => {
                        setActionMenuOpen(false);
                        setViewingCustomerId(null);
                        setShowCustomerModal(true);
                      }}
                      className="w-full min-h-[44px] text-left px-4 text-sm hover:bg-[#F5F6F8] flex items-center gap-2"
                    >
                      <span className="w-2 h-2 rounded-full bg-[#059669]" aria-hidden="true" /> {t.addCustomer}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setActionMenuOpen(false);
                        setEditingExpenseId(null);
                        setShowExpenseModal(true);
                      }}
                      className="w-full min-h-[44px] text-left px-4 text-sm hover:bg-[#F5F6F8] flex items-center gap-2"
                    >
                      <span className="w-2 h-2 rounded-full bg-[#D97706]" aria-hidden="true" /> {t.addExpense}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setActionMenuOpen(false);
                        setEditingProductId(null);
                        setShowProductModal(true);
                      }}
                      className="w-full min-h-[44px] text-left px-4 text-sm hover:bg-[#F5F6F8] flex items-center gap-2"
                    >
                      <span className="w-2 h-2 rounded-full bg-[#4F46E5]" aria-hidden="true" /> {t.addProduct}
                    </button>
                  </div>
                )}
              </div>
            </div>
          </header>

          {/* Main Tab Content */}
          <main className="p-4 md:p-7 space-y-5 overflow-y-auto">
            {/* ==================== 1. DASHBOARD ==================== */}
            {tab === 'home' && (
              <div className="space-y-5">
                {/* Working Period Filter Pills */}
                <div className="flex items-center gap-2 overflow-x-auto pb-1">
                  {[
                    { id: 'today', label: t.today },
                    { id: 'thisMonth', label: t.thisMonth },
                    { id: 'lastMonth', label: t.lastMonth },
                    { id: 'allTime', label: t.allTime }
                  ].map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setPeriodFilter(p.id)}
                      className={`min-h-[40px] px-4 rounded-full text-xs font-medium whitespace-nowrap transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5] ${
                        periodFilter === p.id
                          ? 'bg-[#111111] text-white'
                          : 'bg-[#F5F6F8] text-[#6B7280] hover:text-[#111111]'
                      }`}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                  <div className="lg:col-span-2 space-y-5">
                    {canSeeTotals && (
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                        <div className="bg-white border border-[#EAECEF] rounded-2xl p-4">
                          <div className="flex items-center justify-between text-xs text-[#6B7280] mb-2.5">
                            <span>{t.totalSales}</span>
                            <span className="font-medium text-[#111111] tabular-nums">{periodStats.billCount} bills</span>
                          </div>
                          <div className="text-xl font-semibold text-[#111111] tabular-nums mb-3">
                            {formatINR(periodStats.sales)}
                          </div>
                          <div className="h-1.5 w-full bg-[#F2F3F5] rounded-full overflow-hidden">
                            <div className="h-full bg-[#F59E0B] rounded-full" style={{ width: periodStats.sales > 0 ? '78%' : '0%' }} />
                          </div>
                        </div>

                        <div className="bg-white border border-[#EAECEF] rounded-2xl p-4">
                          <div className="flex items-center justify-between text-xs text-[#6B7280] mb-2.5">
                            <span>{t.pending}</span>
                            <span className="font-medium text-[#4F46E5] tabular-nums">{periodStats.dueCount} due</span>
                          </div>
                          <div className="text-xl font-semibold text-[#111111] tabular-nums mb-3">
                            {formatINR(periodStats.pending)}
                          </div>
                          <div className="h-1.5 w-full bg-[#F2F3F5] rounded-full overflow-hidden">
                            <div
                              className="h-full bg-[#7C83FD] rounded-full"
                              style={{ width: periodStats.sales > 0 ? `${100 - periodStats.paidPercent}%` : '0%' }}
                            />
                          </div>
                        </div>

                        <div className="bg-white border border-[#EAECEF] rounded-2xl p-4">
                          <div className="flex items-center justify-between text-xs text-[#6B7280] mb-2.5">
                            <span>{t.collected}</span>
                            <span className="font-medium text-[#059669] tabular-nums">{periodStats.paidPercent}%</span>
                          </div>
                          <div className="text-xl font-semibold text-[#111111] tabular-nums mb-3">
                            {formatINR(periodStats.collected)}
                          </div>
                          <div className="h-1.5 w-full bg-[#F2F3F5] rounded-full overflow-hidden">
                            <div className="h-full bg-[#10B981] rounded-full" style={{ width: `${periodStats.paidPercent}%` }} />
                          </div>
                        </div>
                      </div>
                    )}

                    {/* 4 Compact Count Shortcut Tiles */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {[
                        { label: t.invoices, value: invoices.length, go: 'invoices', bg: 'bg-[#EEF0FF] text-[#4F46E5]' },
                        { label: t.activeOrders, value: periodStats.activeOrders, go: 'tasks', bg: 'bg-[#FFF7ED] text-[#D97706]' },
                        { label: t.customers, value: customers.length, go: 'customers', bg: 'bg-[#ECFDF5] text-[#059669]' },
                        { label: t.expenses, value: formatINR(periodStats.expTotal), go: 'expenses', bg: 'bg-[#FEF2F2] text-[#B91C1C]', compact: true }
                      ].map((card) => (
                        <button
                          key={card.label}
                          type="button"
                          onClick={() => setTab(card.go)}
                          className="min-h-[64px] bg-[#F8F9FA] hover:bg-[#F1F3F5] border border-[#EAECEF] rounded-2xl p-3 flex items-center justify-between text-left transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5]"
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <div
                              className={`h-9 px-2 min-w-[36px] rounded-xl flex items-center justify-center font-semibold tabular-nums shrink-0 ${
                                card.compact ? 'text-[11px]' : 'text-sm'
                              } ${card.bg}`}
                            >
                              {card.value}
                            </div>
                            <span className="text-xs font-medium text-[#374151] truncate">{card.label}</span>
                          </div>
                          <ChevronRight className="w-4 h-4 text-[#9CA3AF] shrink-0" aria-hidden="true" />
                        </button>
                      ))}
                    </div>

                    {/* Recent Invoices (Clicking opens Read-Only Receipt View) */}
                    <div className="bg-white border border-[#EAECEF] rounded-2xl p-4 md:p-5">
                      <div className="flex items-center justify-between mb-4">
                        <h2 className="text-sm font-semibold text-[#111111]">Recent invoices</h2>
                        <button
                          type="button"
                          onClick={() => setTab('invoices')}
                          className="text-xs font-medium text-[#4F46E5] hover:underline"
                        >
                          View all
                        </button>
                      </div>

                      {/* Mobile Cards */}
                      <div className="space-y-2.5 md:hidden">
                        {invoices.slice(0, 5).map((inv) => {
                          const due = Math.max(0, inv.total - inv.paid);
                          return (
                            <button
                              key={inv.id}
                              type="button"
                              onClick={() => setViewingInvoiceId(inv.id)}
                              className="w-full text-left bg-[#F5F6F8] hover:bg-[#ECEEF2] rounded-2xl p-3.5 flex items-center justify-between transition"
                            >
                              <div>
                                <div className="text-sm font-medium text-[#111111]">{inv.customerName}</div>
                                <div className="text-xs text-[#6B7280] tabular-nums mt-0.5">
                                  {inv.id} · {formatDisplayDate(inv.date)}
                                </div>
                              </div>
                              <div className="text-right">
                                <div className="text-sm font-semibold text-[#111111] tabular-nums">{formatINR(inv.total)}</div>
                                <div className={`text-[11px] font-medium tabular-nums ${due === 0 ? 'text-[#059669]' : 'text-[#D97706]'}`}>
                                  {due === 0 ? t.paid : `${formatINR(due)} due`}
                                </div>
                              </div>
                            </button>
                          );
                        })}
                      </div>

                      {/* iPad / Desktop Table */}
                      <div className="hidden md:block overflow-x-auto">
                        <table className="w-full text-sm">
                          <thead>
                            <tr className="text-left text-xs text-[#6B7280] border-b border-[#EAECEF]">
                              <th className="pb-2.5 font-medium">Customer</th>
                              <th className="pb-2.5 font-medium">Bill</th>
                              <th className="pb-2.5 font-medium">Date</th>
                              <th className="pb-2.5 font-medium">Stage</th>
                              <th className="pb-2.5 font-medium text-right">Total</th>
                              <th className="pb-2.5 font-medium text-right">Status</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-[#EAECEF]">
                            {invoices.slice(0, 5).map((inv) => {
                              const due = Math.max(0, inv.total - inv.paid);
                              return (
                                <tr
                                  key={inv.id}
                                  onClick={() => setViewingInvoiceId(inv.id)}
                                  className="hover:bg-[#F8F9FA] cursor-pointer transition"
                                >
                                  <td className="py-3 font-medium text-[#111111]">{inv.customerName}</td>
                                  <td className="py-3 text-[#6B7280] tabular-nums">{inv.id}</td>
                                  <td className="py-3 text-[#6B7280] tabular-nums">{formatDisplayDate(inv.date)}</td>
                                  <td className="py-3">
                                    <span className="px-2.5 py-1 rounded-full bg-[#EEF0FF] text-xs font-medium text-[#4F46E5]">
                                      {inv.status}
                                    </span>
                                  </td>
                                  <td className="py-3 text-right font-medium text-[#111111] tabular-nums">{formatINR(inv.total)}</td>
                                  <td className="py-3 text-right">
                                    <span
                                      className={`px-2.5 py-1 rounded-full text-xs font-medium tabular-nums ${
                                        due === 0 ? 'bg-[#ECFDF5] text-[#059669]' : 'bg-[#FFF7ED] text-[#D97706]'
                                      }`}
                                    >
                                      {due === 0 ? t.paid : `${formatINR(due)} due`}
                                    </span>
                                  </td>
                                </tr>
                              );
                            })}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>

                  {/* Right Column: Interactive Weekly Calendar + Priority Order + Collection Ring */}
                  <div className="space-y-4">
                    <div className="bg-white border border-[#EAECEF] rounded-2xl p-4 space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-[#111111]">
                          {formatMonthLabel(getMonthKey(weekStartDate))}
                        </span>
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => setWeekStartDate(addDays(weekStartDate, -7))}
                            aria-label="Previous week"
                            className="w-8 h-8 rounded-full hover:bg-[#F5F6F8] flex items-center justify-center text-[#6B7280]"
                          >
                            <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setWeekStartDate(TODAY_STR);
                              setSelectedCalDate(TODAY_STR);
                            }}
                            className="px-2 py-1 rounded-full bg-[#F5F6F8] text-[11px] font-medium text-[#111111]"
                          >
                            Today
                          </button>
                          <button
                            type="button"
                            onClick={() => setWeekStartDate(addDays(weekStartDate, 7))}
                            aria-label="Next week"
                            className="w-8 h-8 rounded-full hover:bg-[#F5F6F8] flex items-center justify-center text-[#6B7280]"
                          >
                            <ChevronRight className="w-4 h-4" aria-hidden="true" />
                          </button>
                        </div>
                      </div>

                      <div className="grid grid-cols-7 gap-1 text-center">
                        {weekDays.map((d) => {
                          const selected = d.dateStr === selectedCalDate;
                          return (
                            <button
                              key={d.dateStr}
                              type="button"
                              onClick={() => setSelectedCalDate(d.dateStr)}
                              className="flex flex-col items-center gap-1 py-1 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5]"
                            >
                              <span className="text-[11px] text-[#9CA3AF]">{d.dayLabel}</span>
                              <span
                                className={`w-8 h-8 rounded-xl flex items-center justify-center text-xs font-medium tabular-nums transition ${
                                  selected ? 'bg-[#111111] text-white' : 'text-[#374151] hover:bg-[#F5F6F8]'
                                }`}
                              >
                                {d.dayNum}
                              </span>
                              <span
                                className={`w-1.5 h-1.5 rounded-full ${d.hasEvent ? 'bg-[#4F46E5]' : 'bg-transparent'}`}
                                aria-hidden="true"
                              />
                            </button>
                          );
                        })}
                      </div>

                      {/* Scheduled Trials & Deliveries for selected date */}
                      <div className="pt-2 border-t border-[#EAECEF] space-y-2">
                        <div className="text-[11px] font-medium text-[#6B7280]">
                          {calendarSchedule.mode === 'exact'
                            ? `Scheduled for ${formatDisplayDate(selectedCalDate)}`
                            : 'Upcoming trials & deliveries'}
                        </div>
                        {calendarSchedule.list.map((inv) => (
                          <button
                            key={inv.id}
                            type="button"
                            onClick={() => setViewingInvoiceId(inv.id)}
                            className="w-full text-left p-2.5 rounded-xl bg-[#F5F6F8] hover:bg-[#ECEEF2] transition flex items-center justify-between gap-2"
                          >
                            <div className="min-w-0">
                              <div className="text-xs font-semibold text-[#111111] truncate">{inv.customerName}</div>
                              <div className="text-[11px] text-[#6B7280] tabular-nums">
                                {inv.trialDate === selectedCalDate
                                  ? `Trial today · ${inv.id}`
                                  : `Del: ${formatDisplayDate(inv.deliveryDate)} · ${inv.id}`}
                              </div>
                            </div>
                            <span className="px-2 py-0.5 rounded-full bg-white text-[10px] font-medium text-[#4F46E5] shrink-0">
                              {inv.status}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>

                    {priorityOrder && (
                      <div className="bg-[#7C83FD] text-white rounded-2xl p-4">
                        <div className="text-xs text-white/80">Next priority order</div>
                        <div className="text-base font-semibold mt-1">{priorityOrder.customerName}</div>
                        <div className="text-xs text-white/85 mt-1">
                          {priorityOrder.items[0]?.name} · {priorityOrder.status}
                        </div>
                        <div className="mt-3 flex gap-2">
                          <button
                            type="button"
                            onClick={() => setViewingInvoiceId(priorityOrder.id)}
                            className="min-h-[36px] px-3.5 rounded-full bg-white text-[#111111] text-xs font-medium hover:bg-[#F5F6F8] transition"
                          >
                            {t.viewBill}
                          </button>
                          <button
                            type="button"
                            onClick={() => setTab('tasks')}
                            className="min-h-[36px] px-3.5 rounded-full bg-white/20 text-white text-xs font-medium hover:bg-white/30 transition"
                          >
                            Tasks
                          </button>
                        </div>
                      </div>
                    )}

                    {canSeeTotals && (
                      <div className="bg-white border border-[#EAECEF] rounded-2xl p-4 flex items-center justify-between">
                        <div>
                          <div className="text-xs text-[#6B7280]">Collection ratio</div>
                          <div className="text-lg font-semibold text-[#111111] tabular-nums mt-0.5">
                            {formatINR(periodStats.collected)}
                          </div>
                        </div>
                        <ProgressRing percent={periodStats.paidPercent} />
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* ==================== 2. INVOICES TAB ==================== */}
            {tab === 'invoices' && (
              <div className="space-y-4">
                <div className="flex flex-col sm:flex-row gap-3">
                  <div className="relative flex-1">
                    <Search className="w-4 h-4 text-[#9CA3AF] absolute left-4 top-1/2 -translate-y-1/2" aria-hidden="true" />
                    <input
                      value={invSearch}
                      onChange={(e) => setInvSearch(e.target.value)}
                      placeholder={t.search}
                      className="w-full min-h-[44px] pl-11 pr-4 rounded-full bg-[#F5F6F8] text-sm focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/30"
                    />
                  </div>
                  <select
                    value={invMonthFilter}
                    onChange={(e) => setInvMonthFilter(e.target.value)}
                    aria-label="Filter invoices by month"
                    className="min-h-[44px] px-4 rounded-full bg-[#F5F6F8] text-xs font-medium text-[#111111]"
                  >
                    {invoiceMonths.map((mk) => (
                      <option key={mk} value={mk}>
                        {formatMonthLabel(mk)}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex items-center gap-2 overflow-x-auto pb-1">
                  {['All', 'Paid', 'Partial', 'Unpaid'].map((st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => setInvStatusFilter(st)}
                      className={`min-h-[38px] px-4 rounded-full text-xs font-medium whitespace-nowrap transition ${
                        invStatusFilter === st ? 'bg-[#111111] text-white' : 'bg-[#F5F6F8] text-[#6B7280]'
                      }`}
                    >
                      {st}
                    </button>
                  ))}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                  {invoices
                    .filter((inv) => {
                      const q = invSearch.toLowerCase();
                      const matchQ =
                        !q ||
                        inv.customerName.toLowerCase().includes(q) ||
                        inv.id.toLowerCase().includes(q) ||
                        inv.customerPhone.includes(q);
                      const matchSt = invStatusFilter === 'All' || getPaymentStatus(inv) === invStatusFilter;
                      const matchM = invMonthFilter === 'ALL' || getMonthKey(inv.date) === invMonthFilter;
                      return matchQ && matchSt && matchM;
                    })
                    .map((inv) => {
                      const due = Math.max(0, inv.total - inv.paid);
                      const pct = inv.total > 0 ? Math.round((inv.paid / inv.total) * 100) : 0;
                      return (
                        <div
                          key={inv.id}
                          onClick={() => setViewingInvoiceId(inv.id)}
                          className="bg-white border border-[#EAECEF] hover:border-[#4F46E5]/50 rounded-3xl p-5 space-y-4 cursor-pointer transition"
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <div className="font-semibold text-[#111111]">{inv.customerName}</div>
                              <div className="text-xs text-[#6B7280] tabular-nums mt-0.5">
                                {inv.id} · {formatDisplayDate(inv.date)}
                              </div>
                            </div>
                            <ProgressRing percent={pct} />
                          </div>
                          <div className="grid grid-cols-2 gap-2.5">
                            <div className="bg-[#F5F6F8] rounded-xl p-3">
                              <div className="text-[11px] text-[#6B7280]">Total</div>
                              <div className="text-sm font-semibold text-[#111111] tabular-nums">{formatINR(inv.total)}</div>
                            </div>
                            <div className="bg-[#F5F6F8] rounded-xl p-3">
                              <div className="text-[11px] text-[#6B7280]">Balance due</div>
                              <div className={`text-sm font-semibold tabular-nums ${due === 0 ? 'text-[#059669]' : 'text-[#D97706]'}`}>
                                {formatINR(due)}
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center justify-between pt-1 gap-2">
                            <span className="px-2.5 py-1 rounded-full bg-[#EEF0FF] text-[#4F46E5] text-xs font-medium">
                              {inv.status}
                            </span>
                            <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
                              <button
                                type="button"
                                onClick={() => setViewingInvoiceId(inv.id)}
                                className="min-h-[38px] px-3.5 rounded-full bg-[#F5F6F8] text-[#111111] text-xs font-medium hover:bg-[#EAECEF]"
                              >
                                {t.viewBill}
                              </button>
                              <a
                                href={getWaLink(
                                  inv.customerPhone,
                                  `Namaste ${inv.customerName}, your ${settings.storeName} invoice ${inv.id} total is ${formatINR(inv.total)}. Balance due: ${formatINR(due)}. Pay via UPI: ${settings.upiId}`
                                )}
                                target="_blank"
                                rel="noreferrer"
                                className="min-h-[38px] px-3.5 rounded-full bg-[#ECFDF5] text-[#059669] text-xs font-medium inline-flex items-center gap-1.5 hover:bg-[#D1FAE5]"
                              >
                                <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                                {t.whatsappBill}
                              </a>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                </div>
              </div>
            )}

            {/* ==================== 3. CREDITS & PARTIAL PAYMENTS ==================== */}
            {tab === 'credits' && (
              <div className="space-y-4">
                {canSeeTotals && (
                  <div className="bg-white border border-[#EAECEF] rounded-2xl p-4 flex items-center justify-between">
                    <div>
                      <div className="text-xs text-[#6B7280]">Total receivable credit</div>
                      <div className="text-2xl font-semibold text-[#D97706] tabular-nums mt-0.5">
                        {formatINR(invoices.reduce((s, i) => s + Math.max(0, i.total - i.paid), 0))}
                      </div>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-[#FFF7ED] text-[#D97706] text-xs font-medium tabular-nums">
                      {invoices.filter((i) => i.total > i.paid).length} open bills
                    </span>
                  </div>
                )}

                <div className="flex items-center gap-2 overflow-x-auto pb-1">
                  {['All Pending', 'Overdue', 'Partial', 'Unpaid'].map((f) => (
                    <button
                      key={f}
                      type="button"
                      onClick={() => setCreditFilter(f)}
                      className={`min-h-[38px] px-4 rounded-full text-xs font-medium whitespace-nowrap ${
                        creditFilter === f ? 'bg-[#111111] text-white' : 'bg-[#F5F6F8] text-[#6B7280]'
                      }`}
                    >
                      {f}
                    </button>
                  ))}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                  {invoices
                    .filter((inv) => {
                      const due = Math.max(0, inv.total - inv.paid);
                      if (due <= 0) return false;
                      if (creditFilter === 'Overdue') return isInvoiceOverdue(inv);
                      if (creditFilter === 'Partial') return inv.paid > 0;
                      if (creditFilter === 'Unpaid') return inv.paid === 0;
                      return true;
                    })
                    .map((inv) => {
                      const due = Math.max(0, inv.total - inv.paid);
                      const overdue = isInvoiceOverdue(inv);
                      return (
                        <div key={inv.id} className="bg-white border border-[#EAECEF] rounded-3xl p-5 space-y-4">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <div className="font-semibold text-[#111111]">{inv.customerName}</div>
                              <div className="text-xs text-[#6B7280] tabular-nums mt-0.5">
                                {inv.id} · Delivery {formatDisplayDate(inv.deliveryDate)}
                              </div>
                            </div>
                            <span
                              className={`px-3 py-1 rounded-full text-xs font-semibold tabular-nums ${
                                overdue ? 'bg-[#FEF2F2] text-[#B91C1C]' : 'bg-[#FFF7ED] text-[#D97706]'
                              }`}
                            >
                              {overdue ? 'Overdue · ' : ''}
                              {formatINR(due)}
                            </span>
                          </div>

                          <div className="text-xs text-[#6B7280] tabular-nums">
                            Total {formatINR(inv.total)} · Paid {formatINR(inv.paid)}
                          </div>

                          <div className="flex flex-wrap gap-2">
                            <button
                              type="button"
                              onClick={() => setPaymentModalInvId(inv.id)}
                              className="flex-1 min-h-[44px] px-3 rounded-full bg-[#059669] text-white text-xs font-medium hover:bg-[#047857] transition"
                            >
                              {t.recordPayment}
                            </button>
                            <button
                              type="button"
                              onClick={() => setViewingInvoiceId(inv.id)}
                              className="min-h-[44px] px-3.5 rounded-full bg-[#F5F6F8] text-[#111111] text-xs font-medium"
                            >
                              {t.viewBill}
                            </button>
                            <a
                              href={getWaLink(
                                inv.customerPhone,
                                `Namaste ${inv.customerName}, gentle reminder from ${settings.storeName} for pending balance ${formatINR(due)} on ${inv.id}. UPI: ${settings.upiId}`
                              )}
                              target="_blank"
                              rel="noreferrer"
                              className="min-h-[44px] px-3.5 rounded-full bg-[#ECFDF5] text-[#059669] text-xs font-medium inline-flex items-center gap-1.5"
                            >
                              <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                              {t.reminder}
                            </a>
                          </div>
                        </div>
                      );
                    })}
                </div>
              </div>
            )}

            {/* ==================== 4. TASKS (ORDER & HANDWORK TRACKER) ==================== */}
            {tab === 'tasks' && (
              <div className="space-y-4">
                <div className="flex items-center gap-2 overflow-x-auto pb-1">
                  {['All', ...TASK_STAGES].map((st) => {
                    const cnt = st === 'All' ? invoices.length : invoices.filter((i) => i.status === st).length;
                    return (
                      <button
                        key={st}
                        type="button"
                        onClick={() => setTaskStageFilter(st)}
                        className={`min-h-[40px] px-3.5 rounded-full text-xs font-medium whitespace-nowrap inline-flex items-center gap-1.5 ${
                          taskStageFilter === st ? 'bg-[#111111] text-white' : 'bg-[#F5F6F8] text-[#6B7280]'
                        }`}
                      >
                        <span>{st}</span>
                        <span className="tabular-nums opacity-75">({cnt})</span>
                      </button>
                    );
                  })}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
                  {invoices
                    .filter((i) => taskStageFilter === 'All' || i.status === taskStageFilter)
                    .map((inv) => {
                      const isOverdue = inv.status !== 'Delivered' && inv.deliveryDate && inv.deliveryDate < TODAY_STR;
                      const isSoon =
                        inv.status !== 'Delivered' &&
                        inv.deliveryDate &&
                        inv.deliveryDate >= TODAY_STR &&
                        inv.deliveryDate <= addDays(TODAY_STR, 3);
                      return (
                        <div key={inv.id} className="bg-white border border-[#EAECEF] rounded-3xl p-5 space-y-3">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <div className="font-semibold text-[#111111]">{inv.customerName}</div>
                              <div className="text-xs text-[#6B7280] tabular-nums">{inv.id}</div>
                            </div>
                            {isOverdue ? (
                              <span className="px-2.5 py-1 rounded-full bg-[#FEF2F2] text-[#B91C1C] text-[11px] font-medium">
                                Overdue
                              </span>
                            ) : isSoon ? (
                              <span className="px-2.5 py-1 rounded-full bg-[#FFF7ED] text-[#D97706] text-[11px] font-medium">
                                Due soon
                              </span>
                            ) : (
                              <span className="px-2.5 py-1 rounded-full bg-[#EEF0FF] text-[#4F46E5] text-[11px] font-medium">
                                {inv.status}
                              </span>
                            )}
                          </div>

                          <div className="text-xs text-[#374151] bg-[#F5F6F8] rounded-xl p-2.5">
                            {inv.items.map((it) => it.name).join(', ')}
                          </div>

                          <div className="grid grid-cols-2 gap-2 text-[11px] text-[#6B7280] tabular-nums">
                            <div>Trial: {formatDisplayDate(inv.trialDate)}</div>
                            <div>Delivery: {formatDisplayDate(inv.deliveryDate)}</div>
                          </div>

                          <select
                            value={inv.status}
                            onChange={(e) => handleStatusChange(inv.id, e.target.value)}
                            aria-label={`Order stage for ${inv.customerName}`}
                            className="w-full min-h-[44px] px-3 rounded-xl bg-[#F5F6F8] text-sm text-[#111111] border-0"
                          >
                            {TASK_STAGES.map((s) => (
                              <option key={s} value={s}>
                                {s}
                              </option>
                            ))}
                          </select>

                          <div className="flex gap-2 pt-1">
                            <button
                              type="button"
                              onClick={() => setViewingInvoiceId(inv.id)}
                              className="flex-1 min-h-[40px] rounded-full bg-[#F5F6F8] text-[#111111] text-xs font-medium"
                            >
                              {t.viewBill}
                            </button>
                            {inv.status === 'Ready for Trial' && (
                              <a
                                href={getWaLink(
                                  inv.customerPhone,
                                  `Namaste ${inv.customerName}, your outfit for order ${inv.id} is ready for trial at ${settings.storeName}. Please visit at your convenience.`
                                )}
                                target="_blank"
                                rel="noreferrer"
                                className="flex-1 min-h-[40px] rounded-full bg-[#ECFDF5] text-[#059669] text-xs font-medium inline-flex items-center justify-center gap-1"
                              >
                                <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                                Notify Ready
                              </a>
                            )}
                          </div>
                        </div>
                      );
                    })}
                </div>
              </div>
            )}

            {/* ==================== 5. CUSTOMERS TAB ==================== */}
            {tab === 'customers' && (
              <div className="space-y-4">
                <div className="flex flex-col sm:flex-row gap-3 justify-between">
                  <div className="relative flex-1">
                    <Search className="w-4 h-4 text-[#9CA3AF] absolute left-4 top-1/2 -translate-y-1/2" aria-hidden="true" />
                    <input
                      value={custSearch}
                      onChange={(e) => setCustSearch(e.target.value)}
                      placeholder="Search customer name, phone, or city..."
                      className="w-full min-h-[44px] pl-11 pr-4 rounded-full bg-[#F5F6F8] text-sm"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setViewingCustomerId(null);
                      setShowCustomerModal(true);
                    }}
                    className="min-h-[44px] px-4 rounded-full bg-[#111111] text-white text-xs font-medium inline-flex items-center justify-center gap-1.5"
                  >
                    <Plus className="w-4 h-4 text-[#A5B4FC]" aria-hidden="true" />
                    {t.addCustomer}
                  </button>
                </div>

                <div className="flex items-center gap-2 overflow-x-auto pb-1">
                  {['All', 'Bridal', 'Regular', 'VIP'].map((tp) => (
                    <button
                      key={tp}
                      type="button"
                      onClick={() => setCustTypeFilter(tp)}
                      className={`min-h-[38px] px-4 rounded-full text-xs font-medium ${
                        custTypeFilter === tp ? 'bg-[#111111] text-white' : 'bg-[#F5F6F8] text-[#6B7280]'
                      }`}
                    >
                      {tp}
                    </button>
                  ))}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                  {customers
                    .filter((c) => {
                      const q = custSearch.toLowerCase();
                      const matchQ =
                        !q ||
                        c.name.toLowerCase().includes(q) ||
                        c.phone.includes(q) ||
                        (c.city || '').toLowerCase().includes(q);
                      const matchT = custTypeFilter === 'All' || c.type === custTypeFilter;
                      return matchQ && matchT;
                    })
                    .map((c) => {
                      const latest = c.measurementHistory?.[0] || {};
                      const custBills = invoices.filter((i) => i.customerId === c.id);
                      const custDue = custBills.reduce((s, i) => s + Math.max(0, i.total - i.paid), 0);
                      return (
                        <div
                          key={c.id}
                          onClick={() => setViewingCustomerId(c.id)}
                          className="bg-white border border-[#EAECEF] hover:border-[#4F46E5]/50 rounded-3xl p-5 space-y-3 cursor-pointer transition"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <div className="font-semibold text-[#111111]">{c.name}</div>
                              <div className="text-xs text-[#6B7280] tabular-nums mt-0.5">
                                {c.phone} · {c.city}
                              </div>
                            </div>
                            <span className="px-2.5 py-1 rounded-full bg-[#EEF0FF] text-[#4F46E5] text-xs font-medium">
                              {c.type}
                            </span>
                          </div>
                          <div className="grid grid-cols-3 gap-2">
                            <div className="bg-[#F5F6F8] rounded-xl p-2.5">
                              <div className="text-[10px] text-[#6B7280]">Bust</div>
                              <div className="text-sm font-semibold tabular-nums">
                                {latest.bust || '—'} {latest.unit || 'in'}
                              </div>
                            </div>
                            <div className="bg-[#F5F6F8] rounded-xl p-2.5">
                              <div className="text-[10px] text-[#6B7280]">Waist</div>
                              <div className="text-sm font-semibold tabular-nums">
                                {latest.waist || '—'} {latest.unit || 'in'}
                              </div>
                            </div>
                            <div className="bg-[#F5F6F8] rounded-xl p-2.5">
                              <div className="text-[10px] text-[#6B7280]">Lehenga</div>
                              <div className="text-sm font-semibold tabular-nums">
                                {latest.lehengaLength || '—'} {latest.unit || 'in'}
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center justify-between text-xs pt-1 text-[#6B7280]">
                            <span className="tabular-nums">{custBills.length} orders</span>
                            {canSeeTotals && (
                              <span className={`font-medium tabular-nums ${custDue > 0 ? 'text-[#D97706]' : 'text-[#059669]'}`}>
                                {custDue > 0 ? `${formatINR(custDue)} due` : 'All settled'}
                              </span>
                            )}
                          </div>
                        </div>
                      );
                    })}
                </div>
              </div>
            )}

            {/* ==================== 6. PRODUCTS & SERVICES ==================== */}
            {tab === 'products' && (
              <div className="space-y-4">
                <div className="flex flex-col sm:flex-row gap-3 justify-between">
                  <div className="relative flex-1">
                    <Search className="w-4 h-4 text-[#9CA3AF] absolute left-4 top-1/2 -translate-y-1/2" aria-hidden="true" />
                    <input
                      value={prodSearch}
                      onChange={(e) => setProdSearch(e.target.value)}
                      placeholder="Search lehenga, blouse, or handwork..."
                      className="w-full min-h-[44px] pl-11 pr-4 rounded-full bg-[#F5F6F8] text-sm"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setEditingProductId(null);
                      setShowProductModal(true);
                    }}
                    className="min-h-[44px] px-4 rounded-full bg-[#111111] text-white text-xs font-medium inline-flex items-center justify-center gap-1.5"
                  >
                    <Plus className="w-4 h-4 text-[#A5B4FC]" aria-hidden="true" />
                    {t.addProduct}
                  </button>
                </div>

                <div className="flex items-center gap-2 overflow-x-auto pb-1">
                  {[
                    { id: 'All', label: 'All' },
                    { id: 'fixed', label: 'Fixed Price' },
                    { id: 'variable', label: 'Variable / Handwork' }
                  ].map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setProdTypeFilter(f.id)}
                      className={`min-h-[38px] px-4 rounded-full text-xs font-medium whitespace-nowrap ${
                        prodTypeFilter === f.id ? 'bg-[#111111] text-white' : 'bg-[#F5F6F8] text-[#6B7280]'
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                  {products
                    .filter((p) => {
                      const q = prodSearch.toLowerCase();
                      const mQ = !q || p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q);
                      const mT = prodTypeFilter === 'All' || p.type === prodTypeFilter;
                      return mQ && mT;
                    })
                    .map((p) => (
                      <div
                        key={p.id}
                        onClick={() => {
                          setEditingProductId(p.id);
                          setShowProductModal(true);
                        }}
                        className="bg-white border border-[#EAECEF] hover:border-[#4F46E5]/50 rounded-2xl p-4 flex items-center justify-between gap-3 cursor-pointer transition"
                      >
                        <div>
                          <div className="text-xs text-[#6B7280]">{p.category}</div>
                          <div className="text-sm font-semibold text-[#111111] mt-0.5">{p.name}</div>
                          <div className="flex items-center gap-2 mt-1.5">
                            <span
                              className={`px-2 py-0.5 rounded-full text-[11px] font-medium capitalize ${
                                p.type === 'fixed' ? 'bg-[#ECFDF5] text-[#059669]' : 'bg-[#EEF0FF] text-[#4F46E5]'
                              }`}
                            >
                              {p.type}
                            </span>
                            {p.type === 'fixed' && (
                              <span className="text-[11px] text-[#6B7280] tabular-nums">Stock: {p.stock ?? 0}</span>
                            )}
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-sm font-semibold text-[#111111] tabular-nums">{formatINR(p.price)}</div>
                          <div className="text-[11px] text-[#4F46E5] mt-1">Edit</div>
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            )}

            {/* ==================== 7. EXPENSES (DATE & MONTH SEPARATION) ==================== */}
            {tab === 'expenses' && (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2 overflow-x-auto pb-1">
                    {expenseMonths.map((mk) => (
                      <button
                        key={mk}
                        type="button"
                        onClick={() => setExpMonthFilter(mk)}
                        className={`min-h-[40px] px-4 rounded-full text-xs font-medium whitespace-nowrap ${
                          expMonthFilter === mk ? 'bg-[#111111] text-white' : 'bg-[#F5F6F8] text-[#6B7280]'
                        }`}
                      >
                        {formatMonthLabel(mk)}
                      </button>
                    ))}
                  </div>
                  <div className="flex items-center gap-2">
                    <select
                      value={expCatFilter}
                      onChange={(e) => setExpCatFilter(e.target.value)}
                      aria-label="Filter expenses by category"
                      className="min-h-[44px] px-3.5 rounded-full bg-[#F5F6F8] text-xs font-medium text-[#111111]"
                    >
                      <option value="All">All categories</option>
                      {EXPENSE_CATEGORIES.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                    <button
                      type="button"
                      onClick={() => {
                        setEditingExpenseId(null);
                        setShowExpenseModal(true);
                      }}
                      className="min-h-[44px] px-4 rounded-full bg-[#111111] text-white text-xs font-medium inline-flex items-center gap-1.5 shrink-0"
                    >
                      <Plus className="w-4 h-4 text-[#FCD34D]" aria-hidden="true" />
                      {t.addExpense}
                    </button>
                  </div>
                </div>

                {/* Monthly Summary Card with Category Mini-Bars */}
                <div className="bg-white border border-[#EAECEF] rounded-3xl p-5 space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-xs text-[#6B7280]">{formatMonthLabel(expMonthFilter)} total expenses</div>
                      <div className="text-2xl font-semibold text-[#111111] tabular-nums mt-0.5">
                        {formatINR(groupedExpenses.total)}
                      </div>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-[#FEF2F2] text-[#B91C1C] text-xs font-medium tabular-nums">
                      {groupedExpenses.count} entries
                    </span>
                  </div>

                  {groupedExpenses.byCat.length > 0 && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 pt-2 border-t border-[#EAECEF]">
                      {groupedExpenses.byCat.map(([cat, amt]) => {
                        const pct = groupedExpenses.total > 0 ? Math.round((amt / groupedExpenses.total) * 100) : 0;
                        return (
                          <div key={cat} className="bg-[#F5F6F8] rounded-xl p-3 space-y-1.5">
                            <div className="flex justify-between text-xs">
                              <span className="font-medium text-[#111111] truncate">{cat}</span>
                              <span className="font-semibold text-[#111111] tabular-nums">{formatINR(amt)}</span>
                            </div>
                            <div className="h-1.5 w-full bg-[#EAECEF] rounded-full overflow-hidden">
                              <div className="h-full bg-[#4F46E5] rounded-full" style={{ width: `${pct}%` }} />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* Date-Grouped Timeline List */}
                <div className="space-y-4">
                  {groupedExpenses.groups.length === 0 ? (
                    <div className="bg-[#F5F6F8] rounded-3xl p-8 text-center text-sm text-[#6B7280]">
                      No expenses recorded for this period.
                    </div>
                  ) : (
                    groupedExpenses.groups.map((grp) => (
                      <div key={grp.date} className="space-y-2">
                        <div className="flex items-center justify-between px-2">
                          <span className="text-xs font-semibold text-[#111111] tabular-nums">
                            {formatDisplayDate(grp.date)}
                          </span>
                          <span className="text-xs font-semibold text-[#6B7280] tabular-nums">
                            Day total: {formatINR(grp.total)}
                          </span>
                        </div>
                        <div className="bg-white border border-[#EAECEF] rounded-2xl divide-y divide-[#EAECEF]">
                          {grp.items.map((e) => (
                            <div key={e.id} className="p-4 flex items-center justify-between gap-3">
                              <div className="min-w-0">
                                <div className="text-sm font-medium text-[#111111]">{e.title}</div>
                                <div className="flex flex-wrap items-center gap-2 mt-1 text-xs text-[#6B7280]">
                                  <span className="px-2 py-0.5 rounded-full bg-[#F5F6F8] text-[#374151]">{e.category}</span>
                                  <span>{e.mode}</span>
                                  <span>· {e.by}</span>
                                  {e.note && <span>· {e.note}</span>}
                                </div>
                              </div>
                              <div className="flex items-center gap-2 shrink-0">
                                <span className="text-sm font-semibold text-[#B91C1C] tabular-nums">
                                  -{formatINR(e.amount)}
                                </span>
                                {isAdmin && (
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setEditingExpenseId(e.id);
                                      setShowExpenseModal(true);
                                    }}
                                    aria-label={`Edit ${e.title}`}
                                    className="w-9 h-9 rounded-full hover:bg-[#F5F6F8] flex items-center justify-center text-[#6B7280]"
                                  >
                                    <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
                                  </button>
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}

            {/* ==================== 8. SETTINGS & USER MANAGEMENT (ADMIN) ==================== */}
            {tab === 'settings' && isAdmin && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 max-w-4xl">
                <div className="bg-white border border-[#EAECEF] rounded-3xl p-5 space-y-4">
                  <div className="font-semibold text-[#111111]">Store & billing settings</div>
                  <div>
                    <label className="block text-xs text-[#6B7280] mb-1">Store name</label>
                    <input
                      value={settings.storeName}
                      onChange={(e) => setSettings({ ...settings, storeName: e.target.value })}
                      className="w-full min-h-[44px] px-3.5 rounded-xl bg-[#F5F6F8] text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-[#6B7280] mb-1">Store phone</label>
                    <input
                      value={settings.storePhone}
                      onChange={(e) => setSettings({ ...settings, storePhone: e.target.value })}
                      className="w-full min-h-[44px] px-3.5 rounded-xl bg-[#F5F6F8] text-sm tabular-nums"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-[#6B7280] mb-1">Store address</label>
                    <input
                      value={settings.storeAddress}
                      onChange={(e) => setSettings({ ...settings, storeAddress: e.target.value })}
                      className="w-full min-h-[44px] px-3.5 rounded-xl bg-[#F5F6F8] text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-[#6B7280] mb-1">Business UPI ID</label>
                    <input
                      value={settings.upiId}
                      onChange={(e) => setSettings({ ...settings, upiId: e.target.value })}
                      className="w-full min-h-[44px] px-3.5 rounded-xl bg-[#F5F6F8] text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-[#6B7280] mb-1">Default invoice terms</label>
                    <textarea
                      rows={2}
                      value={settings.defaultTerms}
                      onChange={(e) => setSettings({ ...settings, defaultTerms: e.target.value })}
                      className="w-full p-3 rounded-xl bg-[#F5F6F8] text-sm"
                    />
                  </div>
                  <label className="flex items-center justify-between py-1 cursor-pointer">
                    <div>
                      <div className="text-sm text-[#111111]">Enable GST (5%)</div>
                      <div className="text-xs text-[#6B7280]">Apply 5% GST on new invoices by default</div>
                    </div>
                    <input
                      type="checkbox"
                      checked={settings.gstEnabled}
                      onChange={(e) => setSettings({ ...settings, gstEnabled: e.target.checked })}
                      className="w-5 h-5 accent-[#4F46E5]"
                    />
                  </label>
                </div>

                <div className="space-y-5">
                  <div className="bg-white border border-[#EAECEF] rounded-3xl p-5 space-y-4">
                    <div className="flex items-center gap-2 font-semibold text-[#111111]">
                      <Shield className="w-4 h-4 text-[#4F46E5]" aria-hidden="true" />
                      Employee role permissions
                    </div>
                    {[
                      { k: 'canSeeTotals', label: 'View sales & credit totals' },
                      { k: 'canEditInvoices', label: 'Edit existing invoices' },
                      { k: 'canApplyDiscounts', label: 'Apply discounts on bills' },
                      { k: 'canDeleteCustomers', label: 'Delete customers' }
                    ].map((p) => (
                      <label key={p.k} className="flex items-center justify-between py-1 cursor-pointer">
                        <span className="text-sm text-[#111111]">{p.label}</span>
                        <input
                          type="checkbox"
                          checked={settings.permissions[p.k]}
                          onChange={(e) =>
                            setSettings({
                              ...settings,
                              permissions: { ...settings.permissions, [p.k]: e.target.checked }
                            })
                          }
                          className="w-5 h-5 accent-[#4F46E5]"
                        />
                      </label>
                    ))}
                  </div>

                  {/* Reset Demo Data */}
                  <div className="bg-white border border-[#EAECEF] rounded-3xl p-5 space-y-3">
                    <div className="font-semibold text-[#111111]">Local storage & demo data</div>
                    <p className="text-xs text-[#6B7280]">
                      All changes are saved automatically in your browser. Restore initial sample records below.
                    </p>
                    {!confirmReset ? (
                      <button
                        type="button"
                        onClick={() => setConfirmReset(true)}
                        className="min-h-[44px] px-4 rounded-full bg-[#FEF2F2] text-[#B91C1C] text-xs font-medium inline-flex items-center gap-1.5"
                      >
                        <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                        Reset demo data
                      </button>
                    ) : (
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={handleResetDemo}
                          className="min-h-[40px] px-4 rounded-full bg-[#B91C1C] text-white text-xs font-medium"
                        >
                          Confirm reset
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmReset(false)}
                          className="min-h-[40px] px-4 rounded-full bg-[#F5F6F8] text-[#111111] text-xs font-medium"
                        >
                          Cancel
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                {/* User Management */}
                <div className="lg:col-span-2 bg-white border border-[#EAECEF] rounded-3xl p-5 space-y-4">
                  <div className="flex items-center gap-2 font-semibold text-[#111111]">
                    <UserPlus className="w-4 h-4 text-[#059669]" aria-hidden="true" />
                    Manage users
                  </div>
                  <form onSubmit={handleAddUser} className="grid grid-cols-1 sm:grid-cols-12 gap-2.5">
                    <input
                      value={newUserName}
                      onChange={(e) => setNewUserName(e.target.value)}
                      placeholder="Full name"
                      className="sm:col-span-4 min-h-[44px] px-3.5 rounded-xl bg-[#F5F6F8] text-sm"
                    />
                    <input
                      value={newUserEmail}
                      onChange={(e) => setNewUserEmail(e.target.value)}
                      placeholder="Email address"
                      className="sm:col-span-4 min-h-[44px] px-3.5 rounded-xl bg-[#F5F6F8] text-sm"
                    />
                    <select
                      value={newUserRole}
                      onChange={(e) => setNewUserRole(e.target.value)}
                      className="sm:col-span-2 min-h-[44px] px-3 rounded-xl bg-[#F5F6F8] text-sm"
                    >
                      <option value="employee">Employee</option>
                      <option value="admin">Admin</option>
                    </select>
                    <button
                      type="submit"
                      className="sm:col-span-2 min-h-[44px] rounded-full bg-[#111111] text-white text-xs font-medium hover:bg-[#262626]"
                    >
                      Add user
                    </button>
                  </form>
                  {userFormErr && <div className="text-xs text-[#B91C1C]">{userFormErr}</div>}

                  <div className="divide-y divide-[#EAECEF]">
                    {users.map((u) => (
                      <div key={u.id} className="py-3 flex items-center justify-between gap-3">
                        <div>
                          <div className="text-sm font-medium text-[#111111]">{u.name}</div>
                          <div className="text-xs text-[#6B7280]">{u.email}</div>
                        </div>
                        <div className="flex items-center gap-2">
                          <span
                            className={`px-2.5 py-1 rounded-full text-xs font-medium capitalize ${
                              u.role === 'admin' ? 'bg-[#EEF0FF] text-[#4F46E5]' : 'bg-[#ECFDF5] text-[#059669]'
                            }`}
                          >
                            {u.role}
                          </span>
                          {users.length > 1 && (
                            <button
                              type="button"
                              onClick={() => {
                                setUsers((prev) => prev.filter((x) => x.id !== u.id));
                                showToast('User removed');
                              }}
                              aria-label={`Remove ${u.name}`}
                              className="w-9 h-9 rounded-full text-[#B91C1C] hover:bg-[#FEF2F2] flex items-center justify-center"
                            >
                              <Trash2 className="w-4 h-4" aria-hidden="true" />
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </main>
        </div>
      </div>

      {/* Floating Bottom Pill Navigation on Mobile */}
      <nav
        aria-label="Mobile navigation"
        className="md:hidden fixed bottom-4 left-4 right-4 z-30 flex justify-center pointer-events-none"
      >
        <div className="pointer-events-auto bg-white/95 backdrop-blur border border-[#EAECEF] shadow-lg rounded-full p-1.5 flex items-center gap-1">
          {[
            { id: 'home', label: t.home, icon: Home },
            { id: 'invoices', label: t.invoices, icon: FileText },
            { id: 'customers', label: t.customers, icon: Users },
            { id: 'tasks', label: t.tasks, icon: CheckSquare },
            { id: 'more', label: t.more, icon: MoreHorizontal }
          ].map((item) => {
            const Icon = item.icon;
            const active = item.id === 'more' ? mobileMoreOpen : tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  if (item.id === 'more') setMobileMoreOpen(!mobileMoreOpen);
                  else {
                    setTab(item.id);
                    setMobileMoreOpen(false);
                  }
                }}
                aria-label={item.label}
                className={`min-h-[44px] px-3 rounded-full flex items-center gap-1.5 text-xs font-medium transition ${
                  active ? 'bg-[#111111] text-white' : 'text-[#6B7280]'
                }`}
              >
                <Icon className="w-4 h-4" aria-hidden="true" />
                {active && <span>{item.label}</span>}
              </button>
            );
          })}
        </div>
      </nav>

      {/* Mobile "More" Bottom Sheet */}
      {mobileMoreOpen && (
        <div className="md:hidden fixed inset-0 bg-black/25 z-40 flex items-end" onClick={() => setMobileMoreOpen(false)}>
          <div
            className="w-full bg-white rounded-t-3xl p-4 pb-24 space-y-1.5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-10 h-1 bg-[#D1D5DB] rounded-full mx-auto mb-3" />
            <button type="button" onClick={() => { setTab('credits'); setMobileMoreOpen(false); }} className="w-full min-h-[48px] text-left px-4 rounded-2xl hover:bg-[#F5F6F8] text-sm font-medium">{t.credits}</button>
            <button type="button" onClick={() => { setTab('products'); setMobileMoreOpen(false); }} className="w-full min-h-[48px] text-left px-4 rounded-2xl hover:bg-[#F5F6F8] text-sm font-medium">{t.products}</button>
            <button type="button" onClick={() => { setTab('expenses'); setMobileMoreOpen(false); }} className="w-full min-h-[48px] text-left px-4 rounded-2xl hover:bg-[#F5F6F8] text-sm font-medium">{t.expenses}</button>
            {isAdmin && (
              <button type="button" onClick={() => { setTab('settings'); setMobileMoreOpen(false); }} className="w-full min-h-[48px] text-left px-4 rounded-2xl hover:bg-[#EEF0FF] text-[#4F46E5] text-sm font-medium">
                {t.settings}
              </button>
            )}
            <button type="button" onClick={() => setRole(null)} className="w-full min-h-[48px] text-left px-4 rounded-2xl hover:bg-[#FEF2F2] text-[#B91C1C] text-sm font-medium">
              {t.logout}
            </button>
          </div>
        </div>
      )}

      {/* ==================== MODALS & FULL-SCREEN WORKSPACES ==================== */}

      {/* 1. Read-Only Invoice Detail / Receipt View */}
      {viewingInvoice && (
        <InvoiceReceiptModal
          invoice={viewingInvoice}
          settings={settings}
          canEdit={canEditInv}
          onClose={() => setViewingInvoiceId(null)}
          onEdit={() => openEditInvoice(viewingInvoice)}
          onRecordPayment={() => setPaymentModalInvId(viewingInvoice.id)}
          showToast={showToast}
        />
      )}

      {/* 2. Full-Screen Create / Edit Invoice Workspace */}
      {showInvoiceEditor && (
        <InvoiceEditorWorkspace
          initial={editingInvoice}
          defaultCustomerId={preselectedCustomerId}
          customers={customers}
          products={products}
          settings={settings}
          isAdmin={isAdmin}
          canApplyDiscounts={canApplyDiscounts}
          nextInvoiceNumber={`INV-${1046 + invoices.length}`}
          onClose={() => {
            setShowInvoiceEditor(false);
            setEditingInvoiceId(null);
          }}
          onQuickAddCustomer={() => setShowQuickCustModal(true)}
          onSave={handleSaveInvoice}
          onDelete={handleDeleteInvoice}
        />
      )}

      {/* 3. Quick Add Customer Mini-Modal (inline during invoice creation) */}
      {showQuickCustModal && (
        <QuickAddCustomerModal
          onClose={() => setShowQuickCustModal(false)}
          onSave={(newC) => {
            setCustomers((prev) => [newC, ...prev]);
            setPreselectedCustomerId(newC.id);
            setShowQuickCustModal(false);
            showToast(`Added ${newC.name}`);
          }}
        />
      )}

      {/* 4. Record Partial / Full Payment Modal */}
      {paymentModalInv && (
        <RecordPaymentModal
          invoice={paymentModalInv}
          onClose={() => setPaymentModalInvId(null)}
          onSave={(payObj) => handleRecordPayment(paymentModalInv.id, payObj)}
        />
      )}

      {/* 5. Customer Profile Detail View */}
      {viewingCustomer && !showCustomerModal && (
        <CustomerDetailModal
          customer={viewingCustomer}
          invoices={invoices.filter((i) => i.customerId === viewingCustomer.id)}
          canSeeTotals={canSeeTotals}
          onClose={() => setViewingCustomerId(null)}
          onEdit={() => setShowCustomerModal(true)}
          onNewBill={() => {
            const cid = viewingCustomer.id;
            setViewingCustomerId(null);
            openCreateInvoice(cid);
          }}
          onOpenInvoice={(invId) => {
            setViewingCustomerId(null);
            setViewingInvoiceId(invId);
          }}
        />
      )}

      {/* 6. 2-Step Add / Edit Customer Modal with Interactive Silhouette */}
      {showCustomerModal && (
        <CustomerFormModal
          initial={viewingCustomer}
          canDelete={canDeleteCust}
          onClose={() => setShowCustomerModal(false)}
          onSave={handleSaveCustomer}
          onDelete={handleDeleteCustomer}
        />
      )}

      {/* 7. Add / Edit Product Modal */}
      {showProductModal && (
        <ProductFormModal
          initial={editingProduct}
          isAdmin={isAdmin}
          onClose={() => {
            setShowProductModal(false);
            setEditingProductId(null);
          }}
          onSave={handleSaveProduct}
          onDelete={handleDeleteProduct}
        />
      )}

      {/* 8. Add / Edit Expense Modal */}
      {showExpenseModal && (
        <ExpenseFormModal
          initial={editingExpense}
          role={role}
          isAdmin={isAdmin}
          onClose={() => {
            setShowExpenseModal(false);
            setEditingExpenseId(null);
          }}
          onSave={handleSaveExpense}
          onDelete={handleDeleteExpense}
        />
      )}
    </div>
  );
}

// ============================================================================
// SUB-COMPONENT: READ-ONLY INVOICE RECEIPT VIEW
// ============================================================================
function InvoiceReceiptModal({ invoice, settings, canEdit, onClose, onEdit, onRecordPayment, showToast }) {
  const subtotal = invoice.items.reduce((s, i) => s + Number(i.qty || 1) * Number(i.price || 0), 0);
  const discAmt =
    invoice.discountType === 'percent'
      ? Math.round((subtotal * Number(invoice.discountValue || 0)) / 100)
      : Number(invoice.discountValue || 0);
  const taxable = Math.max(0, subtotal - discAmt);
  const gstAmt = invoice.gstEnabled ? Math.round(taxable * 0.05) : 0;
  const due = Math.max(0, invoice.total - invoice.paid);

  const copyUpi = () => {
    if (navigator.clipboard) navigator.clipboard.writeText(settings.upiId);
    showToast('UPI ID copied');
  };

  return (
    <div className="fixed inset-0 bg-black/35 z-50 flex items-center justify-center p-2 sm:p-4" onClick={onClose}>
      <div
        className="w-full max-w-2xl bg-white rounded-3xl max-h-[94vh] flex flex-col overflow-hidden border border-[#EAECEF] shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Action Bar */}
        <div className="px-5 py-3.5 border-b border-[#EAECEF] flex items-center justify-between gap-2 bg-white">
          <div className="font-semibold text-[#111111] tabular-nums">Receipt · {invoice.id}</div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="min-h-[40px] px-3 rounded-full bg-[#F5F6F8] text-[#111111] text-xs font-medium inline-flex items-center gap-1.5"
            >
              <Printer className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Print / PDF</span>
            </button>
            {canEdit && (
              <button
                type="button"
                onClick={onEdit}
                className="min-h-[40px] px-3.5 rounded-full bg-[#EEF0FF] text-[#4F46E5] text-xs font-medium inline-flex items-center gap-1.5"
              >
                <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
                Edit
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close receipt"
              className="w-10 h-10 rounded-full hover:bg-[#F5F6F8] flex items-center justify-center text-[#6B7280]"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Printable Receipt Body */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-4 border-b border-[#EAECEF]">
            <div className="flex items-center gap-3.5">
              <SattikaLogo size={54} />
              <div>
                <div className="text-lg font-semibold text-[#111111]">{settings.storeName}</div>
                <div className="text-xs text-[#6B7280]">{settings.storeAddress}</div>
                <div className="text-xs text-[#6B7280] tabular-nums">{settings.storePhone}</div>
              </div>
            </div>
            <div className="text-left sm:text-right text-xs text-[#6B7280] space-y-0.5 tabular-nums">
              <div className="text-sm font-semibold text-[#111111]">{invoice.id}</div>
              <div>Bill Date: {formatDisplayDate(invoice.date)}</div>
              <div>Trial Date: {formatDisplayDate(invoice.trialDate)}</div>
              <div>Delivery: {formatDisplayDate(invoice.deliveryDate)}</div>
            </div>
          </div>

          <div className="flex items-center justify-between bg-[#F5F6F8] rounded-2xl p-4">
            <div>
              <div className="text-[11px] text-[#6B7280]">Billed to</div>
              <div className="text-sm font-semibold text-[#111111]">{invoice.customerName}</div>
              <div className="text-xs text-[#6B7280] tabular-nums">{invoice.customerPhone}</div>
            </div>
            <span className="px-3 py-1 rounded-full bg-[#EEF0FF] text-[#4F46E5] text-xs font-medium">
              {invoice.status}
            </span>
          </div>

          {/* Itemized Breakdown */}
          <div className="border border-[#EAECEF] rounded-2xl overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-[#F5F6F8] text-xs text-[#6B7280]">
                <tr>
                  <th className="py-2.5 px-4 text-left font-medium">Item & Handwork</th>
                  <th className="py-2.5 px-3 text-center font-medium">Qty</th>
                  <th className="py-2.5 px-3 text-right font-medium">Rate</th>
                  <th className="py-2.5 px-4 text-right font-medium">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EAECEF]">
                {invoice.items.map((it, idx) => (
                  <tr key={idx}>
                    <td className="py-3 px-4">
                      <div className="font-medium text-[#111111]">{it.name}</div>
                      {it.note && <div className="text-xs text-[#6B7280] mt-0.5">{it.note}</div>}
                    </td>
                    <td className="py-3 px-3 text-center tabular-nums text-[#6B7280]">{it.qty}</td>
                    <td className="py-3 px-3 text-right tabular-nums text-[#6B7280]">{formatINR(it.price)}</td>
                    <td className="py-3 px-4 text-right font-medium tabular-nums text-[#111111]">
                      {formatINR(Number(it.qty) * Number(it.price))}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Totals & Dynamic UPI QR */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
            <div className="flex flex-col items-center justify-center bg-[#F5F6F8] rounded-2xl p-4 text-center">
              {due > 0 ? (
                <>
                  <UpiQrCode upiId={settings.upiId} storeName={settings.storeName} amount={due} note={invoice.id} />
                  <div className="mt-2 text-xs font-medium text-[#111111] tabular-nums">
                    Scan to pay {formatINR(due)}
                  </div>
                  <button
                    type="button"
                    onClick={copyUpi}
                    className="mt-1.5 inline-flex items-center gap-1 text-[11px] font-medium text-[#4F46E5]"
                  >
                    <Copy className="w-3 h-3" aria-hidden="true" /> Copy {settings.upiId}
                  </button>
                </>
              ) : (
                <div className="py-4 text-center">
                  <div className="w-10 h-10 rounded-full bg-[#ECFDF5] text-[#059669] flex items-center justify-center mx-auto mb-2">
                    <Check className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="text-sm font-semibold text-[#059669]">Paid in full</div>
                </div>
              )}
            </div>

            <div className="space-y-2 text-sm bg-[#F5F6F8] rounded-2xl p-4">
              <div className="flex justify-between text-[#6B7280]">
                <span>Subtotal</span>
                <span className="tabular-nums">{formatINR(subtotal)}</span>
              </div>
              {discAmt > 0 && (
                <div className="flex justify-between text-[#6B7280]">
                  <span>Discount {invoice.discountType === 'percent' ? `(${invoice.discountValue}%)` : ''}</span>
                  <span className="tabular-nums">-{formatINR(discAmt)}</span>
                </div>
              )}
              {invoice.gstEnabled && (
                <div className="flex justify-between text-[#6B7280]">
                  <span>GST (5%)</span>
                  <span className="tabular-nums">{formatINR(gstAmt)}</span>
                </div>
              )}
              <div className="flex justify-between font-semibold text-[#111111] pt-2 border-t border-[#EAECEF]">
                <span>Grand total</span>
                <span className="tabular-nums">{formatINR(invoice.total)}</span>
              </div>
              <div className="flex justify-between text-[#059669]">
                <span>Total paid</span>
                <span className="tabular-nums">{formatINR(invoice.paid)}</span>
              </div>
              <div className="flex justify-between font-semibold text-[#D97706]">
                <span>Balance due</span>
                <span className="tabular-nums">{formatINR(due)}</span>
              </div>
            </div>
          </div>

          {/* Payment History Ledger */}
          <div className="space-y-2">
            <div className="text-xs font-semibold text-[#111111]">Payment history ledger</div>
            {(invoice.payments || []).length === 0 ? (
              <div className="text-xs text-[#6B7280] bg-[#F5F6F8] rounded-xl p-3">No payments recorded yet.</div>
            ) : (
              <div className="border border-[#EAECEF] rounded-2xl divide-y divide-[#EAECEF]">
                {invoice.payments.map((p) => (
                  <div key={p.id} className="px-4 py-2.5 flex items-center justify-between text-xs">
                    <div>
                      <span className="font-medium text-[#111111] tabular-nums">{formatDisplayDate(p.date)}</span>
                      <span className="text-[#6B7280]"> · {p.mode}</span>
                      {p.note && <span className="text-[#6B7280]"> · {p.note}</span>}
                    </div>
                    <span className="font-semibold text-[#059669] tabular-nums">+{formatINR(p.amount)}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {invoice.terms && (
            <div className="text-[11px] text-[#6B7280] border-t border-[#EAECEF] pt-3">
              <span className="font-medium text-[#111111]">Terms: </span>
              {invoice.terms}
            </div>
          )}
        </div>

        {/* Footer CTAs */}
        <div className="px-5 py-3.5 border-t border-[#EAECEF] bg-[#F8F9FA] flex flex-wrap gap-2">
          {due > 0 && (
            <button
              type="button"
              onClick={onRecordPayment}
              className="flex-1 min-h-[44px] px-4 rounded-full bg-[#059669] text-white text-xs font-medium hover:bg-[#047857]"
            >
              Record payment
            </button>
          )}
          <a
            href={getWaLink(
              invoice.customerPhone,
              `Namaste ${invoice.customerName}, your ${settings.storeName} invoice ${invoice.id} total is ${formatINR(invoice.total)}. Paid: ${formatINR(invoice.paid)}. Balance due: ${formatINR(due)}. Pay via UPI: ${settings.upiId}`
            )}
            target="_blank"
            rel="noreferrer"
            className="flex-1 min-h-[44px] px-4 rounded-full bg-[#ECFDF5] text-[#059669] text-xs font-medium inline-flex items-center justify-center gap-1.5"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            WhatsApp Bill / Reminder
          </a>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// SUB-COMPONENT: FULL-SCREEN CREATE / EDIT INVOICE WORKSPACE
// ============================================================================
function InvoiceEditorWorkspace({
  initial,
  defaultCustomerId,
  customers,
  products,
  settings,
  isAdmin,
  canApplyDiscounts,
  nextInvoiceNumber,
  onClose,
  onQuickAddCustomer,
  onSave,
  onDelete
}) {
  const [invId, setInvId] = useState(initial?.id || nextInvoiceNumber);
  const [customerId, setCustomerId] = useState(initial?.customerId || defaultCustomerId || customers[0]?.id || '');
  const [date, setDate] = useState(initial?.date || TODAY_STR);
  const [trialDate, setTrialDate] = useState(initial?.trialDate || addDays(TODAY_STR, 4));
  const [deliveryDate, setDeliveryDate] = useState(initial?.deliveryDate || addDays(TODAY_STR, 7));
  const [items, setItems] = useState(
    initial?.items?.length
      ? initial.items.map((i) => ({ ...i }))
      : [{ name: products[0]?.name || 'Custom Lehenga', note: '', qty: 1, price: products[0]?.price || 0 }]
  );
  const [discountValue, setDiscountValue] = useState(String(initial?.discountValue ?? 0));
  const [discountType, setDiscountType] = useState(initial?.discountType || 'amount');
  const [gstOn, setGstOn] = useState(initial ? initial.gstEnabled : settings.gstEnabled);

  const [payPreset, setPayPreset] = useState(initial ? 'custom' : 'half');
  const [payMode, setPayMode] = useState('UPI');
  const [paidAmount, setPaidAmount] = useState(String(initial?.paid ?? 0));
  const [cashSplit, setCashSplit] = useState('0');
  const [upiSplit, setUpiSplit] = useState('0');
  const [payNote, setPayNote] = useState('Booking advance');
  const [terms, setTerms] = useState(initial?.terms || settings.defaultTerms);

  const [errors, setErrors] = useState({});
  const [confirmDel, setConfirmDel] = useState(false);
  const errRef = useRef(null);

  useEffect(() => {
    if (defaultCustomerId && !initial) setCustomerId(defaultCustomerId);
  }, [defaultCustomerId, initial]);

  const subtotal = items.reduce((s, i) => s + Number(i.qty || 0) * Number(i.price || 0), 0);
  const discAmt =
    discountType === 'percent'
      ? Math.round((subtotal * Math.min(100, Math.max(0, Number(discountValue || 0)))) / 100)
      : Math.min(subtotal, Math.max(0, Number(discountValue || 0)));
  const taxable = Math.max(0, subtotal - discAmt);
  const gstAmt = gstOn ? Math.round(taxable * 0.05) : 0;
  const grandTotal = taxable + gstAmt;

  // Sync preset paid amount for new invoices
  useEffect(() => {
    if (initial) return;
    if (payPreset === 'full') setPaidAmount(String(grandTotal));
    else if (payPreset === 'half') setPaidAmount(String(Math.round(grandTotal / 2)));
    else if (payPreset === 'unpaid') setPaidAmount('0');
  }, [payPreset, grandTotal, initial]);

  const effectivePaid =
    payMode === 'UPI + Cash'
      ? Math.min(grandTotal, Math.max(0, Number(cashSplit || 0) + Number(upiSplit || 0)))
      : Math.min(grandTotal, Math.max(0, Number(paidAmount || 0)));
  const balanceDue = Math.max(0, grandTotal - effectivePaid);

  const handleSubmit = () => {
    const errs = {};
    if (!invId.trim()) errs.invId = 'Invoice number is required.';
    if (!customerId) errs.customerId = 'Please select a customer.';
    if (items.length === 0 || items.some((i) => !i.name.trim() || Number(i.price) < 0 || Number(i.qty) <= 0)) {
      errs.items = 'Every line item must have a name, quantity > 0, and valid price.';
    }
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      setTimeout(() => errRef.current?.focus(), 20);
      return;
    }

    const cust = customers.find((c) => c.id === customerId) || customers[0];
    let payments = initial?.payments ? [...initial.payments] : [];
    if (!initial && effectivePaid > 0) {
      if (payMode === 'UPI + Cash') {
        if (Number(cashSplit) > 0) {
          payments.push({ id: `PAY-${Date.now()}-C`, date, amount: Number(cashSplit), mode: 'Cash', note: payNote });
        }
        if (Number(upiSplit) > 0) {
          payments.push({ id: `PAY-${Date.now()}-U`, date, amount: Number(upiSplit), mode: 'UPI', note: payNote });
        }
      } else {
        payments.push({ id: `PAY-${Date.now()}`, date, amount: effectivePaid, mode: payMode, note: payNote });
      }
    }

    onSave({
      id: invId.trim(),
      customerId: cust.id,
      customerName: cust.name,
      customerPhone: cust.phone,
      date,
      trialDate,
      deliveryDate,
      items,
      discountValue: Number(discountValue || 0),
      discountType,
      gstEnabled: gstOn,
      total: grandTotal,
      paid: effectivePaid,
      payments,
      status: initial?.status || 'Measured',
      terms
    });
  };

  return (
    <div className="fixed inset-0 bg-[#F2F3F5] z-50 flex flex-col overflow-y-auto">
      <div className="bg-white border-b border-[#EAECEF] px-4 md:px-6 h-16 flex items-center justify-between sticky top-0 z-10">
        <button
          type="button"
          onClick={onClose}
          className="min-h-[44px] inline-flex items-center gap-1.5 text-sm font-medium text-[#111111]"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          Back
        </button>
        <span className="font-semibold text-[#111111]">{initial ? `Edit ${initial.id}` : 'Create invoice'}</span>
        <div className="flex items-center gap-2">
          {initial && isAdmin && !confirmDel && (
            <button
              type="button"
              onClick={() => setConfirmDel(true)}
              className="min-h-[40px] px-3 rounded-full bg-[#FEF2F2] text-[#B91C1C] text-xs font-medium"
            >
              Delete
            </button>
          )}
          {confirmDel && (
            <button
              type="button"
              onClick={() => onDelete(initial.id)}
              className="min-h-[40px] px-3 rounded-full bg-[#B91C1C] text-white text-xs font-medium"
            >
              Confirm delete
            </button>
          )}
          <button
            type="button"
            onClick={handleSubmit}
            className="min-h-[40px] px-5 rounded-full bg-[#059669] text-white text-xs font-medium hover:bg-[#047857]"
          >
            Save bill
          </button>
        </div>
      </div>

      <div className="p-4 md:p-6 max-w-3xl w-full mx-auto space-y-4 pb-12">
        <ErrorSummary errors={errors} summaryRef={errRef} />

        {/* Section 1: Details & Customer */}
        <section className="bg-white border border-[#EAECEF] rounded-3xl p-5 space-y-4">
          <div className="text-xs font-semibold text-[#6B7280]">1. Details & customer</div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs text-[#6B7280] mb-1">Invoice # *</label>
              <input
                value={invId}
                onChange={(e) => setInvId(e.target.value)}
                className="w-full min-h-[44px] px-3.5 rounded-xl bg-[#F5F6F8] text-sm tabular-nums"
              />
            </div>
            <div>
              <label className="block text-xs text-[#6B7280] mb-1">Customer *</label>
              <div className="flex gap-2">
                <select
                  value={customerId}
                  onChange={(e) => setCustomerId(e.target.value)}
                  className="flex-1 min-h-[44px] px-3 rounded-xl bg-[#F5F6F8] text-sm"
                >
                  {customers.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name} ({c.phone})
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={onQuickAddCustomer}
                  className="min-h-[44px] px-3 rounded-xl bg-[#EEF0FF] text-[#4F46E5] text-xs font-medium shrink-0"
                >
                  + Quick Add
                </button>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs text-[#6B7280] mb-1">Invoice date</label>
              <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="w-full min-h-[44px] px-3 rounded-xl bg-[#F5F6F8] text-sm tabular-nums" />
            </div>
            <div>
              <label className="block text-xs text-[#6B7280] mb-1">Trial date</label>
              <input type="date" value={trialDate} onChange={(e) => setTrialDate(e.target.value)} className="w-full min-h-[44px] px-3 rounded-xl bg-[#F5F6F8] text-sm tabular-nums" />
            </div>
            <div>
              <label className="block text-xs text-[#6B7280] mb-1">Delivery date</label>
              <input type="date" value={deliveryDate} onChange={(e) => setDeliveryDate(e.target.value)} className="w-full min-h-[44px] px-3 rounded-xl bg-[#F5F6F8] text-sm tabular-nums" />
            </div>
          </div>
        </section>

        {/* Section 2: Line Items */}
        <section className="bg-white border border-[#EAECEF] rounded-3xl p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-semibold text-[#6B7280]">2. Line items & handwork</span>
            <div className="flex flex-wrap items-center gap-2">
              <select
                defaultValue=""
                onChange={(e) => {
                  const p = products.find((x) => x.id === e.target.value);
                  if (p) setItems([...items, { name: p.name, note: '', qty: 1, price: p.price }]);
                  e.target.value = '';
                }}
                aria-label="Insert product from catalog"
                className="min-h-[38px] px-3 rounded-full bg-[#EEF0FF] text-[#4F46E5] text-xs font-medium"
              >
                <option value="" disabled>
                  + Pick from catalog
                </option>
                {products.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name} ({formatINR(p.price)})
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={() => setItems([...items, { name: '', note: '', qty: 1, price: 0 }])}
                className="min-h-[38px] px-3 rounded-full bg-[#F5F6F8] text-[#111111] text-xs font-medium"
              >
                + Custom Handwork Row
              </button>
            </div>
          </div>

          <div className="space-y-3">
            {items.map((item, idx) => (
              <div key={idx} className="p-3 rounded-2xl bg-[#F5F6F8] space-y-2">
                <div className="grid grid-cols-12 gap-2 items-center">
                  <input
                    value={item.name}
                    onChange={(e) => {
                      const n = [...items];
                      n[idx].name = e.target.value;
                      setItems(n);
                    }}
                    placeholder="Item or handwork name *"
                    className="col-span-12 sm:col-span-5 min-h-[42px] px-3 rounded-xl bg-white text-sm"
                  />
                  <input
                    type="number"
                    min="1"
                    value={item.qty}
                    onChange={(e) => {
                      const n = [...items];
                      n[idx].qty = e.target.value;
                      setItems(n);
                    }}
                    aria-label="Quantity"
                    className="col-span-3 sm:col-span-2 min-h-[42px] px-2.5 rounded-xl bg-white text-sm text-center tabular-nums"
                  />
                  <input
                    type="number"
                    min="0"
                    value={item.price}
                    onChange={(e) => {
                      const n = [...items];
                      n[idx].price = e.target.value;
                      setItems(n);
                    }}
                    aria-label="Unit price"
                    placeholder="₹"
                    className="col-span-5 sm:col-span-3 min-h-[42px] px-3 rounded-xl bg-white text-sm text-right tabular-nums"
                  />
                  <div className="col-span-3 sm:col-span-1 text-right text-xs font-semibold tabular-nums text-[#111111]">
                    {formatINR(Number(item.qty || 0) * Number(item.price || 0))}
                  </div>
                  <button
                    type="button"
                    onClick={() => setItems(items.length > 1 ? items.filter((_, i) => i !== idx) : items)}
                    aria-label="Remove row"
                    className="col-span-1 flex justify-center text-[#9CA3AF] hover:text-[#B91C1C]"
                  >
                    <Trash2 className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
                <input
                  value={item.note || ''}
                  onChange={(e) => {
                    const n = [...items];
                    n[idx].note = e.target.value;
                    setItems(n);
                  }}
                  placeholder="Fabric / design note (e.g. Zardosi back + latkan)"
                  className="w-full min-h-[38px] px-3 rounded-xl bg-white text-xs text-[#6B7280]"
                />
              </div>
            ))}
          </div>
        </section>

        {/* Section 3: Discount, GST & Totals */}
        <section className="bg-white border border-[#EAECEF] rounded-3xl p-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-3">
            <div className="text-xs font-semibold text-[#6B7280]">3. Discount & tax</div>
            <div>
              <label className="block text-xs text-[#6B7280] mb-1">
                Discount {!canApplyDiscounts && '(Admin only)'}
              </label>
              <div className="flex gap-2">
                <input
                  type="number"
                  min="0"
                  disabled={!canApplyDiscounts}
                  value={discountValue}
                  onChange={(e) => setDiscountValue(e.target.value)}
                  className="flex-1 min-h-[44px] px-3 rounded-xl bg-[#F5F6F8] text-sm tabular-nums disabled:opacity-50"
                />
                <button
                  type="button"
                  disabled={!canApplyDiscounts}
                  onClick={() => setDiscountType(discountType === 'amount' ? 'percent' : 'amount')}
                  className="min-h-[44px] px-3.5 rounded-xl bg-[#EEF0FF] text-[#4F46E5] text-xs font-semibold disabled:opacity-50"
                >
                  {discountType === 'amount' ? '₹' : '%'}
                </button>
              </div>
            </div>
            <label className="flex items-center justify-between pt-1 cursor-pointer">
              <span className="text-xs text-[#111111]">Include 5% GST</span>
              <input type="checkbox" checked={gstOn} onChange={(e) => setGstOn(e.target.checked)} className="w-5 h-5 accent-[#4F46E5]" />
            </label>
          </div>

          <div className="bg-[#F5F6F8] rounded-2xl p-4 space-y-1.5 text-sm">
            <div className="flex justify-between text-[#6B7280]"><span>Subtotal</span><span className="tabular-nums">{formatINR(subtotal)}</span></div>
            {discAmt > 0 && <div className="flex justify-between text-[#6B7280]"><span>Discount</span><span className="tabular-nums">-{formatINR(discAmt)}</span></div>}
            {gstOn && <div className="flex justify-between text-[#6B7280]"><span>GST (5%)</span><span className="tabular-nums">{formatINR(gstAmt)}</span></div>}
            <div className="flex justify-between font-semibold text-[#111111] pt-2 border-t border-[#EAECEF]">
              <span>Grand total</span>
              <span className="tabular-nums">{formatINR(grandTotal)}</span>
            </div>
          </div>
        </section>

        {/* Section 4: Payment & Advance */}
        <section className="bg-white border border-[#EAECEF] rounded-3xl p-5 space-y-4">
          <div className="text-xs font-semibold text-[#6B7280]">4. Payment & advance</div>
          {!initial && (
            <div className="flex flex-wrap gap-2">
              {[
                { id: 'full', label: 'Full Paid' },
                { id: 'half', label: '50% Advance' },
                { id: 'custom', label: 'Custom Partial' },
                { id: 'unpaid', label: 'Unpaid' }
              ].map((pr) => (
                <button
                  key={pr.id}
                  type="button"
                  onClick={() => setPayPreset(pr.id)}
                  className={`min-h-[38px] px-3.5 rounded-full text-xs font-medium ${
                    payPreset === pr.id ? 'bg-[#111111] text-white' : 'bg-[#F5F6F8] text-[#6B7280]'
                  }`}
                >
                  {pr.label}
                </button>
              ))}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs text-[#6B7280] mb-1">Payment mode</label>
              <select
                value={payMode}
                onChange={(e) => setPayMode(e.target.value)}
                className="w-full min-h-[44px] px-3 rounded-xl bg-[#F5F6F8] text-sm"
              >
                <option value="UPI">UPI</option>
                <option value="Cash">Cash</option>
                <option value="UPI + Cash">UPI + Cash (Split)</option>
              </select>
            </div>
            {payMode !== 'UPI + Cash' ? (
              <div>
                <label className="block text-xs text-[#6B7280] mb-1">Paid amount (₹)</label>
                <input
                  type="number"
                  min="0"
                  value={paidAmount}
                  onChange={(e) => {
                    setPayPreset('custom');
                    setPaidAmount(e.target.value);
                  }}
                  className="w-full min-h-[44px] px-3 rounded-xl bg-[#F5F6F8] text-sm tabular-nums"
                />
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-xs text-[#6B7280] mb-1">Cash (₹)</label>
                  <input type="number" min="0" value={cashSplit} onChange={(e) => setCashSplit(e.target.value)} className="w-full min-h-[44px] px-3 rounded-xl bg-[#F5F6F8] text-sm tabular-nums" />
                </div>
                <div>
                  <label className="block text-xs text-[#6B7280] mb-1">UPI (₹)</label>
                  <input type="number" min="0" value={upiSplit} onChange={(e) => setUpiSplit(e.target.value)} className="w-full min-h-[44px] px-3 rounded-xl bg-[#F5F6F8] text-sm tabular-nums" />
                </div>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-center">
            <input
              value={payNote}
              onChange={(e) => setPayNote(e.target.value)}
              placeholder="Payment note (e.g. GPay ref)"
              className="min-h-[44px] px-3.5 rounded-xl bg-[#F5F6F8] text-sm"
            />
            <div className="flex justify-between items-center bg-[#F5F6F8] rounded-xl px-4 py-3 text-sm">
              <span className="text-[#6B7280]">Balance due</span>
              <span className={`font-semibold tabular-nums ${balanceDue === 0 ? 'text-[#059669]' : 'text-[#D97706]'}`}>
                {formatINR(balanceDue)}
              </span>
            </div>
          </div>
        </section>

        {/* Section 5: Terms & Notes */}
        <section className="bg-white border border-[#EAECEF] rounded-3xl p-5 space-y-2">
          <label className="block text-xs font-semibold text-[#6B7280]">5. Terms & care notes</label>
          <textarea
            rows={2}
            value={terms}
            onChange={(e) => setTerms(e.target.value)}
            className="w-full p-3 rounded-xl bg-[#F5F6F8] text-sm"
          />
        </section>
      </div>
    </div>
  );
}

// ============================================================================
// SUB-COMPONENT: QUICK ADD CUSTOMER MINI-MODAL
// ============================================================================
function QuickAddCustomerModal({ onClose, onSave }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('Surat');
  const [err, setErr] = useState('');

  const handleSave = (e) => {
    e.preventDefault();
    if (!name.trim() || phone.replace(/\D/g, '').length < 10) {
      setErr('Enter full name and a valid 10-digit WhatsApp phone.');
      return;
    }
    onSave({
      id: `C${Date.now()}`,
      name: name.trim(),
      phone: phone.replace(/\D/g, '').slice(-10),
      altPhone: '',
      city: city.trim() || 'Surat',
      type: 'Regular',
      notes: '',
      measurementHistory: []
    });
  };

  return (
    <div className="fixed inset-0 bg-black/40 z-[60] flex items-center justify-center p-4" onClick={onClose}>
      <form
        onSubmit={handleSave}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-sm bg-white rounded-3xl p-5 space-y-3 shadow-xl"
      >
        <div className="flex items-center justify-between">
          <span className="font-semibold text-[#111111]">Quick add customer</span>
          <button type="button" onClick={onClose} aria-label="Close"><X className="w-5 h-5 text-[#6B7280]" /></button>
        </div>
        {err && <div className="text-xs text-[#B91C1C] bg-[#FEF2F2] p-2.5 rounded-xl">{err}</div>}
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Full name *" className="w-full min-h-[44px] px-3.5 rounded-xl bg-[#F5F6F8] text-sm" />
        <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="10-digit WhatsApp phone *" className="w-full min-h-[44px] px-3.5 rounded-xl bg-[#F5F6F8] text-sm tabular-nums" />
        <input value={city} onChange={(e) => setCity(e.target.value)} placeholder="City" className="w-full min-h-[44px] px-3.5 rounded-xl bg-[#F5F6F8] text-sm" />
        <button type="submit" className="w-full min-h-[44px] rounded-full bg-[#059669] text-white text-sm font-medium">
          Add & select
        </button>
      </form>
    </div>
  );
}

// ============================================================================
// SUB-COMPONENT: RECORD PARTIAL / FULL PAYMENT MODAL
// ============================================================================
function RecordPaymentModal({ invoice, onClose, onSave }) {
  const due = Math.max(0, invoice.total - invoice.paid);
  const [amount, setAmount] = useState(String(due));
  const [date, setDate] = useState(TODAY_STR);
  const [mode, setMode] = useState('UPI');
  const [note, setNote] = useState('');
  const [err, setErr] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const num = Number(amount);
    if (!num || num <= 0 || num > due) {
      setErr(`Enter an amount between ₹1 and ${formatINR(due)}.`);
      return;
    }
    onSave({ id: `PAY-${Date.now()}`, date, amount: num, mode, note: note.trim() });
  };

  return (
    <div className="fixed inset-0 bg-black/40 z-[60] flex items-center justify-center p-4" onClick={onClose}>
      <form
        onSubmit={handleSubmit}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-sm bg-white rounded-3xl p-5 space-y-3.5 shadow-xl"
      >
        <div className="flex items-center justify-between">
          <div>
            <div className="font-semibold text-[#111111]">Record payment</div>
            <div className="text-xs text-[#6B7280] tabular-nums">{invoice.customerName} · {invoice.id}</div>
          </div>
          <button type="button" onClick={onClose} aria-label="Close"><X className="w-5 h-5 text-[#6B7280]" /></button>
        </div>
        <div className="bg-[#FFF7ED] text-[#D97706] rounded-xl px-3.5 py-2.5 text-xs font-semibold tabular-nums">
          Current balance due: {formatINR(due)}
        </div>
        {err && <div className="text-xs text-[#B91C1C] bg-[#FEF2F2] p-2.5 rounded-xl">{err}</div>}
        <div>
          <label className="block text-xs text-[#6B7280] mb-1">Amount received (₹)</label>
          <input type="number" value={amount} onChange={(e) => setAmount(e.target.value)} className="w-full min-h-[44px] px-3.5 rounded-xl bg-[#F5F6F8] text-sm tabular-nums" />
        </div>
        <div className="grid grid-cols-2 gap-2.5">
          <div>
            <label className="block text-xs text-[#6B7280] mb-1">Date</label>
            <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="w-full min-h-[44px] px-3 rounded-xl bg-[#F5F6F8] text-sm tabular-nums" />
          </div>
          <div>
            <label className="block text-xs text-[#6B7280] mb-1">Mode</label>
            <select value={mode} onChange={(e) => setMode(e.target.value)} className="w-full min-h-[44px] px-3 rounded-xl bg-[#F5F6F8] text-sm">
              <option value="UPI">UPI</option>
              <option value="Cash">Cash</option>
            </select>
          </div>
        </div>
        <input value={note} onChange={(e) => setNote(e.target.value)} placeholder="Note (optional)" className="w-full min-h-[44px] px-3.5 rounded-xl bg-[#F5F6F8] text-sm" />
        <button type="submit" className="w-full min-h-[44px] rounded-full bg-[#059669] text-white text-sm font-medium hover:bg-[#047857]">
          Confirm payment
        </button>
      </form>
    </div>
  );
}

// ============================================================================
// SUB-COMPONENT: CUSTOMER PROFILE DETAIL VIEW
// ============================================================================
function CustomerDetailModal({ customer, invoices, canSeeTotals, onClose, onEdit, onNewBill, onOpenInvoice }) {
  const [subTab, setSubTab] = useState('measurements');
  const [activeZone, setActiveZone] = useState('upper');
  const [snapIdx, setSnapIdx] = useState(0);

  const history = customer.measurementHistory || [];
  const activeSnap = history[snapIdx] || {};
  const totalBilled = invoices.reduce((s, i) => s + i.total, 0);
  const totalPaid = invoices.reduce((s, i) => s + i.paid, 0);
  const pending = Math.max(0, totalBilled - totalPaid);

  const zoneFields = {
    upper: [
      ['Blouse length', activeSnap.blouseLength],
      ['Bust', activeSnap.bust],
      ['Waist', activeSnap.waist],
      ['Shoulder', activeSnap.shoulder],
      ['Front neck', activeSnap.frontNeck],
      ['Back neck', activeSnap.backNeck]
    ],
    arms: [
      ['Armhole', activeSnap.armhole],
      ['Sleeve length', activeSnap.sleeveLength],
      ['Sleeve round', activeSnap.sleeveRound]
    ],
    bottom: [
      ['Lehenga length', activeSnap.lehengaLength],
      ['Lehenga waist', activeSnap.lehengaWaist],
      ['Hip', activeSnap.hip]
    ]
  };

  return (
    <div className="fixed inset-0 bg-black/35 z-50 flex items-center justify-center p-2 sm:p-4" onClick={onClose}>
      <div
        className="w-full max-w-2xl bg-white rounded-3xl max-h-[92vh] flex flex-col overflow-hidden border border-[#EAECEF] shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-5 py-4 border-b border-[#EAECEF] flex items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-semibold text-[#111111]">{customer.name}</h2>
              <span className="px-2.5 py-0.5 rounded-full bg-[#EEF0FF] text-[#4F46E5] text-xs font-medium">
                {customer.type}
              </span>
            </div>
            <div className="text-xs text-[#6B7280] tabular-nums mt-0.5">
              {customer.phone} {customer.altPhone ? `· Alt: ${customer.altPhone}` : ''} · {customer.city}
            </div>
          </div>
          <button type="button" onClick={onClose} aria-label="Close profile" className="w-10 h-10 rounded-full hover:bg-[#F5F6F8] flex items-center justify-center text-[#6B7280]">
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-5 overflow-y-auto space-y-4">
          {/* Quick Action Row */}
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={onNewBill} className="min-h-[42px] px-4 rounded-full bg-[#111111] text-white text-xs font-medium inline-flex items-center gap-1.5">
              <Plus className="w-3.5 h-3.5 text-[#A5B4FC]" aria-hidden="true" /> New bill
            </button>
            <button type="button" onClick={onEdit} className="min-h-[42px] px-4 rounded-full bg-[#EEF0FF] text-[#4F46E5] text-xs font-medium inline-flex items-center gap-1.5">
              <Pencil className="w-3.5 h-3.5" aria-hidden="true" /> Edit profile & sizes
            </button>
            <a
              href={getWaLink(customer.phone, `Namaste ${customer.name}, greetings from Sattika Handloom!`)}
              target="_blank"
              rel="noreferrer"
              className="min-h-[42px] px-4 rounded-full bg-[#ECFDF5] text-[#059669] text-xs font-medium inline-flex items-center gap-1.5"
            >
              <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" /> WhatsApp
            </a>
          </div>

          {customer.notes && (
            <div className="bg-[#F5F6F8] rounded-2xl p-3.5 text-xs text-[#374151]">
              <span className="font-semibold text-[#111111]">Fit notes: </span>
              {customer.notes}
            </div>
          )}

          {canSeeTotals && (
            <div className="grid grid-cols-3 gap-2.5">
              <div className="bg-[#F5F6F8] rounded-2xl p-3">
                <div className="text-[11px] text-[#6B7280]">Total billed</div>
                <div className="text-sm font-semibold text-[#111111] tabular-nums">{formatINR(totalBilled)}</div>
              </div>
              <div className="bg-[#F5F6F8] rounded-2xl p-3">
                <div className="text-[11px] text-[#6B7280]">Paid</div>
                <div className="text-sm font-semibold text-[#059669] tabular-nums">{formatINR(totalPaid)}</div>
              </div>
              <div className="bg-[#F5F6F8] rounded-2xl p-3">
                <div className="text-[11px] text-[#6B7280]">Pending</div>
                <div className="text-sm font-semibold text-[#D97706] tabular-nums">{formatINR(pending)}</div>
              </div>
            </div>
          )}

          {/* Sub-Tabs */}
          <div className="flex gap-2 border-b border-[#EAECEF] pb-2">
            <button
              type="button"
              onClick={() => setSubTab('measurements')}
              className={`min-h-[38px] px-4 rounded-full text-xs font-medium ${
                subTab === 'measurements' ? 'bg-[#111111] text-white' : 'bg-[#F5F6F8] text-[#6B7280]'
              }`}
            >
              Body measurements ({history.length})
            </button>
            <button
              type="button"
              onClick={() => setSubTab('history')}
              className={`min-h-[38px] px-4 rounded-full text-xs font-medium ${
                subTab === 'history' ? 'bg-[#111111] text-white' : 'bg-[#F5F6F8] text-[#6B7280]'
              }`}
            >
              Purchase history ({invoices.length})
            </button>
          </div>

          {subTab === 'measurements' ? (
            history.length === 0 ? (
              <div className="bg-[#F5F6F8] rounded-2xl p-6 text-center text-xs text-[#6B7280]">
                No measurements saved yet. Click "Edit profile & sizes" to record them.
              </div>
            ) : (
              <div className="space-y-4">
                {history.length > 1 && (
                  <div className="flex items-center gap-2 overflow-x-auto">
                    <span className="text-[11px] text-[#6B7280] shrink-0">Snapshot:</span>
                    {history.map((snap, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => setSnapIdx(i)}
                        className={`px-3 py-1 rounded-full text-xs font-medium tabular-nums ${
                          snapIdx === i ? 'bg-[#EEF0FF] text-[#4F46E5]' : 'bg-[#F5F6F8] text-[#6B7280]'
                        }`}
                      >
                        {formatDisplayDate(snap.date)} {i === 0 ? '(Latest)' : ''}
                      </button>
                    ))}
                  </div>
                )}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-start">
                  <BodySilhouette activeZone={activeZone} setActiveZone={setActiveZone} />
                  <div className="space-y-2.5">
                    <div className="flex justify-between items-center text-xs">
                      <span className="font-semibold text-[#111111] capitalize">{activeZone} measurements</span>
                      <span className="text-[#6B7280]">Unit: {activeSnap.unit || 'in'}</span>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      {zoneFields[activeZone].map(([lbl, val]) => (
                        <div key={lbl} className="bg-[#F5F6F8] rounded-xl p-3">
                          <div className="text-[11px] text-[#6B7280]">{lbl}</div>
                          <div className="text-sm font-semibold text-[#111111] tabular-nums mt-0.5">
                            {val || '—'} {val ? activeSnap.unit || 'in' : ''}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )
          ) : (
            <div className="space-y-2.5">
              {invoices.length === 0 ? (
                <div className="bg-[#F5F6F8] rounded-2xl p-6 text-center text-xs text-[#6B7280]">
                  No invoices yet for this customer.
                </div>
              ) : (
                invoices.map((inv) => {
                  const due = Math.max(0, inv.total - inv.paid);
                  return (
                    <button
                      key={inv.id}
                      type="button"
                      onClick={() => onOpenInvoice(inv.id)}
                      className="w-full text-left bg-[#F5F6F8] hover:bg-[#ECEEF2] rounded-2xl p-3.5 flex items-center justify-between transition"
                    >
                      <div>
                        <div className="text-sm font-semibold text-[#111111] tabular-nums">{inv.id}</div>
                        <div className="text-xs text-[#6B7280] tabular-nums">
                          {formatDisplayDate(inv.date)} · {inv.status}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-semibold text-[#111111] tabular-nums">{formatINR(inv.total)}</div>
                        <div className={`text-[11px] font-medium tabular-nums ${due === 0 ? 'text-[#059669]' : 'text-[#D97706]'}`}>
                          {due === 0 ? 'Paid' : `${formatINR(due)} due`}
                        </div>
                      </div>
                    </button>
                  );
                })
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// SUB-COMPONENT: 2-STEP ADD / EDIT CUSTOMER MODAL (WITH SILHOUETTE)
// ============================================================================
function CustomerFormModal({ initial, canDelete, onClose, onSave, onDelete }) {
  const latest = initial?.measurementHistory?.[0] || {};
  const [step, setStep] = useState(1);
  const [activeZone, setActiveZone] = useState('upper');
  const [confirmDel, setConfirmDel] = useState(false);
  const [errors, setErrors] = useState({});
  const errRef = useRef(null);

  const [form, setForm] = useState({
    ...EMPTY_CUSTOMER_FORM,
    id: initial?.id || null,
    name: initial?.name || '',
    phone: initial?.phone || '',
    altPhone: initial?.altPhone || '',
    city: initial?.city || 'Surat',
    type: initial?.type || 'Regular',
    notes: initial?.notes || '',
    unit: latest.unit || 'in',
    blouseLength: latest.blouseLength || '',
    bust: latest.bust || '',
    waist: latest.waist || '',
    shoulder: latest.shoulder || '',
    frontNeck: latest.frontNeck || '',
    backNeck: latest.backNeck || '',
    armhole: latest.armhole || '',
    sleeveLength: latest.sleeveLength || '',
    sleeveRound: latest.sleeveRound || '',
    lehengaLength: latest.lehengaLength || '',
    lehengaWaist: latest.lehengaWaist || '',
    hip: latest.hip || ''
  });

  const validateStep1 = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = 'Full name is required.';
    if (form.phone.replace(/\D/g, '').length < 10) errs.phone = 'Enter a valid 10-digit WhatsApp phone number.';
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      setTimeout(() => errRef.current?.focus(), 20);
      return false;
    }
    setErrors({});
    return true;
  };

  const handleSave = () => {
    if (!validateStep1()) {
      setStep(1);
      return;
    }
    const newSnapshot = {
      date: TODAY_STR,
      unit: form.unit,
      blouseLength: form.blouseLength,
      bust: form.bust,
      waist: form.waist,
      shoulder: form.shoulder,
      frontNeck: form.frontNeck,
      backNeck: form.backNeck,
      armhole: form.armhole,
      sleeveLength: form.sleeveLength,
      sleeveRound: form.sleeveRound,
      lehengaLength: form.lehengaLength,
      lehengaWaist: form.lehengaWaist,
      hip: form.hip
    };
    const prevHistory = initial?.measurementHistory || [];
    onSave(
      {
        id: form.id || `C${Date.now()}`,
        name: form.name.trim(),
        phone: form.phone.replace(/\D/g, '').slice(-10),
        altPhone: form.altPhone.trim(),
        city: form.city.trim(),
        type: form.type,
        notes: form.notes.trim(),
        measurementHistory: [newSnapshot, ...prevHistory]
      },
      Boolean(form.id)
    );
  };

  return (
    <div className="fixed inset-0 bg-black/35 z-50 flex items-center justify-center p-3 sm:p-4" onClick={onClose}>
      <div
        className="w-full max-w-2xl bg-white rounded-3xl max-h-[92vh] overflow-y-auto shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-5 py-4 border-b border-[#EAECEF] flex items-center justify-between sticky top-0 bg-white z-10">
          <div>
            <div className="font-semibold text-[#111111]">
              {step === 1 ? (form.id ? 'Step 1: Edit details' : 'Step 1: Customer details') : 'Step 2: Body measurements'}
            </div>
            <div className="text-[11px] text-[#6B7280]">Step {step} of 2</div>
          </div>
          <div className="flex items-center gap-2">
            {form.id && canDelete && !confirmDel && (
              <button
                type="button"
                onClick={() => setConfirmDel(true)}
                aria-label="Delete customer"
                className="w-9 h-9 rounded-full text-[#B91C1C] hover:bg-[#FEF2F2] flex items-center justify-center"
              >
                <Trash2 className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
            {confirmDel && (
              <button
                type="button"
                onClick={() => onDelete(form.id)}
                className="min-h-[36px] px-3 rounded-full bg-[#B91C1C] text-white text-xs font-medium"
              >
                Confirm delete
              </button>
            )}
            <button type="button" onClick={onClose} aria-label="Close" className="w-9 h-9 rounded-full hover:bg-[#F5F6F8] flex items-center justify-center">
              <X className="w-5 h-5 text-[#6B7280]" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="p-5 space-y-4">
          <ErrorSummary errors={errors} summaryRef={errRef} />

          {step === 1 ? (
            <div className="space-y-3">
              <div>
                <label className="block text-xs text-[#6B7280] mb-1">Full name *</label>
                <input
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="e.g. Kavita Mehta"
                  className="w-full min-h-[44px] px-3.5 rounded-xl bg-[#F5F6F8] text-sm"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-[#6B7280] mb-1">WhatsApp phone (10 digits) *</label>
                  <input
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="98XXXXXXXX"
                    className="w-full min-h-[44px] px-3.5 rounded-xl bg-[#F5F6F8] text-sm tabular-nums"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#6B7280] mb-1">Alternate phone</label>
                  <input
                    value={form.altPhone}
                    onChange={(e) => setForm({ ...form, altPhone: e.target.value })}
                    placeholder="Optional"
                    className="w-full min-h-[44px] px-3.5 rounded-xl bg-[#F5F6F8] text-sm tabular-nums"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-[#6B7280] mb-1">City</label>
                  <input value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} className="w-full min-h-[44px] px-3.5 rounded-xl bg-[#F5F6F8] text-sm" />
                </div>
                <div>
                  <label className="block text-xs text-[#6B7280] mb-1">Customer type</label>
                  <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })} className="w-full min-h-[44px] px-3.5 rounded-xl bg-[#F5F6F8] text-sm">
                    <option value="Regular">Regular</option>
                    <option value="Bridal">Bridal</option>
                    <option value="VIP">VIP</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs text-[#6B7280] mb-1">Fit & design notes</label>
                <textarea rows={2} value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} placeholder="Padding, neckline, lining preference..." className="w-full p-3.5 rounded-xl bg-[#F5F6F8] text-sm" />
              </div>
              <button
                type="button"
                onClick={() => validateStep1() && setStep(2)}
                className="w-full min-h-[46px] rounded-full bg-[#111111] text-white text-sm font-medium mt-2"
              >
                Next: Body measurements
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <BodySilhouette activeZone={activeZone} setActiveZone={setActiveZone} />
              <div className="space-y-3 flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-[#111111] capitalize">{activeZone} sizes</span>
                    <button
                      type="button"
                      onClick={() => setForm({ ...form, unit: form.unit === 'in' ? 'cm' : 'in' })}
                      className="min-h-[34px] px-3 rounded-full bg-[#EEF0FF] text-[#4F46E5] text-xs font-medium"
                    >
                      Unit: {form.unit}
                    </button>
                  </div>
                  <div className="grid grid-cols-2 gap-2.5">
                    {activeZone === 'upper' && (
                      <>
                        <input value={form.blouseLength} onChange={(e) => setForm({ ...form, blouseLength: e.target.value })} placeholder={`Blouse length (${form.unit})`} className="min-h-[44px] px-3 rounded-xl bg-[#F5F6F8] text-sm tabular-nums" />
                        <input value={form.bust} onChange={(e) => setForm({ ...form, bust: e.target.value })} placeholder={`Bust (${form.unit})`} className="min-h-[44px] px-3 rounded-xl bg-[#F5F6F8] text-sm tabular-nums" />
                        <input value={form.waist} onChange={(e) => setForm({ ...form, waist: e.target.value })} placeholder={`Waist (${form.unit})`} className="min-h-[44px] px-3 rounded-xl bg-[#F5F6F8] text-sm tabular-nums" />
                        <input value={form.shoulder} onChange={(e) => setForm({ ...form, shoulder: e.target.value })} placeholder={`Shoulder (${form.unit})`} className="min-h-[44px] px-3 rounded-xl bg-[#F5F6F8] text-sm tabular-nums" />
                        <input value={form.frontNeck} onChange={(e) => setForm({ ...form, frontNeck: e.target.value })} placeholder={`Front neck (${form.unit})`} className="min-h-[44px] px-3 rounded-xl bg-[#F5F6F8] text-sm tabular-nums" />
                        <input value={form.backNeck} onChange={(e) => setForm({ ...form, backNeck: e.target.value })} placeholder={`Back neck (${form.unit})`} className="min-h-[44px] px-3 rounded-xl bg-[#F5F6F8] text-sm tabular-nums" />
                      </>
                    )}
                    {activeZone === 'arms' && (
                      <>
                        <input value={form.armhole} onChange={(e) => setForm({ ...form, armhole: e.target.value })} placeholder={`Armhole (${form.unit})`} className="col-span-2 min-h-[44px] px-3 rounded-xl bg-[#F5F6F8] text-sm tabular-nums" />
                        <input value={form.sleeveLength} onChange={(e) => setForm({ ...form, sleeveLength: e.target.value })} placeholder={`Sleeve length (${form.unit})`} className="min-h-[44px] px-3 rounded-xl bg-[#F5F6F8] text-sm tabular-nums" />
                        <input value={form.sleeveRound} onChange={(e) => setForm({ ...form, sleeveRound: e.target.value })} placeholder={`Sleeve round (${form.unit})`} className="min-h-[44px] px-3 rounded-xl bg-[#F5F6F8] text-sm tabular-nums" />
                      </>
                    )}
                    {activeZone === 'bottom' && (
                      <>
                        <input value={form.lehengaLength} onChange={(e) => setForm({ ...form, lehengaLength: e.target.value })} placeholder={`Lehenga length (${form.unit})`} className="col-span-2 min-h-[44px] px-3 rounded-xl bg-[#F5F6F8] text-sm tabular-nums" />
                        <input value={form.lehengaWaist} onChange={(e) => setForm({ ...form, lehengaWaist: e.target.value })} placeholder={`Lehenga waist (${form.unit})`} className="min-h-[44px] px-3 rounded-xl bg-[#F5F6F8] text-sm tabular-nums" />
                        <input value={form.hip} onChange={(e) => setForm({ ...form, hip: e.target.value })} placeholder={`Hip (${form.unit})`} className="min-h-[44px] px-3 rounded-xl bg-[#F5F6F8] text-sm tabular-nums" />
                      </>
                    )}
                  </div>
                </div>
                <div className="flex gap-2 pt-3">
                  <button type="button" onClick={() => setStep(1)} className="flex-1 min-h-[44px] rounded-full bg-[#F5F6F8] text-[#111111] text-sm font-medium">
                    Back
                  </button>
                  <button type="button" onClick={handleSave} className="flex-1 min-h-[44px] rounded-full bg-[#059669] text-white text-sm font-medium hover:bg-[#047857]">
                    Save customer
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// SUB-COMPONENT: ADD / EDIT PRODUCT MODAL
// ============================================================================
function ProductFormModal({ initial, isAdmin, onClose, onSave, onDelete }) {
  const [name, setName] = useState(initial?.name || '');
  const [category, setCategory] = useState(initial?.category || PRODUCT_CATEGORIES[0]);
  const [type, setType] = useState(initial?.type || 'fixed');
  const [price, setPrice] = useState(String(initial?.price ?? ''));
  const [stock, setStock] = useState(String(initial?.stock ?? 1));
  const [err, setErr] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || Number(price) < 0 || price === '') {
      setErr('Enter product name and a valid default price.');
      return;
    }
    onSave(
      {
        id: initial?.id || `P${Date.now()}`,
        name: name.trim(),
        category,
        type,
        price: Number(price),
        stock: type === 'fixed' ? Number(stock || 0) : null
      },
      Boolean(initial)
    );
  };

  return (
    <div className="fixed inset-0 bg-black/35 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <form onSubmit={handleSubmit} onClick={(e) => e.stopPropagation()} className="w-full max-w-sm bg-white rounded-3xl p-5 space-y-3 shadow-xl">
        <div className="flex items-center justify-between">
          <span className="font-semibold text-[#111111]">{initial ? 'Edit product' : 'Add product'}</span>
          <button type="button" onClick={onClose} aria-label="Close"><X className="w-5 h-5 text-[#6B7280]" /></button>
        </div>
        {err && <div className="text-xs text-[#B91C1C] bg-[#FEF2F2] p-2.5 rounded-xl">{err}</div>}
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Product or handwork name *" className="w-full min-h-[44px] px-3.5 rounded-xl bg-[#F5F6F8] text-sm" />
        <select value={category} onChange={(e) => setCategory(e.target.value)} className="w-full min-h-[44px] px-3.5 rounded-xl bg-[#F5F6F8] text-sm">
          {PRODUCT_CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
        <select value={type} onChange={(e) => setType(e.target.value)} className="w-full min-h-[44px] px-3.5 rounded-xl bg-[#F5F6F8] text-sm">
          <option value="fixed">Fixed price</option>
          <option value="variable">Variable / Custom handwork</option>
        </select>
        <div className="grid grid-cols-2 gap-2.5">
          <input type="number" min="0" value={price} onChange={(e) => setPrice(e.target.value)} placeholder="Price (₹) *" className="min-h-[44px] px-3.5 rounded-xl bg-[#F5F6F8] text-sm tabular-nums" />
          {type === 'fixed' && (
            <input type="number" min="0" value={stock} onChange={(e) => setStock(e.target.value)} placeholder="Stock qty" className="min-h-[44px] px-3.5 rounded-xl bg-[#F5F6F8] text-sm tabular-nums" />
          )}
        </div>
        <div className="flex gap-2 pt-1">
          {initial && isAdmin && (
            <button type="button" onClick={() => onDelete(initial.id)} className="min-h-[44px] px-4 rounded-full bg-[#FEF2F2] text-[#B91C1C] text-xs font-medium">
              Delete
            </button>
          )}
          <button type="submit" className="flex-1 min-h-[44px] rounded-full bg-[#059669] text-white text-sm font-medium">
            Save
          </button>
        </div>
      </form>
    </div>
  );
}

// ============================================================================
// SUB-COMPONENT: ADD / EDIT EXPENSE MODAL
// ============================================================================
function ExpenseFormModal({ initial, role, isAdmin, onClose, onSave, onDelete }) {
  const [date, setDate] = useState(initial?.date || TODAY_STR);
  const [category, setCategory] = useState(initial?.category || EXPENSE_CATEGORIES[0]);
  const [title, setTitle] = useState(initial?.title || '');
  const [amount, setAmount] = useState(String(initial?.amount ?? ''));
  const [mode, setMode] = useState(initial?.mode || 'Cash');
  const [note, setNote] = useState(initial?.note || '');
  const [err, setErr] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !Number(amount) || Number(amount) <= 0) {
      setErr('Enter a description and valid amount greater than ₹0.');
      return;
    }
    onSave(
      {
        id: initial?.id || `E${Date.now()}`,
        date,
        category,
        title: title.trim(),
        amount: Number(amount),
        mode,
        note: note.trim(),
        by: initial?.by || (role === 'admin' ? 'Admin' : 'Employee')
      },
      Boolean(initial)
    );
  };

  return (
    <div className="fixed inset-0 bg-black/35 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <form onSubmit={handleSubmit} onClick={(e) => e.stopPropagation()} className="w-full max-w-sm bg-white rounded-3xl p-5 space-y-3 shadow-xl">
        <div className="flex items-center justify-between">
          <span className="font-semibold text-[#111111]">{initial ? 'Edit expense' : 'Add expense'}</span>
          <button type="button" onClick={onClose} aria-label="Close"><X className="w-5 h-5 text-[#6B7280]" /></button>
        </div>
        {err && <div className="text-xs text-[#B91C1C] bg-[#FEF2F2] p-2.5 rounded-xl">{err}</div>}
        <div className="grid grid-cols-2 gap-2.5">
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="min-h-[44px] px-3 rounded-xl bg-[#F5F6F8] text-sm tabular-nums" />
          <select value={mode} onChange={(e) => setMode(e.target.value)} className="min-h-[44px] px-3 rounded-xl bg-[#F5F6F8] text-sm">
            <option value="Cash">Cash</option>
            <option value="UPI">UPI</option>
          </select>
        </div>
        <select value={category} onChange={(e) => setCategory(e.target.value)} className="w-full min-h-[44px] px-3.5 rounded-xl bg-[#F5F6F8] text-sm">
          {EXPENSE_CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
        <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Description *" className="w-full min-h-[44px] px-3.5 rounded-xl bg-[#F5F6F8] text-sm" />
        <input type="number" min="1" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="Amount (₹) *" className="w-full min-h-[44px] px-3.5 rounded-xl bg-[#F5F6F8] text-sm tabular-nums" />
        <input value={note} onChange={(e) => setNote(e.target.value)} placeholder="Vendor / note (optional)" className="w-full min-h-[44px] px-3.5 rounded-xl bg-[#F5F6F8] text-sm" />
        <div className="flex gap-2 pt-1">
          {initial && isAdmin && (
            <button type="button" onClick={() => onDelete(initial.id)} className="min-h-[44px] px-4 rounded-full bg-[#FEF2F2] text-[#B91C1C] text-xs font-medium">
              Delete
            </button>
          )}
          <button type="submit" className="flex-1 min-h-[44px] rounded-full bg-[#059669] text-white text-sm font-medium">
            Save
          </button>
        </div>
      </form>
    </div>
  );
}
