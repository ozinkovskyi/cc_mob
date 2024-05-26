import theme from '../../../../theme'
import { Animated, Dimensions, Text, View } from 'react-native'
import styled from 'styled-components/native'

export const screenWidth = Dimensions.get('window').width

export const ReportBugHeaderContainer = styled(View)`
   height: 102px;
   position: relative;
   align-items: flex-end;
   justify-content: space-between;
   padding: 12px 16px;
   background: ${theme.colors.background};
   flex-direction: row;
`

export const ReportBugHeaderTitle = styled(Text)`
   ${theme.typography.body5};
   ${theme.fonts.bold};
`

export const AnimatedText = styled(Animated.Text)`
   ${theme.typography.body5};
   ${theme.fonts.medium};
   color: ${({ isDisabled }) =>
      isDisabled ? theme.colors.textSecondary : theme.colors.text};
`

export const ReportBugHeaderLine = styled(View)`
   position: absolute;
   top: 100%;
   width: ${screenWidth}px;
   border-bottom-width: 1px;
   border-color: ${theme.colors.surface};
`
