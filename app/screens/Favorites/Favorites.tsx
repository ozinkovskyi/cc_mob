import React from 'react'
import { Text, View } from 'react-native'
import styled from 'styled-components/native'
import theme from '../../../theme'

const FavoritesContainer = styled(View)`
   padding: 0 20px 20px 20px;
   flex: 1;
   background-color: ${theme.colors.background};
`

const FavoritesText = styled(Text)`
    ${theme.typography.body1};
    ${theme.fonts.bold};
`
const Favorites = () => {
   return (
      <FavoritesContainer >
         <FavoritesText>Favorites</FavoritesText>
      </FavoritesContainer>
   )
}


export default Favorites;
