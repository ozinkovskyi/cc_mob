import styled from 'styled-components/native'
import { Animated, Dimensions, TextInput, View } from 'react-native'
import theme from '../../../../theme'

const screenWidth = Dimensions.get('window').width

export const Line = styled(View)`
   position: absolute;
   top: 0;
   width: ${screenWidth}px;
   border-bottom-width: 1px;
   border-color: ${theme.colors.surface};
`

export const Input = styled(Animated.createAnimatedComponent(TextInput))`
   flex: 1;
   min-height: 36px;
   max-height: 180px;
   border-radius: 18px;
   margin: ${({ isSend }) => (isSend ? '0' : '0 10px 0 0')};
   border: 1px solid ${theme.colors.surface};
   color: ${theme.colors.text};
   background: ${theme.colors.surface};
   padding: 4px 4px 4px 16px;
   ${theme.typography.body5};
   ${theme.fonts.regular};
`

export const ConversationInputContainer = styled(Animated.View)`
   flex-direction: row;
   align-items: flex-end;
   justify-content: center;
   padding: 10px 0 40px 10px;
   min-height: 85px;
   position: relative;
   background: ${theme.colors.background};
`

export const SendIconContainer = styled(Animated.View)`
   max-height: 36px;
   align-items: center;
   justify-content: center;
   display: ${({ isSend }) => (isSend ? 'flex' : 'none')};
`
