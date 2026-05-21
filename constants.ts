import {
   arSA,
   cs,
   de,
   enUS,
   es,
   faIR,
   fr,
   id,
   it,
   ja,
   ko,
   nl,
   pl,
   pt,
   ru,
   tr,
   uk,
   zhCN,
} from 'date-fns/locale'

export const locales = {
   en: enUS, // English (United States)
   ar: arSA, // Arabic (Saudi Arabia)
   zh: zhCN, // Chinese (Simplified)
   cs: cs, // Czech
   uk: uk, // Ukrainian
   nl: nl, // Dutch
   fr: fr, // French
   de: de, // German
   id: id, // Indonesian
   it: it, // Italian
   ja: ja, // Japanese
   ko: ko, // Korean
   fa: faIR, // Persian (Iran)
   pl: pl, // Polish
   pt: pt, // Portuguese
   ru: ru, // Russian
   es: es, // Spanish
   tr: tr, // Turkish
}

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
   SUBSCRIPTION: 'SUBSCRIPTION',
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
   CONNECT: 'CONNECT',
} as const

export enum ROLES {
   SYSTEM = 'system',
   USER = 'user',
   ASSISTANT = 'assistant',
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
   | 'SUBSCRIPTION_NOT_FOUND'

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
   SUBSCRIPTION_NOT_FOUND = 'SUBSCRIPTION_NOT_FOUND',
}

export type SearchType = 'CONVERSATION' | 'MESSAGE' | 'LIKED' | 'LANGUAGE'

export enum SearchTypes {
   CONVERSATION = 'CONVERSATION',
   LIKED = 'LIKED',
   MESSAGE = 'MESSAGE',
   LANGUAGE = 'LANGUAGE',
}

export const LANGUAGES = [
   { label: 'English', code: 'en', native: 'English', rtl: false },
   { label: 'Ukrainian', code: 'uk', native: 'Українська', rtl: false },
   { label: 'Arabic', code: 'ar', native: 'العربية', rtl: true },
   { label: 'Chinese', code: 'zh', native: '中文', rtl: false },
   { label: 'Czech', code: 'cs', native: 'Čeština', rtl: false },
   { label: 'Dutch', code: 'nl', native: 'Nederlands', rtl: false },
   { label: 'French', code: 'fr', native: 'Français', rtl: false },
   { label: 'German', code: 'de', native: 'Deutsch', rtl: false },
   { label: 'Indonesian', code: 'id', native: 'Bahasa Indonesia', rtl: false },
   { label: 'Italian', code: 'it', native: 'Italiano', rtl: false },
   { label: 'Japanese', code: 'ja', native: '日本語', rtl: false },
   { label: 'Korean', code: 'ko', native: '한국어', rtl: false },
   { label: 'Persian', code: 'fa', native: 'فارسی', rtl: true },
   { label: 'Polish', code: 'pl', native: 'Polski', rtl: false },
   { label: 'Portuguese', code: 'pt', native: 'Português', rtl: false },
   { label: 'Russian', code: 'ru', native: 'Русский', rtl: false },
   { label: 'Spanish', code: 'es', native: 'Español', rtl: false },
   { label: 'Turkish', code: 'tr', native: 'Türkçe', rtl: false },
]

export const ERR_MESSAGES = {
   VIOLATED_ERROR: 'Violated error',
}

export const SUBSCRIPTION_TYPES = {
   WEEKLY: 'WEEKLY',
   MONTHLY: 'MONTHLY',
   ANNUAL: 'ANNUAL',
} as const

export const POINTS_PURCHASE_OPTIONS = {
   SMALL: 40,
   MEDIUM: 110,
   LARGE: 250,
   EXTRA_LARGE: 550,
} as const

export const PROFILE_BIO_MAX_LENGTH = 280
