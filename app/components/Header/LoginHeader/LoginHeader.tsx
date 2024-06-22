import React, { memo } from 'react'
import BackButton from '../BackButton/BackButton'
import { HiddenBlock, LoginHeaderContainer, LoginHeaderTitle } from './styled'
import { useTranslation } from 'react-i18next'

const LoginHeader = memo(() => {
   const { t } = useTranslation()

   return (
      <LoginHeaderContainer>
         <BackButton label={t('common.back')} isArrow={true} />
         <LoginHeaderTitle>{t('screens.login.title')}</LoginHeaderTitle>
         <HiddenBlock>.</HiddenBlock>
      </LoginHeaderContainer>
   )
})

export default LoginHeader
