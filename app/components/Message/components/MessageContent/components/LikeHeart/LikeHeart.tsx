import React, { useRef } from 'react'
import { Animated, Easing, TouchableWithoutFeedback, View } from 'react-native'
import * as Haptics from 'expo-haptics'
import { SvgXml } from 'react-native-svg'
import { likedIco } from '../../../../../Svg/SvgIcons'
import { AnimatedLikedIconWrapper } from './styled'

const LikeHeart = () => {
   const scaleValue = useRef(new Animated.Value(1)).current

   const handleIconPress = async () => {
      Animated.sequence([
         Animated.timing(scaleValue, {
            toValue: 1.3,
            duration: 100,
            easing: Easing.inOut(Easing.ease),
            useNativeDriver: true,
         }),
         Animated.timing(scaleValue, {
            toValue: 1,
            duration: 100,
            easing: Easing.inOut(Easing.ease),
            useNativeDriver: true,
         }),
         Animated.timing(scaleValue, {
            toValue: 1.3,
            duration: 100,
            easing: Easing.inOut(Easing.ease),
            useNativeDriver: true,
         }),
         Animated.timing(scaleValue, {
            toValue: 1,
            duration: 100,
            easing: Easing.inOut(Easing.ease),
            useNativeDriver: true,
         }),
      ]).start()

      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium)
      await new Promise(resolve => setTimeout(resolve, 100))
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium)
   }

   const animatedStyle = {
      transform: [{ scale: scaleValue }],
   }
   return (
      <AnimatedLikedIconWrapper style={animatedStyle}>
         <TouchableWithoutFeedback onPress={handleIconPress}>
            <View>
               <SvgXml xml={likedIco} />
            </View>
         </TouchableWithoutFeedback>
      </AnimatedLikedIconWrapper>
   )
}

export default LikeHeart