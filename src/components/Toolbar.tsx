// The puzzle number and the three small buttons: how to play, stats, settings.

import {HStack} from '@astryxdesign/core/HStack';
import {Icon} from '@astryxdesign/core/Icon';
import {IconButton} from '@astryxdesign/core/IconButton';
import {Text} from '@astryxdesign/core/Text';
import {StatsIcon} from './icons';

type ToolbarProps = {
  number: number;
  onShowHelp: () => void;
  onShowStats: () => void;
  onShowSettings: () => void;
};

export function Toolbar({number, onShowHelp, onShowStats, onShowSettings}: ToolbarProps) {
  return (
    <HStack gap={1} vAlign="center">
      <Text color="secondary" hasTabularNumbers>
        No. {number}
      </Text>
      <IconButton label="How to play" tooltip="How to play" variant="ghost" icon={<Icon icon="info" />} onClick={onShowHelp} />
      <IconButton label="Stats" tooltip="Stats" variant="ghost" icon={<Icon icon={StatsIcon} />} onClick={onShowStats} />
      <IconButton label="Settings" tooltip="Settings" variant="ghost" icon={<Icon icon="wrench" />} onClick={onShowSettings} />
    </HStack>
  );
}
