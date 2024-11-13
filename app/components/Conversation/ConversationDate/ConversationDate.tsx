import React, { useEffect, useRef, useState } from 'react'
import {
   ConversationDateContainer,
   ConversationDateText,
   ConversationDateWrapper,
} from './styled'
import { Animated } from 'react-native'

const ConversationDate = ({ isVisible, date }) => {
   const [wrapperWidth, setWrapperWidth] = useState<number>(0)
   const fadeAnim = useRef(new Animated.Value(0)).current

   useEffect(() => {
      Animated.timing(fadeAnim, {
         toValue: isVisible ? 1 : 0,
         duration: 200,
         useNativeDriver: true,
      }).start()
   }, [fadeAnim, isVisible])

   return (
      <ConversationDateWrapper
         onLayout={event => {
            const { width } = event.nativeEvent.layout
            setWrapperWidth(width) // Dynamically calculate the component's width
         }}
         wrapperWidth={wrapperWidth}
         style={{
            opacity: fadeAnim, // Dynamic opacity still controlled via Animated.View
            transform: [
               {
                  scale: fadeAnim.interpolate({
                     inputRange: [0, 1],
                     outputRange: [0.9, 1], // Slight zoom effect during appearance
                  }),
               },
            ],
         }}
      >
         <ConversationDateContainer>
            <ConversationDateText>{date}</ConversationDateText>
         </ConversationDateContainer>
      </ConversationDateWrapper>
   )
}

export default ConversationDate
