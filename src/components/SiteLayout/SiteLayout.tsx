import { Location, Outlet, ScrollRestoration } from 'react-router-dom';
import { SiteFooter } from '../SiteFooter/SiteFooter';
import { SiteHeader } from '../SiteHeader/SiteHeader';
import classes from './SiteLayout.module.css';

/**
 * The first page of every visit has the key "default". Without the address in it, opening
 * /#suporte would restore the position left by another page visited in the same tab.
 */
function getScrollKey({ key, pathname, hash }: Location) {
  return key === 'default' ? pathname + hash : key;
}

export function SiteLayout() {
  return (
    <div className={classes.root}>
      <SiteHeader />
      <main className={classes.main}>
        <Outlet />
      </main>
      <SiteFooter />
      {/* Also scrolls to the section named in the address (e.g. /#suporte). */}
      <ScrollRestoration getKey={getScrollKey} />
    </div>
  );
}
