import React from 'react'
import { ActivityIndicator } from 'react-native'
import logo from '../../assets/img/logo.png'
import { Logo, StyledContainer } from './styled'

const Splash = () => {
   return (
      <StyledContainer>
         <Logo source={logo} style={{ width: 200, height: 22 }} />
         <ActivityIndicator size="large" />
      </StyledContainer>
   )
}

export default Splash
