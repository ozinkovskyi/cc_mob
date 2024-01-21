import React from 'react'
import { View } from 'react-native'
import styled from 'styled-components/native'
import theme from '../../../theme'
import { Button, Card, Text } from 'react-native-paper'
import { useNavigation } from '@react-navigation/native'
import { SCREENS_NAME } from '../../../constants'

const CreateConversationContainer = styled(View)`
   flex: 1;
   background-color: ${theme.colors.background};
   align-items: center;
   justify-content: space-around;
`



 const CreateButton = styled(Button)`
    width: 100%;
    margin: 5px 0;
    background-color: ${theme.colors.accent};
    color: ${theme.colors.text};
    border-radius: 16px;
 `

 const ContentCard = styled(Card)`
    width: 85%;
    align-items: center;
    background-color: ${theme.colors.surface};
    border-radius: 24px;
 `

const CreateButtonContainer = styled(View)`
   width: 100%;
   padding: 0 10px;
   align-items: center;
`
const CreateConversationTitle = styled(Text)`
   ${theme.fonts.bold};
   text-align: center;
   margin: 0 0 24px 0;
`

const CreateConversationText = styled(Text)`
   ${theme.typography.body5};
   ${theme.fonts.semiBold};
   text-align: center;
`

const CreateConversation = () => {
   const navigation = useNavigation()

   return (
      <CreateConversationContainer>
         <ContentCard>
            <ContentCard.Content>
               <CreateConversationTitle variant="titleLarge">
                  Choose your interlocutor
               </CreateConversationTitle>
               <CreateConversationText variant="bodyMedium">
                  Choose search criteria: opt for 'Name' to search based on
                  individuals, or 'Activity' for those with notable
                  accomplishments or activity
               </CreateConversationText>
            </ContentCard.Content>
         </ContentCard>
         <CreateButtonContainer>
            <CreateButton
               mode={'contained'}
               onPress={() => {
                  console.log('test<<<')
                  navigation.navigate(
                     // @ts-ignore
                     SCREENS_NAME.CREATE_CONVERSATION.STEP_2.BY_NAME
                  )
               }
               }
            >
               Name Search
            </CreateButton>
            <CreateButton mode={'contained'}>Activity Search</CreateButton>
         </CreateButtonContainer>
      </CreateConversationContainer>
   )
}

export default CreateConversation
