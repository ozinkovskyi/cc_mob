import { IRoute } from '../../models/navigation'
import { SCREENS_NAME } from '../../../constants'
import Step1 from '../../screens/CreateConversation/Step1/Step1'
import theme from '../../../theme'
import BackButton from '../../components/Header/BackButton/BackButton'
import NameSearch from '../../screens/CreateConversation/Step2/NameSearch/NameSearch'
import NextButton from '../../components/Header/NextButton/NextButton'
import Step3 from '../../screens/CreateConversation/Step3/Step3'

export const routes: IRoute[] = [
   {
      name: SCREENS_NAME.CREATE_CONVERSATION.STEP_1,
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
      component: Step3,
      options: {
         title: 'Found Results',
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
