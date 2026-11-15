// The title screen: the game's name in letters as wide as the window, over
// the city with almost all of its lights still off.

import type {CSSProperties, ReactNode} from 'react';
import {Button} from '@astryxdesign/core/Button';
import {Heading} from '@astryxdesign/core/Heading';
import {HStack} from '@astryxdesign/core/HStack';
import {Text} from '@astryxdesign/core/Text';
import {VStack} from '@astryxdesign/core/VStack';
import {displayUnits} from '../lib/fit';

type TitleProps = {
  /** The city picture, the toolbar and the small print are built by App and placed here. */
  dial: ReactNode;
  toolbar: ReactNode;
  credits: ReactNode;
  /** The text of the main button, for example "Play today's cities". */
  playLabel: string;
  onStart: () => void;
  onShowHelp: () => void;
};

export function Title({dial, toolbar, credits, playLabel, onStart, onShowHelp}: TitleProps) {
  return (
    <VStack className="ng-title" minHeight="100%">
      <HStack className="ng-top" hAlign="end">
        {toolbar}
      </HStack>
      <VStack className="ng-stage" hAlign="center" vAlign="center">
        {dial}
      </VStack>
      <VStack className="ng-title-body" gap={6}>
        {/* --units tells the stylesheet how wide the word is, measured in letter sizes. */}
        <VStack className="ng-giant" style={{'--units': displayUnits('Nightglow')} as CSSProperties}>
          <Heading level={1} className="ng-giant-text">
            Nightglow
          </Heading>
        </VStack>
        <HStack className="ng-title-row" gap={6} hAlign="between" vAlign="end" wrap="wrap">
          <Text type="large" className="ng-title-line">
            Name the city from its street lights. You get six guesses, and every wrong one turns the lights up.
          </Text>
          <HStack gap={2} wrap="wrap">
            <Button label={playLabel} variant="primary" size="lg" onClick={onStart} />
            <Button label="How to play" variant="ghost" size="lg" onClick={onShowHelp} />
          </HStack>
        </HStack>
        {credits}
      </VStack>
    </VStack>
  );
}
