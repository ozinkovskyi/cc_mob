import { Animated } from 'react-native'
import { useEffect, useRef, useState } from 'react'
import { HERO_LABELS } from '../../../../../constants'
import {
   AnimatedHomeBtnContainer,
   AnimatedHomeBtnText,
   GlowEffect,
} from './styled'

const AnimatedHomeBtn = () => {
   const [currIndex, setCurrIndex] = useState(0)
   const fadeAnim = useRef(new Animated.Value(0)).current // Opacity animation
   const scaleAnim = useRef(new Animated.Value(1)).current
   const widthAnim = useRef(new Animated.Value(0)).current
   const updateContainerWidth = () => {
      const estimatedWidth = HERO_LABELS[currIndex].length * 10 + 47.5
      Animated.timing(widthAnim, {
         toValue: estimatedWidth,
         duration: 300,
         useNativeDriver: false,
      }).start()
   }

   useEffect(() => {
      updateContainerWidth()
      // eslint-disable-next-line
   }, [])

   useEffect(() => {
      // Start the animation for the current index
      Animated.timing(fadeAnim, {
         toValue: 1,
         duration: 1700,
         useNativeDriver: true,
      }).start()

      const interval = setInterval(() => {
         // Animate the text opacity to 0 before updating the index
         Animated.timing(fadeAnim, {
            toValue: 0,
            duration: 100,
            useNativeDriver: true,
         }).start(() => {
            // Update the index to the next label and start the animation again
            setCurrIndex(prevIndex => (prevIndex + 1) % HERO_LABELS.length)
            fadeAnim.setValue(0) // Reset the opacity to 0
            Animated.timing(fadeAnim, {
               toValue: 1,
               duration: 100,
               useNativeDriver: true,
            }).start()
         })
      }, 2500) // Change the label every 5 seconds
      updateContainerWidth()
      return () => clearInterval(interval)
      // eslint-disable-next-line
   }, [currIndex, fadeAnim, scaleAnim])

   return (
      <AnimatedHomeBtnContainer>
         <GlowEffect style={{ width: widthAnim }}>
            <AnimatedHomeBtnText
               style={{
                  transform: [{ scale: scaleAnim }],
                  opacity: fadeAnim, // Bind the animated opacity to the text
                  // Additional styling for animation can be added here
               }}
            >
               {HERO_LABELS[currIndex]}
            </AnimatedHomeBtnText>
         </GlowEffect>
      </AnimatedHomeBtnContainer>
   )
}

export default AnimatedHomeBtn
