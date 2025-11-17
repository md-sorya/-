// Sample student data for demonstration
let studentsData = [
  {
    name: "أحمد محمد العلي",
    cardNumber: "1234567890",
    seatNumber: "001",
    academicYear: "2024-2025",
    semester: "first",
    stage: "ابتدائي",
    academicClass: "الصف الأول", // New field
    studentClass: "أول أ",
    grades: {
      arabic: 85,
      math: 92,
      science: 88,
      english: 78,
      islamic: 95,
      social: 82
    }
  },
  {
    name: "فاطمة أحمد السعد",
    cardNumber: "1234567891",
    seatNumber: "002",
    academicYear: "2024-2025",
    semester: "first",
    stage: "متوسط",
    academicClass: "الصف الثاني", // New field
    studentClass: "ثاني ب",
    grades: {
      arabic: 92,
      math: 88,
      science: 90,
      english: 85,
      islamic: 98,
      social: 87
    }
  },
  {
    name: "محمد عبدالله القحطاني",
    cardNumber: "1234567892",
    seatNumber: "003",
    academicYear: "2024-2025",
    semester: "first",
    stage: "ثانوي",
    academicClass: "الصف الثالث", // New field
    studentClass: "ثالث ج",
    grades: {
      arabic: 78,
      math: 85,
      science: 82,
      english: 76,
      islamic: 88,
      social: 80
    }
  }
];

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
  // Save initial data to localStorage if not exists
  if (!localStorage.getItem('studentsData')) {
    localStorage.setItem('studentsData', JSON.stringify(studentsData));
  }

  // Load data from localStorage
  studentsData = JSON.parse(localStorage.getItem('studentsData')) || [];

  // Initialize page-specific functionality
  initializeCurrentPage();
});

function initializeCurrentPage() {
  const currentPage = window.location.pathname.split('/').pop();
  
  switch(currentPage) {
    case 'results.html':
      initializeResultsPage();
      break;
    case 'admin.html':
      initializeAdminPage();
      break;
    case 'dashboard.html':
      initializeDashboard();
      break;
    default:
      initializeHomePage();
  }
}

// Home page initialization
function initializeHomePage() {
  // Mobile menu toggle
  const hamburger = document.querySelector('.hamburger');
  const navMenu = document.querySelector('.nav-menu');
  
  if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
      navMenu.classList.toggle('active');
    });
  }

  // Smooth scrolling for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth'
        });
      }
    });
  });
}

// Results page initialization
function initializeResultsPage() {
  const resultsForm = document.getElementById('resultsForm');
  const academicStageSelect = document.getElementById('academicStage');
  const academicClassSelect = document.getElementById('academicClass');

  if (resultsForm) {
    resultsForm.addEventListener('submit', function(e) {
      e.preventDefault();
      searchResults();
    });
  }

  if (academicStageSelect && academicClassSelect) {
    academicStageSelect.addEventListener('change', () => populateAcademicClasses(academicStageSelect.value, academicClassSelect));
    // Initial population if a stage is pre-selected (e.g., from browser back button)
    populateAcademicClasses(academicStageSelect.value, academicClassSelect);
  }
}

// Admin page initialization
function initializeAdminPage() {
  const loginForm = document.getElementById('adminLoginForm');
  
  if (loginForm) {
    loginForm.addEventListener('submit', function(e) {
      e.preventDefault();
      handleAdminLogin();
    });
  }
}

// Dashboard initialization
function initializeDashboard() {
  // Check if user is logged in
  if (!sessionStorage.getItem('adminLoggedIn')) {
    window.location.href = 'admin.html';
    return;
  }

  const addStudentForm = document.getElementById('addStudentForm');
  const searchStudent = document.getElementById('searchStudent');
  const academicStageAddSelect = document.getElementById('academicStageAdd');
  const academicClassAddSelect = document.getElementById('academicClassAdd');
  
  if (addStudentForm) {
    addStudentForm.addEventListener('submit', function(e) {
      e.preventDefault();
      addNewStudent();
    });
  }

  if (searchStudent) {
    searchStudent.addEventListener('input', function() {
      filterStudents(this.value);
    });
  }

  if (academicStageAddSelect && academicClassAddSelect) {
    academicStageAddSelect.addEventListener('change', () => populateAcademicClasses(academicStageAddSelect.value, academicClassAddSelect));
    // Initial population
    populateAcademicClasses(academicStageAddSelect.value, academicClassAddSelect);
  }

  // Load students table
  loadStudentsTable();
}

// Function to populate academic classes based on stage
function populateAcademicClasses(stage, classSelectElement) {
  classSelectElement.innerHTML = '<option value="">اختر الصف</option>';
  classSelectElement.disabled = true;

  let classes = [];
  if (stage === 'ابتدائي') {
    classes = ['الصف الأول', 'الصف الثاني', 'الصف الثالث', 'الصف الرابع', 'الصف الخامس', 'الصف السادس'];
  } else if (stage === 'متوسط') {
    classes = ['الصف الأول', 'الصف الثاني', 'الصف الثالث'];
  } else if (stage === 'ثانوي') {
    classes = ['الصف الأول', 'الصف الثاني', 'الصف الثالث'];
  }

  if (classes.length > 0) {
    classes.forEach(cls => {
      const option = document.createElement('option');
      option.value = cls;
      option.textContent = cls;
      classSelectElement.appendChild(option);
    });
    classSelectElement.disabled = false;
  }
}


// Search for student results
function searchResults() {
  const cardNumber = document.getElementById('cardNumber').value.trim();
  const seatNumber = document.getElementById('seatNumber').value.trim();
  const academicYear = document.getElementById('academicYear').value;
  const academicStage = document.getElementById('academicStage').value; // New
  const academicClass = document.getElementById('academicClass').value; // New
  const semester = document.getElementById('semester').value;

  // Load current data from localStorage
  const currentData = JSON.parse(localStorage.getItem('studentsData')) || [];
  
  // Find student
  const student = currentData.find(s => 
    s.cardNumber === cardNumber && 
    s.seatNumber === seatNumber && 
    s.academicYear === academicYear &&
    s.stage === academicStage && // New
    s.academicClass === academicClass && // New
    s.semester === semester
  );

  const resultsDisplay = document.getElementById('resultsDisplay');
  const errorMessage = document.getElementById('errorMessage');

  if (student) {
    displayResults(student);
    resultsDisplay.style.display = 'block';
    errorMessage.style.display = 'none';
  } else {
    resultsDisplay.style.display = 'none';
    errorMessage.style.display = 'block';
  }
}

// Display student results
function displayResults(student) {
  // Update student info
  document.getElementById('studentName').textContent = student.name;
  document.getElementById('displaySeatNumber').textContent = student.seatNumber;
  document.getElementById('displayStage').textContent = student.stage || 'غير محدد';
  document.getElementById('displayAcademicClass').textContent = student.academicClass || 'غير محدد'; // New
  document.getElementById('displayClass').textContent = student.studentClass || 'غير محدد';
  document.getElementById('displaySemester').textContent = 
    student.semester === 'first' ? 'الفصل الأول' : 'الفصل الثاني';

  // Subject names in Arabic
  const subjects = {
    arabic: 'اللغة العربية',
    math: 'الرياضيات',
    science: 'العلوم',
    english: 'اللغة الإنجليزية',
    islamic: 'التربية الإسلامية',
    social: 'الاجتماعيات'
  };

  // Calculate totals
  let totalScore = 0;
  let maxScore = 0; 
  let hasGrades = student.grades && Object.keys(student.grades).length > 0;

  // Build grades table
  const gradesTableBody = document.getElementById('gradesTableBody');
  gradesTableBody.innerHTML = '';

  if (hasGrades) {
    Object.entries(student.grades).forEach(([subject, grade]) => {
      totalScore += grade;
      maxScore += 100; // Assuming each subject has a max of 100
      const row = document.createElement('tr');
      const gradeText = getGradeText(grade);
      
      row.innerHTML = `
        <td>${subjects[subject]}</td>
        <td>${grade}</td>
        <td>100</td>
        <td>${gradeText}</td>
      `;
      gradesTableBody.appendChild(row);
    });
  } else {
    const row = document.createElement('tr');
    row.innerHTML = `<td colspan="4">لم يتم إدخال الدرجات بعد.</td>`;
    gradesTableBody.appendChild(row);
  }

  // Calculate percentage
  const percentage = hasGrades ? ((totalScore / maxScore) * 100).toFixed(2) : 'N/A';
  const finalGrade = hasGrades ? getFinalGrade(percentage) : 'N/A';
  const passStatus = hasGrades ? (percentage >= 50 ? 'ناجح' : 'راسب') : 'N/A';

  // Update summary
  document.getElementById('totalScore').textContent = hasGrades ? `${totalScore} / ${maxScore}` : 'N/A';
  document.getElementById('percentage').textContent = hasGrades ? `${percentage}%` : 'N/A';
  document.getElementById('finalGrade').textContent = finalGrade;
  
  const passStatusElement = document.getElementById('passStatus');
  passStatusElement.textContent = passStatus;
  passStatusElement.className = `summary-value ${hasGrades ? (percentage >= 50 ? 'pass' : 'fail') : ''}`;
}

// Get grade text based on score
function getGradeText(score) {
  if (score >= 95) return 'ممتاز';
  if (score >= 85) return 'جيد جداً';
  if (score >= 75) return 'جيد';
  if (score >= 65) return 'مقبول';
  if (score >= 50) return 'ضعيف';
  return 'راسب';
}

// Get final grade based on percentage
function getFinalGrade(percentage) {
  if (percentage >= 95) return 'ممتاز';
  if (percentage >= 85) return 'جيد جداً';
  if (percentage >= 75) return 'جيد';
  if (percentage >= 65) return 'مقبول';
  if (percentage >= 50) return 'ضعيف';
  return 'راسب';
}

// Handle admin login
function handleAdminLogin() {
  const username = document.getElementById('username').value.trim();
  const password = document.getElementById('password').value.trim();
  const errorMessage = document.getElementById('loginError');

  // Simple authentication (in real app, this would be server-side)
  if (username === 'admin' && password === 'admin123') {
    sessionStorage.setItem('adminLoggedIn', 'true');
    window.location.href = 'dashboard.html';
  } else {
    errorMessage.style.display = 'block';
    setTimeout(() => {
      errorMessage.style.display = 'none';
    }, 3000);
  }
}

// Logout function
function logout() {
  sessionStorage.removeItem('adminLoggedIn');
  window.location.href = 'admin.html';
}

// Dashboard tab management
function showTab(tabName, event) {
  // Hide all tabs
  document.querySelectorAll('.tab-content').forEach(tab => {
    tab.classList.remove('active');
  });
  
  // Remove active class from all buttons
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.classList.remove('active');
  });
  
  // Show selected tab
  document.getElementById(tabName).classList.add('active');
  
  // Add active class to clicked button
  if (event && event.target) {
    event.target.classList.add('active');
  }
}

// Add new student
function addNewStudent() {
  // Get form data
  const studentData = {
    name: document.getElementById('studentNameAdd').value.trim(),
    cardNumber: document.getElementById('cardNumberAdd').value.trim(),
    seatNumber: document.getElementById('seatNumberAdd').value.trim(),
    academicYear: document.getElementById('academicYearAdd').value,
    semester: 'first', // Default to first semester, can be expanded later
    stage: document.getElementById('academicStageAdd').value,
    academicClass: document.getElementById('academicClassAdd').value, // New field
    studentClass: document.getElementById('studentClassAdd').value.trim(),
    grades: {} // Grades are added later
  };

  // Validate data
  if (!studentData.name || !studentData.cardNumber || !studentData.seatNumber || !studentData.academicYear || !studentData.stage || !studentData.academicClass || !studentData.studentClass) {
    showMessage('errorMessageDash', 'يرجى ملء جميع الحقول المطلوبة');
    return;
  }

  // Check for duplicates
  const currentData = JSON.parse(localStorage.getItem('studentsData')) || [];
  const duplicate = currentData.find(s => 
    s.cardNumber === studentData.cardNumber || 
    (s.seatNumber === studentData.seatNumber && s.academicYear === studentData.academicYear)
  );

  if (duplicate) {
    showMessage('errorMessageDash', 'طالب بنفس رقم البطاقة أو رقم الجلوس والسنة الدراسية موجود مسبقاً');
    return;
  }

  // Add student
  currentData.push(studentData);
  localStorage.setItem('studentsData', JSON.stringify(currentData));
  studentsData = currentData;

  // Reset form
  document.getElementById('addStudentForm').reset();
  // Re-populate academic classes to reset the dropdown state
  populateAcademicClasses('', document.getElementById('academicClassAdd'));
  
  // Show success message
  showMessage('successMessage', 'تم إضافة الطالب بنجاح!');
  
  // Refresh students table
  loadStudentsTable();
}

// Load students table
function loadStudentsTable() {
  const tableBody = document.getElementById('studentsTableBody');
  if (!tableBody) return;

  const currentData = JSON.parse(localStorage.getItem('studentsData')) || [];
  tableBody.innerHTML = '';

  currentData.forEach((student, index) => {
    let totalScore = 0;
    let maxScore = 0;
    if (student.grades && Object.keys(student.grades).length > 0) {
      totalScore = Object.values(student.grades).reduce((sum, grade) => sum + grade, 0);
      maxScore = Object.keys(student.grades).length * 100;
    }
    
    const percentage = maxScore > 0 ? ((totalScore / maxScore) * 100).toFixed(2) : 'N/A';
    
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${student.name}</td>
      <td>${student.cardNumber}</td>
      <td>${student.seatNumber}</td>
      <td>${student.academicYear}</td>
      <td>${student.stage || 'غير محدد'}</td>
      <td>${student.academicClass || 'غير محدد'}</td> <!-- New -->
      <td>${student.studentClass || 'غير محدد'}</td>
      <td>${maxScore > 0 ? totalScore : 'N/A'}</td>
      <td>${percentage}%</td>
      <td>
        <button class="action-btn edit-btn" onclick="editStudent(${index})">تعديل</button>
        <button class="action-btn delete-btn" onclick="deleteStudent(${index})">حذف</button>
      </td>
    `;
    tableBody.appendChild(row);
  });
}

// Filter students based on search
function filterStudents(searchTerm) {
  const tableBody = document.getElementById('studentsTableBody');
  const rows = tableBody.querySelectorAll('tr');
  
  rows.forEach(row => {
    const text = row.textContent.toLowerCase();
    const searchLower = searchTerm.toLowerCase();
    
    if (text.includes(searchLower)) {
      row.style.display = '';
    } else {
      row.style.display = 'none';
    }
  });
}

// Edit student (placeholder function)
function editStudent(index) {
  const currentData = JSON.parse(localStorage.getItem('studentsData')) || [];
  const student = currentData[index];
  
  // For demo purposes, just show an alert
  alert(`تعديل بيانات الطالب: ${student.name} (رقم البطاقة: ${student.cardNumber})\n\nهنا يمكنك إضافة أو تعديل الدرجات والمرحلة والصف والفصل.`);
  // In a real application, you would open an edit form pre-filled with student data
  // and allow updating grades, stage, academicClass, studentClass, etc.
}

// Delete student
function deleteStudent(index) {
  if (confirm('هل أنت متأكد من حذف هذا الطالب؟')) {
    const currentData = JSON.parse(localStorage.getItem('studentsData')) || [];
    currentData.splice(index, 1);
    localStorage.setItem('studentsData', JSON.stringify(currentData));
    studentsData = currentData;
    loadStudentsTable();
    showMessage('successMessage', 'تم حذف الطالب بنجاح');
  }
}

// Upload results file (placeholder function)
function uploadResults() {
  const fileInput = document.getElementById('resultsFile');
  const file = fileInput.files[0];
  
  if (!file) {
    alert('يرجى اختيار ملف');
    return;
  }
  
  // For demo purposes, just show success message
  alert('تم رفع الملف بنجاح! (وظيفة تجريبية - تتطلب معالجة ملفات Excel/CSV)');
  fileInput.value = '';
}

// Show message helper function
function showMessage(elementId, message) {
  const element = document.getElementById(elementId);
  if (element) {
    element.querySelector('p').textContent = message;
    element.style.display = 'block';
    setTimeout(() => {
      element.style.display = 'none';
    }, 3000);
  }
}

// Mobile menu toggle for all pages
document.addEventListener('DOMContentLoaded', function() {
  const hamburger = document.querySelector('.hamburger');
  const navMenu = document.querySelector('.nav-menu');
  
  if (hamburger && navMenu) {
    hamburger.addEventListener('click', function() {
      navMenu.classList.toggle('active');
    });
    
    // Close menu when clicking on a link
    navMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
      });
    });
  }
});

// Add smooth scrolling for all anchor links
document.addEventListener('DOMContentLoaded', function() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth'
        });
      }
    });
  });
});