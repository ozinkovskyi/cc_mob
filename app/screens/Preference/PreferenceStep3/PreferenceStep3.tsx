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

const PreferenceStep3 = () => {
   const navigation = useNavigation<NavigationProp<RootStackParamList>>()
   const selectedInterlocutor = useAppSelector(getSelectedInterlocutor)
   const isDisabled = !selectedInterlocutor.id
   const dispatch = useAppDispatch()
   const { t } = useTranslation()

   const handlePress = async () => {
      if (isDisabled) return
      const res = await dispatch(addConversation(selectedInterlocutor)).unwrap()
      navigation.navigate(SCREENS_NAME.CONVERSATION, {
         conversationId: res.id,
      })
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
