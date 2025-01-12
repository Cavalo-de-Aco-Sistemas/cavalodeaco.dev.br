import {
  BackgroundImage,
  Box,
  Container,
  Text,
  Title,
  useComputedColorScheme,
} from '@mantine/core';
import { ThemeMenu } from '../ThemeMenu/ThemeMenu';
import logo from './../../img/logao.webp';
import classes from './Welcome.module.css';

export function Welcome() {
  const colorScheme = useComputedColorScheme();

  return (
    <>
      <Box h={80} w="100%" className={classes.root}>
        <Container h="100%" className={classes.header}>
          <ThemeMenu />
        </Container>
      </Box>
      <Box
        className={classes.banner}
        style={{
          background:
            colorScheme === 'light'
              ? 'linear-gradient(90deg, #1cb5e0 0%, #000851 100%)'
              : 'linear-gradient(90deg, #fdbb2d 0%, #3a1c71 100%)',
        }}
      />
      <BackgroundImage className={classes.logao} src={logo} />
      <Title className={classes.title} ta="center" mt={100}>
        <Text
          inherit
          variant="gradient"
          component="span"
          gradient={
            colorScheme === 'light' ? { from: 'blue', to: 'cyan' } : { from: 'pink', to: 'yellow' }
          }
        >
          CAVALO DE AÇO SISTEMAS
        </Text>
      </Title>
    </>
  );
}
