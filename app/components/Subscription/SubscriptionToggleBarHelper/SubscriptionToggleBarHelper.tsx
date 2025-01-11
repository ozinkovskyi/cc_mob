import React from 'react'
import {
   SubscriptionToggleBarHelperContainer,
   ToggleHelperText,
} from './styled'
import { SvgXml } from 'react-native-svg'
import { starIco } from '../../Svg/SvgIcons'

const SubscriptionToggleBarHelper = () => {
   return (
      <SubscriptionToggleBarHelperContainer>
         <SvgXml xml={starIco} />
         <ToggleHelperText>Best Value</ToggleHelperText>
      </SubscriptionToggleBarHelperContainer>
   )
}

export default SubscriptionToggleBarHelper