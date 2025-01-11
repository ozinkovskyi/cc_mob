import React, { useCallback, useEffect, useRef, useState } from 'react'
import { Animated, Dimensions, PanResponder } from 'react-native'
import {
   GlowEffect,
   SubscriptionIconContainer,
   SubscriptionIconWrapper,
   SubscriptionLabelContainer,
   SubscriptionLabelText,
} from './styled'
import { SvgXml } from 'react-native-svg'
import { subscribeIco_1, subscribeIco_2 } from '../../Svg/SvgIcons'
import { useTranslation } from 'react-i18next'
import { SCREENS_NAME } from '../../../../constants'
import { NavigationProp, useNavigation } from '@react-navigation/native'
import { RootStackParamList } from '../../../models/navigation'

const SubscriptionIcon = () => {
   const [isDragging, setIsDragging] = useState<boolean>(false)
   const navigation = useNavigation<NavigationProp<RootStackParamList>>()
   const { t } = useTranslation()
   const screenWidth = Dimensions.get('window').width
   const screenHeight = Dimensions.get('window').height

   const horizontalPadding = 24 // Padding for the edges

   const [position, setPosition] = useState({
      x: horizontalPadding,
      y: screenHeight * 0.6,
   })

   const translateX = useRef(new Animated.Value(position.x)).current
   const translateY = useRef(new Animated.Value(position.y)).current

   const offset = useRef({ x: 0, y: 0 }).current

   const [isUnlimited, setIsUnlimited] = useState(true) // Boolean to toggle between texts
   const labelScale = useRef(new Animated.Value(0)).current

   // Pulse animation for SvgXml
   const pulseTranslateX = useRef(new Animated.Value(0)).current

   // Reference to manage timers
   const timerRef = useRef(null)

   // Pulse animation logic
   const startPulseAnimation = useCallback(() => {
      return Animated.loop(
         Animated.sequence([
            Animated.timing(pulseTranslateX, {
               toValue: 4, // Move forward by 4 units
               duration: 150,
               useNativeDriver: true,
            }),
            Animated.timing(pulseTranslateX, {
               toValue: 0, // Return to original position
               duration: 150,
               useNativeDriver: true,
            }),
         ]),
         { iterations: 3 } // Pulse three times
      )
   }, [pulseTranslateX])

   // Animation logic for the label
   const showLabel = useCallback(() => {
      Animated.sequence([
         startPulseAnimation(), // Pulse before appearance
         Animated.timing(labelScale, {
            toValue: 1,
            duration: 300,
            useNativeDriver: true,
         }),
         Animated.delay(15000),
         startPulseAnimation(), // Pulse before disappearance
         Animated.timing(labelScale, {
            toValue: 0,
            duration: 300,
            useNativeDriver: true,
         }),
      ]).start(() => {
         setIsUnlimited(prevState => !prevState) // Toggle the boolean value
         timerRef.current = setTimeout(showLabel, 30000) // Restart the animation cycle
      })
   }, [labelScale, startPulseAnimation])

   useEffect(() => {
      // Start the pulse animation and label cycle when the component mounts
      showLabel()

      return () => {
         // Clear timer on unmount
         if (timerRef.current) {
            clearTimeout(timerRef.current)
         }
      }
   }, [showLabel])

   const panResponder = useRef(
      PanResponder.create({
         onStartShouldSetPanResponder: () => true,
         onPanResponderGrant: (_, gesture) => {
            setIsDragging(false)
            // Calculate offset based on the current translation values
            translateX.stopAnimation(currentX => {
               translateY.stopAnimation(currentY => {
                  offset.x = gesture.x0 - currentX
                  offset.y = gesture.y0 - currentY
               })
            })
         },
         onPanResponderMove: (_, gesture) => {
            const newX = Math.max(
               horizontalPadding,
               Math.min(
                  gesture.moveX - offset.x,
                  screenWidth - 58 - horizontalPadding
               )
            )

            // Allow vertical drag with 200px margins
            const newY = Math.max(
               0, // Minimum Y position ( margin from the top)
               Math.min(gesture.moveY - offset.y, screenHeight - 58) // Maximum Y position (200px margin from the bottom)
            )

            if (
               !isDragging &&
               (Math.abs(gesture.dx) > 10 || Math.abs(gesture.dy) > 10)
            ) {
               setIsDragging(true) // Mark as dragging if movement exceeds 10 pixels
            }

            translateX.setValue(newX)
            translateY.setValue(newY)
         },
         onPanResponderRelease: (_, gesture) => {
            if (!isDragging) {
               // Handle click if no dragging occurred
               navigation.navigate(SCREENS_NAME.SUBSCRIPTION)
               return
            }
            const finalX =
               gesture.moveX > screenWidth / 2
                  ? screenWidth - 58 - horizontalPadding
                  : horizontalPadding

            const finalY = Math.max(
               24, // Minimum Y position
               Math.min(gesture.moveY - offset.y, screenHeight - 58 - 280) // Maximum Y position
            )

            Animated.spring(translateX, {
               toValue: finalX,
               useNativeDriver: true,
            }).start()

            Animated.spring(translateY, {
               toValue: finalY,
               useNativeDriver: true,
            }).start()

            setPosition({ x: finalX, y: finalY })
         },
      })
   ).current

   return (
      <SubscriptionIconWrapper
         style={{
            transform: [{ translateX }, { translateY }],
         }}
         {...panResponder.panHandlers}
      >
         <SubscriptionIconContainer>
            <GlowEffect>
               <SvgXml xml={subscribeIco_1} />
               <Animated.View
                  style={{
                     transform: [{ translateX: pulseTranslateX }], // Add pulse animation
                  }}
               >
                  <SvgXml xml={subscribeIco_2} />
               </Animated.View>
            </GlowEffect>
         </SubscriptionIconContainer>
         <SubscriptionLabelContainer
            style={{
               transform: [{ scale: labelScale }],
               opacity: labelScale,
            }}
         >
            <SubscriptionLabelText>
               {isUnlimited ? 'Unlimited' : 'Unblock'}
               {/*// ? t('subscription.unlimited')*/}
               {/*// : t('subscription.unblock')}*/}
            </SubscriptionLabelText>
         </SubscriptionLabelContainer>
      </SubscriptionIconWrapper>
   )
}

export default SubscriptionIcon
