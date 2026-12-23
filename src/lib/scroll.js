export function scrollToId(id) {
  if (id === 'home') window.scrollTo({ top: 0, behavior: 'smooth' })
  else document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export function scrollTopInstant() {
  window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
}

let webglOk
export function hasWebGL() {
  // cached: creating a context on every render exhausts the browser's WebGL context limit
  if (webglOk !== undefined) return webglOk
  try {
    const c = document.createElement('canvas')
    const gl = c.getContext('webgl2') || c.getContext('webgl')
    webglOk = !!gl
    gl?.getExtension('WEBGL_lose_context')?.loseContext()
  } catch {
    webglOk = false
  }
  return webglOk
}

let run3D
/**
 * The 3D badge is only for capable desktops. Phones, tablets, low-memory / low-core devices, data-saver mode
 * and reduced-motion visitors get the lightweight CSS badge, which also means they never download the 3D code.
 */
export function canRun3D() {
  if (run3D !== undefined) return run3D
  try {
    const m = (q) => window.matchMedia(q).matches
    const mem = navigator.deviceMemory
    const cores = navigator.hardwareConcurrency
    const saveData = navigator.connection && navigator.connection.saveData
    run3D =
      hasWebGL() &&
      m('(hover: hover) and (pointer: fine)') &&
      !m('(prefers-reduced-motion: reduce)') &&
      !saveData &&
      (mem === undefined || mem >= 4) &&
      (cores === undefined || cores >= 4)
  } catch {
    run3D = false
  }
  return run3D
}
