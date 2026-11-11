// The guesses so far, newest first, each with how far away the answer is and
// in which direction. The direction is an arrow and words, never colour alone.

import {HStack} from '@astryxdesign/core/HStack';
import {List, ListItem} from '@astryxdesign/core/List';
import {Text} from '@astryxdesign/core/Text';
import type {City} from '../lib/cities';
import {bearingDegrees, compassWords, distanceKm, formatDistance} from '../lib/geo';

type GuessListProps = {
  /** In the order they were made. */
  guesses: City[];
  answer: City;
};

function Arrow({bearing}: {bearing: number}) {
  return (
    <svg
      className="ng-arrow"
      viewBox="0 0 24 24"
      aria-hidden="true"
      style={{transform: `rotate(${bearing}deg)`}}>
      <path d="M12 20V4M6 10l6-6 6 6" />
    </svg>
  );
}

export function GuessList({guesses, answer}: GuessListProps) {
  const wrong = guesses.filter(guess => guess.id !== answer.id);
  if (wrong.length === 0) return null;
  return (
    <List hasDividers density="compact" edge="flush" header={undefined} aria-label="Your guesses">
      {[...wrong].reverse().map(guess => {
        const bearing = bearingDegrees(guess, answer);
        return (
          <ListItem
            key={guess.id}
            label={`${guess.name}, ${guess.country}`}
            description={`The answer is to the ${compassWords(bearing)}`}
            endContent={
              <HStack gap={2} vAlign="center">
                <Text color="secondary" hasTabularNumbers>
                  {formatDistance(distanceKm(guess, answer))}
                </Text>
                <Arrow bearing={bearing} />
              </HStack>
            }
          />
        );
      })}
    </List>
  );
}
