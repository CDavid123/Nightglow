// After the game: the two controls for the picture. A switch between the
// lights and the labelled map, and a slider that turns the lights down and up.

import {HStack} from '@astryxdesign/core/HStack';
import {SegmentedControl, SegmentedControlItem} from '@astryxdesign/core/SegmentedControl';
import {Slider} from '@astryxdesign/core/Slider';
import {StackItem} from '@astryxdesign/core/Stack';

export type ImageView = 'lights' | 'map';

type PictureControlsProps = {
  /** 0 to 100: how far the lights are turned up. */
  brightness: number;
  onBrightness: (brightness: number) => void;
  view: ImageView;
  onView: (view: ImageView) => void;
  /** False when the puzzle has no labelled map: the switch is left out. */
  hasMap: boolean;
};

export function PictureControls({brightness, onBrightness, view, onView, hasMap}: PictureControlsProps) {
  return (
    <HStack className="ng-picture-controls" gap={4} vAlign="center">
      {hasMap && (
        <SegmentedControl label="What the image shows" value={view} onChange={value => onView(value === 'map' ? 'map' : 'lights')}>
          <SegmentedControlItem value="lights" label="Lights" />
          <SegmentedControlItem value="map" label="Map" />
        </SegmentedControl>
      )}
      <StackItem size="fill">
        <Slider
          label="Brightness"
          isLabelHidden
          value={brightness}
          onChange={(value: number | [number, number]) => onBrightness(typeof value === 'number' ? value : value[0])}
          valueDisplay="none"
          isDisabled={view === 'map'}
          disabledMessage="Switch back to the lights to change the brightness"
        />
      </StackItem>
    </HStack>
  );
}
