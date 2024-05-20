import React from 'react'
import MessageContextMenuItem from '../MessageContextItem/MessageContextItem'
import MessageContent from '../../../MessageContent/MessageContent'
import * as Clipboard from 'expo-clipboard'
import Toast from 'react-native-toast-message'
import { useAppDispatch, useAppSelector } from '../../../../../../hooks'
import { openModal } from '../../../../../../store/slices/modalSlice.ts'
import {
   getSelectedMessage,
   removeMessage,
} from '../../../../../../store/slices/messageSlice'
import {
   addLikedMessage,
   fetchLikedMessages,
} from '../../../../../../store/slices/likedSlice'
import { getSelectedInterlocutorName } from '../../../../../../store/slices/conversationSlice'
import { CONTEXT_MENU_LABELS, ModalTypes } from '../../../../../../../constants'
import {
   ActiveMessageWrapper,
   BlurWrapper,
   Line,
   MessageContextMenuContainer,
   MessageContextWrapper,
} from './styled'
import { copyIco, deleteSmallIco, followIco } from '../../../../../Svg/SvgIcons'

const MessageContext = ({ onClose, style, messageProps }) => {
   const { isLiked, messageRef, messageStyle, ...props } = messageProps
   const {
      conversation_id,
      text,
      createdAt: messageCreatedAt,
      id: message_id,
   } = useAppSelector(getSelectedMessage) || {}
   const interlocutor_name = useAppSelector(getSelectedInterlocutorName)
   const dispatch = useAppDispatch()

   const handleCopy = () => {
      Clipboard.setStringAsync(props.text).then(() => {
         Toast.show({
            type: 'success',
            text1: 'Copied',
            position: 'bottom',
            visibilityTime: 1500,
         })
         onClose()
      })
   }

   const handleLike = () => {
      onClose()
      dispatch(
         addLikedMessage({
            conversation_id,
            message_id,
            interlocutor_name,
            text,
            messageCreatedAt,
         })
      ).then(() => dispatch(fetchLikedMessages()))
      Toast.show({
         type: 'success',
         text1: 'Forwarded to Liked',
         position: 'bottom',
         visibilityTime: 1000,
      })
   }

   const handleDeleteMessage = async () => {
      try {
         await dispatch(
            removeMessage({
               conversationId: conversation_id,
               messageId: message_id,
            })
         ).unwrap()
      } catch (error) {
         console.error('Error removing message:', error)
      }
   }

   const openDeleteModal = () => {
      dispatch(
         openModal({
            isVisible: true,
            type: ModalTypes.DELETE_MESSAGE,
            onPress: handleDeleteMessage,
         })
      )
      onClose()
   }

   const menuItems = [
      {
         label: CONTEXT_MENU_LABELS.LIKE,
         icon: followIco,
         onPress: handleLike,
      },
      { label: CONTEXT_MENU_LABELS.COPY, icon: copyIco, onPress: handleCopy },
      {
         label: CONTEXT_MENU_LABELS.DELETE,
         icon: deleteSmallIco,
         onPress: openDeleteModal,
      },
   ]

   return (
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
                  if (messageProps.role === 'user' && label === 'To liked') {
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
               <MessageContent {...props} isModal={true} />
            </ActiveMessageWrapper>
         </BlurWrapper>
      </MessageContextWrapper>
   )
}

export default MessageContext
