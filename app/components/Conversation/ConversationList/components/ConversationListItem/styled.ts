import styled from 'styled-components/native'
import { Animated, Text, View } from 'react-native'
import theme from '../../../../../../theme'
import { GestureHandlerRootView } from 'react-native-gesture-handler'

export const ConversationListItemContainer = styled(View)`
   flex-direction: row;
   align-items: stretch;
   padding: 10px 10px 0 10px;
`

export const ConversationListItemContent = styled(View)`
   flex: 1;
   border-bottom-width: 1px;
   min-height: 67px;
   border-color: ${theme.colors.surface};
   padding: 0 0 10px 0;
`

export const LastMessageContainer = styled(View)`
   flex-direction: row;
   align-items: center;
   justify-content: space-between;
`

export const MessageTitleText = styled(Text)`
   ${theme.typography.body5};
   ${theme.fonts.bold};
`

export const LastMessageText = styled(Text)`
   color: ${theme.colors.textSecondary};
   padding: ${({ isPinned }) => (isPinned ? '0 30px 0 0' : '0')};
`

export const LastMessageWrapper = styled(View)`
   position: relative;
   flex: 1;
   flex-direction: row;
`

export const PinWrapper = styled(View)`
   position: absolute;
   top: 2px;
   right: 0;
`

export const DateText = styled(Text)`
   color: ${theme.colors.textSecondary};
   font-size: 12px;
`

export const ConversationListItemWrapper = styled(GestureHandlerRootView)`
   flex: 1;
`

export const ConversationListItemAnimated = styled(Animated.View)`
   flex: 1;
   flex-direction: row;
`
