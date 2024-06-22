import React, { memo } from 'react'
import BackButton from '../BackButton/BackButton'
import { HiddenBlock, SignUpHeaderContainer, SignUpHeaderTitle } from './styled'
import { useTranslation } from 'react-i18next'

const SignUpHeader = memo(() => {
   const { t } = useTranslation()

   return (
      <SignUpHeaderContainer>
         <BackButton label={t('common.back')} isArrow={true} />
         <SignUpHeaderTitle>{t('screens.signup.title')}</SignUpHeaderTitle>
         <HiddenBlock>.</HiddenBlock>
      </SignUpHeaderContainer>
   )
})

export default SignUpHeader
