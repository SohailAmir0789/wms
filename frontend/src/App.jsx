import React, { useState, useEffect } from 'react';
import './App.css'; // Importing custom styles
import tankerImg from './assets/tankers/tanker.png';
import shehzoreImg from './assets/tankers/shehzore.png';
import suzukiHalfImg from './assets/tankers/suzuki_half.png';
import suzuki1Img from './assets/tankers/suzuki_1.png';
import suzuki15Img from './assets/tankers/suzuki_1_5.png';

const tankerIconMap = {
  tanker: tankerImg,
  shehzore: shehzoreImg,
  half_suzuki: suzukiHalfImg,
  one_suzuki: suzuki1Img,
  one_five_suzuki: suzuki15Img
};

const translations = {
  en: {
    title: "Water Tanker Management",
    subtitle: "Premium Ledger & Delivery Tracking",
    light: "☀️ Light",
    dark: "🌙 Dark",
    urduToggle: "اردو",
    engToggle: "English",
    newBooking: "New Tanker Booking",
    phone: "Phone Number",
    nameAddress: "Name",
    cnic: "CNIC",
    amountPaid: "Amount Received (Paid Today)",
    existingBalance: "Existing Balance:",
    saveBooking: "Save Booking & Generate Receipt",
    bookingReceipt: "BOOKING RECEIPT",
    tankerType: "Tanker Type:",
    rate: "Rate:",
    paidToday: "Paid Today:",
    prevBalance: "Previous Balance:",
    newTotal: "New Total Balance:",
    closeReceipt: "Close Receipt",
    recentOrders: "Recent Orders",
    exportDay: "📥 Export Today's Orders",
    exportMonth: "📥 Export This Month",
    date: "Date",
    customerName: "Customer Name",
    address: "Address",
    status: "Status",
    action: "Action",
    markAsPending: "Mark as Pending",
    markAsPlaced: "Mark as Placed",
    pending: "Pending",
    placed: "Placed",
    noOrders: "No orders found.",
    recordNotFound: "Record Not Found",
    phoneError: "Phone number must be exactly 11 digits",
    cnicError: "CNIC must be exactly 13 digits",
    nameError: "Name is required",
    addressError: "Address is required",
    amountError: "Amount paid cannot be negative",
    bookingFailed: "Failed to submit booking",
    connectionError: "Booking failed. Please check connection.",
    placeholderPhone: "e.g. 03001234567",
    placeholderName: "Enter customer name",
    placeholderCnic: "e.g. 4210112345678",
    placeholderAmount: "Enter amount paid",
    tanker: "Tanker",
    shehzore: "Shehzore",
    half_suzuki: "half suzuki",
    one_suzuki: "1 suzuki",
    one_five_suzuki: "1.5 suzuki",
    dir: "ltr",
    statsTotal: "Total Bookings",
    statsRevenue: "Total Revenue",
    statsCollected: "Total Collected",
    statsPending: "Total Pending",
    viewHistory: "View History",
    historyTitle: "Transaction History",
    balance: "Balance",
    debtorsList: "Debtors List",
    totalDebt: "Total Debt",
    dailyClosing: "📊 Daily Closing Report",
    searchPlaceholder: "Search by name or phone...",
    today: "Today",
    yesterday: "Yesterday",
    week: "This Week",
    month: "This Month",
    all: "All Time",
    allTankers: "All Tankers",
    endShift: "🛑 End Shift",
    confirmEndShift: "Are you sure you want to end the shift? This will download the shift report and archive all completed orders.",
    endShiftSuccess: "Shift ended successfully"
  },
  ur: {
    title: "واٹر ٹینکر مینجمنٹ",
    subtitle: "پریمیم لیجر اور ڈلیوری ٹریکنگ",
    light: "☀️ روشن",
    dark: "🌙 تاریک",
    urduToggle: "اردو",
    engToggle: "English",
    newBooking: "نئی ٹینکر بکنگ",
    phone: "فون نمبر",
    nameAddress: "نام",
    cnic: "شناختی کارڈ نمبر (CNIC)",
    amountPaid: "وصول شدہ رقم (آج کی ادائیگی)",
    existingBalance: "موجودہ بقایا جات:",
    saveBooking: "بکنگ محفوظ کریں اور رسید بنائیں",
    bookingReceipt: "بکنگ کی رسید",
    tankerType: "ٹینکر کی قسم:",
    rate: "ریٹ:",
    paidToday: "آج کی ادائیگی:",
    prevBalance: "پچھلا بقایا:",
    newTotal: "نیا کل بقایا:",
    closeReceipt: "رسید بند کریں",
    recentOrders: "حالیہ آرڈرز",
    exportDay: "📥 آج کے آرڈرز ایکسپورٹ کریں",
    exportMonth: "📥 اس مہینے کے آرڈرز ایکسپورٹ کریں",
    date: "تاریخ",
    customerName: "گاہک کا نام",
    address: "پتہ",
    status: "سٹیٹس",
    action: "ایکشن",
    markAsPending: "زیر التواء میں تبدیل کریں",
    markAsPlaced: "مکمل میں تبدیل کریں",
    pending: "زیر التواء",
    placed: "مکمل",
    noOrders: "کوئی آرڈر نہیں ملا۔",
    recordNotFound: "ریکارڈ نہیں ملا",
    phoneError: "فون نمبر 11 ہندسوں کا ہونا چاہیے",
    cnicError: "شناختی کارڈ نمبر 13 ہندسوں کا ہونا چاہیے",
    nameError: "نام درکار ہے",
    addressError: "پتہ درکار ہے",
    amountError: "ادائیگی کی رقم منفی نہیں ہو سکتی",
    bookingFailed: "بکنگ جمع کرنے میں ناکامی",
    connectionError: "بکنگ ناکام۔ براہ کرم کنکشن چیک کریں۔",
    placeholderPhone: "مثلاً 03001234567",
    placeholderName: "گاہک کا نام درج کریں",
    placeholderCnic: "مثلاً 4210112345678",
    placeholderAmount: "ادائیگی کی رقم درج کریں",
    tanker: "ٹینکر",
    shehzore: "شہزور",
    half_suzuki: "ہاف سوزوکی",
    one_suzuki: "1 سوزوکی",
    one_five_suzuki: "1.5 سوزوکی",
    dir: "rtl",
    statsTotal: "کل بکنگ",
    statsRevenue: "کل آمدنی",
    statsCollected: "کل وصولی",
    statsPending: "کل بقایا",
    viewHistory: "تاریخ دیکھیں",
    historyTitle: "لین دین کی تاریخ",
    balance: "بقایا",
    debtorsList: "بقایا داروں کی فہرست",
    totalDebt: "کل بقایا جات",
    dailyClosing: "📊 روزانہ کی کلوزنگ رپورٹ",
    searchPlaceholder: "نام یا فون سے تلاش کریں...",
    today: "آج",
    yesterday: "کل",
    week: "اس ہفتے",
    month: "اس مہینے",
    all: "کل وقت",
    allTankers: "تمام ٹینکرز",
    endShift: "🛑 شفٹ ختم کریں",
    confirmEndShift: "کیا آپ واقعی شفٹ ختم کرنا چاہتے ہیں؟ اس سے شفٹ کی رپورٹ ڈاؤن لوڈ ہو جائے گی اور تمام مکمل آرڈرز محفوظ کر لیے جائیں گے۔",
    endShiftSuccess: "شفٹ کامیابی سے ختم ہو گئی"
  }
};

function App() {
  const [tankerTypes, setTankerTypes] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [selectedTanker, setSelectedTanker] = useState(null);
  const [phone, setPhone] = useState('');
  const [name, setName] = useState('');
  const [address, setAddress] = useState('');
  const [addressArea, setAddressArea] = useState('');
  const [cnic, setCnic] = useState('');
  const [amountPaid, setAmountPaid] = useState('');
  const [customerId, setCustomerId] = useState(null);
  const [existingBalance, setExistingBalance] = useState(0);
  const [isReadOnly, setIsReadOnly] = useState(false);
  const [toast, setToast] = useState('');
  const [receipt, setReceipt] = useState(null);
  const [orders, setOrders] = useState([]);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [lang, setLang] = useState('en');
  const [analytics, setAnalytics] = useState({ total_bookings: 0, total_revenue: 0, total_collected: 0, total_pending: 0 });
  const [showHistory, setShowHistory] = useState(false);
  const [customerHistory, setCustomerHistory] = useState([]);
  const [debtors, setDebtors] = useState([]);
  const [activeTab, setActiveTab] = useState('orders'); // 'orders' or 'debtors'
  const [searchTerm, setSearchTerm] = useState('');
  const [filterTankerType, setFilterTankerType] = useState('all');
  const [showExpenseModal, setShowExpenseModal] = useState(false);
  const [expenseDesc, setExpenseDesc] = useState('');
  const [expenseAmount, setExpenseAmount] = useState('');
  const [expenseCategory, setExpenseCategory] = useState('Fuel');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [statsPeriod, setStatsPeriod] = useState('today');

  const t = translations[lang];
  const API_BASE = import.meta.env.VITE_API_BASE || `http://${window.location.hostname}:5000`;

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark' || (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      setIsDarkMode(true);
      document.documentElement.setAttribute('data-theme', 'dark');
    }
  }, []);

  useEffect(() => {
    document.body.dir = t.dir;
    document.body.style.fontFamily = lang === 'ur' ? '"Jameel Noori Nastaleeq", "Noto Nastaliq Urdu", sans-serif' : 'inherit';
  }, [lang, t.dir]);

  const toggleTheme = () => {
    if (isDarkMode) {
      document.documentElement.setAttribute('data-theme', 'light');
      localStorage.setItem('theme', 'light');
      setIsDarkMode(false);
    } else {
      document.documentElement.setAttribute('data-theme', 'dark');
      localStorage.setItem('theme', 'dark');
      setIsDarkMode(true);
    }
  };

  const fetchOrders = async () => {
    try {
      const res = await fetch(`${API_BASE}/api/orders`);
      if (res.ok) {
        const data = await res.json();
        setOrders(data);
      }
    } catch (err) {
      console.error('Failed to fetch orders', err);
    }
  };

  const fetchAnalytics = async (period = statsPeriod) => {
    try {
      const res = await fetch(`${API_BASE}/api/analytics/daily?period=${period}`);
      if (res.ok) {
        const data = await res.json();
        setAnalytics(data);
      }
    } catch (err) {
      console.error('Failed to fetch analytics', err);
    }
  };

  const fetchDebtors = async () => {
    try {
      const res = await fetch(`${API_BASE}/api/customers/debtors`);
      if (res.ok) {
        const data = await res.json();
        setDebtors(data);
      }
    } catch (err) {
      console.error('Failed to fetch debtors', err);
    }
  };

  const fetchTankerSettings = async () => {
    try {
      const res = await fetch(`${API_BASE}/api/settings/tankers`);
      if (res.ok) {
        const data = await res.json();
        setTankerTypes(data);
      }
    } catch (err) {
      console.error('Failed to fetch tanker settings', err);
    }
  };

  useEffect(() => {
    fetchOrders();
    fetchAnalytics();
    fetchDebtors();
    fetchTankerSettings();

    // FULL DYNAMIC POLLING: Refresh everything every 10 seconds
    const interval = setInterval(() => {
      fetchOrders();
      fetchAnalytics(statsPeriod);
      fetchDebtors();
      fetchTankerSettings();
    }, 10000);

    return () => clearInterval(interval);
  }, [statsPeriod]);

  // Debounced Lookup
  useEffect(() => {
    if (phone.length >= 10) {
      const delayDebounceFn = setTimeout(() => {
        lookupCustomer(phone);
      }, 500);
      return () => clearTimeout(delayDebounceFn);
    } else {
       setIsReadOnly(false);
       setCustomerId(null);
       setExistingBalance(0);
    }
  }, [phone]);

  const lookupCustomer = async (num) => {
    try {
      const response = await fetch(`${API_BASE}/api/customers/search?query=${num}`);
      const data = await response.json();
      if (data && data.length > 0) {
        const customer = data[0];
        // Split name and address if comma exists
        if (customer.name_address.includes(', ')) {
          const [n, ...addr] = customer.name_address.split(', ');
          setName(n);
          setAddress(addr.join(', '));
        } else {
          setName(customer.name_address);
          setAddress('');
        }
        setCnic(customer.cnic || '');
        setCustomerId(customer.id);
        setExistingBalance(parseFloat(customer.current_balance));
        setIsReadOnly(true);
        setToast('');
      } else {
        setToast(t.recordNotFound);
        setIsReadOnly(false);
        setCustomerId(null);
        setExistingBalance(0);
        setTimeout(() => setToast(''), 3000);
      }
    } catch (err) {
      console.error('Lookup failed', err);
    }
  };

  const viewCustomerHistory = async (id) => {
    if (!id) return;
    setIsLoading(true);
    try {
      const res = await fetch(`${API_BASE}/api/customers/${id}/ledger`);
      if (res.ok) {
        const data = await res.json();
        setCustomerHistory(data);
        setShowHistory(true);
      }
    } catch (err) {
      console.error('Failed to fetch history', err);
      setToast(t.connectionError);
    } finally {
      setIsLoading(false);
    }
  };

  const handleBooking = (tanker) => {
    setSelectedTanker(tanker);
    setShowModal(true);
    setPhone('');
    setName('');
    setAddress('');
    setAddressArea('');
    setCnic('');
    setAmountPaid('');
    setReceipt(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;
    setIsSubmitting(true);

    if (phone && !/^\d{11}$/.test(phone)) {
      setToast(t.phoneError);
      setTimeout(() => setToast(''), 3000);
      setIsSubmitting(false);
      return;
    }
    if (cnic && !/^\d{13}$/.test(cnic)) {
      setToast(t.cnicError);
      setTimeout(() => setToast(''), 3000);
      setIsSubmitting(false);
      return;
    }
    if (!name || name.trim() === '') {
      setToast(t.nameError);
      setTimeout(() => setToast(''), 3000);
      setIsSubmitting(false);
      return;
    }
    if (!address || address.trim() === '') {
      setToast(t.addressError);
      setTimeout(() => setToast(''), 3000);
      setIsSubmitting(false);
      return;
    }
    if (parseFloat(amountPaid) < 0) {
      setToast(t.amountError);
      setTimeout(() => setToast(''), 3000);
      setIsSubmitting(false);
      return;
    }

    const bookingData = {
      customer_id: customerId,
      tanker_type: selectedTanker.name,
      amount_charged: parseFloat(selectedTanker.rate),
      amount_paid: Math.max(0, parseFloat(amountPaid) || 0),
      name_address: `${name.trim()}, ${address.trim()}`,
      phone: phone.trim() || null,
      cnic: cnic.trim() || null
    };

    try {
      const response = await fetch(`${API_BASE}/api/bookings`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(bookingData)
      });
      const result = await response.json();
      if (response.ok && result.success) {
        setReceipt({
          tanker: t[selectedTanker.t_key] || selectedTanker.name,
          rate: selectedTanker.rate,
          paid: bookingData.amount_paid,
          oldBalance: result.existing_balance,
          newBalance: result.new_balance
        });
        setShowModal(false);
        fetchOrders();
        fetchAnalytics();
        fetchDebtors();
      } else {
        setToast(result.error || t.bookingFailed);
        setTimeout(() => setToast(''), 3000);
      }
    } catch (err) {
      console.error('Booking failed', err);
      setToast(t.connectionError);
      setTimeout(() => setToast(''), 3000);
    }
  };

  const handleToggleStatus = async (orderId, currentStatus) => {
    const newStatus = currentStatus === 'Pending' ? 'Placed' : 'Pending';
    try {
      const res = await fetch(`${API_BASE}/api/orders/${orderId}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus })
      });
      if (res.ok) {
        fetchOrders();
      }
    } catch (err) {
      console.error('Failed to update status', err);
    }
  };

  const handleExpenseSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(`${API_BASE}/api/expenses`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          description: expenseDesc,
          amount: parseFloat(expenseAmount),
          category: expenseCategory
        })
      });
      if (res.ok) {
        setShowExpenseModal(false);
        setExpenseDesc('');
        setExpenseAmount('');
        fetchAnalytics();
      }
    } catch (err) {
      console.error('Failed to save expense', err);
    }
  };

  const downloadDailyClosing = () => {
    window.open(`${API_BASE}/api/reports/daily-closing`, '_blank');
  };

  const downloadExport = (period) => {
    window.open(`${API_BASE}/api/orders/export?period=${period}`, '_blank');
  };

  const handleEndShift = async () => {
    if (!window.confirm(t.confirmEndShift)) return;
    
    // First, download the shift report
    window.open(`${API_BASE}/api/reports/shift-closing`, '_blank');
    
    // Then, call API to archive placed orders
    try {
      const res = await fetch(`${API_BASE}/api/shift/end`, { method: 'POST' });
      if (res.ok) {
        setToast(t.endShiftSuccess);
        setTimeout(() => setToast(''), 3000);
        fetchOrders();
        fetchAnalytics();
      }
    } catch (err) {
      console.error('Failed to end shift', err);
      setToast(t.connectionError);
      setTimeout(() => setToast(''), 3000);
    }
  };

  const filteredOrders = orders.filter(o => {
    const matchesSearch = o.name_address.toLowerCase().includes(searchTerm.toLowerCase()) || (o.phone && o.phone.includes(searchTerm));
    const matchesTanker = filterTankerType === 'all' || o.tanker_type === filterTankerType;
    return matchesSearch && matchesTanker;
  });

  const filteredDebtors = debtors.filter(d => 
    d.name_address.toLowerCase().includes(searchTerm.toLowerCase()) || 
    (d.phone && d.phone.includes(searchTerm))
  );

  return (
    <div className="app-container" dir={t.dir}>
      <header>
        <div className="header-content">
          <h1>{t.title}</h1>
          <p>{t.subtitle}</p>
        </div>
        <div className="header-controls">
          <button className="control-btn" style={{background: 'var(--danger)', color: 'white', border: 'none'}} onClick={handleEndShift}>
            {t.endShift}
          </button>
          <button className="control-btn" style={{background: 'var(--primary)', color: 'white', border: 'none'}} onClick={downloadDailyClosing}>
            {t.dailyClosing}
          </button>
          <button className="control-btn lang-btn" onClick={() => setLang(lang === 'en' ? 'ur' : 'en')}>
            {lang === 'en' ? t.urduToggle : t.engToggle}
          </button>
          <button className="control-btn" onClick={toggleTheme}>
            {isDarkMode ? t.light : t.dark}
          </button>
        </div>
      </header>
      
      <div className="stats-filter" style={{
        display: 'flex',
        gap: '0.8rem',
        marginBottom: '1.5rem',
        justifyContent: 'flex-start',
        overflowX: 'auto',
        padding: '0.5rem',
        msOverflowStyle: 'none',
        scrollbarWidth: 'none'
      }}>
        {['today', 'yesterday', 'week', 'month', 'all'].map(p => (
          <button 
            key={p}
            className="control-btn"
            style={{
              background: statsPeriod === p ? 'var(--primary)' : 'var(--card-bg)',
              color: statsPeriod === p ? 'white' : 'var(--text-main)',
              borderColor: statsPeriod === p ? 'var(--primary)' : 'var(--border-subtle)',
              padding: '0.6rem 1.2rem',
              fontSize: '0.85rem',
              whiteSpace: 'nowrap',
              boxShadow: statsPeriod === p ? '0 4px 12px var(--primary-glow)' : 'var(--shadow-sm)'
            }}
            onClick={() => setStatsPeriod(p)}
          >
            {t[p]}
          </button>
        ))}
      </div>

      <div className="stats-grid" style={{
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
        gap: '1.5rem', 
        marginBottom: '3rem'
      }}>
        <div className="stat-card" style={{
          background: 'var(--card-bg)', 
          padding: '1.5rem', 
          borderRadius: '20px', 
          border: '1px solid var(--border-subtle)', 
          boxShadow: 'var(--shadow-md)',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.5rem'
        }}>
          <label style={{margin: 0, fontSize: '0.75rem'}}>{t.statsTotal}</label>
          <b style={{fontSize: '1.8rem', color: 'var(--primary)'}}>{analytics.total_bookings}</b>
        </div>
        <div className="stat-card" style={{
          background: 'var(--card-bg)', 
          padding: '1.5rem', 
          borderRadius: '20px', 
          border: '1px solid var(--border-subtle)', 
          boxShadow: 'var(--shadow-md)',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.5rem'
        }}>
          <label style={{margin: 0, fontSize: '0.75rem'}}>{t.statsRevenue}</label>
          <b style={{fontSize: '1.8rem', color: 'var(--secondary)'}}>PKR {analytics.total_revenue}</b>
        </div>
        <div className="stat-card" style={{
          background: 'var(--card-bg)', 
          padding: '1.5rem', 
          borderRadius: '20px', 
          border: '1px solid var(--border-subtle)', 
          boxShadow: 'var(--shadow-md)',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.5rem'
        }}>
          <label style={{margin: 0, fontSize: '0.75rem'}}>{t.statsCollected}</label>
          <b style={{fontSize: '1.8rem', color: 'var(--success)'}}>PKR {analytics.total_collected}</b>
        </div>
        <div className="stat-card" style={{
          background: 'var(--card-bg)', 
          padding: '1.5rem', 
          borderRadius: '20px', 
          border: '1px solid var(--border-subtle)', 
          boxShadow: 'var(--shadow-md)',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.5rem'
        }}>
          <label style={{margin: 0, fontSize: '0.75rem'}}>{t.statsPending}</label>
          <b style={{fontSize: '1.8rem', color: 'var(--danger)'}}>PKR {analytics.total_pending}</b>
        </div>
      </div>

      <div className="dashboard-grid">
        {tankerTypes.map(tanker => (
          <div key={tanker.id} className="tanker-button" onClick={() => handleBooking(tanker)}>
            <div className="icon">
              {tankerIconMap[tanker.t_key] ? (
                <img src={tankerIconMap[tanker.t_key]} alt={tanker.name} className="tanker-icon-img" />
              ) : (
                tanker.icon
              )}
            </div>
            <span>{t[tanker.t_key] || tanker.name}</span>
            <small>PKR {tanker.rate}</small>
          </div>
        ))}
      </div>

      {showModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <button className="modal-close" onClick={() => setShowModal(false)}>&times;</button>
            <h2>{t.newBooking}</h2>
            <p style={{marginBottom: '1rem', color: '#666'}}>{t[selectedTanker.tKey]} - PKR {selectedTanker.rate}</p>
            
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>{t.phone}</label>
                <input 
                  type="text" 
                  value={phone} 
                  onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 11))} 
                  placeholder={t.placeholderPhone}
                  required
                />
              </div>
              <div className="form-group">
                <label>{t.customerName}</label>
                <input 
                  type="text" 
                  value={name} 
                  onChange={(e) => setName(e.target.value)} 
                  readOnly={isReadOnly}
                  placeholder={t.placeholderName}
                  required
                />
              </div>
              <div className="form-group">
                <label>{t.address}</label>
                <div style={{display: 'flex', gap: '0.5rem', marginBottom: '0.5rem'}}>
                  <select 
                    value={addressArea} 
                    onChange={(e) => {
                      const val = e.target.value;
                      setAddressArea(val);
                      if (val !== 'others' && val !== '') {
                        setAddress(val);
                      } else if (val === 'others') {
                        setAddress('');
                      }
                    }}
                    style={{flex: 1}}
                    disabled={isReadOnly}
                  >
                    <option value="">Select Area...</option>
                    <option value="ضیا کالونی">ضیا کالونی</option>
                    <option value="ناصر کالونی">ناصر کالونی</option>
                    <option value="PNT">PNT</option>
                    <option value="S-Area">S-Area</option>
                    <option value="ال نور سوسائٹی">ال نور سوسائٹی</option>
                    <option value="بنگالی پیرا">بنگالی پیرا</option>
                    <option value="others">Others</option>
                  </select>
                </div>
                <input 
                  type="text" 
                  value={address} 
                  onChange={(e) => setAddress(e.target.value)} 
                  readOnly={isReadOnly}
                  placeholder="Enter detailed address"
                  required
                />
              </div>
              <div className="form-group">
                <label>{t.cnic}</label>
                <input 
                  type="text" 
                  value={cnic} 
                  onChange={(e) => setCnic(e.target.value.replace(/\D/g, '').slice(0, 13))} 
                  readOnly={isReadOnly}
                  placeholder={t.placeholderCnic}
                />
              </div>
              <div className="form-group">
                <label>{t.amountPaid}</label>
                <input 
                  type="number" 
                  value={amountPaid} 
                  onChange={(e) => setAmountPaid(e.target.value)} 
                  placeholder={t.placeholderAmount}
                  min="0"
                  required
                />
              </div>

              <div className="balance-info">
                <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                  <div style={{display: 'flex', flexDirection: 'column'}}>
                    <span>{t.existingBalance}</span>
                    <b style={{fontSize: '1.1rem'}}>PKR {existingBalance}</b>
                  </div>
                  {customerId && (
                    <button 
                      type="button" 
                      className="control-btn" 
                      style={{padding: '0.4rem 0.8rem', fontSize: '0.75rem'}}
                      onClick={() => viewCustomerHistory(customerId)}
                    >
                      {t.viewHistory}
                    </button>
                  )}
                </div>
              </div>

              <button type="submit" className="btn-submit" disabled={isSubmitting}>
                {isSubmitting ? '...' : t.saveBooking}
              </button>
            </form>
          </div>
        </div>
      )}

      {receipt && (
        <div className="modal-overlay">
          <div className="receipt modal-content">
            <button className="modal-close" onClick={() => setReceipt(null)}>&times;</button>
            <h2 style={{borderBottom: '2px solid var(--border-subtle)', paddingBottom: '0.5rem', marginBottom: '1.5rem'}}>{t.bookingReceipt}</h2>
            <div className="receipt-item"><span>{t.tankerType}</span> <b>{receipt.tanker}</b></div>
            <div className="receipt-item"><span>{t.rate}</span> <b>PKR {receipt.rate}</b></div>
            <div className="receipt-item"><span>{t.paidToday}</span> <b>PKR {receipt.paid}</b></div>
            <div className="receipt-item"><span>{t.prevBalance}</span> <b>PKR {receipt.oldBalance}</b></div>
            <div className="receipt-item total-row" style={{marginTop: '1.5rem', paddingTop: '1rem', borderTop: '2px dashed var(--border-subtle)'}}>
              <span>{t.newTotal}</span> <b style={{fontSize: '1.5rem', color: 'var(--primary)'}}>PKR {receipt.newBalance}</b>
            </div>
            <button className="btn-submit" style={{width: '100%', marginTop: '2rem'}} onClick={() => setReceipt(null)}>{t.closeReceipt}</button>
          </div>
        </div>
      )}

      <div className="orders-section">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
          <div style={{display: 'flex', gap: '1.5rem', alignItems: 'center'}}>
            <h2 
              style={{ marginBottom: 0, cursor: 'pointer', opacity: activeTab === 'orders' ? 1 : 0.4 }}
              onClick={() => setActiveTab('orders')}
            >
              {t.recentOrders}
            </h2>
            <h2 
              style={{ marginBottom: 0, cursor: 'pointer', opacity: activeTab === 'debtors' ? 1 : 0.4 }}
              onClick={() => setActiveTab('debtors')}
            >
              {t.debtorsList}
            </h2>
          </div>
          
          <div style={{ display: 'flex', gap: '1rem', flex: 1, justifyContent: 'flex-end', minWidth: '300px' }}>
            <input 
              type="text" 
              placeholder={t.searchPlaceholder}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{maxWidth: '250px', padding: '0.6rem 1rem'}}
            />
            {activeTab === 'orders' && (
              <>
                <select 
                  value={filterTankerType} 
                  onChange={(e) => setFilterTankerType(e.target.value)}
                  style={{padding: '0.6rem 1rem', maxWidth: '200px'}}
                >
                  <option value="all">{t.allTankers}</option>
                  {tankerTypes.map(tanker => (
                    <option key={tanker.id} value={tanker.name}>{t[tanker.t_key] || tanker.name}</option>
                  ))}
                </select>
                <button className="btn-submit" style={{ marginTop: 0, padding: '0.6rem 1rem', fontSize: '0.9rem', width: 'auto' }} onClick={() => downloadExport('day')}>
                  {t.exportDay}
                </button>
                <button className="btn-submit" style={{ marginTop: 0, padding: '0.6rem 1rem', fontSize: '0.9rem', width: 'auto', background: 'var(--success)' }} onClick={() => downloadExport('month')}>
                  {t.exportMonth}
                </button>
              </>
            )}
          </div>
        </div>

        <div className="orders-table-container">
          {activeTab === 'orders' ? (
            <table className="orders-table">
              <thead>
                <tr>
                  <th>{t.date}</th>
                  <th>{t.customerName}</th>
                  <th>{t.address}</th>
                  <th>{t.phone}</th>
                  <th>{t.tankerType}</th>
                  <th>{t.status}</th>
                  <th>{t.action}</th>
                </tr>
              </thead>
              <tbody>
                {filteredOrders.map((order) => {
                  const isPending = order.status === 'Pending' || !order.status;
                  return (
                    <tr key={order.id}>
                      <td>{new Date(order.timestamp).toLocaleString(lang === 'ur' ? 'ur-PK' : 'en-US')}</td>
                      <td>{order.name_address.split(',')[0]}</td>
                      <td>{order.name_address}</td>
                      <td>{order.phone || 'N/A'}</td>
                      <td>{t[tankerTypes.find(tanker => tanker.name === order.tanker_type)?.t_key] || order.tanker_type}</td>
                      <td>
                        <span className={`status-badge ${order.status === 'Placed' ? 'status-placed' : 'status-pending'}`}>
                          {order.status === 'Placed' ? t.placed : t.pending}
                        </span>
                      </td>
                      <td>
                        <button 
                          className="toggle-status-btn"
                          onClick={() => handleToggleStatus(order.id, order.status || 'Pending')}
                        >
                          {isPending ? t.markAsPlaced : t.markAsPending}
                        </button>
                      </td>
                    </tr>
                  );
                })}
                {filteredOrders.length === 0 && (
                  <tr>
                    <td colSpan="6" style={{textAlign: 'center', color: '#666'}}>{t.noOrders}</td>
                  </tr>
                )}
              </tbody>
            </table>
          ) : (
            <table className="orders-table">
              <thead>
                <tr>
                  <th>{t.customerName}</th>
                  <th>{t.phone}</th>
                  <th>{t.cnic}</th>
                  <th>{t.totalDebt}</th>
                  <th>{t.action}</th>
                </tr>
              </thead>
              <tbody>
                {filteredDebtors.map((debtor) => (
                  <tr key={debtor.id}>
                    <td>{debtor.name_address}</td>
                    <td>{debtor.phone || 'N/A'}</td>
                    <td>{debtor.cnic || 'N/A'}</td>
                    <td style={{color: 'var(--danger)', fontWeight: 'bold'}}>PKR {debtor.current_balance}</td>
                    <td>
                      <button 
                        className="control-btn"
                        style={{padding: '0.4rem 0.8rem', fontSize: '0.8rem'}}
                        onClick={() => viewCustomerHistory(debtor.id)}
                      >
                        {t.viewHistory}
                      </button>
                    </td>
                  </tr>
                ))}
                {filteredDebtors.length === 0 && (
                  <tr>
                    <td colSpan="5" style={{textAlign: 'center', color: '#666'}}>{t.noOrders}</td>
                  </tr>
                )}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {showHistory && (
        <div className="modal-overlay">
          <div className="modal-content" style={{maxWidth: '600px'}}>
            <button className="modal-close" onClick={() => setShowHistory(false)}>&times;</button>
            <h2 style={{marginBottom: '2rem'}}>{t.historyTitle}</h2>
            
            <div className="orders-table-container" style={{maxHeight: '400px', overflowY: 'auto'}}>
              <table className="orders-table">
                <thead>
                  <tr>
                    <th>{t.date}</th>
                    <th>{t.tankerType}</th>
                    <th>{t.paidToday}</th>
                    <th>{t.balance}</th>
                  </tr>
                </thead>
                <tbody>
                  {customerHistory.map((item, idx) => (
                    <tr key={idx}>
                      <td>{new Date(item.timestamp).toLocaleDateString(lang === 'ur' ? 'ur-PK' : 'en-US')}</td>
                      <td>{t[tankerTypes.find(tanker => tanker.name === item.tanker_type)?.t_key] || item.tanker_type}</td>
                      <td>PKR {item.amount_paid}</td>
                      <td style={{color: item.balance_change > 0 ? 'var(--danger)' : 'var(--success)'}}>
                        {item.balance_change > 0 ? `+${item.balance_change}` : item.balance_change}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {showExpenseModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <button className="modal-close" onClick={() => setShowExpenseModal(false)}>&times;</button>
            <h2>{t.recordExpense}</h2>
            <form onSubmit={handleExpenseSubmit}>
              <div className="form-group">
                <label>{t.expenseDesc}</label>
                <input 
                  type="text" 
                  value={expenseDesc} 
                  onChange={(e) => setExpenseDesc(e.target.value)} 
                  required
                />
              </div>
              <div className="form-group">
                <label>{t.expenseAmount}</label>
                <input 
                  type="number" 
                  value={expenseAmount} 
                  onChange={(e) => setExpenseAmount(e.target.value)} 
                  required
                />
              </div>
              <div className="form-group">
                <label>{t.expenseCategory}</label>
                <select 
                  value={expenseCategory} 
                  onChange={(e) => setExpenseCategory(e.target.value)}
                  style={{width: '100%', padding: '0.8rem', borderRadius: '12px', border: '1px solid var(--border-subtle)', background: 'var(--bg-main)', color: 'var(--text-main)'}}
                >
                  <option value="Fuel">{t.fuel}</option>
                  <option value="Maintenance">{t.maintenance}</option>
                  <option value="Salary">{t.salary}</option>
                  <option value="Other">{t.other}</option>
                </select>
              </div>
              <button type="submit" className="btn-submit" style={{background: 'var(--danger)'}}>{t.saveExpense}</button>
            </form>
          </div>
        </div>
      )}

      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}

export default App;
