import { Fragment } from 'react';
import { Anchor, Text, Title } from '@mantine/core';
import { COMPANY } from '../../site';
import { BulletList } from '../BulletList/BulletList';
import { hasUnfilledFields } from './hasUnfilledFields';
import { MarkdownBlock, parseMarkdown } from './parseMarkdown';
import classes from './PrivacyPolicy.module.css';

function linkSupportEmail(text: string) {
  return text.split(COMPANY.supportEmail).map((part, index) => (
    <Fragment key={index}>
      {index > 0 && (
        <Anchor href={`mailto:${COMPANY.supportEmail}`} underline="always">
          {COMPANY.supportEmail}
        </Anchor>
      )}
      {part}
    </Fragment>
  ));
}

function PolicyBlock({ block }: { block: MarkdownBlock }) {
  switch (block.type) {
    case 'title':
      return <Title className={classes.title}>{block.text}</Title>;
    case 'heading':
      return (
        <Title order={2} className={classes.heading}>
          {block.text}
        </Title>
      );
    case 'list':
      return <BulletList items={block.items} />;
    case 'paragraph':
      return <Text className={classes.paragraph}>{linkSupportEmail(block.text)}</Text>;
  }
}

/** Shown instead of a draft, with the same kind of title the policy will have. */
function upcomingPolicy(appName: string): MarkdownBlock[] {
  return [
    { type: 'title', text: `${appName} — Política de privacidade` },
    {
      type: 'paragraph',
      text: `A política do ${appName} será publicada aqui antes do lançamento do aplicativo.`,
    },
  ];
}

interface PrivacyPolicyProps {
  appName: string;
  /** Text of the policy, copied from the app. */
  markdown: string;
}

export function PrivacyPolicy({ appName, markdown }: PrivacyPolicyProps) {
  const blocks = hasUnfilledFields(markdown) ? upcomingPolicy(appName) : parseMarkdown(markdown);

  return (
    <article className={classes.root}>
      {blocks.map((block, index) => (
        <PolicyBlock key={index} block={block} />
      ))}
    </article>
  );
}
