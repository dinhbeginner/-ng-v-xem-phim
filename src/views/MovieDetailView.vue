<template>
  <div class="movie-detail-page">
    <!-- Backdrop Header -->
    <div class="movie-backdrop" v-if="movie">
      <div class="backdrop-overlay"></div>
      <div class="container movie-detail-container">
        <div class="movie-poster-section">
          <img :src="movie.poster" :alt="movie.title" class="movie-detail-poster">
          <div class="poster-actions">
            <button class="btn btn-primary" @click="selectShowtime">
              <i class="fas fa-ticket-alt"></i> Đặt Vé Ngay
            </button>
          </div>
        </div>
        
        <div class="movie-info-section">
          <span class="movie-status">ĐANG CHIẾU</span>
          <h1 class="movie-detail-title">{{ movie.title }}</h1>
          
          <div class="movie-meta-list">
            <div class="meta-item">
              <i class="fas fa-clock"></i>
              <span>{{ movie.duration }}</span>
            </div>
            <div class="meta-item">
              <i class="fas fa-film"></i>
              <span>{{ movie.genre }}</span>
            </div>
            <div class="meta-item">
              <i class="fas fa-user"></i>
              <span>{{ movie.director }}</span>
            </div>
            <div class="meta-item rating">
              <i class="fas fa-star"></i>
              <span>{{ movie.rating }}</span>
            </div>
          </div>
          
          <div class="movie-description">
            <h3>Nội dung phim</h3>
            <p>{{ movie.description }}</p>
          </div>
          
          <div class="movie-actions">
            <button class="btn btn-primary" @click="selectShowtime">
              <i class="fas fa-ticket-alt"></i> Đặt Vé
            </button>
            <button class="btn btn-outline">
              <i class="fas fa-heart"></i> Yêu Thích
            </button>
            <button class="btn btn-outline">
              <i class="fas fa-share-alt"></i> Chia Sẻ
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Showtime Section -->
    <div class="showtime-section" v-if="showtimeActive">
      <div class="container">
        <h2 class="section-title">
          <i class="fas fa-calendar-alt"></i>
          Chọn Suất Chiếu
        </h2>
        
        <!-- Date Tabs -->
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
          </div>
        </div>
        
        <!-- Cinema Systems -->
        <div class="cinema-systems">
          <div class="cinema-system">
            <div class="system-header">
              <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/5d/CGV_Vietnam.svg/1200px-CGV_Vietnam.svg.png" alt="CGV" class="system-logo">
              <span>CGV</span>
            </div>
            
            <div class="showtimes-list">
              <div class="time-slots">
                <button 
                  v-for="showtime in showtimes" 
                  :key="showtime.time"
                  class="time-slot"
                  :class="{ active: selectedTime === showtime.time }"
                  @click="selectTime(showtime)"
                >
                  <span class="time">{{ showtime.time }}</span>
                  <span class="price">{{ formatPrice(showtime.price) }}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { moviesData, generateShowtimes, generateTimes, formatPrice } from '../data/movies'

const router = useRouter()
const route = useRoute()
const movie = ref(null)
const showtimeActive = ref(false)
const selectedDate = ref('')
const selectedTime = ref(null)
const selectedShowtime = ref(null)

const movieId = parseInt(route.params.id)
movie.value = moviesData.find(m => m.id === movieId)

// Generate dates
const dates = computed(() => {
  const result = []
  const today = new Date()
  const dayNames = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7']
  
  for (let i = 0; i < 14; i++) {
    const date = new Date(today)
    date.setDate(today.getDate() + i)
    result.push({
      fullDate: date.toISOString().split('T')[0],
      date: date.getDate(),
      dayName: dayNames[date.getDay()]
    })
  }
  
  selectedDate.value = result[0].fullDate
  return result
})

const showtimes = ref(generateTimes())

const selectShowtime = () => {
  showtimeActive.value = true
  setTimeout(() => {
    document.querySelector('.showtime-section')?.scrollIntoView({ behavior: 'smooth' })
  }, 100)
}

const selectDate = (date) => {
  selectedDate.value = date
  selectedTime.value = null
}

const selectTime = (showtime) => {
  selectedTime.value = showtime.time
  selectedShowtime.value = { ...showtime, date: selectedDate.value }
  
  router.push({
    path: `/seats/${movieId}`,
    query: { 
      date: selectedDate.value, 
      time: showtime.time,
      price: showtime.price
    }
  })
}

onMounted(() => {
  // Check if query params exist
  if (route.query.date && route.query.time) {
    selectedDate.value = route.query.date
    selectedTime.value = route.query.time
    showtimeActive.value = true
  }
})
</script>

<style scoped>
.movie-detail-page {
  padding-top: 70px;
}

/* Backdrop */
.movie-backdrop {
  position: relative;
  min-height: 500px;
  background: linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%);
  padding: 40px 0;
}

.backdrop-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(to right, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.4) 100%);
}

.movie-detail-container {
  position: relative;
  display: flex;
  gap: 40px;
  z-index: 1;
}

.movie-poster-section {
  flex-shrink: 0;
}

.movie-detail-poster {
  width: 300px;
  height: 450px;
  object-fit: cover;
  border-radius: 10px;
  box-shadow: 0 20px 50px rgba(0,0,0,0.5);
}

.poster-actions {
  margin-top: 20px;
}

.movie-info-section {
  flex: 1;
  color: #fff;
}

.movie-status {
  display: inline-block;
  background: #e50914;
  color: #fff;
  padding: 5px 15px;
  border-radius: 3px;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 1px;
  margin-bottom: 15px;
}

.movie-detail-title {
  font-size: 42px;
  font-weight: 700;
  margin-bottom: 20px;
  text-transform: uppercase;
}

.movie-meta-list {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  margin-bottom: 25px;
}

.meta-item {
  display: flex;
  align-items: center;
  gap: 8px;
  color: #aaa;
}

.meta-item i {
  color: #e50914;
}

.meta-item.rating {
  color: #ffd700;
}

.meta-item.rating i {
  color: #ffd700;
}

.movie-description {
  margin-bottom: 30px;
}

.movie-description h3 {
  font-size: 18px;
  margin-bottom: 10px;
  color: #fff;
}

.movie-description p {
  color: #ccc;
  line-height: 1.8;
}

.movie-actions {
  display: flex;
  gap: 15px;
  flex-wrap: wrap;
}

/* Showtime Section */
.showtime-section {
  padding: 40px 0;
  background: #0f0f1a;
}

.section-title {
  font-size: 24px;
  margin-bottom: 30px;
  display: flex;
  align-items: center;
  gap: 12px;
  color: #fff;
}

.section-title i {
  color: #e50914;
}

.date-tabs-wrapper {
  display: flex;
  gap: 10px;
  margin-bottom: 30px;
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
  min-width: 70px;
  padding: 15px;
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
  margin-bottom: 5px;
}

.date-tab.active .day {
  color: rgba(255,255,255,0.8);
}

.date-tab .date {
  display: block;
  font-size: 22px;
  font-weight: 700;
}

.cinema-systems {
  margin-top: 20px;
}

.cinema-system {
  background: #1a1a2e;
  border-radius: 10px;
  overflow: hidden;
}

.system-header {
  display: flex;
  align-items: center;
  gap: 15px;
  padding: 20px;
  background: #252538;
}

.system-logo {
  height: 30px;
  width: auto;
}

.system-header span {
  font-weight: 600;
  color: #fff;
}

.showtimes-list {
  padding: 20px;
}

.time-slots {
  display: flex;
  gap: 15px;
  flex-wrap: wrap;
}

.time-slot {
  padding: 15px 25px;
  background: #0f0f1a;
  border: 2px solid transparent;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s;
  text-align: center;
}

.time-slot:hover {
  border-color: #e50914;
}

.time-slot.active {
  background: #e50914;
  border-color: #e50914;
}

.time-slot .time {
  display: block;
  font-size: 18px;
  font-weight: 600;
  color: #fff;
}

.time-slot .price {
  display: block;
  font-size: 13px;
  color: #888;
  margin-top: 5px;
}

.time-slot.active .price {
  color: rgba(255,255,255,0.8);
}

/* Responsive */
@media (max-width: 900px) {
  .movie-detail-container {
    flex-direction: column;
    align-items: center;
    text-align: center;
  }
  
  .movie-meta-list {
    justify-content: center;
  }
  
  .movie-actions {
    justify-content: center;
  }
  
  .movie-detail-title {
    font-size: 28px;
  }
}

@media (max-width: 600px) {
  .movie-detail-poster {
    width: 200px;
    height: 300px;
  }
}
</style>
