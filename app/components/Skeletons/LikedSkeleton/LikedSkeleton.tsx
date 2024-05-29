import React from 'react'
import SkeletonLoader from 'expo-skeleton-loader'
import theme from '../../../../theme'
import { Dimensions } from 'react-native'

const { width: screenWidth } = Dimensions.get('window')

const LikedSkeleton = () => (
   <SkeletonLoader
      boneColor={theme.colors.textSecondary}
      highlightColor={theme.colors.placeholder}
      duration={1000}
   >
      <SkeletonLoader.Container style={{ gap: 16 }}>
         <SkeletonLoader.Item
            style={{ width: screenWidth - 32, height: 70, borderRadius: 14 }}
         />
         <SkeletonLoader.Item
            style={{ width: screenWidth - 32, height: 200, borderRadius: 14 }}
         />
         <SkeletonLoader.Item
            style={{ width: screenWidth - 32, height: 110, borderRadius: 14 }}
         />
         <SkeletonLoader.Item
            style={{ width: screenWidth - 32, height: 90, borderRadius: 14 }}
         />
         <SkeletonLoader.Item
            style={{ width: screenWidth - 32, height: 200, borderRadius: 14 }}
         />
      </SkeletonLoader.Container>
   </SkeletonLoader>
)

export default LikedSkeleton
