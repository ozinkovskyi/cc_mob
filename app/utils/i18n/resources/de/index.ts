const translation = {
   search: {
      empty: 'Keine Suchergebnisse gefunden',
      found: 'Nachricht gefunden',
      found_plural: 'Nachrichten gefunden',
      no_results: 'Keine Ergebnisse gefunden',
   },
   screens: {
      signup: {
         title: 'Ein Konto erstellen',
         subtitle: 'Haben Sie bereits ein Konto?',
         loginLinkLabel: 'Anmelden',
         btn: 'Weiter',
         hint: 'Das Passwort muss mindestens 8 Zeichen enthalten',
      },
      login: {
         title: 'Anmelden',
         forgotPass: 'Passwort vergessen?',
         btn: 'Weiter',
         howTo: 'Wie man näher kommt?',
         createAccount: 'Ein Konto erstellen',
      },
      liked: {
         title: 'Gefällt mir',
         empty: {
            title: 'Derzeit leer hier',
            subtitle:
               "Um eine Nachricht zu 'Gefällt mir' hinzuzufügen, halten Sie die Nachricht gedrückt,\n und wählen Sie dann 'Zu Gefällt mir' aus dem Kontextmenü",
         },
      },
      chats: {
         title: 'Chats',
         empty: {
            title: 'Es ist ein bisschen leer hier…',
            subtitle_1: 'Tippen Sie auf das',
            subtitle_2: `um Ihre faszinierende Reise in die Welt von 'Be > Closer' \n mit Ihren Lieblingsbekannten zu beginnen.`,
         },
      },
      create_conversation: {
         step_2: {
            title: 'Konversation erstellen',
            subtitle_1:
               'Geben Sie den Vor- und Nachnamen oder Spitznamen der Person ein, mit der Sie kommunizieren möchten.',
            subtitle_2:
               'Für optimale Suchergebnisse geben Sie bitte eine Beschreibung an',
         },
         step_3: {
            title: 'Wählen Sie Ihren Partner',
         },
         matches_found: 'Übereinstimmungen gefunden',
         match_found: 'Übereinstimmung gefunden',
         didnt_find: 'Haben Sie Ihren Gesprächspartner nicht gefunden?',
      },
      settings: {
         title: 'Einstellungen',
         list: {
            profile: 'Profil',
            privacy_and_security: 'Datenschutz und Sicherheit',
            language: 'Sprache',
            report_bug: 'Fehler melden',
            terms_of_use: 'Nutzungsbedingungen',
            privacy_policy: 'Datenschutzrichtlinie',
         },
         logoutBtn: 'Abmelden',
      },
      profile: {
         title: 'Profil',
         bio_optional: 'Bio (optional)',
         hint_1: 'Geben Sie Ihren Namen und ein optionales Profilfoto ein',
         hint_2:
            'Teilen Sie in Ihrer Bio mit, was Ihr Gesprächspartner über Sie erfahren soll. Dies wird dazu beitragen, besser auf Ihre Bedürfnisse abgestimmte und präzisere Antworten zu liefern.',
      },
      privacy_and_security: {
         change_pass: 'Passwort ändern',
      },
      change_password: {
         title: 'Passwort ändern',
         hint: 'Um fortzufahren, bestätigen Sie bitte Ihre Identität, indem Sie Ihr\n aktuelles Passwort eingeben',
         hint_2: 'Legen Sie ein sicheres neues Passwort fest',
         hint_3: 'Wiederholen Sie das eingegebene Passwort',
         hint_4:
            'Geben Sie einen Hinweis an: Geben Sie eine Erinnerung ein, die Ihnen hilft, Ihr Passwort bei Bedarf zu erinnern',
         re_enter_pass: 'Passwort erneut eingeben',
         hint_optional: 'Hinweis (optional)',
      },
      report_bug: {
         title: 'Fehler melden',
         hint: 'Bitte beschreiben Sie Ihr Problem oder geben Sie Feedback',
      },

      recovery_pass: {
         title: 'Passwort-Wiederherstellung',
         hint: 'Wir senden Ihnen eine E-Mail mit Anweisungen zum Zurücksetzen Ihres Passworts.',
      },
   },
   conversation: {
      placeholder: 'Nachricht',
   },
   settings: {
      title: 'Einstellungen',
      privacy_and_security: 'Datenschutz und Sicherheit',
      language: 'Sprache',
      report_bug: 'Fehler melden',
      terms_of_use: 'Nutzungsbedingungen',
   },
   profile: {
      title: 'Profil bearbeiten',
      bio: 'Bio',
      bio_optional: 'Bio (optional)',
      bio_hint:
         'Teilen Sie in Ihrer Bio mit, was Ihr Gesprächspartner über Sie erfahren soll. Dies wird dazu beitragen, besser auf Ihre Bedürfnisse abgestimmte und präzisere Antworten zu liefern.',
   },
   privacy: {
      change_pass: 'Passwort ändern',
      MFA: 'Zwei-Schritt-Verifizierung',
   },
   validation_messages: {
      required: 'Dieses Feld ist erforderlich.',
      titleMaxLength: 'Titel darf höchstens {{count}} Zeichen enthalten.',
      invalidEmailFormat: 'Ungültiges E-Mail-Format.',
      passLength: 'Das Passwort muss mindestens {{count}} Zeichen lang sein',
      passUppercase:
         'Das Passwort muss mindestens einen Großbuchstaben enthalten',
      passSpecialChar:
         'Das Passwort muss mindestens ein Sonderzeichen enthalten',
      emailAlreadyRegistered: 'Diese E-Mail ist bereits registriert.',
      failedLogin:
         'Anmeldung fehlgeschlagen. Bitte überprüfen Sie Ihre Anmeldedaten.',
      matchPass: 'Passwörter müssen übereinstimmen',
      confirmPass: 'Bestätigen Sie das Passwort ist erforderlich',
      letterOnly: 'Nur Buchstaben sind erlaubt.',
   },
   common: {
      cancel: 'Abbrechen',
      delete: 'Löschen',
      create: 'Erstellen',
      check: 'Prüfen',
      send: 'Senden',
      update: 'Aktualisieren',
      title: 'Titel',
      subtitle: 'Untertitel',
      search: 'Suche',
      name: 'Name',
      description: 'Beschreibung',
      description_optional: 'Beschreibung (optional)',
      email: 'E-Mail',
      password: 'Passwort',
      back: 'Zurück',
      edit: 'Bearbeiten',
      pin: 'Anheften',
      unpin: 'Lösen',
      done: 'Fertig',
      next: 'Weiter',
      select: 'Auswählen',
      copy: 'Kopieren',
      of: 'von',
      to_liked: 'Zu Gefällt mir',
      remove_like: 'Aus Gefällt mir entfernen',
      waitingForNetwork: 'Warten auf Netzwerk',
   },
   home: {
      title: 'Der AI-Chathub für Engagement mit',
      subtitle:
         'Erstellen Sie ein Konto oder melden Sie sich mit den untenstehenden Optionen an',
      appleBtn: 'Weiter mit Apple',
      googleBtn: 'Weiter mit Google',
      emailBtn: 'Weiter mit E-Mail',
      hero_labels: {
         influencers: 'Influencer',
         artists: 'Künstler',
         actors: 'Schauspieler',
         musicians: 'Musiker',
         youtubers: 'YouTuber',
         bloggers: 'Blogger',
         entrepreneurs: 'Unternehmer',
         athletes: 'Athleten',
         authors: 'Autoren',
         fashionIcons: 'Modeikonen',
         models: 'Models',
         chefs: 'Köche',
         politicians: 'Politiker',
         activists: 'Aktivisten',
         scientists: 'Wissenschaftler',
         techInnovators: 'Tech-Innovatoren',
         businessLeaders: 'Wirtschaftsführer',
         professionalGamers: 'Professionelle Gamer',
         podcasters: 'Podcaster',
         dancers: 'Tänzer',
         photographers: 'Fotografen',
         filmDirectors: 'Filmregisseure',
         visualArtists: 'Bildende Künstler',
         comedians: 'Komiker',
         socialMediaStars: 'Social-Media-Stars',
         journalists: 'Journalisten',
         radioPersonalities: 'Radiopersönlichkeiten',
         motivationalSpeakers: 'Motivationsredner',
         illustrators: 'Illustratoren',
         graphicDesigners: 'Grafikdesigner',
         djs: 'DJs',
         vloggers: 'Vlogger',
         stagePerformers: 'Bühnenkünstler',
         writers: 'Schriftsteller',
         cinematographers: 'Kameraleute',
         fashionDesigners: 'Modedesigner',
         makeupArtists: 'Maskenbildner',
         publicSpeakers: 'Öffentliche Redner',
         environmentalists: 'Umweltschützer',
         historicalFigures: 'Historische Persönlichkeiten',
         fictionalCharacters: 'Fiktive Charaktere',
         philanthropists: 'Philanthropen',
         anyOfYourIdols: 'Jeder Ihrer Idole',
      },
   },
   policy: {
      item_1: 'Durch die Anmeldung stimmen Sie unseren',
      terms_of_use: 'Nutzungsbedingungen',
      privacy_and_security: 'Datenschutzrichtlinie',
      and: 'und',
   },
   bottom_navigation: {
      liked: 'Gefällt mir',
      chats: 'Chats',
      settings: 'Einstellungen',
   },
   toast_messages: {
      copied: 'Kopiert',
      forwarded_to_liked: 'Weitergeleitet zu Gefällt mir',
      profile_updated: 'Profil erfolgreich aktualisiert',
      report_bug: 'Fehlerbericht erfolgreich gesendet.',
      password_changed: 'Passwort erfolgreich geändert',
      reset_link: 'Der Zurücksetzungslink wurde an Ihre E-Mail gesendet',
   },
   modals: {
      delete_chat: {
         title: 'Chat löschen',
         subtitle:
            'Sind Sie sicher, dass Sie den Chat mit {{name}} löschen möchten?',
      },
      delete_liked: {
         title: 'Gefällt mir löschen',
         subtitle:
            'Sind Sie sicher, dass Sie diese Nachricht aus der Liste Gefällt mir löschen möchten?',
      },
      delete_account: {
         title: 'Konto löschen',
         subtitle:
            'Sind Sie sicher, dass Sie Ihr Konto löschen möchten? Alle Ihre Gespräche werden dauerhaft gelöscht und können nicht wiederhergestellt werden.',
      },
   },
}

export default translation
