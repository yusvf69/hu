export const translations = {
  ar: {
    // Navigation
    home: "الرئيسية",
    tasks: "المهام",
    notes: "الملاحظات",
    finance: "الماليات",
    journal: "يومياتي",
    reports: "التقارير",
    chat: "المساعدة الذكية",
    settings: "الإعدادات",

    // Dashboard
    welcomeBack: "مرحباً بك!",
    todayTasks: "المهام اليوم",
    totalNotes: "الملاحظات",
    currentBalance: "الرصيد الحالي",
    points: "النقاط",
    upcomingTasks: "المهام القادمة",
    recentNotes: "الملاحظات الأخيرة",
    budgetAlerts: "تنبيهات الميزانية",

    // Tasks
    addTask: "إضافة مهمة",
    newTask: "مهمة جديدة",
    searchTasks: "ابحث عن مهمة...",
    all: "الكل",
    work: "عمل",
    study: "دراسة",
    sports: "رياضة",
    appointments: "مواعيد",
    personal: "شخصي",
    
    // Notes
    addNote: "إضافة ملاحظة",
    newNote: "ملاحظة جديدة",
    searchNotes: "ابحث في الملاحظات...",
    textNote: "نصية",
    audioNote: "صوتية",

    // Finance
    addTransaction: "إضافة عملية",
    newTransaction: "عملية جديدة",
    totalBalance: "إجمالي الرصيد",
    monthlyIncome: "الدخل هذا الشهر",
    monthlyExpenses: "المصروفات هذا الشهر",
    wallets: "المحافظ",
    recentTransactions: "آخر العمليات",
    budgets: "الميزانيات",
    cash: "نقدي",
    card: "بطاقة",
    bank: "بنك",
    income: "دخل",
    expense: "مصروف",

    // Journal
    dailyJournal: "يومياتي",
    uploadPhoto: "رفع صورة",
    todayMood: "كيف كان يومك؟",
    photoReminder: "لم تقم برفع صورة اليوم! أضف لحظة من يومك.",
    
    // Settings
    notifications: "الإشعارات",
    enableNotifications: "تفعيل الإشعارات",
    sound: "الصوت",
    appearance: "المظهر",
    darkMode: "الوضع المظلم",
    language: "اللغة",
    pointsSystem: "نظام النقاط",
    dataPrivacy: "البيانات والخصوصية",
    exportData: "تصدير البيانات",
    deleteData: "حذف جميع البيانات",

    // Common
    save: "حفظ",
    cancel: "إلغاء",
    delete: "حذف",
    edit: "تعديل",
    add: "إضافة",
    search: "بحث",
    filter: "فلتر",
    today: "اليوم",
    yesterday: "أمس",
    tomorrow: "غداً",
    madeBy: "صنع بواسطة ONZ",
  },
  en: {
    // Navigation
    home: "Home",
    tasks: "Tasks",
    notes: "Notes",
    finance: "Finance",
    journal: "Journal",
    reports: "Reports",
    chat: "AI Assistant",
    settings: "Settings",

    // Dashboard
    welcomeBack: "Welcome Back!",
    todayTasks: "Today's Tasks",
    totalNotes: "Notes",
    currentBalance: "Current Balance",
    points: "Points",
    upcomingTasks: "Upcoming Tasks",
    recentNotes: "Recent Notes",
    budgetAlerts: "Budget Alerts",

    // Tasks
    addTask: "Add Task",
    newTask: "New Task",
    searchTasks: "Search tasks...",
    all: "All",
    work: "Work",
    study: "Study",
    sports: "Sports",
    appointments: "Appointments",
    personal: "Personal",
    
    // Notes
    addNote: "Add Note",
    newNote: "New Note",
    searchNotes: "Search notes...",
    textNote: "Text",
    audioNote: "Audio",

    // Finance
    addTransaction: "Add Transaction",
    newTransaction: "New Transaction",
    totalBalance: "Total Balance",
    monthlyIncome: "Monthly Income",
    monthlyExpenses: "Monthly Expenses",
    wallets: "Wallets",
    recentTransactions: "Recent Transactions",
    budgets: "Budgets",
    cash: "Cash",
    card: "Card",
    bank: "Bank",
    income: "Income",
    expense: "Expense",

    // Journal
    dailyJournal: "Daily Journal",
    uploadPhoto: "Upload Photo",
    todayMood: "How was your day?",
    photoReminder: "You haven't uploaded a photo today! Add a moment from your day.",
    
    // Settings
    notifications: "Notifications",
    enableNotifications: "Enable Notifications",
    sound: "Sound",
    appearance: "Appearance",
    darkMode: "Dark Mode",
    language: "Language",
    pointsSystem: "Points System",
    dataPrivacy: "Data & Privacy",
    exportData: "Export Data",
    deleteData: "Delete All Data",

    // Common
    save: "Save",
    cancel: "Cancel",
    delete: "Delete",
    edit: "Edit",
    add: "Add",
    search: "Search",
    filter: "Filter",
    today: "Today",
    yesterday: "Yesterday",
    tomorrow: "Tomorrow",
    madeBy: "Made by ONZ",
  }
};

export type Language = keyof typeof translations;
export type TranslationKey = keyof typeof translations.ar;
