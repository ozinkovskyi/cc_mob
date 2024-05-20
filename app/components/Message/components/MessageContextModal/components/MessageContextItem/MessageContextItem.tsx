import React from 'react'
import { SvgXml } from 'react-native-svg'
import { CONTEXT_MENU_LABELS } from '../../../../../../../constants'
import {
   MessageContextMenuItemContainer,
   MessageContextMenuItemText,
} from './styled'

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
