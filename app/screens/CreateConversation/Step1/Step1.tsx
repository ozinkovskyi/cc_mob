import React from 'react'
import { View } from 'react-native'
import styled from 'styled-components/native'
import theme from '../../../../theme'
import { Button, Text } from 'react-native-paper'
import { NavigationProp, useNavigation } from '@react-navigation/native'
import { SCREENS_NAME } from '../../../../constants'
import { RootStackParamList } from '../../../models/navigation'

const CreateConversationContainer = styled(View)`
   flex: 1;
   background-color: ${theme.colors.background};
   align-items: center;
   justify-content: flex-end;
   padding: 0 0 60px 0;
`

const CreateButton = styled(Button)`
   width: 100%;
   margin: 8px 0;
   background-color: ${theme.colors.accent};
   color: ${theme.colors.text};
   border-radius: 14px;
   height: 52px;
   align-items: center;
   justify-content: center;
`

const ButtonText = styled(Text)`
   width: 100%;
   ${theme.typography.body5};
   ${theme.fonts.bold};
`

const ContentCard = styled(View)`
   width: 85%;
   align-items: center;
   background-color: ${theme.colors.background};
   border-radius: 14px;
   margin: 0 0 145px 0;
`

const CreateButtonContainer = styled(View)`
   width: 100%;
   padding: 0 16px;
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

const Step1 = () => {
   const navigation = useNavigation<NavigationProp<RootStackParamList>>()

   return (
      <CreateConversationContainer>
         <ContentCard>
               <CreateConversationTitle variant="titleLarge">
                  Choose your interlocutor
               </CreateConversationTitle>
               <CreateConversationText variant="bodyMedium">
                  Choose search criteria: opt for 'Name' to search based on
                  individuals, or 'Activity' for those with notable
                  accomplishments or activity
               </CreateConversationText>
         </ContentCard>
         <CreateButtonContainer>
            <CreateButton
               mode={'contained-tonal'}
               onPress={() => {
                  navigation.navigate(
                     SCREENS_NAME.CREATE_CONVERSATION_STEP_2_BY_NAME
                  )
               }}
            >
               <ButtonText>Name Search</ButtonText>
            </CreateButton>
            <CreateButton mode={'contained-tonal'}>
               <ButtonText>Activity Search</ButtonText>
            </CreateButton>
         </CreateButtonContainer>
      </CreateConversationContainer>
   )
}

export default Step1
