import styled from 'styled-components/native'
import { LinearGradient } from 'expo-linear-gradient'
import theme from '../../../../../../theme'
import { Animated, Text, TouchableWithoutFeedback, View } from 'react-native'

export const GradientBorder = styled(View)`
   flex: 1;
   position: relative;
   padding: 1px;
   border-radius: 20px;
   margin: 0 0 16px 0;
`

export const LikedMessageContainer = styled(View)`
   background-color: ${theme.colors.background};
   padding: 8px 16px;
   justify-content: center;
   border-radius: 18px;
   background: ${theme.colors.surface};
`

export const LikedMessageText = styled(Text)`
   ${theme.typography.body5};
   color: ${theme.colors.text};
`
export const LikedMessageNameText = styled(Text)`
   ${theme.typography.body6};
   color: ${theme.colors.textSecondary};
   text-align: right;
`

export const GradientOverlay = styled(LinearGradient)`
   position: absolute;
   top: 0;
   left: 0;
   right: 0;
   bottom: 0;
   border-radius: 20px;
`

export const LikedMessageWrapperAnimated = styled(Animated.View)`
   flex-direction: row;
`
export const LikedTouchableWithoutFeedback = styled(TouchableWithoutFeedback)``
