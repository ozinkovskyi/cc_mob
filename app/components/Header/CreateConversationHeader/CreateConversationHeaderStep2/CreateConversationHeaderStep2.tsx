import React, { memo, useEffect } from 'react'
import {
   AnimatedText,
   CreateConversationHeaderContainer,
   CreateConversationHeaderLine,
   CreateConversationHeaderTitle,
} from './styled'
import BackButton from '../../BackButton/BackButton'
import {
   selectConversationCallback,
   selectConversationError,
   selectCreateConversationIsDisabled,
} from '../../../../store/slices/conversationSlice'
import { useAppDispatch, useAppSelector } from '../../../../hooks'
import { SCREENS_NAME } from '../../../../../constants'
import { NavigationProp, useNavigation } from '@react-navigation/native'
import { RootStackParamList } from '../../../../models/navigation'
import { clearError } from '../../../../store/slices/userSlice'

const CreateConversationHeaderStep2 = memo(() => {
   const navigation = useNavigation<NavigationProp<RootStackParamList>>()
   const isDisabled = useAppSelector(selectCreateConversationIsDisabled)
   const callback = useAppSelector(selectConversationCallback)
   const err = useAppSelector(selectConversationError)

   const dispatch = useAppDispatch()
   const handlePress = async () => {
      try {
         if (!isDisabled && callback && !err) {
            const test = await callback()
            console.log(test, '<<<<<<TEST')
            await navigation.navigate(SCREENS_NAME.CREATE_CONVERSATION_STEP_3)
         }
      } catch (error) {
         console.error('Error search name:', error)
      }
   }

   useEffect(() => {
      dispatch(clearError())
   }, [dispatch])

   console.log(err, '<<<<<ERROR')
   return (
      <>
         <CreateConversationHeaderContainer>
            <BackButton label="Back" />
            <CreateConversationHeaderTitle>
               Name Search
            </CreateConversationHeaderTitle>
            <AnimatedText onPress={handlePress} isDisabled={isDisabled || err}>
               Next
            </AnimatedText>
         </CreateConversationHeaderContainer>
         <CreateConversationHeaderLine />
      </>
   )
})

export default CreateConversationHeaderStep2
