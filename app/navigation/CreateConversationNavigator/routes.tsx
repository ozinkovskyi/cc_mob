import { IRoute } from '../../models/navigation'
import { SCREENS_NAME } from '../../../constants'
import CreateConversation from '../../screens/CreateConversation/CreateConversation'
import theme from '../../../theme'
import BackButton from '../../components/Header/BackButton/BackButton'
import NameSearch from '../../screens/NameSearch/NameSearch'
import NextButton from '../../components/Header/NextButton/NextButton'
import CreateConversationList from '../../screens/CreateConversationList/CreateConversationList'

export const routes: IRoute[] = [
   {
      name: SCREENS_NAME.CREATE_CONVERSATION.STEP_1,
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
      name: SCREENS_NAME.CREATE_CONVERSATION.STEP_2.BY_NAME,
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
         headerRight: () => (
            <NextButton moveTo={SCREENS_NAME.CREATE_CONVERSATION.STEP_3} />
         ),
      },
   },
   {
      name: SCREENS_NAME.CREATE_CONVERSATION.STEP_3,
      component: CreateConversationList,
      options: {
         title: 'Result Conversation List',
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
