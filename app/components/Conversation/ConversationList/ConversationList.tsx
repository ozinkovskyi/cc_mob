import { useAppSelector } from '../../../hooks'
import React, { memo, useCallback, useMemo, useState } from 'react'
import ConversationListItem from './components/ConversationListItem/ConversationListItem'
import ConversationEmptyState from './components/ConversationEmptyState/ConversationEmptyState'
import {
   getConversationFilteredList,
   getSearchText,
} from '../../../store/slices/searchSlice'
import { selectConversationLoading } from '../../../store/slices/conversationSlice'
import { ConversationListContainer, SearchEmptyState } from './styled'
import ChatsSkeleton from '../../Skeletons/ChatsSkeleton/ChatsSkeleton'

const ConversationsList = memo(() => {
   const [openSwipeableId, setOpenSwipeableId] = useState(null)
   const filteredList = useAppSelector(getConversationFilteredList)
   const loading = useAppSelector(selectConversationLoading)
   const searchText = useAppSelector(getSearchText)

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

      if (searchText && !filteredList.length) {
         return <SearchEmptyState>No search results found</SearchEmptyState>
      }

      if (!loading && !filteredList.length) {
         return <ConversationEmptyState />
      }

      return filteredList.map(conversation => (
         <ConversationListItem
            key={conversation.id}
            conversation={conversation}
            onSwipeableOpen={() => handleSwipeableOpen(conversation.id)}
            isOpen={openSwipeableId === conversation.id}
         />
      ))
   }, [filteredList, searchText, loading, handleSwipeableOpen, openSwipeableId])

   return <ConversationListContainer>{listContent}</ConversationListContainer>
})

export default ConversationsList
