<template>
  <div class="confirmation-page">
    <div class="container">
      <!-- Success Message -->
      <div class="success-message">
        <div class="success-icon">
          <i class="fas fa-check-circle"></i>
        </div>
        <h1>Đặt Vé Thành Công!</h1>
        <p>Cảm ơn bạn đã đặt vé tại DCINE. Chúc bạn xem phim vui vẻ!</p>
      </div>

      <!-- Ticket Card -->
      <div class="ticket-card" v-if="movieTitle">
        <div class="ticket-header">
          <div class="cinema-logo">
            <span class="logo-icon">🎬</span>
            <span class="logo-text">DCINE</span>
          </div>
          <div class="ticket-type">VE ĐIỆN TỬ</div>
        </div>
        
        <div class="ticket-body">
          <div class="movie-section">
            <h2 class="movie-name">{{ movieTitle }}</h2>
          </div>
          
          <div class="ticket-details">
            <div class="detail-grid">
              <div class="detail-item">
                <span class="label">Ngày</span>
                <span class="value">{{ formattedDate }}</span>
              </div>
              <div class="detail-item">
                <span class="label">Suất chiếu</span>
                <span class="value">{{ time }}</span>
              </div>
              <div class="detail-item">
                <span class="label">Ghế</span>
                <span class="value seats-list">
                  <span v-for="seat in seatArray" :key="seat" class="seat-badge">{{ seat }}</span>
                </span>
              </div>
              <div class="detail-item">
                <span class="label">Tổng tiền</span>
                <span class="value price">{{ formatPrice(totalPrice) }}</span>
              </div>
            </div>
          </div>
          
          <div class="ticket-barcode">
            <div class="barcode">
              <div v-for="i in 30" :key="i" class="bar" :style="{ width: getRandomWidth() + 'px' }"></div>
            </div>
            <div class="ticket-id">ID: {{ ticketId }}</div>
          </div>
        </div>
        
        <div class="ticket-notice">
          <i class="fas fa-info-circle"></i>
          <span>Vui lòng đến rạp trước 15 phút và mang theo mã vé này</span>
        </div>
      </div>

      <!-- Actions -->
      <div class="confirmation-actions">
        <button class="btn btn-primary" @click="printTicket">
          <i class="fas fa-print"></i> In Vé
        </button>
        <button class="btn btn-outline" @click="downloadTicket">
          <i class="fas fa-download"></i> Tải Vé
        </button>
        <router-link to="/" class="btn btn-secondary">
          <i class="fas fa-home"></i> Về Trang Chủ
        </router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const movieTitle = ref('')
const moviePoster = ref('')
const date = ref('')
const time = ref('')
const seats = ref('')
const totalPrice = ref(0)
const ticketId = ref('')

// Get query params
const params = new URLSearchParams(window.location.search)
movieTitle.value = params.get('movieTitle') || ''
moviePoster.value = params.get('moviePoster') || ''
date.value = params.get('date') || ''
time.value = params.get('time') || ''
seats.value = params.get('seats') || ''
totalPrice.value = parseInt(params.get('totalPrice') || 0)

// Generate ticket ID
ticketId.value = 'DC' + Math.random().toString(36).substr(2, 8).toUpperCase()

const seatArray = computed(() => {
  return seats.value.split(',').filter(s => s)
})

const formattedDate = computed(() => {
  if (!date.value) return ''
  const d = new Date(date.value)
  return d.toLocaleDateString('vi-VN', { 
    weekday: 'long',
    day: '2-digit', 
    month: '2-digit', 
    year: 'numeric' 
  })
})

const formatPrice = (price) => {
  return new Intl.NumberFormat('vi-VN', { 
    style: 'currency', 
    currency: 'VND' 
  }).format(price)
}

const getRandomWidth = () => {
  return Math.floor(Math.random() * 4) + 2
}

const printTicket = () => {
  window.print()
}

const downloadTicket = () => {
  alert('Tính năng đang được phát triển!')
}

onMounted(() => {
  if (!movieTitle.value) {
    router.push('/')
  }
})
</script>

<style scoped>
.confirmation-page {
  padding-top: 120px;
  padding-bottom: 60px;
  background: #0f0f1a;
  min-height: 100vh;
}

/* Success Message */
.success-message {
  text-align: center;
  margin-bottom: 40px;
}

.success-icon {
  font-size: 80px;
  color: #46d369;
  margin-bottom: 20px;
  animation: bounce 0.5s ease;
}

@keyframes bounce {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.1); }
}

.success-message h1 {
  font-size: 36px;
  color: #fff;
  margin-bottom: 10px;
}

.success-message p {
  color: #888;
  font-size: 16px;
}

/* Ticket Card */
.ticket-card {
  background: linear-gradient(135deg, #1a1a2e 0%, #252538 100%);
  border-radius: 20px;
  overflow: hidden;
  max-width: 600px;
  margin: 0 auto 40px;
  box-shadow: 0 20px 60px rgba(0,0,0,0.4);
}

.ticket-header {
  background: linear-gradient(135deg, #e50914 0%, #b20710 100%);
  padding: 25px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.cinema-logo {
  display: flex;
  align-items: center;
  gap: 10px;
}

.logo-icon {
  font-size: 28px;
}

.logo-text {
  font-size: 24px;
  font-weight: 800;
  color: #fff;
  letter-spacing: 2px;
}

.ticket-type {
  background: rgba(255,255,255,0.2);
  color: #fff;
  padding: 5px 15px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 1px;
}

.ticket-body {
  padding: 30px;
}

.movie-section {
  text-align: center;
  margin-bottom: 25px;
  padding-bottom: 25px;
  border-bottom: 2px dashed #333;
}

.movie-name {
  font-size: 24px;
  color: #fff;
  font-weight: 700;
}

.ticket-details {
  margin-bottom: 25px;
}

.detail-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
}

.detail-item {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.detail-item .label {
  color: #888;
  font-size: 12px;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.detail-item .value {
  color: #fff;
  font-size: 16px;
  font-weight: 600;
}

.detail-item .value.price {
  color: #46d369;
  font-size: 20px;
}

.seats-list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.seat-badge {
  background: #e50914;
  color: #fff;
  padding: 4px 10px;
  border-radius: 4px;
  font-size: 13px;
}

.ticket-barcode {
  text-align: center;
  padding-top: 25px;
  border-top: 2px dashed #333;
}

.barcode {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 3px;
  margin-bottom: 10px;
}

.bar {
  height: 50px;
  background: #fff;
}

.ticket-id {
  color: #666;
  font-size: 12px;
  letter-spacing: 2px;
}

.ticket-notice {
  background: rgba(229, 9, 20, 0.1);
  padding: 15px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  color: #888;
  font-size: 13px;
}

.ticket-notice i {
  color: #e50914;
}

/* Actions */
.confirmation-actions {
  display: flex;
  justify-content: center;
  gap: 15px;
  flex-wrap: wrap;
}

/* Responsive */
@media (max-width: 600px) {
  .detail-grid {
    grid-template-columns: 1fr;
  }
  
  .confirmation-actions {
    flex-direction: column;
  }
  
  .confirmation-actions .btn {
    width: 100%;
  }
  
  .movie-name {
    font-size: 20px;
  }
}
</style>
