import React from 'react'
import theme from '../../../theme'
import styled from 'styled-components/native'
import { Text, View } from 'react-native'

const LikedEmptyContainer = styled(View)`
   flex: 1;
   flex-direction: column;
   align-items: center;
   justify-content: center;
   background-color: ${theme.colors.background};
`

const LikedEmptyTitle = styled(Text)`
   ${theme.typography.headline3};
   ${theme.fonts.bold};
   color: ${theme.colors.text};
   margin: 0 0 16px 0;
`

const LikedEmptyText = styled(Text)`
   ${theme.typography.body5};
   color: ${theme.colors.text};
   text-align: center;
   padding: 0 50px;
`
const LikedEmpty = () => {
   return (
      <LikedEmptyContainer>
         <LikedEmptyTitle>Currently empty here</LikedEmptyTitle>
         <LikedEmptyText>
            To add a message to Liked, simply press and hold on the message,
            then select 'To Liked' from the context menu
         </LikedEmptyText>
      </LikedEmptyContainer>
   )
}

export default LikedEmpty
