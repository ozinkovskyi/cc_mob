import { useEffect } from 'react'
import { Keyboard } from 'react-native'

const useOutsideClick = () => {
   useEffect(() => {
      const dismissKeyboard = () => {
         Keyboard.dismiss()
      }

      return () => {
         // Clean up
      }
   }, [])

   return {
      dismissKeyboard: () => Keyboard.dismiss(),
   }
}

export default useOutsideClick
