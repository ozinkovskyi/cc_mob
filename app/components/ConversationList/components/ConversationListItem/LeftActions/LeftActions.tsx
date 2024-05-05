import React, { memo, useCallback, useEffect, useRef, useState } from 'react'
import { Checkbox, TouchableRipple } from 'react-native-paper'
import styled from 'styled-components/native'
import { Animated, View } from 'react-native'
import theme from '../../../../../../theme'
import { useAppDispatch, useAppSelector } from '../../../../../hooks'
import {
   addItemToSelectedConversationIds,
   getIsEdit,
   getSelectedConversationIds,
   removeItemFromSelectedConversationIds,
} from '../../../../../store/slices/conversationSlice'

const LeftActionsContainer = styled(
   Animated.createAnimatedComponent(TouchableRipple)
)`
   flex-direction: row;
   align-items: center;
   justify-content: center;
   padding: 0 0 0 4px;
   overflow: hidden;
`

const CheckboxWrapper = styled(View)`
   margin: 5px 0 0 0;
   border: ${({ checked }) =>
      checked ? 'transparent' : `1px solid ${theme.colors.secondary}`};
   border-radius: 50%;
   background-color: ${({ checked }) =>
      checked ? theme.colors.accent : 'transparent'};
`

interface Props {
   id: string
}

const LeftActions: React.FC<Props> = memo(({ id }) => {
   const [checked, setChecked] = useState<boolean>(false)
   const isEdit = useAppSelector(getIsEdit)
   const translateX = useRef(new Animated.Value(-40)).current
   const selectedConversationIds = useAppSelector(getSelectedConversationIds)
   const dispatch = useAppDispatch()

   console.log(selectedConversationIds, 'selectedConversationIds<<<')
   const handlePress = useCallback(() => {
      setChecked(prevChecked => !prevChecked)
      if (checked) {
         dispatch(removeItemFromSelectedConversationIds(id))
      } else {
         dispatch(addItemToSelectedConversationIds(id))
      }
   }, [checked, id, dispatch])

   useEffect(() => {
      Animated.timing(translateX, {
         toValue: isEdit ? 0 : -40,
         duration: 300,
         useNativeDriver: true,
      }).start()
   }, [isEdit, translateX])

   useEffect(() => {
      if (!isEdit) {
         setChecked(false)
      }
   }, [isEdit])

   return (
      <LeftActionsContainer
         style={{
            transform: [{ translateX }],
            position: isEdit ? 'relative' : 'absolute',
            top: isEdit ? 0 : 16,
         }}
      >
         <CheckboxWrapper
            checked={checked}
            style={{ transform: [{ scale: 0.7 }] }}
         >
            <Checkbox
               status={checked ? 'checked' : 'unchecked'}
               onPress={handlePress}
               color={theme.colors.background}
               uncheckedColor={theme.colors.background}
            />
         </CheckboxWrapper>
      </LeftActionsContainer>
   )
})

export default LeftActions
