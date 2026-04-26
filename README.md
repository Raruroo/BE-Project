# Marketplace - Jual Beli Barang Bekas Mahasiswa

Aplikasi web dan mobile responsive untuk menjual dan membeli barang bekas di antara mahasiswa dengan fitur autentikasi JWT, profil pengguna, dan listing produk.

## 📋 Fitur Utama

### Backend (Spring Boot)
- ✅ Autentikasi JWT dengan Refresh Token
- ✅ Registrasi & Login
- ✅ Manajemen Profil Pengguna (ubah email, phone, password)
- ✅ CRUD Produk
- ✅ Upload Foto Produk
- ✅ Pencarian Produk
- ✅ Manajemen Seller & Buyer
- ✅ Security dengan Spring Security
- ✅ Database MySQL dengan JPA

### Frontend (React)
- ✅ Responsive Design (Desktop & Mobile)
- ✅ Login & Register Page
- ✅ Home Page dengan Product Listing
- ✅ Search Produk
- ✅ Product Detail Page
- ✅ Sell Product Page (Publish Barang)
- ✅ User Profile Page
- ✅ Change Password
- ✅ Navbar dengan Menu
- ✅ Toast Notifications

## 🛠️ Tech Stack

### Backend
- Spring Boot 4.0.6
- Spring Security
- JWT (JJWT 0.12.3)
- MySQL
- JPA/Hibernate
- Maven

### Frontend
- React 18
- React Router v6
- Zustand (State Management)
- Axios
- Tailwind CSS
- Vite
- React Hot Toast

## 📁 Struktur Project

```
BE Project/
├── src/
│   ├── main/
│   │   ├── java/com/example/demo/
│   │   │   ├── config/          # Konfigurasi Security, Exception Handler
│   │   │   ├── controller/      # REST Controllers
│   │   │   ├── dto/             # Data Transfer Objects
│   │   │   ├── entity/          # JPA Entities
│   │   │   ├── exception/       # Custom Exceptions
│   │   │   ├── repository/      # JPA Repositories
│   │   │   ├── security/        # JWT & Security Filter
│   │   │   ├── service/         # Business Logic
│   │   │   └── util/            # JWT Token Provider
│   │   └── resources/
│   │       └── application.properties
│   └── test/
├── frontend/
│   ├── src/
│   │   ├── components/          # React Components
│   │   ├── pages/               # React Pages
│   │   ├── services/            # API Services
│   │   ├── context/             # Zustand Stores
│   │   ├── utils/               # Helper Functions
│   │   ├── styles/              # CSS/Tailwind
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   └── tailwind.config.js
└── pom.xml
```

## 🚀 Setup & Installation

### Backend Setup

1. **Install Dependencies & Build**
   ```bash
   cd "BE Project"
   mvn clean install
   ```

2. **Database Setup**
   - Buat database MySQL dengan nama `marketplace_db`
   - Update `application.properties`:
     ```properties
     spring.datasource.url=jdbc:mysql://localhost:3306/marketplace_db
     spring.datasource.username=root
     spring.datasource.password=your_password
     jwt.secret=your_super_secret_key_change_in_production
     ```

3. **Run Backend**
   ```bash
   mvn spring-boot:run
   ```
   Backend akan berjalan di `http://localhost:8080`

### Frontend Setup

1. **Install Dependencies**
   ```bash
   cd frontend
   npm install
   ```

2. **Run Development Server**
   ```bash
   npm run dev
   ```
   Frontend akan berjalan di `http://localhost:3000`

3. **Build untuk Production**
   ```bash
   npm run build
   ```

## 📚 API Endpoints

### Authentication
- `POST /api/auth/register` - Daftar akun baru
- `POST /api/auth/login` - Login
- `POST /api/auth/refresh` - Refresh token
- `POST /api/auth/logout` - Logout

### User
- `GET /api/users/profile` - Get profil user
- `GET /api/users/{id}` - Get user by ID
- `PUT /api/users/profile` - Update profil
- `POST /api/users/change-password` - Ubah password

### Products
- `GET /api/products` - Get semua produk
- `GET /api/products/{id}` - Get detail produk
- `GET /api/products/search?keyword=...` - Search produk
- `GET /api/products/user/{userId}` - Get produk dari user
- `POST /api/products` - Create produk (dengan upload foto)
- `PUT /api/products/{id}` - Update produk
- `DELETE /api/products/{id}` - Delete produk
- `POST /api/products/{id}/sold` - Mark produk sebagai terjual

## 🔐 Security

- ✅ Password di-hash dengan BCrypt
- ✅ JWT Token dengan expiry time
- ✅ Refresh Token untuk perpanjangan session
- ✅ CORS Configuration untuk frontend
- ✅ Input validation
- ✅ Custom exception handling

## 📱 Responsive Design

Aplikasi ini fully responsive dan siap untuk:
- Desktop (1024px ke atas)
- Tablet (768px - 1024px)
- Mobile (320px - 767px)

## 🔧 Konfigurasi

### JWT Configuration
Edit di `application.properties`:
```properties
jwt.secret=your_super_secret_key
jwt.expiration=86400000  # 24 jam
jwt.refresh-expiration=604800000  # 7 hari
```

### File Upload
```properties
file.upload-dir=uploads/products/
spring.servlet.multipart.max-file-size=10MB
spring.servlet.multipart.max-request-size=10MB
```

## 🐛 Troubleshooting

### Backend tidak bisa connect ke MySQL
- Pastikan MySQL sudah running
- Check username & password di `application.properties`
- Buat database `marketplace_db` jika belum ada

### Frontend tidak bisa call API
- Pastikan backend running di port 8080
- Check CORS configuration di SecurityConfig
- Lihat browser console untuk error details

### Upload foto gagal
- Pastikan folder `uploads/products/` sudah ada
- Check folder permissions
- Pastikan file size tidak lebih dari 10MB

## 📝 Catatan

- Nomor telepon penjual otomatis di-ambil dari profil user
- Setiap produk harus punya owner (seller)
- Product tidak bisa dihapus setelah dimark as sold (untuk audit trail)
- Search case-insensitive

## 🚀 Next Steps (Optional)

- [ ] Add payment gateway (Midtrans/Stripe)
- [ ] Add product ratings & reviews
- [ ] Add messaging system between buyer & seller
- [ ] Add admin dashboard
- [ ] Add product categories
- [ ] Add wishlist feature
- [ ] Add social login (Google/Facebook)

## 📄 License

MIT License

## 👨‍💻 Author

Marketplace Project for Students

---

**Happy Coding!** 🎉
