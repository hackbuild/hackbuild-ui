import { ref, watchEffect } from 'vue'

// The docs site shows every part in both looks. The choice is a class on the
// body, as a consumer would set it, and it is kept for the next visit.
export type Look = 'tool' | 'shop'

const KEY = 'hb.site.look'

function read(): Look {
  const asked = new URLSearchParams(location.search).get('look')
  if (asked === 'shop' || asked === 'tool') return asked
  try { return localStorage.getItem(KEY) === 'tool' ? 'tool' : 'shop' } catch { return 'shop' }
}

export const look = ref<Look>(read())

export function followLook() {
  watchEffect(() => {
    document.body.classList.toggle('hb-shop', look.value === 'shop')
    try { localStorage.setItem(KEY, look.value) } catch { /* private window: the choice lasts this visit */ }
  })
}
