import React, { useState, useMemo } from 'react';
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
  ChevronDown,
  LogOut,
  Calendar,
  Pencil,
  Trash2,
  UserPlus,
  Shield,
  MoreHorizontal
} from 'lucide-react';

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
    createInvoice: 'New bill',
    editInvoice: 'Edit bill',
    addCustomer: 'Add customer',
    editCustomer: 'Edit customer',
    addExpense: 'Add expense',
    addProduct: 'Add product',
    totalSales: 'Sales',
    collected: 'Collected',
    pending: 'Pending',
    activeOrders: 'Active orders',
    admin: 'Admin',
    employee: 'Employee',
    search: 'Search customer, phone, or bill...',
    save: 'Save',
    back: 'Back',
    delete: 'Delete',
    nextMeasurements: 'Next: Measurements',
    logout: 'Switch role',
    whatsappBill: 'WhatsApp bill',
    reminder: 'Remind'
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
    createInvoice: 'નવું બિલ',
    editInvoice: 'બિલ સુધારો',
    addCustomer: 'ગ્રાહક ઉમેરો',
    editCustomer: 'ગ્રાહક સુધારો',
    addExpense: 'ખર્ચ ઉમેરો',
    addProduct: 'પ્રોડક્ટ ઉમેરો',
    totalSales: 'વેચાણ',
    collected: 'મળેલ',
    pending: 'બાકી',
    activeOrders: 'ચાલુ ઓર્ડર',
    admin: 'એડમિન',
    employee: 'સ્ટાફ',
    search: 'ગ્રાહક, ફોન અથવા બિલ શોધો...',
    save: 'સેવ કરો',
    back: 'પાછળ',
    delete: 'કાઢી નાખો',
    nextMeasurements: 'આગળ: માપ',
    logout: 'રોલ બદલો',
    whatsappBill: 'WhatsApp બિલ',
    reminder: 'યાદ અપાવો'
  }
};

const INITIAL_USERS = [
  { id: 'U1', name: 'Sattika Admin', email: 'admin@sattika.in', role: 'admin' },
  { id: 'U2', name: 'Kajal Patel', email: 'kajal@sattika.in', role: 'employee' }
];

const INITIAL_CUSTOMERS = [
  {
    id: 'C1',
    name: 'Priya Desai',
    phone: '9825012345',
    city: 'Surat',
    type: 'Bridal',
    notes: 'Deep back neck with silk tassel tie.',
    measurements: {
      unit: 'in',
      updatedAt: '12 Dec 2026',
      blouseLength: '14.5',
      bust: '36',
      waist: '30',
      shoulder: '14',
      armhole: '16',
      sleeveLength: '10.5',
      sleeveRound: '11',
      frontNeck: '7',
      backNeck: '10',
      lehengaLength: '42',
      lehengaWaist: '31',
      hip: '39'
    }
  },
  {
    id: 'C2',
    name: 'Meera Shah',
    phone: '9879045678',
    city: 'Ahmedabad',
    type: 'Regular',
    notes: 'Pure cotton handloom lining preferred.',
    measurements: {
      unit: 'in',
      updatedAt: '05 Dec 2026',
      blouseLength: '15',
      bust: '38',
      waist: '32',
      shoulder: '14.5',
      armhole: '17',
      sleeveLength: '11',
      sleeveRound: '12',
      frontNeck: '6.5',
      backNeck: '9',
      lehengaLength: '41',
      lehengaWaist: '33',
      hip: '41'
    }
  }
];

const INITIAL_PRODUCTS = [
  { id: 'P1', name: 'Handloom Silk Lehenga Set', type: 'fixed', price: 28500 },
  { id: 'P2', name: 'Custom Zardosi Blouse Work', type: 'variable', price: 6500 },
  { id: 'P3', name: 'Aari & Mirror Handwork', type: 'variable', price: 9200 },
  { id: 'P4', name: 'Bandhani Dupatta (Pure Gajji)', type: 'fixed', price: 11500 }
];

const INITIAL_INVOICES = [
  {
    id: 'INV-1042',
    customerId: 'C1',
    customerName: 'Priya Desai',
    customerPhone: '9825012345',
    date: '2026-12-20',
    dueDate: '2027-01-05',
    items: [
      { name: 'Handloom Silk Lehenga Set', qty: 1, price: 28500 },
      { name: 'Custom Zardosi Blouse Work', qty: 1, price: 6500 }
    ],
    total: 35000,
    paid: 20000,
    status: 'In Handwork',
    paymentMode: 'UPI + Cash'
  },
  {
    id: 'INV-1043',
    customerId: 'C2',
    customerName: 'Meera Shah',
    customerPhone: '9879045678',
    date: '2026-12-24',
    dueDate: '2026-12-30',
    items: [{ name: 'Bandhani Dupatta (Pure Gajji)', qty: 1, price: 11500 }],
    total: 11500,
    paid: 11500,
    status: 'Ready for Trial',
    paymentMode: 'UPI'
  }
];

const INITIAL_EXPENSES = [
  { id: 'E1', title: 'Silk thread & zari material', amount: 4200, date: '2026-12-22', by: 'Employee' },
  { id: 'E2', title: 'Karigar handwork advance', amount: 8500, date: '2026-12-25', by: 'Admin' }
];

const TASK_STAGES = ['Measured', 'In Handwork', 'Stitching', 'Ready for Trial', 'Delivered'];
const WEEK_DAYS = [
  { day: 'S', date: '27', active: true },
  { day: 'M', date: '28', active: false },
  { day: 'T', date: '29', active: false },
  { day: 'W', date: '30', active: false },
  { day: 'T', date: '31', active: false },
  { day: 'F', date: '01', active: false },
  { day: 'S', date: '02', active: false }
];

const EMPTY_CUSTOMER_FORM = {
  id: null,
  name: '',
  phone: '',
  city: 'Surat',
  type: 'Regular',
  notes: '',
  unit: 'in',
  blouseLength: '',
  bust: '',
  waist: '',
  shoulder: '',
  armhole: '',
  sleeveLength: '',
  sleeveRound: '',
  frontNeck: '',
  backNeck: '',
  lehengaLength: '',
  lehengaWaist: '',
  hip: ''
};

const SattikaLogo = ({ size = 38 }) => (
  <svg width={size} height={size} viewBox="0 0 120 120" className="shrink-0">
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

const ProgressRing = ({ percent = 70 }) => {
  const r = 18;
  const circ = 2 * Math.PI * r;
  const offset = circ - (percent / 100) * circ;
  return (
    <div className="relative w-12 h-12 flex items-center justify-center shrink-0">
      <svg className="w-12 h-12 -rotate-90" viewBox="0 0 44 44">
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
      <span className="absolute text-[11px] font-semibold text-[#111111] tabular-nums">{percent}%</span>
    </div>
  );
};

// Interactive women's body measurement silhouette
const BodySilhouette = ({ activeZone, setActiveZone }) => (
  <div className="bg-[#F5F6F8] rounded-2xl p-4 flex flex-col items-center justify-center">
    <div className="text-[11px] font-medium text-[#6B7280] mb-2">Tap a zone to enter size</div>
    <svg viewBox="0 0 220 340" className="w-44 h-64 select-none">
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
    <div className="flex gap-1.5 mt-3">
      {[
        { id: 'upper', label: 'Upper Body', activeCls: 'bg-[#111111] text-white' },
        { id: 'arms', label: 'Arms', activeCls: 'bg-[#4F46E5] text-white' },
        { id: 'bottom', label: 'Lehenga', activeCls: 'bg-[#059669] text-white' }
      ].map((z) => (
        <button
          key={z.id}
          type="button"
          onClick={() => setActiveZone(z.id)}
          className={`px-3 py-1.5 rounded-full text-xs font-medium transition ${
            activeZone === z.id ? z.activeCls : 'bg-white text-[#6B7280] border border-[#EAECEF]'
          }`}
        >
          {z.label}
        </button>
      ))}
    </div>
  </div>
);

export default function App() {
  const [role, setRole] = useState(null);
  const [lang, setLang] = useState('en');
  const [tab, setTab] = useState('home');
  const [searchQuery, setSearchQuery] = useState('');
  const [actionMenuOpen, setActionMenuOpen] = useState(false);
  const [mobileMoreOpen, setMobileMoreOpen] = useState(false);

  const [users, setUsers] = useState(INITIAL_USERS);
  const [customers, setCustomers] = useState(INITIAL_CUSTOMERS);
  const [products, setProducts] = useState(INITIAL_PRODUCTS);
  const [invoices, setInvoices] = useState(INITIAL_INVOICES);
  const [expenses, setExpenses] = useState(INITIAL_EXPENSES);

  // Store settings & permissions
  const [storeName, setStoreName] = useState('Sattika Handloom');
  const [upiId, setUpiId] = useState('sattika@icici');
  const [gstEnabled, setGstEnabled] = useState(false);
  const [permissions, setPermissions] = useState({
    canSeeTotals: false,
    canEditInvoices: true,
    canDeleteCustomers: false
  });

  // Modals & full-screen overlays
  const [showInvoiceEditor, setShowInvoiceEditor] = useState(false);
  const [editingInvoiceId, setEditingInvoiceId] = useState(null);
  const [showCustomerModal, setShowCustomerModal] = useState(false);
  const [showAddExpense, setShowAddExpense] = useState(false);
  const [showAddProduct, setShowAddProduct] = useState(false);

  // Invoice form state
  const [invCustomerId, setInvCustomerId] = useState(INITIAL_CUSTOMERS[0].id);
  const [invItems, setInvItems] = useState([{ name: 'Handloom Silk Lehenga Set', qty: 1, price: 28500 }]);
  const [invPaid, setInvPaid] = useState('15000');
  const [invMode, setInvMode] = useState('UPI');
  const [invDueDate, setInvDueDate] = useState('2027-01-10');
  const [invStatus, setInvStatus] = useState('Measured');

  // Customer 2-step form state
  const [custStep, setCustStep] = useState(1);
  const [activeZone, setActiveZone] = useState('upper');
  const [custForm, setCustForm] = useState(EMPTY_CUSTOMER_FORM);

  // Expense form state
  const [expTitle, setExpTitle] = useState('');
  const [expAmount, setExpAmount] = useState('');

  // Product form state
  const [prodName, setProdName] = useState('');
  const [prodType, setProdType] = useState('fixed');
  const [prodPrice, setProdPrice] = useState('');

  // Add user form state (Settings)
  const [newUserName, setNewUserName] = useState('');
  const [newUserEmail, setNewUserEmail] = useState('');
  const [newUserRole, setNewUserRole] = useState('employee');

  const t = TRANSLATIONS[lang];
  const isAdmin = role === 'admin';
  const canEditInv = isAdmin || permissions.canEditInvoices;

  const stats = useMemo(() => {
    const totalSales = invoices.reduce((s, i) => s + i.total, 0);
    const totalCollected = invoices.reduce((s, i) => s + i.paid, 0);
    const totalCredit = totalSales - totalCollected;
    const totalExpenses = expenses.reduce((s, e) => s + e.amount, 0);
    const activeOrders = invoices.filter((i) => i.status !== 'Delivered').length;
    const paidPercent = totalSales > 0 ? Math.round((totalCollected / totalSales) * 100) : 0;
    return { totalSales, totalCollected, totalCredit, totalExpenses, activeOrders, paidPercent };
  }, [invoices, expenses]);

  const formatINR = (num) => `₹${Number(num || 0).toLocaleString('en-IN')}`;
  const getWaLink = (phone, msg) => `https://wa.me/91${phone.replace(/\D/g, '')}?text=${encodeURIComponent(msg)}`;

  // Open Create Invoice
  const openNewInvoice = () => {
    setEditingInvoiceId(null);
    setInvCustomerId(customers[0]?.id || '');
    setInvItems([{ name: products[0]?.name || 'Custom Lehenga', qty: 1, price: products[0]?.price || 0 }]);
    setInvPaid('0');
    setInvMode('UPI');
    setInvDueDate('2027-01-10');
    setInvStatus('Measured');
    setShowInvoiceEditor(true);
    setActionMenuOpen(false);
  };

  // Open Edit Invoice
  const openEditInvoice = (inv) => {
    if (!canEditInv) return;
    setEditingInvoiceId(inv.id);
    setInvCustomerId(inv.customerId);
    setInvItems(inv.items.map((item) => ({ ...item })));
    setInvPaid(String(inv.paid));
    setInvMode(inv.paymentMode || 'UPI');
    setInvDueDate(inv.dueDate || '2027-01-10');
    setInvStatus(inv.status || 'Measured');
    setShowInvoiceEditor(true);
  };

  const handleSaveInvoice = () => {
    const cust = customers.find((c) => c.id === invCustomerId) || customers[0];
    const subtotal = invItems.reduce((s, i) => s + Number(i.qty || 1) * Number(i.price || 0), 0);
    const total = gstEnabled ? Math.round(subtotal * 1.05) : subtotal;
    const paid = Math.min(total, Math.max(0, Number(invPaid || 0)));

    if (editingInvoiceId) {
      setInvoices((prev) =>
        prev.map((inv) =>
          inv.id === editingInvoiceId
            ? {
                ...inv,
                customerId: cust.id,
                customerName: cust.name,
                customerPhone: cust.phone,
                items: invItems,
                total,
                paid,
                dueDate: invDueDate,
                paymentMode: invMode,
                status: invStatus
              }
            : inv
        )
      );
    } else {
      setInvoices([
        {
          id: `INV-${1044 + invoices.length}`,
          customerId: cust.id,
          customerName: cust.name,
          customerPhone: cust.phone,
          date: new Date().toISOString().slice(0, 10),
          dueDate: invDueDate,
          items: invItems,
          total,
          paid,
          status: invStatus,
          paymentMode: invMode
        },
        ...invoices
      ]);
    }
    setShowInvoiceEditor(false);
    setEditingInvoiceId(null);
    setTab('invoices');
  };

  const handleDeleteInvoice = (id) => {
    setInvoices((prev) => prev.filter((inv) => inv.id !== id));
    setShowInvoiceEditor(false);
    setEditingInvoiceId(null);
  };

  // Open Add / Edit Customer
  const openNewCustomer = () => {
    setCustForm(EMPTY_CUSTOMER_FORM);
    setCustStep(1);
    setActiveZone('upper');
    setShowCustomerModal(true);
    setActionMenuOpen(false);
  };

  const openEditCustomer = (c) => {
    setCustForm({
      id: c.id,
      name: c.name || '',
      phone: c.phone || '',
      city: c.city || 'Surat',
      type: c.type || 'Regular',
      notes: c.notes || '',
      unit: c.measurements?.unit || 'in',
      blouseLength: c.measurements?.blouseLength || '',
      bust: c.measurements?.bust || '',
      waist: c.measurements?.waist || '',
      shoulder: c.measurements?.shoulder || '',
      armhole: c.measurements?.armhole || '',
      sleeveLength: c.measurements?.sleeveLength || '',
      sleeveRound: c.measurements?.sleeveRound || '',
      frontNeck: c.measurements?.frontNeck || '',
      backNeck: c.measurements?.backNeck || '',
      lehengaLength: c.measurements?.lehengaLength || '',
      lehengaWaist: c.measurements?.lehengaWaist || '',
      hip: c.measurements?.hip || ''
    });
    setCustStep(1);
    setActiveZone('upper');
    setShowCustomerModal(true);
  };

  const handleSaveCustomer = () => {
    if (!custForm.name.trim() || !custForm.phone.trim()) return;
    const customerRecord = {
      id: custForm.id || `C${customers.length + 1}`,
      name: custForm.name.trim(),
      phone: custForm.phone.trim(),
      city: custForm.city.trim(),
      type: custForm.type,
      notes: custForm.notes.trim(),
      measurements: {
        unit: custForm.unit,
        updatedAt: 'Today',
        blouseLength: custForm.blouseLength,
        bust: custForm.bust,
        waist: custForm.waist,
        shoulder: custForm.shoulder,
        armhole: custForm.armhole,
        sleeveLength: custForm.sleeveLength,
        sleeveRound: custForm.sleeveRound,
        frontNeck: custForm.frontNeck,
        backNeck: custForm.backNeck,
        lehengaLength: custForm.lehengaLength,
        lehengaWaist: custForm.lehengaWaist,
        hip: custForm.hip
      }
    };

    if (custForm.id) {
      setCustomers((prev) => prev.map((c) => (c.id === custForm.id ? customerRecord : c)));
    } else {
      setCustomers([customerRecord, ...customers]);
    }
    setShowCustomerModal(false);
    setCustForm(EMPTY_CUSTOMER_FORM);
    setCustStep(1);
  };

  const handleDeleteCustomer = (id) => {
    setCustomers((prev) => prev.filter((c) => c.id !== id));
    setShowCustomerModal(false);
    setCustForm(EMPTY_CUSTOMER_FORM);
  };

  const handleMarkPaid = (id) => {
    setInvoices((prev) => prev.map((inv) => (inv.id === id ? { ...inv, paid: inv.total } : inv)));
  };

  const handleStatusChange = (id, status) => {
    setInvoices((prev) => prev.map((inv) => (inv.id === id ? { ...inv, status } : inv)));
  };

  const handleAddExpense = () => {
    if (!expTitle.trim() || !expAmount) return;
    setExpenses([
      {
        id: `E${expenses.length + 1}`,
        title: expTitle.trim(),
        amount: Number(expAmount),
        date: new Date().toISOString().slice(0, 10),
        by: isAdmin ? 'Admin' : 'Employee'
      },
      ...expenses
    ]);
    setExpTitle('');
    setExpAmount('');
    setShowAddExpense(false);
  };

  const handleAddProduct = () => {
    if (!prodName.trim() || !prodPrice) return;
    setProducts([
      {
        id: `P${products.length + 1}`,
        name: prodName.trim(),
        type: prodType,
        price: Number(prodPrice)
      },
      ...products
    ]);
    setProdName('');
    setProdPrice('');
    setProdType('fixed');
    setShowAddProduct(false);
  };

  const handleAddUser = () => {
    if (!newUserName.trim() || !newUserEmail.trim()) return;
    setUsers([
      ...users,
      {
        id: `U${users.length + 1}`,
        name: newUserName.trim(),
        email: newUserEmail.trim(),
        role: newUserRole
      }
    ]);
    setNewUserName('');
    setNewUserEmail('');
    setNewUserRole('employee');
  };

  const handleRemoveUser = (id) => {
    if (users.length <= 1) return;
    setUsers((prev) => prev.filter((u) => u.id !== id));
  };

  if (!role) {
    return (
      <div className="min-h-screen bg-[#F2F3F5] flex items-center justify-center p-4">
        <div className="w-full max-w-sm bg-white rounded-3xl p-7 shadow-sm border border-[#EAECEF]">
          <div className="flex flex-col items-center text-center mb-6">
            <SattikaLogo size={74} />
            <h1 className="mt-4 text-2xl font-semibold tracking-tight text-[#111111]">{t.brand}</h1>
            <p className="text-sm text-[#6B7280] mt-1">{t.tagline}</p>
          </div>
          <div className="flex justify-center mb-6">
            <button
              onClick={() => setLang(lang === 'en' ? 'gu' : 'en')}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#F5F6F8] text-xs font-medium text-[#111111] border border-[#EAECEF]"
            >
              <Globe className="w-3.5 h-3.5 text-[#4F46E5]" />
              {lang === 'en' ? 'English · ગુજરાતી' : 'ગુજરાતી · English'}
            </button>
          </div>
          <div className="space-y-2.5">
            <button
              onClick={() => setRole('admin')}
              className="w-full min-h-[48px] bg-[#111111] text-white rounded-full text-sm font-medium hover:opacity-90 transition"
            >
              Continue as {t.admin}
            </button>
            <button
              onClick={() => setRole('employee')}
              className="w-full min-h-[48px] bg-[#EEF0FF] text-[#4F46E5] rounded-full text-sm font-medium hover:bg-[#E0E7FF] transition"
            >
              Continue as {t.employee}
            </button>
          </div>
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

  const invSubtotal = invItems.reduce((s, i) => s + Number(i.qty || 1) * Number(i.price || 0), 0);
  const invTotal = gstEnabled ? Math.round(invSubtotal * 1.05) : invSubtotal;
  const invDue = Math.max(0, invTotal - Number(invPaid || 0));

  return (
    <div className="min-h-screen bg-[#F2F3F5] p-0 md:p-3 lg:p-4">
      <div className="min-h-screen md:min-h-[calc(100vh-2rem)] bg-white md:rounded-[28px] md:border md:border-[#EAECEF] flex flex-col md:flex-row overflow-hidden">
        {/* Narrow Icon Rail (iPad & Desktop) */}
        <aside className="hidden md:flex flex-col items-center justify-between w-[72px] py-5 border-r border-[#EAECEF] bg-white shrink-0">
          <div className="flex flex-col items-center gap-6">
            <button onClick={() => setTab('home')} title={storeName}>
              <SattikaLogo size={38} />
            </button>
            <nav className="flex flex-col items-center gap-2">
              {navItems.map((item) => {
                const Icon = item.icon;
                const active = tab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setTab(item.id)}
                    title={item.label}
                    className={`w-11 h-11 rounded-2xl flex items-center justify-center transition ${
                      active ? 'bg-[#111111] text-white shadow-sm' : 'text-[#6B7280] hover:bg-[#F5F6F8] hover:text-[#111111]'
                    }`}
                  >
                    <Icon className="w-[19px] h-[19px]" strokeWidth={1.9} />
                  </button>
                );
              })}
            </nav>
          </div>
          <button
            onClick={() => setRole(null)}
            title={t.logout}
            className="w-11 h-11 rounded-2xl flex items-center justify-center text-[#B91C1C] hover:bg-[#FEF2F2] transition"
          >
            <LogOut className="w-[18px] h-[18px]" />
          </button>
        </aside>

        {/* Main Workspace */}
        <div className="flex-1 flex flex-col min-w-0 pb-24 md:pb-6">
          {/* Top Header */}
          <header className="px-4 md:px-7 pt-4 pb-3 flex items-center justify-between gap-3 border-b border-[#EAECEF]">
            <div className="flex items-center gap-3 min-w-0">
              <div className="md:hidden">
                <SattikaLogo size={34} />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-1.5 text-xs text-[#6B7280]">
                  <span className="text-[#B91C1C] font-medium">{storeName}</span>
                  <span>/</span>
                  <span className="text-[#111111] font-medium capitalize">{navItems.find((n) => n.id === tab)?.label}</span>
                </div>
                <h1 className="text-lg md:text-xl font-semibold text-[#111111] truncate">
                  {tab === 'home' ? (isAdmin ? 'Overview' : 'Staff desk') : navItems.find((n) => n.id === tab)?.label}
                </h1>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={() => setLang(lang === 'en' ? 'gu' : 'en')}
                className="h-10 px-3 rounded-full bg-[#F5F6F8] hover:bg-[#EAECEF] text-xs font-medium text-[#111111] inline-flex items-center gap-1.5 transition"
              >
                <Globe className="w-3.5 h-3.5 text-[#4F46E5]" />
                {lang === 'en' ? 'EN' : 'ગુ'}
              </button>

              <div className="relative flex">
                <button
                  onClick={openNewInvoice}
                  className="h-10 pl-4 pr-3 bg-[#111111] text-white text-xs sm:text-sm font-medium rounded-l-full inline-flex items-center gap-1.5 hover:bg-[#262626] transition"
                >
                  <Plus className="w-4 h-4 text-[#A5B4FC]" />
                  <span>{t.createInvoice}</span>
                </button>
                <button
                  onClick={() => setActionMenuOpen(!actionMenuOpen)}
                  className="h-10 px-2.5 bg-[#111111] text-white border-l border-white/20 rounded-r-full hover:bg-[#262626] transition"
                  aria-label="More actions"
                >
                  <ChevronDown className="w-4 h-4" />
                </button>
                {actionMenuOpen && (
                  <div className="absolute right-0 top-12 w-48 bg-white border border-[#EAECEF] rounded-2xl shadow-lg py-1.5 z-40">
                    <button onClick={openNewCustomer} className="w-full text-left px-4 py-2.5 text-sm hover:bg-[#F5F6F8] flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-[#059669]" /> {t.addCustomer}
                    </button>
                    <button onClick={() => { setShowAddExpense(true); setActionMenuOpen(false); }} className="w-full text-left px-4 py-2.5 text-sm hover:bg-[#F5F6F8] flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-[#D97706]" /> {t.addExpense}
                    </button>
                    <button onClick={() => { setShowAddProduct(true); setActionMenuOpen(false); }} className="w-full text-left px-4 py-2.5 text-sm hover:bg-[#F5F6F8] flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-[#4F46E5]" /> {t.addProduct}
                    </button>
                  </div>
                )}
              </div>
            </div>
          </header>

          {/* Content Area */}
          <main className="p-4 md:p-7 space-y-5 overflow-y-auto">
            {tab === 'home' && (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                <div className="lg:col-span-2 space-y-5">
                  {(isAdmin || permissions.canSeeTotals) && (
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                      <div className="bg-white border border-[#EAECEF] rounded-2xl p-4">
                        <div className="flex items-center justify-between text-xs text-[#6B7280] mb-3">
                          <span>{t.totalSales}</span>
                          <span className="font-medium text-[#111111] tabular-nums">{invoices.length} bills</span>
                        </div>
                        <div className="text-xl font-semibold text-[#111111] tabular-nums mb-3">{formatINR(stats.totalSales)}</div>
                        <div className="h-1.5 w-full bg-[#F2F3F5] rounded-full overflow-hidden">
                          <div className="h-full bg-[#F59E0B] rounded-full" style={{ width: '72%' }} />
                        </div>
                      </div>

                      <div className="bg-white border border-[#EAECEF] rounded-2xl p-4">
                        <div className="flex items-center justify-between text-xs text-[#6B7280] mb-3">
                          <span>{t.pending}</span>
                          <span className="font-medium text-[#4F46E5] tabular-nums">{invoices.filter((i) => i.total > i.paid).length} due</span>
                        </div>
                        <div className="text-xl font-semibold text-[#111111] tabular-nums mb-3">{formatINR(stats.totalCredit)}</div>
                        <div className="h-1.5 w-full bg-[#F2F3F5] rounded-full overflow-hidden">
                          <div className="h-full bg-[#7C83FD] rounded-full" style={{ width: `${100 - stats.paidPercent}%` }} />
                        </div>
                      </div>

                      <div className="bg-white border border-[#EAECEF] rounded-2xl p-4">
                        <div className="flex items-center justify-between text-xs text-[#6B7280] mb-3">
                          <span>{t.collected}</span>
                          <span className="font-medium text-[#059669] tabular-nums">{stats.paidPercent}%</span>
                        </div>
                        <div className="text-xl font-semibold text-[#111111] tabular-nums mb-3">{formatINR(stats.totalCollected)}</div>
                        <div className="h-1.5 w-full bg-[#F2F3F5] rounded-full overflow-hidden">
                          <div className="h-full bg-[#10B981] rounded-full" style={{ width: `${stats.paidPercent}%` }} />
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {[
                      { label: t.invoices, value: invoices.length, go: 'invoices', bg: 'bg-[#EEF0FF] text-[#4F46E5]' },
                      { label: t.activeOrders, value: stats.activeOrders, go: 'tasks', bg: 'bg-[#FFF7ED] text-[#D97706]' },
                      { label: t.customers, value: customers.length, go: 'customers', bg: 'bg-[#ECFDF5] text-[#059669]' },
                      { label: t.expenses, value: expenses.length, go: 'expenses', bg: 'bg-[#FEF2F2] text-[#B91C1C]' }
                    ].map((card) => (
                      <button
                        key={card.label}
                        onClick={() => setTab(card.go)}
                        className="bg-[#F8F9FA] hover:bg-[#F1F3F5] border border-[#EAECEF] rounded-2xl p-3.5 flex items-center justify-between text-left transition"
                      >
                        <div className="flex items-center gap-2.5">
                          <div className={`w-9 h-9 rounded-xl flex items-center justify-center text-sm font-semibold tabular-nums ${card.bg}`}>
                            {card.value}
                          </div>
                          <span className="text-xs font-medium text-[#374151]">{card.label}</span>
                        </div>
                        <ChevronRight className="w-4 h-4 text-[#9CA3AF]" />
                      </button>
                    ))}
                  </div>

                  {/* Recent Invoices: Clickable Cards on Mobile, Clickable Table on iPad/Desktop */}
                  <div className="bg-white border border-[#EAECEF] rounded-2xl p-4 md:p-5">
                    <div className="flex items-center justify-between mb-4">
                      <h2 className="text-sm font-semibold text-[#111111]">Recent invoices</h2>
                      <button onClick={() => setTab('invoices')} className="text-xs font-medium text-[#4F46E5] hover:underline">View all</button>
                    </div>

                    <div className="space-y-2.5 md:hidden">
                      {invoices.map((inv) => {
                        const due = inv.total - inv.paid;
                        return (
                          <button
                            key={inv.id}
                            onClick={() => openEditInvoice(inv)}
                            className="w-full text-left bg-[#F5F6F8] hover:bg-[#ECEEF2] rounded-2xl p-3.5 flex items-center justify-between transition"
                          >
                            <div>
                              <div className="text-sm font-medium text-[#111111]">{inv.customerName}</div>
                              <div className="text-xs text-[#6B7280] tabular-nums mt-0.5">{inv.id} · {inv.status}</div>
                            </div>
                            <div className="text-right">
                              <div className="text-sm font-semibold text-[#111111] tabular-nums">{formatINR(inv.total)}</div>
                              <div className={`text-[11px] font-medium tabular-nums ${due === 0 ? 'text-[#059669]' : 'text-[#D97706]'}`}>
                                {due === 0 ? 'Paid' : `${formatINR(due)} due`}
                              </div>
                            </div>
                          </button>
                        );
                      })}
                    </div>

                    <div className="hidden md:block overflow-x-auto">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="text-left text-xs text-[#6B7280] border-b border-[#EAECEF]">
                            <th className="pb-2.5 font-medium">Customer</th>
                            <th className="pb-2.5 font-medium">Bill</th>
                            <th className="pb-2.5 font-medium">Stage</th>
                            <th className="pb-2.5 font-medium text-right">Total</th>
                            <th className="pb-2.5 font-medium text-right">Status</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#EAECEF]">
                          {invoices.map((inv) => {
                            const due = inv.total - inv.paid;
                            return (
                              <tr
                                key={inv.id}
                                onClick={() => openEditInvoice(inv)}
                                className="hover:bg-[#F8F9FA] cursor-pointer transition"
                              >
                                <td className="py-3 font-medium text-[#111111]">{inv.customerName}</td>
                                <td className="py-3 text-[#6B7280] tabular-nums">{inv.id}</td>
                                <td className="py-3">
                                  <span className="px-2.5 py-1 rounded-full bg-[#EEF0FF] text-xs font-medium text-[#4F46E5]">{inv.status}</span>
                                </td>
                                <td className="py-3 text-right font-medium text-[#111111] tabular-nums">{formatINR(inv.total)}</td>
                                <td className="py-3 text-right">
                                  <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${due === 0 ? 'bg-[#ECFDF5] text-[#059669]' : 'bg-[#FFF7ED] text-[#D97706]'}`}>
                                    {due === 0 ? 'Paid' : `${formatINR(due)} due`}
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

                {/* Right Panel */}
                <div className="space-y-4">
                  <div className="bg-white border border-[#EAECEF] rounded-2xl p-4">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-semibold text-[#111111]">Dec 2026</span>
                      <Calendar className="w-4 h-4 text-[#4F46E5]" />
                    </div>
                    <div className="grid grid-cols-7 gap-1 text-center">
                      {WEEK_DAYS.map((d) => (
                        <div key={d.date} className="flex flex-col items-center gap-1">
                          <span className="text-[11px] text-[#9CA3AF]">{d.day}</span>
                          <span className={`w-8 h-8 rounded-xl flex items-center justify-center text-xs font-medium tabular-nums ${d.active ? 'bg-[#111111] text-white' : 'text-[#374151]'}`}>
                            {d.date}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {invoices[0] && (
                    <div className="bg-[#7C83FD] text-white rounded-2xl p-4">
                      <div className="text-xs text-white/80">Next priority order</div>
                      <div className="text-base font-semibold mt-1">{invoices[0].customerName}</div>
                      <div className="text-xs text-white/85 mt-1">{invoices[0].items[0]?.name} · {invoices[0].status}</div>
                      <button
                        onClick={() => setTab('tasks')}
                        className="mt-3 px-3.5 py-1.5 rounded-full bg-white text-[#111111] text-xs font-medium hover:bg-[#F5F6F8] transition"
                      >
                        Manage task
                      </button>
                    </div>
                  )}

                  {(isAdmin || permissions.canSeeTotals) && (
                    <div className="bg-white border border-[#EAECEF] rounded-2xl p-4 flex items-center justify-between">
                      <div>
                        <div className="text-xs text-[#6B7280]">Collection ratio</div>
                        <div className="text-lg font-semibold text-[#111111] tabular-nums mt-0.5">{formatINR(stats.totalCollected)}</div>
                      </div>
                      <ProgressRing percent={stats.paidPercent} />
                    </div>
                  )}
                </div>
              </div>
            )}

            {tab === 'invoices' && (
              <div className="space-y-4">
                <div className="relative">
                  <Search className="w-4 h-4 text-[#9CA3AF] absolute left-4 top-1/2 -translate-y-1/2" />
                  <input
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={t.search}
                    className="w-full h-11 pl-11 pr-4 rounded-full bg-[#F5F6F8] text-sm focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/20"
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                  {invoices
                    .filter((i) => i.customerName.toLowerCase().includes(searchQuery.toLowerCase()) || i.id.toLowerCase().includes(searchQuery.toLowerCase()))
                    .map((inv) => {
                      const due = inv.total - inv.paid;
                      const pct = inv.total > 0 ? Math.round((inv.paid / inv.total) * 100) : 0;
                      return (
                        <div
                          key={inv.id}
                          onClick={() => openEditInvoice(inv)}
                          className={`bg-white border border-[#EAECEF] rounded-3xl p-5 space-y-4 transition ${canEditInv ? 'cursor-pointer hover:border-[#4F46E5]/50' : ''}`}
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <div className="font-semibold text-[#111111]">{inv.customerName}</div>
                              <div className="text-xs text-[#6B7280] tabular-nums mt-0.5">{inv.id} · {inv.date}</div>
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
                              <div className={`text-sm font-semibold tabular-nums ${due === 0 ? 'text-[#059669]' : 'text-[#D97706]'}`}>{formatINR(due)}</div>
                            </div>
                          </div>
                          <div className="flex items-center justify-between pt-1">
                            <span className="px-2.5 py-1 rounded-full bg-[#EEF0FF] text-[#4F46E5] text-xs font-medium">
                              {inv.status}
                            </span>
                            <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
                              {canEditInv && (
                                <button
                                  onClick={() => openEditInvoice(inv)}
                                  className="px-3 py-2 rounded-full bg-[#EEF0FF] text-[#4F46E5] text-xs font-medium inline-flex items-center gap-1 hover:bg-[#E0E7FF] transition"
                                >
                                  <Pencil className="w-3.5 h-3.5" />
                                  Edit
                                </button>
                              )}
                              <a
                                href={getWaLink(inv.customerPhone, `Namaste ${inv.customerName}, your Sattika invoice ${inv.id} is ${formatINR(inv.total)}. Balance due: ${formatINR(due)}. UPI: ${upiId}`)}
                                target="_blank"
                                rel="noreferrer"
                                className="px-3.5 py-2 rounded-full bg-[#ECFDF5] text-[#059669] text-xs font-medium inline-flex items-center gap-1.5 hover:bg-[#D1FAE5] transition"
                              >
                                <MessageCircle className="w-3.5 h-3.5" />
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

            {tab === 'credits' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {invoices.filter((i) => i.total > i.paid).map((inv) => {
                  const due = inv.total - inv.paid;
                  return (
                    <div key={inv.id} className="bg-white border border-[#EAECEF] rounded-3xl p-5 space-y-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="font-semibold text-[#111111]">{inv.customerName}</div>
                          <div className="text-xs text-[#6B7280] tabular-nums">{inv.id} · Due {inv.dueDate}</div>
                        </div>
                        <span className="px-3 py-1 rounded-full bg-[#FFF7ED] text-[#D97706] text-xs font-semibold tabular-nums">
                          {formatINR(due)} due
                        </span>
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleMarkPaid(inv.id)}
                          className="flex-1 h-10 rounded-full bg-[#059669] text-white text-xs font-medium hover:bg-[#047857] transition"
                        >
                          Mark paid
                        </button>
                        <a
                          href={getWaLink(inv.customerPhone, `Namaste ${inv.customerName}, gentle reminder from Sattika for pending balance ${formatINR(due)} on ${inv.id}. UPI: ${upiId}`)}
                          target="_blank"
                          rel="noreferrer"
                          className="flex-1 h-10 rounded-full bg-[#ECFDF5] text-[#059669] text-xs font-medium flex items-center justify-center gap-1.5 hover:bg-[#D1FAE5] transition"
                        >
                          <MessageCircle className="w-3.5 h-3.5" />
                          {t.reminder}
                        </a>
                      </div>
                    </div>
                  );
                })}
                {invoices.filter((i) => i.total > i.paid).length === 0 && (
                  <div className="col-span-full bg-[#F5F6F8] rounded-3xl p-8 text-center text-sm text-[#6B7280]">
                    No pending credit balances.
                  </div>
                )}
              </div>
            )}

            {tab === 'tasks' && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
                {invoices.map((inv) => (
                  <div key={inv.id} className="bg-white border border-[#EAECEF] rounded-3xl p-5 space-y-3">
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="font-semibold text-[#111111]">{inv.customerName}</div>
                        <div className="text-xs text-[#6B7280] tabular-nums">{inv.id} · {inv.items[0]?.name}</div>
                      </div>
                      <span className="px-2.5 py-1 rounded-full bg-[#EEF0FF] text-[#4F46E5] text-[11px] font-medium">{inv.status}</span>
                    </div>
                    <select
                      value={inv.status}
                      onChange={(e) => handleStatusChange(inv.id, e.target.value)}
                      className="w-full h-11 px-3 rounded-xl bg-[#F5F6F8] text-sm text-[#111111] border-0"
                    >
                      {TASK_STAGES.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </div>
                ))}
              </div>
            )}

            {tab === 'customers' && (
              <div className="space-y-4">
                <div className="flex justify-end">
                  <button
                    onClick={openNewCustomer}
                    className="h-10 px-4 rounded-full bg-[#111111] text-white text-xs font-medium inline-flex items-center gap-1.5 hover:bg-[#262626] transition"
                  >
                    <Plus className="w-4 h-4 text-[#A5B4FC]" />
                    {t.addCustomer}
                  </button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                  {customers.map((c) => (
                    <div
                      key={c.id}
                      onClick={() => openEditCustomer(c)}
                      className="bg-white border border-[#EAECEF] hover:border-[#4F46E5]/50 rounded-3xl p-5 space-y-3 cursor-pointer transition"
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="font-semibold text-[#111111]">{c.name}</div>
                          <div className="text-xs text-[#6B7280] tabular-nums">{c.phone} · {c.city}</div>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="px-2.5 py-1 rounded-full bg-[#EEF0FF] text-[#4F46E5] text-xs font-medium">{c.type}</span>
                          <Pencil className="w-3.5 h-3.5 text-[#6B7280]" />
                        </div>
                      </div>
                      <div className="grid grid-cols-3 gap-2">
                        <div className="bg-[#F5F6F8] rounded-xl p-2.5">
                          <div className="text-[10px] text-[#6B7280]">Bust</div>
                          <div className="text-sm font-semibold tabular-nums">{c.measurements.bust || '-'} {c.measurements.unit}</div>
                        </div>
                        <div className="bg-[#F5F6F8] rounded-xl p-2.5">
                          <div className="text-[10px] text-[#6B7280]">Waist</div>
                          <div className="text-sm font-semibold tabular-nums">{c.measurements.waist || '-'} {c.measurements.unit}</div>
                        </div>
                        <div className="bg-[#F5F6F8] rounded-xl p-2.5">
                          <div className="text-[10px] text-[#6B7280]">Lehenga</div>
                          <div className="text-sm font-semibold tabular-nums">{c.measurements.lehengaLength || '-'} {c.measurements.unit}</div>
                        </div>
                      </div>
                      <div className="text-[11px] text-[#9CA3AF]">Tap card to edit profile & measurements</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {tab === 'products' && (
              <div className="space-y-4">
                <div className="flex justify-end">
                  <button
                    onClick={() => setShowAddProduct(true)}
                    className="h-10 px-4 rounded-full bg-[#111111] text-white text-xs font-medium inline-flex items-center gap-1.5"
                  >
                    <Plus className="w-4 h-4 text-[#A5B4FC]" />
                    {t.addProduct}
                  </button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                  {products.map((p) => (
                    <div key={p.id} className="bg-white border border-[#EAECEF] rounded-2xl p-4 flex items-center justify-between">
                      <div>
                        <div className="text-sm font-semibold text-[#111111]">{p.name}</div>
                        <span className={`inline-block mt-1 px-2 py-0.5 rounded-full text-[11px] font-medium capitalize ${p.type === 'fixed' ? 'bg-[#ECFDF5] text-[#059669]' : 'bg-[#EEF0FF] text-[#4F46E5]'}`}>
                          {p.type} pricing
                        </span>
                      </div>
                      <div className="text-sm font-semibold text-[#111111] tabular-nums">{formatINR(p.price)}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {tab === 'expenses' && (
              <div className="space-y-4">
                <div className="flex justify-end">
                  <button
                    onClick={() => setShowAddExpense(true)}
                    className="h-10 px-4 rounded-full bg-[#111111] text-white text-xs font-medium inline-flex items-center gap-1.5"
                  >
                    <Plus className="w-4 h-4 text-[#FCD34D]" />
                    {t.addExpense}
                  </button>
                </div>
                <div className="space-y-2.5">
                  {expenses.map((e) => (
                    <div key={e.id} className="bg-white border border-[#EAECEF] rounded-2xl p-4 flex items-center justify-between">
                      <div>
                        <div className="text-sm font-medium text-[#111111]">{e.title}</div>
                        <div className="text-xs text-[#6B7280] tabular-nums">{e.date} · {e.by}</div>
                      </div>
                      <div className="text-sm font-semibold text-[#B91C1C] tabular-nums">-{formatINR(e.amount)}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {tab === 'settings' && isAdmin && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 max-w-4xl">
                {/* Store & Billing Config */}
                <div className="bg-white border border-[#EAECEF] rounded-3xl p-5 space-y-4">
                  <div className="font-semibold text-[#111111]">Store & payments</div>
                  <div>
                    <label className="block text-xs text-[#6B7280] mb-1.5">Store name</label>
                    <input value={storeName} onChange={(e) => setStoreName(e.target.value)} className="w-full h-11 px-3.5 rounded-xl bg-[#F5F6F8] text-sm" />
                  </div>
                  <div>
                    <label className="block text-xs text-[#6B7280] mb-1.5">Business UPI ID</label>
                    <input value={upiId} onChange={(e) => setUpiId(e.target.value)} className="w-full h-11 px-3.5 rounded-xl bg-[#F5F6F8] text-sm" />
                  </div>
                  <label className="flex items-center justify-between py-1 cursor-pointer">
                    <div>
                      <div className="text-sm text-[#111111]">Enable GST (5%)</div>
                      <div className="text-xs text-[#6B7280]">Add tax calculation on new invoices</div>
                    </div>
                    <input type="checkbox" checked={gstEnabled} onChange={(e) => setGstEnabled(e.target.checked)} className="w-5 h-5 accent-[#4F46E5]" />
                  </label>
                </div>

                {/* Role Permissions */}
                <div className="bg-white border border-[#EAECEF] rounded-3xl p-5 space-y-4">
                  <div className="flex items-center gap-2 font-semibold text-[#111111]">
                    <Shield className="w-4 h-4 text-[#4F46E5]" />
                    Employee permissions
                  </div>
                  <label className="flex items-center justify-between py-1 cursor-pointer">
                    <span className="text-sm text-[#111111]">View total sales & credit stats</span>
                    <input
                      type="checkbox"
                      checked={permissions.canSeeTotals}
                      onChange={(e) => setPermissions({ ...permissions, canSeeTotals: e.target.checked })}
                      className="w-5 h-5 accent-[#4F46E5]"
                    />
                  </label>
                  <label className="flex items-center justify-between py-1 cursor-pointer">
                    <span className="text-sm text-[#111111]">Edit existing invoices</span>
                    <input
                      type="checkbox"
                      checked={permissions.canEditInvoices}
                      onChange={(e) => setPermissions({ ...permissions, canEditInvoices: e.target.checked })}
                      className="w-5 h-5 accent-[#4F46E5]"
                    />
                  </label>
                  <label className="flex items-center justify-between py-1 cursor-pointer">
                    <span className="text-sm text-[#111111]">Delete customers</span>
                    <input
                      type="checkbox"
                      checked={permissions.canDeleteCustomers}
                      onChange={(e) => setPermissions({ ...permissions, canDeleteCustomers: e.target.checked })}
                      className="w-5 h-5 accent-[#4F46E5]"
                    />
                  </label>
                </div>

                {/* User Management */}
                <div className="lg:col-span-2 bg-white border border-[#EAECEF] rounded-3xl p-5 space-y-4">
                  <div className="flex items-center gap-2 font-semibold text-[#111111]">
                    <UserPlus className="w-4 h-4 text-[#059669]" />
                    Manage users
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5">
                    <input
                      value={newUserName}
                      onChange={(e) => setNewUserName(e.target.value)}
                      placeholder="Full name"
                      className="sm:col-span-4 h-11 px-3.5 rounded-xl bg-[#F5F6F8] text-sm"
                    />
                    <input
                      value={newUserEmail}
                      onChange={(e) => setNewUserEmail(e.target.value)}
                      placeholder="Email address"
                      className="sm:col-span-4 h-11 px-3.5 rounded-xl bg-[#F5F6F8] text-sm"
                    />
                    <select
                      value={newUserRole}
                      onChange={(e) => setNewUserRole(e.target.value)}
                      className="sm:col-span-2 h-11 px-3 rounded-xl bg-[#F5F6F8] text-sm"
                    >
                      <option value="employee">Employee</option>
                      <option value="admin">Admin</option>
                    </select>
                    <button
                      onClick={handleAddUser}
                      className="sm:col-span-2 h-11 rounded-full bg-[#111111] text-white text-xs font-medium hover:bg-[#262626] transition"
                    >
                      Add user
                    </button>
                  </div>
                  <div className="divide-y divide-[#EAECEF]">
                    {users.map((u) => (
                      <div key={u.id} className="py-3 flex items-center justify-between gap-3">
                        <div>
                          <div className="text-sm font-medium text-[#111111]">{u.name}</div>
                          <div className="text-xs text-[#6B7280]">{u.email}</div>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className={`px-2.5 py-1 rounded-full text-xs font-medium capitalize ${u.role === 'admin' ? 'bg-[#EEF0FF] text-[#4F46E5]' : 'bg-[#ECFDF5] text-[#059669]'}`}>
                            {u.role}
                          </span>
                          {users.length > 1 && (
                            <button
                              onClick={() => handleRemoveUser(u.id)}
                              className="p-2 rounded-full text-[#B91C1C] hover:bg-[#FEF2F2] transition"
                              aria-label="Remove user"
                            >
                              <Trash2 className="w-4 h-4" />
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
      <nav className="md:hidden fixed bottom-4 left-4 right-4 z-30 flex justify-center pointer-events-none">
        <div className="pointer-events-auto bg-white/95 backdrop-blur border border-[#EAECEF] shadow-lg rounded-full p-1.5 flex items-center gap-1">
          {[
            { id: 'home', label: t.home, icon: Home },
            { id: 'invoices', label: t.invoices, icon: FileText },
            { id: 'customers', label: t.customers, icon: Users },
            { id: 'tasks', label: t.tasks, icon: CheckSquare },
            { id: 'more', label: 'More', icon: MoreHorizontal }
          ].map((item) => {
            const Icon = item.icon;
            const active = item.id === 'more' ? mobileMoreOpen : tab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  if (item.id === 'more') setMobileMoreOpen(!mobileMoreOpen);
                  else {
                    setTab(item.id);
                    setMobileMoreOpen(false);
                  }
                }}
                className={`h-10 px-3 rounded-full flex items-center gap-1.5 text-xs font-medium transition ${
                  active ? 'bg-[#111111] text-white' : 'text-[#6B7280]'
                }`}
              >
                <Icon className="w-4 h-4" />
                {active && <span>{item.label}</span>}
              </button>
            );
          })}
        </div>
      </nav>

      {/* Mobile More Menu Sheet */}
      {mobileMoreOpen && (
        <div className="md:hidden fixed inset-0 bg-black/25 z-40 flex items-end" onClick={() => setMobileMoreOpen(false)}>
          <div className="w-full bg-white rounded-t-3xl p-4 pb-24 space-y-1.5" onClick={(e) => e.stopPropagation()}>
            <button onClick={() => { setTab('credits'); setMobileMoreOpen(false); }} className="w-full text-left px-4 py-3 rounded-2xl hover:bg-[#F5F6F8] text-sm font-medium">{t.credits}</button>
            <button onClick={() => { setTab('products'); setMobileMoreOpen(false); }} className="w-full text-left px-4 py-3 rounded-2xl hover:bg-[#F5F6F8] text-sm font-medium">{t.products}</button>
            <button onClick={() => { setTab('expenses'); setMobileMoreOpen(false); }} className="w-full text-left px-4 py-3 rounded-2xl hover:bg-[#F5F6F8] text-sm font-medium">{t.expenses}</button>
            {isAdmin && <button onClick={() => { setTab('settings'); setMobileMoreOpen(false); }} className="w-full text-left px-4 py-3 rounded-2xl hover:bg-[#EEF0FF] text-[#4F46E5] text-sm font-medium">{t.settings}</button>}
            <button onClick={() => setRole(null)} className="w-full text-left px-4 py-3 rounded-2xl hover:bg-[#FEF2F2] text-[#B91C1C] text-sm font-medium">{t.logout}</button>
          </div>
        </div>
      )}

      {/* Full-Screen Create / Edit Invoice */}
      {showInvoiceEditor && (
        <div className="fixed inset-0 bg-[#F2F3F5] z-50 flex flex-col overflow-y-auto">
          <div className="bg-white border-b border-[#EAECEF] px-4 md:px-6 h-16 flex items-center justify-between sticky top-0">
            <button onClick={() => setShowInvoiceEditor(false)} className="inline-flex items-center gap-1.5 text-sm font-medium text-[#111111]">
              <ArrowLeft className="w-4 h-4" />
              {t.back}
            </button>
            <span className="font-semibold text-[#111111]">{editingInvoiceId ? `${t.editInvoice} (${editingInvoiceId})` : t.createInvoice}</span>
            <div className="flex items-center gap-2">
              {editingInvoiceId && isAdmin && (
                <button
                  onClick={() => handleDeleteInvoice(editingInvoiceId)}
                  className="h-9 px-3 rounded-full bg-[#FEF2F2] text-[#B91C1C] text-xs font-medium inline-flex items-center gap-1"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">{t.delete}</span>
                </button>
              )}
              <button onClick={handleSaveInvoice} className="h-9 px-4 rounded-full bg-[#059669] text-white text-xs font-medium hover:bg-[#047857] transition">
                {t.save}
              </button>
            </div>
          </div>
          <div className="p-4 md:p-6 max-w-2xl w-full mx-auto space-y-4">
            <div className="bg-white border border-[#EAECEF] rounded-3xl p-5 space-y-3">
              <div className="text-xs font-semibold text-[#6B7280]">1. Customer & due date</div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <select value={invCustomerId} onChange={(e) => setInvCustomerId(e.target.value)} className="w-full h-11 px-3 rounded-xl bg-[#F5F6F8] text-sm">
                  {customers.map((c) => <option key={c.id} value={c.id}>{c.name} ({c.phone})</option>)}
                </select>
                <input type="date" value={invDueDate} onChange={(e) => setInvDueDate(e.target.value)} className="w-full h-11 px-3 rounded-xl bg-[#F5F6F8] text-sm tabular-nums" />
              </div>
            </div>
            <div className="bg-white border border-[#EAECEF] rounded-3xl p-5 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[#6B7280]">2. Items & handwork</span>
                <button onClick={() => setInvItems([...invItems, { name: 'Custom handwork', qty: 1, price: 0 }])} className="text-xs font-medium text-[#4F46E5]">+ Add row</button>
              </div>
              {invItems.map((item, idx) => (
                <div key={idx} className="grid grid-cols-12 gap-2 items-center">
                  <input value={item.name} onChange={(e) => { const n = [...invItems]; n[idx].name = e.target.value; setInvItems(n); }} className="col-span-6 h-11 px-3 rounded-xl bg-[#F5F6F8] text-sm" placeholder="Item" />
                  <input type="number" value={item.qty} onChange={(e) => { const n = [...invItems]; n[idx].qty = e.target.value; setInvItems(n); }} className="col-span-2 h-11 px-2 rounded-xl bg-[#F5F6F8] text-sm tabular-nums" />
                  <input type="number" value={item.price} onChange={(e) => { const n = [...invItems]; n[idx].price = e.target.value; setInvItems(n); }} className="col-span-3 h-11 px-3 rounded-xl bg-[#F5F6F8] text-sm tabular-nums" placeholder="₹" />
                  <button
                    onClick={() => setInvItems(invItems.length > 1 ? invItems.filter((_, i) => i !== idx) : invItems)}
                    className="col-span-1 flex justify-center text-[#9CA3AF] hover:text-[#B91C1C]"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
            <div className="bg-white border border-[#EAECEF] rounded-3xl p-5 space-y-4">
              <div className="text-xs font-semibold text-[#6B7280]">3. Payment & UPI</div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input type="number" value={invPaid} onChange={(e) => setInvPaid(e.target.value)} placeholder="Paid / Advance (₹)" className="h-11 px-3 rounded-xl bg-[#F5F6F8] text-sm tabular-nums" />
                <select value={invMode} onChange={(e) => setInvMode(e.target.value)} className="h-11 px-3 rounded-xl bg-[#F5F6F8] text-sm">
                  <option value="UPI">UPI</option>
                  <option value="Cash">Cash</option>
                  <option value="UPI + Cash">UPI + Cash</option>
                </select>
              </div>
              <div className="bg-[#F5F6F8] rounded-2xl p-4 flex items-center justify-between">
                <div>
                  <div className="text-xs text-[#6B7280]">Total {gstEnabled ? '(incl. 5% GST)' : '(Non-GST)'}</div>
                  <div className="text-xl font-semibold text-[#111111] tabular-nums">{formatINR(invTotal)}</div>
                  <div className={`text-xs font-medium tabular-nums ${invDue === 0 ? 'text-[#059669]' : 'text-[#D97706]'}`}>Due: {formatINR(invDue)}</div>
                </div>
                <div className="text-center">
                  <div className="w-14 h-14 bg-white rounded-xl border border-[#EAECEF] flex items-center justify-center">
                    <QrCode className="w-8 h-8 text-[#111111]" />
                  </div>
                  <div className="text-[10px] text-[#6B7280] mt-1">{upiId}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 2-Step Add / Edit Customer Modal */}
      {showCustomerModal && (
        <div className="fixed inset-0 bg-black/30 z-50 flex items-center justify-center p-4">
          <div className="w-full max-w-2xl bg-white rounded-3xl max-h-[92vh] overflow-y-auto">
            <div className="px-5 py-4 border-b border-[#EAECEF] flex items-center justify-between sticky top-0 bg-white">
              <div className="font-semibold text-[#111111]">
                {custStep === 1 ? (custForm.id ? 'Step 1: Edit details' : 'Step 1: Customer details') : 'Step 2: Body measurements'}
              </div>
              <div className="flex items-center gap-2">
                {custForm.id && (isAdmin || permissions.canDeleteCustomers) && (
                  <button onClick={() => handleDeleteCustomer(custForm.id)} className="p-2 rounded-full text-[#B91C1C] hover:bg-[#FEF2F2]">
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
                <button onClick={() => setShowCustomerModal(false)}><X className="w-5 h-5 text-[#6B7280]" /></button>
              </div>
            </div>
            <div className="p-5">
              {custStep === 1 ? (
                <div className="space-y-3">
                  <input value={custForm.name} onChange={(e) => setCustForm({ ...custForm, name: e.target.value })} placeholder="Full name *" className="w-full h-11 px-3.5 rounded-xl bg-[#F5F6F8] text-sm" />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input value={custForm.phone} onChange={(e) => setCustForm({ ...custForm, phone: e.target.value })} placeholder="WhatsApp phone *" className="w-full h-11 px-3.5 rounded-xl bg-[#F5F6F8] text-sm" />
                    <input value={custForm.city} onChange={(e) => setCustForm({ ...custForm, city: e.target.value })} placeholder="City" className="w-full h-11 px-3.5 rounded-xl bg-[#F5F6F8] text-sm" />
                  </div>
                  <select value={custForm.type} onChange={(e) => setCustForm({ ...custForm, type: e.target.value })} className="w-full h-11 px-3.5 rounded-xl bg-[#F5F6F8] text-sm">
                    <option value="Regular">Regular</option>
                    <option value="Bridal">Bridal</option>
                    <option value="VIP">VIP</option>
                  </select>
                  <textarea value={custForm.notes} onChange={(e) => setCustForm({ ...custForm, notes: e.target.value })} placeholder="Fit notes..." rows={2} className="w-full p-3.5 rounded-xl bg-[#F5F6F8] text-sm" />
                  <button onClick={() => setCustStep(2)} className="w-full h-11 rounded-full bg-[#111111] text-white text-sm font-medium mt-2">
                    {t.nextMeasurements}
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
                          onClick={() => setCustForm({ ...custForm, unit: custForm.unit === 'in' ? 'cm' : 'in' })}
                          className="px-3 py-1 rounded-full bg-[#EEF0FF] text-[#4F46E5] text-xs font-medium"
                        >
                          {custForm.unit}
                        </button>
                      </div>
                      <div className="grid grid-cols-2 gap-2.5">
                        {activeZone === 'upper' && (
                          <>
                            <input value={custForm.blouseLength} onChange={(e) => setCustForm({ ...custForm, blouseLength: e.target.value })} placeholder={`Blouse length (${custForm.unit})`} className="h-11 px-3 rounded-xl bg-[#F5F6F8] text-sm tabular-nums" />
                            <input value={custForm.bust} onChange={(e) => setCustForm({ ...custForm, bust: e.target.value })} placeholder={`Bust (${custForm.unit})`} className="h-11 px-3 rounded-xl bg-[#F5F6F8] text-sm tabular-nums" />
                            <input value={custForm.waist} onChange={(e) => setCustForm({ ...custForm, waist: e.target.value })} placeholder={`Waist (${custForm.unit})`} className="h-11 px-3 rounded-xl bg-[#F5F6F8] text-sm tabular-nums" />
                            <input value={custForm.shoulder} onChange={(e) => setCustForm({ ...custForm, shoulder: e.target.value })} placeholder={`Shoulder (${custForm.unit})`} className="h-11 px-3 rounded-xl bg-[#F5F6F8] text-sm tabular-nums" />
                            <input value={custForm.frontNeck} onChange={(e) => setCustForm({ ...custForm, frontNeck: e.target.value })} placeholder={`Front neck (${custForm.unit})`} className="h-11 px-3 rounded-xl bg-[#F5F6F8] text-sm tabular-nums" />
                            <input value={custForm.backNeck} onChange={(e) => setCustForm({ ...custForm, backNeck: e.target.value })} placeholder={`Back neck (${custForm.unit})`} className="h-11 px-3 rounded-xl bg-[#F5F6F8] text-sm tabular-nums" />
                          </>
                        )}
                        {activeZone === 'arms' && (
                          <>
                            <input value={custForm.armhole} onChange={(e) => setCustForm({ ...custForm, armhole: e.target.value })} placeholder={`Armhole (${custForm.unit})`} className="col-span-2 h-11 px-3 rounded-xl bg-[#F5F6F8] text-sm tabular-nums" />
                            <input value={custForm.sleeveLength} onChange={(e) => setCustForm({ ...custForm, sleeveLength: e.target.value })} placeholder={`Sleeve length (${custForm.unit})`} className="h-11 px-3 rounded-xl bg-[#F5F6F8] text-sm tabular-nums" />
                            <input value={custForm.sleeveRound} onChange={(e) => setCustForm({ ...custForm, sleeveRound: e.target.value })} placeholder={`Sleeve round (${custForm.unit})`} className="h-11 px-3 rounded-xl bg-[#F5F6F8] text-sm tabular-nums" />
                          </>
                        )}
                        {activeZone === 'bottom' && (
                          <>
                            <input value={custForm.lehengaLength} onChange={(e) => setCustForm({ ...custForm, lehengaLength: e.target.value })} placeholder={`Lehenga length (${custForm.unit})`} className="col-span-2 h-11 px-3 rounded-xl bg-[#F5F6F8] text-sm tabular-nums" />
                            <input value={custForm.lehengaWaist} onChange={(e) => setCustForm({ ...custForm, lehengaWaist: e.target.value })} placeholder={`Lehenga waist (${custForm.unit})`} className="h-11 px-3 rounded-xl bg-[#F5F6F8] text-sm tabular-nums" />
                            <input value={custForm.hip} onChange={(e) => setCustForm({ ...custForm, hip: e.target.value })} placeholder={`Hip (${custForm.unit})`} className="h-11 px-3 rounded-xl bg-[#F5F6F8] text-sm tabular-nums" />
                          </>
                        )}
                      </div>
                    </div>
                    <div className="flex gap-2 pt-3">
                      <button onClick={() => setCustStep(1)} className="flex-1 h-11 rounded-full bg-[#F5F6F8] text-[#111111] text-sm font-medium">{t.back}</button>
                      <button onClick={handleSaveCustomer} className="flex-1 h-11 rounded-full bg-[#059669] text-white text-sm font-medium hover:bg-[#047857] transition">{t.save}</button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Add Expense Modal */}
      {showAddExpense && (
        <div className="fixed inset-0 bg-black/30 z-50 flex items-center justify-center p-4">
          <div className="w-full max-w-sm bg-white rounded-3xl p-5 space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-semibold text-[#111111]">{t.addExpense}</span>
              <button onClick={() => setShowAddExpense(false)}><X className="w-5 h-5 text-[#6B7280]" /></button>
            </div>
            <input value={expTitle} onChange={(e) => setExpTitle(e.target.value)} placeholder="Description" className="w-full h-11 px-3.5 rounded-xl bg-[#F5F6F8] text-sm" />
            <input type="number" value={expAmount} onChange={(e) => setExpAmount(e.target.value)} placeholder="Amount (₹)" className="w-full h-11 px-3.5 rounded-xl bg-[#F5F6F8] text-sm tabular-nums" />
            <button onClick={handleAddExpense} className="w-full h-11 rounded-full bg-[#059669] text-white text-sm font-medium">{t.save}</button>
          </div>
        </div>
      )}

      {/* Add Product Modal */}
      {showAddProduct && (
        <div className="fixed inset-0 bg-black/30 z-50 flex items-center justify-center p-4">
          <div className="w-full max-w-sm bg-white rounded-3xl p-5 space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-semibold text-[#111111]">{t.addProduct}</span>
              <button onClick={() => setShowAddProduct(false)}><X className="w-5 h-5 text-[#6B7280]" /></button>
            </div>
            <input value={prodName} onChange={(e) => setProdName(e.target.value)} placeholder="Product or service name" className="w-full h-11 px-3.5 rounded-xl bg-[#F5F6F8] text-sm" />
            <select value={prodType} onChange={(e) => setProdType(e.target.value)} className="w-full h-11 px-3.5 rounded-xl bg-[#F5F6F8] text-sm">
              <option value="fixed">Fixed price</option>
              <option value="variable">Variable / Custom handwork</option>
            </select>
            <input type="number" value={prodPrice} onChange={(e) => setProdPrice(e.target.value)} placeholder="Default price (₹)" className="w-full h-11 px-3.5 rounded-xl bg-[#F5F6F8] text-sm tabular-nums" />
            <button onClick={handleAddProduct} className="w-full h-11 rounded-full bg-[#059669] text-white text-sm font-medium">{t.save}</button>
          </div>
        </div>
      )}
    </div>
  );
}
