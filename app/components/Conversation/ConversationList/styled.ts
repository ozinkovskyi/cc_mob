import ScrollView = Animated.ScrollView
import theme from '../../../../theme'
import styled from 'styled-components/native'
import { Animated, Text } from 'react-native'

export const ConversationListContainer = styled(ScrollView)``

export const SearchEmptyState = styled(Text)`
   padding: 8px 16px;
   ${theme.typography.body2};
`
