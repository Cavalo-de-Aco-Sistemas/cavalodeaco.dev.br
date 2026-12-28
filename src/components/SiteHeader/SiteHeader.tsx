import { Link } from 'react-router-dom';
import { Container } from '@mantine/core';
import { COMPANY, PATHS } from '../../site';
import { ThemeMenu } from '../ThemeMenu/ThemeMenu';
import classes from './SiteHeader.module.css';

const LINKS = [
  { label: 'Portfólio', to: PATHS.portfolio },
  { label: 'Suporte', to: PATHS.support },
  { label: 'Privacidade', to: PATHS.privacy },
];

export function SiteHeader() {
  return (
    <header>
      <Container size="lg" className={classes.bar}>
        <Link to={PATHS.home} className={classes.brand}>
          {COMPANY.name}
        </Link>
        <nav aria-label="Principal" className={classes.nav}>
          {LINKS.map(({ label, to }) => (
            <Link key={to} to={to} className={classes.link}>
              {label}
            </Link>
          ))}
        </nav>
        <ThemeMenu />
      </Container>
    </header>
  );
}
