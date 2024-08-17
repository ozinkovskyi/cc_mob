import React from 'react'
import { LANGUAGES } from '../../../../constants'
import { LanguageLine, LanguageListContainer } from './styled'
import LanguageListItem from '../LanguageListItem/LanguageListItem'
import { useTranslation } from 'react-i18next'
import { useAppDispatch, useAppSelector } from '../../../hooks'
import { getSearchText, toggleSearch } from '../../../store/slices/searchSlice'
import AsyncStorage from '@react-native-async-storage/async-storage'

const LanguageList = () => {
   const searchText = useAppSelector(getSearchText)
   const dispatch = useAppDispatch()
   const { i18n } = useTranslation()

   const handleChangeLanguage = async (lngCode: string) => {
      try {
         await AsyncStorage.setItem('user-language', lngCode)
         i18n.changeLanguage(lngCode)
         dispatch(toggleSearch(false))
      } catch (error) {
         console.error('Failed to save the data to the storage', error)
      }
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
