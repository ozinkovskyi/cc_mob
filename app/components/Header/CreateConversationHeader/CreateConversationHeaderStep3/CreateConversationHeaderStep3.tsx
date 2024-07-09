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
import { getInterlocutorResponse } from '../../../../store/slices/messageSlice'
import useCurrentLanguage from '../../../../utils/hooks/useCurrentLanguage'
import Analytics from '../../../../utils/analitycs/AnalyticsService'
import { InteractionEvents } from '../../../../utils/analitycs/constants'
import { selectUser } from '../../../../store/slices/userSlice'

const CreateConversationHeaderStep3 = memo(() => {
   const { id, name, description } = useAppSelector(getSelectedInterlocutor)
   const navigation = useNavigation<NavigationProp<RootStackParamList>>()
   const isDisabled = useAppSelector(selectCreateConversationIsDisabled)
   const err = useAppSelector(selectConversationError)
   const { t } = useTranslation()
   const dispatch = useAppDispatch()
   const userLanguage = useCurrentLanguage()
   const user = useAppSelector(selectUser)

   const handlePress = async () => {
      try {
         if (!isDisabled && !err) {
            const res = await dispatch(
               addConversation({ id, name, description })
            ).unwrap()
            Analytics.track(InteractionEvents.CTA_CONVERSATION_CREATED, {
               user_id: user?.id,
               user_email: user?.email,
               user_is_activated: user?.isActivated,
            })
            dispatch(setIsDisabled(true))
            navigation.goBack()
            navigation.goBack()
            navigation.navigate(SCREENS_NAME.CONVERSATION, {
               conversationId: res.id,
            })
            const initMessage = `Use ${userLanguage} language for answer. Introduce yourself in an interesting and personalized way, just as this renowned individual would. Capture their unique style and character. Please put in your best effort to provide the most engaging and authentic opening possible.`
            await dispatch(
               getInterlocutorResponse({
                  conversationId: res.id,
                  text: initMessage,
               })
            )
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
