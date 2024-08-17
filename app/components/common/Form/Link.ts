import styled from 'styled-components/native'
import theme from '../../../../theme'
import { Dimensions, Text } from 'react-native'

const height = Dimensions.get('window').height

export const Link = styled(Text)`
   text-align: center;
   margin: ${height <= 812 ? '0 0 -4px 0' : '16px 0'};
   ${theme.typography.body5};
   ${theme.fonts.bold};
   color: ${theme.colors.textSecondary};
`

export const LinkText = styled(Text)`
   ${theme.fonts.bold};
`
