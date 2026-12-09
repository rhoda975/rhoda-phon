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
