import React from 'react'
import { TouchableRipple } from 'react-native-paper'
import { useAppDispatch } from '../../../../../hooks'
import {
   addConversation,
   selectInterlocutor,
} from '../../../../../store/slices/conversationSlice'
import { NavigationProp, useNavigation } from '@react-navigation/native'
import { SCREENS_NAME } from '../../../../../../constants'
import { RootStackParamList } from '../../../../../models/navigation'
import InterlocutorAvatar from '../../../../../components/common/Avatar/Avatar'
import { stringAvatar } from '../../../../../utils'
import {
   DescriptionContainer,
   FoundInterlocutorContainer,
   FoundInterlocutorItemContent,
   LastMessageText,
   MessageTitleText,
} from './styled'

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
