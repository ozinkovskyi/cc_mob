import React, { useState } from 'react'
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
   const [isOpen, setIsOpen] = useState<boolean>(false)

   return (
      <StyledContainer>
         <Logo source={logo} style={{ width: 200, height: 22 }} />
         <Button
            title="Continue in with Apple"
            // onPress={() => appleLogin}
         />
         {isOpen ? (
            <>
               <Button
                  title="Continue in with Google"
                  // onPress={() => googleLogin)}
               />
               <Button
                  title="Continue in with Email"
                  onPress={() => navigation.navigate('Signup')}
               />
            </>
         ) : (
            <Button title="Other options" onPress={() => setIsOpen(true)} />
         )}
      </StyledContainer>
   )
}

export default HomeScreen
