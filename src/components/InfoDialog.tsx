// The about, privacy and terms texts. One dialog shows whichever was asked
// for. The data credits required by OpenStreetMap, NASA and GeoNames live in
// the About text (see docs/02-data-pipeline.md).

import type {ReactNode} from 'react';
import {Dialog, DialogHeader} from '@astryxdesign/core/Dialog';
import {Heading} from '@astryxdesign/core/Heading';
import {Layout, LayoutContent} from '@astryxdesign/core/Layout';
import {Link} from '@astryxdesign/core/Link';
import {Text} from '@astryxdesign/core/Text';
import {VStack} from '@astryxdesign/core/VStack';

export type InfoPage = 'about' | 'privacy' | 'terms';

type InfoDialogProps = {
  /** The text to show, or null when the dialog is closed. */
  page: InfoPage | null;
  onOpenChange: (isOpen: boolean) => void;
};

function Section({title, children}: {title: string; children: ReactNode}) {
  return (
    <VStack gap={2}>
      <Heading level={3}>{title}</Heading>
      {children}
    </VStack>
  );
}

function P({children}: {children: ReactNode}) {
  return (
    <Text as="p" color="secondary">
      {children}
    </Text>
  );
}

function External({href, children}: {href: string; children: ReactNode}) {
  return (
    <Link href={href} isExternalLink type="inherit">
      {children}
    </Link>
  );
}

const PAGES: Record<InfoPage, {title: string; body: ReactNode}> = {
  about: {
    title: 'About Nightglow',
    body: (
      <>
        <Section title="The game">
          <P>
            Nightglow shows one city a day as its street lights at night. Name the city in six guesses. Every wrong guess turns the
            lights up and tells you how far away the answer is, and in which direction.
          </P>
          <P>
            The game depends on looking at a picture. Each stage has a short text description, but it cannot be played without
            seeing the image.
          </P>
        </Section>
        <Section title="The picture is drawn">
          <P>
            The picture is not a photograph. Street lamps are placed along the roads in OpenStreetMap, and each lamp is shaded
            with NASA's measurements of how bright that place is at night. Real cities do not look exactly like this from above.
          </P>
        </Section>
        <Section title="Credits">
          <P>
            Roads and map labels: map data ©{' '}
            <External href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</External>, under the Open
            Database License.
          </P>
          <P>
            Night brightness: <External href="https://blackmarble.gsfc.nasa.gov/">NASA Black Marble</External>, through NASA
            GIBS. Nightglow is not endorsed by NASA.
          </P>
          <P>
            City names and positions: <External href="https://www.geonames.org/">GeoNames</External>, under CC BY 4.0.
          </P>
        </Section>
      </>
    ),
  },
  privacy: {
    title: 'Privacy',
    body: (
      <>
        <Section title="What Nightglow keeps">
          <P>
            Your guesses, statistics and settings are saved in this browser only. They are never sent anywhere. Clearing the
            site's data in your browser removes them.
          </P>
        </Section>
        <Section title="What Nightglow does not do">
          <P>There are no accounts, no cookies, no adverts and no visitor tracking.</P>
        </Section>
        <Section title="Other services">
          <P>
            The game loads nothing from other companies: the pictures, the city list and the typeface all come from this
            site. The site is hosted by Vercel, whose servers see your IP address when they deliver the pages. Vercel's{' '}
            <External href="https://vercel.com/legal/privacy-policy">privacy policy</External> says how it handles that.
          </P>
        </Section>
        <Section title="Contact">
          <P>
            Questions about your data or the game: <Link href="mailto:david.cuzmin@gmail.com" type="inherit">david.cuzmin@gmail.com</Link>
          </P>
        </Section>
      </>
    ),
  },
  terms: {
    title: 'Terms',
    body: (
      <>
        <Section title="Using the game">
          <P>Nightglow is free to play. It is provided as it is, with no warranty that it is always available or free of mistakes.</P>
          <P>Please do not copy the puzzles in bulk or load the site with automated requests.</P>
        </Section>
        <Section title="Content">
          <P>
            The pictures are made from OpenStreetMap, NASA and GeoNames data, which stay under their own licences. The About
            text lists them.
          </P>
        </Section>
      </>
    ),
  },
};

export function InfoDialog({page, onOpenChange}: InfoDialogProps) {
  // Keep the dialog mounted while closed, like the other dialogs; it needs some text even then.
  const {title, body} = PAGES[page ?? 'about'];
  return (
    <Dialog isOpen={page !== null} onOpenChange={onOpenChange} width={560}>
      <Layout
        padding={6}
        header={<DialogHeader title={title} onOpenChange={onOpenChange} />}
        content={
          <LayoutContent>
            <VStack gap={5}>{body}</VStack>
          </LayoutContent>
        }
      />
    </Dialog>
  );
}
