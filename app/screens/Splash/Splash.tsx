import React from 'react'
import { ActivityIndicator } from 'react-native'
import logo from '../../assets/img/logo.png'
import { ImageContainer, Logo, StyledContainer } from './styled'

const Splash = () => {
   return (
      <StyledContainer>
         <ImageContainer>
            <Logo source={logo} />
            <ActivityIndicator size="large" />
         </ImageContainer>
      </StyledContainer>
   )
}

export default Splash
