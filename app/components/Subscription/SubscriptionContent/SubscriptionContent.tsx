import React from 'react'
import {
   GradientLine,
   SubscriptionContentContainer,
   SubscriptionContentSubTitle,
   SubscriptionContentTitle,
} from './styled'
import SubscriptionOptions from './components/SubscriptionOptions/SubscriptionOptions'
import SubscriptionContentFooter from './components/SubscriptionContentFooter/SubscriptionContentFooter'

const SubscriptionContent = () => {
   return (
      <SubscriptionContentContainer>
         <SubscriptionContentTitle>
            Unlock unlimited access
         </SubscriptionContentTitle>
         <SubscriptionContentSubTitle>
            Be Closer without limits. No more waiting — enjoy unlimited
            messages, multiple AI modes, and so much more.
         </SubscriptionContentSubTitle>
         <GradientLine />
         <SubscriptionOptions />
         <SubscriptionContentFooter />
      </SubscriptionContentContainer>
   )
}

export default SubscriptionContent