// Every word outside the story itself.
const text = {
  en: {
    title: 'Bruce Investigates',
    coverAlt: 'A fawn pug sits in a warm hallway and looks sideways at a biscuit on the floor.',
    book: 'Book controls',
    back: 'Back',
    next: 'Next',
    soundOn: 'Sound: on',
    soundOff: 'Sound: off',
    count: (page, total) => `${page} of ${total}`,
    end: 'The End',
    endAlt: 'Bruce sitting down, seen from behind.',
    again: 'Read it again',
    credits: 'Story by Tiago Teixeira, for Bruce. Illustrations generated with AI.',
  },
  pt: {
    title: 'Bruce Investiga',
    coverAlt: 'Um pug bege está sentado num corredor e olha de lado para um biscoito no chão.',
    book: 'Controlos do livro',
    back: 'Anterior',
    next: 'Seguinte',
    soundOn: 'Som: ligado',
    soundOff: 'Som: desligado',
    count: (page, total) => `${page} de ${total}`,
    end: 'Fim',
    endAlt: 'O Bruce sentado, visto de costas.',
    again: 'Ler outra vez',
    credits: 'História de Tiago Teixeira, para o Bruce. Ilustrações geradas com IA.',
  },
}

export default text
