// Shown under the headline once the game is over: what the city's lights
// show, then either a button to the day's next city, or the share button and
// the time until the next day's cities. The city's name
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
import {countdownToMidnight, dayNumber} from '../lib/daily';
import type {Game} from '../lib/game';
import {shareText, siteUrl} from '../lib/share';

type ResultProps = {
  number: number;
  /** Today's day number, to notice when a new day has begun. */
  day: number;
  game: Game;
  puzzle: Puzzle;
  /** When given, a button to the next city. With `nextLabel` it is a real next city of today and replaces the share button and the countdown; without it, it is the testing button. */
  onNextCity?: () => void;
  nextLabel?: string;
  /** The text to share after the last city of a day with several; otherwise the single game's text is used. */
  dayText?: string;
};

export function Result({number, day, game, puzzle, onNextCity, nextLabel, dayText}: ResultProps) {
  // The clock: re-read the time once a second while the result is on screen.
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);
  const isNextReady = dayNumber(now) !== day;

  const {copy, isCopied} = useClipboard({announce: 'Result copied'});
  // Some browsers refuse to copy. Then the text is shown so it can be selected.
  const [isCopyRefused, setIsCopyRefused] = useState(false);
  const text = dayText ?? shareText(number, game, siteUrl(import.meta.env.BASE_URL, window.location.href));
  const hasRealNext = Boolean(onNextCity && nextLabel);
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

      {hasRealNext ? (
        <Button label={nextLabel!} variant="primary" size="lg" width="100%" onClick={onNextCity} />
      ) : (
        <>
          <Button label={isCopied ? 'Copied' : dayText ? 'Share today' : 'Share result'} variant="primary" size="lg" width="100%" onClick={share} />
          {isCopyRefused && <TextArea label="Could not copy. Select this text to share it." value={text} isReadOnly rows={4} />}
        </>
      )}

      {hasRealNext ? null : onNextCity ? (
        <Button label="Next city (testing only)" onClick={onNextCity} />
      ) : isNextReady ? (
        <HStack hAlign="between" vAlign="center">
          <Text color="secondary">A new city is ready.</Text>
          <Button label="Play it" variant="ghost" onClick={() => window.location.reload()} />
        </HStack>
      ) : (
        <HStack hAlign="between">
          <Text color="secondary">{dayText ? 'Next cities in' : 'Next city in'}</Text>
          <Text weight="medium" hasTabularNumbers>
            {countdownToMidnight(now)}
          </Text>
        </HStack>
      )}
    </VStack>
  );
}
