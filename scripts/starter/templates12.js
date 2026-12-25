/* SitesBuddy example pages, batch 12 (Robert 2026-12-25): "Practice at home"
   pages teachers send to parents, built on blocks-home.js. Kindergarten first;
   primary school and older students follow as their own pages. */
(function (root) {
  'use strict';
  const T = [];

  T.push({ id: 'kindergarten-practice', name: 'Kindergarten Practice at Home', category: 'Education and community', niche: 'Kindergarten practice at home page', style: 'craft', p: 1, f: 2, width: 'wide',
    description: 'A page kindergarten teachers send to parents: three pictures to color, a find-the-pairs animal game, an apple counting game that says the numbers out loud, and a note about this week’s topic.',
    tags: ['kindergarten', 'preschool', 'practice at home', 'learning at home', 'homework', 'teacher', 'kids', 'children', 'coloring page', 'memory game', 'matching game', 'counting', 'numbers', 'educational games', 'parents', 'classroom'], goals: ['inform'],
    prompt: 'Primary outcome: a child who cannot read yet can play all three activities, and the parent knows what the class is learning this week. Keep the buttons big and the instructions short. The spoken words are in the data-e-say attributes: when you change a card drawing, change its data-e-say too (each card needs a different one, the script makes the pairs). For another language, set data-e-lang (for example "es-ES") on each section and translate the data-e-say values. A coloring picture is one <svg data-e-pic>; every area to color is a <g data-e-area> with its own name, and the small picture button with the same id shows a copy of it. Never remove the script with data-e-script. Ask the teacher for the topic of the week, their name and their email first.',
    sections: [
      { block: 'e-nav', c: { brand: 'Willow Lane Kindergarten', links: [{ id: 'color', label: 'Color', icon: 'color', star: 'color' }, { id: 'pairs', label: 'Match', icon: 'pairs', star: 'pairs' }, { id: 'count', label: 'Count', icon: 'count', star: 'count' }, { id: 'about', label: 'Parents', icon: 'note' }], sound: 'Sound' } },
      { block: 'e-color', c: { title: 'Down on the farm', lead: 'This week’s practice at home. Three short activities to do together, about ten minutes in all.', tip: 'Pick a color, then tap the picture.', pics: ['farm', 'tractor', 'hen'], clear: 'Start over' } },
      { block: 'e-pairs', c: { id: 'pairs', title: 'Find the two that match', text: 'Turn over two cards. Say the animal’s name together.', cards: [['cow', 'cow'], ['pig', 'pig'], ['sheep', 'sheep'], ['horse', 'horse'], ['chick', 'chick'], ['duck', 'duck']], say: 'You found them all!', again: 'Play again' } },
      { block: 'e-count', c: { id: 'count', title: 'Pick the apples', text: 'Tap an apple and count out loud as it drops into the basket.', start: 'Tap every apple.', ask: 'How many apples?', yes: 'Yes, # apples!', next: 'More apples' } },
      { block: 'e-note', c: { id: 'about', title: 'For parents', paras: ['We are spending this week on the farm. In class we are learning the names of the animals, what they eat and where they sleep.', 'Your child does not need to finish everything here. One activity a day is plenty, and doing the same one again is good practice.', 'Please sit with them if you can. Ask “How do you know?” after they count or find a pair. That question does more than any game.'], sign: 'Ms. Carter, Room 4', mailText: 'Questions? Write to me at', email: 'carter@example.com', awayTitle: 'Away from the screen', away: [{ name: 'Set the table.', text: 'Ask for four spoons and count them together.' }, { name: 'Match the socks.', text: 'Mix up five pairs on laundry day.' }, { name: 'Animal walk.', text: 'Waddle to the bathroom like a duck, gallop to bed like a horse.' }], wordsTitle: 'Words to practice (tap to hear)', words: ['barn', 'hay', 'tractor', 'field', 'nest', 'wool'] } },
      { block: 'e-footer', c: { brand: 'Willow Lane Kindergarten', text: 'Colors and stars stay on this device. Nothing is sent to the school.' } },
    ] });

  if (typeof module !== 'undefined') module.exports = T;
  root.SBST_T12 = T;
})(typeof globalThis !== 'undefined' ? globalThis : this);
