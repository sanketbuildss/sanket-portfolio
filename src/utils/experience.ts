export function calculateExperience(startDate: string) {
  const [year, month] = startDate.split('-').map(Number)
  const now = new Date()

  const totalMonths = Math.max(
    0,
    (now.getFullYear() - year) * 12 +
    now.getMonth() - (month - 1)
  )

  const years = Math.floor(totalMonths / 12)
  const months = totalMonths % 12

  const parts: string[] = []

  if (years > 0) {
    parts.push(`${years} ${years === 1 ? 'Year' : 'Years'}`)
  }

  if (months > 0) {
    parts.push(`${months} ${months === 1 ? 'Month' : 'Months'}`)
  }

  return parts.length
    ? parts.join(' ')
    : 'Less than a month'
}
