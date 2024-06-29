import React, { useState } from 'react'
import { Dimensions } from 'react-native'
import Carousel from 'react-native-reanimated-carousel'
import GuidedTourSlide from './components/GuidedTourSlide/GuidedTourSlide'

import { GuidedTourCarouselContainer, Logo } from './styled'
import GuidedTourContent1 from './components/GuidedTourContent1/GuidedTourContent1'
import GuidedTourContent2 from './components/GuidedTourContent2/GuidedTourContent2'
import GuidedTourContent3 from './components/GuidedTourContent3/GuidedTourContent3'
import logo from '../../assets/img/logo.png'
import GuidedTourFooter from './components/GuidedTourFooter/GuidedTourFooter'
import { useTranslation } from 'react-i18next'

const GuidedTourCarousel = () => {
   const [curPage, setCurPage] = useState(0)
   const { width } = Dimensions.get('window')
   const { t } = useTranslation()

   const data = [
      <GuidedTourSlide
         key="1"
         title={t('screens.guided_tour.slice_1.title')}
         text={t('screens.guided_tour.slice_1.text')}
         content={<GuidedTourContent1 />}
      />,
      <GuidedTourSlide
         key="2"
         title={t('screens.guided_tour.slice_2.title')}
         text={t('screens.guided_tour.slice_2.text')}
         content={<GuidedTourContent2 />}
      />,
      <GuidedTourSlide
         key="3"
         title={t('screens.guided_tour.slice_3.title')}
         text={t('screens.guided_tour.slice_3.text')}
         content={<GuidedTourContent3 />}
      />,
   ]

   return (
      <GuidedTourCarouselContainer>
         <Logo source={logo} />
         <Carousel
            loop={false}
            width={width}
            data={data}
            renderItem={({ item }) => item}
            scrollAnimationDuration={500}
            onScrollEnd={index => setCurPage(index)}
         />
         <GuidedTourFooter curPage={curPage} />
      </GuidedTourCarouselContainer>
   )
}

export default GuidedTourCarousel
