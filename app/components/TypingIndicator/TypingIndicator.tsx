import React, { useEffect, useRef } from 'react'
import { Animated, View } from 'react-native'

const Dot = ({ animation }) => {
   const translateY = animation.interpolate({
      inputRange: [0, 1],
      outputRange: [0, -5],
   })

   const opacity = animation.interpolate({
      inputRange: [0, 1],
      outputRange: [0, 1],
   })

   return (
      <Animated.View
         style={{
            width: 6,
            height: 6,
            borderRadius: 3,
            backgroundColor: 'white',
            marginHorizontal: 2,
            transform: [{ translateY }],
            opacity,
         }}
      />
   )
}

const TypingIndicator = () => {
   const dot1 = useRef(new Animated.Value(0)).current
   const dot2 = useRef(new Animated.Value(0)).current
   const dot3 = useRef(new Animated.Value(0)).current

   const startBouncing = (dot, delay) => {
      Animated.loop(
         Animated.sequence([
            Animated.timing(dot, {
               toValue: 1,
               duration: 300,
               useNativeDriver: true,
               delay: delay,
            }),
            Animated.timing(dot, {
               toValue: 0,
               duration: 300,
               useNativeDriver: true,
            }),
         ])
      ).start()
   }

   useEffect(() => {
      startBouncing(dot1, 0)
      startBouncing(dot2, 300)
      startBouncing(dot3, 600)
   }, [dot1, dot2, dot3])

   return (
      <View style={{ flexDirection: 'row' }}>
         <Dot animation={dot1} />
         <Dot animation={dot2} />
         <Dot animation={dot3} />
      </View>
   )
}

export default TypingIndicator
