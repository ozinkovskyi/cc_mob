import React from 'react'
import styled from 'styled-components/native'
import { Text, TouchableRipple } from 'react-native-paper'
import theme from '../../../../../theme'
import { View } from 'react-native'
import { formattedDate, stringAvatar } from '../../../../utils'
import { NavigationProp, useNavigation } from '@react-navigation/native'
import { SCREENS_NAME } from '../../../../../constants'
import { RootStackParamList } from '../../../../models/navigation'
import InterlocutorAvatar from '../../../Avatar/Avatar'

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
   id,
   interlocutor: { name, img },
   latestMessage: { text: lastMsgText, createdAt: date },
}) => {
   const navigation = useNavigation<NavigationProp<RootStackParamList>>()

   const handlePress = () => {
      navigation.navigate(SCREENS_NAME.CONVERSATION, { conversationId: id })
   }

   const { label } = { ...stringAvatar(name) }

   return (
      <TouchableRipple onPress={handlePress}>
         <ConversationListItemContainer>
          <InterlocutorAvatar label={label} img={img}/>
            <ConversationListItemContent>
               <LastMessageContainer>
                  <MessageTitleText>{name}</MessageTitleText>
                  <DateText>{date ? formattedDate(date) : ''}</DateText>
               </LastMessageContainer>
               <LastMessageText numberOfLines={2}>
                  {lastMsgText}
               </LastMessageText>
            </ConversationListItemContent>
         </ConversationListItemContainer>
      </TouchableRipple>
   )
}

export default ConversationListItem
