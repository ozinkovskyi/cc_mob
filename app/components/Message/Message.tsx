import React from 'react'
import styled from 'styled-components/native'
import theme from '../../../theme'
import { IMessage, Role } from '../../models/storeModels/IMessage'
import { Text, View } from 'react-native'
import { formattedDate } from '../../utils'

const MessageContainer = styled(View)<{ role: Role; shiftDate: boolean }>`
   max-width: 85%;
   align-self: ${({ role }) => (role === 'user' ? 'flex-end' : 'flex-start')};
   margin: 5px 10px;
   background-color: ${({ role }) =>
      role === 'user' ? theme.colors.accent : theme.colors.placeholder};
   padding: 10px;
   border-radius: 24px;
`

const MessageText = styled(Text)`
   ${theme.typography.body1};

   color: ${theme.colors.text};
`

const DateWrapper = styled(View)`
`
const DateText = styled(Text)`
   color: ${theme.colors.textSecondary};
   font-size: 12px;
   text-align: right;
`

const Message = ({
   id,
   user_id,
   conversation_id,
   text,
   createdAt: date,
   updatedAt,
   role,
}: IMessage) => {
   return (
      <MessageContainer role={role} shiftDate={true}>
         <MessageText>{text}</MessageText>
            <DateText>{formattedDate(date)}</DateText>
      </MessageContainer>
   )
}

export default Message
