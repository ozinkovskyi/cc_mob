import React, { useEffect, useRef } from 'react'
import { Animated } from 'react-native'
import {
   GradientBorder,
   GradientOverlay,
   LikedMessageContainer,
   LikedMessageNameText,
   LikedMessageText,
   LikedMessageWrapperAnimated,
   LikedTouchableWithoutFeedback,
} from './styled'
import { useAppSelector } from '../../../../../hooks'
import { getSearchText } from '../../../../../store/slices/searchSlice'
import { highlightSearchText } from '../../../../../utils/highlightSearchText'
import { getIsEdit } from '../../../../../store/slices/conversationSlice'
import LikedLeftActions from '../LikedLeftActions/LikedLeftActions'

const LikedMessageContent = ({
   onLongPress,
   elevated,
   text,
   messageRef,
   name,
   id,
}) => {
   const searchText = useAppSelector(getSearchText)
   const isEdit = useAppSelector(getIsEdit)
   const scaleAnim = useRef(new Animated.Value(1)).current

   useEffect(() => {
      Animated.spring(scaleAnim, {
         toValue: isEdit ? 0.96 : 1,
         useNativeDriver: true,
      }).start()
   }, [isEdit, scaleAnim])

   return (
      <LikedMessageWrapperAnimated
         style={{
            transform: [{ scale: scaleAnim }],
         }}
      >
         <LikedLeftActions id={id} />
         <LikedTouchableWithoutFeedback onLongPress={onLongPress}>
            <GradientBorder>
               <GradientOverlay
                  colors={['#D7D3F9', '#8B91CD', '#818EC2', '#4C5578']}
                  start={[0, 1]}
                  end={[1, 0]}
               />
               <LikedMessageContainer
                  shiftDate={true}
                  elevated={elevated}
                  ref={messageRef}
               >
                  <LikedMessageText>
                     "
                     {searchText ? highlightSearchText(text, searchText) : text}
                     "
                  </LikedMessageText>
                  <LikedMessageNameText>{name}</LikedMessageNameText>
               </LikedMessageContainer>
            </GradientBorder>
         </LikedTouchableWithoutFeedback>
      </LikedMessageWrapperAnimated>
   )
}

export default LikedMessageContent
