export function readDemoMode(search: string): boolean {
  return new URLSearchParams(search).get('demo') === '1'
}
