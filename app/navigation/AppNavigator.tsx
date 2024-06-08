import React from 'react'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { routes } from './routes'
import { SCREENS_NAME } from '../../constants'

const Stack = createNativeStackNavigator()

const AppNavigator: React.FC = () => {
   return (
      <Stack.Navigator initialRouteName={SCREENS_NAME.GUIDED_TOUR}>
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

export default AppNavigator
