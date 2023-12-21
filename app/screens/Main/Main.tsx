import React from 'react'
import { SafeAreaView, Text } from 'react-native'
import styled from 'styled-components/native'
import theme from '../../../theme'

const StyledContainer = styled(SafeAreaView)`
   flex: 1;
   background-color: ${theme.colors.backdrop};
   align-items: center;
   justify-content: center;
`

const StyledText = styled(Text)`
   font-size: 20px;
   color: ${theme.colors.text};
`

const Main = () => {
   return (
      <StyledContainer>
         <StyledText>Main Screen. You are logged in</StyledText>
      </StyledContainer>
   )
}

export default Main
