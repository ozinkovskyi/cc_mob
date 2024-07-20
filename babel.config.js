module.exports = function (api) {
   api.cache(true)
   return {
      presets: ['babel-preset-expo'],
      plugins: [
         [
            'module:react-native-dotenv',
            {
               moduleName: '@env',
               path: '.env',
               allowlist: [
                  'API_URL',
                  'BE_CLOSER_IOS_CLIENT_ID',
                  'APPLE_ID',
                  'ASC_APP_ID',
                  'APPLE_TEAM_ID',
                  'PROJECT_ID',
                  'BUNDLE_ID',
               ],
               safe: false,
               allowUndefined: true,
            },
         ],
      ],
   }
}
