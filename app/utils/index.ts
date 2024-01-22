export const formattedDate = (date: string) =>
   new Date(date).toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
   })
