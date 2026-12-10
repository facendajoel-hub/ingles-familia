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
window.UNIT_CONTENT_BANK['2'] = {  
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
// ============================================================================
// FAMILY ENGLISH PRO - CURRICULUM.JS (UNIDAD 3: 50 EJERCICIOS COMPLETOS)
// ============================================================================
window.UNIT_CONTENT_BANK['3'] = {
  reading: {
    title: 'Talking About Family & Possessives (La Familia y Posesivos)',
    lines: [
      { speaker: 'Sofia', en: 'Look at this photo on my phone, Liam! This is my family at our Sunday dinner.', es: '¡Mira esta foto en mi teléfono, Liam! Esta es mi familia en nuestra cena del domingo.' },
      { speaker: 'Liam', en: 'What a nice picture, Sofia! Who is the tall man standing next to your mother?', es: '¡Qué linda foto, Sofia! ¿Quién es el hombre alto que está al lado de tu madre?' },
      { speaker: 'Sofia', en: 'That is my father, David. He is a teacher, and his hobby is cooking for everyone. Next to him is my sister, Elena, with her husband.', es: 'Ese es mi padre, David. Él es profesor, y su pasatiempo es cocinar para todos. Al lado de él está mi hermana, Elena, con su esposo.' },
      { speaker: 'Liam', en: 'And who are the two children sitting in front of your parents?', es: '¿Y quiénes son los dos niños sentados delante de tus padres?' },
      { speaker: 'Sofia', en: 'The boy is my younger brother, Carlos, and the little girl is my niece, Maya. Their favorite game is soccer in the park.', es: 'El niño es mi hermano menor, Carlos, y la niña pequeña es mi sobrina, Maya. Su juego favorito es el fútbol en el parque.' },
      { speaker: 'Liam', en: 'You have a wonderful family! My parents live in Toronto, so I call them every weekend.', es: '¡Tienes una familia maravillosa! Mis padres viven en Toronto, así que los llamo cada fin de semana.' }
    ],
    questions: [
      { question: 'Where is Sofia\'s family in the photo?', options: ['At their Sunday dinner', 'At the airport', 'At a school'], answer: 0 },
      { question: 'What is Sofia\'s father\'s name and job?', options: ['His name is Carlos and he is a doctor', 'His name is David and he is a teacher', 'His name is Liam and he is a chef'], answer: 1 },
      { question: 'What is David\'s hobby?', options: ['Playing soccer', 'Cooking for everyone', 'Reading books'], answer: 1 },
      { question: 'Who is standing next to David in the photo?', options: ['Sofia\'s sister Elena and her husband', 'Liam\'s parents', 'Carlos\'s friends'], answer: 0 },
      { question: 'Who is Maya?', options: ['Sofia\'s mother', 'Sofia\'s niece', 'Liam\'s sister'], answer: 1 },
      { question: 'What is Carlos and Maya\'s favorite game?', options: ['Basketball', 'Tennis', 'Soccer in the park'], answer: 2 },
      { question: 'Where do Liam\'s parents live?', options: ['In Toronto', 'In Madrid', 'In London'], answer: 0 },
      { question: 'How often does Liam call his parents?', options: ['Every weekend', 'Once a year', 'Every morning'], answer: 0 }
    ]
  },
  chunks: [
    { chunk: 'Look at this photo on my phone!', meaning: '¡Mira esta foto en mi teléfono!', example: 'Look at this photo on my phone, Liam! This is my family.', options: ['¡Mira esta foto en mi teléfono!', '¡Apaga tu teléfono por favor!', '¿Dónde está mi teléfono?'], answer: 0 },
    { chunk: 'What a nice picture!', meaning: '¡Qué linda foto! / ¡Qué buena imagen!', example: 'What a nice picture, Sofia! Who is the tall man?', options: ['¡Qué foto tan borrosa!', '¡Qué linda foto! / ¡Qué buena imagen!', '¡No me gusta esa foto!'], answer: 1 },
    { chunk: 'Standing next to...', meaning: 'De pie al lado de... / Junto a...', example: 'Who is the tall man standing next to your mother?', options: ['Lejos de...', 'De pie al lado de... / Junto a...', 'Detrás de...'], answer: 1 },
    { chunk: 'His hobby / Her husband', meaning: 'Su pasatiempo (de él) / Su esposo (de ella)', example: 'David loves cooking; his hobby is great. Elena is here with her husband.', options: ['His = de ella, Her = de él', 'His = de él, Her = de ella', 'Ambos significan "nuestro"'], answer: 1 },
    { chunk: 'Their favorite game', meaning: 'Su juego favorito (de ellos / de ellas)', example: 'Carlos and Maya love sports; their favorite game is soccer.', options: ['Mi juego favorito', 'Tu juego favorito', 'Su juego favorito (de ellos)'], answer: 2 },
    { chunk: 'Error Correction: "¿Cómo decir \'su nombre\' cuando hablas de una mujer?"', meaning: 'En inglés el posesivo depende de quién posee: "her" para mujer y "his" para hombre.', example: 'Correcto: This is my sister. Her name is Elena.', options: ['This is my sister. His name is Elena.', 'This is my sister. Her name is Elena.', 'This is my sister. Your name is Elena.'], answer: 1 },
    { chunk: 'Error Correction: "¿Cómo decir \'mis padres\' en inglés?"', meaning: 'Los adjetivos posesivos en inglés NO tienen plural (nunca se dice "mys").', example: 'Correcto: My parents live in Toronto.', options: ['Mys parents live in Toronto.', 'My parents live in Toronto.', 'Me parents live in Toronto.'], answer: 1 },
    { chunk: 'Error Correction: "¿Qué significa \'parents\' en inglés?"', meaning: '"Parents" significa "padres" (mamá y papá). "Parientes" se dice "relatives".', example: 'Correcto: My mother and father are my parents.', options: ['Parents significa primos y tíos.', 'Parents significa mamá y papá.', 'Parents significa hermanos.'], answer: 1 },
    { chunk: 'Every weekend', meaning: 'Cada fin de semana / Todos los fines de semana', example: 'My parents live in Toronto, so I call them every weekend.', options: ['Cada fin de semana', 'El mes pasado', 'Todos los lunes'], answer: 0 }
  ],
  builders: [
    { prompt: 'Active Recall · Presenta a tu familia en una foto:', target: 'This is my family at Sunday dinner', translation: 'Esta es mi familia en la cena del domingo' },
    { prompt: 'Active Recall · Di cuál es el pasatiempo de tu padre (usando his):', target: 'His hobby is cooking for everyone', translation: 'Su pasatiempo es cocinar para todos' },
    { prompt: 'Active Recall · Presenta a tu hermana y a su esposo (usando her):', target: 'My sister is with her husband', translation: 'Mi hermana está con su esposo' },
    { prompt: 'Active Recall · Di dónde viven tus padres:', target: 'My parents live in Toronto now', translation: 'Mis padres viven en Toronto ahora' },
    { prompt: 'Active Recall · Habla del juego favorito de dos niños (usando their):', target: 'Their favorite game is soccer today', translation: 'Su juego favorito es el fútbol hoy' },
    { prompt: 'Active Recall · Pregunta quién es la mujer al lado de tu madre:', target: 'Who is standing next to your mother', translation: '¿Quién está al lado de tu madre?' },
    { prompt: 'Active Recall · Di que llamas a tu familia cada fin de semana:', target: 'I call my family every weekend', translation: 'Llamo a mi familia cada fin de semana' }
  ],
  cloze: [
    { dialogue: 'Liam: Who is that man?<br>Sofia: That is my father. _____ name is David.', options: ['Her', 'His', 'Its'], answer: 1 },
    { dialogue: 'Sofia: This is my sister Elena with _____ husband.', options: ['his', 'her', 'their'], answer: 1 },
    { dialogue: 'Liam: Where do _____ parents live?<br>Sofia: They live near the park.', options: ['you', 'your', 'yours'], answer: 1 },
    { dialogue: 'Sofia: Carlos and Maya love sports. _____ favorite game is soccer.', options: ['His', 'Her', 'Their'], answer: 2 },
    { dialogue: 'Liam: Look at this photo! This is _____ family in Canada.', options: ['my', 'me', 'I'], answer: 0 },
    { dialogue: 'Sofia: We love Sunday dinners. _____ family is very close.', options: ['We', 'Our', 'Us'], answer: 1 },
    { dialogue: 'Liam: Is David your uncle?<br>Sofia: No, he is my _____.', options: ['sister', 'mother', 'father'], answer: 2 },
    { dialogue: 'Sofia: Maya is my brother\'s daughter, so she is my _____.', options: ['niece', 'nephew', 'cousin'], answer: 0 }
  ],
  dictations: [
    { en: 'Look at this photo! This is my family at our Sunday dinner.', es: '¡Mira esta foto! Esta es mi familia en nuestra cena del domingo.' },
    { en: 'My father is a teacher and his hobby is cooking.', es: 'Mi padre es profesor y su pasatiempo es cocinar.' },
    { en: 'Next to him is my sister Elena with her husband.', es: 'Al lado de él está mi hermana Elena con su esposo.' },
    { en: 'My younger brother Carlos and my niece Maya love soccer.', es: 'A mi hermano menor Carlos y a mi sobrina Maya les encanta el fútbol.' },
    { en: 'Their favorite game is soccer in the park on Sundays.', es: 'Su juego favorito es el fútbol en el parque los domingos.' },
    { en: 'My parents live in Toronto, so I call them every weekend.', es: 'Mis padres viven en Toronto, así que los llamo cada fin de semana.' },
    { en: 'Who is the tall man standing next to your mother?', es: '¿Quién es el hombre alto que está de pie al lado de tu madre?' }
  ],
  listening: [
    { audio: 'That is my father, David. He is a teacher, and his hobby is cooking for everyone.', question: 'What is David\'s profession?', options: ['He is a teacher', 'He is a doctor', 'He is a driver'], answer: 0 },
    { audio: 'Next to him is my sister, Elena, with her husband.', question: 'Who is Elena with in the photo?', options: ['With her husband', 'With her teacher', 'With her neighbor'], answer: 0 },
    { audio: 'The boy is my younger brother, Carlos, and the little girl is my niece, Maya.', question: 'Who is Carlos?', options: ['Sofia\'s younger brother', 'Sofia\'s father', 'Liam\'s cousin'], answer: 0 },
    { audio: 'My parents live in Toronto, so I call them every weekend.', question: 'When does Liam call his parents?', options: ['Every weekend', 'Every Tuesday', 'Every night'], answer: 0 },
    { audio: 'Their favorite game is soccer in the park.', question: 'Where do they like to play soccer?', options: ['In the park', 'In the building', 'At the community center'], answer: 0 }
  ],
    video: {
    title: 'Inmersión Rápida: Pronombres Posesivos en Contexto (4 Minutos)',
    videoId: 'ywXLSQXGu-k',
    embedUrl: 'https://youtube.com',
    url: 'https://youtube.com',
    query: 'Possessive pronouns mine yours his hers ours theirs conversation',
    tip: 'Mira estos 4 minutos de diálogo entre Emma y Jack y fíjate cómo reemplazan el objeto usando "mine", "yours", "hers" y "ours".',
    questions: [
      {
        question: '🎥 Pregunta 1 del Video: How do you say "Ese teléfono es mío" without repeating "phone"?',
        options: ['That is my', 'That is mine', 'That is me'],
        answer: 1
      },
      {
        question: '🎥 Pregunta 2 del Video: Which word replaces "her bag" at the end of a sentence?',
        options: ['Her', 'Hers', 'She'],
        answer: 1
      },
      {
        question: '🎥 Pregunta 3 del Video: Which possessive word stays the same before a noun and alone?',
        options: ['His', 'Our', 'Your'],
        answer: 0
      }
    ]
  },
  pronunciation: [
    { en: 'This is my family at our Sunday dinner.', es: 'Esta es mi familia en nuestra cena del domingo.' },
    { en: 'His hobby is cooking for everyone.', es: 'Su pasatiempo es cocinar para todos.' },
    { en: 'My sister Elena is with her husband.', es: 'Mi hermana Elena está con su esposo.' },
    { en: 'Their favorite game is soccer in the park.', es: 'Su juego favorito es el fútbol en el parque.' },
    { en: 'My parents live in Toronto, so I call them every weekend.', es: 'Mis padres viven en Toronto, así que los llamo cada fin de semana.' },
    { en: 'You have a wonderful family!', es: '¡Tienes una familia maravillosa!' }
  ]
};
// ============================================================================
// FAMILY ENGLISH PRO - CURRICULUM.JS (UNIDAD 4: DÍAS, MESES Y LA HORA)
// ============================================================================
window.UNIT_CONTENT_BANK['4'] = {
  reading: {
    title: 'Days, Months & Telling the Time (Días, Meses y la Hora)',
    lines: [
      { speaker: 'Liam', en: 'Good morning, Sofia! What time is our next English study session?', es: '¡Buenos días, Sofia! ¿A qué hora es nuestra próxima sesión de estudio de inglés?' },
      { speaker: 'Sofia', en: 'Hi Liam! Our session is on Wednesday at half past six in the evening. Do not forget that days and months always start with a capital letter in English!', es: '¡Hola Liam! Nuestra sesión es el miércoles a las seis y media de la tarde. ¡No olvides que los días y los meses siempre empiezan con letra mayúscula en inglés!' },
      { speaker: 'Liam', en: 'Good reminder! Let me check my calendar. Today is Monday, October twelfth, right?', es: '¡Buen recordatorio! Déjame revisar mi calendario. Hoy es lunes 12 de octubre, ¿verdad?' },
      { speaker: 'Sofia', en: 'Yes! And next month, in November, we have a special speaking workshop on Saturday morning at nine o\'clock.', es: '¡Sí! Y el próximo mes, en noviembre, tenemos un taller especial de conversación el sábado por la mañana a las nueve en punto.' },
      { speaker: 'Liam', en: 'That sounds great! What time does it finish? I have lunch with my brother Carlos at quarter past one.', es: '¡Suena genial! ¿A qué hora termina? Almuerzo con mi hermano Carlos a la una y cuarto.' },
      { speaker: 'Sofia', en: 'It finishes at noon, so you will have plenty of time to meet him!', es: 'Termina al mediodía, ¡así que tendrás tiempo de sobra para encontrarte con él!' }
    ],
    questions: [
      { question: 'What day of the week is their next English study session?', options: ['On Wednesday', 'On Monday', 'On Saturday'], answer: 0 },
      { question: 'What time is the study session on Wednesday?', options: ['At half past six (6:30 PM)', 'At nine o\'clock (9:00 AM)', 'At noon (12:00 PM)'], answer: 0 },
      { question: 'What capitalization rule does Sofia remind Liam about?', options: ['Days and months always start with a capital letter', 'Numbers are always capitalized', 'Time expressions are always in uppercase'], answer: 0 },
      { question: 'What is today\'s date in the conversation?', options: ['Monday, October twelfth', 'Wednesday, November twelfth', 'Saturday, October tenth'], answer: 0 },
      { question: 'When is the special speaking workshop?', options: ['In November, on Saturday morning at 9:00', 'In October, on Monday night', 'In December, on Sunday afternoon'], answer: 0 },
      { question: 'What time does Liam have lunch with his brother Carlos?', options: ['At quarter past one (1:15)', 'At quarter to one (12:45)', 'At half past two (2:30)'], answer: 0 },
      { question: 'What time does the Saturday workshop finish?', options: ['At noon (12:00 PM)', 'At midnight (12:00 AM)', 'At three o\'clock'], answer: 0 },
      { question: 'Who is Liam having lunch with on Saturday?', options: ['His brother Carlos', 'His sister Elena', 'His neighbor Sofia'], answer: 0 }
    ]
  },
  chunks: [
    { chunk: 'What time is it? / What time is...?', meaning: '¿Qué hora es? / ¿A qué hora es...?', example: 'Excuse me, what time is our next English study session?', options: ['¿Qué día es hoy?', '¿Qué hora es? / ¿A qué hora es...?', '¿En qué mes estamos?'], answer: 1 },
    { chunk: 'On Wednesday / In November / At 6:30', meaning: 'Preposiciones de tiempo: ON + días, IN + meses/años, AT + horas exactas.', example: 'The class is on Wednesday at 6:30, and the workshop is in November.', options: ['ON para horas, AT para meses, IN para días.', 'ON para días, IN para meses, AT para horas.', 'Siempre se usa IN para todo.'], answer: 1 },
    { chunk: 'Half past six / Quarter past one', meaning: 'Las seis y media (6:30) / La una y cuarto (1:15)', example: 'Our session is at half past six, and lunch is at quarter past one.', options: ['Las seis y cuarto / La una y media', 'Las seis y media / La una y cuarto', 'Las cinco y media / Las dos menos cuarto'], answer: 1 },
    { chunk: 'At noon / At midnight', meaning: 'Al mediodía (12:00 PM) / A la medianoche (12:00 AM)', example: 'The morning workshop finishes right at noon.', options: ['Al mediodía / A la medianoche', 'Por la tarde / Por la madrugada', 'Ayer / Mañana'], answer: 0 },
    { chunk: 'Plenty of time', meaning: 'Tiempo de sobra / Mucho tiempo disponible', example: 'It finishes at noon, so you will have plenty of time!', options: ['Muy poco tiempo', 'Tiempo de sobra / Mucho tiempo', 'Llegar tarde'], answer: 1 },
    { chunk: 'Error Correction: "Días y meses siempre llevan MAYÚSCULA inicial"', meaning: 'A diferencia del español, en inglés Monday, Wednesday, October y November siempre van con mayúscula.', example: 'Correcto: Today is Monday, October twelfth.', options: ['Today is monday, october twelfth.', 'Today is Monday, October twelfth.', 'Today is MONDAY, october twelfth.'], answer: 1 },
    { chunk: 'Error Correction: "¿Cómo decir \'el lunes\' en inglés?"', meaning: 'Nunca uses "the" antes de un día de la semana; usa la preposición "on".', example: 'Correcto: We study English on Wednesday.', options: ['We study English the Wednesday.', 'We study English on Wednesday.', 'We study English in Wednesday.'], answer: 1 },
    { chunk: 'Error Correction: "¿Cómo decir una hora exacta en punto?"', meaning: 'Usa "o\'clock" únicamente con horas exactas (nine o\'clock), nunca con minutos.', example: 'Correcto: The class starts at nine o\'clock.', options: ['The class starts at nine thirty o\'clock.', 'The class starts at nine o\'clock.', 'The class starts in nine o\'clock.'], answer: 1 },
    { chunk: 'Good reminder!', meaning: '¡Buen recordatorio!', example: 'Use capital letters for months. — Good reminder, thank you!', options: ['¡Buen recordatorio!', '¡Mala idea!', '¡Qué tarde es!'], answer: 0 }
  ],
  builders: [
    { prompt: 'Active Recall · Pregunta a qué hora empieza la sesión:', target: 'What time is our study session', translation: '¿A qué hora es nuestra sesión de estudio?' },
    { prompt: 'Active Recall · Di que la clase es el miércoles a las seis y media:', target: 'Our class is on Wednesday at six thirty', translation: 'Nuestra clase es el miércoles a las seis y treinta' },
    { prompt: 'Active Recall · Di que hoy es lunes doce de octubre:', target: 'Today is Monday October twelfth', translation: 'Hoy es lunes doce de octubre' },
    { prompt: 'Active Recall · Di que el taller es en noviembre por la mañana:', target: 'The workshop is in November on Saturday morning', translation: 'El taller es en noviembre el sábado por la mañana' },
    { prompt: 'Active Recall · Di que almuerzas a la una y cuarto:', target: 'I have lunch at quarter past one', translation: 'Almuerzo a la una y cuarto' },
    { prompt: 'Active Recall · Di que la reunión termina al mediodía:', target: 'The morning meeting finishes at noon', translation: 'La reunión de la mañana termina al mediodía' },
    { prompt: 'Active Recall · Di que tienes tiempo de sobra hoy:', target: 'You have plenty of time today', translation: 'Tienes tiempo de sobra hoy' }
  ],
  cloze: [
    { dialogue: 'Liam: What day is our class?<br>Sofia: It is _____ Wednesday.', options: ['in', 'on', 'at'], answer: 1 },
    { dialogue: 'Sofia: What time does it start?<br>Liam: It starts _____ seven o\'clock.', options: ['at', 'on', 'in'], answer: 0 },
    { dialogue: 'Liam: When is your birthday?<br>Sofia: My birthday is _____ November.', options: ['at', 'on', 'in'], answer: 2 },
    { dialogue: 'Sofia: It is 6:30 PM. It is half _____ six in the evening.', options: ['to', 'past', 'quarter'], answer: 1 },
    { dialogue: 'Liam: It is 1:15 PM. It is _____ past one.', options: ['half', 'quarter', 'noon'], answer: 1 },
    { dialogue: 'Sofia: Remember to write _____ with a capital letter!', options: ['october', 'October', 'oCTOBER'], answer: 1 },
    { dialogue: 'Liam: 12:00 PM is _____, and 12:00 AM is midnight.', options: ['noon', 'morning', 'evening'], answer: 0 },
    { dialogue: 'Sofia: Which day comes after Thursday?<br>Liam: _____ comes after Thursday.', options: ['Tuesday', 'Friday', 'Monday'], answer: 1 }
  ],
  dictations: [
    { en: 'What time is it? It is half past six in the evening.', es: '¿Qué hora es? Son las seis y media de la tarde.' },
    { en: 'Our English study session is on Wednesday at seven o\'clock.', es: 'Nuestra sesión de estudio de inglés es el miércoles a las siete en punto.' },
    { en: 'Days of the week and months always start with a capital letter.', es: 'Los días de la semana y los meses siempre empiezan con letra mayúscula.' },
    { en: 'Today is Monday, October twelfth, and next month is November.', es: 'Hoy es lunes doce de octubre y el próximo mes es noviembre.' },
    { en: 'I have lunch with my brother Carlos at quarter past one.', es: 'Almuerzo con mi hermano Carlos a la una y cuarto.' },
    { en: 'The Saturday morning workshop starts at nine and finishes at noon.', es: 'El taller del sábado por la mañana empieza a las nueve y termina al mediodía.' },
    { en: 'You will have plenty of time to arrive before one o\'clock.', es: 'Tendrás tiempo de sobra para llegar antes de la una en punto.' }
  ],
  listening: [
    { audio: 'Our session is on Wednesday at half past six in the evening.', question: 'When is the English study session?', options: ['On Wednesday at 6:30 PM', 'On Monday at 6:00 AM', 'On Friday at 7:30 PM'], answer: 0 },
    { audio: 'Do not forget that days and months always start with a capital letter in English!', question: 'What grammar rule does Sofia mention?', options: ['Capital letters for days and months', 'Using "the" before days', 'Writing numbers in words'], answer: 0 },
    { audio: 'And next month, in November, we have a special speaking workshop on Saturday morning at nine o\'clock.', question: 'What time does the November workshop start?', options: ['At nine o\'clock in the morning', 'At half past six', 'At noon'], answer: 0 },
    { audio: 'I have lunch with my brother Carlos at quarter past one.', question: 'What time is Liam\'s lunch?', options: ['1:15 (quarter past one)', '12:45 (quarter to one)', '1:30 (half past one)'], answer: 0 },
    { audio: 'It finishes at noon, so you will have plenty of time to meet him!', question: 'When does the workshop end?', options: ['At 12:00 PM (noon)', 'At 2:00 PM', 'At midnight'], answer: 0 }
  ],
  video: {
    title: 'Inmersión Real: Días, Meses y Decir la Hora en Inglés (4 Minutos)',
    videoId: 'x8tF2aQnwvM',
    embedUrl: 'https://youtube.com',
    url: 'https://youtube.com',
    query: 'Days of the week months of the year telling time English conversation A1',
    tip: 'Presta atención a cómo se usan las preposiciones "on" (para días), "in" (para meses) y "at" (para las horas) en conversaciones reales.',
    questions: [
      {
        question: '🎥 Pregunta 1 del Video: Which preposition do we use before days of the week (e.g., Monday, Saturday)?',
        options: ['on', 'in', 'at'],
        answer: 0
      },
      {
        question: '🎥 Pregunta 2 del Video: Which preposition do we use before a specific time (e.g., 7:00, half past six)?',
        options: ['in', 'on', 'at'],
        answer: 2
      },
      {
        question: '🎥 Pregunta 3 del Video: How do you say 6:30 in natural English?',
        options: ['Half past six', 'Quarter to six', 'Six o\'clock'],
        answer: 0
      }
    ]
  },
  pronunciation: [
    { en: 'What time is our English session?', es: '¿A qué hora es nuestra sesión de inglés?' },
    { en: 'It is on Wednesday at half past six.', es: 'Es el miércoles a las seis y media.' },
    { en: 'Today is Monday, October twelfth.', es: 'Hoy es lunes doce de octubre.' },
    { en: 'The workshop is in November on Saturday morning.', es: 'El taller es en noviembre el sábado por la mañana.' },
    { en: 'I have lunch at quarter past one.', es: 'Almuerzo a la una y cuarto.' },
    { en: 'It finishes at noon, so we have plenty of time!', es: 'Termina al mediodía, ¡así que tenemos tiempo de sobra!' }
  ]
};
