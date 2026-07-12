import { defineStore } from 'pinia'

const initialBookings = [
  {
    id: 1,
    number: 'BK-2026-0001',
    passenger: {
      id: 1,
      fullName: 'Анна Коваленко',
      phone: '+380 67 111 22 33',
    },
    route: 'Харьков — Киев',
    departureDate: '2026-07-13',
    departureTime: '08:30',
    pickupLocation: 'Харьков, автовокзал',
    dropoffLocation: 'Киев, метро Житомирская',
    seats: [4],
    passengerCount: 1,
    totalPrice: 900,
    status: 'confirmed',
    paymentStatus: 'paid',
    operator: 'Дмитрий Шевченко',
    createdAt: '2026-07-10T10:15:00',
    comment: 'Пассажир будет с небольшим багажом.',
  },
  {
    id: 2,
    number: 'BK-2026-0002',
    passenger: {
      id: 2,
      fullName: 'Иван Петренко',
      phone: '+380 50 222 33 44',
    },
    route: 'Харьков — Полтава',
    departureDate: '2026-07-13',
    departureTime: '09:00',
    pickupLocation: 'Харьков, метро Холодная гора',
    dropoffLocation: 'Полтава, центр',
    seats: [7, 8],
    passengerCount: 2,
    totalPrice: 1000,
    status: 'new',
    paymentStatus: 'unpaid',
    operator: 'Дмитрий Шевченко',
    createdAt: '2026-07-10T11:30:00',
    comment: '',
  },
  {
    id: 3,
    number: 'BK-2026-0003',
    passenger: {
      id: 3,
      fullName: 'Мария Бондаренко',
      phone: '+380 93 333 44 55',
    },
    route: 'Харьков — Днепр',
    departureDate: '2026-07-14',
    departureTime: '12:15',
    pickupLocation: 'Харьков, Южный вокзал',
    dropoffLocation: 'Днепр, автовокзал',
    seats: [11],
    passengerCount: 1,
    totalPrice: 700,
    status: 'waiting_assignment',
    paymentStatus: 'partially_paid',
    operator: 'Ольга Иванова',
    createdAt: '2026-07-10T12:20:00',
    comment: 'Оплачено 300 грн.',
  },
  {
    id: 4,
    number: 'BK-2026-0004',
    passenger: {
      id: 4,
      fullName: 'Сергей Мельник',
      phone: '+380 66 444 55 66',
    },
    route: 'Харьков — Сумы',
    departureDate: '2026-07-15',
    departureTime: '07:45',
    pickupLocation: 'Харьков, Героїв Праці',
    dropoffLocation: 'Сумы, железнодорожный вокзал',
    seats: [2],
    passengerCount: 1,
    totalPrice: 650,
    status: 'driver_assigned',
    paymentStatus: 'paid',
    operator: 'Дмитрий Шевченко',
    createdAt: '2026-07-10T13:10:00',
    comment: '',
  },
  {
    id: 5,
    number: 'BK-2026-0005',
    passenger: {
      id: 5,
      fullName: 'Елена Ткаченко',
      phone: '+380 97 555 66 77',
    },
    route: 'Харьков — Киев',
    departureDate: '2026-07-16',
    departureTime: '10:00',
    pickupLocation: 'Харьков, автовокзал',
    dropoffLocation: 'Киев, центральный вокзал',
    seats: [15, 16, 17],
    passengerCount: 3,
    totalPrice: 2700,
    status: 'cancelled',
    paymentStatus: 'refunded',
    operator: 'Ольга Иванова',
    createdAt: '2026-07-10T14:40:00',
    comment: 'Отмена по просьбе пассажира.',
  },
  {
    id: 6,
    number: 'BK-2026-0006',
    passenger: {
      id: 6,
      fullName: 'Александр Литвин',
      phone: '+380 63 666 77 88',
    },
    route: 'Харьков — Одесса',
    departureDate: '2026-07-17',
    departureTime: '06:30',
    pickupLocation: 'Харьков, центральный автовокзал',
    dropoffLocation: 'Одесса, Привоз',
    seats: [5],
    passengerCount: 1,
    totalPrice: 1500,
    status: 'in_progress',
    paymentStatus: 'paid',
    operator: 'Дмитрий Шевченко',
    createdAt: '2026-07-11T08:15:00',
    comment: '',
  },
  {
    id: 7,
    number: 'BK-2026-0007',
    passenger: {
      id: 7,
      fullName: 'Наталья Шевчук',
      phone: '+380 99 777 88 99',
    },
    route: 'Харьков — Полтава',
    departureDate: '2026-07-18',
    departureTime: '15:20',
    pickupLocation: 'Харьков, метро Индустриальная',
    dropoffLocation: 'Полтава, кольцевая',
    seats: [9],
    passengerCount: 1,
    totalPrice: 500,
    status: 'completed',
    paymentStatus: 'paid',
    operator: 'Ольга Иванова',
    createdAt: '2026-07-11T09:00:00',
    comment: '',
  },
  {
    id: 8,
    number: 'BK-2026-0008',
    passenger: {
      id: 8,
      fullName: 'Виктор Савченко',
      phone: '+380 68 888 99 00',
    },
    route: 'Харьков — Запорожье',
    departureDate: '2026-07-19',
    departureTime: '11:10',
    pickupLocation: 'Харьков, проспект Гагарина',
    dropoffLocation: 'Запорожье, автовокзал',
    seats: [3, 4],
    passengerCount: 2,
    totalPrice: 1700,
    status: 'new',
    paymentStatus: 'unpaid',
    operator: 'Дмитрий Шевченко',
    createdAt: '2026-07-11T10:45:00',
    comment: 'Нужны два соседних места.',
  },
]

function normalizeSearchValue(value) {
  return String(value ?? '')
    .trim()
    .toLowerCase()
}

export const useBookingsStore = defineStore('bookings', {
  state: () => ({
    bookings: [],
    loading: false,
    initialized: false,

    filters: {
      search: '',
      status: null,
      paymentStatus: null,
      departureDate: null,
    },
  }),

  getters: {
    totalBookings: (state) => state.bookings.length,

    newBookings: (state) => {
      return state.bookings.filter((booking) => booking.status === 'new')
    },

    filteredBookings(state) {
      const search = normalizeSearchValue(state.filters.search)

      return state.bookings.filter((booking) => {
        const matchesSearch =
          !search ||
          normalizeSearchValue(booking.number).includes(search) ||
          normalizeSearchValue(booking.passenger.fullName).includes(search) ||
          normalizeSearchValue(booking.passenger.phone).includes(search) ||
          normalizeSearchValue(booking.route).includes(search)

        const matchesStatus =
          !state.filters.status ||
          booking.status === state.filters.status

        const matchesPaymentStatus =
          !state.filters.paymentStatus ||
          booking.paymentStatus === state.filters.paymentStatus

        const matchesDate =
          !state.filters.departureDate ||
          booking.departureDate === state.filters.departureDate

        return (
          matchesSearch &&
          matchesStatus &&
          matchesPaymentStatus &&
          matchesDate
        )
      })
    },

    hasActiveFilters(state) {
      return Boolean(
        state.filters.search ||
          state.filters.status ||
          state.filters.paymentStatus ||
          state.filters.departureDate,
      )
    },

    getBookingById: (state) => {
      return (id) => {
        return state.bookings.find(
          (booking) => booking.id === Number(id),
        )
      }
    },
  },

  actions: {
    async fetchBookings() {
      if (this.initialized) {
        return
      }

      this.loading = true

      try {
        await new Promise((resolve) => {
          setTimeout(resolve, 500)
        })

        this.bookings = structuredClone(initialBookings)
        this.initialized = true
      } finally {
        this.loading = false
      }
    },

    setSearch(value) {
      this.filters.search = value ?? ''
    },

    setStatus(value) {
      this.filters.status = value ?? null
    },

    setPaymentStatus(value) {
      this.filters.paymentStatus = value ?? null
    },

    setDepartureDate(value) {
      this.filters.departureDate = value ?? null
    },

    resetFilters() {
      this.filters = {
        search: '',
        status: null,
        paymentStatus: null,
        departureDate: null,
      }
    },

    generateBookingNumber() {
  const currentYear = new Date().getFullYear()

  const maxNumber = this.bookings.reduce((maximum, booking) => {
    const numericPart = Number(
      String(booking.number).split('-').at(-1),
    )

    return Number.isNaN(numericPart)
      ? maximum
      : Math.max(maximum, numericPart)
  }, 0)

  return `BK-${currentYear}-${String(maxNumber + 1).padStart(4, '0')}`
},

async createBooking(payload) {
  this.loading = true

  try {
    await new Promise((resolve) => {
      setTimeout(resolve, 600)
    })

    const nextId = this.bookings.length
      ? Math.max(...this.bookings.map((booking) => booking.id)) + 1
      : 1

    const booking = {
      id: nextId,
      number: this.generateBookingNumber(),

      passenger: {
  id: payload.passenger.id ?? Date.now(),
  fullName: payload.passenger.fullName,
  phone: payload.passenger.phone,
},

      routeId: payload.routeId,
      route: payload.route,
      departureDate: payload.departureDate,
      departureTime: payload.departureTime,
      pickupLocation: payload.pickupLocation,
      dropoffLocation: payload.dropoffLocation,
      seats: [...payload.seats],
      passengerCount: Number(payload.passengerCount),
      totalPrice: Number(payload.totalPrice),
      status: payload.status ?? 'new',
      paymentStatus: payload.paymentStatus ?? 'unpaid',
      operator: payload.operator ?? 'Дмитрий Шевченко',
      createdAt: new Date().toISOString(),
      comment: payload.comment ?? '',
    }

    this.bookings.unshift(booking)

    return booking
  } finally {
    this.loading = false
  }
},

async updateBooking(id, payload) {
  this.loading = true

  try {
    await new Promise((resolve) => {
      setTimeout(resolve, 600)
    })

    const booking = this.getBookingById(id)

    if (!booking) {
      throw new Error('Заявка не найдена')
    }

    Object.assign(booking, {
      passenger: {
  id:
    payload.passenger.id ??
    booking.passenger?.id ??
    Date.now(),

  fullName: payload.passenger.fullName,
  phone: payload.passenger.phone,
},

      routeId: payload.routeId,
      route: payload.route,
      departureDate: payload.departureDate,
      departureTime: payload.departureTime,
      pickupLocation: payload.pickupLocation,
      dropoffLocation: payload.dropoffLocation,
      seats: [...payload.seats],
      passengerCount: Number(payload.passengerCount),
      totalPrice: Number(payload.totalPrice),
      status: payload.status,
      paymentStatus: payload.paymentStatus,
      operator: payload.operator ?? booking.operator,
      comment: payload.comment ?? '',
      updatedAt: new Date().toISOString(),
    })

    return booking
  } finally {
    this.loading = false
  }
},

    async deleteBooking(id) {
      this.loading = true

      try {
        await new Promise((resolve) => {
          setTimeout(resolve, 500)
        })

        this.bookings = this.bookings.filter(
          (booking) => booking.id !== Number(id),
        )
      } finally {
        this.loading = false
      }
    },

    updateBookingStatus(id, status) {
      const booking = this.getBookingById(id)

      if (!booking) {
        throw new Error('Заявка не найдена')
      }

      booking.status = status
    },
  },
})