import React, { memo } from 'react'
import BackButton from '../BackButton/BackButton'
import {
   HiddenBlock,
   LanguageHeaderContainer,
   LanguageHeaderLine,
   LanguageHeaderTitle,
   Row,
} from './styled'
import { useTranslation } from 'react-i18next'
import InputSearch from '../Search/Search'
import { SearchTypes } from '../../../../constants'

const LanguageHeader = memo(() => {
   const { t } = useTranslation()
   return (
      <>
         <LanguageHeaderContainer>
            <Row>
               <BackButton label={t('common.back')} isArrow />
               <LanguageHeaderTitle>
                  {t('screens.settings.list.language')}
               </LanguageHeaderTitle>
               <HiddenBlock>.</HiddenBlock>
            </Row>
            <Row>
               <InputSearch
                  searchType={SearchTypes.LANGUAGE}
                  placeholder={t('common.search')}
               />
            </Row>
         </LanguageHeaderContainer>
         <LanguageHeaderLine />
      </>
   )
})

export default LanguageHeader
