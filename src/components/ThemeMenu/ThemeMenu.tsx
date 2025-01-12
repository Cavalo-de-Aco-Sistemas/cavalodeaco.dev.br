import { IconDeviceLaptop, IconMoon, IconSun, IconSunMoon } from '@tabler/icons-react';
import { ActionIcon, Menu, rem, useMantineColorScheme } from '@mantine/core';

export function ThemeMenu() {
  const { setColorScheme } = useMantineColorScheme();

  return (
    <Menu shadow="md">
      <Menu.Target>
        <ActionIcon variant="transparent" aria-label="Tema">
          <IconSunMoon style={{ width: '70%', height: '70%' }} stroke={1.5} />
        </ActionIcon>
      </Menu.Target>
      <Menu.Dropdown>
        <Menu.Label>Tema</Menu.Label>
        <Menu.Item
          leftSection={<IconSun style={{ width: rem(14), height: rem(14) }} />}
          onClick={() => setColorScheme('light')}
        >
          Claro
        </Menu.Item>
        <Menu.Item
          leftSection={<IconMoon style={{ width: rem(14), height: rem(14) }} />}
          onClick={() => setColorScheme('dark')}
        >
          Escuro
        </Menu.Item>
        <Menu.Item
          leftSection={<IconDeviceLaptop style={{ width: rem(14), height: rem(14) }} />}
          onClick={() => setColorScheme('auto')}
        >
          Sistema
        </Menu.Item>
      </Menu.Dropdown>
    </Menu>
  );
}
