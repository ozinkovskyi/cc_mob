import React, { useState } from 'react'
import theme from '../../../theme'
import { IconButton, TextInput } from 'react-native-paper'
import styled from 'styled-components/native'
import { View } from 'react-native'
import {
   addMessage,
   getInterlocutorResponse,
} from '../../store/slices/messageSlice'
import { useAppDispatch } from '../../hooks'
import { fetchConversations } from '../../store/slices/conversationSlice'

const ConversationInputContainer = styled(View)`
   flex-direction: row;
   align-items: flex-end;
   background-color: ${theme.colors.surface};
   padding: 10px 0 20px 10px;
   min-height: 75px;
`

const Input = styled(TextInput)`
   flex: 1;
   min-height: 36px;
   max-height: 180px;
   border-radius: 18px;
`

const ConversationInput = ({ onSend, conversationId }) => {
   const [messageContent, setMessageContent] = useState('')
   const dispatch = useAppDispatch()
   const handleSend = () => {
      if (messageContent.trim()) {
         onSend(messageContent.trim())
         setMessageContent('')
      }
   }

   const handleMessageSubmit = () => {
      if (messageContent.trim() && conversationId) {
         dispatch(addMessage({ conversationId, text: messageContent.trim() }))
            .then(() => {
               setMessageContent('')
               return dispatch(
                  getInterlocutorResponse({
                     conversationId,
                     text: messageContent,
                  })
               )
            })

            .then(() => dispatch(fetchConversations()))
            .catch(error => {
               console.error('Error occurred:', error)
            })
      }
   }

   return (
      <ConversationInputContainer>
         <Input
            mode="outlined"
            placeholder="Message"
            value={messageContent}
            onChangeText={setMessageContent}
            multiline
            numberOfLines={1}
            outlineColor={'transparent'}
            activeOutlineColor={theme.colors.surfaceSecondary}
            scrollEnabled
            autoFocus
         />
         <IconButton
            icon="send"
            onPress={handleMessageSubmit}
            iconColor={theme.colors.text}
         />
      </ConversationInputContainer>
   )
}

export default ConversationInput
