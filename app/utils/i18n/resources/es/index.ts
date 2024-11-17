const translation = {
   search: {
      empty: 'No se encontraron resultados de búsqueda',
      found: 'resultado encontrado',
      found_plural: 'resultados encontrados',
      no_results: 'No se encontraron resultados',
   },
   screens: {
      guided_tour: {
         slice_1: {
            title: 'Bienvenido a Be Closer',
            text: 'Selecciona tu compañero preferido para conversaciones inmersivas, simuladas de manera auténtica por inteligencia artificial',
         },
         slice_2: {
            title: 'Conversaciones que realmente te interesan',
            text: 'Sumérgete en discusiones cautivadoras adaptadas a tus intereses. Explora temas que realmente te intrigan, inspiran y enriquecen tu experiencia',
            messages: {
               message_1: {
                  text: 'He dedicado mi vida a crear nuevas tecnologías, explorar el poder de la electricidad y resolver los misterios del universo. Mis invenciones están destinadas al beneficio de la humanidad y soñé con hacer del mundo un lugar mejor a través de la ciencia y la tecnología.',
               },
               message_2: {
                  text: '¿Por qué decidiste convertirte en inventor?',
               },
               message_3: {
                  text: 'Desde joven, me fascinaba la tecnología, los mecanismos y la electricidad.',
               },
            },
         },
         slice_3: {
            title: 'Citas importantes solo para ti',
            text: 'Guarda mensajes valiosos en Favoritos durante tus conversaciones con la personalidad famosa para un fácil acceso posterior',
            messages: {
               message_1: {
                  text: 'La educación es el arma más poderosa que puedes usar para cambiar el mundo.',
                  author: 'Nelson Mandela',
               },
               message_2: {
                  text: 'La codicia por el dinero es la forma más segura de no conseguirlo. Pero si sirves por servir, por la satisfacción que proviene de conocer la rectitud de tu trabajo, el dinero aparecerá en abundancia por sí mismo.',
                  author: 'Henry Ford',
               },
               message_3: {
                  text: 'Todos los adultos fueron una vez niños, pero solo unos pocos lo recuerdan.',
                  author: 'Antoine de Saint-Exupéry',
               },
            },
         },
         skipBtn: 'Saltar',
         btn: 'Comenzar',
      },
      signup: {
         title: 'Crear una cuenta',
         subtitle: '¿Ya tienes una cuenta?',
         loginLinkLabel: 'Iniciar sesión',
         btn: 'Continuar',
         hint: 'La contraseña debe tener al menos 8 caracteres e incluir al menos una letra mayúscula y un carácter especial.',
      },
      login: {
         title: 'Iniciar sesión',
         forgotPass: '¿Olvidaste tu contraseña?',
         btn: 'Continuar',
         howTo: '¿Cómo estar más cerca?',
         createAccount: 'Crear una cuenta',
      },
      liked: {
         title: 'Me gusta',
         empty: {
            title: 'Actualmente está vacío aquí',
            subtitle:
               "Para agregar un mensaje a Me gusta, simplemente presiona y mantén presionado el mensaje,\n luego selecciona 'A Me gusta' en el menú contextual",
         },
      },
      chats: {
         title: 'Chats',
         empty: {
            title: 'Está un poco vacío aquí…',
            subtitle_1: 'Toca el',
            subtitle_2: `para comenzar tu fascinante \n viaje en el mundo de 'Be > Closer' \n con tus caras familiares favoritas.`,
         },
      },
      create_conversation: {
         warning: {
            part_1: 'Este contenido puede violar nuestras',
            terms_of_use: 'condiciones de uso',
            usage_policies: 'políticas de uso',
            part_2: 'o',
         },
         step_2: {
            title: 'Crear conversación',
            subtitle_1:
               'Ingresa el nombre y apellido o el apodo de la persona con la que deseas comunicarte.',
            subtitle_2:
               'Para obtener resultados de búsqueda óptimos, proporciona una descripción',
         },
         step_3: {
            title: 'Selecciona tu compañero',
         },
         matches_found: 'coincidencias encontradas',
         match_found: 'coincidencia encontrada',
         didnt_find: '¿No encontraste a tu compañero de conversación?',
      },
      settings: {
         title: 'Configuración',
         list: {
            profile: 'Perfil',
            privacy_and_security: 'Privacidad y seguridad',
            language: 'Idioma',
            report_bug: 'Reportar error',
            terms_of_use: 'Términos de uso',
            privacy_policy: 'Política de privacidad',
         },
         logoutBtn: 'Cerrar sesión',
      },
      profile: {
         title: 'Perfil',
         bio_optional: 'Biografía (opcional)',
         hint_1: 'Ingrese su nombre',
         hint_2:
            'En tu biografía, comparte lo que te gustaría que tu compañero de conversación supiera sobre ti. Esto ayudará a\n entregar respuestas que sean más precisas y mejor adaptadas\n a tus necesidades',
      },
      privacy_and_security: {
         change_pass: 'Cambiar contraseña',
      },
      preference: {
         step_1: {
            title: 'Elijamos a tu primer compañero de conversación',
            subtitle:
               'Configura tus preferencias y te ayudaremos a encontrar un compañero de conversación. ¡Selecciona tus campos favoritos y te recomendaremos las mejores personalidades para conversar!',
            btn: 'Configura tus preferencias',
            names: {
               cristiano_ronaldo: 'Cristiano \nRonaldo',
               dwight_d_eisenhower: 'Dwight\nD. Eisenhower',
               oprah_winfrey: 'Oprah \nWinfrey',
               stephen_king: 'Stephen \nKing',
               choose_your_own_preference:
                  'Elige \n tus propias \npreferencias',
               anyone_from_your_idols: 'Cualquiera de tus ídolos',
               marilyn_monroe: 'Marilyn \nMonroe',
               frida_kahlo: 'Frida \nKahlo',
               quentin_tarantino: 'Quentin \nTarantino',
               albert_einstein: 'Albert \nEinstein',
            },
         },
         step_2: {
            title: 'Elige tus intereses',
            btn: 'Guardar preferencias',
            tag_labels: {
               sports: 'Deportes',
               film_television: 'Cine y Televisión',
               science: 'Ciencia',
               music: 'Música',
               art: 'Arte',
               politics: 'Política',
               theatre: 'Teatro',
               health_medicine: 'Salud y Medicina',
               history_culture: 'Historia y Cultura',
               journalism: 'Periodismo',
               law_justice: 'Derecho y Justicia',
               media: 'Medios',
               exploration_adventure: 'Exploración y Aventura',
               technology: 'Tecnología',
               business: 'Negocios',
               education: 'Educación',
               philosophy: 'Filosofía',
               comedy: 'Comedia',
               design: 'Diseño',
               culinary_arts: 'Artes Culinarias',
               literature: 'Literatura',
               military: 'Militar',
               fashion: 'Moda',
               gaming: 'Juegos',
               finance: 'Finanzas',
            },
            hint: 'Por favor, selecciona hasta 5 temas que más te interesen.',
         },
         step_3: {
            title: 'Seleccionar Compañero de Conversación',
            btn: 'Iniciar una Conversación',
         },
         skipBtn: 'Omitir por ahora',
      },
      change_password: {
         title: 'Cambiar contraseña',
         hint: ' Para continuar, confirma tu identidad ingresando tu\n contraseña actual',
         hint_2: 'Establece una nueva contraseña segura',
         hint_3: 'Repite la contraseña que ingresaste',
         hint_4:
            'Proporciona una pista: ingresa un recordatorio para ayudarte a recordar tu contraseña si es necesario',
         re_enter_pass: 'Reingresa la contraseña',
         hint_optional: 'Pista (opcional)',
      },
      report_bug: {
         title: 'Reportar error',
         hint: 'Por favor, detalla tu problema o proporciona comentarios',
      },

      recovery_pass: {
         title: 'Recuperación de contraseña',
         hint: 'Te enviaremos un correo electrónico con instrucciones para restablecer tu contraseña.',
      },
   },
   conversation: {
      date: {
         today: 'Hoy',
      },
      placeholder: 'Mensaje',
   },
   settings: {
      title: 'Configuración',
      privacy_and_security: 'Privacidad y seguridad',
      language: 'Idioma',
      report_bug: 'Reportar error',
      terms_of_use: 'Términos de uso',
   },
   profile: {
      title: 'Editar perfil',
      bio: 'Biografía',
      bio_optional: 'Biografía (opcional)',
      bio_hint:
         'En tu biografía, comparte lo que te gustaría que tu compañero de conversación supiera sobre ti. Esto ayudará a entregar respuestas que sean más precisas y mejor adaptadas a tus necesidades.',
   },
   privacy: {
      change_pass: 'Cambiar contraseña',
      MFA: 'Verificación en dos pasos',
   },
   validation_messages: {
      required: 'Este campo es obligatorio.',
      titleMaxLength: 'El título puede tener como máximo {{count}} caracteres.',
      invalidEmailFormat: 'Formato de correo electrónico no válido.',
      passLength: 'La contraseña debe tener al menos {{count}} caracteres',
      passUppercase: 'La contraseña debe contener al menos una letra mayúscula',
      passSpecialChar:
         'La contraseña debe contener al menos un carácter especial',
      emailAlreadyRegistered: 'Este correo electrónico ya está registrado.',
      failedLogin:
         'Error al iniciar sesión. Por favor, verifica tus credenciales.',
      matchPass: 'Las contraseñas deben coincidir',
      confirmPass: 'Confirmar contraseña es obligatorio',
      letterOnly: 'Solo se permiten letras.',
   },
   common: {
      loading: 'Cargando',
      cancel: 'Cancelar',
      delete: 'Eliminar',
      create: 'Crear',
      check: 'Comprobar',
      send: 'Enviar',
      update: 'Actualizar',
      title: 'Título',
      subtitle: 'Subtítulo',
      search: 'Buscar',
      name: 'Nombre',
      description: 'Descripción',
      description_optional: 'Descripción (opcional)',
      email: 'Correo electrónico',
      password: 'Contraseña',
      back: 'Atrás',
      edit: 'Editar',
      pin: 'Fijar',
      unpin: 'Desfijar',
      done: 'Hecho',
      next: 'Siguiente',
      select: 'Seleccionar',
      copy: 'Copiar',
      of: 'de',
      to_liked: 'A Me gusta',
      remove_like: 'Eliminar de Me gusta',
      waitingForNetwork: 'Esperando la red',
   },
   home: {
      title: 'El chathub de IA para interactuar con',
      subtitle:
         'Crea una cuenta o inicia sesión con las opciones a continuación',
      appleBtn: 'Continuar con Apple',
      googleBtn: 'Continuar con Google',
      emailBtn: 'Continuar con correo',
      hero_labels: {
         influencers: 'Influencers',
         artists: 'Artistas',
         actors: 'Actores',
         musicians: 'Músicos',
         youtubers: 'YouTubers',
         bloggers: 'Bloggers',
         entrepreneurs: 'Emprendedores',
         athletes: 'Atletas',
         authors: 'Autores',
         fashionIcons: 'Íconos de la moda',
         models: 'Modelos',
         chefs: 'Chefs',
         politicians: 'Políticos',
         activists: 'Activistas',
         scientists: 'Científicos',
         techInnovators: 'Innovadores tecnológicos',
         businessLeaders: 'Líderes empresariales',
         professionalGamers: 'Jugadores profesionales',
         podcasters: 'Podcasters',
         dancers: 'Bailarines',
         photographers: 'Fotógrafos',
         filmDirectors: 'Directores de cine',
         visualArtists: 'Artistas visuales',
         comedians: 'Comediantes',
         socialMediaStars: 'Estrellas de las redes sociales',
         journalists: 'Periodistas',
         radioPersonalities: 'Personalidades de radio',
         motivationalSpeakers: 'Oradores motivacionales',
         illustrators: 'Ilustradores',
         graphicDesigners: 'Diseñadores gráficos',
         djs: 'DJs',
         vloggers: 'Vloggers',
         stagePerformers: 'Artistas de escenario',
         writers: 'Escritores',
         cinematographers: 'Cineastas',
         fashionDesigners: 'Diseñadores de moda',
         makeupArtists: 'Maquilladores',
         publicSpeakers: 'Oradores públicos',
         environmentalists: 'Ambientalistas',
         historicalFigures: 'Figuras históricas',
         fictionalCharacters: 'Personajes ficticios',
         philanthropists: 'Filántropos',
         anyOfYourIdols: 'Cualquiera de tus ídolos',
      },
   },
   policy: {
      item_1: 'Al registrarte, aceptas nuestros',
      terms_of_use: 'Términos de servicio',
      privacy_and_security: 'Política de privacidad',
      and: 'y',
   },
   bottom_navigation: {
      liked: 'Me gusta',
      chats: 'Chats',
      settings: 'Configuración',
   },
   toast_messages: {
      copied: 'Copiado',
      forwarded_to_liked: 'Enviado a Me gusta',
      profile_updated: 'Perfil actualizado con éxito',
      report_bug: 'Error reportado con éxito.',
      password_changed: 'Contraseña cambiada con éxito',
      reset_link:
         'El enlace de restablecimiento se ha enviado a tu correo electrónico',
   },
   modals: {
      delete_chat: {
         title: 'Eliminar chat',
         subtitle: '¿Estás seguro de que deseas eliminar el chat con {{name}}?',
      },
      delete_liked: {
         title: 'Eliminar Me gusta',
         subtitle:
            '¿Estás seguro de que deseas eliminar este mensaje de la lista de Me gusta?',
      },
      delete_account: {
         title: 'Eliminar cuenta',
         subtitle:
            '¿Estás seguro de que deseas eliminar tu cuenta? Todas tus conversaciones se eliminarán permanentemente y no podrán recuperarse.',
      },
   },
}

export default translation
