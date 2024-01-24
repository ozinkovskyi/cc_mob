import styled from 'styled-components/native'
import { Animated, Platform } from 'react-native'
import theme from '../../../../../theme'
import { useEffect, useRef, useState } from 'react'
import { HERO_LABELS } from '../../../../../constants'

const AnimatedHomeBtnContainer = styled(Animated.View)`
   height: 50px;
   position: relative;
   border: 1px solid #c5c0ef;
   border-radius: 24px;
   align-items: center;
   justify-content: center;
   overflow: hidden;
   background-color: transparent;
   ${Platform.select({
      ios: `
      shadow-color: #4C5678;
      shadow-offset: 2px 4px;
      shadow-opacity: 1;
      shadow-radius: 5px;
      background-color: transparent;
    `,
      android: `
      elevation: 10;
    `,
   })}
`

const GlowEffect = styled(Animated.View)`
   background-color: transparent;
   padding: 10px 8px;
   border-radius: 24px;
   border-color: rgba(76, 86, 120, 0.8);
   border-width: 1px;
   ${Platform.select({
      ios: `
      shadow-color: #4C5678;
      shadow-offset: 0px 0px;
      shadow-opacity: 0.8;
      shadow-radius: 10px;
      background-color: transparent;
    `,
   })}
`

const AnimatedHomeBtnText = styled(Animated.Text)`
   ${theme.typography.headline3};
   ${theme.fonts.semiBold};
   color: ${theme.colors.text};
   text-align: center;
`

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
