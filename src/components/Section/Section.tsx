import { Container, Title } from '@mantine/core';
import classes from './Section.module.css';

interface SectionProps {
  id: string;
  title: string;
  children: React.ReactNode;
}

export function Section({ id, title, children }: SectionProps) {
  const titleId = `${id}-titulo`;

  return (
    <Container
      component="section"
      size="lg"
      id={id}
      aria-labelledby={titleId}
      className={classes.root}
    >
      <Title order={2} id={titleId} className={classes.title}>
        {title}
      </Title>
      {children}
    </Container>
  );
}
