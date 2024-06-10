import { IRoute } from '../../models/navigation'
import { SCREENS_NAME } from '../../../constants'
import Step1 from '../../screens/CreateConversation/Step1/Step1'
import theme from '../../../theme'
import BackButton from '../../components/Header/BackButton/BackButton'
import NameSearch from '../../screens/CreateConversation/Step2/NameSearch/NameSearch'
import Step3 from '../../screens/CreateConversation/Step3/Step3'
import CreateConversationHeaderStep3 from '../../components/Header/CreateConversationHeader/CreateConversationHeaderStep3/CreateConversationHeaderStep3'
import CreateConversationHeaderStep2 from '../../components/Header/CreateConversationHeader/CreateConversationHeaderStep2/CreateConversationHeaderStep2'

export const routes: IRoute[] = [
   {
      name: SCREENS_NAME.CREATE_CONVERSATION_STEP_1,
      component: Step1,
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
         headerLeft: () => <BackButton label={'Back'} />,
      },
   },
   {
      name: SCREENS_NAME.CREATE_CONVERSATION_STEP_2_BY_NAME,
      component: NameSearch,
      options: {
         header: () => <CreateConversationHeaderStep2 />,
         title: '',
         headerStyle: {
            backgroundColor: theme.colors.surface,
         },
         headerTintColor: theme.colors.text,
         headerTitleStyle: {
            fontWeight: 'bold',
         },
         headerShadowVisible: false,
      },
   },
   {
      name: SCREENS_NAME.CREATE_CONVERSATION_STEP_3,
      component: Step3,
      options: {
         header: () => <CreateConversationHeaderStep3 />,
         title: '',
         headerStyle: {
            backgroundColor: theme.colors.surface,
         },
         headerTintColor: theme.colors.text,
         headerTitleStyle: {
            fontWeight: 'bold',
         },
         headerShadowVisible: false,
      },
   },
]
