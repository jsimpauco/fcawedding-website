// SHARED BUTTONS

// Imports
import { Stack, Button } from '@mui/material';

// Exporting all page types
export type PageKey = 'home' | 'ceremony' | 'reception' | 'rsvp' | 'registry' | 'faq';

// Creating interface for nav item
interface NavItem {
  key: PageKey;
  label: string;
  href: string;
  external?: boolean;
}

// Mapping nav items
const NAV_ITEMS: NavItem[] = [
  { key: 'home', label: 'Home', href: '/' },
  { key: 'ceremony', label: 'Ceremony', href: '/ceremony' },
  { key: 'reception', label: 'Reception', href: '/reception' },
  { key: 'rsvp', label: 'RSVP', href: 'https://google.com', external: true },
  { key: 'registry', label: 'Registry', href: '/registry' },
  { key: 'faq', label: 'FAQ', href: '/faq' },
]

// Inputs for buttons
interface ButtonProps {
  currentPage: PageKey;
}

// Creating buttons
export function Buttons({ currentPage }: ButtonProps) {
  return (
    <Stack className='buttons' direction='row'>
      {NAV_ITEMS.map((item) => {
        const isCurrentPage = !item.external && currentPage === item.key;

        return (
          <Button
            key={item.key}
            variant={isCurrentPage ? undefined : 'text'}
            disabled={isCurrentPage}
            href={item.href}
            target={!isCurrentPage && item.external ? '_blank' : undefined}
            rel={!isCurrentPage && item.external ? 'noopener noreferrer' : undefined}
          >
            {item.label}
          </Button>
        );
      })}
    </Stack>
  );
}