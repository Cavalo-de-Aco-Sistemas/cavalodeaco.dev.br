import { useLocation, useNavigate } from 'react-router-dom';
import { Tabs } from '@mantine/core';
import { POLICIES } from './policies';
import { PrivacyPolicy } from './PrivacyPolicy';
import classes from './PrivacyPolicies.module.css';

/** One address for every app: the anchor says which policy is open, so each one can be linked. */
export function PrivacyPolicies() {
  const { hash } = useLocation();
  const navigate = useNavigate();
  const selected = POLICIES.find(({ anchor }) => hash === `#${anchor}`) ?? POLICIES[0];

  return (
    <Tabs
      value={selected.anchor}
      onChange={(anchor) =>
        navigate({ hash: anchor ?? '' }, { replace: true, preventScrollReset: true })
      }
      keepMounted={false}
    >
      <Tabs.List grow aria-label="Aplicativo" className={classes.list}>
        {POLICIES.map(({ anchor, label }) => (
          <Tabs.Tab key={anchor} value={anchor} className={classes.tab}>
            {label}
          </Tabs.Tab>
        ))}
      </Tabs.List>
      {POLICIES.map(({ anchor, appName, markdown }) => (
        <Tabs.Panel key={anchor} value={anchor}>
          <PrivacyPolicy appName={appName} markdown={markdown} />
        </Tabs.Panel>
      ))}
    </Tabs>
  );
}
