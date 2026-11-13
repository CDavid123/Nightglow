// Where the player names a city. Typing the full name and pressing Enter (or
// the Guess button) is a guess. The list under the box only suggests: picking
// from it is a guess too, but nobody has to. A guess is always a city from
// the list, so a name the list does not know is refused with a message.

import {useMemo, useState, type FormEvent, type KeyboardEvent} from 'react';
import {Button} from '@astryxdesign/core/Button';
import {HStack} from '@astryxdesign/core/HStack';
import {VStack} from '@astryxdesign/core/VStack';
import {StackItem} from '@astryxdesign/core/Stack';
import {Typeahead} from '@astryxdesign/core/Typeahead';
import type {SearchSource} from '@astryxdesign/core/Typeahead';
import {exactCity, searchCities, type City} from '../lib/cities';

type GuessFormProps = {
  cities: City[];
  /** Ids already guessed; they are left out of the suggestions. */
  guessedIds: string[];
  onGuess: (cityId: string) => void;
  /** True in the narrow side column: the button goes under the box instead of beside it. */
  isStacked?: boolean;
};

export function GuessForm({cities, guessedIds, onGuess, isStacked}: GuessFormProps) {
  const Stack = isStacked ? VStack : HStack;
  const [query, setQuery] = useState('');
  const [problem, setProblem] = useState<string>();

  const open = useMemo(() => cities.filter(city => !guessedIds.includes(city.id)), [cities, guessedIds]);
  const searchSource = useMemo<SearchSource>(
    () => ({
      search: (text: string) => searchCities(text, open).map(city => ({id: city.id, label: `${city.name}, ${city.country}`})),
      bootstrap: () => [],
    }),
    [open],
  );

  // Guess the city whose full name is in the box.
  const guessTyped = () => {
    if (!query.trim()) return;
    const city = exactCity(query, cities);
    if (!city) setProblem(`No city called "${query.trim()}". Type the full name or pick a suggestion.`);
    else if (guessedIds.includes(city.id)) setProblem('You already guessed that city.');
    else onGuess(city.id);
  };

  // The list highlights its first suggestion by itself, and Enter would pick
  // it: "par" and Enter would guess Paris. So Enter picks from the list only
  // after the player has moved through it with the arrow keys. Otherwise it
  // is handled here, before the list sees it, and guesses the typed name.
  const [hasMovedInList, setHasMovedInList] = useState(false);
  const onKeyDownCapture = (event: KeyboardEvent) => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') setHasMovedInList(true);
    if (event.key === 'Enter' && !hasMovedInList) {
      event.preventDefault();
      event.stopPropagation();
      guessTyped();
    }
  };

  return (
    <Stack
      as="form"
      gap={2}
      onKeyDownCapture={onKeyDownCapture}
      onSubmit={(event: FormEvent) => {
        event.preventDefault();
        guessTyped();
      }}>
      <StackItem size="fill">
        <Typeahead
          label="Your guess"
          isLabelHidden
          placeholder="Type a city and press Enter"
          searchSource={searchSource}
          value={null}
          onChange={item => item && onGuess(String(item.id))}
          onChangeQuery={text => {
            setQuery(text);
            setProblem(undefined);
            setHasMovedInList(false);
          }}
          status={problem ? {type: 'error', message: problem} : undefined}
          statusVariant="detached"
          debounceMs={0}
          maxMenuItems={5}
          emptySearchText="No city in the list matches"
          hasAutoFocus
          size="lg"
          width="100%"
        />
      </StackItem>
      <StackItem>
        <Button label="Guess" type="submit" variant="primary" size="lg" width={isStacked ? '100%' : undefined} />
      </StackItem>
    </Stack>
  );
}
