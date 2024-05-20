import { Image, SafeAreaView } from 'react-native'
import styled from 'styled-components/native'
import theme from '../../../theme'

export const StyledContainer = styled(SafeAreaView)`
   flex: 1;
   background-color: ${theme.colors.backdrop};
   align-items: center;
   justify-content: center;
`

export const Logo = styled(Image)`
   margin: 0 0 48px 0;
`
