import { Outlet, ScrollRestoration } from 'react-router-dom';
import { SiteFooter } from '../SiteFooter/SiteFooter';
import { SiteHeader } from '../SiteHeader/SiteHeader';
import classes from './SiteLayout.module.css';

export function SiteLayout() {
  return (
    <div className={classes.root}>
      <SiteHeader />
      <main className={classes.main}>
        <Outlet />
      </main>
      <SiteFooter />
      {/* Also scrolls to the section named in the address (e.g. /#suporte). */}
      <ScrollRestoration />
    </div>
  );
}
