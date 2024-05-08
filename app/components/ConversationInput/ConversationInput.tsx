import React, { useState } from 'react'
import { Animated, Dimensions, TextInput, View } from 'react-native'
import styled from 'styled-components/native'
import theme from '../../../theme'
import { useAppDispatch } from '../../hooks'
import {
   addMessage,
   getInterlocutorResponse,
} from '../../store/slices/messageSlice'
import { fetchConversations } from '../../store/slices/conversationSlice'
import SendButton from './components/SendButton/SendButton'

const screenWidth = Dimensions.get('window').width

const Line = styled(View)`
   position: absolute;
   top: 0;
   width: ${screenWidth}px;
   border-bottom-width: 1px;
   border-color: ${theme.colors.surface};
`

const Input = styled(Animated.createAnimatedComponent(TextInput))`
   flex: 1;
   min-height: 36px;
   max-height: 180px;
   border-radius: 18px;
   margin: ${({ isSend }) => (isSend ? '0' : '0 10px 0 0')};
   border: 1px solid ${theme.colors.surface};
   color: ${theme.colors.text};
   background: ${theme.colors.surface};
   padding: 4px 4px 4px 16px;
   ${theme.typography.body5};
   ${theme.fonts.regular};
`

const ConversationInputContainer = styled(Animated.View)`
   flex-direction: row;
   align-items: flex-end;
   justify-content: center;
   padding: 10px 0 40px 10px;
   min-height: 85px;
   position: relative;
`

const SendIconContainer = styled(Animated.View)`
   max-height: 36px;
   align-items: center;
   justify-content: center;
   display: ${({ isSend }) => (isSend ? 'flex' : 'none')};
`

const ConversationInput = ({ conversationId }) => {
   const [messageContent, setMessageContent] = useState<string>('')
   const dispatch = useAppDispatch()

   const handleMessageSubmit = async () => {
      if (messageContent.trim() && conversationId) {
         try {
            await dispatch(
               addMessage({ conversationId, text: messageContent.trim() })
            )
            setMessageContent('')
            await dispatch(
               getInterlocutorResponse({ conversationId, text: messageContent })
            )
            await dispatch(fetchConversations())
         } catch (error) {
            console.error('Error occurred:', error)
         }
      }
   }

   return (
      <ConversationInputContainer>
         <Line />
         <Input
            placeholder="Message"
            placeholderTextColor={theme.colors.textSecondary}
            value={messageContent}
            onChangeText={setMessageContent}
            multiline
            numberOfLines={1}
            scrollEnabled
            isSend={!!messageContent}
         />
         <SendIconContainer isSend={!!messageContent}>
            <SendButton onPress={handleMessageSubmit} />
         </SendIconContainer>
      </ConversationInputContainer>
   )
}

export default ConversationInput
