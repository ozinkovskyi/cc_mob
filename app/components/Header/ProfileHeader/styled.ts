import styled from 'styled-components/native'
import { Animated, Text, View } from 'react-native'
import theme from '../../../../theme'

export const ProfileHeaderContainer = styled(View)`
   height: 102px;
   position: relative;
   align-items: flex-end;
   justify-content: space-between;
   padding: 12px 16px;
   background: ${theme.colors.background};
   flex-direction: row;
`

export const ProfileTitle = styled(Text)`
   ${theme.typography.body5};
   ${theme.fonts.bold};
`

export const AnimatedText = styled(Animated.Text)`
   ${theme.typography.body5};
   ${theme.fonts.medium};
   color: ${({ isDisabled }) =>
      isDisabled ? theme.colors.textSecondary : theme.colors.text};
`
