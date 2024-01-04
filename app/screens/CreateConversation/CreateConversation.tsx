import React from 'react'
import { View } from 'react-native'
import styled from 'styled-components/native'
import theme from '../../../theme'
import { Button, Card, Text } from 'react-native-paper'

const CreateConversationContainer = styled(View)`
   flex: 1;
   background-color: ${theme.colors.background};
   align-items: center;
`

const CreateConversationText = styled(Text)`
   ${theme.typography.body1};
   ${theme.fonts.bold};
`

 const CreateButton = styled(Button)`
    width: 80%;
     margin: 5px 0;
     background-color: ${theme.colors.accent};
     color: ${theme.colors.text};
 `

const ContentCard = styled(Card)`

`

const CreateConversation = () => {
   return (
      <CreateConversationContainer>
         <CreateConversationText>TEST</CreateConversationText>
         <Card>
            <Card.Title title="Card Title" subtitle="Card Subtitle"  />
            <Card.Content>
               <Text variant="titleLarge">Card title</Text>
               <Text variant="bodyMedium">Card content</Text>
            </Card.Content>
         </Card>
         <CreateButton mode={'contained'}>Name Search</CreateButton>
         <CreateButton mode={'contained'}>Activity Search</CreateButton>
      </CreateConversationContainer>
   )
}

export default CreateConversation
