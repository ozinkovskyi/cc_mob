import React, { memo } from 'react'
import {
   PrivacyAndSecurityHeaderContainer,
   PrivacyAndSecurityHeaderLine,
   PrivacyAndSecurityTitle,
} from './styled'
import BackButton from '../BackButton/BackButton'
import { useTranslation } from 'react-i18next'

const PrivacyAndSecurityHeader = memo(() => {
   const { t } = useTranslation()
   return (
      <>
         <PrivacyAndSecurityHeaderContainer>
            <BackButton label={t('common.back')} isArrow />
            <PrivacyAndSecurityTitle>
               {t('screens.settings.list.privacy_and_security')}
            </PrivacyAndSecurityTitle>
         </PrivacyAndSecurityHeaderContainer>
         <PrivacyAndSecurityHeaderLine />
      </>
   )
})

export default PrivacyAndSecurityHeader
