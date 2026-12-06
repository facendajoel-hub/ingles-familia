// ============================================================================
// FAMILY ENGLISH PRO - CURRICULUM.JS (UNIDAD 1: 45 EJERCICIOS COMPLETOS)
// ============================================================================
window.UNIT_CONTENT_BANK = window.UNIT_CONTENT_BANK || {};
window.UNIT_CONTENT_BANK['1'] = {
  reading: {
    title: 'Meeting Neighbors & New Colleagues (Saludos y Presentaciones)',
    lines: [
      { speaker: 'Liam', en: 'Good morning! I do not think we have met yet. My name is Liam, and I just moved into apartment 4B yesterday. I am originally from Toronto, so everything in this neighborhood is still brand new to me. Nice to meet you!', es: '¡Buenos días! Creo que aún no nos conocemos. Me llamo Liam y me acabo de mudar al apartamento 4B ayer. Soy originario de Toronto, así que todo en este vecindario es completamente nuevo para mí. ¡Mucho gusto en conocerte!' },
      { speaker: 'Sofia', en: 'Welcome to the building, Liam! I am Sofia, and I live right across the hall in 4A. It is a pleasure to meet you. If you ever need recommendations for good coffee shops, supermarkets, or bus routes around here, please feel free to ask me anytime.', es: '¡Bienvenido al edificio, Liam! Soy Sofia y vivo justo al otro lado del pasillo, en el 4A. Es un placer conocerte. Si alguna vez necesitas recomendaciones de buenas cafeterías, supermercados o rutas de autobús por aquí, por favor siéntete libre de preguntarme en cualquier momento.' },
      { speaker: 'Liam', en: 'Thank you so much, Sofia! By the way, how long have you lived in this building?', es: '¡Muchas gracias, Sofia! Por cierto, ¿cuánto tiempo llevas viviendo en este edificio?' },
      { speaker: 'Sofia', en: 'I have lived here for three years. It is very quiet and safe. Have a wonderful day, and see you around!', es: 'Vivo aquí desde hace tres años. Es muy tranquilo y seguro. ¡Que tengas un excelente día, nos vemos por ahí!' },
      { speaker: 'Liam', en: 'You too, Sofia! Have a great morning.', es: '¡Igualmente, Sofia! Que tengas una excelente mañana.' }
    ],
    questions: [
      { question: 'Why is everything in the neighborhood new to Liam?', options: ['He moved into apartment 4B yesterday from Toronto.', 'He works at a coffee shop across the hall.', 'He is visiting Sofia for the weekend.'], answer: 0 },
      { question: 'Where does Sofia live?', options: ['In apartment 4B', 'Right across the hall in 4A', 'In Toronto'], answer: 1 },
      { question: 'What does Sofia offer to recommend to Liam?', options: ['Coffee shops, supermarkets, and bus routes', 'Hotels and airports', 'Schools and hospitals'], answer: 0 },
      { question: 'How long has Sofia lived in the building?', options: ['For three years', 'Since yesterday', 'For six months'], answer: 0 },
      { question: 'How does Sofia describe the building?', options: ['Noisy and expensive', 'Very quiet and safe', 'Old and crowded'], answer: 1 },
      { question: 'What expression does Sofia use to say goodbye casually?', options: ['Nice to meet you!', 'See you around!', 'Welcome to Toronto!'], answer: 1 },
      { question: 'Which apartment did Liam just move into?', options: ['Apartment 4A', 'Apartment 4B', 'Apartment 3B'], answer: 1 }
    ]
  },
  chunks: [
    { chunk: 'Please feel free to ask me anytime', meaning: 'Por favor, siéntete libre de preguntarme en cualquier momento', example: 'If you need recommendations around here, please feel free to ask me anytime.', options: ['Por favor, siéntete libre de preguntarme en cualquier momento', 'No me preguntes nada ahora', 'Estoy ocupado en este momento'], answer: 0 },
    { chunk: 'Right across the hall', meaning: 'Justo al otro lado del pasillo', example: 'I am Sofia, and I live right across the hall in 4A.', options: ['Al final de la calle', 'Justo al otro lado del pasillo', 'En el primer piso'], answer: 1 },
    { chunk: 'Still brand new to me', meaning: 'Todavía completamente nuevo para mí', example: 'I arrived yesterday, so everything in this neighborhood is still brand new to me.', options: ['Ya conozco todo muy bien', 'Todavía completamente nuevo para mí', 'Es demasiado viejo para mí'], answer: 1 },
    { chunk: 'See you around!', meaning: '¡Nos vemos por ahí!', example: 'Have a wonderful day, Liam, and see you around!', options: ['¡Nos vemos por ahí!', '¡Mucho gusto en conocerte!', '¡Bienvenido al edificio!'], answer: 0 },
    { chunk: 'I just moved into...', meaning: 'Me acabo de mudar a...', example: 'My name is Liam, and I just moved into apartment 4B yesterday.', options: ['Me acabo de mudar a...', 'Trabajo cerca de...', 'Salgo de viaje hacia...'], answer: 0 },
    { chunk: 'Error Correction: "¿Cuál frase es correcta en inglés?"', meaning: 'En inglés se usa el verbo TO BE (am/is/are) para presentarse y decir origen, nunca "have" ni "of".', example: 'Correcto: I am Liam and I am from Toronto.', options: ['I am Liam and I am from Toronto.', 'I have Liam and I am of Toronto.', 'My name are Liam from Toronto.'], answer: 0 },
    { chunk: 'Error Correction: "¿Cómo responder cuando te dicen Nice to meet you?"', meaning: 'La respuesta natural incluye "too" al final.', example: 'A: Nice to meet you! — B: Nice to meet you too!', options: ['Nice to meet you yesterday!', 'Nice to meet you too!', 'Yes, I am meet you.'], answer: 1 },
    { chunk: 'Error Correction: "¿Cómo preguntar de dónde es alguien?"', meaning: 'La preposición "from" siempre va al final de la pregunta.', example: 'Correcto: Where are you from?', options: ['From where you are?', 'Where are you from?', 'Where you from are?'], answer: 1 }
  ],
  builders: [
    { prompt: 'Active Recall · Construye la frase de presentación sin mirar:', target: 'I do not think we have met yet', translation: 'Creo que aún no nos conocemos' },
    { prompt: 'Active Recall · Construye la bienvenida formal:', target: 'It is a pleasure to meet you', translation: 'Es un placer conocerte' },
    { prompt: 'Active Recall · Construye el ofrecimiento de ayuda:', target: 'Please feel free to ask me anytime', translation: 'Por favor siéntete libre de preguntarme en cualquier momento' },
    { prompt: 'Active Recall · Pregunta cuánto tiempo lleva viviendo ahí:', target: 'How long have you lived in this building', translation: '¿Cuánto tiempo llevas viviendo en este edificio?' },
    { prompt: 'Active Recall · Describe el edificio como tranquilo y seguro:', target: 'It is very quiet and safe', translation: 'Es muy tranquilo y seguro' },
    { prompt: 'Active Recall · Di de dónde eres originalmente:', target: 'I am originally from Toronto', translation: 'Soy originario de Toronto' }
  ],
  cloze: [
    { dialogue: 'Liam: Good morning! I do not think we have _____ yet.<br>Sofia: Nice to meet you!', options: ['met', 'meet', 'meeting'], answer: 0 },
    { dialogue: 'Sofia: Welcome to the building! I live right _____ the hall in 4A.', options: ['across', 'between', 'under'], answer: 0 },
    { dialogue: 'Liam: I am originally _____ Toronto, so everything is new to me.', options: ['of', 'from', 'in'], answer: 1 },
    { dialogue: 'Sofia: I have lived here _____ three years. It is very quiet and safe.', options: ['since', 'for', 'during'], answer: 1 },
    { dialogue: 'Sofia: If you ever need recommendations, please feel _____ to ask me anytime.', options: ['free', 'open', 'ready'], answer: 0 },
    { dialogue: 'Liam: Thank you so much! By the _____, how long have you lived here?', options: ['road', 'way', 'street'], answer: 1 }
  ],
  dictations: [
    { en: 'Good morning! My name is Liam and I just moved into apartment 4B yesterday.', es: '¡Buenos días! Me llamo Liam y me acabo de mudar al apartamento 4B ayer.' },
    { en: 'I am originally from Toronto, so everything in this neighborhood is still brand new to me.', es: 'Soy originario de Toronto, así que todo en este vecindario es completamente nuevo para mí.' },
    { en: 'Welcome to the building! I live right across the hall in 4A.', es: '¡Bienvenido al edificio! Vivo justo al otro lado del pasillo en el 4A.' },
    { en: 'Please feel free to ask me anytime if you need recommendations.', es: 'Por favor siéntete libre de preguntarme en cualquier momento si necesitas recomendaciones.' },
    { en: 'I have lived here for three years and it is very quiet and safe.', es: 'Vivo aquí desde hace tres años y es muy tranquilo y seguro.' },
    { en: 'It is a pleasure to meet you. Have a wonderful day, and see you around!', es: 'Es un placer conocerte. ¡Que tengas un excelente día, nos vemos por ahí!' }
  ],
  listening: [
    { audio: 'Good morning! I do not think we have met yet. My name is Liam, and I just moved into apartment 4B yesterday.', question: 'When did Liam move into apartment 4B?', options: ['Yesterday', 'Three years ago', 'Last week'], answer: 0 },
    { audio: 'If you ever need recommendations for good coffee shops, supermarkets, or bus routes around here, please feel free to ask me anytime.', question: 'What does Sofia offer to recommend?', options: ['Coffee shops, supermarkets, and bus routes', 'Hotels and restaurants', 'Schools and hospitals'], answer: 0 },
    { audio: 'I have lived here for three years. It is very quiet and safe. Have a wonderful day, and see you around!', question: 'How long has Sofia lived in the building?', options: ['For three years', 'For two months', 'Since yesterday'], answer: 0 },
    { audio: 'I am originally from Toronto, so everything in this neighborhood is still brand new to me.', question: 'Where is Liam originally from?', options: ['Toronto', 'London', 'New York'], answer: 0 },
    { audio: 'Welcome to the building, Liam! I am Sofia, and I live right across the hall in 4A.', question: 'Where is Sofia\'s apartment located?', options: ['Right across the hall in 4A', 'Next to the elevator in 2B', 'On the first floor in 1A'], answer: 0 }
  ],
  video: {
    title: 'Inmersión Real: Saludos y Presentaciones Naturales en Inglés',
    query: 'English conversation meeting neighbors greetings introductions natural speed',
    tip: 'Escucha el diálogo sin traducir mentalmente. Enfócate en cómo se conectan las palabras en "Nice to meet you" y "Where are you from?".'
  },
  pronunciation: [
    { en: 'Nice to meet you!', es: '¡Mucho gusto en conocerte!' },
    { en: 'I do not think we have met yet.', es: 'Creo que aún no nos conocemos.' },
    { en: 'I live right across the hall in 4A.', es: 'Vivo justo al otro lado del pasillo en el 4A.' },
    { en: 'Please feel free to ask me anytime.', es: 'Por favor siéntete libre de preguntarme en cualquier momento.' },
    { en: 'I am originally from Toronto, so everything here is brand new to me.', es: 'Soy originario de Toronto, así que todo aquí es completamente nuevo para mí.' },
    { en: 'It is a pleasure to meet you. Have a wonderful day, and see you around!', es: 'Es un placer conocerte. ¡Que tengas un excelente día, nos vemos por ahí!' },
    { en: 'How long have you lived in this building?', es: '¿Cuánto tiempo llevas viviendo en este edificio?' }
  ]
};
// ============================================================================
// FAMILY ENGLISH PRO - CURRICULUM.JS (UNIDAD 2: 50 EJERCICIOS COMPLETOS)
// ============================================================================
window.UNIT_CONTENT_BANK['2'] = {x  
  reading: {
    title: 'Exchanging Phone Numbers & Ages (Números, Edad y Teléfonos)',
    lines: [
      { speaker: 'Liam', en: 'Good afternoon, Sofia! Are you registering for the new English class at the community center today?', es: '¡Buenas tardes, Sofia! ¿Te estás inscribiendo hoy en la nueva clase de inglés del centro comunitario?' },
      { speaker: 'Sofia', en: 'Yes, I am! The receptionist is asking for my personal information on this form. By the way, how old are you, Liam?', es: '¡Sí! La recepcionista me está pidiendo mi información personal en este formulario. Por cierto, ¿cuántos años tienes, Liam?' },
      { speaker: 'Liam', en: 'I am twenty-eight years old. What about you? And how old is your younger brother, Carlos?', es: 'Tengo veintiocho años. ¿Y tú? ¿Y cuántos años tiene tu hermano menor, Carlos?' },
      { speaker: 'Sofia', en: 'I am thirty years old, and Carlos is thirteen. People often confuse thirteen and thirty when I say them fast!', es: 'Tengo treinta años y Carlos tiene trece. ¡La gente suele confundir trece y treinta cuando los digo rápido!' },
      { speaker: 'Liam', en: 'That happens all the time! Hey, what is your phone number so we can share study notes?', es: '¡Eso pasa todo el tiempo! Oye, ¿cuál es tu número de teléfono para que podamos compartir apuntes de estudio?' },
      { speaker: 'Sofia', en: 'Sure! My phone number is eight-oh-nine, double five, four-three-two-one. Please send me a message later!', es: '¡Claro! Mi número de teléfono es ocho-cero-nueve, doble cinco, cuatro-tres-dos-uno. ¡Por favor envíame un mensaje más tarde!' }
    ],
    questions: [
      { question: 'Where are Liam and Sofia registering for the new English class?', options: ['At the community center', 'At the airport', 'At a supermarket'], answer: 0 },
      { question: 'How old is Liam?', options: ['Twenty-eight years old', 'Thirty years old', 'Thirteen years old'], answer: 0 },
      { question: 'How old is Sofia?', options: ['Thirteen years old', 'Twenty-eight years old', 'Thirty years old'], answer: 2 },
      { question: 'How old is Sofia\'s younger brother, Carlos?', options: ['Thirty', 'Thirteen', 'Three'], answer: 1 },
      { question: 'Which numbers do people often confuse when Sofia says them fast?', options: ['Thirteen and thirty', 'Eight and nine', 'Four and five'], answer: 0 },
      { question: 'How does Sofia pronounce the digit 0 in her phone number?', options: ['Like the letter "oh"', 'Like the word "nothing"', 'She skips it'], answer: 0 },
      { question: 'What is Sofia\'s phone number?', options: ['809-554-321', '829-443-210', '809-543-211'], answer: 0 },
      { question: 'Why does Liam ask for Sofia\'s phone number?', options: ['To share study notes', 'To order food', 'To call a taxi'], answer: 0 }
    ]
  },
  chunks: [
    { chunk: 'How old are you?', meaning: '¿Cuántos años tienes?', example: 'By the way, how old are you, Liam?', options: ['¿Cuántos años tienes?', '¿Dónde vives?', '¿Qué hora es?'], answer: 0 },
    { chunk: 'I am twenty-eight years old.', meaning: 'Tengo veintiocho años.', example: 'I am twenty-eight years old and I live in the city.', options: ['Tengo ochenta y dos años.', 'Tengo veintiocho años.', 'Él tiene veintiocho años.'], answer: 1 },
    { chunk: 'What is your phone number?', meaning: '¿Cuál es tu número de teléfono?', example: 'Hey, what is your phone number so we can share study notes?', options: ['¿Tienes un teléfono nuevo?', '¿Dónde está tu teléfono?', '¿Cuál es tu número de teléfono?'], answer: 2 },
    { chunk: 'Eight-oh-nine, double five...', meaning: 'Ocho-cero-nueve, doble cinco... (0 = "oh", dígitos repetidos = "double")', example: 'My phone number is eight-oh-nine, double five, four-three-two-one.', options: ['Ocho-cero-nueve, doble cinco...', 'Ochenta y nueve, cincuenta y cinco...', 'Ocho-diez-nueve, cinco...'], answer: 0 },
    { chunk: 'That happens all the time!', meaning: '¡Eso pasa todo el tiempo!', example: 'People confuse thirteen and thirty. — That happens all the time!', options: ['¡Eso nunca pasa!', '¡Eso pasa todo el tiempo!', '¡Qué buena idea!'], answer: 1 },
    { chunk: 'Error Correction: "¿Cómo se dice la edad en inglés?"', meaning: 'En inglés nunca usamos "have" para la edad; siempre usamos el verbo TO BE (am/is/are).', example: 'Correcto: I am thirty years old.', options: ['I have thirty years.', 'I am thirty years old.', 'I has thirty years old.'], answer: 1 },
    { chunk: 'Error Correction: "¿Cómo diferenciar 13 y 30 al pronunciar?"', meaning: 'En los números -teen (13-19) el acento va al final (thirTEEN); en -ty (20-90) va al inicio (THIRty).', example: 'Correcto: Carlos is thirTEEN, and Sofia is THIRty.', options: ['Thirteen y thirty suenan exactamente igual.', 'En thirTEEN el acento va al final y en THIRty al principio.', 'Se escriben igual pero significan distinto.'], answer: 1 },
    { chunk: 'Error Correction: "¿Cómo preguntar la edad de una mujer?"', meaning: 'Para ella (she) siempre usamos "is" después de "How old".', example: 'Correcto: How old is your sister Elena?', options: ['How old are your sister Elena?', 'How old is your sister Elena?', 'How many years have Elena?'], answer: 1 },
    { chunk: 'Please send me a message later!', meaning: '¡Por favor envíame un mensaje más tarde!', example: 'Here is my number. Please send me a message later!', options: ['¡Por favor llámame ayer!', '¡Por favor envíame un mensaje más tarde!', '¡No me escribas hoy!'], answer: 1 }
  ],
  builders: [
    { prompt: 'Active Recall · Di tu edad correctamente en inglés (28 años):', target: 'I am twenty eight years old', translation: 'Tengo veintiocho años' },
    { prompt: 'Active Recall · Pregunta la edad a otra persona:', target: 'How old are you today', translation: '¿Cuántos años tienes hoy?' },
    { prompt: 'Active Recall · Pregunta el número de teléfono:', target: 'What is your phone number please', translation: '¿Cuál es tu número de teléfono, por favor?' },
    { prompt: 'Active Recall · Comparte el inicio de un número dígito por dígito:', target: 'My phone number is eight oh nine', translation: 'Mi número de teléfono es ocho-cero-nueve' },
    { prompt: 'Active Recall · Di que tu hermano tiene trece años:', target: 'My brother is thirteen years old', translation: 'Mi hermano tiene trece años' },
    { prompt: 'Active Recall · Di que ella tiene treinta años:', target: 'She is thirty years old now', translation: 'Ella tiene treinta años ahora' },
    { prompt: 'Active Recall · Pide que te envíen un mensaje más tarde:', target: 'Please send me a message later', translation: 'Por favor envíame un mensaje más tarde' }
  ],
  cloze: [
    { dialogue: 'Sofia: How old are you, Liam?<br>Liam: _____ twenty-eight years old.', options: ['I am', 'I have', 'I has'], answer: 0 },
    { dialogue: 'Liam: _____ is your phone number?<br>Sofia: It is 809-554-321.', options: ['Where', 'Who', 'What'], answer: 2 },
    { dialogue: 'Liam: How old is your sister Elena?<br>Sofia: _____ nineteen years old.', options: ['She is', 'She have', 'He are'], answer: 0 },
    { dialogue: 'Sofia: Is Carlos thirty years old?<br>Liam: No, he is _____ years old.', options: ['three', 'thirteen', 'thirty-one'], answer: 1 },
    { dialogue: 'Liam: How old _____ your parents?<br>Sofia: They are sixty-two years old.', options: ['is', 'am', 'are'], answer: 2 },
    { dialogue: 'Sofia: My number has a zero: 809. How do you say 0?<br>Liam: You say _____.', options: ['oh', 'ten', 'none'], answer: 0 },
    { dialogue: 'Liam: _____ old is your cousin?<br>Sofia: He is fifteen.', options: ['What', 'Who', 'How'], answer: 2 },
    { dialogue: 'Sofia: Are you fifty years old?<br>Liam: No, I _____ forty-six.', options: ['am', 'is', 'are'], answer: 0 }
  ],
  dictations: [
    { en: 'Good afternoon! My name is Sofia and I am thirty years old.', es: '¡Buenas tardes! Mi nombre es Sofia y tengo treinta años.' },
    { en: 'What is your phone number? My number is eight-oh-nine.', es: '¿Cuál es tu número de teléfono? Mi número es ocho-cero-nueve.' },
    { en: 'My younger brother Carlos is thirteen years old today.', es: 'Mi hermano menor Carlos tiene trece años hoy.' },
    { en: 'Please send me a message at double five, four-three-two-one.', es: 'Por favor envíame un mensaje al doble cinco, cuatro-tres-dos-uno.' },
    { en: 'Liam is twenty-eight years old and he lives in Toronto.', es: 'Liam tiene veintiocho años y vive en Toronto.' },
    { en: 'People often confuse thirteen and thirty when we speak fast.', es: 'La gente suele confundir trece y treinta cuando hablamos rápido.' },
    { en: 'How old are your parents? They are sixty-five years old.', es: '¿Cuántos años tienen tus padres? Tienen sesenta y cinco años.' }
  ],
  listening: [
    { audio: 'I am twenty-eight years old. What about you? And how old is your younger brother, Carlos?', question: 'How old is Liam?', options: ['Twenty-eight years old', 'Thirty years old', 'Eighteen years old'], answer: 0 },
    { audio: 'I am thirty years old, and Carlos is thirteen. People often confuse thirteen and thirty when I say them fast!', question: 'How old is Carlos?', options: ['Thirteen', 'Thirty', 'Three'], answer: 0 },
    { audio: 'Sure! My phone number is eight-oh-nine, double five, four-three-two-one. Please send me a message later!', question: 'Which digits are repeated ("double") in Sofia\'s phone number?', options: ['Five (55)', 'Nine (99)', 'One (11)'], answer: 0 },
    { audio: 'Good afternoon, Sofia! Are you registering for the new English class at the community center today?', question: 'Where are they registering for the English class?', options: ['At the community center', 'At the library', 'At the train station'], answer: 0 },
    { audio: 'My sister Elena is nineteen years old and my cousin is forty-two.', question: 'How old is Elena?', options: ['Nineteen years old', 'Ninety years old', 'Forty-two years old'], answer: 0 }
  ],
    video: {
    title: 'A1 English Lesson 3 – Numbers, Age and Phone Numbers',
    videoId: 'Fd32AEjTVpQ',
    embedUrl: 'https://youtube.com',
    url: 'https://www.youtube.com/watch?v=Fd32AEjTVpQ',
    query: 'A1 English Lesson 3 Numbers Age and Phone Numbers',
    tip: 'Escucha cómo el profesor marca el acento entre 13 (thirTEEN) y 30 (THIRty), recuerda usar "I am" para la edad y practica con un número inventado sin compartir datos reales.',
    questions: [
      {
        question: '🎥 Pregunta 1 del Video: What is the main difference between 13 and 30 in English?',
        options: [
          'They are spelled the exact same way',
          'The word stress (accent) is on a different syllable',
          '30 is never used for ages'
        ],
        answer: 1
      },
      {
        question: '🎥 Pregunta 2 del Video: Which verb must you use to say your age in English?',
        options: [
          'I have (I have 20 years)',
          'I am (I am 20 years old)',
          'I do (I do 20)'
        ],
        answer: 1
      },
      {
        question: '🎥 Pregunta 3 del Video: What safety advice does the lesson give at the end?',
        options: [
          'Always use a made-up phone number and never share private details online',
          'Write your real phone number in the comments',
          'Skip the zero when reading phone numbers'
        ],
        answer: 0
      }
    ]
  },
  pronunciation: [
    { en: 'How old are you?', es: '¿Cuántos años tienes?' },
    { en: 'I am twenty-eight years old.', es: 'Tengo veintiocho años.' },
    { en: 'What is your phone number?', es: '¿Cuál es tu número de teléfono?' },
    { en: 'My number is eight-oh-nine, double five, four-three-two-one.', es: 'Mi número es ocho-cero-nueve, doble cinco, cuatro-tres-dos-uno.' },
    { en: 'Carlos is thirteen and Sofia is thirty.', es: 'Carlos tiene trece y Sofia tiene treinta.' },
    { en: 'Please send me a message later!', es: '¡Por favor envíame un mensaje más tarde!' }
  ]
};
