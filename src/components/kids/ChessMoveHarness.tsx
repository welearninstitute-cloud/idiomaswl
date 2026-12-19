'use client';

import { useRef, useState, type CSSProperties, type KeyboardEvent } from 'react';
import { flushSync } from 'react-dom';
import Link from 'next/link';
import { chessEloPath } from '@/data/herramientas/ajedrez';
import styles from './ChessMoveHarness.module.css';

const files = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'] as const;
const ranks = [8, 7, 6, 5, 4, 3, 2, 1] as const;
type Square = `${(typeof files)[number]}${(typeof ranks)[number]}`;
type Piece = { sprite: string; label: string; color: 'white' | 'black' };
type Challenge = { from: Square; to: Square; instruction: string; hint: string; explanation: string };
type Attempt = { square: Square; result: 'retry' | 'correct'; sequence: number };

const startingPosition: Partial<Record<Square, Piece>> = {
  a1: { sprite: 'wr', label: 'torre blanca', color: 'white' },
  e1: { sprite: 'wk', label: 'rey blanco', color: 'white' },
  e2: { sprite: 'wp', label: 'peón blanco', color: 'white' },
  g1: { sprite: 'wn', label: 'caballo blanco', color: 'white' },
  a7: { sprite: 'bp', label: 'peón negro', color: 'black' },
  e8: { sprite: 'bk', label: 'rey negro', color: 'black' },
  h8: { sprite: 'br', label: 'torre negra', color: 'black' },
};

// A travelling piece spans its entire square. Offsets stay correct on resize.
function travelOffset({ from, to }: Challenge): CSSProperties {
  return {
    '--from-x': `${(from.charCodeAt(0) - to.charCodeAt(0)) * 100}%`,
    '--from-y': `${(Number(to[1]) - Number(from[1])) * 100}%`,
  } as CSSProperties;
}

const challenges: readonly Challenge[] = [
  {
    from: 'e2',
    to: 'e4',
    instruction: 'Move the white pawn from e2 to e4.',
    hint: 'Pawn significa peón. Busca la columna e y la fila 4.',
    explanation: 'El peón está en e4. Desde su casilla inicial puede avanzar dos casillas si el camino está libre.',
  },
  {
    from: 'g1',
    to: 'f3',
    instruction: 'Move the white knight from g1 to f3.',
    hint: 'Knight significa caballo. Se mueve en forma de L.',
    explanation: 'El caballo está en f3. Se movió dos filas hacia delante y una columna a la izquierda.',
  },
  {
    from: 'a1',
    to: 'a4',
    instruction: 'Move the white rook from a1 to a4.',
    hint: 'Rook significa torre. Para esta jugada, quédate en la columna a.',
    explanation: 'La torre está en a4. Se movió en línea recta por la columna a.',
  },
];

const arrowSteps: Record<string, readonly [number, number] | undefined> = {
  ArrowUp: [-1, 0],
  ArrowDown: [1, 0],
  ArrowLeft: [0, -1],
  ArrowRight: [0, 1],
};

export default function ChessMoveHarness() {
  const [challengeIndex, setChallengeIndex] = useState(0);
  const [selected, setSelected] = useState<Square | null>(null);
  const [attempt, setAttempt] = useState<Attempt | null>(null);
  const [activeSquare, setActiveSquare] = useState<Square>('a8');
  const attemptSequence = useRef(0);
  const squareRefs = useRef<Partial<Record<Square, HTMLButtonElement>>>({});
  const instructionRef = useRef<HTMLHeadingElement>(null);

  const challenge = challenges[challengeIndex];
  const solved = attempt?.result === 'correct';
  const lastChallenge = challengeIndex === challenges.length - 1;
  const position = solved
    ? { ...startingPosition, [challenge.from]: undefined, [challenge.to]: startingPosition[challenge.from] }
    : startingPosition;

  function startChallenge(index: number) {
    flushSync(() => {
      setChallengeIndex(index);
      setSelected(null);
      setAttempt(null);
      setActiveSquare('a8');
    });
    attemptSequence.current = 0;
    instructionRef.current?.focus();
  }

  function chooseSquare(square: Square) {
    if (solved) return;
    if (startingPosition[square]?.color === 'white') {
      setSelected(square === selected ? null : square);
      setAttempt(null);
      return;
    }
    if (selected) {
      setAttempt({ square, result: selected === challenge.from && square === challenge.to ? 'correct' : 'retry', sequence: ++attemptSequence.current });
    }
  }

  function navigateBoard(event: KeyboardEvent<HTMLButtonElement>, row: number, column: number) {
    const step = arrowSteps[event.key];
    if (!step) return;
    event.preventDefault();
    const nextRank = ranks[row + step[0]];
    const nextFile = files[column + step[1]];
    if (nextRank && nextFile) squareRefs.current[`${nextFile}${nextRank}`]?.focus();
  }

  let feedback = 'Tu turno. Elige una pieza blanca.';
  if (solved) {
    feedback = `¡Correcto! ${challenge.explanation}`;
  } else if (attempt?.result === 'retry') {
    feedback = selected === challenge.from
      ? 'Inténtalo de nuevo. Revisa la casilla de destino que indica la frase.'
      : 'Inténtalo de nuevo. Revisa qué pieza menciona la instrucción.';
  } else if (selected) {
    feedback = `Pieza en ${selected} seleccionada. Elige la casilla de destino.`;
  }

  return (
    <section id="practica" data-chess-page="" className={styles.harness} aria-labelledby="chess-harness-title" data-testid="chess-move-harness">
      <h2 id="chess-harness-title">Ejercicios de ajedrez para niños en inglés</h2>
      <p className={styles.lead}>Sigue la instrucción y mueve la pieza en el tablero. Son tres retos desde cero, sin registro.</p>

      <div className={styles.layout}>
        <div className={styles.instructions}>
          <div className={styles.challenge}>
            <h3 ref={instructionRef} tabIndex={-1} aria-describedby="chess-move-instruction">Reto {challengeIndex + 1} de {challenges.length}</h3>
            <div aria-hidden="true" className={styles.progress}>
              {challenges.map(({ from }, i) => <span key={from} data-active={i <= challengeIndex} />)}
            </div>
          </div>
          <p className={styles.prompt} id="chess-move-instruction" lang="en">{challenge.instruction}</p>
          <p id="chess-board-help">Toca primero la pieza y después la casilla de destino. Con teclado, usa las flechas y pulsa Enter.</p>
        </div>

        <div className={styles.boardShell}>
          <div className={styles.rankLabels} aria-hidden="true">
            {ranks.map((rank) => <span key={rank}>{rank}</span>)}
          </div>
          <div className={[styles.board, solved && styles.boardCorrect].filter(Boolean).join(' ')} role="group" aria-label="Tablero de ajedrez" aria-describedby="chess-board-help">
            {ranks.flatMap((rank, row) => files.map((file, column) => {
              const square = `${file}${rank}` as const;
              const piece = position[square];
              const isSelected = !solved && selected === square;
              const squareResult = attempt?.square === square ? attempt.result : undefined;
              return (
                <button
                  key={square}
                  ref={(button) => {
                    if (button) squareRefs.current[square] = button;
                    else delete squareRefs.current[square];
                  }}
                  type="button"
                  className={[
                    styles.square,
                    (row + column) % 2 === 0 ? styles.squareLight : styles.squareDark,
                    isSelected && styles.squareSelected,
                    squareResult === 'retry' && styles.squareWrong,
                    squareResult === 'correct' && styles.squareCorrect,
                  ].filter(Boolean).join(' ')}
                  aria-label={piece ? `${square}, ${piece.label}` : `${square}, vacía`}
                  aria-pressed={isSelected}
                  aria-disabled={solved}
                  tabIndex={activeSquare === square ? 0 : -1}
                  onFocus={() => setActiveSquare(square)}
                  onKeyDown={(event) => navigateBoard(event, row, column)}
                  onClick={() => chooseSquare(square)}
                >
                  {piece && <span
                    key={attempt?.result === 'retry' && isSelected ? attempt.sequence : 'piece'}
                    aria-hidden="true"
                    style={squareResult === 'correct' ? travelOffset(challenge) : undefined}
                    className={[styles.piece, attempt?.result === 'retry' && isSelected && styles.pieceRefuse].filter(Boolean).join(' ')}
                  >
                    <svg viewBox="0 0 40 40" focusable="false">
                      <use href={`/kids/ingles-ajedrez/practica/vendor/cm-chessboard/assets/pieces/standard.svg#${piece.sprite}`} />
                    </svg>
                  </span>}
                  {squareResult && <span className={styles.targetIcon} aria-hidden="true">{squareResult === 'correct' ? '✓' : '×'}</span>}
                </button>
              );
            }))}
          </div>
          <div className={styles.fileLabels} aria-hidden="true">
            {files.map((file) => <span key={file}>{file}</span>)}
          </div>
        </div>

        <div className={styles.outcome}>
          <p className={styles.feedback} role="status" data-result={attempt?.result}>{feedback}</p>
          <div className={styles.actions}>
            <button type="button" className={styles.actionButton} onClick={() => startChallenge(challengeIndex)}>
              Reiniciar reto
            </button>
            {solved && (
              <button type="button" className={`${styles.actionButton} ${styles.nextButton}`} onClick={() => startChallenge(lastChallenge ? 0 : challengeIndex + 1)}>
                {lastChallenge ? 'Volver al primer reto' : 'Siguiente reto'}
              </button>
            )}
          </div>
          <details className={styles.hint} key={challengeIndex}>
            <summary>Ver una pista</summary>
            <p>{challenge.hint}</p>
          </details>
        </div>
      </div>

      <noscript>
        <details className={styles.hint}>
          <summary>Ver las consignas y soluciones</summary>
          <ol>{challenges.map(({ instruction, explanation }) => (
            <li key={instruction}><span lang="en">{instruction}</span> {explanation}</li>
          ))}</ol>
        </details>
      </noscript>
      <nav aria-label="Más ajedrez" className={styles.afterBoard}>
        <Link href={chessEloPath} prefetch={false}>Descubrir mi nivel con el test de Elo gratis</Link>
        <Link href="/herramientas/ajedrez" prefetch={false}>Practicar mates, tácticas y aperturas en inglés</Link>
      </nav>
    </section>
  );
}
