import styled from 'styled-components/native'
import { Animated, Platform } from 'react-native'
import theme from '../../../../../theme'
import { useEffect, useRef, useState } from 'react'
import { HERO_LABELS } from '../../../../../constants'

const AnimatedHomeBtnContainer = styled(Animated.View)`
   position: relative;
   border: 1px solid #c5c0ef;
   border-radius: 24px;
   align-items: center;
   justify-content: center;
   overflow: hidden;
   ${Platform.select({
      ios: `
      shadow-color: #4C5678;
      shadow-offset: 2px 4px;
      shadow-opacity: 1;
      shadow-radius: 5px;
    `,
      android: `
      elevation: 10;
    `,
   })}
`

const GlowEffect = styled(Animated.View)`
   padding: 10px 18px;
   border-radius: 24px;
   border-color: rgba(76, 86, 120, 0.8);
   border-width: 1px;
   ${Platform.select({
      ios: `
      shadow-color: #4C5678;
      shadow-offset: 0px 0px;
      shadow-opacity: 0.8;
      shadow-radius: 10px;
    `,
   })}
`

const AnimatedHomeBtnText = styled(Animated.Text)`
   ${theme.typography.headline3};
   ${theme.fonts.semiBold};
   color: ${theme.colors.text};
`

const AnimatedHomeBtn = () => {
   const [currIndex, setCurrIndex] = useState(0)
   const fadeAnim = useRef(new Animated.Value(0)).current // Opacity animation
   const scaleAnim = useRef(new Animated.Value(1)).current;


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

      return () => clearInterval(interval)
   }, [currIndex, fadeAnim, scaleAnim])

   return (
      <AnimatedHomeBtnContainer>
         <GlowEffect>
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
