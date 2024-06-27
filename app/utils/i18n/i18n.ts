import i18n, { LanguageDetectorAsyncModule } from 'i18next'
import { initReactI18next } from 'react-i18next'
import AsyncStorage from '@react-native-async-storage/async-storage'
import resources from './resources'
import { getLocales } from 'expo-localization'

const languageDetector: LanguageDetectorAsyncModule = {
   type: 'languageDetector',
   async: true,
   detect: callback => {
      AsyncStorage.getItem('user-language')
         .then(language => {
            if (!language) {
               const locales = getLocales()
               const systemLanguage = locales[0].languageCode
               callback(systemLanguage)
            } else {
               callback(language)
            }
         })
         .catch(error => {
            console.error('Error detecting language:', error)
            const locales = getLocales()
            const fallbackLanguage = locales[0].languageCode
            callback(fallbackLanguage)
         })
   },
   init: () => {},
   cacheUserLanguage: language => {
      AsyncStorage.setItem('user-language', language).catch(error => {
         console.error('Error caching user language:', error)
      })
   },
}

i18n
   .use(languageDetector) // Use custom language detector
   .use(initReactI18next) // Initialize react-i18next
   .init({
      compatibilityJSON: 'v3',
      resources, // Add language resources
      fallbackLng: 'en', // Default language
      debug: false, // Enable for debugging in development
      interpolation: {
         escapeValue: false, // Not needed for React
      },
   })

export default i18n
