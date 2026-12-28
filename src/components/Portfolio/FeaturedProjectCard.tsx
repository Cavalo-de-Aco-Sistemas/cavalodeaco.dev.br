import { Link } from 'react-router-dom';
import { Anchor, Text, Title } from '@mantine/core';
import { PATHS } from '../../site';
import { LogoImage } from './LogoImage';
import { FeaturedProject } from './projects';
import classes from './Portfolio.module.css';

interface FeaturedProjectCardProps {
  project: FeaturedProject;
}

export function FeaturedProjectCard({ project }: FeaturedProjectCardProps) {
  const { name, description, status } = project;

  return (
    <article className={classes.card}>
      <div className={classes.stage}>
        <LogoImage project={project} className={classes.featuredLogo} />
      </div>
      <div className={classes.cardBody}>
        <div className={classes.cardHeader}>
          <Title order={3}>{name}</Title>
          {status && <span className={classes.status}>{status}</span>}
        </div>
        <Text className={classes.description}>{description}</Text>
        <Anchor component={Link} to={PATHS.privacy} underline="always" className={classes.cardLink}>
          Política de privacidade
        </Anchor>
      </div>
    </article>
  );
}
