import { IConversation } from '../../models/storeModels/IConveration'
import { useAppSelector } from '../../hooks'
import React from 'react'
import styled from 'styled-components/native'
import { SafeAreaView, Text } from 'react-native'
import { getConversationsList } from '../../store/slices/conversationSlice'
import theme from '../../../theme'

export const ConversationListContainer = styled(SafeAreaView)``

const ConversationsListItem = styled(Text)`
   font-size: 20px;
   color: ${theme.colors.text};
   display: flex;
   flex-direction: column;
`
const ConversationsList = () => {
   const list = useAppSelector(getConversationsList)

console.log(list,'list<<<<')
   return (
      <ConversationListContainer>
         {list.map((conversation: IConversation) => (
            <ConversationsListItem>{conversation.interlocutor.name}</ConversationsListItem>
         ))}
      </ConversationListContainer>
   )
}

export default ConversationsList
