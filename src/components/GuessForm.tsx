// Where the player names a city. Enter (or the Guess button) guesses the city
// whose full name is typed, or else the suggestion at the top of the list.
// The arrow keys move through the list, and Enter then guesses the one chosen.
// A guess is always a city from the list, so text that matches no city is
// refused with a message.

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

  // Guess the city whose full name is in the box, or else the top suggestion.
  const guessTyped = () => {
    if (!query.trim()) return;
    const city = exactCity(query, cities) ?? searchCities(query, open)[0];
    if (!city) setProblem(`No city in the list matches "${query.trim()}".`);
    else if (guessedIds.includes(city.id)) setProblem('You already guessed that city.');
    else onGuess(city.id);
  };

  // Until the player moves through the list with the arrow keys, Enter is
  // handled here, before the list sees it: a fully typed name wins over the
  // top suggestion ("York" must not become "New York"). After an arrow key,
  // the list handles Enter itself and guesses the highlighted city.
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
          placeholder="Type a city"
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
