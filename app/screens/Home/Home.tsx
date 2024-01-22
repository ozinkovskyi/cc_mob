import React from 'react'
import { Image, Text, View } from 'react-native'
import styled from 'styled-components/native'
import theme from '../../../theme'
import logo from '../../assets/img/logo_beta.png'
import PrivacyPolicy from '../../components/PrivacyPolicy/PrivacyPolicy'
import { useAppSelector } from '../../hooks'
import { selectIsAuth } from '../../store/slices/userSlice'
import Main from '../Main/Main'
import HomeButtons from './components/HomeButtons/HomeButtons'

const HomeContainer = styled(View)`
   padding: 40px 20px 48px 20px;
   flex: 1;
   background-color: ${theme.colors.background};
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

export const HomeTitle = styled(Text)`
   width: 100%;
   ${theme.typography.headline3};
   ${theme.fonts.semiBold};
   color: ${theme.colors.textSecondary};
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
      <HomeContainer>
         <Logo source={logo} />
         <HomeTitle> The AI chathub for engagement with</HomeTitle>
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
