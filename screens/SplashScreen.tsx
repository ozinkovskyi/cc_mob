import React from 'react'
import {
   ActivityIndicator,
   Image,
   SafeAreaView,
   StyleSheet,
} from 'react-native'
import styled from 'styled-components/native'
import theme from '../theme'
import logo from '../assets/img/logo.png'

const StyledContainer = styled(SafeAreaView)`
   flex: 1;
   background-color: ${theme.colors.backdrop};
   align-items: center;
   justify-content: center;
`

const Logo = styled(Image)`
   margin: 0 0 48px 0;
`

const SplashScreen = () => {
   return (
      <StyledContainer>
         <Logo source={logo} style={{ width: 200, height: 22 }} />
         <ActivityIndicator size="large" />
      </StyledContainer>
   )
}

const styles = StyleSheet.create({
   container: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
   },
   text: {
      fontSize: 20,
      marginBottom: 20,
   },
})

export default SplashScreen
