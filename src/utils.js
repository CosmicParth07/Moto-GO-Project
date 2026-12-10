export function getStoredData(key, fallback) {
  try {
    const saved = localStorage.getItem(key)
    return saved ? JSON.parse(saved) : fallback
  } catch {
    return fallback
  }
}

export function saveData(key, value) {
  localStorage.setItem(key, JSON.stringify(value))
}

// A small Promise-based demo service to practise asynchronous data loading.
export function loadBikes(bikeList) {
  return new Promise((resolve) => {
    setTimeout(() => resolve(bikeList), 450)
  })
}
