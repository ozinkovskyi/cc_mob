import React from 'react'
import { TouchableWithoutFeedback } from 'react-native'
import {
   GradientBorder,
   GradientOverlay,
   LikedMessageContainer,
   LikedMessageNameText,
   LikedMessageText,
} from './styled'

const LikedMessageContent = ({
   onLongPress,
   elevated,
   text,
   messageRef,
   name,
}) => {
   return (
      <TouchableWithoutFeedback onLongPress={onLongPress}>
         <GradientBorder>
            <GradientOverlay
               colors={['#D7D3F9', '#8B91CD', '#818EC2', '#4C5578']}
               start={[0, 1]}
               end={[1, 0]}
            />
            <LikedMessageContainer
               shiftDate={true}
               elevated={elevated}
               ref={messageRef}
            >
               <LikedMessageText>"{text}"</LikedMessageText>
               <LikedMessageNameText>{name}</LikedMessageNameText>
            </LikedMessageContainer>
         </GradientBorder>
      </TouchableWithoutFeedback>
   )
}

export default LikedMessageContent
