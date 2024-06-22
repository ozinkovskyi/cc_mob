import React from 'react'
import { SvgXml } from 'react-native-svg'
import {
   MessageContextMenuItemContainer,
   MessageContextMenuItemText,
} from './styled'
import { useTranslation } from 'react-i18next'

const MessageContextMenuItem = ({ label, icon, onPress }) => {
   const { t } = useTranslation()
   const isDelete = label === t('common.delete')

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
