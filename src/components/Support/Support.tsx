import { IconMail } from '@tabler/icons-react';
import { Link } from 'react-router-dom';
import { Anchor, Text, Title } from '@mantine/core';
import { COMPANY, PATHS, SECTION_IDS } from '../../site';
import { BulletList } from '../BulletList/BulletList';
import { Section } from '../Section/Section';
import classes from './Support.module.css';

const GENERAL_TIPS = [
  'Diga qual é o aplicativo.',
  'Conte o que aconteceu e o que você estava fazendo.',
  'Informe o aparelho e, se souber, a versão do aplicativo.',
];

const TRACO_TIPS = [
  'Mande junto o arquivo de informações técnicas: Área dos Pais, botão ⓘ no alto da tela (ao lado de “Configurações”), “Exportar informações técnicas”. Ele diz a versão do app e o modelo do iPad, sem nome nem resultados das crianças.',
  'Não mande o backup: ele tem o nome das crianças.',
];

export function Support() {
  return (
    <Section id={SECTION_IDS.support} title="Suporte">
      <div className={classes.panel}>
        <div>
          <Text size="lg">
            Dúvidas, sugestões ou algo que não funcionou em um dos nossos aplicativos? Escreva para
            o e-mail abaixo. Respondemos em até uma semana.
          </Text>
          <a href={`mailto:${COMPANY.supportEmail}`} className={classes.email}>
            <IconMail size={22} stroke={1.75} aria-hidden />
            {COMPANY.supportEmail}
          </a>
        </div>
        <div>
          <Title order={3} size="h4" mb="sm">
            Para ajudarmos mais rápido
          </Title>
          <BulletList items={GENERAL_TIPS} />
        </div>
        <div className={classes.appNote}>
          <Title order={3} size="h5" mb="xs">
            No Traço & Aprende
          </Title>
          <BulletList items={TRACO_TIPS} />
          <Text inherit>
            A política de privacidade do Traço & Aprende: Letras e Números está em{' '}
            <Anchor component={Link} to={PATHS.privacy} underline="always" inherit>
              cavalodeaco.dev.br{PATHS.privacy}
            </Anchor>
            .
          </Text>
        </div>
      </div>
    </Section>
  );
}
