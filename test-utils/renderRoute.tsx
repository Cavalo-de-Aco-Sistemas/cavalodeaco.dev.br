import { createMemoryRouter, RouterProvider } from 'react-router-dom';
import { routes } from '../src/routes';
import { render } from './render';

/** Renders the whole site at the given address. */
export function renderRoute(address: string) {
  return render(
    <RouterProvider router={createMemoryRouter(routes, { initialEntries: [address] })} />
  );
}
