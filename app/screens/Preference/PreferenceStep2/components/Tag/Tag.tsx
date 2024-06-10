import React from 'react'
import { TagContainer, TagText } from './styled'

const Tag = ({ label = '', isSelected, onPress }) => {
   return (
      <TagContainer onPress={onPress} isSelected={isSelected}>
         <TagText>{label}</TagText>
      </TagContainer>
   )
}

export default Tag