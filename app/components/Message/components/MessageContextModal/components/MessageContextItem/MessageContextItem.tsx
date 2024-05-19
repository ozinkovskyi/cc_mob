import { Text, TouchableOpacity } from 'react-native'
import React from 'react'
import styled from 'styled-components/native'
import theme from '../../../../../../../theme'
import { SvgXml } from 'react-native-svg'
import { CONTEXT_MENU_LABELS } from '../../../../../../../constants'

const MessageContextMenuItemContainer = styled(TouchableOpacity)`
   height: 40px;
   flex-direction: row;
   align-items: center;
   justify-content: space-between;
   padding: 8px 16px;
`
const MessageContextMenuItemText = styled(Text)`
   ${theme.typography.body5};
   ${theme.fonts.medium};
   color: ${({ isDelete }) =>
      isDelete ? theme.colors.error : theme.colors.text};
`

const MessageContextMenuItem = ({ label, icon, onPress }) => {
   const isDelete =
      label === CONTEXT_MENU_LABELS.DELETE ||
      label === CONTEXT_MENU_LABELS.REMOVE_LIKE

   return (
      <MessageContextMenuItemContainer onPress={onPress}>
         <MessageContextMenuItemText isDelete={isDelete}>
            {label}
         </MessageContextMenuItemText>
         <SvgXml xml={icon} />
      </MessageContextMenuItemContainer>
   )
}

export default MessageContextMenuItem
