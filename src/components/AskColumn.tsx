// The question side of the game: the six moons, which stage the lights are
// at, the big question, and whatever comes under it (the guess box while
// playing, the result afterwards).

import {useEffect, useRef, type ReactNode} from 'react';
import {Heading} from '@astryxdesign/core/Heading';
import {Text} from '@astryxdesign/core/Text';
import {VisuallyHidden} from '@astryxdesign/core/VisuallyHidden';
import {VStack} from '@astryxdesign/core/VStack';
import {MAX_GUESSES, type Game} from '../lib/game';
import {Moons} from './Moons';

function headline(game: Game): string {
  if (game.status === 'won') return `Solved in ${game.guesses.length}`;
  if (game.status === 'lost') return 'Not this time';
  return game.guesses.length === 0 ? 'Which city is this?' : 'Look again.';
}

function stageLine(game: Game): string {
  if (game.status !== 'playing') return 'Every light is on';
  const left = MAX_GUESSES - game.guesses.length;
  return `Stage ${game.guesses.length + 1} of ${MAX_GUESSES}, ${left} ${left === 1 ? 'guess' : 'guesses'} left`;
}

type AskColumnProps = {
  game: Game;
  /** Spoken by screen readers after each guess; not shown. */
  announcement: string;
  children?: ReactNode;
};

export function AskColumn({game, announcement, children}: AskColumnProps) {
  // When the game ends the guess box disappears, and keyboard focus with it.
  // Put focus on the headline so the next Tab goes to the result, not the top of the page.
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const wasPlaying = useRef(game.status === 'playing');
  useEffect(() => {
    if (wasPlaying.current && game.status !== 'playing') headlineRef.current?.focus({preventScroll: true});
    wasPlaying.current = game.status === 'playing';
  }, [game.status]);

  return (
    <VStack className="ng-ask" gap={6}>
      <VStack gap={4}>
        <Moons used={game.guesses.length} isPlaying={game.status === 'playing'} isWon={game.status === 'won'} />
        <Heading level={2} className="ng-headline" ref={headlineRef} tabIndex={-1}>
          {headline(game)}
        </Heading>
        <Text color="secondary" aria-live="polite">
          {stageLine(game)}
        </Text>
        <VisuallyHidden as="div" aria-live="polite">
          {announcement}
        </VisuallyHidden>
      </VStack>
      {children}
    </VStack>
  );
}
