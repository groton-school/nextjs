import { PropsWithChildren } from 'react';
import { Background, Props } from './Background';
import { Content } from './Content';
import { Navbar } from './Navbar';
import { Page } from './Page';

export function PortalPage({
  background,
  children
}: PropsWithChildren & Props) {
  return (
    <Page>
      <Navbar />
      <Background background={background} />
      <Content>{children}</Content>
    </Page>
  );
}
