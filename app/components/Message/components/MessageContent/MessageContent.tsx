import React from 'react'
import { Role, Text, TouchableWithoutFeedback, View } from 'react-native'
import { formattedDate } from '../../../../utils'
import theme from '../../../../../theme'
import styled from 'styled-components/native'
import { IMessageContentProps } from '../../Message'

const MessageContainer = styled(View)<{
   role: Role
   shiftDate: boolean
   elevated: boolean
}>`
   max-width: 85%;
   align-self: ${({ role }) => (role === 'user' ? 'flex-end' : 'flex-start')};
   margin: 5px 10px;
   background-color: ${({ role }) =>
      role === 'user' ? theme.colors.accent : theme.colors.surfaceSecondary};
   padding: 10px;
   border-radius: 24px;
`

const MessageText = styled(Text)`
   ${theme.typography.body1};
   color: ${theme.colors.text};
`

const DateText = styled(Text)`
   color: ${theme.colors.textSecondary};
   font-size: 12px;
   text-align: right;
`
const MessageContent: React.FC<IMessageContentProps> = ({
   onLongPress,
   messageRef,
   elevated,
   role,
   text,
   date,
}) => {
   return (
      <TouchableWithoutFeedback onLongPress={onLongPress}>
         <MessageContainer
            ref={messageRef}
            role={role}
            shiftDate={true}
            elevated={elevated}
         >
            <MessageText>{text}</MessageText>
            <DateText>{formattedDate(date)}</DateText>
         </MessageContainer>
      </TouchableWithoutFeedback>
   )
}

export default MessageContent
