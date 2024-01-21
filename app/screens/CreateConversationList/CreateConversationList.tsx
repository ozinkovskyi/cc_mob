import React from 'react'
import theme from '../../../theme'
import { Text, View } from 'react-native'
import styled from 'styled-components/native'

const CreateConversationListContainer = styled(View)`
   flex: 1;
   background-color: ${theme.colors.background};
   align-items: center;
   justify-content: space-around;
`
const CreateConversationTitle = styled(Text)`
   ${theme.fonts.bold};
   text-align: center;
   margin: 0 0 24px 0;
`
const CreateConversationList = () => {
   return (
      <CreateConversationListContainer>
         <CreateConversationTitle>TEST</CreateConversationTitle>
      </CreateConversationListContainer>
   )
}

export default CreateConversationList
