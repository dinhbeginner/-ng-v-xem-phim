<template>
  <div class="movies-page">
    <!-- Page Header -->
    <section class="page-header">
      <div class="container">
        <h1 class="page-title">Phim Đang Chiếu</h1>
        <p class="page-subtitle">Những bộ phim hot nhất đang được chiếu tại rạp</p>
      </div>
    </section>

    <!-- Filter Section -->
    <section class="filter-section">
      <div class="container">
        <div class="filter-bar">
          <div class="filter-group">
            <label>Lọc theo:</label>
            <select v-model="selectedGenre" class="filter-select">
              <option value="">Tất cả thể loại</option>
              <option value="Hành động">Hành động</option>
              <option value="Phiêu lưu">Phiêu lưu</option>
              <option value="Tâm lý">Tâm lý</option>
              <option value="Tội phạm">Tội phạm</option>
              <option value="Khoa học viễn tưởng">Khoa học viễn tưởng</option>
              <option value="Giả tưởng">Giả tưởng</option>
              <option value="Hài hước">Hài hước</option>
              <option value="Hoạt hình">Hoạt hình</option>
            </select>
          </div>
          <div class="filter-group">
            <select v-model="selectedSort" class="filter-select">
              <option value="nowShowing">Phim đang chiếu</option>
              <option value="comingSoon">Phim sắp chiếu</option>
            </select>
          </div>
        </div>
      </div>
    </section>

    <!-- Movies Grid -->
    <section class="movies-grid-section">
      <div class="container">
        <div class="movies-grid">
          <div 
            v-for="movie in filteredMovies" 
            :key="movie.id" 
            class="movie-card"
            @click="goToMovie(movie.id)"
          >
            <div class="movie-poster-wrapper">
              <img :src="movie.poster" :alt="movie.title" class="movie-poster">
              <div class="movie-overlay">
                <button class="btn btn-primary" @click.stop="goToMovie(movie.id)">
                  <i class="fas fa-ticket-alt"></i> Đặt Vé
                </button>
              </div>
              <span class="movie-badge" :class="{ coming: isComingSoon(movie.id) }">
                {{ isComingSoon(movie.id) ? 'Sắp Chiếu' : 'Đang Chiếu' }}
              </span>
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

        <div v-if="filteredMovies.length === 0" class="no-movies">
          <i class="fas fa-film"></i>
          <p>Không có phim nào phù hợp với bộ lọc</p>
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
const selectedGenre = ref('')
const selectedSort = ref('nowShowing')

const filteredMovies = computed(() => {
  let movies = [...moviesData]
  
  // Filter by showing status
  if (selectedSort.value === 'nowShowing') {
    movies = movies.slice(0, 10)
  } else {
    movies = movies.slice(10)
  }
  
  // Filter by genre
  if (selectedGenre.value) {
    movies = movies.filter(m => m.genre.includes(selectedGenre.value))
  }
  
  return movies
})

const isComingSoon = (id) => {
  return id > 10
}

const goToMovie = (id) => {
  router.push(`/movie/${id}`)
}
</script>

<style scoped>
.movies-page {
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

/* Filter Section */
.filter-section {
  background: #1a1a2e;
  padding: 20px 0;
  position: sticky;
  top: 70px;
  z-index: 100;
}

.filter-bar {
  display: flex;
  gap: 20px;
  flex-wrap: wrap;
}

.filter-group {
  display: flex;
  align-items: center;
  gap: 10px;
}

.filter-group label {
  color: #888;
  font-size: 14px;
}

.filter-select {
  padding: 10px 20px;
  background: #0f0f1a;
  border: 1px solid #333;
  border-radius: 6px;
  color: #fff;
  font-size: 14px;
  cursor: pointer;
  min-width: 180px;
}

.filter-select:focus {
  outline: none;
  border-color: #e50914;
}

/* Movies Grid */
.movies-grid-section {
  padding: 40px 0;
  background: #0f0f1a;
  min-height: 60vh;
}

.movies-grid {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 25px;
}

.movie-card {
  background: #1a1a2e;
  border-radius: 10px;
  overflow: hidden;
  cursor: pointer;
  transition: all 0.3s;
}

.movie-card:hover {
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

.movie-card:hover .movie-poster {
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

.movie-card:hover .movie-overlay {
  opacity: 1;
}

.movie-badge {
  position: absolute;
  top: 10px;
  right: 10px;
  background: #e50914;
  color: #fff;
  padding: 5px 12px;
  border-radius: 3px;
  font-size: 11px;
  font-weight: 600;
}

.movie-badge.coming {
  background: #ffc107;
  color: #000;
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
  color: #fff;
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
  .movies-grid {
    grid-template-columns: repeat(4, 1fr);
  }
}

@media (max-width: 992px) {
  .movies-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

@media (max-width: 768px) {
  .movies-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  
  .page-title {
    font-size: 32px;
  }
}

@media (max-width: 480px) {
  .movies-grid {
    grid-template-columns: 1fr;
  }
  
  .filter-bar {
    flex-direction: column;
  }
  
  .filter-select {
    width: 100%;
  }
}
</style>
