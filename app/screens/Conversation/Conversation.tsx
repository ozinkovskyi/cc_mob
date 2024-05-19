import React, { lazy, useEffect } from 'react'
import { KeyboardAvoidingView, Platform, ScrollView } from 'react-native'
import styled from 'styled-components/native'
import theme from '../../../theme'
import {
   fetchMessages,
   getSelectedMessageId,
   removeMessage,
   selectMessages,
} from '../../store/slices/messageSlice'
import { useAppDispatch, useAppSelector } from '../../hooks'
import { RouteProp, useRoute } from '@react-navigation/native'
import { RootStackParamList } from '../../models/navigation'
import Message from '../../components/Message/Message'
import ConversationInput from '../../components/ConversationInput/ConversationInput'
import {
   selectIsDeleteOpen,
   toggleMessageModal,
} from '../../store/slices/modalSlice.ts'
import { fetchLikedMessages } from '../../store/slices/likedSlice'

type ConversationScreenRouteProp = RouteProp<RootStackParamList, 'CONVERSATION'>

const KeyboardAvoidingContainer = styled(KeyboardAvoidingView)`
   flex: 1;
   background-color: ${theme.colors.background};
`
const LazyBaseDeleteModal = lazy(
   () => import('../../components/Modals/BaseDeleteModal/BaseDeleteModal')
)

export const MessageScrollContainer = styled(ScrollView)``

const Conversation = () => {
   const {
      params: { conversationId },
   } = useRoute<ConversationScreenRouteProp>()
   const list = useAppSelector(selectMessages)
   const isVisible = useAppSelector(selectIsDeleteOpen)
   const messageId = useAppSelector(getSelectedMessageId)
   const dispatch = useAppDispatch()

   useEffect(() => {
      dispatch(fetchMessages(conversationId))
   }, [dispatch, conversationId])

   useEffect(() => {
      dispatch(fetchLikedMessages())
   }, [dispatch])

   const handleDeleteMessage = async () => {
      try {
         await dispatch(removeMessage({ conversationId, messageId })).unwrap()
         dispatch(toggleMessageModal(false))
      } catch (error) {
         console.error('Error removing conversation:', error)
      }
   }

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
         <LazyBaseDeleteModal
            onClose={() => dispatch(toggleMessageModal(false))}
            onPress={handleDeleteMessage}
            isVisible={isVisible}
         />
      </KeyboardAvoidingContainer>
   )
}

export default Conversation
