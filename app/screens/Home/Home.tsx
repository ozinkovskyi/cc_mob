import React, { useState } from 'react'
import { Image, Text, View } from 'react-native'
import styled from 'styled-components/native'
import theme from '../../../theme'
import logo from '../../assets/img/logo.png'
import Button from '../../components/common/Button'
import PrivacyPolicy from '../../components/PrivacyPolicy/PrivacyPolicy'
import { useAppSelector } from '../../hooks'
import { selectIsAuth } from '../../store/slices/userSlice'
import Main from '../Main/Main'
import { SCREENS_NAME } from '../../../constants'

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
`

export const HomeTitle = styled(Text)`
   width: 100%;
   text-align: center;
   ${theme.typography.headline1};
`
export const HomeSubtitle = styled(Text)`
   ${theme.fonts.bold};
   text-align: center;
`

const Home = ({ navigation }) => {
   const [isOpen, setIsOpen] = useState(false)
   const isAuth = useAppSelector(selectIsAuth)

   const btnData = [
      {
         title: 'Continue with Apple',
         icon: 'apple',
         onPress: () => {},
      },
      { title: 'Other options', icon: '', onPress: () => setIsOpen(true) },
      {
         title: 'Continue with Google',
         icon: 'google',
         onPress: () => {},
      },
      {
         title: 'Continue with Email',
         icon: 'email',
         onPress: () => navigation.navigate(SCREENS_NAME.SIGNUP),
      },
   ]

   if (isAuth) {
      return <Main />
   }

   return (
      <HomeContainer>
         <Logo source={logo} />
         <HomeTitle> The AI chathub for engagement with your idol</HomeTitle>
         <HomeContentContainer>
            <HomeSubtitle>
               Create account or log in with options below
            </HomeSubtitle>
            <Button
               title={btnData[0].title}
               icon={btnData[0].icon}
               onPress={btnData[0].onPress}
            />
            {isOpen ? (
               <>
                  {btnData.map(
                     (item, i) =>
                        i > 1 && (
                           <React.Fragment key={i}>
                              <Button
                                 title={item.title}
                                 icon={item.icon}
                                 onPress={item.onPress}
                              />
                           </React.Fragment>
                        )
                  )}
               </>
            ) : (
               <Button
                  title={btnData[1].title}
                  icon={btnData[1].icon}
                  onPress={btnData[1].onPress}
               />
            )}
            <PrivacyPolicy />
         </HomeContentContainer>
      </HomeContainer>
   )
}

export default Home
