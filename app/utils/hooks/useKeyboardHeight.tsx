import { useEffect, useState } from 'react'
import { Dimensions, Keyboard } from 'react-native'

const useKeyboardHeight = () => {
   const [keyboardHeight, setKeyboardHeight] = useState(0)
   const [screenHeight, setScreenHeight] = useState(
      Dimensions.get('window').height
   )
   const [usableHeight, setUsableHeight] = useState(screenHeight)

   useEffect(() => {
      const onKeyboardDidShow = event => {
         setKeyboardHeight(event.endCoordinates.height)
      }

      const onKeyboardDidHide = () => {
         setKeyboardHeight(0)
      }

      const keyboardDidShowListener = Keyboard.addListener(
         'keyboardDidShow',
         onKeyboardDidShow
      )
      const keyboardDidHideListener = Keyboard.addListener(
         'keyboardDidHide',
         onKeyboardDidHide
      )

      // Update usable height when keyboard height or screen height changes
      setUsableHeight(screenHeight - keyboardHeight)

      return () => {
         keyboardDidShowListener.remove()
         keyboardDidHideListener.remove()
      }
   }, [keyboardHeight, screenHeight])

   return usableHeight
}

export default useKeyboardHeight
