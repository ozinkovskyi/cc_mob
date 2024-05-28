import React from 'react'
import { routes } from './routes'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { SCREENS_NAME } from '../../../constants'

const Stack = createNativeStackNavigator()

const CreateConversationNavigator = () => {
   return (
      <Stack.Navigator
         initialRouteName={SCREENS_NAME.CREATE_CONVERSATION_STEP_2_BY_NAME}
      >
         {routes.map(route => (
            <Stack.Screen
               key={route.name}
               name={route.name}
               component={route.component}
               options={route.options}
            />
         ))}
      </Stack.Navigator>
   )
}

export default CreateConversationNavigator
