// The rules in three steps, and the plain statement that the picture is
// drawn and not a photograph.

import {Dialog, DialogHeader} from '@astryxdesign/core/Dialog';
import {Layout, LayoutContent} from '@astryxdesign/core/Layout';
import {List, ListItem} from '@astryxdesign/core/List';
import {Text} from '@astryxdesign/core/Text';
import {VStack} from '@astryxdesign/core/VStack';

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
  return (
    <Dialog isOpen={isOpen} onOpenChange={onOpenChange} width={480}>
      <Layout
        padding={6}
        header={<DialogHeader title="How to play" onOpenChange={onOpenChange} />}
        content={
          <LayoutContent>
            <VStack gap={4}>
              <List listStyle="decimal" density="spacious" edge="flush">
                {STEPS.map(([title, text]) => (
                  <ListItem key={title} label={<Text weight="semibold">{title}</Text>} description={<Text color="secondary">{text}</Text>} />
                ))}
              </List>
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
