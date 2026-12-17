import { PropsWithChildren } from 'react';

import './styles.css';

export function Page({ children }: PropsWithChildren) {
  return <div className="portal-page">{children}</div>;
}
