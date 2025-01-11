import React, { useCallback } from 'react'
import { Linking } from 'react-native'
import {
   Divider,
   FooterLink,
   FooterLinksContainer,
   FooterLinkText,
} from './styled'
import { LINKS, ModalTypes } from '../../../../../../../../constants'
import { renewSubscription } from '../../../../../../../store/slices/subscriptionSlice'
import { useAppDispatch } from '../../../../../../../hooks'
import { openModal } from '../../../../../../../store/slices/modalSlice.ts'

const FooterLinks = () => {
   const dispatch = useAppDispatch()

   const handlePress = (url: string) => {
      Linking.openURL(url)
   }

   const handleOpenModal = useCallback(() => {
      dispatch(
         openModal({
            isVisible: true,
            type: ModalTypes.SUBSCRIPTION_NOT_FOUND,
            text: 'If you think this is incorrect, please contact our Customer Support',
            title: 'Subscription not found',
            onPress: null,
         })
      )
   }, [dispatch])

   const handleRenewSubscribe = () => {
      dispatch(renewSubscription())
         .unwrap()
         .then(() => {
            console.log('Subscription successfully created')
         })
         .catch(error => {
            handleOpenModal()
            console.error('Failed to create subscription:', error)
         })
   }

   return (
      <FooterLinksContainer>
         <FooterLink onPress={() => handlePress(LINKS.TERMS_AND_CONDITIONS)}>
            <FooterLinkText>Terms of Use</FooterLinkText>
         </FooterLink>
         <Divider>|</Divider>
         <FooterLink onPress={() => handlePress(LINKS.PRIVACY_POLICY)}>
            <FooterLinkText>Privacy Policy</FooterLinkText>
         </FooterLink>
         <Divider>|</Divider>
         <FooterLink onPress={handleRenewSubscribe}>
            <FooterLinkText>Restore Purchases</FooterLinkText>
         </FooterLink>
      </FooterLinksContainer>
   )
}

export default FooterLinks
