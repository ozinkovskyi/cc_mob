import React from 'react'
import { PreferenceStep1FooterContainer, SkipBtn, SkipBtnText } from './styled'
import PreferenceButton from '../../../common/PreferenceButton/PreferenceButton'
import { NavigationProp, useNavigation } from '@react-navigation/native'
import { RootStackParamList } from '../../../../../models/navigation'
import { SCREENS_NAME } from '../../../../../../constants'
import { useTranslation } from 'react-i18next'

const PreferenceStep1Footer = () => {
   const navigation = useNavigation<NavigationProp<RootStackParamList>>()
   const { t } = useTranslation()

   return (
      <PreferenceStep1FooterContainer>
         <PreferenceButton
            label={t('screens.preference.step_1.btn')}
            onPress={() => navigation.navigate(SCREENS_NAME.PREFERENCE_STEP_2)}
         />
         <SkipBtn onPress={() => navigation.navigate(SCREENS_NAME.MAIN)}>
            <SkipBtnText>{t('screens.preference.skipBtn')}</SkipBtnText>
         </SkipBtn>
      </PreferenceStep1FooterContainer>
   )
}

export default PreferenceStep1Footer