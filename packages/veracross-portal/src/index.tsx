import { PropsWithChildren } from 'react';
import { Background, Props as BackgroundProps } from './Background';
import { Content } from './Content';
import { Nav, Props as NavProps } from './Nav';
import { Page } from './Page';

export type PortalPageProps = PropsWithChildren & NavProps & BackgroundProps;

export const FullScreenBackground = { className: 'full-screen-bg' };

export function PortalPage({ portal, background, children }: PortalPageProps) {
  return (
    <Page>
      <Nav portal={portal} />
      <Background background={background} />
      <Content>{children}</Content>
    </Page>
  );
}
