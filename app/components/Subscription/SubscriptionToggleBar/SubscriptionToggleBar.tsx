import React, { useEffect, useRef } from 'react'
import { Animated, Dimensions } from 'react-native'
import {
   AnimatedIndicator,
   SubscriptionToggleBarContainer,
   ToggleButton,
   ToggleText,
} from './styled'
import {
   selectCurrentTab,
   setCurrentTab,
} from '../../../store/slices/subscriptionSlice'
import { useAppDispatch, useAppSelector } from '../../../hooks'

const screenWidth = Dimensions.get('window').width

const SubscriptionToggleBar = ({
   options = ['Unlimited Access', 'Buy Points'],
}) => {
   const selectedIndex = useAppSelector(selectCurrentTab)
   const dispatch = useAppDispatch()

   const animatedValue = useRef(new Animated.Value(0)).current
   const buttonWidth = screenWidth / options.length // Width of each button
   const indicatorWidth = buttonWidth // Slightly smaller than button width (90% of button width)

   useEffect(() => {
      Animated.timing(animatedValue, {
         toValue: selectedIndex,
         duration: 300,
         useNativeDriver: true,
      }).start()
      dispatch(setCurrentTab(selectedIndex))
   }, [animatedValue, dispatch, selectedIndex])

   return (
      <SubscriptionToggleBarContainer>
         <AnimatedIndicator
            style={{
               transform: [
                  {
                     translateX: animatedValue.interpolate({
                        inputRange: options.map((_, index) => index),
                        outputRange: options.map(
                           (_, index) => index * buttonWidth - 16
                        ),
                     }),
                  },
               ],
               width: indicatorWidth,
            }}
         />
         {options.map((option, index) => (
            <ToggleButton
               key={option}
               onPress={() => dispatch(setCurrentTab(1 - selectedIndex))}
            >
               <ToggleText isSelected={index === selectedIndex}>
                  {option}
               </ToggleText>
            </ToggleButton>
         ))}
      </SubscriptionToggleBarContainer>
   )
}

export default SubscriptionToggleBar
