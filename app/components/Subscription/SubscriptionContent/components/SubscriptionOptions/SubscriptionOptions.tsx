import React from 'react'
import {
   Badge,
   BadgeContainer,
   BadgeText,
   GlowEffect,
   OptionPrice,
   OptionTextWrapper,
   OptionTitle,
   SubscriptionOption,
   SubscriptionOptionsContainer,
} from './styled'
import { SUBSCRIPTION_TYPES } from '../../../../../../constants'
import { useAppDispatch, useAppSelector } from '../../../../../hooks'
import {
   selectSelectedOptionType,
   setSelectedOptionType,
} from '../../../../../store/slices/subscriptionSlice'

const SubscriptionOptions = () => {
   const selectedOptionType = useAppSelector(selectSelectedOptionType)
   const dispatch = useAppDispatch()

   const options = [
      {
         title: 'Weekly',
         type: SUBSCRIPTION_TYPES.WEEKLY,
         price: '2.99 US$/week',
         saveBadge: null,
      },
      {
         title: 'Monthly',
         type: SUBSCRIPTION_TYPES.MONTHLY,
         price: '11.99 US$/month ($2.77 per week)',
         saveBadge: null,
      },
      {
         title: 'Annual',
         type: SUBSCRIPTION_TYPES.ANNUAL,
         price: '140.88 US$/year ($2.71 per week)',
         saveBadge: 'Save 21%',
      },
   ]

   return (
      <SubscriptionOptionsContainer>
         {options.map(({ title, type, price, saveBadge }, index) => (
            <SubscriptionOption
               key={index}
               isHighlight={!!saveBadge}
               isSelected={selectedOptionType === type}
               onPress={() => dispatch(setSelectedOptionType(type))}
            >
               <OptionTextWrapper>
                  <OptionTitle>{title}</OptionTitle>
                  <OptionPrice>{price}</OptionPrice>
               </OptionTextWrapper>
               {saveBadge && (
                  <BadgeContainer>
                     <Badge>
                        <GlowEffect>
                           <BadgeText>{saveBadge}</BadgeText>
                        </GlowEffect>
                     </Badge>
                  </BadgeContainer>
               )}
            </SubscriptionOption>
         ))}
      </SubscriptionOptionsContainer>
   )
}

export default SubscriptionOptions
