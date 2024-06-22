import { useAppSelector } from '../../../hooks'
import React, { memo, useCallback, useMemo, useState } from 'react'
import ConversationListItem from './components/ConversationListItem/ConversationListItem'
import ConversationEmptyState from './components/ConversationEmptyState/ConversationEmptyState'
import {
   getConversationFilteredList,
   getSearchText,
} from '../../../store/slices/searchSlice'
import {
   getConversationsList,
   selectConversationLoading,
} from '../../../store/slices/conversationSlice'
import { ConversationListContainer, SearchEmptyState } from './styled'
import ChatsSkeleton from '../../Skeletons/ChatsSkeleton/ChatsSkeleton'
import { useTranslation } from 'react-i18next'

const ConversationsList = memo(() => {
   const [openSwipeableId, setOpenSwipeableId] = useState(null)
   const filteredList = useAppSelector(getConversationFilteredList)
   const list = useAppSelector(getConversationsList)
   const loading = useAppSelector(selectConversationLoading)
   const searchText = useAppSelector(getSearchText)
   const { t } = useTranslation()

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

   if (!loading && !filteredList.length && !list.length) {
      return <ConversationEmptyState />
   }

   return <ConversationListContainer>{listContent}</ConversationListContainer>
})

export default ConversationsList
