import React from 'react'
import styled from 'styled-components/native'
import { Animated, TouchableOpacity } from 'react-native'
import theme from '../../../../../../theme'
import { SvgXml } from 'react-native-svg'
import AnimatedInterpolation = Animated.AnimatedInterpolation

const ActionContainer = styled(Animated.View)`
   height: 76px;
   flex-direction: row;
   overflow: hidden;
`

const ActionButton = styled(TouchableOpacity)`
   width: 74px;
   align-items: center;
   justify-content: center;
   background-color: transparent;
`

const ActionDeleteText = styled(Animated.Text)`
   padding: 6px 0 0 0;
   text-align: center;
   ${theme.typography.body6};
   color: ${theme.colors.text};
`

const ActionPinText = styled(ActionDeleteText)`
   padding: 2px 0 0 0;
`

const DeleteAction = styled(ActionButton)`
   padding-top: 10px;
   background-color: ${theme.colors.error};
`

const PinAction = styled(ActionButton)`
   padding-top: 8px;
   background-color: ${theme.colors.accentSecondary};
`

const getTranslateXAnimation = (dragX, buttonWidth, index, numOfButtons) => {
   const start = buttonWidth * (index + 1)

   return dragX.interpolate({
      inputRange: [-buttonWidth * numOfButtons, 0],
      outputRange: [0, start],
      extrapolate: 'clamp',
   })
}

const pinIco = `
<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32" fill="none">
  <path fill-rule="evenodd" clip-rule="evenodd" d="M14.7746 19.2957L6.01452 25.813L12.5318 17.0529L14.7746 19.2957ZM27.8247 8.02584C28.6656 8.86673 28.6656 10.2301 27.8247 11.0709C27.7208 11.1748 27.6065 11.2678 27.4837 11.3484L22.2932 14.7557C22.8637 17.8762 22.521 20.3553 21.2654 22.1931L21.0476 22.4935C21.0267 22.5208 21.0039 22.5467 20.9796 22.5711C20.7089 22.8418 20.2918 22.875 19.9922 22.6686L19.8858 22.58L9.09464 11.7888C8.79513 11.4893 8.79917 10.9997 9.10366 10.6952L9.18123 10.6271C11.0459 9.19458 13.6252 8.77938 16.9191 9.38149L20.3263 4.191C20.9789 3.19687 22.3138 2.92 23.308 3.57258C23.4308 3.6532 23.545 3.74618 23.6489 3.85006L27.8247 8.02584Z" fill="white"/>
</svg>`

const unpinIco = `
<svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
<g id="Pin Icon">
<path id="Shape" fill-rule="evenodd" clip-rule="evenodd" d="M14.7746 19.2957L6.01452 25.813L12.5318 17.0529L14.7746 19.2957ZM27.8247 8.02584C28.6656 8.86673 28.6656 10.2301 27.8247 11.0709C27.7208 11.1748 27.6065 11.2678 27.4837 11.3484L22.2932 14.7557C22.8637 17.8762 22.521 20.3553 21.2654 22.1931L21.0476 22.4935C21.0267 22.5208 21.0039 22.5467 20.9796 22.5711C20.7089 22.8418 20.2918 22.875 19.9922 22.6686L19.8858 22.58L9.09464 11.7888C8.79513 11.4893 8.79917 10.9997 9.10366 10.6952L9.18123 10.6271C11.0459 9.19458 13.6252 8.77938 16.9191 9.38149L20.3263 4.191C20.9789 3.19687 22.3138 2.92 23.308 3.57258C23.4308 3.6532 23.545 3.74618 23.6489 3.85006L27.8247 8.02584Z" fill="white"/>
<path id="Line 1" d="M7.07617 4.93652L27.618 25.4068" stroke="white" stroke-width="1.6" stroke-linecap="round"/>
</g>
</svg>`

const deleteIco = `
<svg xmlns="http://www.w3.org/2000/svg" width="20" height="28" viewBox="0 0 20 28" fill="none">
  <path fill-rule="evenodd" clip-rule="evenodd" d="M18.8319 5.20354L17.007 26.1894C16.9179 27.2138 16.0604 28 15.0322 28H4.79086C3.76262 28 2.90509 27.2138 2.81601 26.1894L0.99115 5.20354H18.8319ZM9.9115 7.68142C9.50096 7.68142 9.16814 8.01423 9.16814 8.42478V24.0135C9.16814 24.424 9.50096 24.7568 9.9115 24.7568C10.3221 24.7568 10.6549 24.424 10.6549 24.0135V8.42478C10.6549 8.01423 10.3221 7.68142 9.9115 7.68142ZM5.49955 7.6931C5.08957 7.71459 4.77463 8.06436 4.79611 8.47435L5.61196 24.0417C5.63345 24.4517 5.98323 24.7666 6.39321 24.7451C6.8032 24.7236 7.11814 24.3738 7.09665 23.9639L6.2808 8.39654C6.25932 7.98655 5.90954 7.67161 5.49955 7.6931ZM14.3224 7.6931C13.9124 7.67161 13.5627 7.98655 13.5412 8.39654L12.7253 23.9639C12.7038 24.3738 13.0188 24.7236 13.4288 24.7451C13.8387 24.7666 14.1885 24.4517 14.21 24.0417L15.0259 8.47435C15.0473 8.06436 14.7324 7.71459 14.3224 7.6931ZM12.0893 0C12.5864 0 13.0506 0.248434 13.3263 0.662039L14.2062 1.9823H17.8407C18.8857 1.9823 19.7419 2.79096 19.8176 3.81666L19.823 3.9646H0C0 2.86981 0.887506 1.9823 1.9823 1.9823H5.61586L6.49669 0.662039C6.77243 0.248434 7.23663 0 7.73373 0H12.0893Z" fill="#FEFFFE"/>
</svg>
`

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

   return (
      <ActionContainer>
         {isPinned ? (
            <PinAction
               style={{ transform: [{ translateX: pinTransX }] }}
               onPress={onPressUnpin}
            >
               <SvgXml xml={unpinIco} />
               <ActionPinText>Unpin</ActionPinText>
            </PinAction>
         ) : (
            <PinAction
               style={{ transform: [{ translateX: pinTransX }] }}
               onPress={onPressPin}
            >
               <SvgXml xml={pinIco} />
               <ActionPinText>Pin</ActionPinText>
            </PinAction>
         )}

         <DeleteAction
            style={{ transform: [{ translateX: deleteTransX }] }}
            onPress={onPressDelete}
         >
            <SvgXml xml={deleteIco} />
            <ActionDeleteText>Delete</ActionDeleteText>
         </DeleteAction>
      </ActionContainer>
   )
}

export default RightActions
