import styled from 'styled-components/native'
import theme from '../../../../theme'
import { Text, View } from 'react-native'

export const ErrorFormText = styled(Text)`
   color: ${theme.colors.error};
   margin: 0 0 6px 0;
`

export const WarningFormContainer = styled(View)`
   flex-direction: row;
   gap: 6px;
`

export const WarningFormText = styled(Text)`
   color: ${theme.colors.warning};
   margin: 0 0 6px 0;
`

export const UnderlinedWarningFormText = styled(Text)`
   color: ${theme.colors.warning};
   margin: 0 0 6px 0;
   text-decoration-line: underline;
`
