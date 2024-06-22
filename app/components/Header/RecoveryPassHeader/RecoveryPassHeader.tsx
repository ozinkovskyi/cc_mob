import React, { memo } from 'react'
import BackButton from '../BackButton/BackButton'
import {
   HiddenBlock,
   RecoveryPassHeaderContainer,
   RecoveryPassHeaderTitle,
} from './styled'
import { useTranslation } from 'react-i18next'

const RecoveryPassHeader = memo(() => {
   const { t } = useTranslation()

   return (
      <RecoveryPassHeaderContainer>
         <BackButton label={t('common.back')} isArrow={true} />
         <RecoveryPassHeaderTitle>
            {t('screens.recovery_pass.title')}
         </RecoveryPassHeaderTitle>
         <HiddenBlock>.</HiddenBlock>
      </RecoveryPassHeaderContainer>
   )
})

export default RecoveryPassHeader
