import styled from 'styled-components/native'
import { Text, TouchableOpacity } from 'react-native'
import theme from '../../../../../../theme'

export const TagContainer = styled(TouchableOpacity)<{ isSelected: boolean }>`
   height: 40px;
   justify-content: center;
   align-items: center;
   border-radius: 24px;
   background: ${theme.colors.surface};
   background: ${({ isSelected }) =>
      isSelected ? theme.colors.accent : theme.colors.surface};
   align-self: flex-start;
   padding: 8px 16px;
`

export const TagText = styled(Text)`
   ${theme.typography.body5};
   ${theme.fonts.regular};
`
