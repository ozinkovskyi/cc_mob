import React, {
   memo,
   useCallback,
   useEffect,
   useMemo,
   useRef,
   useState,
} from 'react'
import { Checkbox, TouchableRipple } from 'react-native-paper'
import styled from 'styled-components/native'
import { Animated, View } from 'react-native'
import theme from '../../../../../../theme'
import { useAppDispatch, useAppSelector } from '../../../../../hooks'
import {
   addItemToSelectedConversationIds,
   getIsEdit,
   removeItemFromSelectedConversationIds,
} from '../../../../../store/slices/conversationSlice'
import * as Haptics from 'expo-haptics'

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

const LeftActions: React.FC<Props> = memo(
   ({ id }) => {
      const [checked, setChecked] = useState<boolean>(false)
      const isEdit = useAppSelector(getIsEdit)
      const translateX = useRef(new Animated.Value(-40)).current
      const dispatch = useAppDispatch()

      const handlePress = useCallback(() => {
         Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium)
         const newChecked = !checked
         setChecked(newChecked)
         if (newChecked) {
            dispatch(addItemToSelectedConversationIds(id))
         } else {
            dispatch(removeItemFromSelectedConversationIds(id))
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

      const containerStyle = useMemo(
         () => ({
            transform: [{ translateX }],
            position: isEdit ? 'relative' : 'absolute',
            top: isEdit ? 0 : 16,
         }),
         [translateX, isEdit]
      )

      return (
         <LeftActionsContainer style={containerStyle}>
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
   },
   (prevProps, nextProps) => prevProps.id === nextProps.id
)

export default LeftActions
