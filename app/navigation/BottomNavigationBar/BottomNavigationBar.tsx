import React from 'react'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { Icon } from 'react-native-paper'
import { SCREENS_NAME } from '../../../constants'
import theme from '../../../theme'
import Favorites from '../../screens/Favorites/Favorites'
import Settings from '../../screens/Settings/Settings'
import Chats from '../../screens/Chats/Chats'
import { ITab } from '../../models/navigation'
import { BlurView } from 'expo-blur'
import styled from 'styled-components/native'
import CreateButton from '../../components/Header/CreateButton/CreateButton'
import { getSvgIco } from './BottomNavigationBarIcons'

const Tab = createBottomTabNavigator()

const tabScreens: ITab[] = [
   {
      name: SCREENS_NAME.FAVOURITES,
      component: Favorites,
      options: {
         headerBlurEffect: 'dark',
         title: 'Liked',
         headerStyle: {
            backgroundColor: theme.colors.background,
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
            backgroundColor: theme.colors.background,
         },
         headerTintColor: theme.colors.text,
         headerTitleStyle: {
            fontWeight: 'bold',
         },
         headerRight: () => <CreateButton />,
      },
   },
   {
      name: SCREENS_NAME.SETTINGS,
      component: Settings,
      options: {
         title: 'Settings',
         headerStyle: {
            backgroundColor: theme.colors.background,
         },
         headerTintColor: theme.colors.background,
         headerTitleStyle: {
            fontWeight: 'bold',
         },
      },
   },
]

const ICON_NAV_NAMES = {
   [SCREENS_NAME.FAVOURITES]: {
      default: 'heartIco',
      focused: 'heartOutlineIco',
   },
   [SCREENS_NAME.CHATS]: { default: 'chatIco', focused: 'chatOutlineIco' },
   [SCREENS_NAME.SETTINGS]: {
      default: 'settingsOutlineIco',
      focused: 'settingsIco',
   },
}

const getTabBarIcon = ({ name }, isFocused = false) => {
   const iconName = ICON_NAV_NAMES[name] || { default: '', focused: '' }
   return () => getSvgIco(isFocused ? iconName.focused : iconName.default)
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
   tabBarActiveTintColor: '#8B91CD',
   tabBarInactiveTintColor: theme.colors.textSecondary,
   tabBarStyle: {
      backgroundColor: theme.colors.background,
      borderTopColor: theme.colors.surface,
      borderTopWidth: 1,
   },
})

const BlurWrapper = styled(BlurView)`
   flex: 1;
`

const BottomNavigationBar = () => {
   return (
      <BlurWrapper intensity={120} tint={'light'}>
         <Tab.Navigator
            screenOptions={screenOptions}
            initialRouteName={SCREENS_NAME.CHATS}
         >
            {tabScreens.map(({ name, component, options }) => (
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
