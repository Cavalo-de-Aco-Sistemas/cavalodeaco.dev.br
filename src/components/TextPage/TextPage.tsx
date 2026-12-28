import { Link } from 'react-router-dom';
import { Anchor, Container } from '@mantine/core';
import { useDocumentTitle } from '@mantine/hooks';
import { COMPANY, PATHS } from '../../site';
import { MetalStrip } from '../MetalStrip/MetalStrip';
import classes from './TextPage.module.css';

interface TextPageProps {
  documentTitle: string;
  children: React.ReactNode;
}

export function TextPage({ documentTitle, children }: TextPageProps) {
  useDocumentTitle(`${documentTitle} | ${COMPANY.name}`);

  return (
    <>
      <MetalStrip thin />
      <Container size={760} pt="xl">
        <Anchor component={Link} to={PATHS.home} underline="always" className={classes.back}>
          Voltar ao início
        </Anchor>
        {children}
      </Container>
    </>
  );
}
