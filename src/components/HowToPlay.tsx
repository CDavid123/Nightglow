// The rules in three steps, and the plain statement that the picture is
// drawn and not a photograph.

import {Dialog, DialogHeader} from '@astryxdesign/core/Dialog';
import {Layout, LayoutContent} from '@astryxdesign/core/Layout';
import {List, ListItem} from '@astryxdesign/core/List';
import {Text} from '@astryxdesign/core/Text';
import {VStack} from '@astryxdesign/core/VStack';
import {dayNumber, puzzleNumbersForDay} from '../lib/daily';

type HowToPlayProps = {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
};

const STEPS = [
  ['Look at the lights', "The picture is one city's streets at night. At first only the brightest roads show."],
  ['Guess a city', "Type a city and press Enter to guess the top suggestion, or choose another with the arrow keys. A wrong guess tells you how far away the answer is, and in which direction."],
  ['Watch it brighten', 'Every wrong guess turns the lights up, so dimmer streets appear. You have six guesses.'],
] as const;

export function HowToPlay({isOpen, onOpenChange}: HowToPlayProps) {
  const perDay = puzzleNumbersForDay(dayNumber(new Date())).length;
  return (
    <Dialog isOpen={isOpen} onOpenChange={onOpenChange} width={480}>
      <Layout
        padding={6}
        header={<DialogHeader title="How to play" onOpenChange={onOpenChange} />}
        content={
          // Focusable so the keyboard can scroll it when the steps do not fit a phone screen.
          <LayoutContent label="How to play" tabIndex={0}>
            <VStack gap={4}>
              <List listStyle="decimal" density="spacious" edge="flush">
                {STEPS.map(([title, text]) => (
                  <ListItem key={title} label={<Text weight="semibold">{title}</Text>} description={<Text color="secondary">{text}</Text>} />
                ))}
              </List>
              <Text as="p" type="supporting">
                {perDay > 1
                  ? `You get ${perDay} cities a day, the same for everyone. New ones arrive at your local midnight.`
                  : 'You get one city a day, the same for everyone. A new one arrives at your local midnight.'}
              </Text>
              <Text as="p" type="supporting">
                The picture is drawn, not photographed. Street lamps are placed along OpenStreetMap roads and shaded with NASA
                night-light data, so bright districts stay bright and parks and water stay dark.
              </Text>
            </VStack>
          </LayoutContent>
        }
      />
    </Dialog>
  );
}
