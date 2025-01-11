import { Text, View } from 'react-native'
import styled from 'styled-components/native'
import theme from '../../../theme'

export const SubscriptionContainer = styled(View)`
   padding: 80px 16px 32px 16px;
   flex: 1;
   background-color: ${theme.colors.background};
`

export const SubscriptionTitle = styled(Text)`
   ${theme.typography.headline1};
   ${theme.fonts.bold};
`

export const Row = styled(View)``
