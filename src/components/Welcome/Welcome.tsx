import clsx from 'clsx';
import { Text, Title } from '@mantine/core';
import { COMPANY } from '../../site';
import { MetalStrip } from '../MetalStrip/MetalStrip';
import logo from './../../img/logao.webp';
import classes from './Welcome.module.css';

const FACETS = Array.from({ length: 12 }, (_, index) => index);

export function Welcome() {
  return (
    <div className={classes.hero}>
      <MetalStrip />
      <div className={classes.rank}>
        <div className={clsx(classes.badge, classes.silver)}>
          <span className={classes.glossy} />
          <div className={classes.umbrella}>
            {FACETS.map((facet) => (
              <span key={facet} className={classes.facet} />
            ))}
          </div>
          <div className={classes.inner} />
          <span className={classes.tech}>
            <img
              src={logo}
              alt={`Logo da ${COMPANY.name}`}
              width={240}
              height={240}
              className={classes.logo}
            />
          </span>
        </div>
      </div>
      <Title className={classes.title} ta="center" mt={-100}>
        <span className={classes.text}>CAVALO DE AÇO SISTEMAS</span>
      </Title>
      <Text className={classes.tagline}>
        Desenvolvemos aplicativos que ajudam as pessoas a resolver tarefas do dia a dia.
      </Text>
    </div>
  );
}
