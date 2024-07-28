import { useAppDispatch, useAppSelector } from '../../../hooks'
import React, { memo, useCallback, useMemo, useState } from 'react'
import ConversationListItem from './components/ConversationListItem/ConversationListItem'
import ConversationEmptyState from './components/ConversationEmptyState/ConversationEmptyState'
import {
   getConversationFilteredList,
   getSearchText,
} from '../../../store/slices/searchSlice'
import {
   fetchConversations,
   getConversationsList,
   selectConversationLoading,
} from '../../../store/slices/conversationSlice'
import { ConversationListContainer, SearchEmptyState } from './styled'
import ChatsSkeleton from '../../Skeletons/ChatsSkeleton/ChatsSkeleton'
import { useTranslation } from 'react-i18next'
import { RefreshControl } from 'react-native'
import * as Haptics from 'expo-haptics'

const ConversationsList = memo(() => {
   const [refreshing, setRefreshing] = useState(false)
   const [openSwipeableId, setOpenSwipeableId] = useState(null)
   const filteredList = useAppSelector(getConversationFilteredList)
   const list = useAppSelector(getConversationsList)
   const loading = useAppSelector(selectConversationLoading)
   const searchText = useAppSelector(getSearchText)
   const { t } = useTranslation()
   const dispatch = useAppDispatch()

   const handleSwipeableOpen = useCallback(
      id => {
         if (openSwipeableId !== id) {
            setOpenSwipeableId(id)
         }
      },
      [openSwipeableId]
   )

   const listContent = useMemo(() => {
      if (loading && !filteredList.length) {
         return <ChatsSkeleton />
      }
      if (searchText && !filteredList.length && list.length) {
         return <SearchEmptyState>{t('search.empty')}</SearchEmptyState>
      }

      return filteredList.map(conversation => (
         <ConversationListItem
            key={conversation.id}
            conversation={conversation}
            onSwipeableOpen={() => handleSwipeableOpen(conversation.id)}
            isOpen={openSwipeableId === conversation.id}
         />
      ))
   }, [
      loading,
      filteredList,
      searchText,
      list.length,
      t,
      openSwipeableId,
      handleSwipeableOpen,
   ])

   const onRefresh = useCallback(() => {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success)
      setRefreshing(true)
      dispatch(fetchConversations()).finally(() => setRefreshing(false))
   }, [dispatch])

   if (!loading && !filteredList.length && !list.length) {
      return <ConversationEmptyState />
   }

   return (
      <ConversationListContainer
         refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
         }
      >
         {listContent}
      </ConversationListContainer>
   )
})

export default ConversationsList
