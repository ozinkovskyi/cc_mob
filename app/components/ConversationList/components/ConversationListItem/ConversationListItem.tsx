import React from 'react'
import styled from 'styled-components/native'
import { Avatar, Text } from 'react-native-paper'
import theme from '../../../../../theme'
import { View } from 'react-native'
import { formattedDate } from '../../../../utils'

const ConversationListItemContainer = styled(View)`
   flex-direction: row;
   align-items: stretch;
   padding: 10px 10px 0 10px;
`

const AvatarContainer = styled(View)`
   padding: 6px 0 0 0;
   margin-right: 10px;
`

const ConversationListItemContent = styled(View)`
   flex: 1;
   border-bottom-width: 1px;
   border-color: ${theme.colors.surface};
   padding: 0 0 10px 0;
`

const LastMessageContainer = styled(View)`
   flex-direction: row;
   align-items: center;
   justify-content: space-between;
`

const MessageTitleText = styled(Text)`
   ${theme.typography.body5};
   ${theme.fonts.bold};
`

const LastMessageText = styled(Text)`
   color: ${theme.colors.textSecondary};
`

const DateText = styled(Text)`
   color: ${theme.colors.textSecondary};
   font-size: 12px;
`

const ConversationListItem = ({
   interlocutor: { name, img },
   latestMessage: { text: lastMsgText, createdAt: date },
}) => {
   return (
      <ConversationListItemContainer>
         <AvatarContainer>
            <Avatar.Image
               size={50}
               source={{
                  uri: img || 'https://via.placeholder.com/150',
               }}
            />
         </AvatarContainer>

         <ConversationListItemContent>
            <LastMessageContainer>
               <MessageTitleText>{name}</MessageTitleText>
               <DateText>{formattedDate(date)}</DateText>
            </LastMessageContainer>
            <LastMessageText numberOfLines={2}>{lastMsgText}</LastMessageText>
         </ConversationListItemContent>
      </ConversationListItemContainer>
   )
}

export default ConversationListItem
