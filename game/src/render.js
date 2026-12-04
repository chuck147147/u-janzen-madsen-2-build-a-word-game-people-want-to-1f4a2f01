import { TARGET, rankFor } from './config.js';

const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (character) => ({
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
}[character]));

function tileButtons(tiles, className = 'tile') {
  return tiles.map((tile, index) => `
    <button class="${className}" data-tile="${index}">${escapeHtml(tile)}</button>
  `).join('');
}

function wordRows(words, bestWord = null) {
  return words.map((entry) => `
    <li class="${entry === bestWord ? 'gold' : ''}">
      ${escapeHtml(entry.word)}
      <span class="word-points">
        +${entry.points}
        <small>COMBO +${entry.comboBonus ?? 0}</small>
      </span>
    </li>
  `).join('');
}

function bestWordOf(words) {
  return words.reduce((best, word) => !best || word.points > best.points ? word : best, null);
}

function renderTitle(app) {
  app.innerHTML = `
    <div class="shell">
      <header class="mast">
        <div class="brand">✦ THE WORDSMITH'S GUILD</div>
        <div class="eyebrow">A 90-SECOND WORD FORGE</div>
      </header>

      <section class="title-layout">
        <article class="panel hero">
          <div class="eyebrow">STRIKE · COMBINE · DISCOVER</div>
          <h1>SYLLABLE<br>SMITH</h1>
          <p class="twist">Words are forged from syllables, not letters.</p>
          <p>Snap metal syllable tiles together to uncover real words. Every good forge feeds the fire.</p>
          <div class="start-bottom">
            <button data-action="start">START FORGING</button>
            <div class="eyebrow">90 SECONDS · TARGET 550</div>
          </div>
          <div class="rack-label">A sample from your rack</div>
          <div class="rack">${tileButtons(['RE', 'MEM', 'BER', 'SUN', 'LIGHT', 'PLAY'])}</div>
        </article>

        <article class="panel how">
          <h2>How to play</h2>
          <p><b>1.</b> Click syllable tiles to build a word in the forge.</p>
          <p><b>2.</b> Press <span class="key">FORGE</span> or <span class="key">Enter</span>. Real words score; fizzles cost nothing.</p>
          <p><b>3.</b> Longer words pay more. Four syllables earn a <b class="gold">GOLD FORGE +25</b>.</p>
          <p><b>4.</b> Keep forging without a fizzle to build a combo. The second consecutive word adds +5, the third +10, and each one after adds another +5.</p>
          <p><b>5.</b> Remove with <span class="key">Backspace</span> or click a forged syllable. <span class="key">S</span> shuffles.</p>
          <p><b>6.</b> One MELT discards your rack for a fresh one. It costs 15 points.</p>
          <p>Each syllable is worth 10 × syllables², plus 5 per letter beyond six. Reach <b>550</b> to become Master Smith; 250–549 earns Journeyman.</p>
        </article>
      </section>

      <div class="hint">No letter-by-letter spelling. Find the rhythm inside the word.</div>
    </div>
  `;
}

function renderEnd(app, game) {
  const best = bestWordOf(game.words);
  const words = wordRows(game.words, best) || '<li>No words forged yet</li>';

  app.innerHTML = `
    <div class="shell">
      <header class="mast">
        <div class="brand">✦ THE WORDSMITH'S GUILD</div>
        <div class="eyebrow">ROUND COMPLETE</div>
      </header>

      <section class="panel result">
        <div class="eyebrow">THE FIRE COOLS</div>
        <h1>YOUR FORGE</h1>
        <div class="finalscore">${game.score}</div>
        <div class="rank">${rankFor(game.score)}</div>

        <div class="endcols">
          <div class="panel">
            <h2>Words forged · ${game.words.length}</h2>
            <ul class="history">${words}</ul>
          </div>

          <div class="panel ${best?.syllables === 4 ? 'gold-panel' : ''}">
            <h2>Best word</h2>
            <div class="bestword ${best?.syllables === 4 ? 'gold' : ''}">${best ? escapeHtml(best.word) : '—'}</div>
            <p class="target">
              ${best ? `+${best.points} points · combo +${best.comboBonus ?? 0}${best.syllables === 4 ? ' · GOLD FORGE' : ''}` : 'The next round is yours.'}
            </p>
            <div class="target">Target: ${TARGET} · Master Smith (Journeyman: 250–549)</div>
          </div>
        </div>

        <button data-action="start">PLAY AGAIN</button>
      </section>
    </div>
  `;
}

function renderPlay(app, game) {
  const remaining = Math.ceil(game.time);
  const best = bestWordOf(game.words);
  const words = wordRows(game.words.slice().reverse()) || '<li>Your words will appear here</li>';
  const comboClass = game.combo > 0 ? 'combo' : 'combo inactive';

  app.innerHTML = `
    <div class="shell">
      <header class="mast">
        <div class="brand">✦ THE WORDSMITH'S GUILD</div>
        <div class="stats">
          <div class="stat"><b>${remaining}</b><small>seconds</small></div>
          <div class="stat"><b>${game.score}</b><small>score</small></div>
          <div class="stat"><b>${game.words.length}</b><small>forged</small></div>
          <div class="stat"><b class="${comboClass}">COMBO ×${game.combo}</b><small>streak</small></div>
        </div>
      </header>

      <div class="layout">
        <section>
          <div class="panel forge-panel" id="forgebox">
            <div class="forge-label">THE FORGE · ${game.selected.length} SYLLABLE${game.selected.length === 1 ? '' : 'S'}</div>
            <div class="word">
              ${game.selected.length
    ? game.selected.map((syllable, index) => `
                  <button class="selected" data-selected="${index}" title="Remove ${escapeHtml(syllable)}">${escapeHtml(syllable)}</button>
                  ${index < game.selected.length - 1 ? '<span class="divider">·</span>' : ''}
                `).join('')
    : '<span class="placeholder">Build a word…</span>'}
            </div>
            <div class="notice">${escapeHtml(game.notice || 'Click tiles to add them to the forge.')}</div>
            <div class="actions">
              <button data-action="forge">FORGE</button>
              <button class="secondary" data-action="shuffle">SHUFFLE <span class="key">S</span></button>
              <button class="secondary" data-action="melt" ${game.melted || game.score < 15 ? 'disabled' : ''}>MELT · 15</button>
            </div>
          </div>

          <div class="rack-label">SYLLABLE RACK · ${game.rack.length} TILES</div>
          <div class="rack">${tileButtons(game.rack)}</div>
          <div class="hint">Enter = forge · Backspace = remove last · S = shuffle</div>
        </section>

        <aside class="side">
          <div class="panel">
            <h3>Target · Master Smith</h3>
            <div class="target">${game.score} / ${TARGET} points</div>
            <div class="progress"><i style="width:${Math.min(100, (game.score / TARGET) * 100)}%"></i></div>
            <p class="target">Four syllables = GOLD FORGE +25</p>
          </div>

          <div class="panel">
            <h3>Best word</h3>
            <div class="bestword ${best?.syllables === 4 ? 'gold' : ''}">${best ? escapeHtml(best.word) : '—'}</div>
            <div class="target">${best ? `+${best.points} points` : 'Your strongest forge'}</div>
          </div>

          <div class="panel">
            <h3>Forged words</h3>
            <ul class="history">${words}</ul>
          </div>
        </aside>
      </div>
    </div>
  `;
}

export function render(app, game) {
  if (game.screen === 'title') {
    renderTitle(app);
    return;
  }

  if (game.screen === 'end') {
    renderEnd(app, game);
    return;
  }

  renderPlay(app, game);
}
