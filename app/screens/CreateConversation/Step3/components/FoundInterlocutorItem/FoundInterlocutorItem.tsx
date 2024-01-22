import React from 'react'
import styled from 'styled-components/native'
import { Avatar, Text, TouchableRipple } from 'react-native-paper'
import { View } from 'react-native'
import theme from '../../../../../../theme'
import { useAppDispatch } from '../../../../../hooks'
import { addConversation } from '../../../../../store/slices/conversationSlice'
import { useNavigation } from '@react-navigation/native'
import { SCREENS_NAME } from '../../../../../../constants'

const FoundInterlocutorContainer = styled(View)`
   flex-direction: row;
   align-items: stretch;
   padding: 10px 10px 0 10px;
`

const AvatarContainer = styled(View)`
   padding: 6px 0 0 0;
   margin-right: 10px;
`

const FoundInterlocutorItemContent = styled(View)`
   flex: 1;
   border-bottom-width: 1px;
   border-color: ${theme.colors.surface};
   padding: 0 0 10px 0;
`

const DescriptionContainer = styled(View)`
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

const FoundInterlocutorItem = ({ id, name, description }) => {
   const navigation = useNavigation()
   const dispatch = useAppDispatch()
   const handlePress = async () => {
      try {
         const res = await dispatch(
            addConversation({ id, name, description })
         ).unwrap()
         navigation.goBack()
         navigation.goBack()
         navigation.goBack()
         // eslint-disable-next-line @typescript-eslint/ban-ts-comment
         // @ts-expect-error
         navigation.navigate(SCREENS_NAME.CONVERSATION, {
            conversationId: res.id,
         })
      } catch (error) {
         console.error('Error adding conversation:', error)
      }
   }

   return (
      <TouchableRipple onPress={handlePress}>
         <FoundInterlocutorContainer>
            <AvatarContainer>
               <Avatar.Image
                  size={50}
                  source={{
                     uri: 'https://via.placeholder.com/150',
                  }}
               />
            </AvatarContainer>

            <FoundInterlocutorItemContent>
               <DescriptionContainer>
                  <MessageTitleText>{name}</MessageTitleText>
               </DescriptionContainer>
               <LastMessageText numberOfLines={2}>
                  {description}
               </LastMessageText>
            </FoundInterlocutorItemContent>
         </FoundInterlocutorContainer>
      </TouchableRipple>
   )
}

export default FoundInterlocutorItem
