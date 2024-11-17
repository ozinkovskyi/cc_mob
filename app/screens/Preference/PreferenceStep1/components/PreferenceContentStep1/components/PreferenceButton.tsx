import React from 'react'
import {
   GradientBorderContainer,
   InnerContainer,
   PreferenceButtonText,
} from './styled'

const PreferenceButton = ({ label }) => {
   return (
      <GradientBorderContainer>
         <InnerContainer>
            <PreferenceButtonText>{label}</PreferenceButtonText>
         </InnerContainer>
      </GradientBorderContainer>
   )
}

export default PreferenceButton
