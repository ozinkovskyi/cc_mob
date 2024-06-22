import React from 'react'
import { Linking } from 'react-native'
import { LinkText, PrivacyPolicyContainer, PrivacyPolicyText } from './styled'
import { LINKS } from '../../../constants'
import { useTranslation } from 'react-i18next'

const PrivacyPolicy = () => {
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
      <PrivacyPolicyContainer>
         <PrivacyPolicyText>
            {t('policy.item_1')}{' '}
            <LinkText onPress={() => openURL(LINKS.TERMS_AND_CONDITIONS)}>
               {t('policy.terms_of_use')}
            </LinkText>{' '}
            {t('policy.and')}{' '}
            <LinkText onPress={() => openURL(LINKS.PRIVACY_POLICY)}>
               {t('policy.privacy_and_security')}
            </LinkText>
         </PrivacyPolicyText>
      </PrivacyPolicyContainer>
   )
}

export default PrivacyPolicy
