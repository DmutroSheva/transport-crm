import 'vuetify/styles'
import '@mdi/font/css/materialdesignicons.css'

import { createVuetify } from 'vuetify'

const transportLightTheme = {
  dark: false,

  colors: {
    background: '#F4F6F8',
    surface: '#FFFFFF',
    'surface-variant': '#EEF1F4',

    primary: '#1565C0',
    'primary-darken-1': '#0D47A1',

    secondary: '#455A64',

    success: '#2E7D32',
    warning: '#F9A825',
    error: '#C62828',
    info: '#0277BD',

    'on-background': '#1F2937',
    'on-surface': '#1F2937',
  },
}

const transportDarkTheme = {
  dark: true,

  colors: {
    background: '#12171D',
    surface: '#1B222A',
    'surface-variant': '#26303A',

    primary: '#64B5F6',
    'primary-darken-1': '#42A5F5',

    secondary: '#90A4AE',

    success: '#66BB6A',
    warning: '#FBC02D',
    error: '#EF5350',
    info: '#29B6F6',

    'on-background': '#F4F6F8',
    'on-surface': '#F4F6F8',
  },
}

const vuetify = createVuetify({
  theme: {
    defaultTheme: 'transportLightTheme',

    themes: {
      transportLightTheme,
      transportDarkTheme,
    },
  },

  defaults: {
    VBtn: {
      rounded: 'lg',
      elevation: 0,
      height: 42,
      textTransform: 'none',
    },

    VCard: {
      rounded: 'xl',
      elevation: 0,
    },

    VTextField: {
      variant: 'outlined',
      density: 'comfortable',
      hideDetails: 'auto',
      color: 'primary',
    },

    VTextarea: {
      variant: 'outlined',
      density: 'comfortable',
      hideDetails: 'auto',
      color: 'primary',
    },

    VSelect: {
      variant: 'outlined',
      density: 'comfortable',
      hideDetails: 'auto',
      color: 'primary',
    },

    VAutocomplete: {
      variant: 'outlined',
      density: 'comfortable',
      hideDetails: 'auto',
      color: 'primary',
    },

    VCombobox: {
      variant: 'outlined',
      density: 'comfortable',
      hideDetails: 'auto',
      color: 'primary',
    },

    VDialog: {
      maxWidth: 720,
    },

    VChip: {
      rounded: 'lg',
    },

    VDataTable: {
      density: 'comfortable',
    },
  },
})

export default vuetify