import styled from 'styled-components/native'
import { Animated, Dimensions, Text, View } from 'react-native'
import theme from '../../../../theme'

const screenWidth = Dimensions.get('window').width

export const ConversationDateWrapper = styled(Animated.View)`
   flex: 1;
   justify-content: center;
   align-items: center;
   position: absolute;
   top: 8px;
   left: ${({ wrapperWidth }) => `${screenWidth / 2 - wrapperWidth / 2}px`};
   z-index: 10;
`

export const ConversationDateContainer = styled(View)`
   background-color: ${theme.colors.surface};
   padding: 4px 8px;
   justify-content: center;
   align-items: center;
   gap: 10px;
   border-radius: 16px;
`

export const ConversationDateText = styled(Text)`
   color: ${theme.colors.text};
`
