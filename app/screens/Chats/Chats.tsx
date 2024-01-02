import React from 'react'
import { View } from 'react-native'
import ConversationsList from '../../components/ConversationList/ConversationList'
import styled from 'styled-components/native'
import theme from '../../../theme'

const ChatsContainer = styled(View)`
   flex: 1;
   background-color: ${theme.colors.background};
`
const Chats = () => {
   return (
      <ChatsContainer>
         <ConversationsList />
      </ChatsContainer>
   )
}

export default Chats
