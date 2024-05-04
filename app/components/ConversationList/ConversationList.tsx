import { useAppSelector } from '../../hooks'
import React, { memo, useCallback, useMemo, useState } from 'react'
import styled from 'styled-components/native'
import { Animated, Text } from 'react-native'
import ConversationListItem from './components/ConversationListItem/ConversationListItem'
import ConversationEmptyState from './components/ConversationEmptyState/ConversationEmptyState'
import {
   getConversationFilteredList,
   getConversationSearchText,
} from '../../store/slices/searchSlice'
import { selectConversationLoading } from '../../store/slices/conversationSlice'
import theme from '../../../theme'
import ScrollView = Animated.ScrollView

export const ConversationListContainer = styled(ScrollView)``

export const SearchEmptyState = styled(Text)`
   padding: 8px 16px;
   ${theme.typography.body2};
`

const ConversationsList = memo(() => {
   const [openSwipeableId, setOpenSwipeableId] = useState(null)
   const filteredList = useAppSelector(getConversationFilteredList)
   const loading = useAppSelector(selectConversationLoading)
   const searchText = useAppSelector(getConversationSearchText)

   const handleSwipeableOpen = useCallback(
      id => {
         if (openSwipeableId !== id) {
            setOpenSwipeableId(id)
         }
      },
      [openSwipeableId]
   )

   const listContent = useMemo(() => {
      if (searchText && !filteredList.length) {
         return <SearchEmptyState>No search resuts found</SearchEmptyState>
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
