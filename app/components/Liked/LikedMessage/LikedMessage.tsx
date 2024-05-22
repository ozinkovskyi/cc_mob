import React, { useEffect, useRef, useState } from 'react'
import styled from 'styled-components/native'
import { Dimensions, View } from 'react-native'
import LikedMessageContent from './components/LikedMessageContent/LikedMessageContent'
import { useAppDispatch } from '../../../hooks'
import * as Haptics from 'expo-haptics'
import LikedMessageContextModal from './components/LikedMessageContextModal/LikedMessageContextModal'
import { selectLikedMessage } from '../../../store/slices/likedSlice'
import { ILikedMessage } from '../../../models/storeModels/ILiked'

const LikedMessageWrapper = styled(View)``

interface Props {
   message: ILikedMessage
   createScrollRef: any
}

const LikedMessage = ({ message, createScrollRef }) => {
   const { interlocutor_name, text, createdAt: date } = message
   const [menuVisible, setMenuVisible] = useState<boolean>(false)
   const [modalStyle, setModalStyle] = useState(null)
   const [messageModalStyle, setMessageModalStyle] = useState(null)
   const windowHeight = Dimensions.get('window').height
   const windowWidth = Dimensions.get('window').width
   const messageRef = useRef(null)
   const scrollRef = createScrollRef(message.id)
   const dispatch = useAppDispatch()

   const toggleMenu = () => {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium)
      dispatch(selectLikedMessage(message))
      setMenuVisible(!menuVisible)
   }

   useEffect(() => {
      if (menuVisible && messageRef.current) {
         messageRef.current.measure((x, y, width, height, pageX, pageY) => {
            const padding = 16
            const isTopHalf = padding + pageY + height / 2 < windowHeight / 2
            const modalContentWidth = 250
            const modalContentHeight = 80
            const isBigMessage = height >= windowHeight / 2 + 100
            const bottom = isBigMessage
               ? windowHeight / 2 - modalContentHeight - padding
               : windowHeight - pageY + padding
            const newModalStyle = {
               position: 'absolute',
               left: windowWidth - modalContentWidth - padding,
               right: 0,
               top: isTopHalf ? pageY + height + padding : undefined,
               bottom: isTopHalf ? undefined : bottom,
            }
            setModalStyle(newModalStyle)
         })
      }
   }, [menuVisible, windowHeight, windowWidth])

   useEffect(() => {
      if (menuVisible && messageRef.current) {
         messageRef.current.measure((x, y, width, height, pageX, pageY) => {
            const padding = 16
            const isTopHalf = pageY + height / 2 < windowHeight / 2
            const isBigMessage = height >= windowHeight / 2
            const bottom = isBigMessage
               ? windowHeight / 2 - padding
               : windowHeight - pageY - height - padding

            setMessageModalStyle({
               position: 'absolute',
               left: 0,
               right: 0,
               top: isTopHalf ? pageY : undefined,
               bottom: isTopHalf ? undefined : bottom,
            })
         })
      }
   }, [menuVisible, windowHeight, windowWidth])

   const messageProps = {
      onLongPress: toggleMenu,
      messageRef: messageRef,
      elevated: menuVisible,
      text: text,
      date: date,
      messageStyle: messageModalStyle,
      name: interlocutor_name,
   }

   return (
      <LikedMessageWrapper ref={scrollRef}>
         <LikedMessageContent {...messageProps} />
         <LikedMessageContextModal
            visible={menuVisible}
            onClose={toggleMenu}
            style={modalStyle}
            messageProps={messageProps}
         />
      </LikedMessageWrapper>
   )
}

export default LikedMessage
