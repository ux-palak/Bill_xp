import React, { useState, useMemo } from 'react';
import {
  LayoutDashboard,
  FileText,
  CreditCard,
  CheckSquare,
  Users,
  ShoppingBag,
  Receipt,
  Settings,
  Plus,
  ChevronDown,
  Search,
  Globe,
  MessageCircle,
  QrCode,
  X,
  ArrowLeft,
  Check,
  Ruler,
  LogOut,
  MoreHorizontal,
  Shield
} from 'lucide-react';

const TRANSLATIONS = {
  en: {
    brand: 'Sattika',
    tagline: 'Handloom & Bespoke Studio',
    dashboard: 'Home',
    invoices: 'Invoices',
    credits: 'Credits',
    tasks: 'Tasks',
    customers: 'Customers',
    products: 'Products',
    expenses: 'Expenses',
    settings: 'Settings',
    more: 'More',
    createInvoice: 'Create invoice',
    addCustomer: 'Add customer',
    addExpense: 'Add expense',
    addProduct: 'Add product',
    totalSales: 'Total sales',
    cashCollected: 'Cash & UPI collected',
    pendingCredit: 'Pending credit',
    activeTasks: 'Active handwork orders',
    recentInvoices: 'Recent invoices',
    admin: 'Admin',
    employee: 'Employee',
    searchPlaceholder: 'Search customer, phone, or invoice...',
    partial: 'Partial',
    paid: 'Paid',
    unpaid: 'Unpaid',
    save: 'Save',
    cancel: 'Cancel',
    nextStep: 'Next: Measurements',
    back: 'Back',
    logout: 'Switch role / Sign out',
    whatsappBill: 'Send WhatsApp bill',
    whatsappReminder: 'Send reminder',
    recordPayment: 'Record payment'
  },
  gu: {
    brand: 'સાત્વિકા',
    tagline: 'હેન્ડલૂમ અને બિસ્પોક સ્ટુડિયો',
    dashboard: 'હોમ',
    invoices: 'બિલ',
    credits: 'બાકી રકમ',
    tasks: 'કામકાજ',
    customers: 'ગ્રાહકો',
    products: 'પ્રોડક્ટ્સ',
    expenses: 'ખર્ચ',
    settings: 'સેટિંગ્સ',
    more: 'વધુ',
    createInvoice: 'નવું બિલ બનાવો',
    addCustomer: 'ગ્રાહક ઉમેરો',
    addExpense: 'ખર્ચ ઉમેરો',
    addProduct: 'પ્રોડક્ટ ઉમેરો',
    totalSales: 'કુલ વેચાણ',
    cashCollected: 'મળેલ રકમ',
    pendingCredit: 'બાકી લેણું',
    activeTasks: 'ચાલુ હેન્ડવર્ક ઓર્ડર',
    recentInvoices: 'તાજેતરના બિલ',
    admin: 'એડમિન',
    employee: 'સ્ટાફ',
    searchPlaceholder: 'ગ્રાહક, ફોન અથવા બિલ નંબર શોધો...',
    partial: 'અડધું ચૂકવેલ',
    paid: 'ચૂકવેલ',
    unpaid: 'બાકી',
    save: 'સેવ કરો',
    cancel: 'રદ કરો',
    nextStep: 'આગળ: માપ',
    back: 'પાછળ',
    logout: 'રોલ બદલો / લોગ આઉટ',
    whatsappBill: 'WhatsApp બિલ મોકલો',
    whatsappReminder: 'રિમાઇન્ડર મોકલો',
    recordPayment: 'પેમેન્ટ ઉમેરો'
  }
};

const INITIAL_CUSTOMERS = [
  {
    id: 'C1',
    name: 'Priya Desai',
    phone: '9825012345',
    altPhone: '',
    city: 'Surat',
    type: 'Bridal',
    notes: 'Prefers deep back neck with tassel tie.',
    measurements: {
      unit: 'in',
      updatedAt: '12 Dec 2026',
      blouseLength: '14.5',
      bust: '36',
      waist: '30',
      shoulder: '14',
      sleeveLength: '10.5',
      lehengaLength: '42',
      lehengaWaist: '31',
      hip: '39'
    }
  },
  {
    id: 'C2',
    name: 'Meera Shah',
    phone: '9879045678',
    altPhone: '9879045600',
    city: 'Ahmedabad',
    type: 'Regular',
    notes: 'Likes pure cotton handloom lining.',
    measurements: {
      unit: 'in',
      updatedAt: '05 Dec 2026',
      blouseLength: '15',
      bust: '38',
      waist: '32',
      shoulder: '14.5',
      sleeveLength: '11',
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

const SattikaLogo = ({ size = 40 }) => (
  <svg width={size} height={size} viewBox="0 0 120 120" className="shrink-0">
    <circle cx="60" cy="60" r="56" fill="#FFFFFF" stroke="#B91C1C" strokeWidth="4" />
    <circle cx="60" cy="60" r="48" fill="none" stroke="#B91C1C" strokeWidth="1.5" strokeDasharray="4 3" />
    <circle cx="60" cy="36" r="6" fill="#B91C1C" />
    <text x="60" y="72" textAnchor="middle" fontFamily="Georgia, serif" fontSize="22" fontWeight="700" fill="#191A1C" letterSpacing="1">SATTIKA</text>
    <text x="60" y="88" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="8" fontWeight="600" fill="#B91C1C" letterSpacing="2">HANDLOOM</text>
  </svg>
);

const StatusBadge = ({ label, tone = 'neutral' }) => {
  const styles = {
    success: 'bg-[#EAF5F0] text-[#268B68]',
    warning: 'bg-[#FBF1E4] text-[#C8873E]',
    danger: 'bg-[#FBECEC] text-[#C64E4E]',
    info: 'bg-[#EAF2FB] text-[#2874C8]',
    neutral: 'bg-[#F0F1F2] text-[#70747A]'
  };
  return (
    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${styles[tone] || styles.neutral}`}>
      {label}
    </span>
  );
};

export default function App() {
  const [role, setRole] = useState(null);
  const [lang, setLang] = useState('en');
  const [tab, setTab] = useState('dashboard');
  const [menuOpen, setMenuOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);

  const [customers, setCustomers] = useState(INITIAL_CUSTOMERS);
  const [products, setProducts] = useState(INITIAL_PRODUCTS);
  const [invoices, setInvoices] = useState(INITIAL_INVOICES);
  const [expenses, setExpenses] = useState(INITIAL_EXPENSES);

  const [upiId, setUpiId] = useState('sattika@icici');
  const [gstEnabled, setGstEnabled] = useState(false);
  const [empPermissions, setEmpPermissions] = useState({
    canSeeTotals: false,
    canEditInvoices: false,
    canDeleteCustomers: false
  });

  const [showCreateInvoice, setShowCreateInvoice] = useState(false);
  const [showAddCustomer, setShowAddCustomer] = useState(false);
  const [showAddExpense, setShowAddExpense] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Create invoice state
  const [invCustomerId, setInvCustomerId] = useState(INITIAL_CUSTOMERS[0].id);
  const [invItems, setInvItems] = useState([{ name: 'Handloom Silk Lehenga Set', qty: 1, price: 28500 }]);
  const [invPaid, setInvPaid] = useState('15000');
  const [invMode, setInvMode] = useState('UPI');

  // Add customer 2-step state
  const [custStep, setCustStep] = useState(1);
  const [newCust, setNewCust] = useState({
    name: '', phone: '', altPhone: '', city: 'Surat', type: 'Regular', notes: '',
    unit: 'in', blouseLength: '', bust: '', waist: '', shoulder: '', sleeveLength: '', lehengaLength: '', lehengaWaist: '', hip: ''
  });
  const [activeZone, setActiveZone] = useState('upper');

  // Add expense state
  const [expTitle, setExpTitle] = useState('');
  const [expAmount, setExpAmount] = useState('');

  const t = TRANSLATIONS[lang];
  const isAdmin = role === 'admin';

  const stats = useMemo(() => {
    const totalSales = invoices.reduce((s, i) => s + i.total, 0);
    const totalCollected = invoices.reduce((s, i) => s + i.paid, 0);
    const totalCredit = totalSales - totalCollected;
    const totalExpenses = expenses.reduce((s, e) => s + e.amount, 0);
    const activeTasks = invoices.filter((i) => i.status !== 'Delivered').length;
    return { totalSales, totalCollected, totalCredit, totalExpenses, activeTasks };
  }, [invoices, expenses]);

  const formatINR = (num) => `₹${Number(num || 0).toLocaleString('en-IN')}`;

  const getWaLink = (phone, message) => `https://wa.me/91${phone.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`;

  const handleSaveInvoice = () => {
    const cust = customers.find((c) => c.id === invCustomerId) || customers[0];
    const subtotal = invItems.reduce((s, item) => s + Number(item.qty || 1) * Number(item.price || 0), 0);
    const total = gstEnabled ? Math.round(subtotal * 1.05) : subtotal;
    const paid = Math.min(total, Math.max(0, Number(invPaid || 0)));
    const newInv = {
      id: `INV-${1044 + invoices.length}`,
      customerId: cust.id,
      customerName: cust.name,
      customerPhone: cust.phone,
      date: new Date().toISOString().slice(0, 10),
      items: invItems,
      total,
      paid,
      status: 'Measured',
      paymentMode: invMode
    };
    setInvoices([newInv, ...invoices]);
    setShowCreateInvoice(false);
    setTab('invoices');
  };

  const handleSaveCustomer = () => {
    if (!newCust.name || !newCust.phone) return;
    const created = {
      id: `C${customers.length + 1}`,
      name: newCust.name,
      phone: newCust.phone,
      altPhone: newCust.altPhone,
      city: newCust.city,
      type: newCust.type,
      notes: newCust.notes,
      measurements: {
        unit: newCust.unit,
        updatedAt: 'Today',
        blouseLength: newCust.blouseLength,
        bust: newCust.bust,
        waist: newCust.waist,
        shoulder: newCust.shoulder,
        sleeveLength: newCust.sleeveLength,
        lehengaLength: newCust.lehengaLength,
        lehengaWaist: newCust.lehengaWaist,
        hip: newCust.hip
      }
    };
    setCustomers([created, ...customers]);
    setShowAddCustomer(false);
    setCustStep(1);
    setNewCust({
      name: '', phone: '', altPhone: '', city: 'Surat', type: 'Regular', notes: '',
      unit: 'in', blouseLength: '', bust: '', waist: '', shoulder: '', sleeveLength: '', lehengaLength: '', lehengaWaist: '', hip: ''
    });
  };

  const handleRecordPayment = (invId, addAmount) => {
    setInvoices((prev) =>
      prev.map((inv) =>
        inv.id === invId
          ? { ...inv, paid: Math.min(inv.total, inv.paid + Number(addAmount || 0)) }
          : inv
      )
    );
  };

  const handleStatusChange = (invId, newStatus) => {
    setInvoices((prev) => prev.map((inv) => (inv.id === invId ? { ...inv, status: newStatus } : inv)));
  };

  const handleAddExpense = () => {
    if (!expTitle || !expAmount) return;
    setExpenses([
      {
        id: `E${expenses.length + 1}`,
        title: expTitle,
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

  if (!role) {
    return (
      <div className="min-h-screen bg-[#F5F6F7] flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-white border border-[#E7E8EA] rounded-2xl p-6 md:p-8">
          <div className="flex flex-col items-center text-center mb-6">
            <SattikaLogo size={76} />
            <h1 className="mt-4 text-2xl font-semibold text-[#191A1C]">{t.brand}</h1>
            <p className="text-sm text-[#70747A] mt-1">{t.tagline}</p>
          </div>
          <div className="flex justify-center mb-6">
            <button
              onClick={() => setLang(lang === 'en' ? 'gu' : 'en')}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-[#E7E8EA] bg-[#F8F8F8] text-sm font-medium text-[#191A1C]"
            >
              <Globe className="w-4 h-4 text-[#70747A]" />
              {lang === 'en' ? 'English · ગુજરાતી' : 'ગુજરાતી · English'}
            </button>
          </div>
          <div className="space-y-3">
            <button
              onClick={() => setRole('admin')}
              className="w-full min-h-[48px] bg-[#2874C8] text-white rounded-xl text-sm font-medium hover:opacity-95 transition"
            >
              Sign in as {t.admin}
            </button>
            <button
              onClick={() => setRole('employee')}
              className="w-full min-h-[48px] bg-white border border-[#E7E8EA] text-[#191A1C] rounded-xl text-sm font-medium hover:bg-[#F8F8F8] transition"
            >
              Sign in as {t.employee}
            </button>
          </div>
        </div>
      </div>
    );
  }

  const navItems = [
    { id: 'dashboard', label: t.dashboard, icon: LayoutDashboard },
    { id: 'invoices', label: t.invoices, icon: FileText },
    { id: 'credits', label: t.credits, icon: CreditCard, badge: invoices.filter((i) => i.total > i.paid).length },
    { id: 'tasks', label: t.tasks, icon: CheckSquare, badge: stats.activeTasks },
    { id: 'customers', label: t.customers, icon: Users },
    { id: 'products', label: t.products, icon: ShoppingBag },
    { id: 'expenses', label: t.expenses, icon: Receipt },
    ...(isAdmin ? [{ id: 'settings', label: t.settings, icon: Settings }] : [])
  ];

  const invSubtotal = invItems.reduce((s, item) => s + Number(item.qty || 1) * Number(item.price || 0), 0);
  const invTotal = gstEnabled ? Math.round(invSubtotal * 1.05) : invSubtotal;
  const invDue = Math.max(0, invTotal - Number(invPaid || 0));

  return (
    <div className="min-h-screen bg-[#F5F6F7] flex flex-col md:flex-row">
      {/* iPad & Desktop Sidebar */}
      <aside className="hidden md:flex md:flex-col md:w-60 lg:w-64 bg-white border-r border-[#E7E8EA] shrink-0 h-screen sticky top-0">
        <div className="p-5 flex items-center gap-3 border-b border-[#E7E8EA]">
          <SattikaLogo size={38} />
          <div>
            <div className="font-semibold text-[#191A1C] leading-tight">{t.brand}</div>
            <div className="text-xs text-[#70747A]">{isAdmin ? t.admin : t.employee}</div>
          </div>
        </div>
        <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setTab(item.id)}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium transition ${
                  active ? 'bg-[#EAF2FB] text-[#2874C8]' : 'text-[#70747A] hover:bg-[#F8F8F8] hover:text-[#191A1C]'
                }`}
              >
                <span className="flex items-center gap-3">
                  <Icon className="w-[18px] h-[18px]" strokeWidth={1.8} />
                  {item.label}
                </span>
                {item.badge > 0 && (
                  <span className={`text-xs px-2 py-0.5 rounded-full tabular-nums ${active ? 'bg-white text-[#2874C8]' : 'bg-[#F0F1F2] text-[#70747A]'}`}>
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
        <div className="p-3 border-t border-[#E7E8EA]">
          <button
            onClick={() => setRole(null)}
            className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium text-[#70747A] hover:bg-[#F8F8F8] hover:text-[#191A1C]"
          >
            <LogOut className="w-4 h-4" />
            {t.logout}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 pb-20 md:pb-0">
        {/* Top Header */}
        <header className="sticky top-0 z-20 bg-white border-b border-[#E7E8EA] px-4 md:px-6 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 md:hidden">
            <SattikaLogo size={32} />
            <span className="font-semibold text-[#191A1C]">{t.brand}</span>
          </div>
          <div className="hidden md:block">
            <h1 className="text-lg font-semibold text-[#191A1C] capitalize">
              {navItems.find((n) => n.id === tab)?.label}
            </h1>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setLang(lang === 'en' ? 'gu' : 'en')}
              className="min-h-[40px] px-3 rounded-lg border border-[#E7E8EA] bg-white text-xs font-medium text-[#191A1C] flex items-center gap-1.5"
            >
              <Globe className="w-3.5 h-3.5 text-[#70747A]" />
              {lang === 'en' ? 'EN' : 'ગુ'}
            </button>

            {/* Split Action Dropdown */}
            <div className="relative flex">
              <button
                onClick={() => setShowCreateInvoice(true)}
                className="min-h-[40px] px-3.5 bg-[#2874C8] text-white text-sm font-medium rounded-l-lg flex items-center gap-1.5 hover:opacity-95"
              >
                <Plus className="w-4 h-4" />
                <span className="hidden sm:inline">{t.createInvoice}</span>
                <span className="sm:hidden">Bill</span>
              </button>
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                className="min-h-[40px] px-2 bg-[#2874C8] text-white border-l border-white/25 rounded-r-lg hover:opacity-95"
                aria-label="More actions"
              >
                <ChevronDown className="w-4 h-4" />
              </button>
              {menuOpen && (
                <div className="absolute right-0 top-12 w-48 bg-white border border-[#E7E8EA] rounded-xl shadow-[0_8px_28px_rgba(16,24,40,0.12)] py-1.5 z-30">
                  <button
                    onClick={() => { setShowAddCustomer(true); setMenuOpen(false); }}
                    className="w-full text-left px-4 py-2.5 text-sm text-[#191A1C] hover:bg-[#F8F8F8]"
                  >
                    + {t.addCustomer}
                  </button>
                  <button
                    onClick={() => { setShowAddExpense(true); setMenuOpen(false); }}
                    className="w-full text-left px-4 py-2.5 text-sm text-[#191A1C] hover:bg-[#F8F8F8]"
                  >
                    + {t.addExpense}
                  </button>
                  <button
                    onClick={() => { setTab('products'); setMenuOpen(false); }}
                    className="w-full text-left px-4 py-2.5 text-sm text-[#191A1C] hover:bg-[#F8F8F8]"
                  >
                    + {t.addProduct}
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Page Body */}
        <main className="flex-1 p-4 md:p-6 lg:p-8 max-w-6xl w-full mx-auto space-y-5">
          {tab === 'dashboard' && (
            <>
              {(isAdmin || empPermissions.canSeeTotals) ? (
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="bg-white border border-[#E7E8EA] rounded-2xl p-4 md:p-5">
                    <div className="text-xs font-medium text-[#70747A]">{t.totalSales}</div>
                    <div className="mt-2 text-2xl md:text-3xl font-medium text-[#191A1C] tabular-nums">{formatINR(stats.totalSales)}</div>
                  </div>
                  <div className="bg-white border border-[#E7E8EA] rounded-2xl p-4 md:p-5">
                    <div className="text-xs font-medium text-[#70747A]">{t.cashCollected}</div>
                    <div className="mt-2 text-2xl md:text-3xl font-medium text-[#268B68] tabular-nums">{formatINR(stats.totalCollected)}</div>
                  </div>
                  <div className="bg-white border border-[#E7E8EA] rounded-2xl p-4 md:p-5">
                    <div className="text-xs font-medium text-[#70747A]">{t.pendingCredit}</div>
                    <div className="mt-2 text-2xl md:text-3xl font-medium text-[#C8873E] tabular-nums">{formatINR(stats.totalCredit)}</div>
                  </div>
                  <div className="bg-white border border-[#E7E8EA] rounded-2xl p-4 md:p-5">
                    <div className="text-xs font-medium text-[#70747A]">{t.activeTasks}</div>
                    <div className="mt-2 text-2xl md:text-3xl font-medium text-[#191A1C] tabular-nums">{stats.activeTasks}</div>
                  </div>
                </div>
              ) : (
                <div className="bg-white border border-[#E7E8EA] rounded-2xl p-5 flex items-center justify-between">
                  <div>
                    <div className="text-sm font-medium text-[#191A1C]">Staff workspace</div>
                    <div className="text-xs text-[#70747A] mt-0.5">Create invoices, add customer measurements, and log daily expenses.</div>
                  </div>
                  <StatusBadge label={`${stats.activeTasks} active orders`} tone="info" />
                </div>
              )}

              <div className="bg-white border border-[#E7E8EA] rounded-2xl p-4 md:p-5">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-base font-semibold text-[#191A1C]">{t.recentInvoices}</h2>
                  <button onClick={() => setTab('invoices')} className="text-sm font-medium text-[#2874C8]">View all</button>
                </div>
                <div className="divide-y divide-[#E7E8EA]">
                  {invoices.slice(0, 5).map((inv) => {
                    const due = inv.total - inv.paid;
                    return (
                      <div key={inv.id} className="py-3.5 flex items-center justify-between gap-3">
                        <div>
                          <div className="text-sm font-medium text-[#191A1C]">{inv.customerName}</div>
                          <div className="text-xs text-[#70747A] mt-0.5 tabular-nums">{inv.id} · {inv.date}</div>
                        </div>
                        <div className="text-right">
                          <div className="text-sm font-medium text-[#191A1C] tabular-nums">{formatINR(inv.total)}</div>
                          <div className="mt-1">
                            {due === 0 ? (
                              <StatusBadge label={t.paid} tone="success" />
                            ) : inv.paid > 0 ? (
                              <StatusBadge label={`${t.partial} · ${formatINR(due)} due`} tone="warning" />
                            ) : (
                              <StatusBadge label={t.unpaid} tone="danger" />
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </>
          )}

          {tab === 'invoices' && (
            <div className="space-y-4">
              <div className="relative">
                <Search className="w-4 h-4 text-[#969BA1] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t.searchPlaceholder}
                  className="w-full min-h-[44px] pl-10 pr-4 bg-white border border-[#E7E8EA] rounded-xl text-sm focus:outline-none focus:border-[#2874C8]"
                />
              </div>
              <div className="space-y-3">
                {invoices
                  .filter((i) => i.customerName.toLowerCase().includes(searchQuery.toLowerCase()) || i.id.toLowerCase().includes(searchQuery.toLowerCase()))
                  .map((inv) => {
                    const due = inv.total - inv.paid;
                    return (
                      <div key={inv.id} className="bg-white border border-[#E7E8EA] rounded-2xl p-4 md:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-semibold text-[#191A1C]">{inv.customerName}</span>
                            <StatusBadge label={inv.status} tone="info" />
                          </div>
                          <div className="text-xs text-[#70747A] mt-1 tabular-nums">{inv.id} · {inv.date} · {inv.paymentMode}</div>
                        </div>
                        <div className="flex flex-wrap items-center gap-3">
                          <div className="text-left sm:text-right mr-2">
                            <div className="text-sm font-semibold text-[#191A1C] tabular-nums">{formatINR(inv.total)}</div>
                            <div className="text-xs text-[#70747A] tabular-nums">Due: {formatINR(due)}</div>
                          </div>
                          <a
                            href={getWaLink(inv.customerPhone, `Namaste ${inv.customerName}, your Sattika invoice ${inv.id} total is ${formatINR(inv.total)}. Balance due: ${formatINR(due)}. Pay via UPI: ${upiId}`)}
                            target="_blank"
                            rel="noreferrer"
                            className="min-h-[40px] px-3 rounded-lg bg-[#EAF5F0] text-[#268B68] text-xs font-medium inline-flex items-center gap-1.5"
                          >
                            <MessageCircle className="w-4 h-4" />
                            {t.whatsappBill}
                          </a>
                        </div>
                      </div>
                    );
                  })}
              </div>
            </div>
          )}

          {tab === 'credits' && (
            <div className="space-y-3">
              {invoices.filter((i) => i.total > i.paid).length === 0 ? (
                <div className="bg-white border border-[#E7E8EA] rounded-2xl p-8 text-center text-sm text-[#70747A]">
                  No pending credit balances.
                </div>
              ) : (
                invoices.filter((i) => i.total > i.paid).map((inv) => {
                  const due = inv.total - inv.paid;
                  return (
                    <div key={inv.id} className="bg-white border border-[#E7E8EA] rounded-2xl p-4 md:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div>
                        <div className="font-semibold text-[#191A1C]">{inv.customerName}</div>
                        <div className="text-xs text-[#70747A] mt-0.5 tabular-nums">{inv.id} · Paid {formatINR(inv.paid)} of {formatINR(inv.total)}</div>
                      </div>
                      <div className="flex flex-wrap items-center gap-2">
                        <StatusBadge label={`${formatINR(due)} due`} tone="warning" />
                        <button
                          onClick={() => handleRecordPayment(inv.id, due)}
                          className="min-h-[40px] px-3.5 rounded-lg bg-[#2874C8] text-white text-xs font-medium"
                        >
                          Mark paid
                        </button>
                        <a
                          href={getWaLink(inv.customerPhone, `Namaste ${inv.customerName}, gentle reminder from Sattika regarding pending balance of ${formatINR(due)} for invoice ${inv.id}. UPI: ${upiId}`)}
                          target="_blank"
                          rel="noreferrer"
                          className="min-h-[40px] px-3 rounded-lg border border-[#E7E8EA] text-[#191A1C] text-xs font-medium inline-flex items-center gap-1.5"
                        >
                          <MessageCircle className="w-3.5 h-3.5 text-[#268B68]" />
                          {t.whatsappReminder}
                        </a>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          )}

          {tab === 'tasks' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {invoices.map((inv) => (
                <div key={inv.id} className="bg-white border border-[#E7E8EA] rounded-2xl p-4 space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="font-semibold text-[#191A1C]">{inv.customerName}</div>
                      <div className="text-xs text-[#70747A] tabular-nums">{inv.id} · {inv.items[0]?.name}</div>
                    </div>
                    <StatusBadge label={inv.status} tone={inv.status === 'Delivered' ? 'success' : 'info'} />
                  </div>
                  <div>
                    <label className="block text-xs text-[#70747A] mb-1">Update garment stage</label>
                    <select
                      value={inv.status}
                      onChange={(e) => handleStatusChange(inv.id, e.target.value)}
                      className="w-full min-h-[42px] px-3 rounded-lg border border-[#E7E8EA] bg-white text-sm text-[#191A1C]"
                    >
                      {TASK_STAGES.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </div>
                  {inv.status === 'Ready for Trial' && (
                    <a
                      href={getWaLink(inv.customerPhone, `Namaste ${inv.customerName}, your Sattika order (${inv.id}) is ready for trial/pickup!`)}
                      target="_blank"
                      rel="noreferrer"
                      className="w-full min-h-[40px] rounded-lg bg-[#EAF5F0] text-[#268B68] text-xs font-medium flex items-center justify-center gap-1.5"
                    >
                      <MessageCircle className="w-4 h-4" />
                      Notify ready for trial
                    </a>
                  )}
                </div>
              ))}
            </div>
          )}

          {tab === 'customers' && (
            <div className="space-y-4">
              <div className="flex justify-end">
                <button
                  onClick={() => setShowAddCustomer(true)}
                  className="min-h-[44px] px-4 rounded-xl bg-[#2874C8] text-white text-sm font-medium inline-flex items-center gap-2"
                >
                  <Plus className="w-4 h-4" />
                  {t.addCustomer}
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {customers.map((c) => (
                  <div key={c.id} className="bg-white border border-[#E7E8EA] rounded-2xl p-4 md:p-5 space-y-3">
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="font-semibold text-[#191A1C]">{c.name}</div>
                        <div className="text-xs text-[#70747A] tabular-nums">{c.phone} · {c.city}</div>
                      </div>
                      <StatusBadge label={c.type} tone="neutral" />
                    </div>
                    <div className="pt-2 border-t border-[#E7E8EA] grid grid-cols-3 gap-2 text-xs">
                      <div><span className="text-[#70747A]">Bust:</span> <span className="font-medium tabular-nums">{c.measurements.bust || '-'} {c.measurements.unit}</span></div>
                      <div><span className="text-[#70747A]">Waist:</span> <span className="font-medium tabular-nums">{c.measurements.waist || '-'} {c.measurements.unit}</span></div>
                      <div><span className="text-[#70747A]">Lehenga:</span> <span className="font-medium tabular-nums">{c.measurements.lehengaLength || '-'} {c.measurements.unit}</span></div>
                    </div>
                    <div className="text-[11px] text-[#969BA1]">Measured: {c.measurements.updatedAt}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'products' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {products.map((p) => (
                <div key={p.id} className="bg-white border border-[#E7E8EA] rounded-2xl p-4 md:p-5 flex items-center justify-between">
                  <div>
                    <div className="font-medium text-[#191A1C]">{p.name}</div>
                    <div className="mt-1">
                      <StatusBadge label={p.type === 'fixed' ? 'Fixed price' : 'Custom / Variable'} tone={p.type === 'fixed' ? 'success' : 'info'} />
                    </div>
                  </div>
                  <div className="text-sm font-semibold text-[#191A1C] tabular-nums">{formatINR(p.price)}</div>
                </div>
              ))}
            </div>
          )}

          {tab === 'expenses' && (
            <div className="space-y-4">
              <div className="flex justify-end">
                <button
                  onClick={() => setShowAddExpense(true)}
                  className="min-h-[44px] px-4 rounded-xl bg-[#2874C8] text-white text-sm font-medium inline-flex items-center gap-2"
                >
                  <Plus className="w-4 h-4" />
                  {t.addExpense}
                </button>
              </div>
              <div className="bg-white border border-[#E7E8EA] rounded-2xl divide-y divide-[#E7E8EA]">
                {expenses.map((e) => (
                  <div key={e.id} className="p-4 flex items-center justify-between">
                    <div>
                      <div className="text-sm font-medium text-[#191A1C]">{e.title}</div>
                      <div className="text-xs text-[#70747A] tabular-nums">{e.date} · Logged by {e.by}</div>
                    </div>
                    <div className="text-sm font-semibold text-[#C64E4E] tabular-nums">-{formatINR(e.amount)}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'settings' && isAdmin && (
            <div className="max-w-xl space-y-4">
              <div className="bg-white border border-[#E7E8EA] rounded-2xl p-5 space-y-4">
                <h2 className="text-base font-semibold text-[#191A1C]">Store & payment settings</h2>
                <div>
                  <label className="block text-xs font-medium text-[#70747A] mb-1.5">Business UPI ID</label>
                  <input
                    value={upiId}
                    onChange={(e) => setUpiId(e.target.value)}
                    className="w-full min-h-[44px] px-3 rounded-lg border border-[#E7E8EA] text-sm"
                  />
                </div>
                <label className="flex items-center justify-between py-2 cursor-pointer">
                  <div>
                    <div className="text-sm font-medium text-[#191A1C]">Enable GST (5% default)</div>
                    <div className="text-xs text-[#70747A]">Currently optional for future billing needs</div>
                  </div>
                  <input type="checkbox" checked={gstEnabled} onChange={(e) => setGstEnabled(e.target.checked)} className="w-5 h-5 accent-[#2874C8]" />
                </label>
              </div>
              <div className="bg-white border border-[#E7E8EA] rounded-2xl p-5 space-y-3">
                <div className="flex items-center gap-2">
                  <Shield className="w-4 h-4 text-[#2874C8]" />
                  <h2 className="text-base font-semibold text-[#191A1C]">Employee permissions</h2>
                </div>
                <label className="flex items-center justify-between py-2 cursor-pointer">
                  <span className="text-sm text-[#191A1C]">Allow viewing total sales & credit stats</span>
                  <input
                    type="checkbox"
                    checked={empPermissions.canSeeTotals}
                    onChange={(e) => setEmpPermissions({ ...empPermissions, canSeeTotals: e.target.checked })}
                    className="w-5 h-5 accent-[#2874C8]"
                  />
                </label>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-[#E7E8EA] px-2 py-1.5 flex items-center justify-around z-30 pb-[calc(0.375rem+env(safe-area-inset-bottom))]">
        {[
          { id: 'dashboard', label: t.dashboard, icon: LayoutDashboard },
          { id: 'invoices', label: t.invoices, icon: FileText },
          { id: 'credits', label: t.credits, icon: CreditCard },
          { id: 'tasks', label: t.tasks, icon: CheckSquare },
          { id: 'more', label: t.more, icon: MoreHorizontal }
        ].map((item) => {
          const Icon = item.icon;
          const active = item.id === 'more' ? moreOpen : tab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => (item.id === 'more' ? setMoreOpen(!moreOpen) : (setTab(item.id), setMoreOpen(false)))}
              className={`flex flex-col items-center gap-1 px-3 py-1 rounded-lg min-w-[56px] ${active ? 'text-[#2874C8]' : 'text-[#70747A]'}`}
            >
              <Icon className="w-5 h-5" />
              <span className="text-[11px] font-medium">{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Mobile More Sheet */}
      {moreOpen && (
        <div className="md:hidden fixed inset-0 bg-black/25 z-40 flex items-end" onClick={() => setMoreOpen(false)}>
          <div className="w-full bg-white rounded-t-2xl p-4 space-y-2 pb-8" onClick={(e) => e.stopPropagation()}>
            <button onClick={() => { setTab('customers'); setMoreOpen(false); }} className="w-full text-left px-4 py-3 rounded-xl hover:bg-[#F8F8F8] text-sm font-medium">{t.customers}</button>
            <button onClick={() => { setTab('products'); setMoreOpen(false); }} className="w-full text-left px-4 py-3 rounded-xl hover:bg-[#F8F8F8] text-sm font-medium">{t.products}</button>
            <button onClick={() => { setTab('expenses'); setMoreOpen(false); }} className="w-full text-left px-4 py-3 rounded-xl hover:bg-[#F8F8F8] text-sm font-medium">{t.expenses}</button>
            {isAdmin && <button onClick={() => { setTab('settings'); setMoreOpen(false); }} className="w-full text-left px-4 py-3 rounded-xl hover:bg-[#F8F8F8] text-sm font-medium">{t.settings}</button>}
            <button onClick={() => setRole(null)} className="w-full text-left px-4 py-3 rounded-xl text-[#C64E4E] text-sm font-medium">{t.logout}</button>
          </div>
        </div>
      )}

      {/* Full-Screen Create Invoice */}
      {showCreateInvoice && (
        <div className="fixed inset-0 bg-[#F5F6F7] z-50 flex flex-col overflow-y-auto">
          <div className="bg-white border-b border-[#E7E8EA] px-4 md:px-6 h-16 flex items-center justify-between sticky top-0">
            <button onClick={() => setShowCreateInvoice(false)} className="flex items-center gap-2 text-sm font-medium text-[#191A1C]">
              <ArrowLeft className="w-4 h-4" />
              {t.back}
            </button>
            <span className="font-semibold text-[#191A1C]">{t.createInvoice}</span>
            <button onClick={handleSaveInvoice} className="min-h-[38px] px-4 rounded-lg bg-[#2874C8] text-white text-sm font-medium">
              {t.save}
            </button>
          </div>
          <div className="p-4 md:p-6 max-w-3xl w-full mx-auto space-y-5">
            <div className="bg-white border border-[#E7E8EA] rounded-2xl p-5 space-y-3">
              <h3 className="text-sm font-semibold text-[#191A1C]">1. Select customer</h3>
              <select
                value={invCustomerId}
                onChange={(e) => setInvCustomerId(e.target.value)}
                className="w-full min-h-[44px] px-3 rounded-lg border border-[#E7E8EA] text-sm bg-white"
              >
                {customers.map((c) => (
                  <option key={c.id} value={c.id}>{c.name} — {c.phone}</option>
                ))}
              </select>
            </div>

            <div className="bg-white border border-[#E7E8EA] rounded-2xl p-5 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold text-[#191A1C]">2. Line items</h3>
                <button
                  onClick={() => setInvItems([...invItems, { name: 'Custom handwork', qty: 1, price: 0 }])}
                  className="text-xs font-medium text-[#2874C8]"
                >
                  + Add item
                </button>
              </div>
              {invItems.map((item, idx) => (
                <div key={idx} className="grid grid-cols-12 gap-2 items-center">
                  <input
                    value={item.name}
                    onChange={(e) => {
                      const next = [...invItems];
                      next[idx].name = e.target.value;
                      setInvItems(next);
                    }}
                    placeholder="Item / handwork"
                    className="col-span-6 min-h-[42px] px-3 rounded-lg border border-[#E7E8EA] text-sm"
                  />
                  <input
                    type="number"
                    value={item.qty}
                    onChange={(e) => {
                      const next = [...invItems];
                      next[idx].qty = e.target.value;
                      setInvItems(next);
                    }}
                    className="col-span-2 min-h-[42px] px-2 rounded-lg border border-[#E7E8EA] text-sm tabular-nums"
                  />
                  <input
                    type="number"
                    value={item.price}
                    onChange={(e) => {
                      const next = [...invItems];
                      next[idx].price = e.target.value;
                      setInvItems(next);
                    }}
                    placeholder="₹"
                    className="col-span-4 min-h-[42px] px-3 rounded-lg border border-[#E7E8EA] text-sm tabular-nums"
                  />
                </div>
              ))}
            </div>

            <div className="bg-white border border-[#E7E8EA] rounded-2xl p-5 space-y-4">
              <h3 className="text-sm font-semibold text-[#191A1C]">3. Payment & UPI QR</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-[#70747A] mb-1">Amount received / Advance (₹)</label>
                  <input
                    type="number"
                    value={invPaid}
                    onChange={(e) => setInvPaid(e.target.value)}
                    className="w-full min-h-[44px] px-3 rounded-lg border border-[#E7E8EA] text-sm tabular-nums"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#70747A] mb-1">Payment mode</label>
                  <select
                    value={invMode}
                    onChange={(e) => setInvMode(e.target.value)}
                    className="w-full min-h-[44px] px-3 rounded-lg border border-[#E7E8EA] text-sm bg-white"
                  >
                    <option value="UPI">UPI</option>
                    <option value="Cash">Cash</option>
                    <option value="UPI + Cash">UPI + Cash</option>
                  </select>
                </div>
              </div>
              <div className="p-4 rounded-xl bg-[#F8F8F8] border border-[#E7E8EA] flex items-center justify-between">
                <div>
                  <div className="text-xs text-[#70747A]">Total bill {gstEnabled ? '(incl. 5% GST)' : '(Non-GST)'}</div>
                  <div className="text-xl font-semibold text-[#191A1C] tabular-nums">{formatINR(invTotal)}</div>
                  <div className="text-xs text-[#C8873E] tabular-nums">Balance due: {formatINR(invDue)}</div>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 rounded-lg bg-white border border-[#E7E8EA] flex items-center justify-center">
                    <QrCode className="w-10 h-10 text-[#191A1C]" />
                  </div>
                  <div className="text-[10px] text-[#70747A] mt-1">{upiId}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 2-Step Add Customer Modal */}
      {showAddCustomer && (
        <div className="fixed inset-0 bg-black/30 z-50 flex items-center justify-center p-4">
          <div className="w-full max-w-lg bg-white rounded-2xl border border-[#E7E8EA] max-h-[90vh] overflow-y-auto">
            <div className="p-4 border-b border-[#E7E8EA] flex items-center justify-between sticky top-0 bg-white">
              <div className="font-semibold text-[#191A1C]">
                {custStep === 1 ? 'Step 1: Customer details' : 'Step 2: Body measurements'}
              </div>
              <button onClick={() => setShowAddCustomer(false)} className="p-1"><X className="w-5 h-5 text-[#70747A]" /></button>
            </div>
            <div className="p-5 space-y-4">
              {custStep === 1 ? (
                <>
                  <input value={newCust.name} onChange={(e) => setNewCust({ ...newCust, name: e.target.value })} placeholder="Full name *" className="w-full min-h-[44px] px-3 rounded-lg border border-[#E7E8EA] text-sm" />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input value={newCust.phone} onChange={(e) => setNewCust({ ...newCust, phone: e.target.value })} placeholder="WhatsApp phone *" className="w-full min-h-[44px] px-3 rounded-lg border border-[#E7E8EA] text-sm" />
                    <input value={newCust.city} onChange={(e) => setNewCust({ ...newCust, city: e.target.value })} placeholder="City" className="w-full min-h-[44px] px-3 rounded-lg border border-[#E7E8EA] text-sm" />
                  </div>
                  <select value={newCust.type} onChange={(e) => setNewCust({ ...newCust, type: e.target.value })} className="w-full min-h-[44px] px-3 rounded-lg border border-[#E7E8EA] text-sm bg-white">
                    <option value="Regular">Regular</option>
                    <option value="Bridal">Bridal</option>
                    <option value="VIP">VIP</option>
                  </select>
                  <textarea value={newCust.notes} onChange={(e) => setNewCust({ ...newCust, notes: e.target.value })} placeholder="Fit & design notes..." rows={2} className="w-full p-3 rounded-lg border border-[#E7E8EA] text-sm" />
                  <button onClick={() => setCustStep(2)} className="w-full min-h-[44px] bg-[#2874C8] text-white rounded-xl text-sm font-medium">{t.nextStep}</button>
                </>
              ) : (
                <>
                  <div className="flex items-center justify-between">
                    <div className="flex gap-2">
                      <button onClick={() => setActiveZone('upper')} className={`px-3 py-1.5 rounded-lg text-xs font-medium ${activeZone === 'upper' ? 'bg-[#EAF2FB] text-[#2874C8]' : 'bg-[#F0F1F2] text-[#70747A]'}`}>Blouse / Upper</button>
                      <button onClick={() => setActiveZone('bottom')} className={`px-3 py-1.5 rounded-lg text-xs font-medium ${activeZone === 'bottom' ? 'bg-[#EAF2FB] text-[#2874C8]' : 'bg-[#F0F1F2] text-[#70747A]'}`}>Lehenga / Bottom</button>
                    </div>
                    <button onClick={() => setNewCust({ ...newCust, unit: newCust.unit === 'in' ? 'cm' : 'in' })} className="px-2.5 py-1 rounded border border-[#E7E8EA] text-xs font-medium">
                      Unit: {newCust.unit}
                    </button>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    {activeZone === 'upper' ? (
                      <>
                        <input value={newCust.blouseLength} onChange={(e) => setNewCust({ ...newCust, blouseLength: e.target.value })} placeholder={`Blouse length (${newCust.unit})`} className="min-h-[42px] px-3 rounded-lg border border-[#E7E8EA] text-sm tabular-nums" />
                        <input value={newCust.bust} onChange={(e) => setNewCust({ ...newCust, bust: e.target.value })} placeholder={`Bust (${newCust.unit})`} className="min-h-[42px] px-3 rounded-lg border border-[#E7E8EA] text-sm tabular-nums" />
                        <input value={newCust.waist} onChange={(e) => setNewCust({ ...newCust, waist: e.target.value })} placeholder={`Waist (${newCust.unit})`} className="min-h-[42px] px-3 rounded-lg border border-[#E7E8EA] text-sm tabular-nums" />
                        <input value={newCust.shoulder} onChange={(e) => setNewCust({ ...newCust, shoulder: e.target.value })} placeholder={`Shoulder (${newCust.unit})`} className="min-h-[42px] px-3 rounded-lg border border-[#E7E8EA] text-sm tabular-nums" />
                        <input value={newCust.sleeveLength} onChange={(e) => setNewCust({ ...newCust, sleeveLength: e.target.value })} placeholder={`Sleeve length (${newCust.unit})`} className="col-span-2 min-h-[42px] px-3 rounded-lg border border-[#E7E8EA] text-sm tabular-nums" />
                      </>
                    ) : (
                      <>
                        <input value={newCust.lehengaLength} onChange={(e) => setNewCust({ ...newCust, lehengaLength: e.target.value })} placeholder={`Lehenga length (${newCust.unit})`} className="min-h-[42px] px-3 rounded-lg border border-[#E7E8EA] text-sm tabular-nums" />
                        <input value={newCust.lehengaWaist} onChange={(e) => setNewCust({ ...newCust, lehengaWaist: e.target.value })} placeholder={`Lehenga waist (${newCust.unit})`} className="min-h-[42px] px-3 rounded-lg border border-[#E7E8EA] text-sm tabular-nums" />
                        <input value={newCust.hip} onChange={(e) => setNewCust({ ...newCust, hip: e.target.value })} placeholder={`Hip (${newCust.unit})`} className="col-span-2 min-h-[42px] px-3 rounded-lg border border-[#E7E8EA] text-sm tabular-nums" />
                      </>
                    )}
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => setCustStep(1)} className="flex-1 min-h-[44px] border border-[#E7E8EA] rounded-xl text-sm font-medium">{t.back}</button>
                    <button onClick={handleSaveCustomer} className="flex-1 min-h-[44px] bg-[#2874C8] text-white rounded-xl text-sm font-medium">{t.save}</button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Add Expense Modal */}
      {showAddExpense && (
        <div className="fixed inset-0 bg-black/30 z-50 flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-white rounded-2xl border border-[#E7E8EA] p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div className="font-semibold text-[#191A1C]">{t.addExpense}</div>
              <button onClick={() => setShowAddExpense(false)}><X className="w-5 h-5 text-[#70747A]" /></button>
            </div>
            <input value={expTitle} onChange={(e) => setExpTitle(e.target.value)} placeholder="Expense description" className="w-full min-h-[44px] px-3 rounded-lg border border-[#E7E8EA] text-sm" />
            <input type="number" value={expAmount} onChange={(e) => setExpAmount(e.target.value)} placeholder="Amount (₹)" className="w-full min-h-[44px] px-3 rounded-lg border border-[#E7E8EA] text-sm tabular-nums" />
            <button onClick={handleAddExpense} className="w-full min-h-[44px] bg-[#2874C8] text-white rounded-xl text-sm font-medium">{t.save}</button>
          </div>
        </div>
      )}
    </div>
  );
}
