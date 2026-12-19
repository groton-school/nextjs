import { URLString } from '@battis/descriptive-types';

export type Props = { background?: URLString | URL };

export function Background({ background }: Props) {
  return (
    <div
      className="portal-background"
      style={{ backgroundImage: `url('${background}')` }}
    />
  );
}
