import React from 'react'
import { LanguageListItemContainer, LanguageListItemText } from './styled'

const LanguageListItem = ({ label, onPress }) => {
   return (
      <LanguageListItemContainer onPress={onPress}>
         <LanguageListItemText>{label}</LanguageListItemText>
      </LanguageListItemContainer>
   )
}

export default LanguageListItem
