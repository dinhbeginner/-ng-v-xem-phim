<template>
  <div id="app">
    <!-- Header -->
    <header class="main-header">
      <div class="container header-content">
        <router-link to="/" class="logo">
          <span class="logo-icon">🎬</span>
          <span class="logo-text">DCINE</span>
        </router-link>
        
        <nav class="main-nav">
          <router-link to="/" class="nav-link" :class="{ active: $route.path === '/' }">
            <i class="fas fa-home"></i> Trang Chủ
          </router-link>
          <router-link to="/movies" class="nav-link" :class="{ active: $route.path === '/movies' }">
            <i class="fas fa-film"></i> Phim Đang Chiếu
          </router-link>
          <router-link to="/schedule" class="nav-link" :class="{ active: $route.path === '/schedule' }">
            <i class="fas fa-calendar-alt"></i> Lịch Chiếu
          </router-link>
          <router-link to="/news" class="nav-link" :class="{ active: $route.path === '/news' }">
            <i class="fas fa-newspaper"></i> Tin Tức
          </router-link>
          <router-link to="/contact" class="nav-link" :class="{ active: $route.path === '/contact' }">
            <i class="fas fa-address-book"></i> Liên Hệ
          </router-link>
        </nav>

        <div class="header-actions">
          <button class="search-btn">
            <i class="fas fa-search"></i>
          </button>
          <button class="login-btn">
            <i class="fas fa-user"></i> Đăng Nhập
          </button>
        </div>
      </div>
    </header>

    <!-- Main Content -->
    <main>
      <router-view v-slot="{ Component }">
        <transition name="fade" mode="out-in">
          <component :is="Component" />
        </transition>
      </router-view>
    </main>

    <!-- Footer -->
    <footer class="main-footer">
      <div class="container">
        <div class="footer-content">
          <div class="footer-section">
            <h4>Về DCINE</h4>
            <ul>
              <li><router-link to="/">Giới thiệu</router-link></li>
              <li><router-link to="/news">Tin tức</router-link></li>
              <li><a href="#">Tuyển dụng</a></li>
              <li><router-link to="/contact">Liên hệ</router-link></li>
            </ul>
          </div>
          <div class="footer-section">
            <h4>Phim</h4>
            <ul>
              <li><router-link to="/movies">Phim đang chiếu</router-link></li>
              <li><router-link to="/movies">Phim sắp chiếu</router-link></li>
              <li><router-link to="/schedule">Lịch chiếu</router-link></li>
              <li><router-link to="/news">Khuyến mãi</router-link></li>
            </ul>
          </div>
          <div class="footer-section">
            <h4>Hỗ trợ</h4>
            <ul>
              <li><router-link to="/contact">Câu hỏi thường gặp</router-link></li>
              <li><a href="#">Chính sách bảo mật</a></li>
              <li><a href="#">Điều khoản sử dụng</a></li>
              <li><router-link to="/contact">Hướng dẫn đặt vé</router-link></li>
            </ul>
          </div>
          <div class="footer-section">
            <h4>Kết nối</h4>
            <div class="social-links">
              <a href="#"><i class="fab fa-facebook-f"></i></a>
              <a href="#"><i class="fab fa-youtube"></i></a>
              <a href="#"><i class="fab fa-instagram"></i></a>
              <a href="#"><i class="fab fa-tiktok"></i></a>
            </div>
            <div class="contact-info">
              <p><i class="fas fa-phone"></i> 1900 0000</p>
              <p><i class="fas fa-envelope"></i> support@dcine.vn</p>
            </div>
          </div>
        </div>
        <div class="footer-bottom">
          <p>&copy; 2024 DCINE. All rights reserved.</p>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup>
</script>

<style>
@import './assets/css/main.css';

/* Header Styles */
.main-header {
  background: linear-gradient(to bottom, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.8) 100%);
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  padding: 15px 0;
}

.header-content {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.logo {
  display: flex;
  align-items: center;
  gap: 8px;
  text-decoration: none;
}

.logo-icon {
  font-size: 32px;
}

.logo-text {
  font-size: 28px;
  font-weight: 800;
  color: #e50914;
  letter-spacing: 2px;
}

.main-nav {
  display: flex;
  gap: 30px;
}

.nav-link {
  color: #fff;
  text-decoration: none;
  font-weight: 500;
  font-size: 14px;
  padding: 8px 0;
  position: relative;
  transition: color 0.3s;
  display: flex;
  align-items: center;
  gap: 6px;
}

.nav-link:hover,
.nav-link.active {
  color: #e50914;
}

.nav-link::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  width: 0;
  height: 2px;
  background: #e50914;
  transition: width 0.3s;
}

.nav-link:hover::after,
.nav-link.active::after {
  width: 100%;
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 15px;
}

.search-btn {
  width: 40px;
  height: 40px;
  border: none;
  background: transparent;
  color: #fff;
  font-size: 18px;
  cursor: pointer;
  border-radius: 50%;
  transition: background 0.3s;
}

.search-btn:hover {
  background: rgba(255,255,255,0.1);
}

.login-btn {
  padding: 10px 20px;
  border: 2px solid #e50914;
  background: transparent;
  color: #e50914;
  font-weight: 600;
  border-radius: 5px;
  cursor: pointer;
  transition: all 0.3s;
}

.login-btn:hover {
  background: #e50914;
  color: #fff;
}

/* Footer Styles */
.main-footer {
  background: #0a0a14;
  padding: 60px 0 20px;
  margin-top: 60px;
}

.footer-content {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 40px;
  margin-bottom: 40px;
}

.footer-section h4 {
  color: #fff;
  font-size: 16px;
  margin-bottom: 20px;
  position: relative;
}

.footer-section h4::after {
  content: '';
  position: absolute;
  bottom: -8px;
  left: 0;
  width: 40px;
  height: 2px;
  background: #e50914;
}

.footer-section ul {
  list-style: none;
  padding: 0;
}

.footer-section ul li {
  margin-bottom: 12px;
}

.footer-section ul li a {
  color: #888;
  text-decoration: none;
  font-size: 14px;
  transition: color 0.3s;
}

.footer-section ul li a:hover {
  color: #e50914;
}

.footer-section ul li router-link {
  color: #888;
  text-decoration: none;
  font-size: 14px;
  transition: color 0.3s;
}

.footer-section ul li router-link:hover {
  color: #e50914;
}

.social-links {
  display: flex;
  gap: 15px;
  margin-bottom: 20px;
}

.social-links a {
  width: 40px;
  height: 40px;
  background: #1a1a2e;
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  transition: all 0.3s;
}

.social-links a:hover {
  background: #e50914;
  transform: translateY(-3px);
}

.contact-info p {
  color: #888;
  font-size: 14px;
  margin-bottom: 8px;
  display: flex;
  align-items: center;
  gap: 8px;
}

.footer-bottom {
  text-align: center;
  padding-top: 20px;
  border-top: 1px solid #1a1a2e;
}

.footer-bottom p {
  color: #666;
  font-size: 14px;
}

/* Responsive */
@media (max-width: 992px) {
  .main-nav {
    display: none;
  }
  
  .footer-content {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 576px) {
  .footer-content {
    grid-template-columns: 1fr;
  }
}
</style>
