import React, { useState } from 'react'
import { Image, SafeAreaView, Text } from 'react-native'
import styled from 'styled-components/native'
import theme from '../../../theme'
import logo from '../../../assets/img/logo.png'
import SignBtn from '../../components/common/SignBtn'

const HomeContainer = styled(SafeAreaView)`
   flex: 1;
   background-color: ${theme.colors.background};
   align-items: center;
   justify-content: center;
`

const Logo = styled(Image)`
   margin-bottom: 148px;
`

export const HomeTitle = styled(Text)`
   text-align: center;
   ${theme.typography.headline1};
`
export const HomeSubtitle = styled(Text)`
    ${theme.fonts.bold};
`

export const HomeFooter = styled(Text)`
    ${theme.fonts.bold};
    ${theme.typography.body1};
   
`

const Home = ({ navigation }) => {
   const [isOpen, setIsOpen] = useState(false)

   const btnData = [
      {
         title: 'Continue in with Apple',
         icon: 'apple',
         onPress: () => {},
      },
      { title: 'Other options', icon: '', onPress: () => setIsOpen(true) },
      {
         title: 'Continue in with Google',
         icon: 'google',
         onPress: () => {},
      },
      {
         title: 'Continue in with Email',
         icon: 'email',
         onPress: () => navigation.navigate('Signup'),
      },
   ]

   return (
      <HomeContainer>
         <Logo source={logo} style={{ width: 200, height: 22 }} />
         <HomeTitle> The AI chathub for engagement with your idol</HomeTitle>
         <HomeSubtitle>
            Create account or log in with options below
         </HomeSubtitle>
         <SignBtn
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
                           <SignBtn
                              title={item.title}
                              icon={item.icon}
                              onPress={item.onPress}
                           />
                        </React.Fragment>
                     )
               )}
            </>
         ) : (
            <SignBtn
               title={btnData[1].title}
               icon={btnData[1].icon}
               onPress={btnData[1].onPress}
            />
         )}
         <HomeFooter>
            By signing up, you agree to our Terms of use and Privacy policy
         </HomeFooter>
      </HomeContainer>
   )
}

export default Home