export const bookingStatuses = [
  {
    title: 'Новая',
    value: 'new',
    color: 'info',
    icon: 'mdi-new-box',
  },
  {
    title: 'Подтверждена',
    value: 'confirmed',
    color: 'success',
    icon: 'mdi-check-circle-outline',
  },
  {
    title: 'Ожидает назначения',
    value: 'waiting_assignment',
    color: 'warning',
    icon: 'mdi-account-clock-outline',
  },
  {
    title: 'Водитель назначен',
    value: 'driver_assigned',
    color: 'primary',
    icon: 'mdi-account-check-outline',
  },
  {
    title: 'В пути',
    value: 'in_progress',
    color: 'primary',
    icon: 'mdi-bus-clock',
  },
  {
    title: 'Выполнена',
    value: 'completed',
    color: 'success',
    icon: 'mdi-check-all',
  },
  {
    title: 'Отменена',
    value: 'cancelled',
    color: 'error',
    icon: 'mdi-close-circle-outline',
  },
]

export const paymentStatuses = [
  {
    title: 'Не оплачено',
    value: 'unpaid',
    color: 'error',
  },
  {
    title: 'Частично оплачено',
    value: 'partially_paid',
    color: 'warning',
  },
  {
    title: 'Оплачено',
    value: 'paid',
    color: 'success',
  },
  {
    title: 'Возврат',
    value: 'refunded',
    color: 'info',
  },
]

export function getBookingStatus(status) {
  return bookingStatuses.find((item) => item.value === status)
}

export function getPaymentStatus(status) {
  return paymentStatuses.find((item) => item.value === status)
}