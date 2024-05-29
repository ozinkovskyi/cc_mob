import React from 'react'
import { Dimensions } from 'react-native'
import SkeletonLoader from 'expo-skeleton-loader'
import theme from '../../../../theme'
import { ChatsSkeletonContainer, ChatsSkeletonItemContainer } from './styled'

const ChatSkeletonItem = () => {
   const { width: screenWidth } = Dimensions.get('window')

   return (
      <ChatsSkeletonItemContainer>
         <SkeletonLoader
            boneColor={theme.colors.textSecondary}
            highlightColor={theme.colors.placeholder}
            duration={1000}
         >
            <SkeletonLoader.Container
               style={{ flexDirection: 'row', alignItems: 'center' }}
            >
               <SkeletonLoader.Item
                  style={{
                     width: 60,
                     height: 60,
                     borderRadius: 50,
                     marginRight: 8,
                  }}
               />
               <SkeletonLoader.Container
                  style={{
                     flex: 1,
                     borderBottomColor: theme.colors.surface,
                     borderBottomWidth: 1,
                     marginTop: 10,
                     paddingBottom: 10,
                  }}
               >
                  <SkeletonLoader.Container
                     style={{
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                        alignItems: 'flex-end',
                        marginBottom: 4,
                     }}
                  >
                     <SkeletonLoader.Item
                        style={{
                           width: screenWidth / 2,
                           height: 24,
                           borderRadius: 10,
                        }}
                     />
                     <SkeletonLoader.Item
                        style={{ width: 44, height: 18, borderRadius: 10 }}
                     />
                  </SkeletonLoader.Container>
                  <SkeletonLoader.Item
                     style={{
                        width: screenWidth - 100,
                        height: 21,
                        borderRadius: 10,
                     }}
                  />
               </SkeletonLoader.Container>
            </SkeletonLoader.Container>
         </SkeletonLoader>
      </ChatsSkeletonItemContainer>
   )
}

const ChatsSkeleton = () => {
   return (
      <ChatsSkeletonContainer>
         {Array.from({ length: 12 }).map((_, index) => (
            <ChatSkeletonItem key={index} />
         ))}
      </ChatsSkeletonContainer>
   )
}
export default ChatsSkeleton
