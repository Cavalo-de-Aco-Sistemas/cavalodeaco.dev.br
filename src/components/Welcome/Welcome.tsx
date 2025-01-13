import clsx from 'clsx';
import { Box, Container, Title } from '@mantine/core';
import { ThemeMenu } from '../ThemeMenu/ThemeMenu';
import logo from './../../img/logao.webp';
import classes from './Welcome.module.css';

export function Welcome() {
  return (
    <>
      <Box h={80} w="100%" className={classes.root}>
        <Container h="100%" className={classes.header}>
          <ThemeMenu />
        </Container>
      </Box>
      <div className={classes.metalic} />
      <div className={classes.rank}>
        <div className={clsx(classes.badge, classes.silver)}>
          <span className={classes.glossy} />
          <div className={classes.umbrella}>
            <span className={classes.facet} />
            <span className={classes.facet} />
            <span className={classes.facet} />
            <span className={classes.facet} />
            <span className={classes.facet} />
            <span className={classes.facet} />
            <span className={classes.facet} />
            <span className={classes.facet} />
            <span className={classes.facet} />
            <span className={classes.facet} />
            <span className={classes.facet} />
            <span className={classes.facet} />
          </div>
          <div className={classes.inner} />
          <span className={classes.tech}>
            <img src={logo} alt="CAVALO DE ACO SISTEMAS LTDA" className={classes.logo} />
          </span>
        </div>
      </div>
      <Title className={classes.title} ta="center" mt={-100}>
        <span className={classes.text}>CAVALO DE AÇO SISTEMAS</span>
      </Title>
    </>
  );
}
