<template>
  <div>
    <!-- Hero Banner -->
    <section class="hero-banner" v-if="featuredMovie">
      <div class="hero-overlay"></div>
      <div class="hero-content container">
        <div class="hero-info">
          <span class="hero-label">ĐANG CHIẾU</span>
          <h1 class="hero-title">{{ featuredMovie.title }}</h1>
          <div class="hero-meta">
            <span><i class="fas fa-clock"></i> {{ featuredMovie.duration }}</span>
            <span><i class="fas fa-film"></i> {{ featuredMovie.genre }}</span>
            <span class="rating"><i class="fas fa-star"></i> {{ featuredMovie.rating }}</span>
          </div>
          <p class="hero-desc">{{ featuredMovie.description }}</p>
          <div class="hero-actions">
            <button class="btn btn-primary" @click="goToMovie(featuredMovie.id)">
              <i class="fas fa-ticket-alt"></i> Đặt Vé Ngay
            </button>
            <button class="btn btn-outline" @click="goToMovie(featuredMovie.id)">
              <i class="fas fa-info-circle"></i> Chi Tiết
            </button>
          </div>
        </div>
        <div class="hero-poster">
          <img :src="featuredMovie.poster" :alt="featuredMovie.title">
        </div>
      </div>
    </section>

    <!-- Date Tabs Section -->
    <section class="date-section">
      <div class="container">
        <div class="date-tabs-wrapper">
          <div 
            v-for="date in dates" 
            :key="date.fullDate"
            class="date-tab"
            :class="{ active: selectedDate === date.fullDate }"
            @click="selectDate(date.fullDate)"
          >
            <span class="day">{{ date.dayName }}</span>
            <span class="date">{{ date.date }}</span>
            <span class="month">Tháng {{ date.month }}</span>
          </div>
        </div>
      </div>
    </section>

    <!-- Movies Section -->
    <section class="movies-section">
      <div class="container">
        <h2 class="section-title">
          <i class="fas fa-film"></i>
          Phim {{ getDateLabel }}
        </h2>
        
        <div v-if="filteredMovies.length > 0" class="movie-list">
          <div 
            v-for="movie in filteredMovies" 
            :key="movie.id" 
            class="movie-item"
            @click="goToMovie(movie.id)"
          >
            <div class="movie-poster-wrapper">
              <img :src="movie.poster" :alt="movie.title" class="movie-poster">
              <div class="movie-overlay">
                <button class="btn btn-primary" @click.stop="goToMovie(movie.id)">
                  <i class="fas fa-ticket-alt"></i> Đặt Vé
                </button>
              </div>
            </div>
            <div class="movie-info">
              <h3 class="movie-title">{{ movie.title }}</h3>
              <div class="movie-meta">
                <span><i class="fas fa-clock"></i> {{ movie.duration }}</span>
                <span><i class="fas fa-tags"></i> {{ movie.genre }}</span>
              </div>
              <div class="movie-footer">
                <span class="movie-rating"><i class="fas fa-star"></i> {{ movie.rating }}</span>
                <span class="movie-price">{{ formatPrice(movie.price) }}</span>
              </div>
            </div>
          </div>
        </div>

        <div v-else class="no-movies">
          <i class="fas fa-film"></i>
          <p>Không có phim chiếu trong ngày này</p>
        </div>
      </div>
    </section>

    <!-- Coming Soon Section -->
    <section class="coming-soon-section">
      <div class="container">
        <h2 class="section-title">
          <i class="fas fa-clock"></i>
          Sắp Chiếu
        </h2>
        <div class="movie-list">
          <div 
            v-for="movie in comingSoonMovies" 
            :key="movie.id" 
            class="movie-item"
          >
            <div class="movie-poster-wrapper">
              <img :src="movie.poster" :alt="movie.title" class="movie-poster">
              <div class="coming-soon-badge">Sắp Chiếu</div>
            </div>
            <div class="movie-info">
              <h3 class="movie-title">{{ movie.title }}</h3>
              <div class="movie-meta">
                <span><i class="fas fa-clock"></i> {{ movie.duration }}</span>
                <span><i class="fas fa-tags"></i> {{ movie.genre }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { moviesData, formatPrice } from '../data/movies'

const router = useRouter()
const movies = ref(moviesData)
const selectedDate = ref('')

// Generate dates for tabs
const dates = computed(() => {
  const result = []
  const today = new Date()
  const dayNames = ['Chủ Nhật', 'Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6', 'Thứ 7']
  
  for (let i = 0; i < 14; i++) {
    const date = new Date(today)
    date.setDate(today.getDate() + i)
    result.push({
      fullDate: date.toISOString().split('T')[0],
      date: date.getDate(),
      month: date.getMonth() + 1,
      dayName: dayNames[date.getDay()]
    })
  }
  
  if (!selectedDate.value) {
    selectedDate.value = result[0].fullDate
  }
  
  return result
})

const featuredMovie = computed(() => {
  return movies.value[0]
})

const filteredMovies = computed(() => {
  // For demo, show all movies
  return movies.value.slice(0, 8)
})

const comingSoonMovies = computed(() => {
  return movies.value.slice(8, 12)
})

const getDateLabel = computed(() => {
  const today = new Date().toISOString().split('T')[0]
  if (selectedDate.value === today) {
    return 'Hôm Nay'
  }
  const tomorrow = new Date()
  tomorrow.setDate(tomorrow.getDate() + 1)
  if (selectedDate.value === tomorrow.toISOString().split('T')[0]) {
    return 'Ngày Mai'
  }
  return ''
})

const selectDate = (date) => {
  selectedDate.value = date
}

const goToMovie = (id) => {
  router.push(`/movie/${id}`)
}
</script>

<style scoped>
/* Hero Banner */
.hero-banner {
  position: relative;
  height: 500px;
  background: linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%);
  overflow: hidden;
}

.hero-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(to right, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.3) 100%);
}

.hero-content {
  position: relative;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-top: 80px;
}

.hero-info {
  max-width: 600px;
  z-index: 1;
}

.hero-label {
  display: inline-block;
  background: #e50914;
  color: white;
  padding: 5px 15px;
  border-radius: 3px;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 1px;
  margin-bottom: 15px;
}

.hero-title {
  font-size: 42px;
  font-weight: 700;
  margin-bottom: 15px;
  text-transform: uppercase;
  line-height: 1.2;
}

.hero-meta {
  display: flex;
  gap: 20px;
  margin-bottom: 20px;
  color: #aaa;
  font-size: 14px;
}

.hero-meta span {
  display: flex;
  align-items: center;
  gap: 6px;
}

.hero-meta .rating {
  color: #ffd700;
}

.hero-desc {
  color: #ccc;
  line-height: 1.6;
  margin-bottom: 25px;
}

.hero-actions {
  display: flex;
  gap: 15px;
}

.hero-poster {
  position: relative;
  z-index: 1;
}

.hero-poster img {
  width: 280px;
  height: 400px;
  object-fit: cover;
  border-radius: 10px;
  box-shadow: 0 20px 50px rgba(0,0,0,0.5);
}

/* Date Tabs */
.date-section {
  background: linear-gradient(to bottom, #1a1a2e, #0f0f1a);
  padding: 20px 0;
  position: sticky;
  top: 70px;
  z-index: 100;
}

.date-tabs-wrapper {
  display: flex;
  gap: 10px;
  overflow-x: auto;
  padding-bottom: 5px;
}

.date-tabs-wrapper::-webkit-scrollbar {
  height: 4px;
}

.date-tabs-wrapper::-webkit-scrollbar-thumb {
  background: #e50914;
  border-radius: 2px;
}

.date-tab {
  min-width: 80px;
  padding: 12px 15px;
  background: #1a1a2e;
  border: 2px solid transparent;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s;
  text-align: center;
}

.date-tab:hover {
  border-color: #e50914;
}

.date-tab.active {
  background: #e50914;
  border-color: #e50914;
}

.date-tab .day {
  display: block;
  font-size: 12px;
  color: #888;
  margin-bottom: 4px;
}

.date-tab.active .day {
  color: rgba(255,255,255,0.8);
}

.date-tab .date {
  display: block;
  font-size: 24px;
  font-weight: 700;
}

.date-tab .month {
  display: block;
  font-size: 11px;
  color: #888;
}

.date-tab.active .month {
  color: rgba(255,255,255,0.8);
}

/* Movies Section */
.movies-section {
  padding: 40px 0;
  background: #0f0f1a;
}

.section-title {
  font-size: 24px;
  margin-bottom: 30px;
  display: flex;
  align-items: center;
  gap: 12px;
}

.section-title i {
  color: #e50914;
}

.movie-list {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 25px;
}

.movie-item {
  background: #1a1a2e;
  border-radius: 10px;
  overflow: hidden;
  cursor: pointer;
  transition: all 0.3s;
}

.movie-item:hover {
  transform: translateY(-8px);
  box-shadow: 0 15px 40px rgba(229, 9, 20, 0.2);
}

.movie-poster-wrapper {
  position: relative;
  overflow: hidden;
}

.movie-poster {
  width: 100%;
  height: 350px;
  object-fit: cover;
  transition: transform 0.3s;
}

.movie-item:hover .movie-poster {
  transform: scale(1.05);
}

.movie-overlay {
  position: absolute;
  inset: 0;
  background: rgba(0,0,0,0.7);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.3s;
}

.movie-item:hover .movie-overlay {
  opacity: 1;
}

.movie-info {
  padding: 15px;
}

.movie-title {
  font-size: 16px;
  font-weight: 600;
  margin-bottom: 8px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.movie-meta {
  display: flex;
  gap: 15px;
  font-size: 12px;
  color: #888;
  margin-bottom: 10px;
}

.movie-meta span {
  display: flex;
  align-items: center;
  gap: 4px;
}

.movie-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.movie-rating {
  color: #ffd700;
  font-size: 13px;
}

.movie-rating i {
  margin-right: 4px;
}

.movie-price {
  color: #46d369;
  font-weight: 600;
  font-size: 14px;
}

/* Coming Soon */
.coming-soon-section {
  padding: 40px 0;
  background: #0a0a14;
}

.coming-soon-badge {
  position: absolute;
  top: 10px;
  right: 10px;
  background: #ffc107;
  color: #000;
  padding: 5px 12px;
  border-radius: 3px;
  font-size: 11px;
  font-weight: 600;
}

/* No Movies */
.no-movies {
  text-align: center;
  padding: 60px 20px;
  color: #888;
}

.no-movies i {
  font-size: 60px;
  margin-bottom: 20px;
  opacity: 0.3;
}

/* Responsive */
@media (max-width: 1200px) {
  .movie-list {
    grid-template-columns: repeat(3, 1fr);
  }
}

@media (max-width: 900px) {
  .movie-list {
    grid-template-columns: repeat(2, 1fr);
  }
  
  .hero-content {
    flex-direction: column;
    justify-content: center;
    text-align: center;
  }
  
  .hero-info {
    margin-bottom: 30px;
  }
  
  .hero-poster img {
    width: 200px;
    height: 300px;
  }
  
  .hero-actions {
    justify-content: center;
  }
}

@media (max-width: 600px) {
  .movie-list {
    grid-template-columns: 1fr;
  }
  
  .hero-title {
    font-size: 28px;
  }
  
  .date-tab {
    min-width: 60px;
    padding: 10px;
  }
  
  .date-tab .date {
    font-size: 18px;
  }
}
</style>
