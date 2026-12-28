import { Text, Title } from '@mantine/core';
import { SECTION_IDS } from '../../site';
import { Section } from '../Section/Section';
import { FeaturedProjectCard } from './FeaturedProjectCard';
import { LogoImage } from './LogoImage';
import { FEATURED_PROJECTS, OTHER_PROJECTS } from './projects';
import classes from './Portfolio.module.css';

export function Portfolio() {
  return (
    <Section id={SECTION_IDS.portfolio} title="Nossos projetos">
      <div className={classes.featured}>
        {FEATURED_PROJECTS.map((project) => (
          <FeaturedProjectCard key={project.name} project={project} />
        ))}
      </div>

      <div className={classes.story}>
        <Title order={3}>Por que fizemos o Traço & Aprende</Title>
        <Text size="lg" mt="sm">
          Somos pais, e fizemos este app para acompanhar de perto os nossos filhos enquanto aprendem
          a escrever. Na Área dos Pais, a família vê o progresso de cada criança e escolhe como o
          app funciona para ela. O app não envia nada disso para nós.
        </Text>
      </div>

      <Title order={3} mb="lg">
        Outros projetos
      </Title>
      <ul className={classes.others}>
        {OTHER_PROJECTS.map((project) => (
          <li key={project.name}>
            <div className={classes.tile}>
              <LogoImage project={project} className={classes.tileLogo} />
            </div>
            <Text ta="center" mt="xs" c="dimmed" fw={500}>
              {project.name}
            </Text>
          </li>
        ))}
      </ul>
    </Section>
  );
}
