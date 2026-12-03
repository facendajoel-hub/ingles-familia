window.UNIT_CONTENT_BANK = window.UNIT_CONTENT_BANK || {};

window.UNIT_CONTENT_BANK['2'] = {
  title: 'Unit 2: Numbers, Age & Phone Numbers (Pre-A1)',
  theory: {
    summary:
      'En esta unidad aprenderás a decir tu edad usando el ' +
      'verbo TO BE, contar del 0 al 100 y compartir números ' +
      'de teléfono con naturalidad.',
    rules: [
      '<strong>La edad usa TO BE (no HAVE):</strong> En inglés ' +
        'se dice <em>I am 46 years old</em> (Nunca <em>I have 46</em>).',
      '<strong>Preguntar la edad:</strong> Usa <em>How old are ' +
        'you?</em> para preguntar y <em>He is / She is ... years ' +
        'old</em> para familiares.',
      '<strong>Números de teléfono:</strong> Se dicen dígito ' +
        'por dígito. El número <strong>0</strong> se pronuncia ' +
        '<em>"oh"</em> o <em>"zero"</em>, y dos iguales seguidos ' +
        'se dicen <em>"double"</em> (ej. 55 = <em>double five</em>).',
      '<strong>Diferencia clave de sonido:</strong> Distingue ' +
        '<em>thirteen</em> (13, acento al final) de ' +
        '<em>thirty</em> (30, acento al inicio).'
    ]
  },
  chunks: [
    {
      chunk: 'How old are you?',
      meaning: '¿Cuántos años tienes?',
      example: 'Hi Engel! How old are you now?',
      options: [
        '¿Dónde trabajas?',
        '¿Cuántos años tienes?',
        '¿Cuál es tu teléfono?'
      ],
      answer: 1
    },
    {
      chunk: 'I am ... years old.',
      meaning: 'Tengo ... años.',
      example: 'I am forty-six years old.',
      options: [
        'Tengo cuarenta y seis años.',
        'Vivo en el piso cuarenta y seis.',
        'Llego en cuarenta y seis minutos.'
      ],
      answer: 0
    },
    {
      chunk: 'What is your phone number?',
      meaning: '¿Cuál es tu número de teléfono?',
      example: 'Excuse me, what is your phone number?',
      options: [
        '¿Cuál es tu dirección?',
        '¿Cuál es tu correo?',
        '¿Cuál es tu número de teléfono?'
      ],
      answer: 2
    },
    {
      chunk: 'My number is...',
      meaning: 'Mi número es...',
      example: 'My number is eight-oh-nine, five-five-five, two-one-zero-four.',
      options: [
        'Mi casa es grande.',
        'Mi número es...',
        'No tengo teléfono.'
      ],
      answer: 1
    }
  ],
  conversation: {
    title: 'Sharing Contact Info (Compartiendo contacto y edades)',
    lines: [
      {
        speaker: 'Engel',
        en: 'Hi Dionangel! How old are you?',
        es: '¡Hola Dionangel! ¿Cuántos años tienes?'
      },
      {
        speaker: 'Dionangel',
        en: 'I am thirteen years old. How old is our dad, Diojan?',
        es: 'Tengo trece años. ¿Cuántos años tiene nuestro papá, Diojan?'
      },
      {
        speaker: 'Engel',
        en: 'He is forty-six years old, and mom Angie is forty-two.',
        es: 'Él tiene cuarenta y seis años, y mamá Angie tiene cuarenta y dos.'
      },
      {
        speaker: 'Dionangel',
        en: 'What is your new phone number, Engel?',
        es: '¿Cuál es tu nuevo número de teléfono, Engel?'
      },
      {
        speaker: 'Engel',
        en: 'My number is eight-oh-nine, double five, three-four-one-two.',
        es: 'Mi número es ocho-cero-nueve, doble cinco, tres-cuatro-uno-dos.'
      },
      {
        speaker: 'Dionangel',
        en: 'Got it! Thanks, I will save it in my contacts.',
        es: '¡Entendido! Gracias, lo guardaré en mis contactos.'
      }
    ],
    question: 'How old is Dionangel?',
    options: [
      'He is thirty years old',
      'He is thirteen years old',
      'He is forty-six years old'
    ],
    answer: 1
  },
  builders: [
    {
      prompt: 'Decir tu edad correctamente:',
      target: 'I am forty six years old',
      translation: 'Tengo cuarenta y seis años'
    },
    {
      prompt: 'Preguntar el número de teléfono:',
      target: 'What is your phone number today',
      translation: '¿Cuál es tu número de teléfono hoy?'
    },
    {
      prompt: 'Preguntar la edad a alguien:',
      target: 'How old is your brother now',
      translation: '¿Cuántos años tiene tu hermano ahora?'
    }
  ],
  cloze: [
    {
      dialogue: 'A: How old are you?<br>B: _____ twenty-five years old.',
      options: ['I am', 'I have', 'I has'],
      answer: 0
    },
    {
      dialogue: 'A: _____ is your phone number?<br>B: It is 809-555-1234.',
      options: ['Where', 'Who', 'What'],
      answer: 2
    },
    {
      dialogue: 'A: How old is Angie?<br>B: _____ forty-two years old.',
      options: ['She is', 'She have', 'He are'],
      answer: 0
    }
  ],
  dictations: [
    {
      en: 'How old are you? I am forty-six years old.',
      es: '¿Cuántos años tienes? Tengo cuarenta y seis años.'
    },
    {
      en: 'What is your phone number? My number is eight-oh-nine.',
      es: '¿Cuál es tu número de teléfono? Mi número es ocho-cero-nueve.'
    },
    {
      en: 'My son is thirteen years old and my wife is forty-two.',
      es: 'Mi hijo tiene trece años y mi esposa tiene cuarenta y dos.'
    }
  ],
  pronunciation: [
    {
      en: 'How old are you?',
      es: '¿Cuántos años tienes?'
    },
    {
      en: 'I am forty-six years old.',
      es: 'Tengo cuarenta y seis años.'
    },
    {
      en: 'What is your phone number?',
      es: '¿Cuál es tu número de teléfono?' },
    {
      en: 'My number is eight-oh-nine, double five, three-four-one-two.',
      es: 'Mi número es ocho-cero-nueve, doble cinco, tres-cuatro-uno-dos.'
    },
    {
      en: 'Thirteen and thirty sound different in English.',
      es: 'Trece y treinta suenan diferente en inglés.'
    }
  ],
  video: {
    title: 'Conversación Real: Números, Edad y Teléfonos (Pre-A1)',
    query: 'English conversation numbers age and phone numbers for beginners',
    tip: 'Escucha cómo los hablantes nativos dicen los números de teléfono de uno en uno y pronuncian el cero como "oh".'
  }
};
