import React, {
   memo,
   useCallback,
   useEffect,
   useMemo,
   useRef,
   useState,
} from 'react'
import { Checkbox } from 'react-native-paper'
import { Animated } from 'react-native'
import * as Haptics from 'expo-haptics'
import { CheckboxWrapper, LikedLeftActionsContainer } from './styled'
import { useAppDispatch, useAppSelector } from '../../../../../hooks'
import { getIsEdit } from '../../../../../store/slices/conversationSlice'
import theme from '../../../../../../theme'
import {
   addItemToSelectedLikedMessageIds,
   removeItemFromSelectedLikedMessageIds,
} from '../../../../../store/slices/likedSlice'

interface Props {
   id: string
}

const LikedLeftActions: React.FC<Props> = memo(
   ({ id }) => {
      const [checked, setChecked] = useState<boolean>(false)
      const translateX = useRef(new Animated.Value(-40)).current
      const isEdit = useAppSelector(getIsEdit)
      const dispatch = useAppDispatch()

      const handlePress = useCallback(() => {
         Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium)
         const newChecked = !checked
         setChecked(newChecked)
         if (newChecked) {
            dispatch(addItemToSelectedLikedMessageIds(id))
         } else {
            dispatch(removeItemFromSelectedLikedMessageIds(id))
         }
      }, [checked, id, dispatch])

      useEffect(() => {
         Animated.timing(translateX, {
            toValue: isEdit ? 0 : -60,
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

      if (!isEdit) {
         return null
      }

      return (
         <LikedLeftActionsContainer style={containerStyle}>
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
         </LikedLeftActionsContainer>
      )
   },
   (prevProps, nextProps) => prevProps.id === nextProps.id
)

export default LikedLeftActions
