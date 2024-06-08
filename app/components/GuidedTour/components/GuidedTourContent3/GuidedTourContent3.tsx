import React from 'react'
import { GuidedTourContent3Container, MockMessageWrapper } from './styled'
import LikedMessageContent from '../../../Liked/LikedMessage/components/LikedMessageContent/LikedMessageContent'

const GuidedTourContent3 = () => {
   const mockMsgList = [
      {
         id: '501629d7-5776-4e13-8e2a-1060be269977',
         user_id: 'c27e4746-ae97-48f9-a68b-66690910c043',
         conversation_id: '681cae46-5f32-4b88-922a-b2d35a0cd69b',
         interlocutor_name: 'Aristotle',
         message_id: 'msg-001',
         messageCreatedAt: '2024-06-07T20:06:41.000Z',
         text: 'He who cannot be a good follower cannot be a good leader',
         createdAt: '2024-06-07T20:06:41.000Z',
         updatedAt: '2024-06-07T20:06:41.000Z',
      },
      {
         id: '501629d7-5776-4e13-8e2a-1060be269978',
         user_id: 'c27e4746-ae97-48f9-a68b-66690910c043',
         conversation_id: '681cae46-5f32-4b88-922a-b2d35a0cd69c',
         interlocutor_name: 'Aristotle',
         message_id: 'msg-002',
         messageCreatedAt: '2024-06-07T20:07:41.000Z',
         text: 'He who cannot be a good follower cannot be a good leader. He who cannot be a good a good leader.He who cannot be a good follower cannot be a good leader',
         createdAt: '2024-06-07T20:07:41.000Z',
         updatedAt: '2024-06-07T20:07:41.000Z',
      },
      {
         id: '501629d7-5776-4e13-8e2a-1060be269979',
         user_id: 'c27e4746-ae97-48f9-a68b-66690910c043',
         conversation_id: '681cae46-5f32-4b88-922a-b2d35a0cd69d',
         interlocutor_name: 'Aristotle',
         message_id: 'msg-003',
         messageCreatedAt: '2024-06-07T20:08:41.000Z',
         text: 'He who cannot be a good follower cannot" "He who cannot be a good follower cannot " good follower cannot ',
         createdAt: '2024-06-07T20:08:41.000Z',
         updatedAt: '2024-06-07T20:08:41.000Z',
      },
   ]

   return (
      <GuidedTourContent3Container>
         {mockMsgList.map((msg, i) => (
            <MockMessageWrapper key={i}>
               <LikedMessageContent
                  onLongPress={() => null}
                  elevated={false}
                  text={msg.text}
                  messageRef={null}
                  name={msg.interlocutor_name}
                  id={msg.id}
               />
            </MockMessageWrapper>
         ))}
      </GuidedTourContent3Container>
   )
}

export default GuidedTourContent3
