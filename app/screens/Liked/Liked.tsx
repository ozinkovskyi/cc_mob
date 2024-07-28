import React, { useCallback, useEffect, useRef, useState } from 'react'
import LikedEmpty from '../../components/Liked/LikedEmpty/LikedEmpty'
import LikedMessage from '../../components/Liked/LikedMessage/LikedMessage'
import { useAppDispatch, useAppSelector } from '../../hooks'
import {
   fetchLikedMessages,
   getLikedMessages,
   getSelectedLikedLoading,
} from '../../store/slices/likedSlice'
import { KeyboardAvoidingContainer, LikedContainer } from './styled'
import { useScrollToRef } from '../../utils/hooks/useScrollToRef'
import SearchBar from '../../components/SearchBar/SearchBar'
import { getIsSearch } from '../../store/slices/searchSlice'
import { Platform, RefreshControl, ScrollView } from 'react-native'
import { getIsEdit } from '../../store/slices/conversationSlice'
import LikedSkeleton from '../../components/Skeletons/LikedSkeleton/LikedSkeleton'
import * as Haptics from 'expo-haptics'

const Liked = () => {
   const [refreshing, setRefreshing] = useState<boolean>(false)
   const isSearch = useAppSelector(getIsSearch)
   const likedList = useAppSelector(getLikedMessages)
   const loading = useAppSelector(getSelectedLikedLoading)
   const scrollViewRef = useRef<ScrollView>(null)
   const isEdit = useAppSelector(getIsEdit)
   const { createRef, scrollToRef } = useScrollToRef()
   const dispatch = useAppDispatch()

   useEffect(() => {
      dispatch(fetchLikedMessages())
   }, [dispatch])

   const handleContentSizeChange = useCallback(() => {
      if (scrollViewRef.current && likedList.length) {
         scrollViewRef.current.scrollToEnd({ animated: false })
      }
   }, [likedList])

   useEffect(() => {
      handleContentSizeChange()
   }, [handleContentSizeChange])

   const onRefresh = useCallback(() => {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success)
      setRefreshing(true)
      dispatch(fetchLikedMessages()).finally(() => setRefreshing(false))
   }, [dispatch])

   if (!likedList.length && loading)
      return (
         <KeyboardAvoidingContainer
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            keyboardVerticalOffset={Platform.OS === 'ios' ? 65 : 0}
         >
            <LikedContainer ref={scrollViewRef} isEdit={isEdit}>
               <LikedSkeleton />
            </LikedContainer>
         </KeyboardAvoidingContainer>
      )

   if (!likedList.length) return <LikedEmpty />

   return (
      <KeyboardAvoidingContainer
         behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
         keyboardVerticalOffset={Platform.OS === 'ios' ? 65 : 0}
      >
         <LikedContainer
            ref={scrollViewRef}
            isEdit={isEdit}
            onContentSizeChange={handleContentSizeChange}
            refreshControl={
               <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
            }
         >
            {likedList.map(msg => (
               <LikedMessage
                  key={msg.id}
                  message={msg}
                  createScrollRef={createRef}
               />
            ))}
         </LikedContainer>
         {isSearch ? (
            <SearchBar
               scrollViewRef={scrollViewRef}
               scrollToRef={scrollToRef}
               list={likedList}
            />
         ) : null}
      </KeyboardAvoidingContainer>
   )
}

export default Liked
