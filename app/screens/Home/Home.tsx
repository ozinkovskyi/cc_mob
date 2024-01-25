import React from 'react'
import { Image, ImageBackground, Text, View } from 'react-native'
import styled from 'styled-components/native'
import theme from '../../../theme'
import logo from '../../assets/img/logo_beta.png'
import bgImg from '../../assets/img/bg1.png'
import PrivacyPolicy from '../../components/PrivacyPolicy/PrivacyPolicy'
import { useAppSelector } from '../../hooks'
import { selectIsAuth } from '../../store/slices/userSlice'
import Main from '../Main/Main'
import HomeButtons from './components/HomeButtons/HomeButtons'
import AnimatedHomeBtn from './components/AnimatedHomeBtn/AnimatedHomeBtn'

const HomeContainer = styled(ImageBackground)`
   background-color: ${theme.colors.background};
   padding: 40px 20px 48px 20px;
   flex: 1;
   align-items: center;
   justify-content: space-between;
`

const HomeContentContainer = styled(View)`
   width: 100%;
   align-items: center;
`

const Logo = styled(Image)`
   margin: 44px 0 0 36px;
   width: 200px;
   height: 22px;
   object-fit: contain;
`

export const HomeTitleContainer = styled(View)`
   flex: 1;
   align-items: center;
   justify-content: flex-end;
   padding: 0 0 116px 0;
`

export const HomeTitle = styled(Text)`
    height: 30px;
    width: 100%;
    ${theme.typography.headline3};
    ${theme.fonts.semiBold};
    color: ${theme.colors.textSecondary};
    margin: 0 0 16px 0;
`

export const HomeSubtitle = styled(Text)`
   ${theme.fonts.bold};
   text-align: center;
`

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
