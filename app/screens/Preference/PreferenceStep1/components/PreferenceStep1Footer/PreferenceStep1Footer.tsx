import React from 'react'
import { PreferenceStep1FooterContainer, SkipBtn, SkipBtnText } from './styled'
import PreferenceButton from '../../../common/PreferenceButton/PreferenceButton'
import { NavigationProp, useNavigation } from '@react-navigation/native'
import { RootStackParamList } from '../../../../../models/navigation'
import { SCREENS_NAME } from '../../../../../../constants'

const PreferenceStep1Footer = () => {
   const navigation = useNavigation<NavigationProp<RootStackParamList>>()

   return (
      <PreferenceStep1FooterContainer>
         <PreferenceButton
            label={'Set your preferences'}
            onPress={() => navigation.navigate(SCREENS_NAME.PREFERENCE_STEP_2)}
         />
         <SkipBtn onPress={() => navigation.navigate(SCREENS_NAME.MAIN)}>
            <SkipBtnText>Skip for now</SkipBtnText>
         </SkipBtn>
      </PreferenceStep1FooterContainer>
   )
}

export default PreferenceStep1Footer