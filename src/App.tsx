// The game screen: today's city, the guesses so far, and the guess form or
// the result. All rules live in src/lib; this file only connects them to the
// screen and to saved progress.

import {useEffect, useMemo, useState} from 'react';
import {Heading} from '@astryxdesign/core/Heading';
import {HStack} from '@astryxdesign/core/HStack';
import {Text} from '@astryxdesign/core/Text';
import {VStack} from '@astryxdesign/core/VStack';
import {Dial} from './components/Dial';
import {GuessForm} from './components/GuessForm';
import {GuessList} from './components/GuessList';
import {Moons} from './components/Moons';
import {CITIES, cityById} from './data/cities';
import {PUZZLES} from './data/puzzles';
import {puzzleNumber, scheduleIndex} from './lib/daily';
import {MAX_GUESSES, makeGuess, newGame, stageOf, type Game} from './lib/game';
import {browserStore, load, save} from './lib/storage';

function statusLine(game: Game): string {
  if (game.status === 'won') return `Solved in ${game.guesses.length} of ${MAX_GUESSES}.`;
  if (game.status === 'lost') return 'Out of guesses. Here is the answer.';
  if (game.guesses.length === 0) return `Which city is this? You have ${MAX_GUESSES} guesses.`;
  const left = MAX_GUESSES - game.guesses.length;
  return `Dimmer streets are coming into view. ${left} ${left === 1 ? 'guess' : 'guesses'} left.`;
}

export function App() {
  // Today's puzzle is fixed when the page opens. A game in progress at
  // midnight can be finished; the next visit loads the new city.
  const number = useMemo(() => puzzleNumber(new Date()), []);
  const puzzle = PUZZLES[scheduleIndex(number, PUZZLES.length)]!;
  const answer = cityById(puzzle.cityId);

  const [game, setGame] = useState<Game>(() => load(browserStore()).games[number] ?? newGame());
  const [isSaved, setIsSaved] = useState(true);

  // Save after every change, so a reload or a closed tab loses nothing.
  useEffect(() => {
    const store = browserStore();
    const saved = load(store);
    setIsSaved(save(store, {...saved, games: {...saved.games, [number]: game}}));
  }, [game, number]);

  const guess = (cityId: string) => {
    const outcome = makeGuess(game, cityId, answer.id);
    if (outcome.ok) setGame(outcome.game);
  };

  const isPlaying = game.status === 'playing';
  const guessedCities = game.guesses.map(cityById);

  return (
    <VStack as="main" className="ng-app" gap={0}>
      <HStack as="header" className="ng-header" hAlign="between" vAlign="center">
        <Heading level={1} className="ng-wordmark">
          nightglow
        </Heading>
        <Text color="secondary" hasTabularNumbers>
          No. {number}
        </Text>
      </HStack>

      <Dial src={`${import.meta.env.BASE_URL}${puzzle.image}`} stage={stageOf(game)} frameKm={puzzle.frameKm} />

      <VStack as="section" className="ng-sheet" gap={3} aria-label="Your game">
        <Moons used={game.guesses.length} isPlaying={isPlaying} isWon={game.status === 'won'} />
        <Text as="p" justify="center" color={isPlaying ? 'secondary' : 'primary'} weight={isPlaying ? 'normal' : 'semibold'} aria-live="polite">
          {statusLine(game)}
        </Text>

        {!isPlaying && (
          <VStack gap={2}>
            <Heading level={2}>
              {answer.name}, {answer.country}
            </Heading>
            {puzzle.note && (
              <Text as="p" color="secondary">
                {puzzle.note}
              </Text>
            )}
            <Text as="p" color="secondary">
              A new city arrives at midnight.
            </Text>
          </VStack>
        )}

        <VStack className="ng-guesses" isScrollable>
          <GuessList guesses={guessedCities} answer={answer} />
        </VStack>

        {isPlaying && <GuessForm cities={CITIES} guessedIds={game.guesses} onGuess={guess} />}

        {!isSaved && (
          <Text as="p" type="supporting" justify="center">
            Your browser is not saving progress, so this game will be lost if you close the page.
          </Text>
        )}
        <Text as="p" type="supporting" justify="center">
          Drawn from map data © OpenStreetMap contributors, shaded with NASA night-light data.
        </Text>
      </VStack>
    </VStack>
  );
}
