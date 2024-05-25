import { Text, View } from 'react-native'
import styled from 'styled-components/native'
import theme from '../../../theme'

export const SettingsContainer = styled(View)`
   padding: 0 16px 32px 16px;
   flex: 1;
   background-color: ${theme.colors.background};
   justify-content: space-between;
`

export const SettingsTitle = styled(Text)`
   ${theme.typography.headline1};
   ${theme.fonts.bold};
`

export const Row = styled(View)`
   
`