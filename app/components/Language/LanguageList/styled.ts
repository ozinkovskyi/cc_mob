import styled from 'styled-components/native'
import { ScrollView, View } from 'react-native'
import theme from '../../../../theme'

export const LanguageListContainer = styled(ScrollView)`
   border-radius: 14px;
   background: ${theme.colors.surface};
   padding: 6px 0;
   margin: 16px 0 16px 0;
`

export const LanguageLine = styled(View)`
   align-self: center;
   width: 90%;
   flex: 1;
   border-bottom-width: 1px;
   border-color: ${theme.colors.placeholder};
`
