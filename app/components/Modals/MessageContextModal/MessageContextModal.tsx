import React from 'react'
import { Modal } from 'react-native'
import MessageContext from './components/MessageContext/MessageContext'

const MessageContextModal = ({ visible, onClose, style, messageProps }) => {
   if (!visible) return null

   return (
      <Modal
         transparent
         visible={visible}
         onRequestClose={onClose}
         animationType="none"
      >
         <MessageContext
            onClose={onClose}
            style={style}
            messageProps={messageProps}
         />
      </Modal>
   )
}

export default MessageContextModal
