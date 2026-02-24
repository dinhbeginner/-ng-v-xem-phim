<template>
  <div class="schedule-page">
    <!-- Page Header -->
    <section class="page-header">
      <div class="container">
        <h1 class="page-title">Lịch Chiếu Phim</h1>
        <p class="page-subtitle">Xem lịch chiếu các bộ phim đang được chiếu tại rạp</p>
      </div>
    </section>

    <!-- Date Selection -->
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

    <!-- Cinema Filter -->
    <section class="cinema-filter-section">
      <div class="container">
        <div class="cinema-tabs">
          <button 
            v-for="cinema in cinemas" 
            :key="cinema.id"
            class="cinema-tab"
            :class="{ active: selectedCinema === cinema.id }"
            @click="selectedCinema = cinema.id"
          >
            <img :src="cinema.logo" :alt="cinema.name" class="cinema-logo">
            <span>{{ cinema.name }}</span>
          </button>
        </div>
      </div>
    </section>

    <!-- Schedule Content -->
    <section class="schedule-content">
      <div class="container">
        <!-- Movie Schedule List -->
        <div class="movie-schedule-list">
          <div 
            v-for="movie in movies" 
            :key="movie.id" 
            class="movie-schedule-item"
          >
            <div class="movie-info-column">
              <img :src="movie.poster" :alt="movie.title" class="movie-thumb">
              <div class="movie-details">
                <h3 class="movie-title" @click="goToMovie(movie.id)">{{ movie.title }}</h3>
                <div class="movie-meta">
                  <span><i class="fas fa-clock"></i> {{ movie.duration }}</span>
                  <span><i class="fas fa-tags"></i> {{ movie.genre }}</span>
                </div>
                <div class="movie-rating">
                  <i class="fas fa-star"></i> {{ movie.rating }}
                </div>
              </div>
            </div>
            
            <div class="showtimes-column">
              <div class="showtime-type">
                <span class="type-label">2D</span>
                <div class="showtime-slots">
                  <button 
                    v-for="show in generateShowtimes()" 
                    :key="show.time"
                    class="showtime-btn"
                    @click="selectShowtime(movie, show)"
                  >
                    <span class="time">{{ show.time }}</span>
                    <span class="price">{{ formatPrice(show.price) }}</span>
                  </button>
                </div>
              </div>
              <div class="showtime-type">
                <span class="type-label">3D</span>
                <div class="showtime-slots">
                  <button 
                    v-for="show in generateShowtimes3D()" 
                    :key="show.time"
                    class="showtime-btn"
                    @click="selectShowtime(movie, show)"
                  >
                    <span class="time">{{ show.time }}</span>
                    <span class="price">{{ formatPrice(show.price + 10000) }}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Legend -->
        <div class="schedule-legend">
          <div class="legend-item">
            <span class="legend-dot standard"></span>
            <span>Suất chiếu tiêu chuẩn</span>
          </div>
          <div class="legend-item">
            <span class="legend-dot vip"></span>
            <span>Suất chiếu VIP</span>
          </div>
          <div class="legend-item">
            <span class="legend-dot special"></span>
            <span>Suất chiếu đặc biệt</span>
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
const selectedDate = ref('')
const selectedCinema = ref(1)

const cinemas = ref([
  { id: 1, name: 'CGV', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5d/CGV_Vietnam.svg/1200px-CGV_Vietnam.svg.png' },
  { id: 2, name: 'Lotte Cinema', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4d/Lotte_Cinema_logo.svg/1200px-Lotte_Cinema_logo.svg.png' },
  { id: 3, name: 'Galaxy Cinema', logo: 'https://www.galaxycine.vn/website/images/logo.png' },
  { id: 4, name: 'BHD Star', logo: 'https://www.bhdstar.vn/wp-content/uploads/2021/08/logo-bhd.png' }
])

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

const movies = computed(() => {
  return moviesData.slice(0, 10)
})

const generateShowtimes = () => [
  { time: '09:00', price: 65000 },
  { time: '11:00', price: 70000 },
  { time: '13:30', price: 75000 },
  { time: '16:00', price: 75000 },
  { time: '18:30', price: 80000 },
  { time: '21:00', price: 85000 }
]

const generateShowtimes3D = () => [
  { time: '10:00', price: 75000 },
  { time: '12:30', price: 80000 },
  { time: '15:00', price: 85000 },
  { time: '17:30', price: 90000 },
  { time: '20:00', price: 95000 },
  { time: '22:30', price: 95000 }
]

const selectDate = (date) => {
  selectedDate.value = date
}

const goToMovie = (id) => {
  router.push(`/movie/${id}`)
}

const selectShowtime = (movie, show) => {
  router.push({
    path: `/seats/${movie.id}`,
    query: { 
      date: selectedDate.value, 
      time: show.time,
      price: show.price
    }
  })
}
</script>

<style scoped>
.schedule-page {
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

/* Date Section */
.date-section {
  background: #1a1a2e;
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
  background: #0f0f1a;
  border: 2px solid transparent;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s;
  text-align: center;
  flex-shrink: 0;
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
  color: #fff;
}

.date-tab .month {
  display: block;
  font-size: 11px;
  color: #888;
}

.date-tab.active .month {
  color: rgba(255,255,255,0.8);
}

/* Cinema Filter */
.cinema-filter-section {
  background: #0f0f1a;
  padding: 20px 0;
  border-bottom: 1px solid #1a1a2e;
}

.cinema-tabs {
  display: flex;
  gap: 15px;
  overflow-x: auto;
  padding-bottom: 5px;
}

.cinema-tab {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 20px;
  background: #1a1a2e;
  border: 2px solid transparent;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s;
  white-space: nowrap;
}

.cinema-tab:hover {
  border-color: #e50914;
}

.cinema-tab.active {
  border-color: #e50914;
  background: rgba(229, 9, 20, 0.1);
}

.cinema-logo {
  height: 25px;
  width: auto;
}

.cinema-tab span {
  color: #fff;
  font-weight: 500;
}

/* Schedule Content */
.schedule-content {
  padding: 40px 0;
  background: #0f0f1a;
  min-height: 60vh;
}

.movie-schedule-list {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.movie-schedule-item {
  display: flex;
  gap: 30px;
  background: #1a1a2e;
  border-radius: 12px;
  padding: 25px;
}

.movie-info-column {
  display: flex;
  gap: 20px;
  width: 350px;
  flex-shrink: 0;
}

.movie-thumb {
  width: 100px;
  height: 150px;
  object-fit: cover;
  border-radius: 8px;
}

.movie-details {
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.movie-title {
  font-size: 18px;
  font-weight: 600;
  color: #fff;
  margin-bottom: 8px;
  cursor: pointer;
}

.movie-title:hover {
  color: #e50914;
}

.movie-meta {
  display: flex;
  gap: 15px;
  font-size: 13px;
  color: #888;
  margin-bottom: 8px;
}

.movie-meta span {
  display: flex;
  align-items: center;
  gap: 5px;
}

.movie-rating {
  color: #ffd700;
  font-size: 14px;
}

.showtimes-column {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.showtime-type {
  display: flex;
  align-items: center;
  gap: 15px;
}

.type-label {
  background: #0f0f1a;
  padding: 5px 15px;
  border-radius: 4px;
  font-size: 13px;
  font-weight: 600;
  color: #888;
  min-width: 40px;
  text-align: center;
}

.showtime-slots {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.showtime-btn {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 10px 15px;
  background: #0f0f1a;
  border: 1px solid #333;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.3s;
}

.showtime-btn:hover {
  border-color: #e50914;
  background: rgba(229, 9, 20, 0.1);
}

.showtime-btn .time {
  color: #fff;
  font-weight: 600;
  font-size: 14px;
}

.showtime-btn .price {
  color: #888;
  font-size: 12px;
  margin-top: 3px;
}

/* Legend */
.schedule-legend {
  display: flex;
  justify-content: center;
  gap: 30px;
  margin-top: 40px;
  padding-top: 20px;
  border-top: 1px solid #1a1a2e;
}

.legend-item {
  display: flex;
  align-items: center;
  gap: 8px;
  color: #888;
  font-size: 13px;
}

.legend-dot {
  width: 12px;
  height: 12px;
  border-radius: 50%;
}

.legend-dot.standard {
  background: #333;
}

.legend-dot.vip {
  background: #ffd700;
}

.legend-dot.special {
  background: #e50914;
}

/* Responsive */
@media (max-width: 992px) {
  .movie-schedule-item {
    flex-direction: column;
  }
  
  .movie-info-column {
    width: 100%;
  }
  
  .showtime-type {
    flex-direction: column;
    align-items: flex-start;
  }
}

@media (max-width: 768px) {
  .page-title {
    font-size: 32px;
  }
  
  .cinema-tabs {
    justify-content: flex-start;
  }
}

@media (max-width: 480px) {
  .movie-info-column {
    flex-direction: column;
    align-items: center;
    text-align: center;
  }
  
  .movie-meta {
    justify-content: center;
  }
  
  .showtime-slots {
    justify-content: center;
  }
}
</style>
