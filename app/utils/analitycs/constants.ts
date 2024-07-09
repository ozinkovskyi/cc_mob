export enum UserEvents {
   SIGN_UP = 'sign_up',
   LOGIN = 'login',
   LOGOUT = 'logout',
   DELETE_ACCOUNT = 'delete_account',
   ACTIVATED_ACCOUNT = 'activated_account',
   RECOVERY_PASS_SUBMITTED = 'recovery_pass_submitted',
}

export enum InteractionEvents {
   CTA_CONVERSATION_CREATED = 'cta_conversation_created',
   CTA_CONVERSATION_DELETED = 'cta_conversation_deleted',
   CTA_MESSAGE_CREATED = 'cta_message_created',
   CTA_MESSAGE_DELETED = 'cta_message_deleted',
   CTA_MESSAGE_COPIED = 'cta_message_copied',
   CTA_LIKED_MESSAGE_COPIED = 'cta_liked_message_copied',
   CTA_TO_LIKED_CREATED = 'cta_to_liked_created',
   CTA_TO_LIKED_DELETED = 'cta_to_liked_deleted',

   CTA_REDIRECTED_TO_SIGNUP_FROM_LOGIN_CLICKED = 'cta_redirected_to_signup_from_login_clicked',
   CTA_REDIRECTED_TO_LOGIN_FROM_SIGNUP_CLICKED = 'cta_redirected_to_login_from_signup_clicked',
}

export enum SessionEvents {
   SESSION_START_TIME = 'session_start_time',
   SESSION_END_TIME = 'session_end_time',
   SESSION_DURATION = 'session_duration',
   TIME_SPENT_ON_HOME_PAGE = 'time_spent_on_screen',
   TIME_SPENT_ON_DASHBOARD_PAGE = 'time_spent_on_dashboard_page',
}
