import React, { useEffect, useRef, useState } from 'react'
import { IMessage } from '../../models/storeModels/IMessage'
import { Dimensions } from 'react-native'
import MessageContextModal from './components/MessageContextModal/MessageContextModal'
import * as Haptics from 'expo-haptics'
import MessageContent from './components/MessageContent/MessageContent'
import { useAppDispatch, useAppSelector } from '../../hooks'
import { selectMessage } from '../../store/slices/messageSlice'
import { getLikedMessageIds } from '../../store/slices/likedSlice'
import { ROLES } from '../../../constants'
import { MessageWrapper } from './styled'

interface Props {
   createScrollRef: any
   message: IMessage
   onLayout: any
}

const Message = ({ message, createScrollRef, onLayout }: Props) => {
   const { id, text, createdAt: date, role } = message
   const [menuVisible, setMenuVisible] = useState<boolean>(false)
   const [modalStyle, setModalStyle] = useState(null)
   const [messageModalStyle, setMessageModalStyle] = useState(null)
   const likedMessageIds = useAppSelector(getLikedMessageIds)
   const windowHeight = Dimensions.get('window').height
   const windowWidth = Dimensions.get('window').width
   const messageRef = useRef(null)
   const isLiked = likedMessageIds.includes(id)
   const scrollRef = createScrollRef(message.id)
   const dispatch = useAppDispatch()

   const toggleMenu = () => {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium)
      dispatch(selectMessage(message))
      setMenuVisible(!menuVisible)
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
                  role === ROLES.USER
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

   const messageProps = {
      onLongPress: toggleMenu,
      messageRef: messageRef,
      elevated: menuVisible,
      role: role,
      text: text,
      date: date,
      messageStyle: messageModalStyle,
      messageId: id,
      isLiked,
   }

   return (
      <MessageWrapper
         ref={scrollRef}
         onLayout={event => {
            const { y } = event.nativeEvent.layout
            onLayout(message.id, y) // Pass the y-coordinate back to the parent
         }}
      >
         <MessageContent {...messageProps} />
         <MessageContextModal
            visible={menuVisible}
            onClose={toggleMenu}
            style={modalStyle}
            messageProps={messageProps}
         />
      </MessageWrapper>
   )
}

export default Message
