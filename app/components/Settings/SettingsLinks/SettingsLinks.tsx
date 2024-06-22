import React from 'react'
import { SettingsLine, SettingsLinksContainer } from './styled'
import { Linking } from 'react-native'
import SettingsItem from '../SettingsItem/SettingsItem'
import { LINKS } from '../../../../constants'
import { useTranslation } from 'react-i18next'

const SettingsLinks = () => {
   const { t } = useTranslation()

   const openURL = url => {
      Linking.canOpenURL(url).then(supported => {
         if (supported) {
            Linking.openURL(url).catch(e => console.error(e))
         } else {
            console.log("Don't know how to open URI: " + url)
         }
      })
   }

   return (
      <SettingsLinksContainer>
         <SettingsItem
            label={t('screens.settings.list.terms_of_use')}
            onPress={() => openURL(LINKS.TERMS_AND_CONDITIONS)}
         />
         <SettingsLine />
         <SettingsItem
            label={t('screens.settings.list.privacy_policy')}
            onPress={() => openURL(LINKS.PRIVACY_POLICY)}
         />
      </SettingsLinksContainer>
   )
}

export default SettingsLinks
