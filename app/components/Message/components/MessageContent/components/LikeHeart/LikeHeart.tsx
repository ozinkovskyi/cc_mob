import React, { useRef } from 'react'
import { Animated, Easing, TouchableWithoutFeedback, View } from 'react-native'
import * as Haptics from 'expo-haptics'
import { SvgXml } from 'react-native-svg'
import { likedIco } from '../../../../../Svg/SvgIcons'
import { AnimatedLikedIconWrapper } from './styled'
import {
   fetchLikedMessages,
   getLikedMessages,
   removeLikedMessage,
} from '../../../../../../store/slices/likedSlice'
import { openModal } from '../../../../../../store/slices/modalSlice.ts'
import { ModalTypes } from '../../../../../../../constants'
import { useAppDispatch, useAppSelector } from '../../../../../../hooks'
import { ILikedMessage } from '../../../../../../models/storeModels/ILiked'

const LikeHeart = ({ messageId }) => {
   const likedMessages = useAppSelector(getLikedMessages)
   const dispatch = useAppDispatch()

   const findLikedMessageIdByMessageId = (
      likedMessages: ILikedMessage[],
      messageId: string
   ): string | null => {
      if (!Array.isArray(likedMessages) || !messageId) {
         console.error(
            'Invalid input: likedMessages should be an array and messageId should be a non-empty string.'
         )
         return null
      }

      const message = likedMessages.find(msg => msg.message_id === messageId)

      if (!message) {
         console.warn(`Message with id ${messageId} not found.`)
         return null
      }
      return message.id
   }

   const handleDeleteLiked = async () => {
      const likedId = findLikedMessageIdByMessageId(likedMessages, messageId)

      try {
         if (likedId) {
            await dispatch(removeLikedMessage(likedId)).then(() => {
               dispatch(fetchLikedMessages())
            })
         }
      } catch (error) {
         console.error('Error removing liked message:', error)
      }
   }
   const openDeleteModal = () => {
      dispatch(
         openModal({
            isVisible: true,
            type: ModalTypes.DELETE_LIKED_FROM_MESSAGE,
            onPress: handleDeleteLiked,
            title: 'Delete Liked',
            text: 'Are you sure you want to delete this message from the liked list?',
         })
      )
   }

   const scaleValue = useRef(new Animated.Value(1)).current

   const handleIconPress = async () => {
      openDeleteModal()
      Animated.sequence([
         Animated.timing(scaleValue, {
            toValue: 1.3,
            duration: 100,
            easing: Easing.inOut(Easing.ease),
            useNativeDriver: true,
         }),
         Animated.timing(scaleValue, {
            toValue: 1,
            duration: 100,
            easing: Easing.inOut(Easing.ease),
            useNativeDriver: true,
         }),
         Animated.timing(scaleValue, {
            toValue: 1.3,
            duration: 100,
            easing: Easing.inOut(Easing.ease),
            useNativeDriver: true,
         }),
         Animated.timing(scaleValue, {
            toValue: 1,
            duration: 100,
            easing: Easing.inOut(Easing.ease),
            useNativeDriver: true,
         }),
      ]).start()

      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium)
      await new Promise(resolve => setTimeout(resolve, 100))
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium)
   }

   const animatedStyle = {
      transform: [{ scale: scaleValue }],
   }
   return (
      <AnimatedLikedIconWrapper style={animatedStyle}>
         <TouchableWithoutFeedback onPress={handleIconPress}>
            <View>
               <SvgXml xml={likedIco} />
            </View>
         </TouchableWithoutFeedback>
      </AnimatedLikedIconWrapper>
   )
}

export default LikeHeart