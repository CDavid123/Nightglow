// The three settings. Each change is applied and saved at once; there is no
// Save button.

import {Dialog, DialogHeader} from '@astryxdesign/core/Dialog';
import {Layout, LayoutContent} from '@astryxdesign/core/Layout';
import {SegmentedControl, SegmentedControlItem} from '@astryxdesign/core/SegmentedControl';
import {Switch} from '@astryxdesign/core/Switch';
import {Text} from '@astryxdesign/core/Text';
import {VStack} from '@astryxdesign/core/VStack';
import type {Settings} from '../lib/storage';

type SettingsDialogProps = {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  settings: Settings;
  onChange: (settings: Settings) => void;
};

export function SettingsDialog({isOpen, onOpenChange, settings, onChange}: SettingsDialogProps) {
  return (
    <Dialog isOpen={isOpen} onOpenChange={onOpenChange}>
      <Layout
        padding={6}
        header={<DialogHeader title="Settings" onOpenChange={onOpenChange} />}
        content={
          <LayoutContent>
            <VStack gap={5}>
              <VStack gap={2}>
                <Text weight="medium">Distances</Text>
                <SegmentedControl
                  label="Distance units"
                  layout="fill"
                  value={settings.units}
                  onChange={units => onChange({...settings, units: units === 'mi' ? 'mi' : 'km'})}>
                  <SegmentedControlItem value="km" label="Kilometres" />
                  <SegmentedControlItem value="mi" label="Miles" />
                </SegmentedControl>
              </VStack>
              <Switch
                label="Reduce motion"
                description="The lights change at once, with no shimmer and no drifting."
                value={settings.reducedMotion}
                onChange={reducedMotion => onChange({...settings, reducedMotion})}
              />
              <Switch
                label="Stronger contrast"
                description="White lights only, with clearer steps between bright and dim."
                value={settings.strongContrast}
                onChange={strongContrast => onChange({...settings, strongContrast})}
              />
            </VStack>
          </LayoutContent>
        }
      />
    </Dialog>
  );
}
