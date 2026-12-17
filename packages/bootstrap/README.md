# @groton/nextjs-bootstrap

Component-based integration with Bootstrap in Next.js

[![npm version](https://badge.fury.io/js/@groton%2Fnextjs-bootstrap.svg)](https://npmjs.com/package/@groton/nextjs-bootstrap)
[![Module type: ESM](https://img.shields.io/badge/module%20type-esm-brightgreen)](https://nodejs.org/api/esm.html)

## Install

```sh
npm i @groton/nextjs-bootstrap react-bootstrap
```

## Use

### `app/layout.tsx`

```tsx
import { Bootstrap } from '@groton/nextjs-bootstrap';
import { Container } from 'react-bootstrap';

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en">
      <body>
        <Container>{children}</Container>
        <Bootstrap />
      </body>
    </html>
  );
}
```
