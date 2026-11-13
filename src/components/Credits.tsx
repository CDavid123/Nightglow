// The small print: where the picture's data comes from (this must stay
// visible), and the links to the about, privacy and terms texts.

import {HStack} from '@astryxdesign/core/HStack';
import {Link} from '@astryxdesign/core/Link';
import {Text} from '@astryxdesign/core/Text';
import {VStack} from '@astryxdesign/core/VStack';
import type {InfoPage} from './InfoDialog';

type CreditsProps = {
  /** False when the browser refuses to save progress. */
  isSaved: boolean;
  onShowInfo: (page: InfoPage) => void;
};

export function Credits({isSaved, onShowInfo}: CreditsProps) {
  return (
    <VStack gap={1}>
      {!isSaved && <Text type="supporting">Your browser is not saving progress, so this game will be lost if you close the page.</Text>}
      <Text type="supporting">Drawn from map data © OpenStreetMap contributors, shaded with NASA night-light data. City names from GeoNames.</Text>
      <HStack gap={4}>
        {(['about', 'privacy', 'terms'] as const).map(page => (
          <Link key={page} type="supporting" color="secondary" hasUnderline onClick={() => onShowInfo(page)}>
            {page[0]!.toUpperCase() + page.slice(1)}
          </Link>
        ))}
      </HStack>
    </VStack>
  );
}
