import React from 'react'
import { SubscriptionContainer } from './styled'
import SubscriptionCloseIcon from '../../components/Subscription/SubscriptionCloseIcon/SubscriptionCloseIcon'
import SubscriptionToggleBar from '../../components/Subscription/SubscriptionToggleBar/SubscriptionToggleBar'
import SubscriptionToggleBarHelper from '../../components/Subscription/SubscriptionToggleBarHelper/SubscriptionToggleBarHelper'
import SubscriptionPoints from '../../components/Subscription/SubscriptionPoints/SubscriptionPoints'
import SubscriptionContent from '../../components/Subscription/SubscriptionContent/SubscriptionContent'
import { useAppSelector } from '../../hooks'
import { selectCurrentTab } from '../../store/slices/subscriptionSlice'

const Subscription = () => {
   const selectedIndex = useAppSelector(selectCurrentTab)

   return (
      <SubscriptionContainer>
         <SubscriptionCloseIcon />
         <SubscriptionToggleBarHelper />
         <SubscriptionToggleBar options={['Unlimited Access', 'Buy Points']} />
         {selectedIndex === 0 ? (
            <SubscriptionContent />
         ) : (
            <SubscriptionPoints />
         )}
      </SubscriptionContainer>
   )
}

export default Subscription
