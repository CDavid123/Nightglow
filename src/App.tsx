// The game screen. All rules live in src/lib; this file lays out the page and
// connects the rules to the screen and to saved progress.
//
// Layout contract:
//   wide windows (WIDE below): question and guess box | city picture | six guesses
//   anything narrower:         picture, question, guesses in one scrolling
//                              column, with the guess box fixed at the bottom
// Before Play is pressed, the title screen fills the window instead.

import {useEffect, useMemo, useState} from 'react';
import {flushSync} from 'react-dom';
import {Heading} from '@astryxdesign/core/Heading';
import {HStack} from '@astryxdesign/core/HStack';
import {useMediaQuery} from '@astryxdesign/core/hooks';
import {Layout, LayoutContent, LayoutFooter, LayoutPanel} from '@astryxdesign/core/Layout';
import {VStack} from '@astryxdesign/core/VStack';
import {Dial} from './components/Dial';
import {AskColumn} from './components/AskColumn';
import {Credits} from './components/Credits';
import {GuessForm} from './components/GuessForm';
import {GuessSlots} from './components/GuessSlots';
import {Reveal} from './components/Reveal';
import {Title} from './components/Title';
import {Toolbar} from './components/Toolbar';
import {TestBar} from './components/TestBar'; // TEMPORARY TEST MODE
import {HowToPlay} from './components/HowToPlay';
import {InfoDialog, type InfoPage} from './components/InfoDialog';
import {PictureControls, type ImageView} from './components/PictureControls';
import {Result} from './components/Result';
import {SettingsDialog} from './components/SettingsDialog';
import {StatsDialog} from './components/StatsDialog';
import {CITIES, cityById, loadWorldCities} from './data/cities';
import {announceGuess} from './lib/announce';
import {PUZZLES} from './data/puzzles';
import {dayNumber, dayOfPuzzle, puzzleNumbersForDay, scheduleIndex} from './lib/daily';
import {makeGuess, newGame, stageOf, type Game} from './lib/game';
import {dayShareText, siteUrl} from './lib/share';
import {computeStats} from './lib/stats';
import {browserStore, load, save, type Settings} from './lib/storage';

// The three-column layout needs a window clearly wider than it is tall.
// The same condition is written in src/styles/game.css; keep the two in step.
const WIDE = '(min-width: 1100px) and (min-aspect-ratio: 4/3)';
// Each side column: half of what the square picture leaves free, within limits.
const SIDE_WIDTH = 'clamp(300px, calc((100vw - 100dvh) / 2), 480px)';
// The brightness slider's range as black points: everything lit, and almost nothing.
const BRIGHTEST = 0.03;
const DIMMEST = 0.8;
// Testing only: `npm run dev` (or a local preview) with ?n=3 in the address plays
// puzzle 3. Ignored on the live site, so nobody can look at future cities.
const LOCAL = import.meta.env.DEV || ['localhost', '127.0.0.1'].includes(window.location.hostname);
const TEST_NUMBER = LOCAL ? Number(new URLSearchParams(window.location.search).get('n')) || undefined : undefined;

export function App() {
  // The day and its cities are fixed when the page opens. A game in progress at
  // midnight can be finished; the next visit loads the new day.
  const day = useMemo(() => dayNumber(new Date()), []);
  const numbers = useMemo(() => (TEST_NUMBER ? [TEST_NUMBER] : puzzleNumbersForDay(day)), [day]);
  // Open on the first city of the day that is not finished, or on the last one if all are.
  const [slot, setSlot] = useState(() => {
    if (TEST_NUMBER) return 0;
    const {games} = load(browserStore());
    const open = numbers.findIndex(number => (games[number]?.status ?? 'playing') === 'playing');
    return open === -1 ? numbers.length - 1 : open;
  });
  // After "Next city" the player is already playing, so the title screen is skipped.
  const [skipTitle, setSkipTitle] = useState(false);
  const goNext = () => {
    setSkipTitle(true);
    setSlot(slot + 1);
  };
  return (
    <Round
      key={numbers[slot]}
      number={numbers[slot]!}
      day={day}
      numbers={numbers}
      slot={slot}
      skipTitle={skipTitle}
      onNextCity={slot < numbers.length - 1 ? goNext : undefined}
    />
  );
}

type RoundProps = {
  number: number;
  day: number;
  /** The puzzle numbers of the day, and which of them this round is. */
  numbers: number[];
  slot: number;
  skipTitle: boolean;
  /** Go on to the day's next city; missing on the last one. */
  onNextCity?: () => void;
};

// One city: the picture, the guesses and the result.
function Round({number, day, numbers, slot, skipTitle, onNextCity}: RoundProps) {
  const puzzle = PUZZLES[scheduleIndex(number, PUZZLES.length)]!;
  const answer = cityById(puzzle.cityId);

  const [game, setGame] = useState<Game>(() => (TEST_NUMBER ? undefined : load(browserStore()).games[number]) ?? newGame()); // TEMPORARY TEST MODE: a test game always starts fresh
  const [isSaved, setIsSaved] = useState(true);
  const [settings, setSettings] = useState<Settings>(() => load(browserStore()).settings);
  const [dialog, setDialog] = useState<'help' | 'stats' | 'settings' | InfoPage | null>(null);
  // After the game the player can turn the lights down again and switch to the map.
  const [brightness, setBrightness] = useState(100);
  const [view, setView] = useState<ImageView>('lights');
  // What a screen reader is told after each guess. Empty until the first guess of this visit.
  const [announcement, setAnnouncement] = useState('');
  // The title screen shows until Play is pressed, unless a game is already under way.
  const [hasStarted, setHasStarted] = useState(() => Boolean(TEST_NUMBER) || skipTitle || game.guesses.length > 0 || game.status !== 'playing'); // TEMPORARY TEST MODE: skips the title
  // The answers are guessable at once; the world list joins them when it has
  // downloaded. If it fails, the game still works with the short list.
  const [cities, setCities] = useState(CITIES);
  useEffect(() => {
    loadWorldCities(`${import.meta.env.BASE_URL}cities.json`)
      .then(world => setCities([...CITIES, ...world]))
      .catch(() => undefined);
  }, []);
  const isWide = useMediaQuery(WIDE);

  // Save after every change, so a reload or a closed tab loses nothing.
  useEffect(() => {
    const store = browserStore();
    const saved = load(store);
    setIsSaved(save(store, {...saved, games: TEST_NUMBER ? saved.games : {...saved.games, [number]: game}, settings})); // TEMPORARY TEST MODE: test games are not saved
  }, [game, number, settings]);

  // The stylesheet reads this attribute to switch off its own transitions.
  useEffect(() => {
    document.documentElement.toggleAttribute('data-reduced-motion', settings.reducedMotion);
  }, [settings.reducedMotion]);

  const guess = (cityId: string) => {
    const outcome = makeGuess(game, cityId, answer.id);
    if (!outcome.ok) return;
    setGame(outcome.game);
    const city = cities.find(candidate => candidate.id === cityId);
    if (city) setAnnouncement(announceGuess(outcome.game, city, answer, settings.units));
    // On a phone the page may be scrolled down to the guesses; go back up so the lights are seen coming on.
    document.querySelector('[role="main"]')?.scrollTo({top: 0, behavior: settings.reducedMotion ? 'auto' : 'smooth'});
  };

  const isFinished = game.status !== 'playing';
  const dial = (
    <Dial
      src={`${import.meta.env.BASE_URL}${puzzle.image}`}
      stage={stageOf(game)}
      frameKm={puzzle.frameKm}
      isWaiting={!hasStarted}
      isStill={settings.reducedMotion}
      isStrongContrast={settings.strongContrast}
      blackPoint={isFinished && brightness < 100 ? BRIGHTEST + (DIMMEST - BRIGHTEST) * (1 - brightness / 100) : undefined}
      mapSrc={puzzle.map && `${import.meta.env.BASE_URL}${puzzle.map}`}
      isMapShown={isFinished && view === 'map'}
    />
  );
  const toolbar = <Toolbar label={numbers.length > 1 ? `Day ${day} · ${slot + 1}/${numbers.length}` : `No. ${number}`} onShowHelp={() => setDialog('help')} onShowStats={() => setDialog('stats')} onShowSettings={() => setDialog('settings')} />;
  const credits = <Credits isSaved={isSaved} onShowInfo={setDialog} />;
  const wordmark = (
    <Heading level={1} className="ng-wordmark">
      Nightglow
    </Heading>
  );
  // After the last city of a day with several, the share text covers the whole day.
  const dayText =
    isFinished && !TEST_NUMBER && numbers.length > 1 && !onNextCity
      ? dayShareText(
          day,
          numbers.map(n => (n === number ? game : load(browserStore()).games[n]) ?? newGame()),
          siteUrl(import.meta.env.BASE_URL, window.location.href),
        )
      : undefined;
  // Under the question: the guess box while playing, the result afterwards.
  const answerArea = (isStacked: boolean) =>
    isFinished ? (
      <Result
        number={number}
        day={day}
        game={game}
        puzzle={puzzle}
        onNextCity={TEST_NUMBER ? () => window.location.assign(`?n=${scheduleIndex(number, PUZZLES.length) + 2}`) : onNextCity}
        nextLabel={!TEST_NUMBER && onNextCity ? `Next city (${slot + 2} of ${numbers.length})` : undefined}
        dayText={dayText}
      />
    ) : (
      <GuessForm key={game.guesses.length} cities={cities} guessedIds={game.guesses} onGuess={guess} isStacked={isStacked} />
    );
  // After the game: the lights and map switch and the brightness slider.
  const pictureControls = isFinished && <PictureControls brightness={brightness} onBrightness={setBrightness} view={view} onView={setView} hasMap={Boolean(puzzle.map)} />;
  const slots = <GuessSlots guesses={game.guesses.map(id => cities.find(city => city.id === id))} answer={answer} units={settings.units} hasEmptySlots={!isFinished} />;

  const playLabel =
    slot > 0 ? `Continue: city ${slot + 1} of ${numbers.length}` : numbers.length > 1 ? "Play today's cities" : "Play today's city";

  // Pressing Play: the giant name shrinks into the corner while the game
  // appears. The browser animates between the two screens by itself; where it
  // cannot, or when motion is off, the game simply appears.
  const start = () => {
    const show = () => setHasStarted(true);
    if (settings.reducedMotion || !('startViewTransition' in document)) show();
    else document.startViewTransition(() => flushSync(show));
  };

  // After the game the side columns leave room at their foot for the giant city name.
  const sideClass = isFinished ? 'ng-side ng-side-finished' : 'ng-side';

  let page;
  if (!hasStarted) {
    page = (
      <Layout
        content={
          <LayoutContent padding={0} isScrollable={!isWide} role="main">
            <Title dial={dial} toolbar={toolbar} credits={credits} playLabel={playLabel} onStart={start} onShowHelp={() => setDialog('help')} />
          </LayoutContent>
        }
      />
    );
  } else if (isWide) {
    page = (
      <Layout
        start={
          <LayoutPanel width={SIDE_WIDTH} padding={0} label="Your guess" role="region">
            <VStack className={sideClass} minHeight="100%" gap={6}>
              {wordmark}
              <VStack className="ng-middle">
                <AskColumn game={game} announcement={announcement}>{answerArea(true)}</AskColumn>
              </VStack>
              {!isFinished && credits}
            </VStack>
          </LayoutPanel>
        }
        content={
          <LayoutContent padding={0} isScrollable={false} role="main">
            <VStack className="ng-stage" height="100%" hAlign="center" vAlign="center">
              {dial}
              {pictureControls}
            </VStack>
          </LayoutContent>
        }
        end={
          <LayoutPanel width={SIDE_WIDTH} padding={0} label="Your guesses" role="region">
            <VStack className={sideClass} minHeight="100%" gap={6}>
              <HStack hAlign="end">{toolbar}</HStack>
              <VStack className="ng-middle">{slots}</VStack>
            </VStack>
          </LayoutPanel>
        }
      />
    );
  } else {
    page = (
      <Layout
        content={
          <LayoutContent padding={0} role="main">
            <VStack className="ng-picture">
              <HStack className="ng-top" hAlign="between" vAlign="center">
                {wordmark}
                {toolbar}
              </HStack>
              {dial}
            </VStack>
            {isFinished && <Reveal answer={answer} isHidden={false} />}
            <VStack className="ng-below" gap={8}>
              {pictureControls}
              <AskColumn game={game} announcement={announcement}>{isFinished && answerArea(false)}</AskColumn>
              {slots}
              {credits}
            </VStack>
          </LayoutContent>
        }
        // While playing, the guess box stays at the bottom of the screen, in reach of a thumb.
        footer={!isFinished && <LayoutFooter label="Your guess" role="region">{answerArea(false)}</LayoutFooter>}
      />
    );
  }

  return (
    <>
      {page}
      {/* TEMPORARY TEST MODE */}
      {TEST_NUMBER && <TestBar number={scheduleIndex(number, PUZZLES.length) + 1} total={PUZZLES.length} onSolve={() => guess(answer.id)} />}
      {hasStarted && isWide && isFinished && (
        <Reveal answer={answer} isHidden={view === 'map'}>
          {credits}
        </Reveal>
      )}

      {/* Only read the saved games when the dialog is opened. */}
      {dialog === 'stats' && (
        <StatsDialog
          isOpen
          onOpenChange={() => setDialog(null)}
          stats={computeStats({...load(browserStore()).games, [number]: game}, TEST_NUMBER ? dayOfPuzzle(number) : day)}
          today={game}
        />
      )}
      <HowToPlay isOpen={dialog === 'help'} onOpenChange={() => setDialog(null)} />
      <InfoDialog page={dialog === 'about' || dialog === 'privacy' || dialog === 'terms' ? dialog : null} onOpenChange={() => setDialog(null)} />
      <SettingsDialog isOpen={dialog === 'settings'} onOpenChange={() => setDialog(null)} settings={settings} onChange={setSettings} />
    </>
  );
}
