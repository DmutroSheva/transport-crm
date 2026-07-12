export const mainNavigationItems = [
  {
    title: 'Главная',
    icon: 'mdi-view-dashboard-outline',
    routeName: 'dashboard',
    mobile: true,
  },
  {
    title: 'Заявки',
    icon: 'mdi-clipboard-text-outline',
    routeName: 'bookings',
    mobile: true,
  },
  {
    title: 'Рейсы',
    icon: 'mdi-bus-clock',
    routeName: 'trips',
    mobile: true,
  },
  {
    title: 'Пассажиры',
    icon: 'mdi-account-group-outline',
    routeName: 'passengers',
    mobile: true,
  },
  {
    title: 'Водители',
    icon: 'mdi-card-account-details-outline',
    routeName: 'drivers',
    mobile: false,
  },
  {
    title: 'Транспорт',
    icon: 'mdi-bus-multiple',
    routeName: 'vehicles',
    mobile: false,
  },
  {
    title: 'Маршруты',
    icon: 'mdi-map-marker-path',
    routeName: 'routes',
    mobile: false,
  },
]

export const mobileNavigationItems = mainNavigationItems.filter(
  (item) => item.mobile,
)