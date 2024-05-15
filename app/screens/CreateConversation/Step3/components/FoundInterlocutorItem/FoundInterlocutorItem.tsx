import React from 'react'
import styled from 'styled-components/native'
import { Text, TouchableRipple } from 'react-native-paper'
import { View } from 'react-native'
import theme from '../../../../../../theme'
import { useAppDispatch } from '../../../../../hooks'
import {
   addConversation,
   selectInterlocutor,
} from '../../../../../store/slices/conversationSlice'
import { NavigationProp, useNavigation } from '@react-navigation/native'
import { SCREENS_NAME } from '../../../../../../constants'
import { RootStackParamList } from '../../../../../models/navigation'
import InterlocutorAvatar from '../../../../../components/Avatar/Avatar'
import { stringAvatar } from '../../../../../utils'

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

const FoundInterlocutorItem = ({ id, name, description, img = '' }) => {
   const navigation = useNavigation<NavigationProp<RootStackParamList>>()
   const dispatch = useAppDispatch()
   const { label } = stringAvatar(name)

   const handlePress = async () => {
      try {
         const res = await dispatch(
            addConversation({ id, name, description })
         ).unwrap()
         dispatch(selectInterlocutor({ name, description, id }))
         navigation.goBack()
         navigation.goBack()
         navigation.goBack()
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
            <InterlocutorAvatar img={img} label={label} />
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
