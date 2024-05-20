import React from 'react'
import { NavigationProp, useNavigation } from '@react-navigation/native'
import { SCREENS_NAME } from '../../../../constants'
import { RootStackParamList } from '../../../models/navigation'
import {
   ButtonText,
   ContentCard,
   CreateButton,
   CreateButtonContainer,
   CreateConversationContainer,
   CreateConversationText,
   CreateConversationTitle,
} from './styled'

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
               individuals, or 'Activity' for those with notable accomplishments
               or activity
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
