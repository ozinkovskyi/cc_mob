import React, { useEffect, useState } from 'react'
import { KeyboardAvoidingView, ScrollView, View } from 'react-native'
import styled from 'styled-components/native'
import theme from '../../../theme'
import { IconButton, TextInput } from 'react-native-paper'
import { fetchMessages, selectMessages } from '../../store/slices/messageSlice'
import { useAppDispatch, useAppSelector } from '../../hooks'
import { RouteProp, useRoute } from '@react-navigation/native'
import { RootStackParamList } from '../../models/navigation'
import Message from '../../components/Message/Message'

const KeyboardAvoidingContainer = styled(KeyboardAvoidingView)`
   flex: 1;
`
export const MessageScrollContainer = styled(ScrollView)``

const ConversationContainer = styled(View)`
   flex: 1;
   background-color: ${theme.colors.background};
`

const BottomInputContainer = styled(View)`
    flex-direction: row;
    align-items: center;
    padding: 10px;
    background-color: ${theme.colors.surface};
`;

const MessageInput = styled(TextInput)`
   flex: 1;
   margin-right: 10px;
`

const BottomInputBar = ({ onSend }) => {
   const [message, setMessage] = useState('')

   const handleSend = () => {
      if (message.trim()) {
         onSend(message)
         setMessage('')
      }
   }

   return (
      <BottomInputContainer>
         <MessageInput
            mode="outlined"
            placeholder="Type a message"
            value={message}
            onChangeText={setMessage}
         />
         <IconButton icon="send" onPress={handleSend} />
      </BottomInputContainer>
   )
}

type ConversationScreenRouteProp = RouteProp<RootStackParamList, 'Conversation'>
const Conversation = () => {
   const {
      params: { conversationId },
   } = useRoute<ConversationScreenRouteProp>()
   const list = useAppSelector(selectMessages)
   const dispatch = useAppDispatch()
   const handleSendMessage = message => {
      console.log('Sending message:', message)
   }

   console.log(conversationId, 'conversationId<<')
   console.log(list, 'list<<<<MESSAGES')

   useEffect(() => {
      dispatch(fetchMessages(conversationId))
   }, [dispatch, conversationId])

   return (
      <KeyboardAvoidingContainer>
         <ConversationContainer>
            <MessageScrollContainer>
               {list.map((msg, i) => (
                  <Message key={i} {...msg} />
               ))}
            </MessageScrollContainer>
            <BottomInputBar onSend={handleSendMessage} />
         </ConversationContainer>
      </KeyboardAvoidingContainer>
   )
}

export default Conversation
