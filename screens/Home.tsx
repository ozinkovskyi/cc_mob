import React from 'react'
import { Button, Image, SafeAreaView } from 'react-native'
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

const HomeScreen = ({ navigation }) => {
   return (
      <StyledContainer>
         <Logo source={logo} style={{ width: 200, height: 22 }} />
         <Button
            title="Go to Details"
            onPress={() => navigation.navigate('Details')}
         />
      </StyledContainer>
   )
}

export default HomeScreen
