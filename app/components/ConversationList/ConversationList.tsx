import { IConversation } from '../../models/storeModels/IConveration'
import { useAppSelector } from '../../hooks'
import React from 'react'
import styled from 'styled-components/native'
import { Animated } from 'react-native'
import { getConversationsList } from '../../store/slices/conversationSlice'
import ConversationListItem from './components/ConversationListItem/ConversationListItem'
import ConversationEmptyState from './components/ConversationEmptyState/ConversationEmptyState'
import ScrollView = Animated.ScrollView

export const ConversationListContainer = styled(ScrollView)``

const ConversationsList = () => {
   const list = useAppSelector(getConversationsList)

   if (!list.length) {
      return <ConversationEmptyState />
   }

   return (
      <ConversationListContainer>
         {list.map((conversation: IConversation) => (
            <ConversationListItem key={conversation.id} {...conversation} />
         ))}
      </ConversationListContainer>
   )
}

export default ConversationsList
