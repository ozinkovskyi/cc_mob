import React from 'react'
import { GuidedTourContent2Container, MockMessageWrapper } from './styled'
import MessageContent from '../../../Message/components/MessageContent/MessageContent'

const GuidedTourContent2 = () => {
   const mockMsgList = [
      {
         id: '1a2b3c4d-5678-9abc-def0-1234567890ab',
         user_id: 'abc12345-def6-7890-gh12-ijklmno34567',
         conversation_id: '1234abcd-5678-ef90-1234-56789abcdef0',
         role: 'user',
         text: "Hello, I'm glad to communicate with you",
         createdAt: '2024-06-07T12:00:00.000Z',
         updatedAt: '2024-06-07T12:00:00.000Z',
      },
      {
         id: '2b3c4d5e-6789-abcd-ef01-2345678901bc',
         user_id: 'bcd23456-ef67-8901-gh23-ijklmn45678o',
         conversation_id: '2345bcde-6789-fg01-2345-67890bcdef12',
         role: 'assistant',
         text: "Hello there! It's a pleasure to meet you. How can I assist you today? How can I assist you today?",
         createdAt: '2024-06-07T12:05:00.000Z',
         updatedAt: '2024-06-07T12:05:00.000Z',
      },
      {
         id: '3c4d5e6f-7890-bcde-f012-3456789012cd',
         user_id: 'cde34567-fg78-9012-hi34-jklmno56789p',
         conversation_id: '3456cdef-7890-gh12-3456-78901cdef234',
         role: 'user',
         text: 'Tell me more about yourself. Tell me more about yourself.',
         createdAt: '2024-06-07T12:10:00.000Z',
         updatedAt: '2024-06-07T12:10:00.000Z',
      },
      {
         id: '4d5e6f70-8901-cdef-0123-4567890123de',
         user_id: 'def45678-gh89-0123-ij45-klmnop67890q',
         conversation_id: '4567def0-8901-hi23-4567-89012def3456',
         role: 'assistant',
         text: 'Well, where shall I begin? I am a man of many pae, allowing me to become soe else, to live countless livescreen. I am a ma, to live countless livescreen. What about you, my friend? ',
         createdAt: '2024-06-07T12:15:00.000Z',
         updatedAt: '2024-06-07T12:15:00.000Z',
      },
   ]

   return (
      <GuidedTourContent2Container>
         {mockMsgList.map((msg, i) => (
            <MockMessageWrapper key={i}>
               <MessageContent
                  onLongPress={() => null}
                  elevated={false}
                  role={msg.role}
                  text={msg.text}
                  date={msg.createdAt}
               />
            </MockMessageWrapper>
         ))}
      </GuidedTourContent2Container>
   )
}

export default GuidedTourContent2
