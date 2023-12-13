import React from 'react'
import { StatusBar } from 'expo-status-bar'
import { View } from 'react-native'
import { Provider as PaperProvider, Text } from 'react-native-paper'
import styled from 'styled-components/native'
import theme from './theme'

const StyledContainer = styled(View)`
   flex: 1;
   background-color: ${theme.colors.backdrop};
   align-items: center;
   justify-content: center;
`

const StyledText = styled(Text)`
   font-size: 20px;
   color: ${theme.colors.text};
`

export default function App() {
   return (
      <PaperProvider theme={theme}>
         <StyledContainer>
            <StyledText>BE CLOSER</StyledText>
            <StatusBar style="auto" />
         </StyledContainer>
      </PaperProvider>
   )
}
