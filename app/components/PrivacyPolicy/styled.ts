import { Text, View } from 'react-native'
import styled from 'styled-components/native'
import theme from '../../../theme'

export const PrivacyPolicyText = styled(Text)`
   ${theme.typography.body2};
   ${theme.fonts.medium};
   color: ${theme.colors.textSecondary};
   text-align: center;
`

export const LinkText = styled(Text)`
   color: ${theme.colors.text};
   ${theme.fonts.medium};
`
export const PrivacyPolicyContainer = styled(View)`
   margin: 12px 0 0 0;
   padding: 0 16px;
`
