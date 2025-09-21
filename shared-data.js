// Shared data storage for the application
let surveysData = [
  {
    id: 1,
    name: "تحديث عينة أسعار المستهلك",
    supervisor: "محمد عبدالرحمن",
    devices: 15,
    status: "لم ينتهِ",
    endDate: "2025-12-31"
  },
  {
    id: 2,
    name: "مسح القوى العاملة المطور",
    supervisor: "عبدالاله الحارثي",
    devices: 41,
    status: "لم ينتهِ",
    endDate: "2025-12-31"
  },
  {
    id: 3,
    name: "مسح المقارنات الدولية",
    supervisor: "عبدالله الحربي",
    devices: 1,
    status: "لم ينتهِ",
    endDate: "2025-12-31"
  },
  {
    id: 4,
    name: "مسح متوسطات أسعار السلع والخدمات",
    supervisor: "عبدالله الحربي",
    devices: 3,
    status: "لم ينتهِ",
    endDate: "2025-12-31"
  },
  {
    id: 5,
    name: "مسح الرقم القياسي لتكاليف البناء",
    supervisor: "محمد سمكري",
    devices: 3,
    status: "لم ينتهِ",
    endDate: "2025-12-31"
  },
  {
    id: 6,
    name: "مسح إحصاءات الأعمال قصيرة المدى",
    supervisor: "محمد عبدالله الشمراني",
    devices: 32,
    status: "لم ينتهِ",
    endDate: "2025-12-31"
  },
  {
    id: 7,
    name: "مسح مؤشر الإنتاج الصناعي والرقم القياسي لأسعار المنتجين",
    supervisor: "عبدالله الحربي",
    devices: 6,
    status: "لم ينتهِ",
    endDate: "2025-12-31"
  },
  {
    id: 8,
    name: "مسح تحديث اطار الجملة المطور",
    supervisor: "أحمد الخثعمي",
    devices: 13,
    status: "لم ينتهِ",
    endDate: "2025-12-31"
  },
  {
    id: 9,
    name: "مسح أصول رأس المال الثابت",
    supervisor: "علي الزهراني",
    devices: 35,
    status: "لم ينتهِ",
    endDate: "2025-09-13"
  },
  {
    id: 10,
    name: "مسح إحصاءات الطاقة المنزلي",
    supervisor: "محمد الغامدي",
    devices: 14,
    status: "لم ينتهِ",
    endDate: "2025-09-23"
  },
  {
    id: 11,
    name: "مسح الأحوال الصحية",
    supervisor: "عبدالله عسيري",
    devices: 4,
    status: "لم ينتهِ",
    endDate: "2025-09-13"
  },
  {
    id: 12,
    name: "مسح جودة الحياة الشخصية",
    supervisor: "أحمد الخثعمي",
    devices: 8,
    status: "لم ينتهِ",
    endDate: "2025-09-27"
  },
  {
    id: 13,
    name: "مسح القوه الشرائيه",
    supervisor: "عبدالله الحربي",
    devices: 1,
    status: "لم ينتهِ",
    endDate: ""
  }
];

let laptopsData = [
  {
    id: 1,
    employee: "فيصل الزهراني", 
    deviceNumber: "LP-001",
    deviceType: "Dell Latitude 5520",
    deliveryDate: "2024-01-15",
    receiveDate: "",
    status: "مستلم"
  },
  {
    id: 2,
    employee: "عبدالرحمن الغامدي",
    deviceNumber: "LP-002",
    deviceType: "HP EliteBook 840",
    deliveryDate: "2024-01-20",
    receiveDate: "",
    status: "مستلم"
  },
  {
    id: 3,
    employee: "سالم جماش",
    deviceNumber: "LP-003",
    deviceType: "Lenovo ThinkPad X1",
    deliveryDate: "2024-01-25",
    receiveDate: "",
    status: "مستلم"
  },
  {
    id: 4,
    employee: "يحى مدشه",
    deviceNumber: "LP-004",
    deviceType: "Dell Inspiron 15",
    deliveryDate: "2024-02-01",
    receiveDate: "",
    status: "مُسلم"
  },
  {
    id: 5,
    employee: "أحمد الشهري",
    deviceNumber: "LP-005",
    deviceType: "HP Pavilion 14",
    deliveryDate: "2024-02-05",
    receiveDate: "",
    status: "مستلم"
  }
];

// Statistics data
let statisticsData = {
  totalDevices8: 832,
  totalDevices11: 90,
  inWarehouse: 594,
  inField: 208,
  damagedDevices: 32
};

// Save data to localStorage
function saveData() {
  localStorage.setItem('surveysData', JSON.stringify(surveysData));
  localStorage.setItem('laptopsData', JSON.stringify(laptopsData));
  localStorage.setItem('statisticsData', JSON.stringify(statisticsData));
  
  // Trigger custom event for same-tab synchronization
  window.dispatchEvent(new CustomEvent('dataUpdated', {
    detail: {
      surveys: surveysData,
      laptops: laptopsData,
      statistics: statisticsData
    }
  }));
}

// Load data from localStorage
function loadData() {
  const savedSurveys = localStorage.getItem('surveysData');
  const savedLaptops = localStorage.getItem('laptopsData');
  const savedStats = localStorage.getItem('statisticsData');
  
  if (savedSurveys) {
    try {
      surveysData = JSON.parse(savedSurveys);
    } catch (e) {
      console.error('Error loading surveys data:', e);
    }
  }
  
  if (savedLaptops) {
    try {
      laptopsData = JSON.parse(savedLaptops);
    } catch (e) {
      console.error('Error loading laptops data:', e);
    }
  }
  
  if (savedStats) {
    try {
      statisticsData = JSON.parse(savedStats);
    } catch (e) {
      console.error('Error loading statistics data:', e);
    }
  }
}

// Force refresh all data displays
function refreshAllDisplays() {
  // Trigger refresh on all listening components
  window.dispatchEvent(new CustomEvent('forceRefresh'));
}

// Initialize data on page load
loadData();