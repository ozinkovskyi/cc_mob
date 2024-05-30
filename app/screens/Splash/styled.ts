import { Image, ImageBackground, SafeAreaView } from 'react-native'
import styled from 'styled-components/native'
import theme from '../../../theme'

export const StyledContainer = styled(SafeAreaView)`
   flex: 1;
   background-color: ${theme.colors.background};
`

export const Logo = styled(Image)`
   height: 44px;
`

export const ImageContainer = styled(ImageBackground)`
   flex: 1;
   background-color: ${theme.colors.background};
   align-items: center;
   justify-content: center;
   gap: 16px;
`
