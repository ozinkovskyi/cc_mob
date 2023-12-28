import React from 'react'
import styled from 'styled-components/native'
import { Linking, Text, View } from 'react-native'
import theme from '../../../theme'

export const PrivacyPolicyText = styled(Text)`
   ${theme.typography.body2};
   ${theme.fonts.bold};
   color: ${theme.colors.textSecondary};
   text-align: center;
`

export const LinkText = styled(Text)`
   color: ${theme.colors.text};
    ${theme.fonts.bold};
`
export const PrivacyPolicyContainer = styled(View)`
    margin: 12px 0 0 0 ;
    padding: 0 16px;
`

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
            <LinkText
               onPress={() =>
                  openURL('https://becloser.me/terms-and-conditions')
               }
            >
               Terms of service
            </LinkText>{' '}
            and{' '}
            <LinkText
               onPress={() => openURL('https://becloser.me/privacy-policy')}
            >
               Privacy policy
            </LinkText>
         </PrivacyPolicyText>
      </PrivacyPolicyContainer>
   )
}

export default PrivacyPolicy