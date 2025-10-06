import { format, parseISO } from 'date-fns'
import { it } from 'date-fns/locale'

export const formatDate = (dateString, formatStr = 'dd MMMM yyyy') => {
  try {
    const date = typeof dateString === 'string' ? parseISO(dateString) : dateString
    return format(date, formatStr, { locale: it })
  } catch (error) {
    console.error('Error formatting date:', error)
    return dateString
  }
}

export const formatDateTime = (dateString) => {
  return formatDate(dateString, 'dd MMMM yyyy HH:mm')
}

export const formatShortDate = (dateString) => {
  return formatDate(dateString, 'dd/MM/yyyy')
}
