import React from 'react'
import logo from '../../assets/img/logo_beta.png'
import bgImg from '../../assets/img/bg1.png'
import PrivacyPolicy from '../../components/PrivacyPolicy/PrivacyPolicy'
import HomeButtons from './components/HomeButtons/HomeButtons'
import AnimatedHomeBtn from './components/AnimatedHomeBtn/AnimatedHomeBtn'
import {
   HomeContainer,
   HomeContentContainer,
   HomeSubtitle,
   HomeTitle,
   HomeTitleContainer,
   Logo,
} from './styled'
import { useTranslation } from 'react-i18next'

const Home = () => {
   const { t } = useTranslation()

   return (
      <HomeContainer source={bgImg}>
         <Logo source={logo} />
         <HomeTitleContainer>
            <HomeTitle>{t('home.title')}</HomeTitle>
            <AnimatedHomeBtn />
         </HomeTitleContainer>
         <HomeContentContainer>
            <HomeSubtitle>{t('home.subtitle')}</HomeSubtitle>
            <HomeButtons />
            <PrivacyPolicy />
         </HomeContentContainer>
      </HomeContainer>
   )
}

export default Home
