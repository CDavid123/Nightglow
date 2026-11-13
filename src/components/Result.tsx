// Shown under the headline once the game is over: what the city's lights
// show, the share button, and the time until the next city. The city's name
// is in Reveal.tsx and the picture's controls are in PictureControls.tsx.

import {useEffect, useState} from 'react';
import {Button} from '@astryxdesign/core/Button';
import {useClipboard} from '@astryxdesign/core/hooks';
import {HStack} from '@astryxdesign/core/HStack';
import {Link} from '@astryxdesign/core/Link';
import {Text} from '@astryxdesign/core/Text';
import {TextArea} from '@astryxdesign/core/TextArea';
import {VStack} from '@astryxdesign/core/VStack';
import type {Puzzle} from '../data/puzzles';
import {countdownToMidnight, puzzleNumber} from '../lib/daily';
import type {Game} from '../lib/game';
import {shareText} from '../lib/share';

type ResultProps = {
  number: number;
  game: Game;
  puzzle: Puzzle;
  /** Testing only: when given, a button to the next puzzle replaces the countdown. */
  onNextCity?: () => void;
};

export function Result({number, game, puzzle, onNextCity}: ResultProps) {
  // The clock: re-read the time once a second while the result is on screen.
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);
  const isNextReady = puzzleNumber(now) !== number;

  const {copy, isCopied} = useClipboard({announce: 'Result copied'});
  // Some browsers refuse to copy. Then the text is shown so it can be selected.
  const [isCopyRefused, setIsCopyRefused] = useState(false);
  const text = shareText(number, game, window.location.origin + import.meta.env.BASE_URL);
  const share = async () => setIsCopyRefused(!(await copy(text)));

  return (
    <VStack gap={4}>
      {puzzle.note && (
        <Text as="p" color="secondary">
          {puzzle.note}{' '}
          {puzzle.source && (
            <Link href={puzzle.source} isExternalLink type="inherit">
              Source
            </Link>
          )}
        </Text>
      )}

      <Button label={isCopied ? 'Copied' : 'Share result'} variant="primary" size="lg" width="100%" onClick={share} />
      {isCopyRefused && <TextArea label="Could not copy. Select this text to share it." value={text} isReadOnly rows={3} />}

      {onNextCity ? (
        <Button label="Next city (testing only)" onClick={onNextCity} />
      ) : isNextReady ? (
        <HStack hAlign="between" vAlign="center">
          <Text color="secondary">A new city is ready.</Text>
          <Button label="Play it" variant="ghost" onClick={() => window.location.reload()} />
        </HStack>
      ) : (
        <HStack hAlign="between">
          <Text color="secondary">Next city in</Text>
          <Text weight="medium" hasTabularNumbers>
            {countdownToMidnight(now)}
          </Text>
        </HStack>
      )}
    </VStack>
  );
}
