import {
  createRouter,
  createWebHashHistory,
} from 'vue-router'

import AuthLayout from '@/layouts/AuthLayout.vue'
import DefaultLayout from '@/layouts/DefaultLayout.vue'

const routes = [
  {
    path: '/login',
    component: AuthLayout,
    children: [
      {
        path: '',
        name: 'login',
        component: () => import('@/views/auth/LoginView.vue'),
        meta: {
          title: 'Вход',
          guestOnly: true,
        },
      },
    ],
  },

  {
    path: '/',
    component: DefaultLayout,
    children: [
      {
        path: '',
        name: 'dashboard',
        component: () => import('@/views/dashboard/DashboardView.vue'),
        meta: {
          title: 'Панель оператора',
          requiresAuth: true,
        },
      },
      {
        path: 'bookings',
        name: 'bookings',
        component: () => import('@/views/bookings/BookingsView.vue'),
        meta: {
          title: 'Заявки',
          requiresAuth: true,
        },
      },
      {
  path: 'bookings/create',
  name: 'booking-create',
  component: () => import('@/views/bookings/BookingCreateView.vue'),
  meta: {
    title: 'Новая заявка',
    requiresAuth: true,
  },
},

{
  path: 'bookings/:id',
  name: 'booking-details',
  component: () => import('@/views/bookings/BookingDetailsView.vue'),
  props: true,
  meta: {
    title: 'Просмотр заявки',
    requiresAuth: true,
  },
},

{
  path: 'bookings/:id/edit',
  name: 'booking-edit',
  component: () => import('@/views/bookings/BookingEditView.vue'),
  props: true,
  meta: {
    title: 'Редактирование заявки',
    requiresAuth: true,
  },
},
      {
        path: 'trips',
        name: 'trips',
        component: () => import('@/views/trips/TripsView.vue'),
        meta: {
          title: 'Рейсы',
          requiresAuth: true,
        },
      },
      {
        path: 'passengers',
        name: 'passengers',
        component: () => import('@/views/passengers/PassengersView.vue'),
        meta: {
          title: 'Пассажиры',
          requiresAuth: true,
        },
      },
      {
  path: 'passengers/create',
  name: 'passenger-create',
  component: () =>
    import('@/views/passengers/PassengerCreateView.vue'),
  meta: {
    title: 'Новый пассажир',
    requiresAuth: true,
  },
},

{
  path: 'passengers/:id',
  name: 'passenger-details',
  component: () =>
    import('@/views/passengers/PassengerDetailsView.vue'),
  meta: {
    title: 'Карточка пассажира',
    requiresAuth: true,
  },
},

{
  path: 'passengers/:id/edit',
  name: 'passenger-edit',
  component: () =>
    import('@/views/passengers/PassengerEditView.vue'),
  meta: {
    title: 'Редактирование пассажира',
    requiresAuth: true,
  },
},
      {
        path: 'drivers',
        name: 'drivers',
        component: () => import('@/views/drivers/DriversView.vue'),
        meta: {
          title: 'Водители',
          requiresAuth: true,
        },
      },
      {
        path: 'vehicles',
        name: 'vehicles',
        component: () => import('@/views/vehicles/VehiclesView.vue'),
        meta: {
          title: 'Транспорт',
          requiresAuth: true,
        },
      },
      {
        path: 'routes',
        name: 'routes',
        component: () => import('@/views/routes/RoutesView.vue'),
        meta: {
          title: 'Маршруты',
          requiresAuth: true,
        },
      },
      {
  path: 'routes/create',
  name: 'route-create',
  component: () =>
    import('@/views/routes/RouteCreateView.vue'),
  meta: {
    title: 'Новый маршрут',
    requiresAuth: true,
  },
},

{
  path: 'routes/:id/edit',
  name: 'route-edit',
  component: () =>
    import('@/views/routes/RouteEditView.vue'),
  meta: {
    title: 'Редактирование маршрута',
    requiresAuth: true,
  },
},
    ],
  },

  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: () => import('@/views/NotFoundView.vue'),
    meta: {
      title: 'Страница не найдена',
    },
  },
]

const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes,

  scrollBehavior() {
    return {
      top: 0,
    }
  },
})

router.beforeEach((to) => {
  const appName = import.meta.env.VITE_APP_NAME || 'Transport CRM'

  document.title = to.meta.title
    ? `${to.meta.title} — ${appName}`
    : appName

  return true
})

export default router