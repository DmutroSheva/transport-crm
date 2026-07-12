import { defineStore } from 'pinia'

const initialPassengers = [
  {
    id: 1,
    fullName: 'Анна Коваленко',
    phone: '+380 67 111 22 33',
    email: 'anna.kovalenko@example.com',
    birthDate: '1994-03-12',
    city: 'Харьков',
    documentNumber: 'МК 123456',
    tripsCount: 12,
    cancelledTripsCount: 1,
    debt: 0,
    active: true,
    comment: 'Предпочитает место возле окна.',
    createdAt: '2026-05-10T10:15:00',
  },
  {
    id: 2,
    fullName: 'Иван Петренко',
    phone: '+380 50 222 33 44',
    email: 'ivan.petrenko@example.com',
    birthDate: '1988-07-21',
    city: 'Полтава',
    documentNumber: 'КЕ 654321',
    tripsCount: 7,
    cancelledTripsCount: 0,
    debt: 500,
    active: true,
    comment: '',
    createdAt: '2026-05-11T09:20:00',
  },
  {
    id: 3,
    fullName: 'Мария Бондаренко',
    phone: '+380 93 333 44 55',
    email: 'maria.bondarenko@example.com',
    birthDate: '2000-11-05',
    city: 'Днепр',
    documentNumber: 'АЕ 111222',
    tripsCount: 4,
    cancelledTripsCount: 1,
    debt: 0,
    active: true,
    comment: 'Есть крупный багаж.',
    createdAt: '2026-05-12T11:40:00',
  },
  {
    id: 4,
    fullName: 'Сергей Мельник',
    phone: '+380 66 444 55 66',
    email: '',
    birthDate: '1979-01-18',
    city: 'Сумы',
    documentNumber: 'СА 785412',
    tripsCount: 19,
    cancelledTripsCount: 2,
    debt: 0,
    active: true,
    comment: '',
    createdAt: '2026-05-14T12:10:00',
  },
  {
    id: 5,
    fullName: 'Елена Ткаченко',
    phone: '+380 97 555 66 77',
    email: 'elena.tkachenko@example.com',
    birthDate: '1991-06-30',
    city: 'Киев',
    documentNumber: 'КА 556677',
    tripsCount: 9,
    cancelledTripsCount: 3,
    debt: 900,
    active: false,
    comment: 'Временно заблокирована из-за задолженности.',
    createdAt: '2026-05-15T13:30:00',
  },
  {
    id: 6,
    fullName: 'Александр Литвин',
    phone: '+380 63 666 77 88',
    email: 'oleksandr.lytvyn@example.com',
    birthDate: '1985-09-09',
    city: 'Одесса',
    documentNumber: 'ВН 334455',
    tripsCount: 14,
    cancelledTripsCount: 0,
    debt: 0,
    active: true,
    comment: '',
    createdAt: '2026-05-18T08:45:00',
  },
]

function normalizeValue(value) {
  return String(value ?? '')
    .trim()
    .toLowerCase()
}

export const usePassengersStore = defineStore('passengers', {
  state: () => ({
    passengers: [],
    loading: false,
    initialized: false,

    filters: {
      search: '',
      status: null,
      hasDebt: null,
    },
  }),

  getters: {
    totalPassengers: (state) => state.passengers.length,

    activePassengers: (state) => {
      return state.passengers.filter((passenger) => passenger.active)
    },

    passengersWithDebt: (state) => {
      return state.passengers.filter((passenger) => passenger.debt > 0)
    },

    filteredPassengers(state) {
      const search = normalizeValue(state.filters.search)

      return state.passengers.filter((passenger) => {
        const matchesSearch =
          !search ||
          normalizeValue(passenger.fullName).includes(search) ||
          normalizeValue(passenger.phone).includes(search) ||
          normalizeValue(passenger.email).includes(search) ||
          normalizeValue(passenger.city).includes(search) ||
          normalizeValue(passenger.documentNumber).includes(search)

        const matchesStatus =
          state.filters.status === null ||
          passenger.active === state.filters.status

        const matchesDebt =
          state.filters.hasDebt === null ||
          (state.filters.hasDebt
            ? passenger.debt > 0
            : passenger.debt === 0)

        return matchesSearch && matchesStatus && matchesDebt
      })
    },

    hasActiveFilters(state) {
      return Boolean(
        state.filters.search ||
          state.filters.status !== null ||
          state.filters.hasDebt !== null,
      )
    },

    getPassengerById: (state) => {
      return (id) => {
        return state.passengers.find(
          (passenger) => passenger.id === Number(id),
        )
      }
    },
  },

  actions: {
    async fetchPassengers() {
      if (this.initialized) {
        return
      }

      this.loading = true

      try {
        await new Promise((resolve) => {
          setTimeout(resolve, 500)
        })

        this.passengers = structuredClone(initialPassengers)
        this.initialized = true
      } finally {
        this.loading = false
      }
    },

    resetFilters() {
      this.filters = {
        search: '',
        status: null,
        hasDebt: null,
      }
    },

    async createPassenger(payload) {
      this.loading = true

      try {
        await new Promise((resolve) => {
          setTimeout(resolve, 500)
        })

        const nextId = this.passengers.length
          ? Math.max(
              ...this.passengers.map((passenger) => passenger.id),
            ) + 1
          : 1

        const passenger = {
          id: nextId,
          fullName: payload.fullName,
          phone: payload.phone,
          email: payload.email ?? '',
          birthDate: payload.birthDate ?? '',
          city: payload.city ?? '',
          documentNumber: payload.documentNumber ?? '',
          tripsCount: 0,
          cancelledTripsCount: 0,
          debt: Number(payload.debt ?? 0),
          active: payload.active ?? true,
          comment: payload.comment ?? '',
          createdAt: new Date().toISOString(),
        }

        this.passengers.unshift(passenger)

        return passenger
      } finally {
        this.loading = false
      }
    },

    async updatePassenger(id, payload) {
      this.loading = true

      try {
        await new Promise((resolve) => {
          setTimeout(resolve, 500)
        })

        const passenger = this.getPassengerById(id)

        if (!passenger) {
          throw new Error('Пассажир не найден')
        }

        Object.assign(passenger, {
          fullName: payload.fullName,
          phone: payload.phone,
          email: payload.email ?? '',
          birthDate: payload.birthDate ?? '',
          city: payload.city ?? '',
          documentNumber: payload.documentNumber ?? '',
          debt: Number(payload.debt ?? 0),
          active: payload.active ?? true,
          comment: payload.comment ?? '',
          updatedAt: new Date().toISOString(),
        })

        return passenger
      } finally {
        this.loading = false
      }
    },

    async deletePassenger(id) {
      this.loading = true

      try {
        await new Promise((resolve) => {
          setTimeout(resolve, 500)
        })

        this.passengers = this.passengers.filter(
          (passenger) => passenger.id !== Number(id),
        )
      } finally {
        this.loading = false
      }
    },
  },
})