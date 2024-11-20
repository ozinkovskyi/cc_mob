const translation = {
   search: {
      empty: 'Aucun résultat de recherche trouvé',
      found: 'résultat trouvé',
      found_plural: 'résultats trouvés',
      no_results: 'Aucun résultat trouvé',
   },
   screens: {
      guided_tour: {
         slice_1: {
            title: 'Bienvenue chez Be Closer',
            text: 'Choisissez votre partenaire préféré pour des conversations immersives, authentiquement simulées par intelligence artificielle',
         },
         slice_2: {
            title: 'Des conversations qui vous intéressent vraiment',
            text: 'Plongez dans des discussions captivantes adaptées à vos intérêts. Explorez des sujets qui vous intriguent, vous inspirent et enrichissent votre expérience',
            messages: {
               message_1: {
                  text: 'J’ai consacré ma vie à créer de nouvelles technologies, à explorer la puissance de l’électricité et à percer les mystères de l’univers. Mes inventions sont destinées au bénéfice de l’humanité et j’ai rêvé de rendre le monde meilleur grâce à la science et à la technologie.',
               },
               message_2: {
                  text: 'Pourquoi avez-vous décidé de devenir inventeur ?',
               },
               message_3: {
                  text: 'Depuis mon plus jeune âge, j’étais fasciné par la technologie, les mécanismes et l’électricité.',
               },
            },
         },
         slice_3: {
            title: 'Citations importantes juste pour vous',
            text: 'Enregistrez des messages précieux dans les favoris lors de vos conversations avec la personnalité célèbre pour y accéder facilement plus tard',
            messages: {
               message_1: {
                  text: 'L’éducation est l’arme la plus puissante que vous puissiez utiliser pour changer le monde.',
                  author: 'Nelson Mandela',
               },
               message_2: {
                  text: 'La cupidité pour l’argent est le moyen le plus sûr de ne pas l’obtenir. Mais si vous servez pour servir, pour la satisfaction qui vient de savoir la justesse de votre travail, l’argent apparaîtra en abondance de lui-même.',
                  author: 'Henry Ford',
               },
               message_3: {
                  text: 'Tous les adultes ont été des enfants, mais seulement quelques-uns s’en souviennent.',
                  author: 'Antoine de Saint-Exupéry',
               },
            },
         },
         skipBtn: 'Passer',
         btn: 'Commencer',
      },
      signup: {
         title: 'Créer un compte',
         subtitle: 'Vous avez déjà un compte?',
         loginLinkLabel: 'Connexion',
         btn: 'Continuer',
         hint: 'Le mot de passe doit contenir au moins 8 caractères et inclure au moins une lettre majuscule et un caractère spécial.',
      },
      login: {
         title: 'Connexion',
         forgotPass: 'Mot de passe oublié?',
         btn: 'Continuer',
         howTo: 'Comment être plus proche?',
         createAccount: 'Créer un compte',
      },
      liked: {
         title: 'Aimé',
         empty: {
            title: 'Actuellement vide ici',
            subtitle:
               "Pour ajouter un message à Aimé, maintenez simplement le message,\n puis sélectionnez 'Ajouter aux Aimés' dans le menu contextuel",
         },
      },
      chats: {
         title: 'Chats',
         empty: {
            title: 'C’est un peu vide ici…',
            subtitle_1: 'Appuyez sur',
            subtitle_2: `pour commencer votre \n fascinant  voyage dans le monde \n de 'Être > Plus proche' avec \n vos visages familiers préférés.`,
         },
      },
      create_conversation: {
         warning: {
            part_1: 'Ce contenu peut enfreindre nos',
            terms_of_use: 'conditions d’utilisation',
            usage_policies: 'politiques d’utilisation',
            part_2: 'ou',
         },
         step_2: {
            title: 'Créer une Conversation',
            subtitle_1:
               'Entrez le prénom et le nom ou le surnom de la personne avec qui vous voulez communiquer.',
            subtitle_2:
               'Pour des résultats de recherche optimaux, veuillez fournir une description',
         },
         step_3: {
            title: 'Choisissez un interlocuteur',
         },
         matches_found: 'correspondances trouvées',
         match_found: 'correspondance trouvée',
         didnt_find: "Vous n'avez pas trouvé votre partenaire de conversation?",
      },
      settings: {
         title: 'Paramètres',
         list: {
            profile: 'Profil',
            privacy_and_security: 'Confidentialité et Sécurité',
            language: 'Langue',
            report_bug: 'Signaler un bug',
            terms_of_use: 'Conditions d’utilisation',
            privacy_policy: 'Politique de confidentialité',
         },
         logoutBtn: 'Se Déconnecter',
      },
      profile: {
         title: 'Profil',
         bio_optional: 'Bio (facultatif)',
         hint_1: 'Entrez votre nom',
         hint_2:
            'Dans votre bio, veuillez partager ce que vous souhaitez que votre \n partenaire de conversation sache sur vous. Cela aidera à \n fournir des réponses mieux adaptées et plus précises \n à vos besoins',
      },
      privacy_and_security: {
         change_pass: 'Changer le mot de passe',
      },
      preference: {
         step_1: {
            title: 'Choisissons votre premier partenaire de conversation',
            subtitle:
               'Définissez vos préférences, et nous vous aiderons à trouver un partenaire de conversation. Sélectionnez vos domaines préférés, et nous vous recommanderons les meilleures personnalités avec qui discuter !',
            btn: 'Définir vos préférences',
            choose_your_own_preference:
               'Choisissez \n vos propres \npréférences',
            anyone_from_your_idols: 'Quelqu’un de vos idoles',
         },
         step_2: {
            title: 'Choisissez vos intérêts',
            btn: 'Enregistrer les préférences',
            tag_labels: {
               sports: 'Sports',
               film_television: 'Film & Télévision',
               science: 'Science',
               music: 'Musique',
               art: 'Art',
               politics: 'Politique',
               theatre: 'Théâtre',
               health_medicine: 'Santé & Médecine',
               history_culture: 'Histoire & Culture',
               journalism: 'Journalisme',
               law_justice: 'Droit & Justice',
               media: 'Média',
               exploration_adventure: 'Exploration & Aventure',
               technology: 'Technologie',
               business: 'Affaires',
               education: 'Éducation',
               philosophy: 'Philosophie',
               comedy: 'Comédie',
               design: 'Design',
               culinary_arts: 'Arts Culinaires',
               literature: 'Littérature',
               military: 'Militaire',
               fashion: 'Mode',
               gaming: 'Jeux Vidéo',
               finance: 'Finance',
            },
            hint: "Veuillez sélectionner jusqu'à 5 sujets qui vous intéressent le plus.",
         },
         step_3: {
            title: 'Sélectionner le Partenaire de Conversation',
            btn: 'Commencer une Conversation',
         },
         skipBtn: 'Passer pour le moment',
      },
      change_password: {
         title: 'Changer le mot de passe',
         hint: ' Pour continuer, veuillez confirmer votre identité en entrant votre\n mot de passe actuel',
         hint_2: 'Définissez un nouveau mot de passe sécurisé',
         hint_3: 'Répétez le mot de passe que vous avez entré',
         hint_4:
            'Fournissez un indice : entrez un rappel pour vous aider à vous souvenir de votre mot de passe si nécessaire',
         re_enter_pass: 'Ressaisissez le mot de passe',
         hint_optional: 'Indice (facultatif)',
      },
      report_bug: {
         title: 'Signaler un bug',
         hint: 'Veuillez détailler votre problème ou fournir des commentaires',
      },

      recovery_pass: {
         title: 'Récupération de mot de passe',
         hint: 'Nous vous enverrons un e-mail avec des instructions pour réinitialiser votre mot de passe.',
      },
   },
   conversation: {
      date: {
         today: "Aujourd'hui",
      },
      placeholder: 'Message',
   },
   settings: {
      title: 'Paramètres',
      privacy_and_security: 'Confidentialité et Sécurité',
      language: 'Langue',
      report_bug: 'Signaler un bug',
      terms_of_use: 'Conditions d’utilisation',
   },
   profile: {
      title: 'Modifier le Profil',
      bio: 'Bio',
      bio_optional: 'Bio (facultatif)',
      bio_hint:
         'Dans votre bio, veuillez partager ce que vous souhaitez que votre partenaire de conversation sache sur vous. Cela aidera à fournir des réponses mieux adaptées et plus précises à vos besoins.',
   },
   privacy: {
      change_pass: 'Changer le mot de passe',
      MFA: 'Vérification en deux étapes',
   },
   validation_messages: {
      required: 'Ce champ est requis.',
      titleMaxLength: 'Le titre peut contenir au maximum {{count}} caractères.',
      invalidEmailFormat: 'Format de l’e-mail invalide.',
      passLength: 'Le mot de passe doit contenir au moins {{count}} caractères',
      passUppercase:
         'Le mot de passe doit contenir au moins une lettre majuscule',
      passSpecialChar:
         'Le mot de passe doit contenir au moins un caractère spécial',
      emailAlreadyRegistered: 'Cet e-mail est déjà enregistré.',
      failedLogin: 'Échec de la connexion. Veuillez vérifier vos identifiants.',
      matchPass: 'Les mots de passe doivent correspondre',
      confirmPass: 'La confirmation du mot de passe est requise',
      letterOnly: 'Seules les lettres sont autorisées.',
   },
   common: {
      loading: 'Chargement',
      cancel: 'Annuler',
      delete: 'Supprimer',
      create: 'Créer',
      check: 'Vérifier',
      send: 'Envoyer',
      update: 'Mettre à jour',
      title: 'Titre',
      subtitle: 'Sous-titre',
      search: 'Recherche',
      name: 'Nom',
      description: 'Description',
      description_optional: 'Description (facultatif)',
      email: 'E-mail',
      password: 'Mot de passe',
      back: 'Retour',
      edit: 'Modifier',
      pin: 'Épingler',
      unpin: 'Désépingler',
      done: 'Terminé',
      next: 'Suivant',
      select: 'Choisir',
      copy: 'Copier',
      of: 'de',
      to_liked: 'Ajouter aux Aimés',
      remove_like: 'Retirer des Aimés',
      waitingForNetwork: 'En attente du réseau',
   },
   home: {
      title: 'Le hub de chat IA pour l’engagement avec',
      subtitle: 'Créer un compte ou se connecter avec les options ci-dessous',
      appleBtn: 'Continuer avec Apple',
      googleBtn: 'Continuer avec Google',
      emailBtn: 'Continuer avec l’Email',
      hero_labels: {
         influencers: 'Influenceurs',
         artists: 'Artistes',
         actors: 'Acteurs',
         musicians: 'Musiciens',
         youtubers: 'YouTubers',
         bloggers: 'Blogueurs',
         entrepreneurs: 'Entrepreneurs',
         athletes: 'Athlètes',
         authors: 'Auteurs',
         fashionIcons: 'Icônes de mode',
         models: 'Mannequins',
         chefs: 'Chefs',
         politicians: 'Politiciens',
         activists: 'Activistes',
         scientists: 'Scientifiques',
         techInnovators: 'Innovateurs technologiques',
         businessLeaders: 'Leaders d’entreprise',
         professionalGamers: 'Joueurs professionnels',
         podcasters: 'Podcasteurs',
         dancers: 'Danseurs',
         photographers: 'Photographes',
         filmDirectors: 'Réalisateurs de films',
         visualArtists: 'Artistes visuels',
         comedians: 'Comédiens',
         socialMediaStars: 'Stars des réseaux sociaux',
         journalists: 'Journalistes',
         radioPersonalities: 'Personnalités de la radio',
         motivationalSpeakers: 'Conférenciers motivateurs',
         illustrators: 'Illustrateurs',
         graphicDesigners: 'Graphistes',
         djs: 'DJs',
         vloggers: 'Vlogueurs',
         stagePerformers: 'Artistes de scène',
         writers: 'Écrivains',
         cinematographers: 'Directeurs de la photographie',
         fashionDesigners: 'Créateurs de mode',
         makeupArtists: 'Maquilleurs',
         publicSpeakers: 'Conférenciers publics',
         environmentalists: 'Écologistes',
         historicalFigures: 'Figures historiques',
         fictionalCharacters: 'Personnages fictifs',
         philanthropists: 'Philanthropes',
         anyOfYourIdols: 'N’importe lequel de vos idoles',
      },
   },
   policy: {
      item_1: 'En vous inscrivant, vous acceptez nos',
      terms_of_use: 'Conditions d’utilisation',
      privacy_and_security: 'Politique de confidentialité',
      and: 'et',
   },
   bottom_navigation: {
      liked: 'Aimé',
      chats: 'Chats',
      settings: 'Paramètres',
   },
   toast_messages: {
      copied: 'Copié',
      forwarded_to_liked: 'Transféré aux Aimés',
      profile_updated: 'Profil mis à jour avec succès',
      report_bug: 'Bug signalé avec succès.',
      password_changed: 'Mot de passe changé avec succès',
      reset_link: 'Le lien de réinitialisation a été envoyé à votre e-mail',
   },
   modals: {
      delete_chat: {
         title: 'Supprimer le Chat',
         subtitle: 'Êtes-vous sûr de vouloir supprimer le chat avec {{name}}?',
      },
      delete_liked: {
         title: 'Supprimer Aimé',
         subtitle:
            'Êtes-vous sûr de vouloir supprimer ce message de la liste des Aimés?',
      },
      delete_account: {
         title: 'Supprimer le Compte',
         subtitle:
            'Êtes-vous sûr de vouloir supprimer votre compte? Toutes vos conversations seront définitivement supprimées et ne pourront pas être récupérées.',
      },
   },
}

export default translation
