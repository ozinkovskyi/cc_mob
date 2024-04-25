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