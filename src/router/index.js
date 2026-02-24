import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import MoviesView from '../views/MoviesView.vue'
import ScheduleView from '../views/ScheduleView.vue'
import NewsView from '../views/NewsView.vue'
import ContactView from '../views/ContactView.vue'
import MovieDetailView from '../views/MovieDetailView.vue'
import SeatSelectionView from '../views/SeatSelectionView.vue'
import ConfirmationView from '../views/ConfirmationView.vue'

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes: [
        {
            path: '/',
            name: 'home',
            component: HomeView
        },
        {
            path: '/movies',
            name: 'movies',
            component: MoviesView
        },
        {
            path: '/schedule',
            name: 'schedule',
            component: ScheduleView
        },
        {
            path: '/news',
            name: 'news',
            component: NewsView
        },
        {
            path: '/contact',
            name: 'contact',
            component: ContactView
        },
        {
            path: '/movie/:id',
            name: 'movie-detail',
            component: MovieDetailView
        },
        {
            path: '/seats/:id',
            name: 'seat-selection',
            component: SeatSelectionView
        },
        {
            path: '/confirmation',
            name: 'confirmation',
            component: ConfirmationView
        }
    ]
})

export default router
