// Everything beside (or under) the image. It has three states: the title
// screen before the first look, the game, and the result.

import {Button} from '@astryxdesign/core/Button';
import {Heading} from '@astryxdesign/core/Heading';
import {HStack} from '@astryxdesign/core/HStack';
import {Icon} from '@astryxdesign/core/Icon';
import {IconButton} from '@astryxdesign/core/IconButton';
import {Link} from '@astryxdesign/core/Link';
import {Text} from '@astryxdesign/core/Text';
import {VStack} from '@astryxdesign/core/VStack';
import type {Puzzle} from '../data/puzzles';
import type {City} from '../lib/cities';
import {MAX_GUESSES, type Game} from '../lib/game';
import {GuessForm} from './GuessForm';
import {GuessSlots} from './GuessSlots';
import type {InfoPage} from './InfoDialog';
import {StatsIcon} from './icons';
import {Moons} from './Moons';
import {Result, type ImageView} from './Result';

type PanelProps = {
  number: number;
  puzzle: Puzzle;
  answer: City;
  game: Game;
  /** Every city that can be guessed: the answers, then the world list once it has loaded. */
  cities: City[];
  /** False until the player presses Play on the title screen. */
  hasStarted: boolean;
  /** False when the browser refuses to save progress. */
  isSaved: boolean;
  units: 'km' | 'mi';
  /** After the game: how far the lights are turned up, 0 to 100, and lights or map. */
  brightness: number;
  view: ImageView;
  onBrightness: (brightness: number) => void;
  onView: (view: ImageView) => void;
  onStart: () => void;
  onGuess: (cityId: string) => void;
  /** Testing only: jump to the next puzzle without waiting for midnight. */
  onNextCity?: () => void;
  onShowHelp: () => void;
  onShowInfo: (page: InfoPage) => void;
  onShowStats: () => void;
  onShowSettings: () => void;
};

function headline(game: Game): string {
  if (game.status === 'won') return `Solved in ${game.guesses.length} of ${MAX_GUESSES}`;
  if (game.status === 'lost') return 'Out of guesses';
  return game.guesses.length === 0 ? 'Which city is this?' : 'Look again.';
}

function stageLine(game: Game): string {
  if (game.status !== 'playing') return 'Every light is on';
  const left = MAX_GUESSES - game.guesses.length;
  return `Stage ${game.guesses.length + 1} of ${MAX_GUESSES}, ${left} ${left === 1 ? 'guess' : 'guesses'} left`;
}

export function Panel(props: PanelProps) {
  const {number, puzzle, answer, game, cities, hasStarted, isSaved, units, onStart, onGuess, onShowHelp, onShowStats, onShowSettings} = props;
  const isPlaying = game.status === 'playing';
  return (
    <VStack className="ng-panel" gap={6} minHeight="100%">
      <HStack hAlign="between" vAlign="center">
        <Heading level={1} className="ng-wordmark">
          {hasStarted ? 'nightglow' : ''}
        </Heading>
        <HStack gap={1} vAlign="center">
          <Text color="secondary" hasTabularNumbers>
            No. {number}
          </Text>
          <IconButton label="How to play" tooltip="How to play" variant="ghost" icon={<Icon icon="info" />} onClick={onShowHelp} />
          <IconButton label="Stats" tooltip="Stats" variant="ghost" icon={<Icon icon={StatsIcon} />} onClick={onShowStats} />
          <IconButton label="Settings" tooltip="Settings" variant="ghost" icon={<Icon icon="wrench" />} onClick={onShowSettings} />
        </HStack>
      </HStack>

      {!hasStarted ? (
        <VStack className="ng-panel-body" gap={6}>
          <VStack gap={4}>
            <Heading level={2} className="ng-title">
              nightglow
            </Heading>
            <Text type="large" color="secondary">
              Name the city from its street lights. You get six guesses, and every wrong one turns the lights up.
            </Text>
          </VStack>
          <VStack gap={3} hAlign="start">
            <HStack gap={2}>
              <Button label="Play today's city" variant="primary" size="lg" onClick={onStart} />
              <Button label="How to play" variant="ghost" size="lg" onClick={onShowHelp} />
            </HStack>
            <Text type="supporting">One city a day, the same for everyone. A new one arrives at midnight.</Text>
          </VStack>
        </VStack>
      ) : (
        <VStack className="ng-panel-body" gap={5}>
          <VStack gap={3}>
            <Text color="secondary" aria-live="polite">
              {stageLine(game)}
            </Text>
            <Heading level={2} className="ng-headline">
              {headline(game)}
            </Heading>
            <Moons used={game.guesses.length} isPlaying={isPlaying} isWon={game.status === 'won'} />
          </VStack>

          {isPlaying ? (
            <GuessForm key={game.guesses.length} cities={cities} guessedIds={game.guesses} onGuess={onGuess} />
          ) : (
            <Result
              number={number}
              game={game}
              answer={answer}
              puzzle={puzzle}
              brightness={props.brightness}
              onBrightness={props.onBrightness}
              view={props.view}
              onView={props.onView}
              onShowStats={onShowStats}
              onNextCity={props.onNextCity}
            />
          )}

          <GuessSlots guesses={game.guesses.map(id => cities.find(city => city.id === id))} answer={answer} units={units} hasEmptySlots={isPlaying} />
        </VStack>
      )}

      <VStack gap={1}>
        {!isSaved && <Text type="supporting">Your browser is not saving progress, so this game will be lost if you close the page.</Text>}
        <Text type="supporting">Drawn from map data © OpenStreetMap contributors, shaded with NASA night-light data. City names from GeoNames.</Text>
        <HStack gap={4}>
          {(['about', 'privacy', 'terms'] as const).map(page => (
            <Link key={page} type="supporting" color="secondary" hasUnderline onClick={() => props.onShowInfo(page)}>
              {page[0]!.toUpperCase() + page.slice(1)}
            </Link>
          ))}
        </HStack>
      </VStack>
    </VStack>
  );
}
