import React from 'react'
import logo from '../../assets/img/logo_beta.png'
import bgImg from '../../assets/img/bg1.png'
import PrivacyPolicy from '../../components/PrivacyPolicy/PrivacyPolicy'
import { useAppSelector } from '../../hooks'
import { selectIsAuth } from '../../store/slices/userSlice'
import Main from '../Main/Main'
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

const Home = () => {
   const isAuth = useAppSelector(selectIsAuth)
   if (isAuth) {
      return <Main />
   }

   return (
      <HomeContainer source={bgImg}>
         <Logo source={logo} />
         <HomeTitleContainer>
            <HomeTitle> The AI chathub for engagement with</HomeTitle>
            <AnimatedHomeBtn />
         </HomeTitleContainer>
         <HomeContentContainer>
            <HomeSubtitle>
               Create account or log in with options below
            </HomeSubtitle>
            <HomeButtons />
            <PrivacyPolicy />
         </HomeContentContainer>
      </HomeContainer>
   )
}

export default Home
