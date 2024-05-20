import styled from 'styled-components/native'
import { Image, ImageBackground, Text, View } from 'react-native'
import theme from '../../../theme'

export const HomeContainer = styled(ImageBackground)`
   background-color: ${theme.colors.background};
   padding: 40px 20px 48px 20px;
   flex: 1;
   align-items: center;
   justify-content: space-between;
`

export const HomeContentContainer = styled(View)`
   width: 100%;
   align-items: center;
`

export const Logo = styled(Image)`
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
