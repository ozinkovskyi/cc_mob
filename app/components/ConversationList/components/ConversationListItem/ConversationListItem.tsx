import React from 'react'
import styled from 'styled-components/native'
import { Text, TouchableRipple } from 'react-native-paper'
import theme from '../../../../../theme'
import { View } from 'react-native'
import { GestureHandlerRootView, Swipeable } from 'react-native-gesture-handler'
import { formattedDate, stringAvatar } from '../../../../utils'
import { NavigationProp, useNavigation } from '@react-navigation/native'
import { RootStackParamList } from '../../../../models/navigation'
import InterlocutorAvatar from '../../../Avatar/Avatar'
import RightActions from './RightActions/RightActions'

const ConversationListItemContainer = styled(View)`
   flex-direction: row;
   align-items: stretch;
   padding: 10px 10px 0 10px;
`

const ConversationListItemContent = styled(View)`
    flex: 1;
    border-bottom-width: 1px;
    min-height: 67px;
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

const ConversationListItemWrapper = styled(GestureHandlerRootView)`
flex: 1;
`

const ConversationListItem = ({
   id,
   interlocutor: { name, img },
   latestMessage: { text: lastMsgText, createdAt: date },
}) => {
   const navigation = useNavigation<NavigationProp<RootStackParamList>>()

   const handlePress = () => {
      // navigation.navigate(SCREENS_NAME.CONVERSATION, { conversationId: id })
   }

   const { label } = { ...stringAvatar(name) }

   const handleDelete = () => {
      console.log('Delete conversation')
   }
   const handlePin = () => {
      console.log('Pin conversation')
   }
   return (
      <ConversationListItemWrapper>
         <Swipeable
            renderRightActions={(progress, dragX) => (
               <RightActions
                  // @ts-ignore
                  progress={progress}
                  dragX={dragX}
                  onPressDelete={handleDelete}
                  onPressPin={handlePin}
               />
            )}
         >
            <TouchableRipple onPress={handlePress}>
               <ConversationListItemContainer>
                  <InterlocutorAvatar label={label} img={img} />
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
         </Swipeable>
      </ConversationListItemWrapper>
   )
}

export default ConversationListItem
