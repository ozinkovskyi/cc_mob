import React, { useCallback, useEffect, useRef, useState } from 'react'
import { Platform, RefreshControl, ScrollView } from 'react-native'
import {
   fetchMessages,
   selectInterlocutorLoading,
   selectMessageLoading,
   selectMessages,
} from '../../store/slices/messageSlice'
import { useAppDispatch, useAppSelector } from '../../hooks'
import { RouteProp, useFocusEffect, useRoute } from '@react-navigation/native'
import { RootStackParamList } from '../../models/navigation'
import { fetchLikedMessages } from '../../store/slices/likedSlice'
import {
   ImageContainer,
   KeyboardAvoidingContainer,
   MessageScrollContainer,
   TypingIndicatorContainer,
} from './styled'
import { getIsSearch } from '../../store/slices/searchSlice'
import ConversationInput from '../../components/Conversation/ConversationInput/ConversationInput'
import { useScrollToRef } from '../../utils/hooks/useScrollToRef'
import SearchBar from '../../components/SearchBar/SearchBar'
import TypingIndicator from '../../components/TypingIndicator/TypingIndicator'
import bgImg from '../../assets/img/bg_dialogs.png'
import * as Haptics from 'expo-haptics'
import MessagesSkeleton from '../../components/Skeletons/MessagesSkeleton/MessagesSkeleton'
import Message from '../../components/Message/Message'
import NetInfo from '@react-native-community/netinfo'

type ConversationScreenRouteProp = RouteProp<RootStackParamList, 'CONVERSATION'>

const Conversation = () => {
   const [isConnected, setIsConnected] = useState<boolean>(true)
   const {
      params: { conversationId },
   } = useRoute<ConversationScreenRouteProp>()
   const [refreshing, setRefreshing] = useState<boolean>(false)
   const [hasScrolledInitially, setHasScrolledInitially] =
      useState<boolean>(false)
   const isSearch = useAppSelector(getIsSearch)
   const loading = useAppSelector(selectMessageLoading)
   const interlocutorLoading = useAppSelector(selectInterlocutorLoading)
   const list = useAppSelector(selectMessages)
   const scrollViewRef = useRef<ScrollView>(null)
   const { createRef, scrollToRef } = useScrollToRef()
   const dispatch = useAppDispatch()

   useFocusEffect(
      useCallback(() => {
         dispatch(fetchMessages(conversationId))
      }, [dispatch, conversationId])
   )

   useEffect(() => {
      const unsubscribe = NetInfo.addEventListener(state => {
         setIsConnected(state.isConnected)
      })

      return () => {
         unsubscribe()
      }
   }, [])

   useEffect(() => {
      dispatch(fetchMessages(conversationId))
   }, [dispatch, conversationId])

   useEffect(() => {
      dispatch(fetchLikedMessages())
   }, [dispatch])

   const handleContentSizeChange = () => {
      if (scrollViewRef.current && list.length) {
         scrollViewRef.current.scrollToEnd({ animated: hasScrolledInitially })
         if (!hasScrolledInitially) {
            setHasScrolledInitially(true)
         }
      }
   }

   const onRefresh = useCallback(() => {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success)
      setRefreshing(true)
      dispatch(fetchMessages(conversationId)).finally(() =>
         setRefreshing(false)
      )
   }, [conversationId, dispatch])

   return (
      <KeyboardAvoidingContainer
         behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
         keyboardVerticalOffset={Platform.OS === 'ios' ? 70 : 0}
      >
         <ImageContainer source={bgImg}>
            <MessageScrollContainer
               ref={scrollViewRef}
               onContentSizeChange={handleContentSizeChange}
               refreshControl={
                  <RefreshControl
                     refreshing={refreshing}
                     onRefresh={onRefresh}
                  />
               }
            >
               {isConnected || list.length ? (
                  list.map(msg => (
                     <Message
                        key={msg.id}
                        message={msg}
                        createScrollRef={createRef}
                     />
                  ))
               ) : (
                  <MessagesSkeleton />
               )}

               {interlocutorLoading ? (
                  <TypingIndicatorContainer>
                     <TypingIndicator />
                  </TypingIndicatorContainer>
               ) : null}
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
         </ImageContainer>
      </KeyboardAvoidingContainer>
   )
}

export default React.memo(Conversation)
