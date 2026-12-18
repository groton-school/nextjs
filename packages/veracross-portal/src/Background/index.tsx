import { URLString } from '@battis/descriptive-types';

import './styles.css';

export type Props = { background?: URLString | URL };

export function Background({
  background = 'https://picsum.photos/1200/800'
}: Props) {
  return (
    <div
      className="portal-background"
      style={{ backgroundImage: `url('${background}')` }}
    />
  );
}
