import styled from 'styled-components/native'
import { Text, TouchableOpacity } from 'react-native'
import theme from '../../../../theme'
import { SvgXml } from 'react-native-svg'

export const SettingsItemContainer = styled(TouchableOpacity)`
   padding: 12px 16px;
   min-height: 41px;
   flex-direction: row;
   justify-content: space-between;
   align-items: center;
`

export const SettingsItemText = styled(Text)`
   color: ${theme.colors.text};
   ${theme.typography.body5};
   ${theme.fonts.medium};
`

export const Arrow = styled(SvgXml)`
`