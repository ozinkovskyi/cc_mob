import React from 'react'
import { IInterlocutorOption } from '../../../../../models/storeModels/IConveration'
import { useAppSelector } from '../../../../../hooks'
import {
   getOptionsList,
   selectConversationError,
} from '../../../../../store/slices/conversationSlice'
import FoundInterlocutorItem from '../FoundInterlocutorItem/FoundInterlocutorItem'
import { SCREENS_NAME } from '../../../../../../constants'
import { NavigationProp, useNavigation } from '@react-navigation/native'
import { RootStackParamList } from '../../../../../models/navigation'
import {
   ErrorText,
   InterlocutorsListContainer,
   InterlocutorsListTitle,
   InterlocutorsListWrapper,
   LinkText,
} from './styled'
import { useTranslation } from 'react-i18next'

const FoundInterlocutorsList = () => {
   const navigation = useNavigation<NavigationProp<RootStackParamList>>()
   const options = useAppSelector(getOptionsList)
   const error = useAppSelector(selectConversationError)
   const { t } = useTranslation()

   return (
      <InterlocutorsListWrapper>
         <InterlocutorsListTitle>
            {options.length}{' '}
            {options.length === 1
               ? t('screens.create_conversation.match_found')
               : t('screens.create_conversation.matches_found')}
         </InterlocutorsListTitle>
         <InterlocutorsListContainer>
            {options.map((conversation: IInterlocutorOption) => (
               <React.Fragment key={conversation.id}>
                  <FoundInterlocutorItem {...conversation} />
               </React.Fragment>
            ))}
         </InterlocutorsListContainer>
         {error && <ErrorText>{error}</ErrorText>}
         <LinkText
            onPress={() =>
               navigation.navigate(
                  SCREENS_NAME.CREATE_CONVERSATION_STEP_2_BY_NAME
               )
            }
         >
            {t('screens.create_conversation.didnt_find')}
         </LinkText>
      </InterlocutorsListWrapper>
   )
}

export default FoundInterlocutorsList
