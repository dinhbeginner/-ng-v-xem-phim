<template>
  <div class="news-page">
    <!-- Page Header -->
    <section class="page-header">
      <div class="container">
        <h1 class="page-title">Tin Tức</h1>
        <p class="page-subtitle">Cập nhật tin tức mới nhất về phim và rạp chiếu</p>
      </div>
    </section>

    <!-- News Categories -->
    <section class="categories-section">
      <div class="container">
        <div class="category-tabs">
          <button 
            v-for="category in categories" 
            :key="category.id"
            class="category-tab"
            :class="{ active: selectedCategory === category.id }"
            @click="selectedCategory = category.id"
          >
            <i :class="category.icon"></i>
            {{ category.name }}
          </button>
        </div>
      </div>
    </section>

    <!-- Featured News -->
    <section class="featured-news-section">
      <div class="container">
        <div class="featured-news" v-if="featuredNews">
          <div class="featured-image">
            <img :src="featuredNews.image" :alt="featuredNews.title">
            <div class="featured-overlay"></div>
          </div>
          <div class="featured-content">
            <span class="news-badge">{{ featuredNews.category }}</span>
            <h2 class="featured-title">{{ featuredNews.title }}</h2>
            <p class="featured-excerpt">{{ featuredNews.excerpt }}</p>
            <div class="news-meta">
              <span><i class="fas fa-calendar"></i> {{ featuredNews.date }}</span>
              <span><i class="fas fa-eye"></i> {{ featuredNews.views }} lượt xem</span>
            </div>
            <button class="btn btn-primary" @click="viewNews(featuredNews)">
              Đọc tiếp <i class="fas fa-arrow-right"></i>
            </button>
          </div>
        </div>
      </div>
    </section>

    <!-- News Grid -->
    <section class="news-grid-section">
      <div class="container">
        <div class="news-grid">
          <div 
            v-for="news in filteredNews" 
            :key="news.id" 
            class="news-card"
            @click="viewNews(news)"
          >
            <div class="news-image">
              <img :src="news.image" :alt="news.title">
              <span class="news-category-badge">{{ news.category }}</span>
            </div>
            <div class="news-content">
              <h3 class="news-title">{{ news.title }}</h3>
              <p class="news-excerpt">{{ news.excerpt }}</p>
              <div class="news-footer">
                <span class="news-date"><i class="fas fa-calendar"></i> {{ news.date }}</span>
                <span class="news-views"><i class="fas fa-eye"></i> {{ news.views }}</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Load More -->
        <div class="load-more">
          <button class="btn btn-outline" @click="loadMore">
            <i class="fas fa-plus"></i> Xem thêm tin tức
          </button>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const selectedCategory = ref('all')

const categories = ref([
  { id: 'all', name: 'Tất cả', icon: 'fas fa-list' },
  { id: 'review', name: 'Review Phim', icon: 'fas fa-star' },
  { id: 'promo', name: 'Khuyến Mãi', icon: 'fas fa-gift' },
  { id: 'event', name: 'Sự Kiện', icon: 'fas fa-calendar-alt' },
  { id: 'industry', name: 'Tin Tức Lĩnh Vực', icon: 'fas fa-film' }
])

const newsData = ref([
  {
    id: 1,
    title: "Avengers 5: Russo Brothers xác nhận tham gia dự án mới",
    excerpt: "Đạo diễn Anthony và Joe Russo sẽ trở lại với Vũ trụ Điện ảnh Marvel trong Avengers 5 với nhiều bất ngờ...",
    content: "Chi tiết nội dung...",
    image: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=800",
    category: "Tin Tức Lĩnh Vực",
    date: "15/01/2025",
    views: 12500,
    featured: true
  },
  {
    id: 2,
    title: "Review Dune: Part Two - Siêu phẩm khoa học viễn tưởng",
    excerpt: "Denis Villeneuve một lần nữa chứng minh tài năng đạo diễn với phần tiếp theo của Dune...",
    content: "Chi tiết nội dung...",
    image: "https://images.unsplash.com/photo-1541963463532-d68292c34b19?w=800",
    category: "Review Phim",
    date: "14/01/2025",
    views: 8900,
    featured: false
  },
  {
    id: 3,
    title: "Khuyến mãi Tết Nguyên Đán 2025 - Giảm 50% vé xem phim",
    excerpt: "Nhân dịp Tết Nguyên Đán, DCINE mang đến chương trình khuyến mãi đặc biệt...",
    content: "Chi tiết nội dung...",
    image: "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=800",
    category: "Khuyến Mãi",
    date: "13/01/2025",
    views: 15600,
    featured: false
  },
  {
    id: 4,
    title: "CGV mở rộng hệ thống rạp chiếu tại Việt Nam",
    excerpt: " Chuỗi rạp CGV vừa công bố kế hoạch mở thêm 20 cụm rạp mới trên toàn quốc...",
    content: "Chi tiết nội dung...",
    image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=800",
    category: "Tin Tức Lĩnh Vực",
    date: "12/01/2025",
    views: 6200,
    featured: false
  },
  {
    id: 5,
    title: "Sonic 3 chính thức công bố ngày khởi chiếu tại Việt Nam",
    excerpt: "Phim hoạt hình Sonic the Hedgehog 3 sẽ có mặt tại các rạp chiếu Việt Nam vào dịp Tết...",
    content: "Chi tiết nội dung...",
    image: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=800",
    category: "Tin Tức Lĩnh Vực",
    date: "11/01/2025",
    views: 9800,
    featured: false
  },
  {
    id: 6,
    title: "Sự kiện premiere Avengers: Doomsday tại Hà Nội",
    excerpt: "Buổi chiếu đặc biệt ra mắt phim Avengers: Doomsday sẽ được tổ chức tại...",
    content: "Chi tiết nội dung...",
    image: "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=800",
    category: "Sự Kiện",
    date: "10/01/2025",
    fans: 4500,
    views: 11200,
    featured: false
  },
  {
    id: 7,
    title: "Top 10 phim hay nhất năm 2024 không nên bỏ lỡ",
    excerpt: "Những bộ phim đã để lại dấu ấn đặc biệt trong năm 2024 và được khán giả đánh giá cao...",
    content: "Chi tiết nội dung...",
    image: "https://images.unsplash.com/photo-1535016120720-40c646be5580?w=800",
    category: "Review Phim",
    date: "09/01/2025",
    views: 23400,
    featured: false
  },
  {
    id: 8,
    title: "Combo Tết DCINE - Mua 1 tặng 1 bắp nước",
    excerpt: "Đặt vé online nhân dịp Tết Nguyên Đán, nhận ngay ưu đãi combo bắp nước...",
    content: "Chi tiết nội dung...",
    image: "https://images.unsplash.com/photo-1582139329536-e7284fece509?w=800",
    category: "Khuyến Mãi",
    date: "08/01/2025",
    views: 18700,
    featured: false
  },
  {
    id: 9,
    title: "James Cameron xác nhận Avatar 3 sẽ ra mắt năm 2025",
    excerpt: "Đạo diễn James Cameron vừa tiết lộ ngày phát hành chính thức của Avatar 3...",
    content: "Chi tiết nội dung...",
    image: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=800",
    category: "Tin Tức Lĩnh Vực",
    date: "07/01/2025",
    views: 14300,
    featured: false
  }
])

const featuredNews = computed(() => {
  return newsData.value.find(n => n.featured)
})

const filteredNews = computed(() => {
  if (selectedCategory.value === 'all') {
    return newsData.value.filter(n => !n.featured)
  }
  return newsData.value.filter(n => !n.featured && n.category.toLowerCase().includes(getCategoryKey(selectedCategory.value)))
})

const getCategoryKey = (id) => {
  const categoryMap = {
    'review': 'review',
    'promo': 'khuyến',
    'event': 'sự kiện',
    'industry': 'lĩnh vực'
  }
  return categoryMap[id] || ''
}

const viewNews = (news) => {
  // In a real app, navigate to news detail page
  alert(`Đang xem: ${news.title}`)
}

const loadMore = () => {
  alert('Tính năng đang được phát triển!')
}
</script>

<style scoped>
.news-page {
  padding-top: 70px;
}

/* Page Header */
.page-header {
  background: linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%);
  padding: 60px 0;
  text-align: center;
}

.page-title {
  font-size: 42px;
  font-weight: 700;
  color: #fff;
  margin-bottom: 15px;
}

.page-subtitle {
  color: #aaa;
  font-size: 16px;
}

/* Categories */
.categories-section {
  background: #1a1a2e;
  padding: 20px 0;
  position: sticky;
  top: 70px;
  z-index: 100;
}

.category-tabs {
  display: flex;
  gap: 15px;
  overflow-x: auto;
  padding-bottom: 5px;
}

.category-tab {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 25px;
  background: #0f0f1a;
  border: 2px solid transparent;
  border-radius: 25px;
  cursor: pointer;
  transition: all 0.3s;
  white-space: nowrap;
  color: #888;
  font-size: 14px;
}

.category-tab:hover {
  border-color: #e50914;
  color: #fff;
}

.category-tab.active {
  background: #e50914;
  border-color: #e50914;
  color: #fff;
}

.category-tab i {
  font-size: 14px;
}

/* Featured News */
.featured-news-section {
  padding: 40px 0;
  background: #0f0f1a;
}

.featured-news {
  display: flex;
  gap: 40px;
  background: #1a1a2e;
  border-radius: 15px;
  overflow: hidden;
}

.featured-image {
  position: relative;
  width: 550px;
  flex-shrink: 0;
}

.featured-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  min-height: 350px;
}

.featured-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(to right, transparent, rgba(0,0,0,0.8));
}

.featured-content {
  flex: 1;
  padding: 40px 40px 40px 0;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.news-badge {
  display: inline-block;
  background: #e50914;
  color: #fff;
  padding: 5px 15px;
  border-radius: 3px;
  font-size: 12px;
  font-weight: 600;
  margin-bottom: 15px;
  width: fit-content;
}

.featured-title {
  font-size: 28px;
  font-weight: 700;
  color: #fff;
  margin-bottom: 15px;
  line-height: 1.3;
}

.featured-excerpt {
  color: #aaa;
  font-size: 15px;
  line-height: 1.7;
  margin-bottom: 20px;
}

.news-meta {
  display: flex;
  gap: 25px;
  color: #666;
  font-size: 14px;
  margin-bottom: 25px;
}

.news-meta span {
  display: flex;
  align-items: center;
  gap: 8px;
}

.news-meta i {
  color: #e50914;
}

/* News Grid */
.news-grid-section {
  padding: 40px 0 60px;
  background: #0a0a14;
}

.news-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 25px;
}

.news-card {
  background: #1a1a2e;
  border-radius: 12px;
  overflow: hidden;
  cursor: pointer;
  transition: all 0.3s;
}

.news-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 15px 40px rgba(229, 9, 20, 0.2);
}

.news-image {
  position: relative;
  height: 200px;
  overflow: hidden;
}

.news-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s;
}

.news-card:hover .news-image img {
  transform: scale(1.05);
}

.news-category-badge {
  position: absolute;
  top: 12px;
  left: 12px;
  background: #e50914;
  color: #fff;
  padding: 4px 12px;
  border-radius: 3px;
  font-size: 11px;
  font-weight: 600;
}

.news-content {
  padding: 20px;
}

.news-title {
  font-size: 17px;
  font-weight: 600;
  color: #fff;
  margin-bottom: 10px;
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.news-excerpt {
  color: #888;
  font-size: 14px;
  line-height: 1.6;
  margin-bottom: 15px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.news-footer {
  display: flex;
  justify-content: space-between;
  color: #666;
  font-size: 13px;
}

.news-date, .news-views {
  display: flex;
  align-items: center;
  gap: 5px;
}

.news-footer i {
  color: #e50914;
}

/* Load More */
.load-more {
  text-align: center;
  margin-top: 40px;
}

/* Responsive */
@media (max-width: 992px) {
  .featured-news {
    flex-direction: column;
  }
  
  .featured-image {
    width: 100%;
    height: 250px;
  }
  
  .featured-content {
    padding: 25px;
  }
  
  .news-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .page-title {
    font-size: 32px;
  }
  
  .featured-title {
    font-size: 22px;
  }
  
  .category-tabs {
    justify-content: flex-start;
  }
}

@media (max-width: 480px) {
  .news-grid {
    grid-template-columns: 1fr;
  }
  
  .news-meta {
    flex-direction: column;
    gap: 10px;
  }
}
</style>
