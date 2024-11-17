import styled from 'styled-components/native'
import { LinearGradient } from 'expo-linear-gradient'
import { Text, View } from 'react-native'
import theme from '../../../../../../../theme'

export const GradientBorderContainer = styled(LinearGradient).attrs({
   colors: ['#6F7AA5', `${theme.colors.background}`],
   start: { x: 0, y: 0 },
   end: { x: 1.4, y: 0 },
})`
   margin: 4px;
   padding: 1px;
   border-radius: 24px;
   align-self: flex-start;
   opacity: 0.5;
`

export const InnerContainer = styled(View)`
   background-color: ${theme.colors.background};
   border-radius: 18px;
   height: 40px;
   justify-content: center;
   align-items: center;
   padding: 8px 16px;
`

export const PreferenceButtonText = styled(Text)`
   ${theme.typography.body5};
   ${theme.fonts.regular};
`
