import React from 'react'
import { LANGUAGES } from '../../../../constants'
import { LanguageLine, LanguageListContainer } from './styled'
import LanguageListItem from '../LanguageListItem/LanguageListItem'
import { useTranslation } from 'react-i18next'
import { useAppSelector } from '../../../hooks'
import { getSearchText } from '../../../store/slices/searchSlice'

const LanguageList = () => {
   const searchText = useAppSelector(getSearchText)
   const { i18n } = useTranslation()
   const handleChangeLanguage = (lngCode: string) => {
      i18n.changeLanguage(lngCode)
   }

   const filteredLanguages = LANGUAGES.filter(
      item =>
         item.label.toLowerCase().includes(searchText.toLowerCase()) ||
         item.native.toLowerCase().includes(searchText.toLowerCase())
   )

   return (
      <LanguageListContainer>
         {filteredLanguages.map((item, index) => (
            <React.Fragment key={item.code}>
               <LanguageListItem
                  {...item}
                  label={item.label}
                  onPress={() => handleChangeLanguage(item.code)}
               />
               {index < filteredLanguages.length - 1 && <LanguageLine />}
            </React.Fragment>
         ))}
      </LanguageListContainer>
   )
}

export default LanguageList
