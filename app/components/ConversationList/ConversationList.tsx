import { IConversation } from '../../models/storeModels/IConveration'
import { useAppSelector } from '../../hooks'
import React from 'react'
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
const ConversationsList = () => {
   const filteredList = useAppSelector(getConversationFilteredList)
   const loading = useAppSelector(selectConversationLoading)
   const searchText = useAppSelector(getConversationSearchText)

   if (searchText && !filteredList.length) {
      return <SearchEmptyState>No search results found</SearchEmptyState>
   }

   if (!loading && !filteredList.length) {
      return <ConversationEmptyState />
   }

   return (
      <ConversationListContainer>
         {filteredList.map((conversation: IConversation) => (
            <ConversationListItem key={conversation.id} {...conversation} />
         ))}
      </ConversationListContainer>
   )
}

export default ConversationsList
