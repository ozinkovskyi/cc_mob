import React from 'react'
import {
   BalancePointContainer,
   BalancePointText,
   GradientLine,
   SubscriptionPointsContainer,
   SubscriptionPointsSubTitle,
   SubscriptionPointsTitle,
} from './styled'
import SubscriptionPointsOptions from './components/SubscriptionPointsOptions/SubscriptionPointsOptions'

const SubscriptionContent = () => {
   return (
      <SubscriptionPointsContainer>
         <SubscriptionPointsTitle>Buy points</SubscriptionPointsTitle>
         <SubscriptionPointsSubTitle>
            Purchase points to send messages effortlessly at just 5 points per
            message. Top up today for seamless communication.
         </SubscriptionPointsSubTitle>
         <GradientLine />
         <BalancePointContainer>
            <BalancePointText>Your Balance:</BalancePointText>
            <BalancePointText>10 Points</BalancePointText>
         </BalancePointContainer>
         <SubscriptionPointsOptions />
      </SubscriptionPointsContainer>
   )
}

export default SubscriptionContent
