import { Text, View } from 'react-native'
import styled from 'styled-components/native'
import theme from '../../../theme'

export const ConnectContainer = styled(View)`
   padding: 0 16px 32px 16px;
   flex: 1;
   background-color: ${theme.colors.background};
   justify-content: center;
`

export const ConnectTitle = styled(Text)`
   text-align: center;
   ${theme.typography.body5};
   ${theme.fonts.bold};
`

export const Row = styled(View)``
