import { IconMail } from '@tabler/icons-react';
import { Link } from 'react-router-dom';
import { Anchor, Text, Title } from '@mantine/core';
import { COMPANY, PATHS, SECTION_IDS } from '../../site';
import { BulletList } from '../BulletList/BulletList';
import { Section } from '../Section/Section';
import classes from './Support.module.css';

const TROUBLESHOOTING = [
  'Conte o que aconteceu e o que a criança estava fazendo no app.',
  'Mande junto o arquivo de informações técnicas: Área dos Pais, botão ⓘ no alto da tela (ao lado de “Configurações”), “Exportar informações técnicas”. Ele diz a versão do app e o modelo do iPad, sem nome nem resultados das crianças.',
  'Não mande o backup: ele tem o nome das crianças.',
];

export function Support() {
  return (
    <Section id={SECTION_IDS.support} title="Suporte">
      <div className={classes.panel}>
        <div>
          <Text size="lg">
            Dúvidas, sugestões ou algo que não funcionou no Traço & Aprende? Escreva para o e-mail
            abaixo. Respondemos em até uma semana.
          </Text>
          <a href={`mailto:${COMPANY.supportEmail}`} className={classes.email}>
            <IconMail size={22} stroke={1.75} aria-hidden />
            {COMPANY.supportEmail}
          </a>
          <Title order={3} size="h4" mt="xl" mb="xs">
            Privacidade
          </Title>
          <Text>
            O app funciona sem internet e não coleta dados.{' '}
            <Anchor component={Link} to={PATHS.privacy} underline="always">
              Leia a política de privacidade
            </Anchor>
            .
          </Text>
        </div>
        <div>
          <Title order={3} size="h4" mb="sm">
            Se algo não funcionou
          </Title>
          <BulletList items={TROUBLESHOOTING} />
        </div>
      </div>
    </Section>
  );
}
