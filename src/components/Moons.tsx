// Six moons, one per guess. Used guesses fill from the left, a little more
// each time, so the row waxes as the game goes on. Astryx has no equivalent,
// so this small piece is hand-written.

import {MAX_GUESSES} from '../lib/game';

type MoonsProps = {
  used: number;
  /** False once the game is over: no moon is marked as the current one. */
  isPlaying: boolean;
  /** True after a win: the winning guess shows as a full moon. */
  isWon: boolean;
};

export function Moons({used, isPlaying, isWon}: MoonsProps) {
  return (
    <span className="ng-moons" role="img" aria-label={`${used} of ${MAX_GUESSES} guesses used`}>
      {Array.from({length: MAX_GUESSES}, (_, index) => {
        const isUsed = index < used;
        const isCurrent = isPlaying && index === used;
        // How much of the moon stays hidden: the first guess shows a sliver.
        const isWinningGuess = isWon && index === used - 1;
        const hidden = isWinningGuess ? 0 : isUsed ? 100 - ((index + 1) / MAX_GUESSES) * 100 : 100;
        return (
          <span key={index} className={isCurrent ? 'ng-moon ng-moon-current' : 'ng-moon'} aria-hidden="true">
            <b style={{clipPath: `inset(0 ${hidden}% 0 0)`}} />
          </span>
        );
      })}
    </span>
  );
}
