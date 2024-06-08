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

const GuidedTourCarousel = () => {
   const [curPage, setCurPage] = useState(0)
   const { width } = Dimensions.get('window')

   const data = [
      <GuidedTourSlide
         key="1"
         title={'Welcome to \nBe Closer'}
         text={
            'Select your preferred celebrity for immersive conversations, authentically simulated by artificial intelligence'
         }
         content={<GuidedTourContent1 />}
      />,
      <GuidedTourSlide
         key="2"
         title={'Conversations that truly interest you'}
         text={
            'Dive into captivating discussions tailored to your interests. Explore topics that truly intrigue, inspire, and enrich your experience'
         }
         content={<GuidedTourContent2 />}
      />,
      <GuidedTourSlide
         key="3"
         title={'Important Quotes Just for You'}
         text={
            'Save valuable messages in Favorites during your conversations with the famous personality for easy access later'
         }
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
