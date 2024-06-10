export const SCREENS_NAME = {
   LOGIN: 'LOGIN',
   SIGNUP: 'SIGNUP',
   RECOVERY_PASSWORD: 'RECOVERY_PASSWORD',
   HOME: 'HOME',
   MAIN: 'MAIN',
   GUIDED_TOUR: 'GUIDED_TOUR',
   CHATS: 'CHATS',
   SETTINGS: 'SETTINGS',
   LIKED: 'LIKED',
   CONVERSATION: 'CONVERSATION',
   CREATE_CONVERSATION: 'CREATE_CONVERSATION',
   CREATE_CONVERSATION_STEP_1: 'CREATE_CONVERSATION_STEP_1',
   CREATE_CONVERSATION_STEP_2_BY_NAME: 'CREATE_CONVERSATION_STEP_2_BY_NAME',
   CREATE_CONVERSATION_STEP_2_BY_DESCRIPTION:
      'CREATE_CONVERSATION_STEP_2_BY_DESCRIPTION',
   CREATE_CONVERSATION_STEP_3: 'CREATE_CONVERSATION_STEP_3',
   CREATE_CONVERSATION_STEP_4: 'CREATE_CONVERSATION_STEP_4',
   CHANGE_PASSWORD_STEP_1: 'CHANGE_PASSWORD_STEP_1',
   CHANGE_PASSWORD_STEP_2: 'CHANGE_PASSWORD_STEP_2',
   CHANGE_PASSWORD_STEP_3: 'CHANGE_PASSWORD_STEP_3',
   CHANGE_PASSWORD_STEP_4: 'CHANGE_PASSWORD_STEP_4',
   REPORT_BUG: 'REPORT_BUG',
   LANGUAGE: 'LANGUAGE',
   PRIVACY_AND_SECURITY: 'PRIVACY_AND_SECURITY',
   PROFILE: 'PROFILE',
   PREFERENCE_STEP_1: 'PREFERENCE_STEP_1',
   PREFERENCE_STEP_2: 'PREFERENCE_STEP_2',
   PREFERENCE_STEP_3: 'PREFERENCE_STEP_3',
} as const

export const HERO_LABELS: string[] = [
   'Influencers',
   'Artists',
   'Actors',
   'Musicians',
   'YouTubers',
   'Bloggers',
   'Entrepreneurs',
   'Athletes',
   'Authors',
   'Fashion Icons',
   'Models',
   'Chefs',
   'Politicians',
   'Activists',
   'Scientists',
   'Tech Innovators',
   'Business Leaders',
   'Professional Gamers',
   'Podcasters',
   'Dancers',
   'Photographers',
   'Film Directors',
   'Visual Artists',
   'Comedians',
   'Social Media Stars',
   'Journalists',
   'Radio Personalities',
   'Motivational Speakers',
   'Illustrators',
   'Graphic Designers',
   'DJs',
   'Vloggers',
   'Stage Performers',
   'Writers',
   'Cinematographers',
   'Fashion Designers',
   'Makeup Artists',
   'Public Speakers',
   'Environmentalists',
   'Historical Figures',
   'Fictional Characters',
   'Philanthropists',
   'Any of your idols',
]

export enum ROLES {
   SYSTEM = 'system',
   USER = 'user',
   ASSISTANT = 'assistant',
}

export enum CONTEXT_MENU_LABELS {
   LIKE = 'To liked',
   REMOVE_LIKE = 'Remove from liked',
   COPY = 'Copy',
   DELETE = 'Delete',
}

export enum LINKS {
   TERMS_AND_CONDITIONS = 'https://becloser.me/terms-and-conditions',
   PRIVACY_POLICY = 'https://becloser.me/privacy-policy',
}

export type ModalType =
   | 'DELETE_CONVERSATION'
   | 'DELETE_CONVERSATION_MULTIPLE'
   | 'DELETE_MESSAGE'
   | 'DELETE_ACCOUNT'
   | 'DELETE_LIKED'
   | 'DELETE_LIKED_FROM_MESSAGE'
   | 'DELETE_LIKED_MULTIPLE'
   | 'BUG_REPORT'
   | 'DELETE_PROFILE'

export enum ModalTypes {
   DELETE_CONVERSATION = 'DELETE_CONVERSATION',
   DELETE_CONVERSATION_MULTIPLE = 'DELETE_CONVERSATION_MULTIPLE',
   DELETE_MESSAGE = 'DELETE_MESSAGE',
   DELETE_ACCOUNT = 'DELETE_ACCOUNT',
   DELETE_LIKED = 'DELETE_LIKED',
   DELETE_LIKED_FROM_MESSAGE = 'DELETE_LIKED_FROM_MESSAGE',
   DELETE_LIKED_MULTIPLE = 'DELETE_LIKED_MULTIPLE',
   BUG_REPORT = 'BUG_REPORT',
   DELETE_PROFILE = 'DELETE_PROFILE',
}

export type SearchType = 'CONVERSATION' | 'MESSAGE' | 'LIKED'

export enum SearchTypes {
   CONVERSATION = 'CONVERSATION',
   LIKED = 'LIKED',
   MESSAGE = 'MESSAGE',
}
