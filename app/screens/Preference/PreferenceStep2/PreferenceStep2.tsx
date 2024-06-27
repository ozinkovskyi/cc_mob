import React, { useState } from 'react'
import { PreferenceStep2Container, PreferenceStep2Title } from './styled'
import PreferenceStep2Tags from './components/PreferenceStep2Tags/PreferenceStep2Tags'
import { PreferenceButtonWrapper } from './components/PreferenceStep2Tags/styled'
import PreferenceButton from '../common/PreferenceButton/PreferenceButton'
import { NavigationProp, useNavigation } from '@react-navigation/native'
import { RootStackParamList } from '../../../models/navigation'
import { SCREENS_NAME } from '../../../../constants'
import { useAppDispatch, useAppSelector } from '../../../hooks'
import {
   getConversationPreferenceOptions,
   selectConversationLoading,
} from '../../../store/slices/conversationSlice'
import useCurrentLanguage from '../../../utils/hooks/useCurrentLanguage'

const PreferenceStep2 = () => {
   const [selectedLabels, setSelectedLabels] = useState<string[]>([])
   const userLanguage = useCurrentLanguage()
   const isLoading = useAppSelector(selectConversationLoading)
   const dispatch = useAppDispatch()
   const navigation = useNavigation<NavigationProp<RootStackParamList>>()
   const MAX_SELECTION = 5
   const isDisabled = !selectedLabels.length

   const handleTagPress = label => {
      setSelectedLabels(prevSelectedLabels => {
         if (prevSelectedLabels.includes(label)) {
            return prevSelectedLabels.filter(item => item !== label)
         } else if (prevSelectedLabels.length < MAX_SELECTION) {
            return [...prevSelectedLabels, label]
         } else {
            return prevSelectedLabels
         }
      })
   }

   const handlePress = async () => {
      try {
         if (isDisabled) return
         await dispatch(
            getConversationPreferenceOptions({
               preference: selectedLabels,
               userLanguage: userLanguage,
            })
         )
         navigation.navigate(SCREENS_NAME.PREFERENCE_STEP_3)
      } catch (e) {
         console.error(e)
      }
   }

   return (
      <PreferenceStep2Container>
         <PreferenceStep2Title>Choose your interests</PreferenceStep2Title>
         <PreferenceStep2Tags
            selectedLabels={selectedLabels}
            handleTagPress={handleTagPress}
         />
         <PreferenceButtonWrapper>
            <PreferenceButton
               onPress={handlePress}
               label={'Save preferences'}
               isDisabled={isDisabled}
               loading={isLoading}
            />
         </PreferenceButtonWrapper>
      </PreferenceStep2Container>
   )
}

export default PreferenceStep2
