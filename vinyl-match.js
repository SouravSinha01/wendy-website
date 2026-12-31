(() => {
  const game = document.querySelector('.vinyl-game');
  const board = game.querySelector('.vinyl-board');
  const status = game.querySelector('.vinyl-status');
  const records = [
    ['Bloom', '#eea7cf'], ['Dusk', '#ad96f0'],
    ['Mint', '#85d4be'], ['Amber', '#fac487'],
  ];
  let deck;
  let picks;
  let turns;
  let pairs;

  function paint(card, state) {
    const [name, color] = card.record;
    card.button.dataset.state = state;
    card.label.hidden = state === 'hidden';
    card.button.style.setProperty('--vinyl-label', state === 'hidden' ? '#8a709f' : color);
    card.button.setAttribute('aria-label', `Record ${card.position}, ${state === 'hidden' ? 'face down' : `${name}${state === 'matched' ? ', matched' : ''}`}`);
    card.button.setAttribute('aria-disabled', String(state === 'matched'));
  }

  function flip(card) {
    if (card.button.dataset.state === 'matched') return;
    // Leave a missed pair visible until the next move, so there is no timer.
    if (picks.length === 2) {
      picks.forEach(pick => paint(pick, 'hidden'));
      picks = [];
    }
    if (card === picks[0]) return;
    paint(card, 'open');
    picks.push(card);
    if (picks.length === 1) {
      status.textContent = `${card.record[0]}. Pick another record.`;
      return;
    }

    turns++;
    const match = picks[0].record === picks[1].record;
    if (match) {
      picks.forEach(pick => paint(pick, 'matched'));
      picks = [];
      pairs++;
    }
    const tally = `${turns} ${turns === 1 ? 'turn' : 'turns'}`;
    status.textContent = pairs === records.length
      ? `All four pairs matched in ${tally}!`
      : `${match ? `${card.record[0]} matched.` : `No match: ${picks[0].record[0]} and ${card.record[0]}.`} ${pairs} of 4 pairs, ${tally}.`;
  }

  function start() {
    deck = [...records, ...records];
    for (let i = deck.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [deck[i], deck[j]] = [deck[j], deck[i]];
    }
    picks = [];
    turns = 0;
    pairs = 0;
    board.replaceChildren(...deck.map((record, i) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'vinyl-card';
      const label = document.createElement('span');
      label.textContent = record[0];
      button.append(label);
      const card = { record, button, label, position: i + 1 };
      paint(card, 'hidden');
      button.addEventListener('click', () => flip(card));
      return button;
    }));
    status.textContent = '0 of 4 pairs, 0 turns.';
  }

  game.addEventListener('toggle', () => {
    if (game.open && !deck) start();
  });
  game.querySelector('.vinyl-reset').addEventListener('click', () => {
    start();
    board.firstElementChild.focus();
  });
  game.hidden = false;
})();
