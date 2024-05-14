import React, { lazy, RefObject, useEffect, useRef, useState } from 'react'
import styled from 'styled-components/native'
import { IMessage } from '../../models/storeModels/IMessage'
import { Dimensions, View } from 'react-native'
import MessageContextModal from '../Modals/MessageContextModal/MessageContextModal'
import * as Haptics from 'expo-haptics'
import MessageContent from './components/MessageContent/MessageContent'
import {
   selectIsDeleteOpen,
   toggleMessageModal,
} from '../../store/slices/modalSlice.ts'
import { useAppDispatch, useAppSelector } from '../../hooks'
import { removeMessage } from '../../store/slices/messageSlice'

const LazyBaseDeleteModal = lazy(
   () => import('../Modals/BaseDeleteModal/BaseDeleteModal')
)
const MessageWrapper = styled(View)`
   position: relative;
   z-index: 0;
`

export interface IMessageContentProps {
   onLongPress: () => void
   messageRef?: RefObject<View>
   messageStyle?: object
   elevated: boolean
   role: string
   text: string
   date: string
}

const Message = ({
   id,
   user_id,
   conversation_id,
   text,
   createdAt: date,
   updatedAt,
   role,
}: IMessage) => {
   const [menuVisible, setMenuVisible] = useState<boolean>(false)
   const [modalStyle, setModalStyle] = useState(null)
   const [messageModalStyle, setMessageModalStyle] = useState(null)
   const windowHeight = Dimensions.get('window').height
   const windowWidth = Dimensions.get('window').width
   const messageRef = useRef(null)
   const isVisible = useAppSelector(selectIsDeleteOpen)
   const dispatch = useAppDispatch()
   const toggleMenu = () => {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium)
      setMenuVisible(!menuVisible)
   }

   const handleDeleteMessage = async () => {
      try {
         await dispatch(
            removeMessage({ conversationId: conversation_id, messageId: id })
         ).unwrap()
         dispatch(toggleMessageModal(false))
      } catch (error) {
         console.error('Error removing conversation:', error)
      }
   }

   useEffect(() => {
      if (menuVisible && messageRef.current) {
         messageRef.current.measure((x, y, width, height, pageX, pageY) => {
            const padding = 10
            const isTopHalf = padding + pageY + height / 2 < windowHeight / 2
            const modalContentHeight = 120
            const modalContentWidth = 250
            const isBigMessage = height >= windowHeight / 2 + 100
            const bottom = isBigMessage
               ? windowHeight / 2 - modalContentHeight - padding
               : windowHeight - pageY + padding

            const newModalStyle = {
               position: 'absolute',
               left:
                  role === 'user'
                     ? windowWidth - modalContentWidth - padding
                     : padding,
               right: 0,
               top: isTopHalf ? pageY + height + padding : undefined,
               bottom: isTopHalf ? undefined : bottom,
            }
            setModalStyle(newModalStyle)
         })
      }
   }, [menuVisible, role, windowHeight, windowWidth])

   useEffect(() => {
      if (menuVisible && messageRef.current) {
         messageRef.current.measure((x, y, width, height, pageX, pageY) => {
            const isTopHalf = pageY + height / 2 < windowHeight / 2
            const isBigMessage = height >= windowHeight / 2 + 100
            const bottom = isBigMessage
               ? windowHeight / 2
               : windowHeight - pageY - height - 5
            setMessageModalStyle({
               position: 'absolute',
               left: 0,
               right: 0,
               top: isTopHalf ? pageY - 5 : undefined,
               bottom: isTopHalf ? undefined : bottom,
            })
         })
      }
   }, [menuVisible, role, windowHeight, windowWidth])

   const messageProps: IMessageContentProps = {
      onLongPress: toggleMenu,
      messageRef: messageRef,
      elevated: menuVisible,
      role: role,
      text: text,
      date: date,
      messageStyle: messageModalStyle,
   }

   return (
      <MessageWrapper>
         <MessageContent {...messageProps} />
         <MessageContextModal
            visible={menuVisible}
            onClose={toggleMenu}
            style={modalStyle}
            messageProps={messageProps}
         />
         <LazyBaseDeleteModal
            onClose={() => dispatch(toggleMessageModal(false))}
            onPress={handleDeleteMessage}
            isVisible={isVisible}
         />
      </MessageWrapper>
   )
}

export default Message
