import React from 'react'
import ConversationsList from '../../components/Conversation/ConversationList/ConversationList'
import { ChatsContainer } from './styled'
import SubscriptionIcon from '../../components/Subscription/SubscriptionIcon/SubscriptionIcon'

const Chats = () => {
   return (
      <ChatsContainer>
         <ConversationsList />
         <SubscriptionIcon />
      </ChatsContainer>
   )
}

export default Chats
