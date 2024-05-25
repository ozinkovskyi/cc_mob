import React from 'react'
import { SettingsLine, SettingsLinksContainer } from './styled'
import { Linking } from 'react-native'
import SettingsItem from '../SettingsItem/SettingsItem'
import { LINKS } from '../../../../constants'

const SettingsLinks = () => {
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
            label={'Terms of use'}
            onPress={() => openURL(LINKS.TERMS_AND_CONDITIONS)}
         />
         <SettingsLine />
         <SettingsItem
            label={'Privacy Policy'}
            onPress={() => openURL(LINKS.PRIVACY_POLICY)}
         />
      </SettingsLinksContainer>
   )
}

export default SettingsLinks
