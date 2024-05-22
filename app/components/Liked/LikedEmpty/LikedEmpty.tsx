import React from 'react'
import { LikedEmptyContainer, LikedEmptyText, LikedEmptyTitle } from './styled'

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
