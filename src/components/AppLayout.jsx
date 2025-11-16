// src/components/AppLayout.jsx
import React from 'react';
import { AppShell, Group, Title, Text, Select, Container } from '@mantine/core';
import { useTranslation } from 'react-i18next';

export function AppLayout({ children }) {
  const { t, i18n } = useTranslation();

  const languageOptions = [
    { value: 'en', label: t('language_en') || 'English' },
    { value: 'es', label: t('language_es') || 'Spanish' },
    { value: 'fr', label: t('language_fr') || 'French' }
  ];

  const currentLang = i18n.language?.split('-')[0] || 'en';

  const handleLanguageChange = (value) => {
    if (!value) return;
    i18n.changeLanguage(value);
  };

  return (
    <AppShell header={{ height: 70 }} padding="md">
      <AppShell.Header>
        <Container h="100%" fluid>
          <Group h="100%" justify="space-between" align="center">
            <div>
              <Title order={3}>{t('app_title')}</Title>
              <Text size="sm" c="dimmed">
                {t('app_tagline')}
              </Text>
            </div>

            <Select
              label={t('header_language_label')}
              value={currentLang}
              onChange={handleLanguageChange}
              data={languageOptions}
              w={160}
              clearable={false}
            />
          </Group>
        </Container>
      </AppShell.Header>

      <AppShell.Main>
        <Container py="xl">
          {children}
        </Container>
      </AppShell.Main>
    </AppShell>
  );
}
