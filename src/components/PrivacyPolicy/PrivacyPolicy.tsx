import { Fragment } from 'react';
import { Anchor, Text, Title } from '@mantine/core';
import policy from '../../content/privacy-policy.md?raw';
import { COMPANY } from '../../site';
import { BulletList } from '../BulletList/BulletList';
import { MarkdownBlock, parseMarkdown } from './parseMarkdown';
import classes from './PrivacyPolicy.module.css';

const BLOCKS = parseMarkdown(policy);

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

export function PrivacyPolicy() {
  return (
    <article className={classes.root}>
      {BLOCKS.map((block, index) => (
        <PolicyBlock key={index} block={block} />
      ))}
    </article>
  );
}
