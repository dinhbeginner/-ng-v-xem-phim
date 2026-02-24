# 🎬 DCINE - Movie Booking System

Dự án đặt vé xem phim được xây dựng bằng Vue.js 3 với giao diện hiện đại theo phong cách dcine.vn.

## 📁 Cấu Trúc Dự án

```
movie-booking-vue/
├── index.html              # Entry HTML
├── package.json            # Dependencies
├── vite.config.js         # Vite configuration
├── .gitignore
└── src/
    ├── main.js            # Vue app entry
    ├── App.vue           # Root component with header/footer
    ├── router/
    │   └── index.js      # Routing configuration
    ├── views/
    │   ├── HomeView.vue           # Trang chủ với phim đang chiếu
    │   ├── MovieDetailView.vue    # Chi tiết phim và chọn suất
    │   ├── SeatSelectionView.vue  # Chọn ghế ngồi
    │   └── ConfirmationView.vue   # Xác nhận đặt vé
    ├── data/
    │   └── movies.js     # Dữ liệu phim (20 phim)
    └── assets/
        └── css/
            └── main.css  # Styles
```

## 🚀 Cách Chạy Dự án

```
bash
# Di chuyển vào thư mục dự án
cd movie-booking-vue

# Cài đặt dependencies
npm install

# Chạy development server
npm run dev
```

Truy cập: **http://localhost:3000/**

## ✨ Tính Năng

### 1. Trang Chủ
- Banner hero với phim nổi bật
- Tab chọn ngày xem phim (14 ngày)
- Danh sách phim đang chiếu với poster, đánh giá, giá vé
- Phần phim sắp chiếu
- Thiết kế responsive

### 2. Chi Tiết Phim
- Thông tin phim đầy đủ (thể loại, đạo diễn, thời lượng, mô tả)
- Nút đặt vé nhanh
- Chọn suất chiếu theo ngày
- Hiển thị giá vé theo suất

### 3. Chọn Ghế Ngồi
- Sơ đồ ghế ngồi trực quan (8 hàng x 12 ghế)
- Phân biệt ghế thường và ghế VIP
- Tính năng chọn/bỏ chọn ghế
- Tính tổng tiền tự động
- Hiển thị thông tin đặt vé trước khi xác nhận

### 4. Xác Nhận & In Vé
- Mẫu vé điện tử đẹp mắt
- Hiển thị đầy đủ thông tin: phim, ngày, giờ, ghế, tổng tiền
- Mã vé barcode
- Nút in vé và tải vé
- Quay về trang chủ

## 🎨 Giao Diện

- Màu chủ đạo: Đỏ (#e50914)
- Dark theme hiện đại
- Header với menu điều hướng
- Footer với thông tin liên hệ
- Hiệu ứng chuyển trang mượt mà

## 🛠️ Công Nghệ Sử Dụng

- **Vue.js 3**: Framework JavaScript
- **Vue Router 4**: Quản lý routing
- **Vite**: Build tool
- **Font Awesome 6**: Icons
- **Google Fonts**: Font Poppins

## 📱 Responsive

Ứng dụng được tối ưu cho:
- Desktop (1200px+)
- Tablet (768px - 1199px)
- Mobile (320px - 767px)

## 📝 Lưu ý

- Đây là phiên bản demo với dữ liệu mẫu
- Hình ảnh phim được lấy từ Unsplash
- Dữ liệu sẽ mất khi refresh trang

---

© 2024 DCINE - Movie Booking System
