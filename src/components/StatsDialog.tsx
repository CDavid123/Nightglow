// The player's record in a dialog: four figures, then how many guesses each
// win took. Today's row is marked in words.

import {Dialog, DialogHeader} from '@astryxdesign/core/Dialog';
import {Heading} from '@astryxdesign/core/Heading';
import {Layout, LayoutContent} from '@astryxdesign/core/Layout';
import {MetadataList, MetadataListItem} from '@astryxdesign/core/MetadataList';
import {ProgressBar} from '@astryxdesign/core/ProgressBar';
import {Text} from '@astryxdesign/core/Text';
import {VStack} from '@astryxdesign/core/VStack';
import type {Game} from '../lib/game';
import type {Stats} from '../lib/stats';

type StatsDialogProps = {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  stats: Stats;
  /** Today's game, so its row can be marked. */
  today: Game;
};

const nights = (count: number) => `${count} ${count === 1 ? 'night' : 'nights'}`;

export function StatsDialog({isOpen, onOpenChange, stats, today}: StatsDialogProps) {
  // One row per number of guesses, then a last row for games that were lost.
  const rows = [
    ...stats.distribution.map((count, index) => ({
      label: `${index + 1}`,
      count,
      isToday: today.status === 'won' && today.guesses.length === index + 1,
    })),
    {label: 'Missed', count: stats.lost, isToday: today.status === 'lost'},
  ];
  const longest = Math.max(1, ...rows.map(row => row.count));

  return (
    <Dialog isOpen={isOpen} onOpenChange={onOpenChange}>
      <Layout
        header={<DialogHeader title="Stats" onOpenChange={onOpenChange} />}
        content={
          <LayoutContent>
            {stats.played === 0 ? (
              <Text as="p" color="secondary">
                No finished games yet. Your record starts with today's city.
              </Text>
            ) : (
              <VStack gap={5}>
                <MetadataList>
                  <MetadataListItem label="Played">{stats.played}</MetadataListItem>
                  <MetadataListItem label="Solved">
                    {stats.won} of {stats.played}
                  </MetadataListItem>
                  <MetadataListItem label="Current streak">{nights(stats.streak)}</MetadataListItem>
                  <MetadataListItem label="Best streak">{nights(stats.bestStreak)}</MetadataListItem>
                </MetadataList>
                <VStack gap={2}>
                  <Heading level={3}>Guesses needed</Heading>
                  {rows.map(row => (
                    <ProgressBar
                      key={row.label}
                      label={row.isToday ? `${row.label}, today` : row.label}
                      value={row.count}
                      max={longest}
                      hasValueLabel
                      formatValueLabel={value => String(value)}
                    />
                  ))}
                </VStack>
              </VStack>
            )}
          </LayoutContent>
        }
      />
    </Dialog>
  );
}
