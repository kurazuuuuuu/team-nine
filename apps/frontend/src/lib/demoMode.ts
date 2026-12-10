const demoParam = 'demo'
const sessionKey = 'campus-lost-items-demo'

export function readDemoMode(search: string): boolean {
  const requested = new URLSearchParams(search).get(demoParam)
  if (requested === '1') window.sessionStorage.setItem(sessionKey, '1')
  if (requested === '0') window.sessionStorage.removeItem(sessionKey)
  return window.sessionStorage.getItem(sessionKey) === '1'
}
