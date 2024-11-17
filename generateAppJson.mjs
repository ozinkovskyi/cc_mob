import fs from 'fs'
import dotenv from 'dotenv'

dotenv.config()

const {
   API_URL,
   BE_CLOSER_IOS_CLIENT_ID,
   PROJECT_ID,
   BUNDLE_ID,
   APPLE_ID,
   APPLE_TEAM_ID,
   ASC_APP_ID,
} = process.env

const appJson = {
   expo: {
      name: 'Be Closer',
      slug: 'cc_mob',
      version: '1.2.1',
      orientation: 'portrait',
      icon: './app/assets/icon.png',
      userInterfaceStyle: 'dark',
      assetBundlePatterns: ['**/*'],
      splash: {
         image: './app/assets/img/splash.png',
         resizeMode: 'contain',
         backgroundColor: '#121212',
      },
      ios: {
         usesAppleSignIn: true,
         bundleIdentifier: BUNDLE_ID,
         buildNumber: '2',
         infoPlist: {
            UIAppFonts: [
               'Manrope-Regular.ttf',
               'Manrope-Medium.ttf',
               'Manrope-SemiBold.ttf',
               'Manrope-Bold.ttf',
            ],
         },
      },
      android: {
         adaptiveIcon: {
            foregroundImage: './app/assets/adaptive-icon.png',
            backgroundColor: '#121212',
         },
         package: BUNDLE_ID,
      },
      web: {
         favicon: './app/assets/favicon.png',
      },
      plugins: [
         '@react-native-google-signin/google-signin',
         'expo-dev-client',
         'expo-apple-authentication',
         'expo-localization',
         "expo-notifications",
      ],
      extra: {
         API_URL,
         BE_CLOSER_IOS_CLIENT_ID,
         APPLE_ID,
         ASC_APP_ID,
         APPLE_TEAM_ID,
         PROJECT_ID,
         BUNDLE_ID,
         eas: {
            projectId: PROJECT_ID,
         },
      },
      owner: 'vozinkovskyi',
   },
}

fs.writeFileSync('app.json', JSON.stringify(appJson, null, 2))
console.log('app.json has been updated with environment variables')
