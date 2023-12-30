import React from 'react'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { Icon, IconButton } from 'react-native-paper'
import { SCREENS_NAME } from '../../../constants'
import theme from '../../../theme'
import Favorites from '../../screens/Favorites/Favorites'
import Settings from '../../screens/Settings/Settings'
import Chats from '../../screens/Chats/Chats'
import { ITab } from '../../models/navigation'
import { BlurView } from 'expo-blur'
import styled from 'styled-components/native'

const Tab = createBottomTabNavigator()

const tabScreens: ITab[] = [
   {
      name: SCREENS_NAME.FAVOURITES,
      component: Favorites,
      options: {
         headerBlurEffect: 'dark', // use 'light', 'dark' or 'extraLight'.  iOS only
         title: 'Favorites',
         headerStyle: {
            backgroundColor: theme.colors.surface,
         },
         headerTintColor: theme.colors.text,
         headerTitleStyle: {
            fontWeight: 'bold',
         },
      },
   },
   {
      name: SCREENS_NAME.CHATS,
      component: Chats,
      options: {
         title: 'Chats',
         headerStyle: {
            backgroundColor: theme.colors.surface,
         },
         headerTintColor: theme.colors.text,
         headerTitleStyle: {
            fontWeight: 'bold',
         },
         headerRight: () => (
            <IconButton
               icon="chat-plus-outline"
               // icon="square-edit-outline"
               size={24}
               iconColor={theme.colors.text}
            />
         ),
      },
   },
   {
      name: SCREENS_NAME.SETTINGS,
      component: Settings,
      options: {
         title: 'Settings',
         headerStyle: {
            backgroundColor: theme.colors.surface,
         },
         headerTintColor: theme.colors.text,
         headerTitleStyle: {
            fontWeight: 'bold',
         },
      },
   },
]

const getTabBarIcon = (route, focused) => {
   let iconName
   if (route.name === 'Favorites') {
      iconName = focused ? 'heart' : 'heart-outline'
   } else if (route.name === 'Chats') {
      iconName = focused ? 'message' : 'message-outline'
   } else if (route.name === 'Settings') {
      iconName = 'cog'
   }
   return iconName
}

const screenOptions = ({ route }) => ({
   tabBarIcon: ({ focused, color, size }) => (
      <Icon
         source={() => (
            <Icon
               source={getTabBarIcon(route, focused)}
               size={size}
               color={color}
            />
         )}
         size={size}
         color={color}
      />
   ),
   tabBarStyle: {
      backgroundColor: theme.colors.surface,
   },
});

const BlurWrapper = styled(BlurView)`
   flex: 1;
`

const BottomNavigationBar = () => {
   return (
      <BlurWrapper intensity={120} tint={'light'}>
      <Tab.Navigator screenOptions={screenOptions}>
         {tabScreens.map(({ name, component,options }) => (
            <Tab.Screen
               key={name}
               name={name}
               component={component}
               options={options}
            />
         ))}
      </Tab.Navigator>
       </BlurWrapper>
   )
}

export default BottomNavigationBar
