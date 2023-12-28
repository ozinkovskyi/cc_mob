import styled from 'styled-components/native'
import { Button } from 'react-native-paper'
import theme from '../../../theme'

export const SubmitBtn = styled(Button)`
   display: flex;
   align-items: center;
   border-radius: 24px;
   color: ${({ disabled }) =>
      disabled ? theme.colors.disabled : theme.colors.text};
   background-color: ${({ disabled }) =>
      disabled ? 'transparent' : theme.colors.textSecondary};
   padding: 0;
   border: ${({ disabled }) =>
      disabled ? '1px solid' + theme.colors.textSecondary : 'none'};
`
