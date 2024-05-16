import React from 'react'
import { Text, TouchableWithoutFeedback, View } from 'react-native'
import theme from '../../../../../theme'
import styled from 'styled-components/native'
import { LinearGradient } from 'expo-linear-gradient'

const GradientBorder = styled(View)`
   position: relative;
   padding: 1px;
   border-radius: 20px;
   margin: 0 0 16px 0;
`

const LikedMessageContainer = styled(View)`
   background-color: ${theme.colors.background};
   padding: 8px 16px;
   justify-content: center;
   border-radius: 18px;
   background: ${theme.colors.surface};
`

const LikedMessageText = styled(Text)`
   ${theme.typography.body5};
   color: ${theme.colors.text};
`
const LikedMessageNameText = styled(Text)`
   ${theme.typography.body6};
   color: ${theme.colors.textSecondary};
   text-align: right;
`

const GradientOverlay = styled(LinearGradient)`
   position: absolute;
   top: 0;
   left: 0;
   right: 0;
   bottom: 0;
   border-radius: 20px; /* Match border radius of GradientBorder */
`

const LikedMessageContent = ({ onLongPress, elevated, text, messageRef }) => {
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
               <LikedMessageNameText>Aristotle</LikedMessageNameText>
            </LikedMessageContainer>
         </GradientBorder>
      </TouchableWithoutFeedback>
   )
}

export default LikedMessageContent
