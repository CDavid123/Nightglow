// Shown once the game is over: the city, what its lights show, a brightness
// slider and a map switch for the image, the share and stats buttons, and
// the time until the next city.

import {useEffect, useState} from 'react';
import {Button} from '@astryxdesign/core/Button';
import {Heading} from '@astryxdesign/core/Heading';
import {useClipboard} from '@astryxdesign/core/hooks';
import {HStack} from '@astryxdesign/core/HStack';
import {Link} from '@astryxdesign/core/Link';
import {SegmentedControl, SegmentedControlItem} from '@astryxdesign/core/SegmentedControl';
import {Slider} from '@astryxdesign/core/Slider';
import {StackItem} from '@astryxdesign/core/Stack';
import {Text} from '@astryxdesign/core/Text';
import {TextArea} from '@astryxdesign/core/TextArea';
import {VStack} from '@astryxdesign/core/VStack';
import type {Puzzle} from '../data/puzzles';
import type {City} from '../lib/cities';
import {countdownToMidnight, puzzleNumber} from '../lib/daily';
import type {Game} from '../lib/game';
import {shareText} from '../lib/share';

export type ImageView = 'lights' | 'map';

type ResultProps = {
  number: number;
  game: Game;
  answer: City;
  puzzle: Puzzle;
  /** 0 to 100: how far the lights are turned up. */
  brightness: number;
  onBrightness: (brightness: number) => void;
  view: ImageView;
  onView: (view: ImageView) => void;
  onShowStats: () => void;
  /** Testing only: when given, a button to the next puzzle replaces the countdown. */
  onNextCity?: () => void;
};

export function Result({number, game, answer, puzzle, brightness, onBrightness, view, onView, onShowStats, onNextCity}: ResultProps) {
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
      <VStack gap={1}>
        <Heading level={3}>
          {answer.name}, {answer.country}
        </Heading>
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
      </VStack>

      <HStack gap={4} vAlign="end">
        <StackItem size="fill">
          <Slider
            label="Brightness"
            value={brightness}
            onChange={(value: number | [number, number]) => onBrightness(typeof value === "number" ? value : value[0])}
            valueDisplay="none"
            isDisabled={view === 'map'}
            disabledMessage="Switch back to the lights to change the brightness"
          />
        </StackItem>
        {puzzle.map && (
          <SegmentedControl label="What the image shows" value={view} onChange={value => onView(value === 'map' ? 'map' : 'lights')}>
            <SegmentedControlItem value="lights" label="Lights" />
            <SegmentedControlItem value="map" label="Map" />
          </SegmentedControl>
        )}
      </HStack>

      <HStack gap={2}>
        <StackItem size="fill">
          <Button label={isCopied ? 'Copied' : 'Share result'} variant="primary" size="lg" width="100%" onClick={share} />
        </StackItem>
        <Button label="Stats" size="lg" onClick={onShowStats} />
      </HStack>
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
