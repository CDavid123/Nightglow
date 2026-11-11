// Where the player picks a city and submits it. A guess can only be a city
// from the list, so this is a searchable picker and not a free text box.

import {useMemo, useState} from 'react';
import {Button} from '@astryxdesign/core/Button';
import {HStack} from '@astryxdesign/core/HStack';
import {StackItem} from '@astryxdesign/core/Stack';
import {Typeahead} from '@astryxdesign/core/Typeahead';
import type {SearchableItem, SearchSource} from '@astryxdesign/core/Typeahead';
import {searchCities, type City} from '../lib/cities';

type GuessFormProps = {
  cities: City[];
  /** Ids already guessed; they are left out of the suggestions. */
  guessedIds: string[];
  onGuess: (cityId: string) => void;
};

export function GuessForm({cities, guessedIds, onGuess}: GuessFormProps) {
  const [picked, setPicked] = useState<SearchableItem | null>(null);

  const searchSource = useMemo<SearchSource>(() => {
    const open = cities.filter(city => !guessedIds.includes(city.id));
    return {
      search: (query: string) =>
        searchCities(query, open).map(city => ({id: city.id, label: `${city.name}, ${city.country}`})),
      bootstrap: () => [],
    };
  }, [cities, guessedIds]);

  const submit = () => {
    if (!picked) return;
    onGuess(String(picked.id));
    setPicked(null);
  };

  return (
    <HStack gap={2} vAlign="end">
      <StackItem size="fill">
        <Typeahead
          label="Your guess"
          isLabelHidden
          placeholder="Type a city"
          searchSource={searchSource}
          value={picked}
          onChange={setPicked}
          debounceMs={0}
          maxMenuItems={5}
          emptySearchText="No city in the list matches"
          size="lg"
          width="100%"
        />
      </StackItem>
      <Button label="Guess" variant="primary" size="lg" isDisabled={!picked} onClick={submit} />
    </HStack>
  );
}
