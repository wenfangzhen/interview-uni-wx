// Global type declarations for uni-app

declare global {
  const uni: any
  const wx: any
  const plus: any
  
  // Vue 3 global properties
  const ref: typeof import('../composables/vue').ref
  const reactive: typeof import('../composables/vue').reactive
  const computed: typeof import('../composables/vue').computed
  const watch: typeof import('../composables/vue').watch
  const onMounted: typeof import('../composables/vue').onMounted
  const onUnmounted: typeof import('../composables/vue').onUnmounted
  const nextTick: typeof import('../composables/vue').nextTick
}

export {}