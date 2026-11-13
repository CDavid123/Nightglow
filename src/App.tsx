// The game screen. All rules live in src/lib; this file lays out the page and
// connects the rules to the screen and to saved progress.
//
// Layout contract:
//   900px and wider: square image filling the height | panel taking the rest
//   narrower:        image, then the panel under it; the page scrolls
// The switch is the useMediaQuery call below.

import {useEffect, useMemo, useState} from 'react';
import {useMediaQuery} from '@astryxdesign/core/hooks';
import {Layout, LayoutContent, LayoutPanel} from '@astryxdesign/core/Layout';
import {VStack} from '@astryxdesign/core/VStack';
import {Dial} from './components/Dial';
import {Panel} from './components/Panel';
import {HowToPlay} from './components/HowToPlay';
import {InfoDialog, type InfoPage} from './components/InfoDialog';
import type {ImageView} from './components/Result';
import {SettingsDialog} from './components/SettingsDialog';
import {StatsDialog} from './components/StatsDialog';
import {CITIES, cityById, loadWorldCities} from './data/cities';
import {PUZZLES} from './data/puzzles';
import {puzzleNumber, scheduleIndex} from './lib/daily';
import {makeGuess, newGame, stageOf, type Game} from './lib/game';
import {computeStats} from './lib/stats';
import {browserStore, load, save, type Settings} from './lib/storage';

// The image is a square as tall as the window; the panel takes the rest,
// and never less than 460px.
// The brightness slider's range as black points: everything lit, and almost nothing.
const BRIGHTEST = 0.03;
const DIMMEST = 0.8;
// Testing only, never in the built site: `npm run dev` with ?n=3 in the address
// plays puzzle 3, so cities can be played one after another.
const TEST_NUMBER = import.meta.env.DEV ? Number(new URLSearchParams(window.location.search).get('n')) || undefined : undefined;
const PANEL_WIDTH = 'max(460px, calc(100vw - 100dvh))';

export function App() {
  // Today's puzzle is fixed when the page opens. A game in progress at
  // midnight can be finished; the next visit loads the new city.
  const number = useMemo(() => TEST_NUMBER ?? puzzleNumber(new Date()), []);
  const puzzle = PUZZLES[scheduleIndex(number, PUZZLES.length)]!;
  const answer = cityById(puzzle.cityId);

  const [game, setGame] = useState<Game>(() => load(browserStore()).games[number] ?? newGame());
  const [isSaved, setIsSaved] = useState(true);
  const [settings, setSettings] = useState<Settings>(() => load(browserStore()).settings);
  const [dialog, setDialog] = useState<'help' | 'stats' | 'settings' | InfoPage | null>(null);
  // After the game the player can turn the lights down again and switch to the map.
  const [brightness, setBrightness] = useState(100);
  const [view, setView] = useState<ImageView>('lights');
  // The title screen shows until Play is pressed, unless a game is already under way.
  const [hasStarted, setHasStarted] = useState(() => game.guesses.length > 0 || game.status !== 'playing');
  // The answers are guessable at once; the world list joins them when it has
  // downloaded. If it fails, the game still works with the short list.
  const [cities, setCities] = useState(CITIES);
  useEffect(() => {
    loadWorldCities(`${import.meta.env.BASE_URL}cities.json`)
      .then(world => setCities([...CITIES, ...world]))
      .catch(() => undefined);
  }, []);
  const isWide = useMediaQuery('(min-width: 900px)');

  // Save after every change, so a reload or a closed tab loses nothing.
  useEffect(() => {
    const store = browserStore();
    const saved = load(store);
    setIsSaved(save(store, {...saved, games: {...saved.games, [number]: game}, settings}));
  }, [game, number, settings]);

  // The stylesheet reads this attribute to switch off its own transitions.
  useEffect(() => {
    document.documentElement.toggleAttribute('data-reduced-motion', settings.reducedMotion);
  }, [settings.reducedMotion]);

  const guess = (cityId: string) => {
    const outcome = makeGuess(game, cityId, answer.id);
    if (outcome.ok) setGame(outcome.game);
  };

  const isFinished = game.status !== 'playing';
  const dial = (
    <Dial
      src={`${import.meta.env.BASE_URL}${puzzle.image}`}
      stage={stageOf(game)}
      frameKm={puzzle.frameKm}
      isFinished={isFinished}
      isWaiting={!hasStarted}
      isStill={settings.reducedMotion}
      isStrongContrast={settings.strongContrast}
      blackPoint={isFinished && brightness < 100 ? BRIGHTEST + (DIMMEST - BRIGHTEST) * (1 - brightness / 100) : undefined}
      mapSrc={puzzle.map && `${import.meta.env.BASE_URL}${puzzle.map}`}
      isMapShown={isFinished && view === 'map'}
    />
  );
  const panel = (
    <Panel
      number={number}
      puzzle={puzzle}
      answer={answer}
      game={game}
      cities={cities}
      hasStarted={hasStarted}
      isSaved={isSaved}
      units={settings.units}
      brightness={brightness}
      view={view}
      onBrightness={setBrightness}
      onView={setView}
      onStart={() => setHasStarted(true)}
      onNextCity={import.meta.env.DEV ? () => window.location.assign(`?n=${number + 1}`) : undefined}
      onShowHelp={() => setDialog('help')}
      onShowInfo={setDialog}
      onShowSettings={() => setDialog('settings')}
      onGuess={guess}
      onShowStats={() => setDialog('stats')}
    />
  );

  return (
    <>
      <Layout
        content={
          isWide ? (
            <LayoutContent padding={0} isScrollable={false} role="main">
              <VStack className="ng-stage" height="100%" hAlign="start" vAlign="center">
                {dial}
              </VStack>
            </LayoutContent>
          ) : (
            <LayoutContent padding={0} role="main">
              {dial}
              <VStack className="ng-sheet">{panel}</VStack>
            </LayoutContent>
          )
        }
        end={
          isWide ? (
            <LayoutPanel width={PANEL_WIDTH} padding={0} label="Your game">
              {panel}
            </LayoutPanel>
          ) : undefined
        }
      />

      {/* Only read the saved games when the dialog is opened. */}
      {dialog === 'stats' && (
        <StatsDialog
          isOpen
          onOpenChange={() => setDialog(null)}
          stats={computeStats({...load(browserStore()).games, [number]: game}, number)}
          today={game}
        />
      )}
      <HowToPlay isOpen={dialog === 'help'} onOpenChange={() => setDialog(null)} />
      <InfoDialog page={dialog === 'about' || dialog === 'privacy' || dialog === 'terms' ? dialog : null} onOpenChange={() => setDialog(null)} />
      <SettingsDialog isOpen={dialog === 'settings'} onOpenChange={() => setDialog(null)} settings={settings} onChange={setSettings} />
    </>
  );
}
