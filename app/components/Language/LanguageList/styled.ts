import styled from 'styled-components/native'
import { ScrollView, View } from 'react-native'
import theme from '../../../../theme'

export const LanguageListContainer = styled(ScrollView)`
   flex-grow: 0;
   border-radius: 14px;
   background: ${theme.colors.surface};
   margin: 16px 0;
`

export const LanguageLine = styled(View)`
   align-self: center;
   width: 90%;
   flex: 1;
   border-bottom-width: 1px;
   border-color: ${theme.colors.placeholder};
`
