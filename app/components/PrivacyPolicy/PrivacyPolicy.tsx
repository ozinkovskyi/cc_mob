import React from 'react'
import { Linking } from 'react-native'
import { LinkText, PrivacyPolicyContainer, PrivacyPolicyText } from './styled'
import { LINKS } from '../../../constants'

const PrivacyPolicy = () => {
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
      <PrivacyPolicyContainer>
         <PrivacyPolicyText>
            By signing up, you agree to our{' '}
            <LinkText onPress={() => openURL(LINKS.TERMS_AND_CONDITIONS)}>
               Terms of service
            </LinkText>{' '}
            and{' '}
            <LinkText onPress={() => openURL(LINKS.PRIVACY_POLICY)}>
               Privacy policy
            </LinkText>
         </PrivacyPolicyText>
      </PrivacyPolicyContainer>
   )
}

export default PrivacyPolicy
