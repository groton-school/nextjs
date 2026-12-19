import { PortalPage, PortalPageProps } from '@groton/nextjs-veracross-portal';

export default function FacStaffPortal({ children }: LayoutProps<'/facstaff'>) {
  let props: PortalPageProps = {
    portal: {
      name: 'Example Portal',
      school: 'Example Academy',
      url: 'https://example.com'
    },
    background: 'https://picsum.photos/1200/800'
  };
  try {
    props = JSON.parse(process.env.example || 'ignore');
  } catch (_) {}
  return <PortalPage {...props}>{children}</PortalPage>;
}
