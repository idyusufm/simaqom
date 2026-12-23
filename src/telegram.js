const PROXY_URL = 'https://script.google.com/macros/s/AKfycbwE9BDYMFruz01TdGuqFqCGrBbmGC1SSzKx9yvHRQOGAH7IFwJBDfK2oq8IwBtJN4M/exec'

export async function notifyTelegram(text, email) {
  try {
        await fetch(PROXY_URL, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'text/plain' },
      body: JSON.stringify({ text, email }),
    })
  } catch (e) {
    // Diamkan saja — notifikasi gagal tidak boleh menghentikan alur login.
  }
}
