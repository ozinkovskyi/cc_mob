import React from 'react'
import { Modal } from 'react-native'
import MessageContextMenuItem from '../../../../Message/components/MessageContextModal/components/MessageContextItem/MessageContextItem'
import { useAppDispatch, useAppSelector } from '../../../../../hooks'
import * as Clipboard from 'expo-clipboard'
import Toast from 'react-native-toast-message'
import LikedMessageContent from '../LikedMessageContent/LikedMessageContent'
import { ModalTypes, ROLES } from '../../../../../../constants'
import {
   ActiveMessageWrapper,
   BlurWrapper,
   Line,
   MessageContextMenuContainer,
   MessageContextWrapper,
} from './styled'
import { copyIco, deleteSmallIco } from '../../../../Svg/SvgIcons'
import {
   getSelectedLikedMessageId,
   removeLikedMessage,
} from '../../../../../store/slices/likedSlice'
import { openModal } from '../../../../../store/slices/modalSlice.ts'
import { useTranslation } from 'react-i18next'
import Analytics from '../../../../../utils/analitycs/AnalyticsService'
import { InteractionEvents } from '../../../../../utils/analitycs/constants'
import { selectUser } from '../../../../../store/slices/userSlice'

const LikedMessageContextModal = ({
   visible,
   onClose,
   style,
   messageProps,
}) => {
   const { messageRef, messageStyle, ...props } = messageProps
   const dispatch = useAppDispatch()
   const likedId = useAppSelector(getSelectedLikedMessageId)
   const user = useAppSelector(selectUser)
   const { t } = useTranslation()

   if (!visible) return null

   const handleCopy = () => {
      Analytics.track(InteractionEvents.CTA_LIKED_MESSAGE_COPIED, {
         user_id: user?.id,
         user_email: user?.email,
         user_is_activated: user?.isActivated,
      })
      Clipboard.setStringAsync(props.text).then(() => {
         Toast.show({
            type: 'success',
            text1: t('toast_messages.copied'),
            position: 'bottom',
            visibilityTime: 1000,
         })
         onClose()
      })
   }

   const handleDeleteLiked = async () => {
      try {
         if (likedId) {
            await dispatch(removeLikedMessage(likedId)).unwrap()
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
            type: ModalTypes.DELETE_LIKED,
            onPress: handleDeleteLiked,
         })
      )
      onClose()
   }

   const menuItems = [
      { label: t('common.copy'), icon: copyIco, onPress: handleCopy },
      {
         label: t('common.delete'),
         icon: deleteSmallIco,
         onPress: openDeleteModal,
      },
   ]

   return (
      <Modal
         transparent
         visible={visible}
         onRequestClose={onClose}
         animationType="none"
      >
         <MessageContextWrapper onPress={onClose}>
            <BlurWrapper
               blurType="light"
               blurAmount={10}
               reducedTransparencyFallbackColor="white"
            >
               <MessageContextMenuContainer
                  intensity={120}
                  blurAmount={10}
                  blurType="light"
                  style={style}
               >
                  {menuItems.map(({ label, icon, onPress }, index) => {
                     if (
                        messageProps.role === ROLES.USER &&
                        label === t('common.to_liked')
                     ) {
                        return null
                     }

                     return (
                        <React.Fragment key={index}>
                           <MessageContextMenuItem
                              label={label}
                              icon={icon}
                              onPress={onPress}
                           />
                           {index < menuItems.length - 1 && <Line />}
                        </React.Fragment>
                     )
                  })}
               </MessageContextMenuContainer>
               <ActiveMessageWrapper style={messageStyle}>
                  <LikedMessageContent {...props} />
               </ActiveMessageWrapper>
            </BlurWrapper>
         </MessageContextWrapper>
      </Modal>
   )
}

export default LikedMessageContextModal
