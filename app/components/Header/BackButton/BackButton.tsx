import React from 'react'
import { useNavigation } from '@react-navigation/native'
import { SvgXml } from 'react-native-svg'
import { arrowBackIco } from '../../Svg/SvgIcons'
import { BackButtonContainer, CancelButtonText } from './styled'

const BackButton = ({ label = '', isArrow = false }) => {
   const navigation = useNavigation()
   return (
      <BackButtonContainer onPress={() => navigation.goBack()}>
         {isArrow ? <SvgXml xml={arrowBackIco} /> : ''}
         <CancelButtonText>{label}</CancelButtonText>
      </BackButtonContainer>
   )
}

export default BackButton
