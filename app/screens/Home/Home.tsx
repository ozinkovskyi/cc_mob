import React, { useState } from 'react'
import { Image, Linking, Text, View } from 'react-native'
import styled from 'styled-components/native'
import theme from '../../../theme'
import logo from '../../../assets/img/logo.png'
import SignBtn from '../../components/common/SignBtn'

const HomeContainer = styled(View)`
   padding: 40px 20px;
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

export const HomeContentFooter = styled(View)``

export const HomeContentFooterText = styled(Text)`
   ${theme.typography.body2};
   ${theme.fonts.bold};
   color: ${theme.colors.textSecondary};
   text-align: center;
`

export const LinkText = styled(Text)`
   ${theme.fonts.bold};
   color: ${theme.colors.text};
`

const Home = ({ navigation }) => {
   const [isOpen, setIsOpen] = useState(false)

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
         onPress: () => navigation.navigate('Signup'),
      },
   ]

   const openURL = url => {
      Linking.canOpenURL(url).then(supported => {
         if (supported) {
            Linking.openURL(url).catch(e => console.error(e))
         } else {
            console.log("Don't know how to open URI: " + url)
         }
      })
   }

   return (
      <HomeContainer>
         <Logo source={logo} />
         <HomeTitle> The AI chathub for engagement with your idol</HomeTitle>
         <HomeContentContainer>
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
            <HomeContentFooter>
               <HomeContentFooterText>
                  By signing up, you agree to our{' '}
                  <LinkText
                     onPress={() =>
                        openURL('https://becloser.me/terms-and-conditions')
                     }
                  >
                     Terms of use
                  </LinkText>{' '}
                  and{' '}
                  <LinkText
                     onPress={() =>
                        openURL('https://becloser.me/privacy-policy')
                     }
                  >
                     Privacy policy
                  </LinkText>
               </HomeContentFooterText>
            </HomeContentFooter>
         </HomeContentContainer>
      </HomeContainer>
   )
}

export default Home