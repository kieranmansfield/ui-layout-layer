export default defineAppConfig({
  layoutLayer: {
    ui: {
      // Swiss Grid System Configuration
      grid: {
        // Core settings
        columns: { default: 6, md: 12, lg: 18 },
        rowsPerSection: 12,
        rhythm: '0.25rem',

        // Z-index layers
        layers: {
          back: 0,
          mid: 10,
          front: 20,
          top: 30,
        },

        // Preset layouts for common patterns
        presets: {
          hero: {
            colStart: { default: 1, md: 2, lg: 4 },
            colSpan: { default: 6, md: 10, lg: 12 },
            rowSpan: 12,
          },
          centered: {
            colStart: { default: 1, md: 2, lg: 5 },
            colSpan: { default: 6, md: 10, lg: 10 },
            rowSpan: 12,
          },
          fullWidth: {
            colStart: 1,
            colSpan: { default: 6, md: 12, lg: 18 },
          },
          sidebar: {
            colStart: { default: 1, md: 1, lg: 1 },
            colSpan: { default: 6, md: 4, lg: 4 },
          },
          content: {
            colStart: { default: 1, md: 5, lg: 5 },
            colSpan: { default: 6, md: 8, lg: 14 },
          },
        },
      },
    },
  },
})

declare module '@nuxt/schema' {
  interface AppConfigInput {
    layoutLayer?: {
      /** Project name */
      name?: string
      ui?: {
        grid?: import('./app/types/layouts').GridConfig
      }
    }
  }
}
