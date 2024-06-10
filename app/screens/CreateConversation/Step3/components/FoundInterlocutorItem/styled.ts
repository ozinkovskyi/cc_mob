import styled from 'styled-components/native'
import theme from '../../../../../../theme'
import { Text, TouchableOpacity, View } from 'react-native'

export const FoundInterlocutorContainer = styled(TouchableOpacity)`
   flex-direction: row;
   align-items: stretch;
   padding: 10px 0 0 0;
   background-color: ${({ isSelected }) =>
      isSelected ? theme.colors.surface : 'transparent'};
   border-radius: 14px;
   margin: 0 16px;
`

export const AvatarContainer = styled(View)`
   padding: 6px 0 0 0;
   margin-right: 10px;
`

export const FoundInterlocutorItemContent = styled(View)`
   flex: 1;
   ${({ isSelected }) =>
      !isSelected &&
      `
    border-bottom-width: 1px;
  `};
   border-color: ${theme.colors.surface};
   padding: 0 0 10px 0;
`

export const DescriptionContainer = styled(View)`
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
`
