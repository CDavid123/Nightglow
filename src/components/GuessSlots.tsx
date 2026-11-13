// Six rows, one per guess, always on screen. A used row shows the city, how
// far away the answer is and in which direction; the direction is an arrow
// and words, never colour alone. Rows not used yet show only their number.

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
    <VStack className="ng-slots" role="list" aria-label="Your guesses">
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
            <HStack role="listitem" key={index} className="ng-slot ng-slot-empty" gap={3} aria-label={isUsed ? `Guess ${index + 1}: loading` : `Guess ${index + 1}: not used yet`}>
              {number}
              {isUsed && <Text color="secondary">Loading the city list</Text>}
            </HStack>
          );
        }
        const isAnswer = guess.id === answer.id;
        const bearing = bearingDegrees(guess, answer);
        return (
          <HStack role="listitem" key={index} className="ng-slot" gap={3}>
            {number}
            <StackItem size="fill">
              <VStack gap={1}>
                <HStack gap={2} vAlign="end">
                  <Text className="ng-slot-name" maxLines={1}>
                    {guess.name}
                  </Text>
                  <Text type="supporting" maxLines={1}>
                    {guess.country}
                  </Text>
                </HStack>
                {isAnswer ? (
                  <HStack gap={2} vAlign="center">
                    <Icon icon="check" color="accent" />
                    <Text color="accent" weight="medium">
                      Correct
                    </Text>
                  </HStack>
                ) : (
                  <HStack gap={2} vAlign="center">
                    <Text weight="medium" textWrap="nowrap" hasTabularNumbers>
                      {formatDistance(distanceKm(guess, answer), units)}
                    </Text>
                    <Arrow bearing={bearing} />
                    <Text color="secondary" maxLines={1}>
                      {compassWords(bearing)}
                    </Text>
                  </HStack>
                )}
              </VStack>
            </StackItem>
          </HStack>
        );
      })}
    </VStack>
  );
}
