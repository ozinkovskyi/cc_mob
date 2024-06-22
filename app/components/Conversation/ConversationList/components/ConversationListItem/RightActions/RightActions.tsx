import React from 'react'
import { Animated } from 'react-native'
import { SvgXml } from 'react-native-svg'
import {
   deleteIco,
   swipePinIco,
   swipeUnpinIco,
} from '../../../../../Svg/SvgIcons'
import {
   ActionContainer,
   ActionDeleteText,
   ActionPinText,
   DeleteAction,
   PinAction,
} from './styled'
import { useTranslation } from 'react-i18next'
import AnimatedInterpolation = Animated.AnimatedInterpolation

const getTranslateXAnimation = (dragX, buttonWidth, index, numOfButtons) => {
   const start = buttonWidth * (index + 1)

   return dragX.interpolate({
      inputRange: [-buttonWidth * numOfButtons, 0],
      outputRange: [0, start],
      extrapolate: 'clamp',
   })
}

interface Props {
   dragX: AnimatedInterpolation<string | number>
   onPressDelete: () => void
   onPressPin: () => void
   onPressUnpin: () => void
   isPinned: boolean
   progress: AnimatedInterpolation<string | number>
}

const RightActions: React.FC<Props> = ({
   dragX,
   onPressDelete,
   onPressPin,
   onPressUnpin,
   isPinned,
}) => {
   const numOfButtons = 2
   const deleteTransX = getTranslateXAnimation(dragX, 74, 0, numOfButtons)
   const pinTransX = getTranslateXAnimation(dragX, 74, 1, numOfButtons)
   const { t } = useTranslation()
   return (
      <ActionContainer>
         {isPinned ? (
            <PinAction
               style={{ transform: [{ translateX: pinTransX }] }}
               onPress={onPressUnpin}
            >
               <SvgXml xml={swipeUnpinIco} />
               <ActionPinText>{t('common.unpin')}</ActionPinText>
            </PinAction>
         ) : (
            <PinAction
               style={{ transform: [{ translateX: pinTransX }] }}
               onPress={onPressPin}
            >
               <SvgXml xml={swipePinIco} />
               <ActionPinText>{t('common.pin')}</ActionPinText>
            </PinAction>
         )}

         <DeleteAction
            style={{ transform: [{ translateX: deleteTransX }] }}
            onPress={onPressDelete}
         >
            <SvgXml xml={deleteIco} />
            <ActionDeleteText>{t('common.delete')}</ActionDeleteText>
         </DeleteAction>
      </ActionContainer>
   )
}

export default RightActions
