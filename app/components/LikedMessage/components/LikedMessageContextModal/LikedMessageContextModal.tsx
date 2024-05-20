import React from 'react'
import { Modal } from 'react-native'
import MessageContextMenuItem from '../../../Message/components/MessageContextModal/components/MessageContextItem/MessageContextItem'
import { useAppDispatch } from '../../../../hooks'
import * as Clipboard from 'expo-clipboard'
import Toast from 'react-native-toast-message'
import { toggleMessageModal } from '../../../../store/slices/modalSlice.ts'
import LikedMessageContent from '../LikedMessageContent/LikedMessageContent'
import { CONTEXT_MENU_LABELS, ROLES } from '../../../../../constants'
import {
   ActiveMessageWrapper,
   BlurWrapper,
   Line,
   MessageContextMenuContainer,
   MessageContextWrapper,
} from './styled'
import { copyIco, deleteSmallIco } from '../../../Svg/SvgIcons'

const LikedMessageContextModal = ({
   visible,
   onClose,
   style,
   messageProps,
}) => {
   const { messageRef, messageStyle, ...props } = messageProps
   const dispatch = useAppDispatch()

   if (!visible) return null

   const handleCopy = () => {
      Clipboard.setStringAsync(props.text).then(() => {
         Toast.show({
            type: 'success',
            text1: 'Copied',
            position: 'bottom',
            visibilityTime: 1000,
         })
         onClose()
      })
   }

   const menuItems = [
      { label: CONTEXT_MENU_LABELS.COPY, icon: copyIco, onPress: handleCopy },
      {
         label: CONTEXT_MENU_LABELS.DELETE,
         icon: deleteSmallIco,
         onPress: () => {
            onClose()
            dispatch(toggleMessageModal(true))
         },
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
                        label === CONTEXT_MENU_LABELS.LIKE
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
