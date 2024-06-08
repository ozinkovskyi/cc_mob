import React from 'react'
import GuidedTourDotPagination from '../GuidedTourDotPagination/GuidedTourDotPagination'
import {
   GetStartedBtn,
   GetStartedBtnText,
   GlowEffect,
   GuidedTourFooterContainer,
   SkipBtn,
   SkipBtnText,
} from './styled'
import { NavigationProp, useNavigation } from '@react-navigation/native'
import { RootStackParamList } from '../../../../models/navigation'
import { SCREENS_NAME } from '../../../../../constants'

const GuidedTourFooter = ({ curPage }) => {
   const navigation = useNavigation<NavigationProp<RootStackParamList>>()
   const isLastPage = curPage === 2

   const handlePress = () => {
      navigation.navigate(SCREENS_NAME.HOME)
   }

   return (
      <GuidedTourFooterContainer>
         <GuidedTourDotPagination curPage={curPage} />
         {isLastPage ? (
            <GetStartedBtn onPress={handlePress}>
               <GlowEffect>
                  <GetStartedBtnText>Get started</GetStartedBtnText>
               </GlowEffect>
            </GetStartedBtn>
         ) : (
            <SkipBtn onPress={handlePress}>
               <SkipBtnText>Skip</SkipBtnText>
            </SkipBtn>
         )}
      </GuidedTourFooterContainer>
   )
}

export default GuidedTourFooter
