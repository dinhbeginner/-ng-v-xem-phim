<template>
  <div class="seat-selection-page">
    <div class="container">
      <!-- Movie Info Header -->
      <div class="movie-info-header" v-if="movie">
        <img :src="movie.poster" :alt="movie.title" class="header-poster">
        <div class="header-info">
          <h1 class="movie-title">{{ movie.title }}</h1>
          <div class="showtime-info">
            <span class="info-item">
              <i class="fas fa-calendar"></i> {{ formattedDate }}
            </span>
            <span class="info-item">
              <i class="fas fa-clock"></i> {{ time }}
            </span>
            <span class="info-item">
              <i class="fas fa-tag"></i> {{ formatPrice(price) }}/ghế
            </span>
          </div>
        </div>
      </div>

      <!-- Seat Selection -->
      <div class="seat-selection-container">
        <h2 class="section-title">
          <i class="fas fa-chair"></i>
          Chọn Ghế Ngồi
        </h2>
        
        <!-- Screen -->
        <div class="screen-container">
          <div class="screen"></div>
          <div class="screen-label">Màn Hình Chiếu</div>
        </div>

        <!-- Seat Legend -->
        <div class="seat-legend">
          <div class="legend-item">
            <div class="legend-seat available"></div>
            <span>Ghế trống</span>
          </div>
          <div class="legend-item">
            <div class="legend-seat selected"></div>
            <span>Ghế chọn</span>
          </div>
          <div class="legend-item">
            <div class="legend-seat occupied"></div>
            <span>Ghế đã đặt</span>
          </div>
          <div class="legend-item">
            <div class="legend-seat vip"></div>
            <span>Ghế VIP</span>
          </div>
        </div>

        <!-- Seats Grid -->
        <div class="seats-container">
          <div v-for="row in seatRows" :key="row" class="seat-row">
            <span class="row-label">{{ row }}</span>
            <div class="seats">
              <button 
                v-for="seat in getSeatsByRow(row)" 
                :key="seat.id"
                class="seat"
                :class="{ 
                  selected: isSelected(seat.id),
                  occupied: seat.occupied,
                  vip: isVip(seat.row)
                }"
                :disabled="seat.occupied"
                @click="toggleSeat(seat)"
              >
                {{ seat.number }}
              </button>
            </div>
            <span class="row-label">{{ row }}</span>
          </div>
        </div>

        <!-- Seat Type Legend -->
        <div class="seat-type-info">
          <div class="type-item">
            <span class="type-label">Ghế thường:</span>
            <span class="type-price">{{ formatPrice(price) }}</span>
          </div>
          <div class="type-item">
            <span class="type-label">Ghế VIP:</span>
            <span class="type-price">{{ formatPrice(price + 20000) }}</span>
          </div>
        </div>
      </div>

      <!-- Booking Summary -->
      <div class="booking-summary" v-if="selectedSeats.length > 0">
        <div class="summary-header">
          <h3>Thông Tin Đặt Vé</h3>
          <span class="seat-count">{{ selectedSeats.length }} ghế</span>
        </div>
        
        <div class="selected-seats">
          <span 
            v-for="seat in selectedSeats" 
            :key="seat.id" 
            class="seat-tag"
            :class="{ vip: isVip(seat.row) }"
          >
            {{ seat.id }}
          </span>
        </div>
        
        <div class="summary-details">
          <div class="detail-row">
            <span>Giá vé thường ({{ normalSeatsCount }} ghế)</span>
            <span>{{ formatPrice(normalSeatsTotal) }}</span>
          </div>
          <div class="detail-row" v-if="vipSeatsCount > 0">
            <span>Giá vé VIP ({{ vipSeatsCount }} ghế)</span>
            <span>{{ formatPrice(vipSeatsTotal) }}</span>
          </div>
          <div class="detail-row total">
            <span>Tổng cộng</span>
            <span class="total-price">{{ formatPrice(totalPrice) }}</span>
          </div>
        </div>
        
        <button class="btn btn-primary btn-checkout" @click="confirmBooking">
          <i class="fas fa-check"></i> Xác Nhận Đặt Vé
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { moviesData, generateSeats, formatPrice } from '../data/movies'

const router = useRouter()
const route = useRoute()
const movie = ref(null)
const date = ref('')
const time = ref('')
const price = ref(0)
const seats = ref([])
const selectedSeats = ref([])

const movieId = parseInt(route.params.id)
movie.value = moviesData.find(m => m.id === movieId)

const params = new URLSearchParams(route.query)
date.value = params.get('date') || ''
time.value = params.get('time') || ''
price.value = parseInt(params.get('price') || 0)

seats.value = generateSeats()

const seatRows = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H']

const getSeatsByRow = (row) => {
  return seats.value.filter(s => s.row === row)
}

const isVip = (row) => {
  return ['A', 'B'].includes(row)
}

const isSelected = (seatId) => {
  return selectedSeats.value.some(s => s.id === seatId)
}

const toggleSeat = (seat) => {
  if (seat.occupied) return
  
  const index = selectedSeats.value.findIndex(s => s.id === seat.id)
  if (index > -1) {
    selectedSeats.value.splice(index, 1)
  } else {
    selectedSeats.value.push(seat)
  }
}

const normalSeatsCount = computed(() => {
  return selectedSeats.value.filter(s => !isVip(s.row)).length
})

const vipSeatsCount = computed(() => {
  return selectedSeats.value.filter(s => isVip(s.row)).length
})

const normalSeatsTotal = computed(() => {
  return normalSeatsCount.value * price.value
})

const vipSeatsTotal = computed(() => {
  return vipSeatsCount.value * (price.value + 20000)
})

const totalPrice = computed(() => {
  return normalSeatsTotal.value + vipSeatsTotal.value
})

const formattedDate = computed(() => {
  if (!date.value) return ''
  const d = new Date(date.value)
  return d.toLocaleDateString('vi-VN', { 
    day: '2-digit', 
    month: '2-digit', 
    year: 'numeric' 
  })
})

const confirmBooking = () => {
  router.push({
    path: '/confirmation',
    query: {
      movieId: movieId,
      movieTitle: movie.value.title,
      moviePoster: movie.value.poster,
      date: date.value,
      time: time.value,
      seats: selectedSeats.value.map(s => s.id).join(','),
      totalPrice: totalPrice.value
    }
  })
}

onMounted(() => {
  if (!movie.value || !date.value || !time.value) {
    router.push('/')
  }
})
</script>

<style scoped>
.seat-selection-page {
  padding-top: 100px;
  padding-bottom: 40px;
  background: #0f0f1a;
  min-height: 100vh;
}

/* Movie Info Header */
.movie-info-header {
  display: flex;
  align-items: center;
  gap: 25px;
  margin-bottom: 40px;
  padding: 20px;
  background: #1a1a2e;
  border-radius: 10px;
}

.header-poster {
  width: 80px;
  height: 120px;
  object-fit: cover;
  border-radius: 8px;
}

.header-info {
  flex: 1;
}

.movie-title {
  font-size: 24px;
  font-weight: 700;
  color: #fff;
  margin-bottom: 10px;
}

.showtime-info {
  display: flex;
  gap: 25px;
  flex-wrap: wrap;
}

.info-item {
  color: #888;
  font-size: 14px;
  display: flex;
  align-items: center;
  gap: 8px;
}

.info-item i {
  color: #e50914;
}

/* Seat Selection */
.seat-selection-container {
  background: #1a1a2e;
  border-radius: 15px;
  padding: 30px;
  margin-bottom: 30px;
}

.section-title {
  font-size: 24px;
  color: #fff;
  text-align: center;
  margin-bottom: 30px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
}

.section-title i {
  color: #e50914;
}

/* Screen */
.screen-container {
  margin-bottom: 40px;
}

.screen {
  width: 70%;
  height: 8px;
  background: linear-gradient(to bottom, rgba(255,255,255,0.4), transparent);
  margin: 0 auto;
  border-radius: 50%;
  filter: blur(4px);
}

.screen-label {
  text-align: center;
  color: #666;
  font-size: 14px;
  margin-top: 10px;
}

/* Seat Legend */
.seat-legend {
  display: flex;
  justify-content: center;
  gap: 30px;
  margin-bottom: 30px;
  flex-wrap: wrap;
}

.legend-item {
  display: flex;
  align-items: center;
  gap: 8px;
  color: #888;
  font-size: 13px;
}

.legend-seat {
  width: 30px;
  height: 30px;
  border-radius: 6px;
}

.legend-seat.available {
  background: #2a2a3e;
  border: 2px solid #444;
}

.legend-seat.selected {
  background: #e50914;
  border: 2px solid #e50914;
}

.legend-seat.occupied {
  background: #444;
  border: 2px solid #444;
}

.legend-seat.vip {
  background: linear-gradient(135deg, #ffd700, #ffaa00);
  border: 2px solid #ffd700;
}

/* Seats */
.seats-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  margin-bottom: 30px;
}

.seat-row {
  display: flex;
  align-items: center;
  gap: 15px;
}

.row-label {
  width: 25px;
  font-weight: 600;
  color: #666;
  font-size: 14px;
}

.seats {
  display: flex;
  gap: 8px;
}

.seat {
  width: 36px;
  height: 36px;
  border-radius: 6px;
  border: 2px solid transparent;
  background: #2a2a3e;
  color: #888;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
}

.seat:hover:not(:disabled):not(.selected) {
  border-color: #e50914;
  transform: scale(1.1);
}

.seat.selected {
  background: #e50914;
  border-color: #e50914;
  color: #fff;
}

.seat.occupied {
  background: #444;
  border-color: #444;
  color: #666;
  cursor: not-allowed;
}

.seat.vip:not(.selected):not(.occupied) {
  background: linear-gradient(135deg, #ffd700, #ffaa00);
  border-color: #ffd700;
  color: #000;
}

.seat.vip.selected {
  background: #e50914;
  border-color: #e50914;
}

/* Seat Type Info */
.seat-type-info {
  display: flex;
  justify-content: center;
  gap: 40px;
}

.type-item {
  display: flex;
  align-items: center;
  gap: 10px;
}

.type-label {
  color: #888;
  font-size: 14px;
}

.type-price {
  color: #fff;
  font-weight: 600;
}

/* Booking Summary */
.booking-summary {
  background: #1a1a2e;
  border-radius: 15px;
  padding: 25px;
}

.summary-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.summary-header h3 {
  color: #fff;
  font-size: 20px;
}

.seat-count {
  background: #e50914;
  color: #fff;
  padding: 5px 15px;
  border-radius: 20px;
  font-size: 14px;
  font-weight: 600;
}

.selected-seats {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 20px;
  padding-bottom: 20px;
  border-bottom: 1px solid #2a2a3e;
}

.seat-tag {
  background: #2a2a3e;
  color: #fff;
  padding: 8px 15px;
  border-radius: 5px;
  font-size: 14px;
  font-weight: 600;
}

.seat-tag.vip {
  background: linear-gradient(135deg, #ffd700, #ffaa00);
  color: #000;
}

.summary-details {
  margin-bottom: 25px;
}

.detail-row {
  display: flex;
  justify-content: space-between;
  padding: 12px 0;
  color: #888;
  border-bottom: 1px solid #2a2a3e;
}

.detail-row:last-child {
  border-bottom: none;
}

.detail-row.total {
  color: #fff;
  font-weight: 600;
  font-size: 18px;
}

.total-price {
  color: #e50914;
  font-size: 24px;
}

.btn-checkout {
  width: 100%;
  padding: 15px;
  font-size: 16px;
}

/* Responsive */
@media (max-width: 768px) {
  .movie-info-header {
    flex-direction: column;
    text-align: center;
  }
  
  .showtime-info {
    justify-content: center;
  }
  
  .seats {
    gap: 4px;
  }
  
  .seat {
    width: 28px;
    height: 28px;
    font-size: 10px;
  }
  
  .seat-legend {
    gap: 15px;
  }
  
  .legend-item {
    font-size: 11px;
  }
  
  .legend-seat {
    width: 24px;
    height: 24px;
  }
}
</style>
