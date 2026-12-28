import { Text, Title } from '@mantine/core';
import { TextPage } from '../components/TextPage/TextPage';

export function NotFoundPage() {
  return (
    <TextPage documentTitle="Página não encontrada">
      <Title>Página não encontrada</Title>
      <Text mt="md">O endereço que você abriu não existe neste site.</Text>
    </TextPage>
  );
}
