/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Material 3 palette from the original Sawasdee Companion UI
        'surface-container-highest': '#e2e2e4',
        'on-tertiary-fixed': '#3d0606',
        'on-secondary-fixed': '#241a00',
        surface: '#f9f9fb',
        'on-primary': '#ffffff',
        'outline-variant': '#bec9c1',
        error: '#ba1a1a',
        'inverse-on-surface': '#f0f0f2',
        'tertiary-fixed-dim': '#ffb3ad',
        'on-error-container': '#93000a',
        'on-error': '#ffffff',
        'surface-bright': '#f9f9fb',
        'on-primary-container': '#8fe2ba',
        'surface-container': '#eeeef0',
        'inverse-surface': '#2f3132',
        'inverse-primary': '#84d7af',
        'surface-container-low': '#f3f3f5',
        'on-tertiary-fixed-variant': '#76312d',
        secondary: { DEFAULT: '#735c00', container: '#fed65b' },
        'on-secondary': '#ffffff',
        'on-secondary-container': '#745c00',
        'on-background': '#1a1c1d',
        'on-secondary-fixed-variant': '#574500',
        'on-primary-fixed': '#002114',
        'on-primary-fixed-variant': '#005137',
        'surface-variant': '#e2e2e4',
        'primary-container': '#006747',
        outline: '#6f7a72',
        primary: { DEFAULT: '#004d34', fixed: '#a0f4ca', 'fixed-dim': '#84d7af' },
        'on-tertiary-container': '#ffc3bd',
        'tertiary-fixed': '#ffdad6',
        'surface-container-high': '#e8e8ea',
        'tertiary-container': '#8e433e',
        tertiary: '#712c29',
        background: '#f9f9fb',
        'on-tertiary': '#ffffff',
        'secondary-fixed': '#ffe088',
        'secondary-fixed-dim': '#e9c349',
        'on-surface': '#1a1c1d',
        'surface-container-lowest': '#ffffff',
        'error-container': '#ffdad6',
        'surface-tint': '#0b6c4b',
        'on-surface-variant': '#3f4943',
        'surface-dim': '#d9dadc'
      },
      borderRadius: { DEFAULT: '0.25rem', lg: '0.5rem', xl: '0.75rem', full: '9999px' },
      spacing: {
        unit: '8px',
        gutter: '16px',
        'container-margin': '24px',
        'touch-target-min': '44px'
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        thai: ['"Noto Sans Thai"', '"Inter"', 'sans-serif'],
        'label-sm': ['Inter'],
        display: ['Inter'],
        'headline-lg': ['Inter'],
        'body-lg': ['Inter'],
        'headline-lg-mobile': ['Inter'],
        'headline-md': ['Inter'],
        'body-md': ['Inter']
      },
      fontSize: {
        'label-sm': ['13px', { lineHeight: '18px', fontWeight: '500' }],
        display: ['40px', { lineHeight: '48px', letterSpacing: '-0.02em', fontWeight: '700' }],
        'headline-lg': ['32px', { lineHeight: '40px', letterSpacing: '-0.01em', fontWeight: '600' }],
        'body-lg': ['18px', { lineHeight: '28px', fontWeight: '400' }],
        'headline-lg-mobile': ['24px', { lineHeight: '32px', fontWeight: '600' }],
        'headline-md': ['24px', { lineHeight: '32px', fontWeight: '600' }],
        'body-md': ['16px', { lineHeight: '24px', fontWeight: '400' }]
      },
      maxWidth: { lg: '32rem' }
    }
  },
  plugins: []
};
