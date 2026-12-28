import { Link } from 'react-router-dom';
import { Anchor, Container, Text } from '@mantine/core';
import { COMPANY, PATHS } from '../../site';
import { MetalStrip } from '../MetalStrip/MetalStrip';
import classes from './SiteFooter.module.css';

const CREDIT_LINK = { target: '_blank', rel: 'noopener noreferrer', inherit: true } as const;

export function SiteFooter() {
  return (
    <footer className={classes.root}>
      <MetalStrip thin />
      <Container size="lg" className={classes.content}>
        <Text>
          {COMPANY.name} · <span className={classes.nowrap}>CNPJ {COMPANY.cnpj}</span> ·{' '}
          <Anchor href={`mailto:${COMPANY.supportEmail}`} underline="always">
            {COMPANY.supportEmail}
          </Anchor>
        </Text>
        <nav aria-label="Rodapé" className={classes.links}>
          <Anchor component={Link} to={PATHS.privacy} className={classes.link}>
            Política de privacidade
          </Anchor>
          <Anchor component={Link} to={PATHS.support} className={classes.link}>
            Suporte
          </Anchor>
        </nav>
        <Text size="sm" c="dimmed">
          <Anchor
            {...CREDIT_LINK}
            href="https://icons8.com/icon/hfeLiQ3Olcyf/knight"
            c="dimmed"
            underline="always"
          >
            Cavalo
          </Anchor>{' '}
          favicon por{' '}
          <Anchor {...CREDIT_LINK} href="https://icons8.com" c="dimmed" underline="always">
            Icons8
          </Anchor>
        </Text>
      </Container>
    </footer>
  );
}
