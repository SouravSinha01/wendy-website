// Public slash commands, checked against the command registrations in cogs/.
const library = {
  Playback: [
    ['/play', 'query [insert]', 'Play or queue a track or playlist by name or link. Choose next to play it after the current track, or insert:now to start an interrupt vote. Only the latter requires a Top.gg vote.', 'query:Night Drive'],
    ['/search', 'query', 'Show up to five matches. Pick the track you want to add to the queue.', 'query:Blue Hour'],
    ['/join', '', 'Connect Wendy to the voice channel you have joined.'],
    ['/pause', '', 'Pause the current track without clearing the queue.'],
    ['/resume', '', 'Continue the paused track from where it stopped.'],
    ['/skip', '[count]', 'Skip the current track. Enter a count to skip multiple tracks.', 'count:2'],
    ['/stop', '', 'Stop playback and clear the upcoming queue. Use /pause if you want to keep your place.'],
    ['/seek', 'position', 'Jump within the current track. Use a number of seconds or a timestamp in MM:SS format.', 'position:1:30'],
    ['/nowplaying', '', 'Show the current track and its playback progress without changing the queue.'],
    ['/volume', 'level', 'Set the current player volume from 0 to 150.', 'level:65'],
    ['/disconnect', '', 'Stop playback and disconnect Wendy from the voice channel.'],
    ['/artist', 'name', 'Search Spotify by artist name and queue their top tracks.', 'name:Daft Punk'],
  ],
  Queue: [
    ['/queue', '[page]', 'See what is coming up next. Leave page empty to start on page 1.', 'page:2'],
    ['/fairplay', 'enabled', 'Choose on to rotate between requesters while preserving each person\'s song order, or off to restore normal queue order.', 'enabled:on'],
    ['/request', 'query', 'Start a server vote to add a track by name or URL.', 'query:Morning Light'],
    ['/history', '[page]', 'Browse tracks recently played in this server. Leave page empty to start on page 1.', 'page:2'],
    ['/history-clear', '', 'Clear this server\'s stored playback history, not its current queue.'],
    ['/queue-move', 'from_ to', 'Move a track from one queue position to another. Positions start at 1.', 'from_:4 to:2'],
    ['/queue-remove', 'position', 'Remove the upcoming track in the given queue position, counting from 1.', 'position:3'],
    ['/queue-clear', '', 'Remove all upcoming tracks. The current track keeps playing.'],
    ['/queue-shuffle', '', 'Randomize the upcoming queue. This is separate from Fair Play.'],
    ['/loop', 'mode', 'Choose track to repeat the current song, queue to repeat the whole queue, or off to stop looping.', 'mode:track'],
    ['/autoplay', 'enabled', 'Choose on to let Wendy queue similar tracks when the queue runs out, or off to stop recommendations.', 'enabled:on'],
  ],
  Discovery: [
    ['/vibe', 'mood [language]', 'Load a preset such as focus, lofi, or party. Language is optional and defaults to English.', 'mood:focus language:en'],
    ['/aimix', 'prompt [tracks]', 'Describe a mix by mood, genre, language, era, or exclusions. Preview the suggestions before confirming. Choose 5 to 20 tracks; usage and queue limits apply.', 'prompt:Chill instrumental jazz for studying tracks:8'],
  ],
  Playlists: [
    ['/playlist-create', 'name', 'Start an empty personal playlist. The name can be up to 64 characters.', 'name:Late Night'],
    ['/playlist-save', 'name', 'Save the current queue under a playlist name so you can load it later.', 'name:Friday Session'],
    ['/playlist-load', 'name [user]', 'Add a saved playlist to the queue. Choose its owner to load another member\'s public playlist.', 'name:Friday Session'],
    ['/playlist-list', '[page]', 'Browse your saved playlists, starting on page 1 by default.', 'page:2'],
    ['/playlist-delete', 'name', 'Delete one of your saved playlists by name, not the currently playing queue.', 'name:Late Night'],
    ['/playlist-info', 'name', 'Inspect a saved playlist without loading it into the queue.', 'name:Late Night'],
    ['/playlist-add-track', 'name query', 'Add a track to a saved playlist by song name or URL.', 'name:Late Night query:Blue Hour'],
    ['/playlist-remove-track', 'name position', 'Remove a track from a saved playlist by position, counting from 1.', 'name:Late Night position:2'],
    ['/playlist-share', 'name', 'Switch a saved playlist between public and private so others can load it or lose access.', 'name:Late Night'],
    ['/playlist-public', '[page]', 'Browse public playlists shared in this server.', 'page:1'],
    ['/playlist-import', 'name url', 'Import a Spotify playlist or supported music link into a new saved playlist. Choose its name and supply the URL.', 'name:Road Trip url:<playlist link>'],
  ],
  Cards: [
    ['/cards', '[user]', 'Browse your global collection. Select another member to view theirs.', 'user:@Maya'],
    ['/card', 'name', 'Look up a specific card in your own collection by character name.', 'name:<character name>'],
    ['/card-collection', '', 'View your collection stats rather than the individual cards.'],
    ['/card-top', '', 'See how collections rank across servers.'],
    ['/card-trade', 'user your_card their_card', 'Propose exchanging one of your cards for one owned by the selected user. Some cards are not tradeable.', 'user:@Maya your_card:<your character> their_card:<their character>'],
    ['/card-trade-history', '', 'Review your recent trades.'],
    ['/card-drop-history', '', 'Review your recent card drops.'],
    ['/card-donate', 'user card', 'Offer an eligible card to another user without asking for a card in return.', 'user:@Maya card:<character name>'],
  ],
  Setup: [
    ['/setup-requests', '[channel]', 'Set up the persistent playback controller in a text channel. Defaults to the current channel and requires Manage Channels.', 'channel:#song-requests'],
    ['/clear-requests', '', 'Remove the server\'s dedicated song-request channel configuration.'],
    ['/gsettings view', '', 'Review Wendy\'s settings for the current server before changing them.'],
    ['/gsettings set-dj', '[role]', 'Set the DJ role. Leave role empty to clear the setting.', 'role:@DJ'],
    ['/gsettings set-channel', '[channel]', 'Restrict music commands to a text channel. Leave channel empty to clear the restriction.', 'channel:#music'],
    ['/gsettings set-prefix', 'prefix', 'Change the prefix for text commands. Slash commands still start with /.', 'prefix:!'],
    ['/gsettings set-volume', 'volume', 'Set the starting volume for new players, from 0 to 150.', 'volume:75'],
    ['/gsettings set-max-queue', 'size', 'Set the server\'s maximum queue size, from 1 to 2000 tracks.', 'size:150'],
    ['/gsettings auto-disconnect', 'minutes', 'Set the inactivity timeout from 1 to 60 minutes. Use 0 to disable it.', 'minutes:10'],
    ['/gsettings set-log-channel', '[channel]', 'Set the channel for logs, weekly recaps, and broadcasts. Leave channel empty to clear it.', 'channel:#wendy-logs'],
    ['/gsettings set-voting-threshold', 'votes', 'Set the minimum number of votes for track requests from 1 to 20. Use 0 to disable the minimum.', 'votes:3'],
    ['/gsettings reset', '', 'Return this server\'s Wendy settings to their defaults.'],
    ['/dj-toggle', '', 'Turn DJ-only mode on or off for the server.'],
  ],
  'Help & perks': [
    ['/help', '[category]', 'Open command help in Discord. Choose a category to narrow the list.', 'category:music'],
    ['/invite', '', 'Get the Discord invite to add Wendy to another server.'],
    ['/vote', '', 'Check whether your Top.gg vote is active and see the perks it unlocks.'],
    ['/voteleaderboard', '[page]', 'Browse the top voters in this server, starting on page 1 by default.', 'page:1'],
    ['/data-delete', '', 'Open the confirmation to delete your playlists, vote history, and play history entries. This cannot be undone after confirmation.'],
  ],
};

const search = document.querySelector('#command-search');
const filters = document.querySelector('#filters');
const results = document.querySelector('#results');
const list = document.querySelector('#command-list');
let category = 'All commands';

for (const name of [category, ...Object.keys(library)]) {
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = name;
  button.setAttribute('aria-pressed', String(name === category));
  button.addEventListener('click', () => {
    if (category === name) return;
    category = name;
    for (const item of filters.children) item.setAttribute('aria-pressed', String(item === button));
    render(true);
  });
  filters.append(button);
}

function render(animate = false) {
  const terms = search.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
  const groups = document.createDocumentFragment();
  let count = 0;
  for (const [name, commands] of Object.entries(library)) {
    if (category !== 'All commands' && category !== name) continue;
    const section = document.createElement('section');
    const heading = document.createElement('h3');
    heading.textContent = name;
    const rows = document.createElement('dl');
    for (const [command, args, summary, example] of commands) {
      const haystack = `${name} ${command} ${args} ${summary} ${example ?? ''}`.toLowerCase();
      if (!terms.every(term => haystack.includes(term))) continue;
      const row = document.createElement('div');
      const title = document.createElement('dt');
      const code = document.createElement('code');
      code.textContent = command;
      title.append(code);
      if (args) {
        const hint = document.createElement('span');
        hint.textContent = args;
        title.append(hint);
      }
      const detail = document.createElement('dd');
      const description = document.createElement('p');
      description.textContent = summary;
      detail.append(description);
      if (example) {
        const sample = document.createElement('p');
        sample.className = 'command-example';
        const syntax = document.createElement('code');
        syntax.textContent = `${command} ${example}`;
        sample.append('Example: ', syntax);
        detail.append(sample);
      }
      row.append(title, detail);
      rows.append(row);
      count++;
    }
    if (rows.children.length) {
      section.append(heading, rows);
      groups.append(section);
    }
  }
  if (!count) {
    const empty = document.createElement('p');
    empty.className = 'empty';
    empty.textContent = 'No commands match. Try a different search or choose another category.';
    groups.append(empty);
  }
  list.classList.toggle('is-filtered', animate);
  list.replaceChildren(groups);
  results.textContent = `${count} ${count === 1 ? 'command' : 'commands'}`;
}

search.addEventListener('input', () => render());
render();
search.closest('label').hidden = filters.hidden = results.hidden = false;
