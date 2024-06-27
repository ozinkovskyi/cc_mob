import { useEffect, useState } from 'react'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { getLocales } from 'expo-localization'
import { LANGUAGES } from '../../../constants'

const useCurrentLanguage = () => {
   const [currentLanguageLabel, setCurrentLanguageLabel] = useState('English')

   useEffect(() => {
      const fetchLanguage = async () => {
         try {
            const storedLanguage = await AsyncStorage.getItem('user-language')
            let languageCode = storedLanguage
            if (!languageCode) {
               const locales = getLocales()
               languageCode = locales[0].languageCode
            }
            const language = LANGUAGES.find(lang => lang.code === languageCode)
            setCurrentLanguageLabel(language ? language.label : 'English')
         } catch (error) {
            console.error('Failed to fetch the data from storage', error)
            setCurrentLanguageLabel('English') // Fallback to English in case of error
         }
      }

      fetchLanguage()
   }, [])

   return currentLanguageLabel
}

export default useCurrentLanguage
