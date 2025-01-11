import React from 'react'
import {
   SubscriptionContentFooterContainer,
   SubscriptionContentFooterSubTitle,
   SubscriptionContentFooterTitle,
} from './styled'
import Button from '../../../../common/Button'
import theme from '../../../../../../theme'
import FooterLinks from './components/FooterLinksContainer/FooterLinksContainer'
import { useAppDispatch, useAppSelector } from '../../../../../hooks'
import {
   createSubscription,
   selectSelectedOptionType,
} from '../../../../../store/slices/subscriptionSlice'
import { SUBSCRIPTION_TYPES } from '../../../../../../constants'
import Toast from 'react-native-toast-message'

const SubscriptionContentFooter = () => {
   const dispatch = useAppDispatch()
   const selectedOptionType = useAppSelector(selectSelectedOptionType)
   const title =
      selectedOptionType === SUBSCRIPTION_TYPES.ANNUAL
         ? '3-day free trial, then billed annualy'
         : ' Everything you need in one subscription'
   const LabelBtn =
      selectedOptionType === SUBSCRIPTION_TYPES.ANNUAL
         ? 'Try free & Subscribe '
         : ' Subscription Now'

   const handleSubscribe = () => {
      dispatch(createSubscription({ subscriptionType: selectedOptionType }))
         .unwrap()
         .then(() => {
            Toast.show({
               type: 'success',
               text1: 'You have successfully subscribed!',
               position: 'bottom',
               visibilityTime: 3000,
            })
         })
         .catch(error => {
            setTimeout(() => {
               Toast.show({
                  type: 'error',
                  text1: 'Failed to activate your subscription',
                  position: 'bottom',
                  visibilityTime: 3000,
               })
            }, 900)
            console.error('Failed to create subscription:', error)
         })
   }
   return (
      <SubscriptionContentFooterContainer>
         <SubscriptionContentFooterTitle>
            {title}
         </SubscriptionContentFooterTitle>
         <Button
            onPress={handleSubscribe}
            title={LabelBtn}
            style={{ background: theme.colors.accent }}
            color={theme.colors.accent}
            height={52}
         />
         <SubscriptionContentFooterSubTitle>
            Change or cancel anytime. Renews annually
         </SubscriptionContentFooterSubTitle>
         <FooterLinks />
      </SubscriptionContentFooterContainer>
   )
}

export default SubscriptionContentFooter
