window.unit_2 = {
  id: 2,
  level: 'Pre-A1',
  title: 'Números, Edad y Teléfonos',
  description: 'Aprende a decir tu edad usando el verbo To Be, diferenciar números (13 vs 30) y compartir números de teléfono dígito por dígito.',
  grammar: `
    <h4>1. La edad en inglés (Verbo To Be)</h4>
    <p>En español usamos el verbo "tener" (Tengo 25 años), pero en inglés <strong>siempre</strong> usamos el verbo <strong>To Be</strong> (ser/estar):</p>
    <ul>
      <li><strong>I am</strong> twenty-five years old. (Tengo 25 años).</li>
      <li><strong>She is</strong> forty-two years old. (Ella tiene 42 años).</li>
      <li><strong>How old are you?</strong> (¿Cuántos años tienes?)</li>
    </ul>
    <h4>2. Números de teléfono</h4>
    <p>Se dicen dígito por dígito. El número <strong>0</strong> se pronuncia comúnmente como la letra <strong>"oh"</strong> (o "zero"), y cuando dos números iguales van seguidos se suele decir <strong>"double"</strong> (ej. 55 = <em>double five</em>).</p>
    <h4>3. Cuidado con la pronunciación (-teen vs -ty)</h4>
    <p>Fíjate en la fuerza de voz: <strong>thirTEEN</strong> (13) lleva el acento al final, mientras que <strong>THIRty</strong> (30) lo lleva al principio.</p>
  `,
  builders: [
    {
      prompt: 'Decir tu edad correctamente en inglés:',
      target: 'I am forty six years old',
      translation: 'Tengo cuarenta y seis años'
    },
    {
      prompt: 'Preguntar el número de teléfono a alguien:',
      target: 'What is your phone number today',
      translation: '¿Cuál es tu número de teléfono hoy?'
    },
    {
      prompt: 'Preguntar la edad de un familiar:',
      target: 'How old is your brother now',
      translation: '¿Cuántos años tiene tu hermano ahora?'
    },
    {
      prompt: 'Compartir tu número dígito por dígito:',
      target: 'My phone number is eight oh nine',
      translation: 'Mi número de teléfono es ocho-cero-nueve'
    },
    {
      prompt: 'Decir la edad de una mujer:',
      target: 'She is thirty two years old',
      translation: 'Ella tiene treinta y dos años'
    },
    {
      prompt: 'Decir la edad de un chico joven:',
      target: 'My son is thirteen years old',
      translation: 'Mi hijo tiene trece años'
    },
    {
      prompt: 'Pedir a alguien que te llame más tarde:',
      target: 'Please call me at five five three',
      translation: 'Por favor llámame al cinco cinco tres'
    },
    {
      prompt: 'Confirmar si alguien tiene veinte años:',
      target: 'Are you twenty years old now',
      translation: '¿Tienes veinte años ahora?'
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
      dialogue: 'A: How old is Sofia?<br>B: _____ forty-two years old.',
      options: ['She is', 'She have', 'He are'],
      answer: 0
    },
    {
      dialogue: 'A: Is Liam thirty years old?<br>B: No, he is _____ years old.',
      options: ['three', 'thirteen', 'thirty-one'],
      answer: 1
    },
    {
      dialogue: 'A: How old _____ your parents?<br>B: They are sixty years old.',
      options: ['is', 'am', 'are'],
      answer: 2
    },
    {
      dialogue: 'A: My number is 555-0192.<br>B: How do you say the 0?<br>A: You say _____.',
      options: ['oh', 'ten', 'none'],
      answer: 0
    },
    {
      dialogue: 'A: Is Carlos eighteen years old?<br>B: Yes, _____ is.',
      options: ['she', 'he', 'they'],
      answer: 1
    },
    {
      dialogue: 'A: _____ old is your sister?<br>B: She is nineteen.',
      options: ['What', 'Who', 'How'],
      answer: 2
    },
    {
      dialogue: 'A: Are you fifty years old?<br>B: No, I _____ forty-eight.',
      options: ['am', 'is', 'are'],
      answer: 0
    },
    {
      dialogue: 'A: What is Elena\'s phone number?<br>B: _____ phone number is 829-441-0987.',
      options: ['His', 'Her', 'Your'],
      answer: 1
    }
  ],
  dictations: [
    {
      en: 'Good morning! My name is Carlos and I am forty-six years old.',
      es: '¡Buenos días! Mi nombre es Carlos y tengo cuarenta y seis años.'
    },
    {
      en: 'What is your phone number? My number is eight-oh-nine.',
      es: '¿Cuál es tu número de teléfono? Mi número es ocho-cero-nueve.'
    },
    {
      en: 'My son is thirteen years old and my wife is forty-two.',
      es: 'Mi hijo tiene trece años y mi esposa tiene cuarenta y dos.'
    },
    {
      en: 'Please call me at double five, four-three-two-one today.',
      es: 'Por favor llámame al doble cinco, cuatro-tres-dos-uno hoy.'
    },
    {
      en: 'Sofia is twenty-eight years old and her brother is thirty.',
      es: 'Sofia tiene veintiocho años y su hermano tiene treinta.'
    },
    {
      en: 'How old are you? I am nineteen years old.',
      es: '¿Cuántos años tienes? Tengo diecinueve años.'
    },
    {
      en: 'Liam has a new phone number: eight-two-nine, seven-six-five.',
      es: 'Liam tiene un número de teléfono nuevo: ocho-dos-nueve, siete-seis-cinco.'
    },
    {
      en: 'We are thirty-five years old and we live in the city.',
      es: 'Tenemos treinta y cinco años y vivimos en la ciudad.'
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
      es: '¿Cuál es tu número de teléfono?'
    },
    {
      en: 'My number is eight-oh-nine, double five, three-four-one-two.',
      es: 'Mi número es ocho-cero-nueve, doble cinco, tres-cuatro-uno-dos.'
    },
    {
      en: 'Thirteen and thirty sound very different in English.',
      es: 'Trece y treinta suenan muy diferente en inglés.'
    },
    {
      en: 'She is forty-two years old and he is seventeen.',
      es: 'Ella tiene cuarenta y dos años y él tiene diecisiete.'
    },
    {
      en: 'Can you repeat your phone number, please?',
      es: '¿Puedes repetir tu número de teléfono, por favor?'
    },
    {
      en: 'My sister is twenty-one and my cousin is fifteen.',
      es: 'Mi hermana tiene veintiuno y mi primo tiene quince.'
    }
  ],
  video: {
    title: 'Conversación Real: Números, Edad y Teléfonos (Pre-A1)',
    videoId: 'b706K3hP2g8',
    embedUrl: 'https://youtube.com',
    url: 'https://youtube.com',
    tip: 'Escucha cómo los hablantes nativos dicen sus edades y números de teléfono con naturalidad.',
    questions: [
      {
        question: '🎥 Pregunta 1 del Video: What information are the speakers sharing?',
        options: [
          'Their favorite movies and food',
          'Their ages and phone numbers',
          'Directions to the airport'
        ],
        answer: 1
      },
      {
        question: '🎥 Pregunta 2 del Video: How is the number 0 pronounced in phone numbers?',
        options: [
          'Like the letter "oh" or "zero"',
          'Like the word "nothing"',
          'It is skipped'
        ],
        answer: 0
      },
      {
        question: '🎥 Pregunta 3 del Video: Which verb is used in English to state your age?',
        options: [
          'To have (I have 20 years)',
          'To be (I am 20 years old)',
          'To do (I do 20 years)'
        ],
        answer: 1
      }
    ]
  }
};
