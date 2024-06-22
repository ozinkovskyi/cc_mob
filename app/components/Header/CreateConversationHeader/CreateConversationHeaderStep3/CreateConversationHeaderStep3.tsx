import React, { memo, useEffect } from 'react'
import {
   AnimatedText,
   CreateConversationHeaderContainer,
   CreateConversationHeaderLine,
   CreateConversationHeaderTitle,
} from './styled'
import BackButton from '../../BackButton/BackButton'
import {
   addConversation,
   clearError,
   getSelectedInterlocutor,
   selectConversationError,
   selectCreateConversationIsDisabled,
   setIsDisabled,
} from '../../../../store/slices/conversationSlice'
import { useAppDispatch, useAppSelector } from '../../../../hooks'
import { SCREENS_NAME } from '../../../../../constants'
import { NavigationProp, useNavigation } from '@react-navigation/native'
import { RootStackParamList } from '../../../../models/navigation'
import { useTranslation } from 'react-i18next'

const CreateConversationHeaderStep3 = memo(() => {
   const { id, name, description } = useAppSelector(getSelectedInterlocutor)
   const navigation = useNavigation<NavigationProp<RootStackParamList>>()
   const isDisabled = useAppSelector(selectCreateConversationIsDisabled)
   const err = useAppSelector(selectConversationError)
   const { t } = useTranslation()
   const dispatch = useAppDispatch()

   const handlePress = async () => {
      try {
         if (!isDisabled && !err) {
            const res = await dispatch(
               addConversation({ id, name, description })
            ).unwrap()
            dispatch(setIsDisabled(true))
            navigation.goBack()
            navigation.goBack()
            navigation.navigate(SCREENS_NAME.CONVERSATION, {
               conversationId: res.id,
            })
         }
      } catch (error) {
         console.error('Error adding conversation:', error)
      }
   }

   useEffect(() => {
      dispatch(clearError())
   }, [dispatch])

   return (
      <>
         <CreateConversationHeaderContainer>
            <BackButton label={t('common.back')} />
            <CreateConversationHeaderTitle>
               {t('screens.create_conversation.step_3.title')}
            </CreateConversationHeaderTitle>
            <AnimatedText onPress={handlePress} isDisabled={isDisabled || err}>
               {t('common.select')}
            </AnimatedText>
         </CreateConversationHeaderContainer>
         <CreateConversationHeaderLine />
      </>
   )
})

export default CreateConversationHeaderStep3
