/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      "colors": {
        "primary-container": "#4d8efe",
        "tertiary-fixed": "#e4ceff",
        "surface-variant": "#dee3e6",
        "on-tertiary": "#fef6ff",
        "surface-bright": "#f8f9fa",
        "secondary": "#575f72",
        "on-tertiary-container": "#54436b",
        "surface": "#f8f9fa",
        "secondary-fixed": "#dbe2f9",
        "on-primary-container": "#000e29",
        "surface-container-highest": "#dee3e6",
        "surface-container": "#ebeef0",
        "error": "#a83836",
        "on-tertiary-fixed-variant": "#5e4d75",
        "surface-container-low": "#f1f4f5",
        "on-secondary": "#f9f8ff",
        "error-dim": "#67040d",
        "primary-fixed": "#4d8efe",
        "surface-dim": "#d5dbdd",
        "surface-tint": "#005bc2",
        "inverse-primary": "#4d8efe",
        "on-secondary-fixed": "#383f51",
        "secondary-dim": "#4b5366",
        "outline": "#767c7e",
        "surface-container-high": "#e5e9eb",
        "tertiary-container": "#e4ceff",
        "on-primary": "#f9f8ff",
        "secondary-container": "#dbe2f9",
        "outline-variant": "#adb3b5",
        "on-surface-variant": "#5a6062",
        "on-background": "#2d3335",
        "tertiary": "#695781",
        "on-error-container": "#6e0a12",
        "on-secondary-fixed-variant": "#545b6e",
        "background": "#f8f9fa",
        "primary-fixed-dim": "#3d81f0",
        "tertiary-fixed-dim": "#d6c0f0",
        "on-error": "#fff7f6",
        "on-primary-fixed": "#000000",
        "inverse-on-surface": "#9b9d9e",
        "error-container": "#fa746f",
        "primary": "#005bc2",
        "on-surface": "#2d3335",
        "on-secondary-container": "#4a5264",
        "inverse-surface": "#0c0f10",
        "primary-dim": "#0050ac",
        "tertiary-dim": "#5c4b74",
        "on-primary-fixed-variant": "#001a42",
        "on-tertiary-fixed": "#403057",
        "secondary-fixed-dim": "#cdd4ea",
        "surface-container-lowest": "#ffffff"
      },
      "borderRadius": {
        "DEFAULT": "0.25rem",
        "lg": "0.5rem",
        "xl": "0.75rem",
        "full": "9999px"
      },
      "fontFamily": {
        "headline": ["Plus Jakarta Sans"],
        "body": ["Inter"],
        "label": ["Inter"]
      }
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/container-queries')
  ],
}
