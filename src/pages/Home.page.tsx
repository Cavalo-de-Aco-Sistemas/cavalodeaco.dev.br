import { useDocumentTitle } from '@mantine/hooks';
import { Portfolio } from '../components/Portfolio/Portfolio';
import { Support } from '../components/Support/Support';
import { Welcome } from '../components/Welcome/Welcome';
import { COMPANY } from '../site';

export function HomePage() {
  useDocumentTitle(COMPANY.name);

  return (
    <>
      <Welcome />
      <Portfolio />
      <Support />
    </>
  );
}
