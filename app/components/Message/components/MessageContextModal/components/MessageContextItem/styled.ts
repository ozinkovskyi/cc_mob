import styled from 'styled-components/native'
import { Text, TouchableOpacity } from 'react-native'
import theme from '../../../../../../../theme'

export const MessageContextMenuItemContainer = styled(TouchableOpacity)`
   height: 40px;
   flex-direction: row;
   align-items: center;
   justify-content: space-between;
   padding: 8px 16px;
`
export const MessageContextMenuItemText = styled(Text)`
   ${theme.typography.body5};
   ${theme.fonts.medium};
   color: ${({ isDelete }) =>
      isDelete ? theme.colors.error : theme.colors.text};
`
