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
import { useTranslation } from 'react-i18next'

const GuidedTourFooter = ({ curPage }) => {
   const navigation = useNavigation<NavigationProp<RootStackParamList>>()
   const { t } = useTranslation()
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
                  <GetStartedBtnText>
                     {t('screens.guided_tour.btn')}
                  </GetStartedBtnText>
               </GlowEffect>
            </GetStartedBtn>
         ) : (
            <SkipBtn onPress={handlePress}>
               <SkipBtnText>{t('screens.guided_tour.skipBtn')}</SkipBtnText>
            </SkipBtn>
         )}
      </GuidedTourFooterContainer>
   )
}

export default GuidedTourFooter
