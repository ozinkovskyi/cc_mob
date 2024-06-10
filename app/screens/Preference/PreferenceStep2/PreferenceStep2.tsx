import React, { useState } from 'react'
import { PreferenceStep2Container, PreferenceStep2Title } from './styled'
import PreferenceStep2Tags from './components/PreferenceStep2Tags/PreferenceStep2Tags'
import { PreferenceButtonWrapper } from './components/PreferenceStep2Tags/styled'
import PreferenceButton from '../common/PreferenceButton/PreferenceButton'
import { NavigationProp, useNavigation } from '@react-navigation/native'
import { RootStackParamList } from '../../../models/navigation'
import { SCREENS_NAME } from '../../../../constants'

const PreferenceStep2 = () => {
   const [selectedLabels, setSelectedLabels] = useState<string[]>([])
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

   const handlePress = () => {
      if (isDisabled) return
      //send logic here
      navigation.navigate(SCREENS_NAME.PREFERENCE_STEP_3)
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
            />
         </PreferenceButtonWrapper>
      </PreferenceStep2Container>
   )
}

export default PreferenceStep2