import React from 'react'
import { LANGUAGES } from '../../../../constants'
import { LanguageLine, LanguageListContainer } from './styled'
import LanguageListItem from '../LanguageListItem/LanguageListItem'
import { useTranslation } from 'react-i18next'

const LanguageList = () => {
   const { i18n } = useTranslation()
   const handleChangeLanguage = (lngCode: string) => {
      i18n.changeLanguage(lngCode)
   }

   return (
      <LanguageListContainer>
         {LANGUAGES.map((item, index) => (
            <React.Fragment key={item.code}>
               <LanguageListItem
                  {...item}
                  label={item.label}
                  onPress={() => handleChangeLanguage(item.code)}
                  isLast={index === LANGUAGES.length - 1}
               />
               {index < LANGUAGES.length - 1 && <LanguageLine />}
            </React.Fragment>
         ))}
      </LanguageListContainer>
   )
}

export default LanguageList
