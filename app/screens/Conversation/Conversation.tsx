import React, { useEffect, useRef } from 'react'
import { Platform, ScrollView } from 'react-native'
import { fetchMessages, selectMessages } from '../../store/slices/messageSlice'
import { useAppDispatch, useAppSelector } from '../../hooks'
import { RouteProp, useRoute } from '@react-navigation/native'
import { RootStackParamList } from '../../models/navigation'
import Message from '../../components/Message/Message'
import { fetchLikedMessages } from '../../store/slices/likedSlice'
import { KeyboardAvoidingContainer, MessageScrollContainer } from './styled'
import { getIsSearch } from '../../store/slices/searchSlice'
import ConversationInput from '../../components/Conversation/ConversationInput/ConversationInput'
import { useScrollToRef } from '../../utils/hooks/useScrollToRef'
import SearchBar from '../../components/SearchBar/SearchBar'

type ConversationScreenRouteProp = RouteProp<RootStackParamList, 'CONVERSATION'>

const Conversation = () => {
   const {
      params: { conversationId },
   } = useRoute<ConversationScreenRouteProp>()
   const isSearch = useAppSelector(getIsSearch)
   const list = useAppSelector(selectMessages)
   const scrollViewRef = useRef<ScrollView>(null)
   const { createRef, scrollToRef } = useScrollToRef()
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
         <MessageScrollContainer ref={scrollViewRef}>
            {list.map(msg => (
               <Message
                  key={msg.id}
                  message={msg}
                  createScrollRef={createRef}
               />
            ))}
         </MessageScrollContainer>
         {isSearch ? (
            <SearchBar
               scrollViewRef={scrollViewRef}
               scrollToRef={scrollToRef}
               list={list}
            />
         ) : (
            <ConversationInput conversationId={conversationId} />
         )}
      </KeyboardAvoidingContainer>
   )
}

export default Conversation
