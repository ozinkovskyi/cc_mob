import React from 'react'
import { Arrow, SettingsItemContainer, SettingsItemText } from './styled'
import { arrowNextIco } from '../../Svg/SvgIcons'

const SettingsItem = ({ label, onPress, isArrow = false }) => {
   return (
      <SettingsItemContainer onPress={onPress}>
         <SettingsItemText>{label}</SettingsItemText>
         {isArrow ? <Arrow xml={arrowNextIco} /> : null}
      </SettingsItemContainer>
   )
}

export default SettingsItem
