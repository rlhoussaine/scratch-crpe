/** Accès tolérant au localStorage (navigation privée, stockage bloqué…). */
const PREFIX = 'scratch-crpe:'

export const storage = {
  get(key, fallback) {
    try {
      const raw = window.localStorage.getItem(PREFIX + key)
      return raw === null ? fallback : JSON.parse(raw)
    } catch {
      return fallback
    }
  },
  set(key, value) {
    try {
      window.localStorage.setItem(PREFIX + key, JSON.stringify(value))
    } catch {
      /* stockage indisponible : on ignore */
    }
  },
  remove(key) {
    try {
      window.localStorage.removeItem(PREFIX + key)
    } catch {
      /* stockage indisponible : on ignore */
    }
  },
}
