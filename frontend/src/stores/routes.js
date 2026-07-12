import { defineStore } from 'pinia'

const initialRoutes = [
  {
    id: 1,
    code: 'KH-KYI',
    departureCity: 'Харьков',
    arrivalCity: 'Киев',
    stops: [
      'Полтава',
      'Лубны',
      'Борисполь',
    ],
    distance: 480,
    durationMinutes: 420,
    basePrice: 900,
    active: true,
    description:
      'Ежедневный маршрут из Харькова в Киев через Полтаву и Лубны.',
    createdAt: '2026-05-01T09:00:00',
  },
  {
    id: 2,
    code: 'KH-PLT',
    departureCity: 'Харьков',
    arrivalCity: 'Полтава',
    stops: [
      'Валки',
      'Чутово',
    ],
    distance: 145,
    durationMinutes: 150,
    basePrice: 500,
    active: true,
    description:
      'Регулярный маршрут Харьков — Полтава.',
    createdAt: '2026-05-02T09:30:00',
  },
  {
    id: 3,
    code: 'KH-DNP',
    departureCity: 'Харьков',
    arrivalCity: 'Днепр',
    stops: [
      'Красноград',
      'Перещепино',
    ],
    distance: 220,
    durationMinutes: 240,
    basePrice: 700,
    active: true,
    description:
      'Маршрут в Днепр через Красноград.',
    createdAt: '2026-05-03T10:00:00',
  },
  {
    id: 4,
    code: 'KH-SUM',
    departureCity: 'Харьков',
    arrivalCity: 'Сумы',
    stops: [
      'Богодухов',
      'Тростянец',
    ],
    distance: 185,
    durationMinutes: 210,
    basePrice: 650,
    active: true,
    description: '',
    createdAt: '2026-05-04T11:00:00',
  },
  {
    id: 5,
    code: 'KH-ODS',
    departureCity: 'Харьков',
    arrivalCity: 'Одесса',
    stops: [
      'Днепр',
      'Кривой Рог',
      'Николаев',
    ],
    distance: 720,
    durationMinutes: 720,
    basePrice: 1500,
    active: true,
    description:
      'Дальний междугородний маршрут с ночным отправлением.',
    createdAt: '2026-05-05T12:00:00',
  },
  {
    id: 6,
    code: 'KH-ZP',
    departureCity: 'Харьков',
    arrivalCity: 'Запорожье',
    stops: [
      'Красноград',
      'Новомосковск',
      'Днепр',
    ],
    distance: 330,
    durationMinutes: 330,
    basePrice: 850,
    active: true,
    description: '',
    createdAt: '2026-05-06T13:00:00',
  },
  {
    id: 7,
    code: 'PLT-KYI',
    departureCity: 'Полтава',
    arrivalCity: 'Киев',
    stops: [
      'Лубны',
      'Пирятин',
      'Борисполь',
    ],
    distance: 345,
    durationMinutes: 300,
    basePrice: 750,
    active: false,
    description:
      'Маршрут временно приостановлен.',
    createdAt: '2026-05-07T14:00:00',
  },
]

function normalizeValue(value) {
  return String(value ?? '')
    .trim()
    .toLowerCase()
}

export const useRoutesStore = defineStore('routes', {
  state: () => ({
    routes: [],
    loading: false,
    initialized: false,

    filters: {
      search: '',
      active: null,
    },
  }),

  getters: {
    totalRoutes: (state) => state.routes.length,

    activeRoutes: (state) => {
      return state.routes.filter((route) => route.active)
    },

    filteredRoutes(state) {
      const search = normalizeValue(state.filters.search)

      return state.routes.filter((route) => {
        const routeName =
          `${route.departureCity} ${route.arrivalCity}`

        const stops = route.stops.join(' ')

        const matchesSearch =
          !search ||
          normalizeValue(route.code).includes(search) ||
          normalizeValue(routeName).includes(search) ||
          normalizeValue(stops).includes(search)

        const matchesActive =
          state.filters.active === null ||
          route.active === state.filters.active

        return matchesSearch && matchesActive
      })
    },

    hasActiveFilters(state) {
      return Boolean(
        state.filters.search ||
          state.filters.active !== null,
      )
    },

    routeOptions(state) {
      return state.routes
        .filter((route) => route.active)
        .map((route) => ({
          id: route.id,
          title:
            `${route.departureCity} — ${route.arrivalCity}`,
          subtitle:
            `${route.distance} км · ${route.basePrice} грн`,
          code: route.code,
          price: route.basePrice,
          departureCity: route.departureCity,
          arrivalCity: route.arrivalCity,
          stops: route.stops,
        }))
    },

    getRouteById: (state) => {
      return (id) => {
        return state.routes.find(
          (route) => route.id === Number(id),
        )
      }
    },
  },

  actions: {
    async fetchRoutes() {
      if (this.initialized) {
        return
      }

      this.loading = true

      try {
        await new Promise((resolve) => {
          setTimeout(resolve, 500)
        })

        this.routes = structuredClone(initialRoutes)
        this.initialized = true
      } finally {
        this.loading = false
      }
    },

    resetFilters() {
      this.filters = {
        search: '',
        active: null,
      }
    },

    generateRouteCode(departureCity, arrivalCity) {
      const normalizeCity = (city) => {
        return String(city)
          .trim()
          .toUpperCase()
          .replace(/[^А-ЯA-ZІЇЄҐ]/g, '')
          .slice(0, 3)
      }

      const baseCode =
        `${normalizeCity(departureCity)}-${normalizeCity(arrivalCity)}`

      let code = baseCode
      let counter = 2

      while (
        this.routes.some((route) => route.code === code)
      ) {
        code = `${baseCode}-${counter}`
        counter += 1
      }

      return code
    },

    async createRoute(payload) {
      this.loading = true

      try {
        await new Promise((resolve) => {
          setTimeout(resolve, 500)
        })

        const nextId = this.routes.length
          ? Math.max(
              ...this.routes.map((route) => route.id),
            ) + 1
          : 1

        const route = {
          id: nextId,

          code:
            payload.code ||
            this.generateRouteCode(
              payload.departureCity,
              payload.arrivalCity,
            ),

          departureCity: payload.departureCity,
          arrivalCity: payload.arrivalCity,
          stops: [...(payload.stops ?? [])],
          distance: Number(payload.distance),
          durationMinutes: Number(payload.durationMinutes),
          basePrice: Number(payload.basePrice),
          active: payload.active ?? true,
          description: payload.description ?? '',
          createdAt: new Date().toISOString(),
        }

        this.routes.unshift(route)

        return route
      } finally {
        this.loading = false
      }
    },

    async updateRoute(id, payload) {
      this.loading = true

      try {
        await new Promise((resolve) => {
          setTimeout(resolve, 500)
        })

        const route = this.getRouteById(id)

        if (!route) {
          throw new Error('Маршрут не найден')
        }

        Object.assign(route, {
          code: payload.code,
          departureCity: payload.departureCity,
          arrivalCity: payload.arrivalCity,
          stops: [...(payload.stops ?? [])],
          distance: Number(payload.distance),
          durationMinutes: Number(payload.durationMinutes),
          basePrice: Number(payload.basePrice),
          active: payload.active,
          description: payload.description ?? '',
          updatedAt: new Date().toISOString(),
        })

        return route
      } finally {
        this.loading = false
      }
    },

    async deleteRoute(id) {
      this.loading = true

      try {
        await new Promise((resolve) => {
          setTimeout(resolve, 500)
        })

        this.routes = this.routes.filter(
          (route) => route.id !== Number(id),
        )
      } finally {
        this.loading = false
      }
    },
  },
})