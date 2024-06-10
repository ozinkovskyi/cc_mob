import React from 'react'
import {
   GlowEffect,
   PreferenceBtnText,
   PreferenceButtonContainer,
} from './styled'

const PreferenceButton = ({ label = '', onPress, isDisabled = false }) => {
   return (
      <PreferenceButtonContainer onPress={onPress} isDisabled={isDisabled}>
         <GlowEffect>
            <PreferenceBtnText>{label}</PreferenceBtnText>
         </GlowEffect>
      </PreferenceButtonContainer>
   )
}

export default PreferenceButton
