// Vue 3 composables for uni-app compatibility
import { 
  ref as vueRef, 
  reactive as vueReactive, 
  computed as vueComputed, 
  watch as vueWatch, 
  watchEffect as vueWatchEffect,
  onMounted as vueOnMounted, 
  onUnmounted as vueOnUnmounted, 
  onBeforeMount as vueOnBeforeMount,
  onBeforeUnmount as vueOnBeforeUnmount,
  nextTick as vueNextTick,
  toRefs as vueToRefs,
  toRef as vueToRef,
  unref as vueUnref,
  isRef as vueIsRef,
  createSSRApp as vueCreateSSRApp
} from 'vue'

// Re-export with original names
export const ref = vueRef
export const reactive = vueReactive
export const computed = vueComputed
export const watch = vueWatch
export const watchEffect = vueWatchEffect
export const onMounted = vueOnMounted
export const onUnmounted = vueOnUnmounted
export const onBeforeMount = vueOnBeforeMount
export const onBeforeUnmount = vueOnBeforeUnmount
export const nextTick = vueNextTick
export const toRefs = vueToRefs
export const toRef = vueToRef
export const unref = vueUnref
export const isRef = vueIsRef

// For SSR compatibility
export const createSSRApp = vueCreateSSRApp