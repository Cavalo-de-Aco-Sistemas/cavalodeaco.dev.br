import { RouteObject } from 'react-router-dom';
import { SiteLayout } from './components/SiteLayout/SiteLayout';
import { HomePage } from './pages/Home.page';
import { NotFoundPage } from './pages/NotFound.page';
import { PrivacyPage } from './pages/Privacy.page';
import { PATHS } from './site';

export const routes: RouteObject[] = [
  {
    element: <SiteLayout />,
    children: [
      { path: PATHS.home, element: <HomePage /> },
      { path: PATHS.privacy, element: <PrivacyPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
];
