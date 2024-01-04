import React, { useEffect } from 'react'
import { KeyboardAvoidingView, Platform, ScrollView } from 'react-native'
import styled from 'styled-components/native'
import theme from '../../../theme'
import { fetchMessages, selectMessages } from '../../store/slices/messageSlice'
import { useAppDispatch, useAppSelector } from '../../hooks'
import { RouteProp, useRoute } from '@react-navigation/native'
import { RootStackParamList } from '../../models/navigation'
import Message from '../../components/Message/Message'
import ConversationInput from '../../components/ConversationInput/ConversationInput'

type ConversationScreenRouteProp = RouteProp<RootStackParamList, 'Conversation'>

const KeyboardAvoidingContainer = styled(KeyboardAvoidingView)`
   flex: 1;
   background-color: ${theme.colors.background};
`

export const MessageScrollContainer = styled(ScrollView)`
   flex: 1;
`

const Conversation = () => {
   const {
      params: { conversationId },
   } = useRoute<ConversationScreenRouteProp>()
   const list = useAppSelector(selectMessages)
   const dispatch = useAppDispatch()
   const handleSendMessage = message => {
      console.log('Sending message:', message)
   }

   useEffect(() => {
      dispatch(fetchMessages(conversationId))
   }, [dispatch, conversationId])

   return (
      <KeyboardAvoidingContainer
         behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
         keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
      >
         <MessageScrollContainer>
            {list.map(msg => (
               <Message key={msg.id} {...msg} />
            ))}
         </MessageScrollContainer>
         <ConversationInput
            onSend={handleSendMessage}
            conversationId={conversationId}
         />
      </KeyboardAvoidingContainer>
   )
}

export default Conversation
