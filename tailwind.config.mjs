/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Warm, editorial palette inspired by the LearnHub template (learnhub-1.0.0)
        'surface-container-highest': '#dedcd9',
        'on-tertiary-fixed': '#3d1206',
        'on-secondary-fixed': '#402900',
        surface: '#fafaf9',
        'on-primary': '#ffffff',
        bright: 'rgb(var(--c-bright) / <alpha-value>)',
        'on-bright': 'rgb(var(--c-on-bright) / <alpha-value>)',
        tint: 'rgb(var(--c-tint) / <alpha-value>)',
        'outline-variant': '#d6d3d1',
        error: '#ba1a1a',
        'inverse-on-surface': '#f5f5f4',
        'tertiary-fixed-dim': '#ffb59a',
        'on-error-container': '#93000a',
        'on-error': '#ffffff',
        'surface-bright': '#fafaf9',
        'on-primary-container': 'rgb(var(--c-on-primary-container) / <alpha-value>)',
        'surface-container': '#f0efed',
        'inverse-surface': '#292524',
        'inverse-primary': 'rgb(var(--c-primary-container) / <alpha-value>)',
        'surface-container-low': '#f5f5f4',
        'on-tertiary-fixed-variant': '#86341a',
        secondary: { DEFAULT: '#92600a', container: '#ffdca6' },
        'on-secondary': '#ffffff',
        'on-secondary-container': '#5c3d00',
        'on-background': '#1c1917',
        'on-secondary-fixed-variant': '#6b4700',
        'on-primary-fixed': 'rgb(var(--c-on-primary-container) / <alpha-value>)',
        'on-primary-fixed-variant': 'rgb(var(--c-on-primary-container) / <alpha-value>)',
        'surface-variant': '#e7e5e2',
        'primary-container': 'rgb(var(--c-primary-container) / <alpha-value>)',
        outline: '#78716c',
        primary: { DEFAULT: 'rgb(var(--c-primary) / <alpha-value>)', fixed: 'rgb(var(--c-primary-container) / <alpha-value>)', 'fixed-dim': 'rgb(var(--c-primary-container) / <alpha-value>)' },
        'on-tertiary-container': '#fff1ec',
        'tertiary-fixed': '#ffe0d3',
        'surface-container-high': '#e7e5e2',
        'tertiary-container': '#e66239',
        tertiary: '#b1441e',
        background: '#fafaf9',
        'on-tertiary': '#ffffff',
        'secondary-fixed': '#ffe9c2',
        'secondary-fixed-dim': '#f0c274',
        'on-surface': '#1c1917',
        'surface-container-lowest': '#ffffff',
        'error-container': '#ffdad6',
        'surface-tint': 'rgb(var(--c-primary) / <alpha-value>)',
        'on-surface-variant': '#57534e',
        'surface-dim': '#e7e5e4'
      },
      borderRadius: { DEFAULT: '0.5rem', lg: '0.75rem', xl: '1rem', full: '9999px' },
      spacing: {
        unit: '8px',
        gutter: '16px',
        'container-margin': '24px',
        'touch-target-min': '44px'
      },
      fontFamily: {
        sans: ['Geist', 'Inter', 'sans-serif'],
        thai: ['"Noto Sans Thai"', 'Geist', '"Inter"', 'sans-serif'],
        'label-sm': ['Geist'],
        display: ['Geist'],
        'headline-lg': ['Geist'],
        'body-lg': ['Geist'],
        'headline-lg-mobile': ['Geist'],
        'headline-md': ['Geist'],
        'body-md': ['Geist']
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
