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
import { useTranslation } from 'react-i18next'

const PreferenceStep2 = () => {
   const [selectedTags, setSelectedTags] = useState<string[]>([])
   const userLanguage = useCurrentLanguage()
   const isLoading = useAppSelector(selectConversationLoading)
   const dispatch = useAppDispatch()
   const navigation = useNavigation<NavigationProp<RootStackParamList>>()
   const { t } = useTranslation()
   const MAX_SELECTION = 5
   const isDisabled = !selectedTags.length

   const handleTagPress = id => {
      setSelectedTags(prevSelectedTags => {
         if (prevSelectedTags.includes(id)) {
            return prevSelectedTags.filter(item => item !== id)
         } else if (prevSelectedTags.length < MAX_SELECTION) {
            return [...prevSelectedTags, id]
         } else {
            return prevSelectedTags
         }
      })
   }

   const handlePress = async () => {
      try {
         if (isDisabled) return
         await dispatch(
            getConversationPreferenceOptions({
               preference: selectedTags,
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
         <PreferenceStep2Title>
            {t('screens.preference.step_2.title')}
         </PreferenceStep2Title>
         <PreferenceStep2Tags
            selectedTags={selectedTags}
            handleTagPress={handleTagPress}
         />
         <PreferenceButtonWrapper>
            <PreferenceButton
               onPress={handlePress}
               label={t('screens.preference.step_2.btn')}
               isDisabled={isDisabled}
               loading={isLoading}
            />
         </PreferenceButtonWrapper>
      </PreferenceStep2Container>
   )
}

export default PreferenceStep2
