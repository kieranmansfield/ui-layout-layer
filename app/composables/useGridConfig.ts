/**
 * useGridConfig - Access Swiss Grid System configuration
 *
 * Provides access to grid presets and configuration from app.config.ts
 *
 * @returns {Object} Grid configuration and utilities
 * @returns {ComputedRef} config - Full grid configuration
 * @returns {Function} getPreset - Get preset by name
 * @returns {ComputedRef} layers - Z-index layer definitions
 *
 * @example
 * const { getPreset, layers } = useGridConfig()
 * const heroPreset = getPreset('hero')
 * const frontLayerZ = layers.value.front
 */
export function useGridConfig() {
  const appConfig = useAppConfig()
  const gridConfig = computed(() => appConfig.ui.grid)

  const getPreset = (name: string) => {
    return gridConfig.value.presets?.[name] || {}
  }

  return {
    config: gridConfig,
    getPreset,
    layers: computed(() => gridConfig.value.layers),
  }
}
