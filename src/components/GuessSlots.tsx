// Six rows, one per guess, always on screen. A used row shows the city, how
// far away the answer is and in which direction; the direction is an arrow
// and words, never colour alone. Rows not used yet are empty outlines.

import {Card} from '@astryxdesign/core/Card';
import {HStack} from '@astryxdesign/core/HStack';
import {Icon} from '@astryxdesign/core/Icon';
import {StackItem} from '@astryxdesign/core/Stack';
import {Text} from '@astryxdesign/core/Text';
import {VStack} from '@astryxdesign/core/VStack';
import type {City} from '../lib/cities';
import {MAX_GUESSES} from '../lib/game';
import {bearingDegrees, compassWords, distanceKm, formatDistance} from '../lib/geo';

type GuessSlotsProps = {
  /** In the order they were made. A guess is undefined while the world city list is still loading. */
  guesses: (City | undefined)[];
  answer: City;
  units: 'km' | 'mi';
  /** While playing, unused rows show as outlines. After the game they are left out. */
  hasEmptySlots: boolean;
};

// Astryx has no rotating arrow, so this one is hand-drawn. It points up and
// is turned to the compass bearing.
export function Arrow({bearing}: {bearing: number}) {
  return (
    <svg className="ng-arrow" viewBox="0 0 24 24" aria-hidden="true" style={{transform: `rotate(${bearing}deg)`}}>
      <path d="M12 20V4M6 10l6-6 6 6" />
    </svg>
  );
}

export function GuessSlots({guesses, answer, units, hasEmptySlots}: GuessSlotsProps) {
  return (
    <VStack className="ng-slots" gap={2} role="list" aria-label="Your guesses">
      {Array.from({length: hasEmptySlots ? MAX_GUESSES : guesses.length}, (_, index) => {
        const guess = guesses[index];
        const isUsed = index < guesses.length;
        const number = (
          <Text className="ng-slot-number" color="secondary" size="sm" hasTabularNumbers>
            {index + 1}
          </Text>
        );
        if (!guess) {
          return (
            <Card role="listitem" key={index} className="ng-slot-empty" variant="transparent" padding={3} aria-label={isUsed ? `Guess ${index + 1}: loading` : `Guess ${index + 1}: not used yet`}>
              <HStack gap={3} vAlign="center">
                {number}
                {isUsed && <Text color="secondary">Loading the city list</Text>}
              </HStack>
            </Card>
          );
        }
        const isAnswer = guess.id === answer.id;
        const bearing = bearingDegrees(guess, answer);
        return (
          <Card role="listitem" key={index} className="ng-slot" variant="muted" padding={3}>
            <HStack gap={3} vAlign="center">
              {number}
              <StackItem size="fill">
                <VStack gap={0}>
                  <Text weight="medium" maxLines={1}>
                    {guess.name}, {guess.country}
                  </Text>
                  <Text type="supporting" maxLines={1}>{isAnswer ? 'Correct' : `The answer is to the ${compassWords(bearing)}`}</Text>
                </VStack>
              </StackItem>
              {isAnswer ? (
                <Icon icon="check" color="accent" size="lg" />
              ) : (
                <>
                  <Text size="lg" weight="medium" textWrap="nowrap" hasTabularNumbers>
                    {formatDistance(distanceKm(guess, answer), units)}
                  </Text>
                  <Arrow bearing={bearing} />
                </>
              )}
            </HStack>
          </Card>
        );
      })}
    </VStack>
  );
}
