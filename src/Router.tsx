import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { Anchor, Text } from '@mantine/core';
import { HomePage } from './pages/Home.page';

const router = createBrowserRouter([
  {
    path: '/',
    element: <HomePage />,
  },
]);

export function Router() {
  return (
    <>
      <RouterProvider router={router} />{' '}
      <Text p="xs" style={{ position: 'absolute', bottom: 0, left: 0 }} c="dimmed" size="xs">
        <Anchor target="_blank" href="https://icons8.com/icon/hfeLiQ3Olcyf/knight" c="dimmed">
          Cavalo
        </Anchor>{' '}
        favicon por{' '}
        <Anchor target="_blank" href="https://icons8.com" c="dimmed">
          Icons8
        </Anchor>
      </Text>
    </>
  );
}
