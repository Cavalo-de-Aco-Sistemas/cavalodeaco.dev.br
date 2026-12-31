import { createMemoryRouter, RouterProvider } from 'react-router-dom';
import { routes } from '../src/routes';
import { render } from './render';

/** Renders the whole site at the given address. The router tells where it went afterwards. */
export function renderRoute(address: string) {
  const router = createMemoryRouter(routes, { initialEntries: [address] });
  return { ...render(<RouterProvider router={router} />), router };
}
