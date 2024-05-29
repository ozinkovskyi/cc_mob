import React from 'react'
import { Dimensions } from 'react-native'
import SkeletonLoader from 'expo-skeleton-loader'
import theme from '../../../../theme'
import {
   MessageSkeletonContainer,
   MessageSkeletonItemContainer,
   MessagesSkeletonContainer,
} from './styled'

const heights = [58, 62, 34, 74, 34, 84, 62, 34, 44, 80]

const MessageSkeletonItem = ({ isLeftAligned, height }) => {
   const { width: screenWidth } = Dimensions.get('window')

   return (
      <MessageSkeletonContainer>
         <MessageSkeletonItemContainer
            style={{ alignSelf: isLeftAligned ? 'flex-start' : 'flex-end' }}
         >
            <SkeletonLoader
               boneColor={theme.colors.textSecondary}
               highlightColor={theme.colors.placeholder}
               duration={1000}
            >
               <SkeletonLoader.Container>
                  <SkeletonLoader.Item
                     style={{
                        width: screenWidth * 0.85,
                        height,
                        borderRadius: 14,
                     }}
                  />
               </SkeletonLoader.Container>
            </SkeletonLoader>
         </MessageSkeletonItemContainer>
      </MessageSkeletonContainer>
   )
}

const MessagesSkeleton = () => {
   return (
      <MessagesSkeletonContainer>
         {Array.from({ length: 10 }).map((_, index) => (
            <MessageSkeletonItem
               key={index}
               isLeftAligned={index % 2 === 1}
               height={heights[index]}
            />
         ))}
      </MessagesSkeletonContainer>
   )
}

export default MessagesSkeleton
