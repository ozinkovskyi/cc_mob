import React, { memo } from 'react'
import {
   PrivacyAndSecurityHeaderContainer,
   PrivacyAndSecurityHeaderLine,
   PrivacyAndSecurityTitle,
} from './styled'
import BackButton from '../BackButton/BackButton'

const PrivacyAndSecurityHeader = memo(() => {
   return (
      <>
         <PrivacyAndSecurityHeaderContainer>
            <BackButton label="Back" isArrow />
            <PrivacyAndSecurityTitle>
               Privacy and Security
            </PrivacyAndSecurityTitle>
         </PrivacyAndSecurityHeaderContainer>
         <PrivacyAndSecurityHeaderLine />
      </>
   )
})

export default PrivacyAndSecurityHeader
