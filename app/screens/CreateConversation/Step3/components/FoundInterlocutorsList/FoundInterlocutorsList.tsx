import React from 'react'
import styled from 'styled-components/native'
import { Animated, Text, View } from 'react-native'
import { IInterlocutorOption } from '../../../../../models/storeModels/IConveration'
import { useAppSelector } from '../../../../../hooks'
import { getOptionsList } from '../../../../../store/slices/conversationSlice'
import FoundInterlocutorItem from '../FoundInterlocutorItem/FoundInterlocutorItem'
import theme from '../../../../../../theme'
import { SCREENS_NAME } from '../../../../../../constants'
import { NavigationProp, useNavigation } from '@react-navigation/native'
import { RootStackParamList } from '../../../../../models/navigation'
import ScrollView = Animated.ScrollView

export const InterlocutorsListWrapper = styled(View)`
   width: 100%;
`
export const InterlocutorsListContainer = styled(ScrollView)`
   width: 100%;
   max-height: 235px;
`

export const InterlocutorsListTitle = styled(Text)`
   padding: 0 0 10px 10px;
   ${theme.typography.body2};
   ${theme.fonts.bold};
   color: ${theme.colors.textSecondary};
`

export const LinkText = styled(Text)`
   padding: 10px 0 0 10px;
   ${theme.typography.body2};
   ${theme.fonts.bold};
   color: ${theme.colors.accent};
`

const FoundInterlocutorsList = () => {
   const navigation = useNavigation<NavigationProp<RootStackParamList>>()
   const options = useAppSelector(getOptionsList)

   return (
      <InterlocutorsListWrapper>
         <InterlocutorsListTitle>
            {options.length}{' '}
            {options.length === 1 ? 'match found' : 'matches found'}
         </InterlocutorsListTitle>
         <InterlocutorsListContainer>
            {options.map((conversation: IInterlocutorOption) => (
               <FoundInterlocutorItem key={conversation.id} {...conversation} />
            ))}
            {options.map((conversation: IInterlocutorOption) => (
               <FoundInterlocutorItem key={conversation.id} {...conversation} />
            ))}
            {options.map((conversation: IInterlocutorOption) => (
               <FoundInterlocutorItem key={conversation.id} {...conversation} />
            ))}
            {options.map((conversation: IInterlocutorOption) => (
               <FoundInterlocutorItem key={conversation.id} {...conversation} />
            ))}
            {options.map((conversation: IInterlocutorOption) => (
               <FoundInterlocutorItem key={conversation.id} {...conversation} />
            ))}
            {options.map((conversation: IInterlocutorOption) => (
               <FoundInterlocutorItem key={conversation.id} {...conversation} />
            ))}
         </InterlocutorsListContainer>
         <LinkText
            onPress={() => navigation.navigate(SCREENS_NAME.CREATE_CONVERSATION_STEP_1)
            }
         >
            Didn’t find your conversation partner?
         </LinkText>
      </InterlocutorsListWrapper>
   )
}

export default FoundInterlocutorsList
