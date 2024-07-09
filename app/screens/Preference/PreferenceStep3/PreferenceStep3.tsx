import React from 'react'
import { PreferenceStep3Container, PreferenceStep3Title } from './styled'
import PreferenceButton from '../common/PreferenceButton/PreferenceButton'
import { PreferenceButtonWrapper } from '../PreferenceStep2/components/PreferenceStep2Tags/styled'
import { SCREENS_NAME } from '../../../../constants'
import { NavigationProp, useNavigation } from '@react-navigation/native'
import { RootStackParamList } from '../../../models/navigation'
import PreferenceInterlocutorsList from './components/PreferenceInterlocutorsList/PreferenceInterlocutorsList'
import { useAppDispatch, useAppSelector } from '../../../hooks'
import {
   addConversation,
   getSelectedInterlocutor,
} from '../../../store/slices/conversationSlice'
import { useTranslation } from 'react-i18next'
import { getInterlocutorResponse } from '../../../store/slices/messageSlice'
import useCurrentLanguage from '../../../utils/hooks/useCurrentLanguage'
import Analytics from '../../../utils/analitycs/AnalyticsService'
import { InteractionEvents } from '../../../utils/analitycs/constants'
import { selectUser } from '../../../store/slices/userSlice'

const PreferenceStep3 = () => {
   const navigation = useNavigation<NavigationProp<RootStackParamList>>()
   const selectedInterlocutor = useAppSelector(getSelectedInterlocutor)
   const isDisabled = !selectedInterlocutor.id
   const dispatch = useAppDispatch()
   const { t } = useTranslation()
   const userLanguage = useCurrentLanguage()
   const user = useAppSelector(selectUser)

   const handlePress = async () => {
      if (isDisabled) return
      const res = await dispatch(addConversation(selectedInterlocutor)).unwrap()
      Analytics.track(InteractionEvents.CTA_CONVERSATION_CREATED, {
         user_id: user?.id,
         user_email: user?.email,
         user_is_activated: user?.isActivated,
      })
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
   return (
      <PreferenceStep3Container>
         <PreferenceStep3Title>
            {t('screens.preference.step_3.title')}
         </PreferenceStep3Title>
         <PreferenceInterlocutorsList />
         <PreferenceButtonWrapper>
            <PreferenceButton
               onPress={handlePress}
               label={t('screens.preference.step_3.btn')}
               isDisabled={isDisabled}
            />
         </PreferenceButtonWrapper>
      </PreferenceStep3Container>
   )
}

export default PreferenceStep3
