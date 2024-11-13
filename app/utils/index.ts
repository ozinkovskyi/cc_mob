import { format, isToday } from 'date-fns'
import { enUS } from 'date-fns/locale'
import { locales } from '../../constants'
import i18n from 'i18next'

export const getFormattedDate = date => {
   const messageDate = new Date(date)

   if (isToday(messageDate)) {
      return i18n.t('conversation.date.today')
   }

   const currentLocale = locales[i18n.language] || enUS
   return format(new Date(date), 'MMM d', { locale: currentLocale })
}

export const formattedDate = (date: string) =>
   new Date(date).toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
   })

export const stringAvatar = (name: string): { label: string } => {
   if (!name) {
      return {
         label: '',
      }
   }

   const nameParts = name.split(' ')
   const firstInitial = nameParts[0] ? nameParts[0][0] : ''
   const secondInitial = nameParts[1] ? nameParts[1][0] : ''

   return {
      label: `${firstInitial}${secondInitial}`,
   }
}

export const truncateStr = (str: string, limit: number): string =>
   str.length <= limit
      ? str
      : `${str.substring(0, limit).replace(/\s\w*$/, '')}…`
