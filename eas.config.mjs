import fs from 'fs'
import dotenv from 'dotenv'

dotenv.config()

const {
   API_URL,
   APPLE_ID,
   APPLE_TEAM_ID,
   ASC_APP_ID,
   BE_CLOSER_IOS_CLIENT_ID,
   PROJECT_ID,
   BUNDLE_ID,
} = process.env

const easJson = {
   cli: {
      version: '>= 9.1.0',
   },
   build: {
      development: {
         developmentClient: true,
         distribution: 'internal',
         env: {
            API_URL,
            APPLE_ID,
            APPLE_TEAM_ID,
            ASC_APP_ID,
            BE_CLOSER_IOS_CLIENT_ID,
            PROJECT_ID,
            BUNDLE_ID,
         },
      },
      preview: {
         distribution: 'internal',
         env: {
            API_URL,
            APPLE_ID,
            APPLE_TEAM_ID,
            ASC_APP_ID,
            BE_CLOSER_IOS_CLIENT_ID,
            PROJECT_ID,
            BUNDLE_ID,
         },
      },
      production: {
         env: {
            API_URL,
            APPLE_ID,
            APPLE_TEAM_ID,
            ASC_APP_ID,
            BE_CLOSER_IOS_CLIENT_ID,
            PROJECT_ID,
            BUNDLE_ID,
         },
      },
   },
   submit: {
      production: {
         ios: {
            appleId: APPLE_ID,
            ascAppId: ASC_APP_ID,
            appleTeamId: APPLE_TEAM_ID,
         },
      },
   },
}

fs.writeFileSync('eas.json', JSON.stringify(easJson, null, 2))
console.log('eas.json has been updated with environment variables')
