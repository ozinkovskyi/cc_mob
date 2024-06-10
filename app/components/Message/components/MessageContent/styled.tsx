import styled from 'styled-components/native'
import { Role, Text, TouchableWithoutFeedback, View } from 'react-native'
import { ROLES } from '../../../../../constants'
import theme from '../../../../../theme'

export const MessageContainer = styled(View)<{
   role: Role
   shiftDate: boolean
   elevated: boolean
}>`
   position: relative;
   max-width: 85%;
   align-self: ${({ role }) =>
      role === ROLES.USER ? 'flex-end' : 'flex-start'};
   margin: 5px 10px;
   background-color: ${({ role }) =>
      role === ROLES.USER
         ? theme.colors.accent
         : theme.colors.surfaceSecondary};
   padding: 6px 12px;
   border-radius: 24px;
   min-width: 48px;
`

export const MessageText = styled(Text)`
   ${theme.typography.body1};
   color: ${theme.colors.text};
`

export const DateText = styled(Text)`
   color: ${theme.colors.textSecondary};
   font-size: 12px;
   text-align: right;
   position: absolute;
   right: 16px;
   bottom: 8px;
`

export const MessageContentWrapper = styled(TouchableWithoutFeedback)``
