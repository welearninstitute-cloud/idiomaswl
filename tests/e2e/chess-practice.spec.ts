import { expect, test, type Page } from '@playwright/test';

const route = '/kids/ingles-ajedrez/practica/index.html';

test('principles teach before practice, rewind previews and keep the original trainer reachable', async ({ page }) => {
  const practice = '/kids/ingles-ajedrez/practica';
  await page.goto(practice + '#principles');
  const frame = page.frameLocator('iframe#principles');
  const lesson = frame.locator('#openings-play-16');
  const board = lesson.locator('.op-board');
  await expect(lesson.locator('.op-title')).toHaveText('Control the center');
  await expect(lesson.locator('.op-cellname')).toHaveCount(4);
  await expect(lesson.locator('.op-unit')).toHaveCount(8);
  await lesson.getByRole('button', { name: /Pawn to e4/ }).click();
  await expect(board).toHaveAttribute('aria-label', /plays Pawn to e4/);
  await lesson.getByRole('button', { name: /Knight to f3/ }).click();
  await expect(board).toHaveAttribute('aria-label', /plays Knight to f3/);
  await expect(lesson.locator('.op-piece')).toHaveCount(32);
  await lesson.getByRole('button', { name: 'Start practice' }).click();
  await expect(lesson.locator('.op-counter')).toHaveText('Practice 1 / 5');
  await lesson.getByRole('button', { name: /Knight to c3/ }).click();
  await expect(lesson.locator('.op-note')).not.toHaveAttribute('data-kind', 'wrong');
  await lesson.getByRole('button', { name: 'Check answer' }).click();
  await expect(lesson.locator('.op-note')).toHaveAttribute('data-kind', 'wrong');
  await lesson.getByRole('button', { name: /Pawn to d4/ }).click();
  await lesson.getByRole('button', { name: 'Check answer' }).click();
  await expect(lesson.locator('.op-note')).toHaveAttribute('data-kind', 'correct');
  await lesson.getByRole('button', { name: 'Next question' }).click();
  await page.reload();
  await expect(lesson.locator('.op-counter')).toHaveText('Practice 2 / 5');
  await frame.locator('[data-mode="mate"]').click();
  await expect(frame.locator('#puzzleTitle')).toContainText('Find mate');
  await expect(lesson).toBeHidden();
  await expect(page).toHaveURL(new RegExp(practice + '$'));
});

test('a saved opening continues into plans and the new exercises resume on reload', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const url = '/kids/ingles-ajedrez/practica#principles';
  await page.goto(url);
  const lesson = page.frameLocator('#principles').locator('#openings-play-16');
  await expect(lesson.locator('.op-title')).toHaveText('Control the center');
  await page.evaluate(() => localStorage.setItem('matecraft.opening-principles.v1', JSON.stringify({
    unit: 3, step: 5, chosen: 'Qd1', checked: true, spanish: true,
  })));
  await page.reload();
  await expect(lesson.locator('.op-count')).toHaveText('Exercise 20 / 40');
  await lesson.getByRole('button', { name: 'Next lesson' }).click();
  await expect(lesson.locator('.op-title')).toHaveText('Improve your least active piece');
  await expect(lesson.locator('.op-trans')).toBeVisible();
  await lesson.getByRole('button', { name: /Rook from f1 to d1/ }).click();
  await expect(lesson.locator('.op-board')).toHaveAttribute('aria-label', /Rook from f1 to d1/);
  await lesson.getByRole('button', { name: 'Start practice' }).click();
  await expect(lesson.locator('.op-count')).toHaveText('Exercise 21 / 40');
  await lesson.getByRole('button', { name: /Rook from a1 to c1/ }).click();
  await page.reload();
  await expect(lesson.locator('.op-opt[aria-pressed="true"]')).toContainText('Rac1');
  await lesson.getByRole('button', { name: 'Check answer' }).click();
  await expect(lesson.locator('.op-note')).toHaveAttribute('data-kind', 'correct');
});

test('animated captures rewind and the Opera Game reveals both defenses only after the answer', async ({ page }) => {
  await page.goto('/kids/ingles-ajedrez/practica?lesson=8#principles');
  const lesson = page.frameLocator('#principles').locator('#openings-play-16');
  const board = lesson.locator('.op-board');
  const pieces = board.locator('.op-piece:visible');
  const play = (key: string) => lesson.locator(`[data-key="${key}"]`).click();
  const next = lesson.locator('.op-primary');
  await expect(lesson.locator('.op-count')).toHaveText('Exercises 36–40 / 40');
  await play('O-O-O');
  await expect(board).toHaveAttribute('aria-label', /Castle queenside/);
  await play('Bxd7+');
  await expect(board).toHaveAttribute('aria-label', /Bishop takes d7, check/);
  const afterCapture = await pieces.count();
  await play('Rd1');
  await play('O-O-O');
  await play('O-O');
  await expect(board).toHaveAttribute('aria-label', /Castle kingside/);
  await expect(pieces).toHaveCount(afterCapture + 1);
  await next.click();
  for (const san of ['Rxd7', 'Bxd7+', 'Qb8+', 'Rd8#']) {
    await play(san);
    if (san === 'Rd8#') {
      await expect(lesson.locator('.op-options')).not.toContainText('#');
      await expect(lesson.locator('.op-options')).not.toContainText('checkmate');
    }
    await next.click();
    await expect(lesson.locator('.op-note')).toHaveAttribute('data-kind', 'correct');
    if (san === 'Rd8#') await expect(board).toHaveAttribute('aria-label', /Rook to d8, checkmate/);
    await next.click();
  }
  await expect(lesson.locator('.op-count')).toHaveText('Exercise 40 / 40');
  await expect(lesson.locator('.op-demo')).toHaveText('Rd8 · Rook to d8');
  await expect(lesson.locator('.op-replies')).toBeHidden();
  await play('No');
  await next.click();
  await expect(lesson.locator('.op-demo')).toHaveText('Rd8+ · Rook to d8, check');
  await lesson.getByRole('button', { name: /King takes d8/ }).click();
  await expect(board).toHaveAttribute('aria-label', /Black plays King takes d8/);
  const withoutRook = await pieces.count();
  await lesson.getByRole('button', { name: /King to e7/ }).click();
  await expect(board).toHaveAttribute('aria-label', /Black plays King to e7/);
  await expect(pieces).toHaveCount(withoutRook + 1);
  await lesson.getByRole('button', { name: /Replay Rook to d8/ }).click();
  await expect(board).not.toHaveAttribute('aria-label', /Black plays/);
  await expect(pieces).toHaveCount(withoutRook + 1);
});

test('the Kids chess board responds to wrong and correct moves', async ({ page }) => {
  await page.goto('/kids/ingles-ajedrez');
  const harness = page.getByTestId('chess-move-harness');
  await harness.getByRole('button', { name: 'e2, peón blanco' }).click();
  await harness.getByRole('button', { name: 'e5, vacía' }).click();
  await expect(harness.getByRole('status')).toContainText('Inténtalo de nuevo');
  const pawn = harness.locator('button[aria-label="e2, peón blanco"] span').first();
  await expect.poll(() => pawn.evaluate(element => getComputedStyle(element).animationName)).not.toBe('none');

  await harness.getByRole('button', { name: 'e4, vacía' }).click();
  await expect(harness.getByRole('status')).toContainText('¡Correcto!');
  const board = harness.getByRole('group', { name: 'Tablero de ajedrez' });
  await expect.poll(() => board.evaluate(element => getComputedStyle(element).animationName)).not.toBe('none');
  await page.setViewportSize({ width: 320, height: 568 });
  await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBe(0);

  await page.emulateMedia({ reducedMotion: 'reduce' });
  await harness.getByRole('button', { name: 'Reiniciar reto' }).click();
  await harness.getByRole('button', { name: 'e2, peón blanco' }).click();
  await harness.getByRole('button', { name: 'e5, vacía' }).click();
  await expect(harness.getByRole('status')).toContainText('Inténtalo de nuevo');
  expect(await pawn.evaluate(element => getComputedStyle(element).animationName)).toBe('none');
});

async function playLine(page: Page, moves: string[]) {
  for (const code of moves) {
    await page.waitForFunction(
      expected => [...document.querySelectorAll<HTMLOptionElement>('#moveSelect option')].some(option => option.value === expected),
      code,
    );
    await page.locator('#moveSelect').selectOption(code);
    await page.getByRole('button', { name: 'Play move' }).click();
  }
  await expect(page.locator('#feedback')).toContainText('You completed');
}

test('the menu teaches an Italian and a Caro-Kann response, then returns to puzzles', async ({ page }) => {
  await page.goto(route);
  await expect(page.locator('#routeList button').first()).toBeVisible();

  await page.locator('[data-mode="opening"]').click();
  await expect(page.locator('#openingList button')).toHaveCount(2);
  await page.locator('#openingReply2').selectOption('Nf6');
  await page.locator('#openingPicker').selectOption('italian-two-knights-attack');
  await expect(page.locator('#puzzleTitle')).toHaveText('Two Knights: attack f7');
  await page.locator('#openingReply2').selectOption('Bc5');
  await page.locator('[data-opening="italian-quiet"]').click();
  await playLine(page, ['c2c3', 'd2d3', 'e1g1', 'f1e1']);

  await page.locator('[data-family="caro"]').click();
  await page.locator('#openingPicker').selectOption('caro-advance');
  await playLine(page, ['c8f5', 'e7e6', 'c6c5', 'b8c6']);
  await expect(page.locator('#openingStatus')).toContainText('1 of 15');

  await page.locator('#openingReply1').selectOption('exd5');
  await page.locator('#openingPicker').selectOption('caro-exchange');
  await page.waitForFunction(() => [...document.querySelectorAll<HTMLOptionElement>('#moveSelect option')].some(option => option.value === 'c6d5'));
  await page.locator('#board svg rect.square[data-square="c6"]').click();
  await expect(page.locator('#boardOverlay .selected-square')).toHaveCount(1);
  await expect(page.locator('#boardOverlay .move-guide.capture')).toHaveCount(1);

  await page.locator('[data-mode="tactic"]').click();
  await expect(page.locator('#routeList button')).toHaveCount(9);
  await expect(page.locator('#puzzleTitle')).toContainText('Fork');
  await page.setViewportSize({ width: 390, height: 844 });
  await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBe(0);
});

test('the response explorer opens the Petrov position and shows a playable plan before guessing', async ({ page }) => {
  await page.goto(route);
  await page.locator('[data-mode="opening"]').click();
  await expect(page.locator('#openingReply0 > option')).toHaveCount(10);
  await page.locator('#openingReply1').selectOption('Nf6');
  await page.locator('#openingPicker').selectOption('italian-petrov-bc4-d3');
  await expect(page.locator('#openingDecision')).toContainText('Play d3');
  await expect(page.locator('#openingRisk')).toContainText('…d5');
  await expect(page.locator('#openingArrows .recommendation')).toHaveAttribute('data-move', 'd2d3');
  await expect(page.locator('#openingArrows .warning')).toHaveAttribute('data-move', 'd7d5');
  await page.getByRole('button', {name: /Nc3.*Boden/}).click();
  await expect(page.locator('#openingArrows .recommendation')).toHaveAttribute('data-move', 'b1c3');
  await page.locator('#openingGuideToggle').click();
  await expect(page.locator('#openingArrows line')).toHaveCount(0);
  await page.locator('#hintBtn').click();
  await expect(page.locator('#openingArrows .recommendation')).toHaveAttribute('data-move', 'b1c3');

  await page.locator('#openingSampleFile').setInputFiles({
    name: 'opening-sample.json',
    mimeType: 'application/json',
    buffer: Buffer.from(JSON.stringify({
      label: 'Test sample', period: 'Dec 2026', games: 8,
      positions: {
        e4: {total: 8, moves: {e5: 6, c6: 2}},
        'e4 e5 Nf3': {total: 6, moves: {Nf6: 4, Nc6: 2}},
        'e4 e5 Nf3 Nf6 Bc4': {total: 4, moves: {Nxe4: 3, Nc6: 1}},
      },
    })),
  });
  await expect(page.locator('#openingFrequency')).toContainText('3 of 4');
  await page.reload();
  await expect(page.locator('#openingFrequency')).toContainText('3 of 4');
  await page.getByText('Use your own game sample', { exact: true }).click();
  await page.locator('#openingSampleClear').click();
  await expect(page.locator('#openingSourceLabel')).toContainText('Lichess');
});

test('gambit practice filters by level, plays both sides, and remembers progress', async ({ page }) => {
  await page.goto(route);
  await page.locator('[data-mode="gambit"]').click();
  await expect(page.locator('#gambitLevels button')).toHaveCount(3);
  await expect(page.locator('#gambitLevelDescription')).toContainText('pawn offer');
  await expect(page.locator('#familyPicker button')).toHaveCount(3);
  await expect(page.locator('#openingList button')).toHaveCount(3);
  await page.locator('#openingPicker').selectOption('gambit-queen-accepted');
  await playLine(page, ['d2d4', 'c2c4', 'g1f3', 'e2e3', 'f1c4', 'e1g1']);
  await expect(page.locator('#openingStatus')).toContainText('1 of 3');

  await page.locator('[data-gambit-level="middle"]').click();
  await page.locator('[data-family="fried"]').click();
  await expect(page.locator('#repertoireCategory')).toContainText('not a gambit');
  await expect(page.locator('#openingList button')).toHaveCount(2);
  await page.locator('[data-family="stafford"]').click();
  await expect(page.locator('#difficultyTag')).toHaveText('Intermediate · Black');
  await page.locator('#moveSelect option[value="e7e5"]').waitFor({ state: 'attached' });
  await page.locator('#moveSelect').selectOption('d7d5');
  await page.locator('#playMoveBtn').click();
  await expect(page.locator('#feedback')).toContainText('play e5');
  await page.locator('#moveSelect').selectOption('e7e5');
  await page.locator('#playMoveBtn').click();

  await page.locator('[data-gambit-level="advanced"]').click();
  await expect(page.locator('#familyPicker button')).toHaveCount(3);
  await page.locator('[data-family="portsmouth"]').click();
  await expect(page.locator('#openingFamilyTitle')).toContainText('Smirnov / Ígor');
  await page.locator('[data-family="leonhardt"]').click();
  await expect(page.locator('#openingFamilyTitle')).toContainText('Lionheart');
  await page.locator('[data-family="benko"]').click();
  await expect(page.locator('#difficultyTag')).toHaveText('Advanced · Black');
  await page.reload();
  await expect(page.locator('[data-mode="gambit"]')).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('[data-gambit-level="advanced"]')).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('[data-family="benko"]')).toHaveAttribute('aria-pressed', 'true');
  await page.locator('[data-mode="opening"]').click();
  await expect(page.locator('#openingList button')).toHaveCount(2);
  await page.locator('[data-mode="gambit"]').click();
  await expect(page.locator('[data-family="benko"]')).toHaveAttribute('aria-pressed', 'true');
  await page.setViewportSize({ width: 320, height: 568 });
  await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBe(0);
});

test('the mobile site page expands the trainer so all variants stay reachable', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/kids/ingles-ajedrez/practica');
  const trainer = page.frameLocator('iframe');
  await trainer.locator('[data-mode="opening"]').click();
  await trainer.locator('[data-family="caro"]').click();
  await trainer.locator('[data-opening="caro-advance"]').click();
  await expect(trainer.locator('#puzzleTitle')).toHaveText('Advance Variation');
  await expect.poll(() => page.locator('iframe').evaluate(element => {
    const frame = element as HTMLIFrameElement;
    return frame.getBoundingClientRect().height >= (frame.contentDocument?.querySelector('.app')?.getBoundingClientRect().height ?? Infinity);
  })).toBe(true);
  await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBe(0);
});

test('narrow phones keep the mode cards and move controls readable', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 });
  await page.goto('/kids/ingles-ajedrez/practica');
  const trainer = page.frameLocator('iframe');
  await expect(trainer.locator('#puzzleTitle')).not.toHaveText('Loading your first position');

  const cardOverflow = await trainer.locator('.mode').evaluateAll(cards =>
    cards.map(card => card.scrollWidth - card.clientWidth),
  );
  expect(cardOverflow.every(value => value <= 0)).toBe(true);

  const moveControls = await trainer.locator('.move-input').evaluate(container => {
    const select = container.querySelector('select')!.getBoundingClientRect();
    const button = container.querySelector('button')!.getBoundingClientRect();
    return { selectWidth: select.width, buttonWidth: button.width, buttonBelow: button.top >= select.bottom };
  });
  expect(moveControls.buttonBelow).toBe(true);
  expect(moveControls.selectWidth).toBeGreaterThan(200);
  expect(moveControls.buttonWidth).toBeGreaterThan(200);

  await trainer.locator('[data-mode="opening"]').click();
  await trainer.locator('[data-family="caro"]').click();
  await trainer.locator('#openingReply1').selectOption('f3');
  await trainer.locator('[data-opening="caro-fantasy"]').click();
  await expect(trainer.locator('#puzzleTitle')).toHaveText('Fantasy Variation');
  await expect.poll(() => page.locator('iframe').evaluate(element => {
    const frame = element as HTMLIFrameElement;
    return frame.getBoundingClientRect().height >= (frame.contentDocument?.querySelector('.app')?.getBoundingClientRect().height ?? Infinity);
  })).toBe(true);
  await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBe(0);
});

test('a different legal mate counts, with piece refusal and king fall feedback', async ({ page }) => {
  await page.route('**/data/mateIn1.json', request => request.fulfill({
    contentType: 'application/json',
    body: JSON.stringify([{
      PuzzleId: '008o6',
      FEN: 'Q5k1/p1p3p1/5rP1/8/3P4/7P/q3r3/B4RK1 b - - 1 34',
      Moves: 'f6f8 a8f8',
      Rating: 471,
      Themes: 'endgame mate mateIn1 oneMove',
    }]),
  }));
  await page.goto(route);
  await expect(page.locator('#puzzleTitle')).toHaveText('Find mate in 1');

  await page.locator('#board svg rect.square[data-square="a8"]').click();
  await page.locator('#board svg rect.square[data-square="b8"]').click();
  await expect(page.locator('#feedback')).toContainText('misses this puzzle’s main idea');
  await page.waitForFunction(() => !!document.querySelector('#board .piece-refuse'));

  await page.locator('#moveSelect').selectOption('f1f8');
  await page.locator('#playMoveBtn').click();
  await expect(page.locator('#feedback')).toContainText('different mating move counts too');
  await expect(page.locator('#solvedValue')).toHaveText('1');
  await expect(page.locator('#turnText')).toHaveText('Puzzle complete');
  await expect(page.locator('#moveSelect option').first()).toHaveText('Puzzle complete');
  await page.waitForFunction(() => !!document.querySelector('#boardFrame.mate #board .king-fall'));
  await page.waitForTimeout(1_000);
  await expect(page.locator('#board .king-fall')).toHaveCount(1, { timeout: 2_000 });
});

test('a different final checkmate also counts in a longer mate', async ({ page }) => {
  let releaseSlowPool!: () => void;
  let markSlowPoolRequested!: () => void;
  const slowPool = new Promise<void>(resolve => { releaseSlowPool = resolve; });
  const slowPoolRequested = new Promise<void>(resolve => { markSlowPoolRequested = resolve; });
  await page.route('**/data/sacrifice.json', async request => {
    markSlowPoolRequested();
    await slowPool;
    await request.continue();
  });
  await page.route('**/data/mateIn2.json', request => request.fulfill({
    contentType: 'application/json',
    body: JSON.stringify([{
      PuzzleId: '00Vdx',
      FEN: '2k3rr/ppp2p1p/2np1B2/8/4P3/2NB1b2/PPP2PPP/R4RK1 w - - 1 13',
      Moves: 'f6h8 g8g2 g1h1 g2g4',
      Rating: 1441,
      Themes: 'discoveredAttack kingsideAttack mate mateIn2 middlegame short',
    }]),
  }));
  await page.goto(route);
  await slowPoolRequested;
  await page.locator('[data-route="mateIn2"]').click();
  await page.locator('#moveSelect').selectOption('g8g2');
  await page.locator('#playMoveBtn').click();
  await page.waitForFunction(() => getComputedStyle(document.querySelector('#boardFrame')!).animationName === 'board-yes');
  const slowPoolResponse = page.waitForResponse(response => response.url().endsWith('/data/sacrifice.json'));
  releaseSlowPool();
  await slowPoolResponse;
  await page.waitForTimeout(800);
  await page.locator('#moveSelect option[value="g2g3"]').waitFor({ state: 'attached', timeout: 10_000 });
  await page.locator('#moveSelect').selectOption('g2g3');
  await page.locator('#playMoveBtn').click();
  await expect(page.locator('#feedback')).toContainText('different mating move counts too');
  await expect(page.locator('#solvedValue')).toHaveText('1');
});

test('new mate sessions do not repeat the same puzzle', async ({ page }) => {
  await page.goto(route);
  await expect(page.locator('#puzzleTitle')).toHaveText('Find mate in 1');
  const seen = new Set<string>();
  for (let index = 0; index < 20; index++) {
    const label = await page.locator('#puzzleEyebrow').innerText();
    expect(seen.has(label)).toBe(false);
    seen.add(label);
    await page.locator('#nextBtn').click();
  }
  expect(seen.size).toBe(20);
});

test('reduced motion keeps feedback readable without moving the board', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.route('**/data/mateIn1.json', request => request.fulfill({
    contentType: 'application/json',
    body: JSON.stringify([{
      PuzzleId: '008o6',
      FEN: 'Q5k1/p1p3p1/5rP1/8/3P4/7P/q3r3/B4RK1 b - - 1 34',
      Moves: 'f6f8 a8f8', Rating: 471, Themes: 'endgame mate mateIn1 oneMove',
    }]),
  }));
  await page.goto(route);
  await page.locator('#moveSelect option[value="f1f8"]').waitFor({ state: 'attached' });
  await page.locator('#board svg rect.square[data-square="a8"]').click();
  await page.locator('#board svg rect.square[data-square="b8"]').click();
  await page.waitForFunction(() => document.querySelector('#boardFrame')?.classList.contains('wrong'));
  await expect(page.locator('#feedback')).toContainText('Try another move');
  expect(await page.locator('#boardFrame').evaluate(element => getComputedStyle(element).animationName)).toBe('none');
});
