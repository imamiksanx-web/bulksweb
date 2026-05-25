// Global variables
let currentUser = null;
let todos = [];
let lifestyleData = {};
let progressData = [];
let recipes = [];
let favorites = [];

// Initialize app
document.addEventListener('DOMContentLoaded', function() {
    loadUserData();
    initializeApp();
});

// App initialization
function initializeApp() {
    // Load sample data
    loadSampleRecipes();
    loadSampleProgress();
    loadSampleTodos();
    
    // Check if user is logged in
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        showDashboard();
    }
}

// Navigation functions
function toggleMobileMenu() {
    const menu = document.getElementById('mobileMenu');
    menu.classList.toggle('hidden');
}

function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}

// Auth Modal functions
function showAuthModal(type) {
    const modal = document.getElementById('authModal');
    const title = document.getElementById('authModalTitle');
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    
    if (type === 'login') {
        title.textContent = 'Masuk';
        loginForm.classList.remove('hidden');
        registerForm.classList.add('hidden');
    } else {
        title.textContent = 'Daftar Sekarang';
        loginForm.classList.add('hidden');
        registerForm.classList.remove('hidden');
    }
}

function closeAuthModal() {
    const modal = document.getElementById('authModal');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
}

function switchToRegister() {
    document.getElementById('authModalTitle').textContent = 'Daftar Sekarang';
    document.getElementById('loginForm').classList.add('hidden');
    document.getElementById('registerForm').classList.remove('hidden');
}

function switchToLogin() {
    document.getElementById('authModalTitle').textContent = 'Masuk';
    document.getElementById('loginForm').classList.remove('hidden');
    document.getElementById('registerForm').classList.add('hidden');
}

// Auth handlers
function handleLogin() {
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    if (!email || !password) {
        alert('Mohon lengkapi semua field');
        return;
    }
    
    // Simulate login (in real app, this would be API call)
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
        currentUser = user;
        localStorage.setItem('currentUser', JSON.stringify(user));
        closeAuthModal();
        showSuccessModal('Login berhasil! Selamat datang kembali.');
        setTimeout(() => {
            showDashboard();
        }, 1500);
    } else {
        alert('Email atau password salah');
    }
}

function handleRegister() {
    const name = document.getElementById('registerName').value;
    const email = document.getElementById('registerEmail').value;
    const height = document.getElementById('registerHeight').value;
    const weight = document.getElementById('registerWeight').value;
    const target = document.getElementById('registerTarget').value;
    const password = document.getElementById('registerPassword').value;
    const confirmPassword = document.getElementById('registerConfirmPassword').value;
    
    if (!name || !email || !height || !weight || !target || !password || !confirmPassword) {
        alert('Mohon lengkapi semua field');
        return;
    }
    
    if (password !== confirmPassword) {
        alert('Password tidak cocok');
        return;
    }
    
    if (password.length < 6) {
        alert('Password minimal 6 karakter');
        return;
    }
    
    // Simulate registration (in real app, this would be API call)
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    
    if (users.find(u => u.email === email)) {
        alert('Email sudah terdaftar');
        return;
    }
    
    const newUser = {
        id: Date.now().toString(),
        name,
        email,
        height: parseFloat(height),
        weight: parseFloat(weight),
        target,
        password,
        createdAt: new Date().toISOString()
    };
    
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    
    currentUser = newUser;
    localStorage.setItem('currentUser', JSON.stringify(newUser));
    
    closeAuthModal();
    showSuccessModal('Registrasi berhasil! Selamat datang di BULKS.');
    setTimeout(() => {
        showDashboard();
    }, 1500);
}

// Success modal
function showSuccessModal(message) {
    const modal = document.getElementById('successModal');
    const messageEl = document.getElementById('successMessage');
    messageEl.textContent = message;
    modal.classList.remove('hidden');
    modal.classList.add('flex');
}

function closeSuccessModal() {
    const modal = document.getElementById('successModal');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
}

// Dashboard functions
function showDashboard() {
    if (!currentUser) return;
    
    // Create dashboard HTML
    const dashboardHTML = createDashboardHTML();
    document.body.innerHTML = dashboardHTML;
    
    // Initialize dashboard
    initializeDashboard();
}

function createDashboardHTML() {
    return `
        <!DOCTYPE html>
        <html lang="id">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>BULKS - Dashboard</title>
            <script src="https://cdn.tailwindcss.com"></script>
            <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
            <style>
                .card-hover { transition: all 0.3s ease; }
                .card-hover:hover { transform: translateY(-5px); box-shadow: 0 20px 40px rgba(0,0,0,0.1); }
                .progress-ring { transform: rotate(-90deg); transform-origin: 50% 50%; }
            </style>
        </head>
        <body class="bg-gray-50">
            <!-- Navigation -->
            <nav class="bg-white shadow-sm border-b">
                <div class="container mx-auto px-4">
                    <div class="flex justify-between h-16">
                        <div class="flex items-center">
                            <div class="flex items-center gap-2">
                                <div class="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center">
                                    <i class="fas fa-bullseye text-white"></i>
                                </div>
                                <span class="text-xl font-bold text-gray-900">BULKS</span>
                            </div>
                        </div>
                        <div class="flex items-center gap-4">
                            <div class="flex items-center gap-2">
                                <i class="fas fa-user text-gray-500"></i>
                                <span class="text-sm text-gray-700">${currentUser.name}</span>
                            </div>
                            <button onclick="logout()" class="text-gray-500 hover:text-gray-700">
                                <i class="fas fa-sign-out-alt"></i>
                            </button>
                        </div>
                    </div>
                </div>
            </nav>

            <!-- Main Content -->
            <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <!-- Welcome Section -->
                <div class="mb-8">
                    <h1 class="text-3xl font-bold text-gray-900 mb-2">
                        Selamat Datang Kembali, ${currentUser.name}! 👋
                    </h1>
                    <p class="text-gray-600">
                        Mari capai target ${currentUser.target} Anda hari ini
                    </p>
                </div>

                <!-- Stats Overview -->
                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    <div class="bg-white rounded-lg shadow p-6">
                        <div class="flex items-center justify-between mb-2">
                            <span class="text-sm font-medium text-gray-600">BMI</span>
                            <i class="fas fa-calculator text-orange-500"></i>
                        </div>
                        <div class="text-2xl font-bold text-gray-900">${calculateBMI()}</div>
                        <span class="text-xs text-gray-500">${getBMIStatus()}</span>
                    </div>

                    <div class="bg-white rounded-lg shadow p-6">
                        <div class="flex items-center justify-between mb-2">
                            <span class="text-sm font-medium text-gray-600">TDEE</span>
                            <i class="fas fa-fire text-blue-500"></i>
                        </div>
                        <div class="text-2xl font-bold text-gray-900">${calculateTDEE()}</div>
                        <span class="text-xs text-gray-500">kalori/hari</span>
                    </div>

                    <div class="bg-white rounded-lg shadow p-6">
                        <div class="flex items-center justify-between mb-2">
                            <span class="text-sm font-medium text-gray-600">Target Kalori</span>
                            <i class="fas fa-bullseye text-green-500"></i>
                        </div>
                        <div class="text-2xl font-bold text-gray-900">${calculateTargetCalories()}</div>
                        <span class="text-xs text-gray-500">${getCalorieAdjustment()}</span>
                    </div>

                    <div class="bg-white rounded-lg shadow p-6">
                        <div class="flex items-center justify-between mb-2">
                            <span class="text-sm font-medium text-gray-600">Berat Badan</span>
                            <i class="fas fa-weight text-purple-500"></i>
                        </div>
                        <div class="text-2xl font-bold text-gray-900">${currentUser.weight} kg</div>
                        <span class="text-xs text-gray-500">Tinggi: ${currentUser.height} cm</span>
                    </div>
                </div>

                <!-- Quick Actions -->
                <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
                    <div class="lg:col-span-2 bg-white rounded-lg shadow p-6">
                        <h2 class="text-xl font-semibold text-gray-900 mb-4">Quick Actions</h2>
                        <div class="grid grid-cols-2 gap-4">
                            <button onclick="showCalculator()" class="p-4 border rounded-lg hover:bg-gray-50 transition">
                                <i class="fas fa-calculator text-orange-500 text-2xl mb-2"></i>
                                <div class="text-sm">Kalkulator Gizi</div>
                            </button>
                            <button onclick="showRecipes()" class="p-4 border rounded-lg hover:bg-gray-50 transition">
                                <i class="fas fa-utensils text-green-500 text-2xl mb-2"></i>
                                <div class="text-sm">500+ Resep</div>
                            </button>
                            <button onclick="showProgress()" class="p-4 border rounded-lg hover:bg-gray-50 transition">
                                <i class="fas fa-chart-line text-blue-500 text-2xl mb-2"></i>
                                <div class="text-sm">Progress Tracker</div>
                            </button>
                            <button onclick="showLifestyle()" class="p-4 border rounded-lg hover:bg-gray-50 transition">
                                <i class="fas fa-heart text-purple-500 text-2xl mb-2"></i>
                                <div class="text-sm">Lifestyle</div>
                            </button>
                        </div>
                    </div>

                    <div class="bg-white rounded-lg shadow p-6">
                        <h2 class="text-xl font-semibold text-gray-900 mb-4">Today's Todo</h2>
                        <div id="dashboardTodos" class="space-y-2">
                            <!-- Todos will be loaded here -->
                        </div>
                        <button onclick="showTodos()" class="w-full mt-4 text-orange-500 hover:text-orange-600 text-sm">
                            Lihat Semua →
                        </button>
                    </div>
                </div>

                <!-- Lifestyle Score -->
                <div class="bg-white rounded-lg shadow p-6">
                    <h2 class="text-xl font-semibold text-gray-900 mb-4">Lifestyle Score Hari Ini</h2>
                    <div class="grid grid-cols-1 md:grid-cols-4 gap-6">
                        <div class="text-center">
                            <div class="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
                                <i class="fas fa-bed text-blue-600 text-xl"></i>
                            </div>
                            <h4 class="font-semibold">Tidur</h4>
                            <div class="text-lg font-bold text-blue-600">7.5h</div>
                            <div class="w-full bg-gray-200 rounded-full h-2 mt-2">
                                <div class="bg-blue-600 h-2 rounded-full" style="width: 94%"></div>
                            </div>
                        </div>
                        <div class="text-center">
                            <div class="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-2">
                                <i class="fas fa-running text-green-600 text-xl"></i>
                            </div>
                            <h4 class="font-semibold">Olahraga</h4>
                            <div class="text-lg font-bold text-green-600">45m</div>
                            <div class="w-full bg-gray-200 rounded-full h-2 mt-2">
                                <div class="bg-green-600 h-2 rounded-full" style="width: 75%"></div>
                            </div>
                        </div>
                        <div class="text-center">
                            <div class="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-2">
                                <i class="fas fa-utensils text-orange-600 text-xl"></i>
                            </div>
                            <h4 class="font-semibold">Makan</h4>
                            <div class="text-lg font-bold text-orange-600">4x</div>
                            <div class="w-full bg-gray-200 rounded-full h-2 mt-2">
                                <div class="bg-orange-600 h-2 rounded-full" style="width: 80%"></div>
                            </div>
                        </div>
                        <div class="text-center">
                            <div class="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-2">
                                <i class="fas fa-mobile-alt text-purple-600 text-xl"></i>
                            </div>
                            <h4 class="font-semibold">Screen Time</h4>
                            <div class="text-lg font-bold text-purple-600">3h</div>
                            <div class="w-full bg-gray-200 rounded-full h-2 mt-2">
                                <div class="bg-purple-600 h-2 rounded-full" style="width: 60%"></div>
                            </div>
                        </div>
                    </div>
                    <div class="mt-6 text-center">
                        <div class="text-3xl font-bold text-orange-500 mb-2">77%</div>
                        <p class="text-gray-600">Lifestyle Score Hari Ini</p>
                    </div>
                </div>
            </main>

            <script src="script.js"></script>
        </body>
        </html>
    `;
}

function initializeDashboard() {
    loadDashboardTodos();
}

function loadDashboardTodos() {
    const todosContainer = document.getElementById('dashboardTodos');
    if (!todosContainer) return;
    
    const todayTodos = todos.filter(todo => {
        const todoDate = new Date(todo.date).toDateString();
        const today = new Date().toDateString();
        return todoDate === today;
    }).slice(0, 4);
    
    if (todayTodos.length === 0) {
        todosContainer.innerHTML = '<p class="text-gray-500 text-sm">Belum ada todo hari ini</p>';
        return;
    }
    
    todosContainer.innerHTML = todayTodos.map(todo => `
        <div class="flex items-center gap-2 text-sm">
            <i class="fas fa-${todo.completed ? 'check-circle text-green-500' : 'circle text-gray-300'}"></i>
            <span class="${todo.completed ? 'line-through text-gray-500' : 'text-gray-700'}">${todo.task}</span>
        </div>
    `).join('');
}

// Calculator functions
function calculateBMI() {
    const heightInMeters = currentUser.height / 100;
    const bmi = currentUser.weight / (heightInMeters * heightInMeters);
    return bmi.toFixed(1);
}

function getBMIStatus() {
    const bmi = parseFloat(calculateBMI());
    if (bmi < 18.5) return 'Underweight';
    if (bmi < 25) return 'Normal';
    if (bmi < 30) return 'Overweight';
    return 'Obese';
}

function calculateTDEE() {
    // Simplified TDEE calculation
    const bmr = 10 * currentUser.weight + 6.25 * currentUser.height - 5 * 25 + 5; // Assuming age 25 and male
    const tdee = bmr * 1.5; // Assuming moderate activity
    return Math.round(tdee);
}

function calculateTargetCalories() {
    const tdee = calculateTDEE();
    if (currentUser.target === 'bulking') return tdee + 300;
    if (currentUser.target === 'cutting') return tdee - 300;
    return tdee;
}

function getCalorieAdjustment() {
    if (currentUser.target === 'bulking') return '+300 dari TDEE';
    if (currentUser.target === 'cutting') return '-300 dari TDEE';
    return 'Sama dengan TDEE';
}

// Navigation functions for different sections
function showCalculator() {
    window.location.href = 'calculator.html';
}

function showRecipes() {
    window.location.href = 'recipes.html';
}

function showProgress() {
    window.location.href = 'progress.html';
}

function showLifestyle() {
    window.location.href = 'lifestyle.html';
}

function showTodos() {
    window.location.href = 'todos.html';
}

function logout() {
    localStorage.removeItem('currentUser');
    currentUser = null;
    window.location.href = 'index.html';
}

// Load sample data
function loadSampleRecipes() {
    recipes = [
        {
            id: 1,
            name: 'Ayam Bakar Madu',
            ingredients: '500g dada ayam, 3 sdm madu, 2 sdm kecap, bumbu halus',
            steps: 'Marinasi ayam dengan bumbu, bakar hingga matang',
            calories: 350,
            protein: 45,
            carbs: 25,
            fat: 8,
            estimatedCost: 15000,
            category: 'protein',
            image: 'https://picsum.photos/seed/ayam/300/200.jpg'
        },
        {
            id: 2,
            name: 'Nasi Merah dengan Telur',
            ingredients: '100g nasi merah, 2 butir telur, sayuran',
            steps: 'Masak nasi merah, orak-arik telur dengan sayuran',
            calories: 420,
            protein: 28,
            carbs: 45,
            fat: 12,
            estimatedCost: 8000,
            category: 'karbohidrat',
            image: 'https://picsum.photos/seed/nasi/300/200.jpg'
        },
        {
            id: 3,
            name: 'Salmon Panggang',
            ingredients: '200g salmon fillet, lemon, olive oil, herbs',
            steps: 'Panggang salmon dengan bumbu hingga matang',
            calories: 380,
            protein: 42,
            carbs: 5,
            fat: 22,
            estimatedCost: 35000,
            category: 'protein',
            image: 'https://picsum.photos/seed/salmon/300/200.jpg'
        },
        {
            id: 4,
            name: 'Oatmeal dengan Buah',
            ingredients: '50g oatmeal, 200ml susu, pisang, berries',
            steps: 'Masak oatmeal dengan susu, tambahkan potongan buah',
            calories: 280,
            protein: 12,
            carbs: 42,
            fat: 6,
            estimatedCost: 10000,
            category: 'sarapan',
            image: 'https://picsum.photos/seed/oatmeal/300/200.jpg'
        },
        {
            id: 5,
            name: 'Smoothie Protein',
            ingredients: '1 scoop protein powder, 200ml almond milk, banana, peanut butter',
            steps: 'Blend semua ingredients hingga smooth',
            calories: 320,
            protein: 35,
            carbs: 28,
            fat: 8,
            estimatedCost: 12000,
            category: 'minuman',
            image: 'https://picsum.photos/seed/smoothie/300/200.jpg'
        },
        {
            id: 6,
            name: 'Tumis Sayuran',
            ingredients: 'Broccoli, wortel, paprika, tofu, saus tiram',
            steps: 'Tumis sayuran dengan tofu dan bumbu',
            calories: 180,
            protein: 15,
            carbs: 20,
            fat: 6,
            estimatedCost: 7000,
            category: 'vegetarian',
            image: 'https://picsum.photos/seed/tumis/300/200.jpg'
        }
    ];
}

function loadSampleProgress() {
    progressData = [
        {
            id: 1,
            date: new Date().toISOString(),
            weight: currentUser.weight,
            photo: 'https://picsum.photos/seed/progress1/200/200.jpg'
        }
    ];
}

function loadSampleTodos() {
    todos = [
        {
            id: 1,
            task: 'Minum 2L air',
            completed: true,
            date: new Date().toISOString()
        },
        {
            id: 2,
            task: 'Olahraga 30 menit',
            completed: false,
            date: new Date().toISOString()
        },
        {
            id: 3,
            task: 'Makan 5x sehari',
            completed: false,
            date: new Date().toISOString()
        },
        {
            id: 4,
            task: 'Tidur 8 jam',
            completed: false,
            date: new Date().toISOString()
        }
    ];
}

function loadUserData() {
    // Load saved data from localStorage
    const savedTodos = localStorage.getItem('todos');
    const savedProgress = localStorage.getItem('progress');
    const savedFavorites = localStorage.getItem('favorites');
    
    if (savedTodos) todos = JSON.parse(savedTodos);
    if (savedProgress) progressData = JSON.parse(savedProgress);
    if (savedFavorites) favorites = JSON.parse(savedFavorites);
}

// Save data to localStorage
function saveData() {
    localStorage.setItem('todos', JSON.stringify(todos));
    localStorage.setItem('progress', JSON.stringify(progressData));
    localStorage.setItem('favorites', JSON.stringify(favorites));
}