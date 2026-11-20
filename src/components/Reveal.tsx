// The end of the game: the city's name in giant letters, with its country
// above. On wide windows it lies over the foot of the lit city, across the
// whole window; on narrow ones it follows the picture.

import type {CSSProperties, ReactNode} from 'react';
import {Heading} from '@astryxdesign/core/Heading';
import {Text} from '@astryxdesign/core/Text';
import {VStack} from '@astryxdesign/core/VStack';
import {displayUnits} from '../lib/fit';
import type {City} from '../lib/cities';

type RevealProps = {
  answer: City;
  /** True while the labelled map is shown: the name steps aside so the map can be read. */
  isHidden: boolean;
  /** The small print, placed under the name on wide windows. */
  children?: ReactNode;
};

export function Reveal({answer, isHidden, children}: RevealProps) {
  return (
    <VStack className={isHidden ? 'ng-reveal ng-reveal-hidden' : 'ng-reveal'} gap={5} role="region" aria-label="Answer">
      <VStack className="ng-reveal-name" gap={2}>
        <Text type="large" color="secondary">
          {answer.country}
        </Text>
        {/* --units tells the stylesheet how wide the word is, measured in letter sizes. */}
        <VStack className="ng-giant" style={{'--units': displayUnits(answer.name)} as CSSProperties}>
          <Heading level={2} className="ng-giant-text ng-city">
            {answer.name}
          </Heading>
        </VStack>
      </VStack>
      {children}
    </VStack>
  );
}
