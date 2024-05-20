import React, { useEffect } from 'react'
import { Platform } from 'react-native'
import { fetchMessages, selectMessages } from '../../store/slices/messageSlice'
import { useAppDispatch, useAppSelector } from '../../hooks'
import { RouteProp, useRoute } from '@react-navigation/native'
import { RootStackParamList } from '../../models/navigation'
import Message from '../../components/Message/Message'
import ConversationInput from '../../components/ConversationInput/ConversationInput'
import { fetchLikedMessages } from '../../store/slices/likedSlice'
import { KeyboardAvoidingContainer, MessageScrollContainer } from './styled'

type ConversationScreenRouteProp = RouteProp<RootStackParamList, 'CONVERSATION'>

const Conversation = () => {
   const {
      params: { conversationId },
   } = useRoute<ConversationScreenRouteProp>()
   const list = useAppSelector(selectMessages)
   const dispatch = useAppDispatch()

   useEffect(() => {
      dispatch(fetchMessages(conversationId))
   }, [dispatch, conversationId])

   useEffect(() => {
      dispatch(fetchLikedMessages())
   }, [dispatch])

   return (
      <KeyboardAvoidingContainer
         behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
         keyboardVerticalOffset={Platform.OS === 'ios' ? 70 : 0}
      >
         <MessageScrollContainer>
            {list.map(msg => (
               <Message key={msg.id} {...msg} />
            ))}
         </MessageScrollContainer>
         <ConversationInput conversationId={conversationId} />
      </KeyboardAvoidingContainer>
   )
}

export default Conversation
