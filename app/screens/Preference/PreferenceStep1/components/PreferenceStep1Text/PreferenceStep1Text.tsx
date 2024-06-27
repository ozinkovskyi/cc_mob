import React from 'react'
import {
   PreferenceStep1TextContainer,
   PreferenceStep1Title,
   PreferenceStep1TSubtitle,
} from './styled'
import { useTranslation } from 'react-i18next'

const PreferenceStep1Text = () => {
   const { t } = useTranslation()

   return (
      <PreferenceStep1TextContainer>
         <PreferenceStep1Title>
            {t('screens.preference.step_1.title')}
         </PreferenceStep1Title>
         <PreferenceStep1TSubtitle>
            {t('screens.preference.step_1.subtitle')}
         </PreferenceStep1TSubtitle>
      </PreferenceStep1TextContainer>
   )
}

export default PreferenceStep1Text
