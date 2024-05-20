import { Text, View } from 'react-native'
import styled from 'styled-components/native'
import theme from '../../../theme'

export const SettingsContainer = styled(View)`
   padding: 0 20px 20px 20px;
   flex: 1;
   background-color: ${theme.colors.background};
`

export const SettingsText = styled(Text)`
   ${theme.typography.headline1};
   ${theme.fonts.bold};
`
