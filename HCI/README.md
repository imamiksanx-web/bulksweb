# 🎯 BULKS - Sistem Nutrisi untuk Mahasiswa

Aplikasi web lengkap yang membantu mahasiswa mengatur pola makan, memantau kalori, memilih 500+ resep murah, dan mencapai target tubuh ideal.

## 🚀 Fitur Lengkap

### 📊 **Dashboard Komprehensif**
- Overview statistik harian (BMI, TDEE, target kalori)
- Quick access ke semua fitur
- Real-time lifestyle score
- Progress tracking visual

### 🧮 **Kalkulator Gizi Canggih**
- BMI Calculator dengan status kesehatan
- BMR calculation (Mifflin-St Jeor Equation)
- TDEE calculation dengan activity level
- Target kalori otomatis (bulking/cutting/maintain)
- Macro targets (protein, carbs, fat)
- 150+ rekomendasi program personal

### 🍽 **500+ Resep Sehat**
- Grid/List view dengan toggle
- Advanced search functionality
- Filter by category dan price range
- Favorite system
- Detail nutrisi lengkap
- Estimasi biaya masak

### 💪 **Progress Tracker**
- Weight tracking dengan foto
- Timeline visual progress
- Photo upload functionality
- Statistik perubahan berat
- Target progress tracking

### ❤️ **Lifestyle Tracker**
- Input harian: tidur, olahraga, screen time, makan, stres
- Automatic scoring system (0-100%)
- Weekly trend visualization
- Progress bars per kategori
- Real-time feedback

### ✅ **Todo List Harian**
- Add/delete/complete tasks
- Progress tracking dengan percentage
- Auto-reset setiap pukul 00:00
- Manual reset option
- Tips produktivitas

## 🛠 Teknologi

### **Frontend**
- **HTML5** dengan semantic markup
- **Tailwind CSS** untuk styling modern
- **Font Awesome** untuk icons
- **Vanilla JavaScript** untuk interaktivitas
- **Responsive Design** (mobile-first)

### **Backend/Storage**
- **LocalStorage** untuk data persistence
- **JSON** untuk data structure
- **Client-side processing** untuk performance

## 📱 Responsive Design

Aplikasi fully responsive dengan:
- Mobile-first approach
- Touch-friendly interface
- Adaptive layouts
- Optimized untuk berbagai screen sizes

## 🎨 UI/UX Features

- Modern gradient effects
- Smooth animations dan transitions
- Card hover effects
- Progress bars dan visual feedback
- Clean dan intuitive navigation
- Loading states dan error handling

## 📁 Struktur File

```
bulks-app/
├── index.html              # Landing page utama
├── calculator.html          # Kalkulator gizi
├── recipes.html            # 500+ resep sehat
├── progress.html           # Progress tracker
├── lifestyle.html          # Lifestyle tracker
├── todos.html              # Todo list harian
├── script.js              # JavaScript logic
└── README.md              # Dokumentasi
```

## 🚀 Cara Menggunakan

### **1. Buka Aplikasi**
```bash
# Buka index.html di browser
open index.html
```

### **2. Registrasi**
1. Klik "Mulai Sekarang" di landing page
2. Isi data lengkap (nama, email, tinggi, berat, target)
3. Buat password minimal 6 karakter
4. Klik "Daftar Sekarang"

### **3. Login**
1. Klik "Masuk" di landing page
2. Masukkan email dan password
3. Klik "Masuk"

### **4. Navigasi Fitur**
- **Dashboard**: Overview lengkap progress Anda
- **Kalkulator**: Hitung kebutuhan nutrisi personal
- **Resep**: Jelajahi 500+ resep sehat
- **Progress**: Track perubahan berat badan
- **Lifestyle**: Monitor gaya hidup sehari-hari
- **Todo**: Kelola tugas harian

## 🎯 Target Pengguna

### **Mahasiswa yang ingin:**
- **Bulking**: Naik berat badan dengan cara sehat
- **Cutting**: Turun berat badan dengan mempertahankan otot
- **Maintain**: Pertahankan berat ideal dengan gaya hidup sehat

### **Fitur Unggulan untuk Mahasiswa:**
- Resep murah (Rp 10,000/harian)
- Quick meal preparation
- Budget-friendly nutrition
- Time-efficient workouts
- Study-life balance tracking

## 💾 Data Storage

Aplikasi menggunakan **LocalStorage** untuk:
- User profiles dan credentials
- Progress history
- Lifestyle logs
- Todo lists
- Favorite recipes
- Settings dan preferences

## 🔒 Keamanan

- Password hashing (basic implementation)
- Input validation
- Data encryption (localStorage)
- Session management
- Secure data handling

## 📊 Scoring System

### **Lifestyle Score Calculation:**
- **Tidur** (0-25 poin): 7-9 jam = optimal
- **Olahraga** (0-25 poin): 30+ menit = optimal
- **Screen Time** (0-25 poin): <2 jam = optimal
- **Makan** (0-15 poin): 4-6x = optimal
- **Stres** (0-10 poin): 1-3 = optimal

### **Score Interpretation:**
- **80-100%**: Excellent
- **60-79%**: Good
- **40-59%**: Fair
- **0-39%**: Poor

## 🎨 Customization

### **Warna Tema:**
- Primary: Orange (#ff6b35)
- Secondary: Blue (#3b82f6)
- Success: Green (#10b981)
- Warning: Yellow (#f59e0b)
- Error: Red (#ef4444)

### **Typography:**
- Font: System UI stack
- Headings: Bold, 2xl-4xl
- Body: Regular, base-lg
- Responsive text sizing

## 📱 Browser Support

- ✅ Chrome 80+
- ✅ Firefox 75+
- ✅ Safari 13+
- ✅ Edge 80+
- ✅ Mobile browsers

## 🚀 Performance Optimization

- Lazy loading untuk images
- Efficient DOM manipulation
- Minimal external dependencies
- Optimized animations
- Fast data retrieval

## 🔄 Future Enhancements

- [ ] Cloud sync untuk multi-device
- [ ] Advanced analytics dashboard
- [ ] Social sharing features
- [ ] Meal planning calendar
- [ ] Workout video integration
- [ ] Community features
- [ ] Premium recipes

## 🐛 Troubleshooting

### **Common Issues:**
1. **Data tidak tersimpan**: Pastikan browser support localStorage
2. **Foto tidak upload**: Check file size dan format
3. **Score tidak update**: Refresh halaman dan cek input
4. **Login gagal**: Verify email dan password

### **Solution:**
- Clear browser cache
- Update browser ke versi terbaru
- Check JavaScript enabled
- Verify internet connection

## 📄 License

MIT License - Free untuk penggunaan personal dan komersial

## 👥 Kontribusi

Welcome untuk kontribusi:
1. Fork repository
2. Create feature branch
3. Submit pull request
4. Follow coding standards

## 📞 Support

Untuk bantuan dan pertanyaan:
- 📧 Email: support@bulks.app
- 💬 Discord: [Community Server]
- 📱 WhatsApp: [Support Number]

---

**🎯 BULKS - Transformasi Hidup Sehat Mahasiswa Indonesia**

*Made with ❤️ for Indonesian Students*