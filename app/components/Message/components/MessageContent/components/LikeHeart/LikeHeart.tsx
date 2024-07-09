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
import { useTranslation } from 'react-i18next'
import Analytics from '../../../../../../utils/analitycs/AnalyticsService'
import { InteractionEvents } from '../../../../../../utils/analitycs/constants'
import { selectUser } from '../../../../../../store/slices/userSlice'
import { shallowEqual } from 'react-redux'

const LikeHeart = ({ messageId }) => {
   const likedMessages = useAppSelector(getLikedMessages)
   const user = useAppSelector(selectUser, shallowEqual)
   const dispatch = useAppDispatch()
   const { t } = useTranslation()

   const findLikedMessageIdByMessageId = (
      likedMsg: ILikedMessage[],
      id: string
   ): string | null => {
      if (!Array.isArray(likedMsg) || !id) {
         console.error(
            'Invalid input: likedMessages should be an array and messageId should be a non-empty string.'
         )
         return null
      }

      const message = likedMsg.find(msg => msg.message_id === id)

      if (!message) {
         console.warn(`Message with id ${id} not found.`)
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
            Analytics.track(InteractionEvents.CTA_TO_LIKED_DELETED, {
               user_id: user?.id,
               user_email: user?.email,
               user_is_activated: user?.isActivated,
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
            title: t('modals.delete_liked.title'),
            text: t('modals.delete_liked.subtitle'),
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
