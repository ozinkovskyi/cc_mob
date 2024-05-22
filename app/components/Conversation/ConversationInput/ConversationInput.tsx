import React, { useState } from 'react'
import theme from '../../../../theme'
import { useAppDispatch } from '../../../hooks'
import {
   addMessage,
   getInterlocutorResponse,
} from '../../../store/slices/messageSlice'
import { fetchConversations } from '../../../store/slices/conversationSlice'
import SendButton from './components/SendButton/SendButton'
import {
   ConversationInputContainer,
   Input,
   Line,
   SendIconContainer,
} from './styled'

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
