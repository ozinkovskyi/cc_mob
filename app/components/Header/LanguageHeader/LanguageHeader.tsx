import React, { memo } from 'react'
import BackButton from '../BackButton/BackButton'
import {
   HiddenBlock,
   LanguageHeaderContainer,
   LanguageHeaderLine,
   LanguageHeaderTitle,
} from './styled'
import { useTranslation } from 'react-i18next'

const LanguageHeader = memo(() => {
   const { t } = useTranslation()
   return (
      <>
         <LanguageHeaderContainer>
            <BackButton label={t('common.back')} isArrow />
            <LanguageHeaderTitle>
               {t('screens.settings.list.language')}
            </LanguageHeaderTitle>
            <HiddenBlock>.</HiddenBlock>
         </LanguageHeaderContainer>
         <LanguageHeaderLine />
      </>
   )
})

export default LanguageHeader
