export function useNotifications() {
  const requestPermission = async () => {
    if (!('Notification' in window)) return false
    const permission = await Notification.requestPermission()
    return permission === 'granted'
  }

  const notify = (title, body, icon = '/favicon.ico') => {
    if (Notification.permission !== 'granted') return
    new Notification(title, { body, icon })
  }

  const checkAndNotify = (farms, forecastsMap) => {
    if (Notification.permission !== 'granted') return
    farms.forEach(farm => {
      const daily = forecastsMap[farm.id]
      if (!daily) return
      daily.time?.forEach((dateStr, i) => {
        const rainMm = daily.precipitation_sum?.[i] || 0
        if (rainMm >= farm.threshold) {
          const date = new Date(dateStr)
          const dayName = i === 0 ? 'Today' : date.toLocaleDateString('en-KE', { weekday:'long' })
          notify(
            `⚠️ Rain Alert — ${farm.name}`,
            `${dayName}: ${rainMm.toFixed(1)}mm expected. Your threshold is ${farm.threshold}mm.`
          )
        }
      })
    })
  }

  return { requestPermission, notify, checkAndNotify }
}