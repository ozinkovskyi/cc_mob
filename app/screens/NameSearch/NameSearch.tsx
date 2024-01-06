import React from 'react'
import { Text, View } from 'react-native'
import styled from 'styled-components/native'
import theme from '../../../theme'

const NameSearchContainer = styled(View)`
   flex: 1;
   background-color: ${theme.colors.background};
`

const NameSearchText = styled(Text)`
    ${theme.typography.body1};
    ${theme.fonts.bold};
    text-align: center;
    margin: 24px 0 0 0;
`
const NameSearch = () => {
   return (
      <NameSearchContainer>
         <NameSearchText>NameSearch</NameSearchText>
      </NameSearchContainer>
   )
}

export default NameSearch

