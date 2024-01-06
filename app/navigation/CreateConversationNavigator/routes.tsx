import { IRoute } from '../../models/navigation'
import { SCREENS_NAME } from '../../../constants'
import CreateConversation from '../../screens/CreateConversation/CreateConversation'
import theme from '../../../theme'
import BackButton from '../../components/Header/BackButton/BackButton'
import NameSearch from '../../screens/NameSearch/NameSearch'

export const routes: IRoute[] = [
   {
      name: SCREENS_NAME.CREATE_CONVERSATION,
      component: CreateConversation,
      options: {
         title: 'New Chat',
         headerStyle: {
            backgroundColor: theme.colors.surface,
         },
         headerTintColor: theme.colors.text,
         headerTitleStyle: {
            fontWeight: 'bold',
         },
         headerShadowVisible: false,
         headerLeft: () => <BackButton label={'Cancel'} />,
      },
   },
   {
      name: SCREENS_NAME.CREATE_CONVERSATION_BY_NAME_SEARCH,
      component: NameSearch,
      options: {
         title: 'Name Search',
         headerStyle: {
            backgroundColor: theme.colors.surface,
         },
         headerTintColor: theme.colors.text,
         headerTitleStyle: {
            fontWeight: 'bold',
         },
         headerShadowVisible: false,
         headerLeft: () => <BackButton label={'Back'} />,
      },
   },
]
