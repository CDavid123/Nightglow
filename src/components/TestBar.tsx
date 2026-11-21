// TEMPORARY TEST MODE. Delete this file and the lines marked "TEMPORARY TEST MODE"
// in App.tsx when testing is over. Shown only under `npm run dev` with ?n= in the address.
// A small bar to move between cities without finishing a game. Test games are not saved.

import {Button} from '@astryxdesign/core/Button';
import {HStack} from '@astryxdesign/core/HStack';
import {Text} from '@astryxdesign/core/Text';

type TestBarProps = {
  number: number;
  total: number;
  onSolve: () => void;
};

const go = (number: number) => window.location.assign(`?n=${number}`);

export function TestBar({number, total, onSolve}: TestBarProps) {
  return (
    <HStack gap={1} role="region" aria-label="Testing controls" style={{position: 'fixed', bottom: '6rem', right: 'var(--spacing-2)', zIndex: 1000, alignItems: 'center'}}>
      <Button size="sm" label="Prev" onClick={() => go(number > 1 ? number - 1 : total)} />
      <Button size="sm" label="Next" onClick={() => go(number < total ? number + 1 : 1)} />
      <Button size="sm" label="Random" onClick={() => go(1 + Math.floor(Math.random() * total))} />
      <Button size="sm" label="Solve" onClick={onSolve} />
      <Text type="supporting">
        {number}/{total}
      </Text>
    </HStack>
  );
}
