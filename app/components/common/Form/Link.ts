import styled from 'styled-components/native'
import theme from '../../../../theme'
import { Text } from 'react-native'

export const Link = styled(Text)`
   text-align: center;
   margin: 16px 0;
   ${theme.typography.body2};
   ${theme.fonts.bold};
   color: ${theme.colors.textSecondary};
`

export const LinkText = styled(Text)`
   ${theme.fonts.bold};
`
