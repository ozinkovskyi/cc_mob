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

const Tab = createBottomTabNavigator()

const tabScreens: ITab[] = [
   {
      name: SCREENS_NAME.FAVOURITES,
      component: Favorites,
      options: {
         headerBlurEffect: 'dark',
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
          <CreateButton/>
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
];

const getTabBarIcon = (route, focused) => {
   let iconName;
   switch (route.name) {
      case SCREENS_NAME.FAVOURITES:
         iconName = focused ? 'heart' : 'heart-outline';
         break;
      case SCREENS_NAME.CHATS:
         iconName = focused ? 'message' : 'message-outline';
         break;
      case SCREENS_NAME.SETTINGS:
         iconName = 'cog';
         break;
      default:
         iconName = '';
   }
   return iconName;
};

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
      borderTopColor: theme.colors.placeholder,
      borderTopWidth: 1,
   },
})

const BlurWrapper = styled(BlurView)`
    flex: 1;
`;

const BottomNavigationBar = () => {
   return (
      <BlurWrapper intensity={120} tint={'light'}>
         <Tab.Navigator
            screenOptions={screenOptions}
            initialRouteName={SCREENS_NAME.SETTINGS}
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
};

export default BottomNavigationBar;
