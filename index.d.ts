interface Env {
   [name: string]: string
}

declare module '@env' {
   export const API_URL: Env
   export const BE_CLOSER_IOS_CLIENT_ID: Env
}
