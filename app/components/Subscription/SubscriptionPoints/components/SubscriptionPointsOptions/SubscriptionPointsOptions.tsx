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
   SubscriptionPointsOptionsContainer,
} from './styled'
import { useAppDispatch } from '../../../../../hooks'
import { buyPoints } from '../../../../../store/slices/pointsSlice'
import { PointsPurchaseOption } from '../../../../../models/storeModels/IPointsState'
import { POINTS_PURCHASE_OPTIONS } from '../../../../../../constants'
import Toast from 'react-native-toast-message'

const SubscriptionPointsOptions = () => {
   const dispatch = useAppDispatch()
   const options = [
      {
         pointsType: POINTS_PURCHASE_OPTIONS.SMALL,
         title: '40 Points',
         price: '1,99 US$',
         saveBadge: null,
      },
      {
         pointsType: POINTS_PURCHASE_OPTIONS.MEDIUM,
         title: '110 Points',
         price: '5,99 US$',
         saveBadge: 'Top Choice',
      },
      {
         pointsType: POINTS_PURCHASE_OPTIONS.LARGE,
         title: '250 Points',
         price: '11,99 US$',
         saveBadge: null,
      },
      {
         pointsType: POINTS_PURCHASE_OPTIONS.EXTRA_LARGE,
         title: '550 Points',
         price: '19,99 US$',
         saveBadge: null,
      },
   ]

   const handlePurchase = (pointsType: PointsPurchaseOption) => {
      dispatch(buyPoints({ pointsType }))
         .unwrap()
         .then(balance => {
            console.log(
               `Successfully purchased ${pointsType} points. New balance: ${balance}`
            )
            setTimeout(() => {
               Toast.show({
                  type: 'success',
                  text1: 'Your points purchase was successful!',
                  position: 'bottom',
                  visibilityTime: 1000,
               })
            }, 900)
         })
         .catch(error => {
            setTimeout(() => {
               Toast.show({
                  type: 'error',
                  text1: 'Unable to process your points purchase',
                  position: 'bottom',
                  visibilityTime: 3000,
               })
            }, 900)
            console.error(`Failed to purchase ${pointsType} points:`, error)
         })
   }

   return (
      <SubscriptionPointsOptionsContainer>
         {options.map(({ pointsType, title, price, saveBadge }, index) => (
            <SubscriptionOption
               key={index}
               isHighlight={!!saveBadge}
               onPress={() => handlePurchase(pointsType)}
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
      </SubscriptionPointsOptionsContainer>
   )
}

export default SubscriptionPointsOptions
