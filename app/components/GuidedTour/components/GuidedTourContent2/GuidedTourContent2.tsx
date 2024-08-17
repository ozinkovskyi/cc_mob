import React from 'react'
import { GuidedTourContent2Container, MockMessageWrapper } from './styled'
import MessageContent from '../../../Message/components/MessageContent/MessageContent'
import { useTranslation } from 'react-i18next'

const GuidedTourContent2 = () => {
   const { t } = useTranslation()

   const mockMsgList = [
      {
         id: '1a2b3c4d-5678-9abc-def0-1234567890ab',
         user_id: 'abc12345-def6-7890-gh12-ijklmno34567',
         conversation_id: '1234abcd-5678-ef90-1234-56789abcdef0',
         role: 'assistant',
         text: t('screens.guided_tour.slice_2.messages.message_1.text'),
         createdAt: '2024-06-07T12:00:00.000Z',
         updatedAt: '2024-06-07T12:00:00.000Z',
      },
      {
         id: '2b3c4d5e-6789-abcd-ef01-2345678901bc',
         user_id: 'bcd23456-ef67-8901-gh23-ijklmn45678o',
         conversation_id: '2345bcde-6789-fg01-2345-67890bcdef12',
         role: 'user',
         text: t('screens.guided_tour.slice_2.messages.message_2.text'),
         createdAt: '2024-06-07T12:05:00.000Z',
         updatedAt: '2024-06-07T12:05:00.000Z',
      },
      {
         id: '3c4d5e6f-7890-bcde-f012-3456789012cd',
         user_id: 'cde34567-fg78-9012-hi34-jklmno56789p',
         conversation_id: '3456cdef-7890-gh12-3456-78901cdef234',
         role: 'assistant',
         text: t('screens.guided_tour.slice_2.messages.message_3.text'),
         createdAt: '2024-06-07T12:05:00.000Z',
         updatedAt: '2024-06-07T12:05:00.000Z',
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
