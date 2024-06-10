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
   getConversationsOptions,
   getSelectedInterlocutor,
} from '../../../store/slices/conversationSlice'

const PreferenceStep3 = () => {
   const navigation = useNavigation<NavigationProp<RootStackParamList>>()
   const { id, name, description } = useAppSelector(getSelectedInterlocutor)
   const isDisabled = !id
   const dispatch = useAppDispatch()

   const handlePress = async () => {
      if (isDisabled) return
      const res = await dispatch(
         getConversationsOptions({ name, description })
      ).unwrap()
      navigation.navigate(SCREENS_NAME.CONVERSATION, {
         conversationId: res.id,
      })
   }
   return (
      <PreferenceStep3Container>
         <PreferenceStep3Title>
            Select Conversation Partner
         </PreferenceStep3Title>
         <PreferenceInterlocutorsList />
         <PreferenceButtonWrapper>
            <PreferenceButton
               onPress={handlePress}
               label={'Start a Conversation'}
               isDisabled={isDisabled}
            />
         </PreferenceButtonWrapper>
      </PreferenceStep3Container>
   )
}

export default PreferenceStep3
