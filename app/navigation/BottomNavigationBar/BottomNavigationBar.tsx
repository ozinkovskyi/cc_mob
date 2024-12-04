import React from 'react'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { Icon } from 'react-native-paper'
import { SCREENS_NAME } from '../../../constants'
import theme from '../../../theme'
import Liked from '../../screens/Liked/Liked'
import Settings from '../../screens/Settings/Settings'
import Chats from '../../screens/Chats/Chats'
import { ITab } from '../../models/navigation'
import { BlurView } from 'expo-blur'
import styled from 'styled-components/native'
import { getSvgIco } from './BottomNavigationBarIcons'
import ChatHeader from '../../components/Header/ChatHeader/ChatHeader'
import LikedHeader from '../../components/Header/LikedHeader/LikedHeader'
import { useTranslation } from 'react-i18next'
import Connect from '../../screens/Connect/Connect'
import CreateBtn from './components/CreateBtn/CreateBtn'

const getTabBarIcon = ({ name }, isFocused = false) => {
   const ICON_NAV_NAMES = {
      [SCREENS_NAME.LIKED]: {
         default: 'heartIco',
         focused: 'heartOutlineIco',
      },
      [SCREENS_NAME.CHATS]: { default: 'chatIco', focused: 'chatOutlineIco' },
      [SCREENS_NAME.CONNECT]: {
         default: 'connectIco',
         focused: 'connectOutlineIco',
      },
      [SCREENS_NAME.SETTINGS]: {
         default: 'settingsIco',
         focused: 'settingsOutlineIco',
      },
   }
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
   tabBarActiveTintColor: theme.colors.primary,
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
   const Tab = createBottomTabNavigator()
   const { t } = useTranslation()
   const tabScreens: ITab[] = [
      {
         name: SCREENS_NAME.LIKED,
         component: Liked,
         options: {
            headerTitle: () => <LikedHeader />,
            title: t('bottom_navigation.liked'),
            headerStyle: {
               backgroundColor: theme.colors.background,
            },
            headerTitleStyle: {
               fontWeight: 'bold',
            },
         },
      },
      {
         name: SCREENS_NAME.CHATS,
         component: Chats,
         options: {
            headerTitle: () => <ChatHeader />,
            title: t('bottom_navigation.chats'),
            headerStyle: {
               backgroundColor: theme.colors.background,
               height: 155,
            },
            headerShadowVisible: false,
         },
      },
      {
         name: 'CustomButton',
         component: () => null, // Placeholder component
         options: {
            tabBarButton: () => <CreateBtn />,
         },
      },
      {
         name: SCREENS_NAME.CONNECT,
         component: Connect,
         options: {
            title: 'Connect',
            headerStyle: {
               backgroundColor: theme.colors.background,
            },
            headerTintColor: theme.colors.background,
            headerTitleStyle: {
               fontWeight: 'bold',
            },
            headerShadowVisible: false,
         },
      },
      {
         name: SCREENS_NAME.SETTINGS,
         component: Settings,
         options: {
            title: t('bottom_navigation.settings'),
            headerStyle: {
               backgroundColor: theme.colors.background,
            },
            headerTintColor: theme.colors.background,
            headerTitleStyle: {
               fontWeight: 'bold',
            },
            headerShadowVisible: false,
         },
      },
   ]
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
