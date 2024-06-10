import React from 'react'
import { IInterlocutorOption } from '../../../../../models/storeModels/IConveration'
import { NavigationProp, useNavigation } from '@react-navigation/native'
import { RootStackParamList } from '../../../../../models/navigation'
import {
   InterlocutorsListContainer,
   InterlocutorsListTitle,
   InterlocutorsListWrapper,
} from './styled'
import FoundInterlocutorItem from '../../../../CreateConversation/Step3/components/FoundInterlocutorItem/FoundInterlocutorItem'

const PreferenceInterlocutorsList = () => {
   const navigation = useNavigation<NavigationProp<RootStackParamList>>()
   // const options = useAppSelector(getOptionsList)
   const options = [
      {
         name: 'Тарантино',
         description:
            'Quentin Tarantino, an American filmmaker known for his unique style and iconic movies such as Pulp Fiction and Kill Bill.',
         id: 'quentinTarantino',
      },
      {
         name: 'Тарантино',
         description:
            'Quentin Tarantino, an American filmmaker known for his unique style and iconic movies such as Pulp Fiction and Kill Bill.',
         id: 'quentinTarantino2',
      },
      {
         name: 'Тарантино',
         description:
            'Quentin Tarantino, an American filmmaker known for his unique style and iconic movies such as Pulp Fiction and Kill Bill.',
         id: 'quentinTarantino434',
      },
      {
         name: 'Тарантино',
         description:
            'Quentin Tarantino, an American filmmaker known for his unique style and iconic movies such as Pulp Fiction and Kill Bill.',
         id: 'quentinTarantino4',
      },
      {
         name: 'Тарантино',
         description:
            'Quentin Tarantino, an American filmmaker known for his unique style and iconic movies such as Pulp Fiction and Kill Bill.',
         id: 'quentinTarantino4342',
      },
      {
         name: 'Тарантино',
         description:
            'Quentin Tarantino, an American filmmaker known for his unique style and iconic movies such as Pulp Fiction and Kill Bill.',
         id: 'quentinTarantino234234',
      },
   ]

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
         </InterlocutorsListContainer>
      </InterlocutorsListWrapper>
   )
}

export default PreferenceInterlocutorsList
