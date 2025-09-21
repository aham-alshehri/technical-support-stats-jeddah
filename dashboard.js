let maintenanceData = [
  {
    id: 1,
    deviceNumber: "LP-001",
    deviceType: "HuAWEI",
    startDate: "2025-01-01",
    endDate: "2025-12-31",
    status: "ساري",
    company: "HuAWEI"
  },
  {
    id: 2,
    deviceNumber: "LP-002",
    deviceType: "HuAWEI",
    startDate: "2024-01-01",
    endDate: "2024-12-31",
    status: "ساري",
    company: "HuAWEI"
  }
];

// Check authentication
function checkAuth() {
  const isLoggedIn = localStorage.getItem('isLoggedIn');
  const userRole = localStorage.getItem('userRole');
  
  if (!isLoggedIn || userRole !== 'owner') {
    window.location.href = 'login.html';
    return false;
  }
  return true;
}

// Logout function
function logout() {
  localStorage.removeItem('isLoggedIn');
  localStorage.removeItem('userRole');
  window.location.href = 'login.html';
}

// Show section
function showSection(sectionName, event) {
  // Hide all sections
  document.querySelectorAll('.dashboard-section').forEach(section => {
    section.classList.remove('active');
  });
  
  // Remove active class from all nav buttons
  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.classList.remove('active');
  });
  
  // Show selected section
  document.getElementById(sectionName + '-section').classList.add('active');
  
  // Add active class to clicked button
  event.target.classList.add('active');
  
  // Load data for the section
  if (sectionName === 'surveys') {
    loadSurveysTable();
  } else if (sectionName === 'laptops') {
    loadLaptopsTable();
  } else if (sectionName === 'maintenance') {
    loadMaintenanceTable();
  }
}

// Load surveys table
function loadSurveysTable() {
  const tbody = document.getElementById('surveysTableBody');
  tbody.innerHTML = '';
  
  surveysData.forEach(survey => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${survey.name}</td>
      <td>${survey.supervisor}</td>
      <td>${survey.devices}</td>
      <td>${survey.status}</td>
      <td>${survey.endDate}</td>
      <td>
        <div class="action-buttons">
          <button class="edit-btn" onclick="editSurvey(${survey.id})">تعديل</button>
          <button class="delete-btn" onclick="deleteSurvey(${survey.id})">حذف</button>
        </div>
      </td>
    `;
    tbody.appendChild(row);
  });
}

// Load laptops table
function loadLaptopsTable() {
  const tbody = document.getElementById('laptopsTableBody');
  tbody.innerHTML = '';
  
  laptopsData.forEach(laptop => {
    const row = document.createElement('tr');
    
    // Format and display receipt date
    let receiptDisplay = '';
    if (laptop.receiveDate && laptop.receiveDate.trim() !== '') {
      // Convert date format if needed (YYYY-MM-DD to DD/MM/YYYY)
      const dateStr = laptop.receiveDate;
      if (dateStr.includes('-')) {
        const [year, month, day] = dateStr.split('-');
        receiptDisplay = `${day}/${month}/${year}`;
      } else {
        receiptDisplay = dateStr;
      }
    } else {
      receiptDisplay = 'لا يزال مع الموظف';
    }
    
    row.innerHTML = `
      <td>${laptop.employee}</td>
      <td>${laptop.deviceNumber}</td>
      <td>${laptop.deviceType}</td>
      <td>${laptop.deliveryDate}</td>
      <td>${receiptDisplay}</td>
      <td>${laptop.status}</td>
      <td>
        <div class="action-buttons">
          <button class="edit-btn" onclick="editLaptop(${laptop.id})">تعديل</button>
          <button class="delete-btn" onclick="deleteLaptop(${laptop.id})">حذف</button>
        </div>
      </td>
    `;
    tbody.appendChild(row);
  });
}

// Load maintenance table
function loadMaintenanceTable() {
  const tbody = document.getElementById('maintenanceTableBody');
  tbody.innerHTML = '';
  
  maintenanceData.forEach(contract => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${contract.deviceNumber}</td>
      <td>${contract.deviceType}</td>
      <td>${contract.startDate}</td>
      <td>${contract.endDate}</td>
      <td>${contract.status}</td>
      <td>${contract.company}</td>
      <td>
        <div class="action-buttons">
          <button class="edit-btn" onclick="editContract(${contract.id})">تعديل</button>
          <button class="delete-btn" onclick="deleteContract(${contract.id})">حذف</button>
        </div>
      </td>
    `;
    tbody.appendChild(row);
  });
}

// Statistics functions
function updateStat(statId, change) {
  const statElement = document.getElementById(statId);
  const currentValue = parseInt(statElement.textContent) || 0;
  const newValue = Math.max(0, currentValue + change); // Prevent negative values
  statElement.textContent = newValue;
  
  // Update the shared statistics data
  statisticsData[statId] = newValue;
  saveData();
  
  // Update main page counters if they exist (for when both pages are open)
  updateMainPageCounters();
}

// Function to update main page counters (if main page is open in another tab)
function updateMainPageCounters() {
  // Save data which will trigger the custom event
  saveData();
  
  // Also trigger storage event for cross-tab updates
  try {
    window.dispatchEvent(new StorageEvent('storage', {
      key: 'statisticsData',
      newValue: JSON.stringify(statisticsData)
    }));
  } catch (e) {
    console.log('Storage event dispatch failed, using alternative method');
  }
}

// Modal functions
function openModal(title, fields, data = {}) {
  document.getElementById('modalTitle').textContent = title;
  const modalFields = document.getElementById('modalFields');
  modalFields.innerHTML = '';
  
  fields.forEach(field => {
    const formGroup = document.createElement('div');
    formGroup.className = 'form-group';
    
    const label = document.createElement('label');
    label.textContent = field.label;
    label.setAttribute('for', field.name);
    
    let input;
    if (field.type === 'checkbox') {
      input = document.createElement('input');
      input.type = 'checkbox';
      input.checked = data[field.name] || false;
    } else if (field.type === 'select') {
      input = document.createElement('select');
      field.options.forEach(option => {
        const optionElement = document.createElement('option');
        optionElement.value = option.value;
        optionElement.textContent = option.text;
        input.appendChild(optionElement);
      });
    } else {
      input = document.createElement('input');
      input.type = field.type || 'text';
      input.value = data[field.name] || '';
    }
    
    input.name = field.name;
    input.id = field.name;
    if (field.type !== 'checkbox') {
      input.value = data[field.name] || '';
    }
    if (field.required) input.required = true;
    
    formGroup.appendChild(label);
    formGroup.appendChild(input);
    modalFields.appendChild(formGroup);
  });
  
  document.getElementById('modal').style.display = 'block';
}

function closeModal() {
  document.getElementById('modal').style.display = 'none';
  document.getElementById('modalForm').reset();
}

// Survey functions
function addNewSurvey() {
  const fields = [
    { name: 'name', label: 'اسم المسح', required: true },
    { name: 'supervisor', label: 'اسم المشرف', required: true },
    { name: 'devices', label: 'عدد الأجهزة المستلمة', type: 'number', required: true },
    { name: 'status', label: 'حالة المسح', type: 'select', options: [
      { value: 'لم ينتهِ', text: 'لم ينتهِ' },
      { value: 'انتهى', text: 'انتهى' },
      { value: 'متوقف', text: 'متوقف' }
    ]},
    { name: 'endDate', label: 'تاريخ انتهاء المسح', type: 'date', required: true }
  ];
  
  openModal('إضافة مسح جديد', fields);
  
  document.getElementById('modalForm').onsubmit = function(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const newSurvey = {
      id: Date.now(),
      name: formData.get('name'),
      supervisor: formData.get('supervisor'),
      devices: parseInt(formData.get('devices')),
      status: formData.get('status'),
      endDate: formData.get('endDate')
    };
    
    surveysData.push(newSurvey);
    saveData();
    loadSurveysTable();
    closeModal();
  };
}

function editSurvey(id) {
  const survey = surveysData.find(s => s.id === id);
  if (!survey) return;
  
  const fields = [
    { name: 'name', label: 'اسم المسح', required: true },
    { name: 'supervisor', label: 'اسم المشرف', required: true },
    { name: 'devices', label: 'عدد الأجهزة المستلمة', type: 'number', required: true },
    { name: 'status', label: 'حالة المسح', type: 'select', options: [
      { value: 'لم ينتهِ', text: 'لم ينتهِ' },
      { value: 'انتهى', text: 'انتهى' },
      { value: 'متوقف', text: 'متوقف' }
    ]},
    { name: 'endDate', label: 'تاريخ انتهاء المسح', type: 'date', required: true }
  ];
  
  openModal('تعديل المسح', fields, survey);
  
  document.getElementById('modalForm').onsubmit = function(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    
    survey.name = formData.get('name');
    survey.supervisor = formData.get('supervisor');
    survey.devices = parseInt(formData.get('devices'));
    survey.status = formData.get('status');
    survey.endDate = formData.get('endDate');
    
    saveData();
    loadSurveysTable();
    closeModal();
  };
}

function deleteSurvey(id) {
  if (confirm('هل أنت متأكد من حذف هذا المسح؟')) {
    surveysData = surveysData.filter(s => s.id !== id);
    saveData();
    loadSurveysTable();
  }
}

// Laptop functions
function addNewLaptop() {
  const fields = [
    { name: 'employee', label: 'اسم الموظف', required: true },
    { name: 'deviceNumber', label: 'رقم الجهاز', required: true },
    { name: 'deviceType', label: 'نوع الجهاز', required: true },
    { name: 'deliveryDate', label: 'تاريخ تسليم العهدة', type: 'date', required: true },
    { name: 'receiveDate', label: 'تاريخ استلام العهدة', type: 'date' },
    { name: 'setReceiveDateNow', label: 'تعيين تاريخ الاستلام إلى الآن', type: 'checkbox' },
    { name: 'status', label: 'حالة الجهاز', type: 'select', options: [
      { value: 'مستلم', text: 'مستلم' },
      { value: 'مُسلم', text: 'مُسلم' },
      { value: 'تحت الصيانة', text: 'تحت الصيانة' },
      { value: 'معطل', text: 'معطل' }
    ]}
  ];
  
  openModal('إضافة جهاز جديد', fields);
  
  // Add event listener for the checkbox after modal opens
  // Wait for modal to be fully rendered
  requestAnimationFrame(() => {
    const checkbox = document.getElementById('setReceiveDateNow');
    const receiveDateInput = document.getElementById('receiveDate');
    
    if (checkbox && receiveDateInput) {
      console.log('Setting up checkbox event listener');
      checkbox.addEventListener('change', function() {
        console.log('Checkbox changed:', this.checked);
        if (this.checked) {
          const today = new Date();
          const year = today.getFullYear();
          const month = String(today.getMonth() + 1).padStart(2, '0');
          const day = String(today.getDate()).padStart(2, '0');
          const dateString = `${year}-${month}-${day}`;
          console.log('Setting date to:', dateString);
          receiveDateInput.value = dateString;
          receiveDateInput.disabled = true;
        } else {
          console.log('Clearing date input');
          receiveDateInput.disabled = false;
          receiveDateInput.value = '';
        }
      });
    } else {
      console.error('Checkbox or date input not found');
    }
  });
  
  document.getElementById('modalForm').onsubmit = function(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    
    // Handle automatic receipt date setting
    const setNowCheckbox = document.getElementById('setReceiveDateNow');
    let receiveDate = formData.get('receiveDate');
    
    console.log('Form submission - checkbox checked:', setNowCheckbox?.checked);
    console.log('Form submission - receiveDate value:', receiveDate);
    
    if (setNowCheckbox && setNowCheckbox.checked) {
      const today = new Date();
      const year = today.getFullYear();
      const month = String(today.getMonth() + 1).padStart(2, '0');
      const day = String(today.getDate()).padStart(2, '0');
      receiveDate = `${year}-${month}-${day}`;
      console.log('Setting receiveDate from checkbox:', receiveDate);
    }
    
    const newLaptop = {
      id: Date.now(),
      employee: formData.get('employee'),
      deviceNumber: formData.get('deviceNumber'),
      deviceType: formData.get('deviceType'),
      deliveryDate: formData.get('deliveryDate'),
      receiveDate: receiveDate,
      status: formData.get('status')
    };
    
    console.log('New laptop data:', newLaptop);
    laptopsData.push(newLaptop);
    saveData();
    loadLaptopsTable();
    closeModal();
  };
}

function editLaptop(id) {
  const laptop = laptopsData.find(l => l.id === id);
  if (!laptop) return;
  
  const fields = [
    { name: 'employee', label: 'اسم الموظف', required: true },
    { name: 'deviceNumber', label: 'رقم الجهاز', required: true },
    { name: 'deviceType', label: 'نوع الجهاز', required: true },
    { name: 'deliveryDate', label: 'تاريخ تسليم العهدة', type: 'date', required: true },
    { name: 'receiveDate', label: 'تاريخ استلام العهدة', type: 'date' },
    { name: 'setReceiveDateNow', label: 'تعيين تاريخ الاستلام إلى الآن', type: 'checkbox' },
    { name: 'status', label: 'حالة الجهاز', type: 'select', options: [
      { value: 'مستلم', text: 'مستلم' },
      { value: 'مُسلم', text: 'مُسلم' },
      { value: 'تحت الصيانة', text: 'تحت الصيانة' },
      { value: 'معطل', text: 'معطل' }
    ]}
  ];
  
  openModal('تعديل الجهاز', fields, laptop);
  
  // Add event listener for the checkbox after modal opens
  requestAnimationFrame(() => {
    const checkbox = document.getElementById('setReceiveDateNow');
    const receiveDateInput = document.getElementById('receiveDate');
    
    if (checkbox && receiveDateInput) {
      console.log('Setting up edit checkbox event listener');
      checkbox.addEventListener('change', function() {
        console.log('Edit checkbox changed:', this.checked);
        if (this.checked) {
          const today = new Date();
          const year = today.getFullYear();
          const month = String(today.getMonth() + 1).padStart(2, '0');
          const day = String(today.getDate()).padStart(2, '0');
          const dateString = `${year}-${month}-${day}`;
          console.log('Setting edit date to:', dateString);
          receiveDateInput.value = dateString;
          receiveDateInput.disabled = true;
        } else {
          console.log('Clearing edit date input');
          receiveDateInput.disabled = false;
        }
      });
    } else {
      console.error('Edit checkbox or date input not found');
    }
  });
  
  document.getElementById('modalForm').onsubmit = function(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    
    // Handle automatic receipt date setting
    const setNowCheckbox = document.getElementById('setReceiveDateNow');
    let receiveDate = formData.get('receiveDate');
    
    console.log('Edit form submission - checkbox checked:', setNowCheckbox?.checked);
    console.log('Edit form submission - receiveDate value:', receiveDate);
    
    if (setNowCheckbox && setNowCheckbox.checked) {
      const today = new Date();
      const year = today.getFullYear();
      const month = String(today.getMonth() + 1).padStart(2, '0');
      const day = String(today.getDate()).padStart(2, '0');
      receiveDate = `${year}-${month}-${day}`;
      console.log('Setting edit receiveDate from checkbox:', receiveDate);
    }
    
    laptop.employee = formData.get('employee');
    laptop.deviceNumber = formData.get('deviceNumber');
    laptop.deviceType = formData.get('deviceType');
    laptop.deliveryDate = formData.get('deliveryDate');
    laptop.receiveDate = receiveDate;
    laptop.status = formData.get('status');
    
    console.log('Updated laptop data:', laptop);
    saveData();
    loadLaptopsTable();
    closeModal();
  };
}

function deleteLaptop(id) {
  if (confirm('هل أنت متأكد من حذف هذا الجهاز؟')) {
    laptopsData = laptopsData.filter(l => l.id !== id);
    saveData();
    loadLaptopsTable();
  }
}

// Maintenance contract functions
function addNewContract() {
  const fields = [
    { name: 'deviceNumber', label: 'رقم الجهاز', required: true },
    { name: 'deviceType', label: 'نوع الجهاز', required: true },
    { name: 'startDate', label: 'تاريخ بداية العقد', type: 'date', required: true },
    { name: 'endDate', label: 'تاريخ انتهاء العقد', type: 'date', required: true },
    { name: 'status', label: 'حالة العقد', type: 'select', options: [
      { value: 'ساري', text: 'ساري' },
      { value: 'منتهي', text: 'منتهي' },
      { value: 'معلق', text: 'معلق' }
    ]},
    { name: 'company', label: 'الشركة المتعاقدة', required: true }
  ];
  
  openModal('إضافة عقد صيانة جديد', fields);
  
  document.getElementById('modalForm').onsubmit = function(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const newContract = {
      id: Date.now(),
      deviceNumber: formData.get('deviceNumber'),
      deviceType: formData.get('deviceType'),
      startDate: formData.get('startDate'),
      endDate: formData.get('endDate'),
      status: formData.get('status'),
      company: formData.get('company')
    };
    
    maintenanceData.push(newContract);
    loadMaintenanceTable();
    closeModal();
  };
}

function editContract(id) {
  const contract = maintenanceData.find(c => c.id === id);
  if (!contract) return;
  
  const fields = [
    { name: 'deviceNumber', label: 'رقم الجهاز', required: true },
    { name: 'deviceType', label: 'نوع الجهاز', required: true },
    { name: 'startDate', label: 'تاريخ بداية العقد', type: 'date', required: true },
    { name: 'endDate', label: 'تاريخ انتهاء العقد', type: 'date', required: true },
    { name: 'status', label: 'حالة العقد', type: 'select', options: [
      { value: 'ساري', text: 'ساري' },
      { value: 'منتهي', text: 'منتهي' },
      { value: 'معلق', text: 'معلق' }
    ]},
    { name: 'company', label: 'الشركة المتعاقدة', required: true }
  ];
  
  openModal('تعديل عقد الصيانة', fields, contract);
  
  document.getElementById('modalForm').onsubmit = function(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    
    contract.deviceNumber = formData.get('deviceNumber');
    contract.deviceType = formData.get('deviceType');
    contract.startDate = formData.get('startDate');
    contract.endDate = formData.get('endDate');
    contract.status = formData.get('status');
    contract.company = formData.get('company');
    
    loadMaintenanceTable();
    closeModal();
  };
}

function deleteContract(id) {
  if (confirm('هل أنت متأكد من حذف هذا العقد؟')) {
    maintenanceData = maintenanceData.filter(c => c.id !== id);
    loadMaintenanceTable();
  }
}

// Initialize dashboard
document.addEventListener('DOMContentLoaded', function() {
  if (!checkAuth()) return;
  
  // Load data first
  loadData();
  
  // Load statistics from shared data
  document.getElementById('totalDevices8').textContent = statisticsData.totalDevices8 || 832;
  document.getElementById('totalDevices11').textContent = statisticsData.totalDevices11 || 90;
  document.getElementById('inWarehouse').textContent = statisticsData.inWarehouse || 594;
  document.getElementById('inField').textContent = statisticsData.inField || 208;
  document.getElementById('damagedDevices').textContent = statisticsData.damagedDevices || 32;
  
  // Load initial data for all sections
  loadSurveysTable();
  loadLaptopsTable();
  loadMaintenanceTable();
  
  // Listen for data updates (same-tab synchronization)
  window.addEventListener('dataUpdated', function(e) {
    console.log('Data updated, refreshing dashboard displays');
    loadSurveysTable();
    loadLaptopsTable();
    
    // Update statistics displays
    const stats = e.detail.statistics;
    document.getElementById('totalDevices8').textContent = stats.totalDevices8 || 832;
    document.getElementById('totalDevices11').textContent = stats.totalDevices11 || 90;
    document.getElementById('inWarehouse').textContent = stats.inWarehouse || 594;
    document.getElementById('inField').textContent = stats.inField || 208;
    document.getElementById('damagedDevices').textContent = stats.damagedDevices || 32;
  });
  
  // Listen for storage changes (cross-tab synchronization)
  window.addEventListener('storage', function(e) {
    if (e.key === 'statisticsData' || e.key === 'surveysData' || e.key === 'laptopsData') {
      console.log('Storage changed, reloading data');
      loadData();
      loadSurveysTable();
      loadLaptopsTable();
      
      // Update statistics displays
      document.getElementById('totalDevices8').textContent = statisticsData.totalDevices8 || 832;
      document.getElementById('totalDevices11').textContent = statisticsData.totalDevices11 || 90;
      document.getElementById('inWarehouse').textContent = statisticsData.inWarehouse || 594;
      document.getElementById('inField').textContent = statisticsData.inField || 208;
      document.getElementById('damagedDevices').textContent = statisticsData.damagedDevices || 32;
    }
  });
  
  // Close modal when clicking outside
  window.onclick = function(event) {
    const modal = document.getElementById('modal');
    if (event.target === modal) {
      closeModal();
    }
  };
});