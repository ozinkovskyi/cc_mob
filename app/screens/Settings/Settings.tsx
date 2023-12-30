import React from 'react'
import { Text, View } from 'react-native'
import styled from 'styled-components/native'
import theme from '../../../theme'

const SettingsContainer = styled(View)`
   padding: 0 20px 20px 20px;
   flex: 1;
   background-color: ${theme.colors.background};
`

const SettingsText = styled(Text)`
    ${theme.typography.body1};
    ${theme.fonts.bold};
`
const Settings = () => {
   return (
      <SettingsContainer >
         <SettingsText>Settings</SettingsText>
      </SettingsContainer>
   )
}


export default Settings;
