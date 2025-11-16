import React from 'react';
import { MultiSelect } from '@mantine/core';
import { useTranslation } from 'react-i18next';

export function LanguageSelector({ value, onChange }) {
  const { t } = useTranslation();

  const data = [
    { value: 'es', label: 'Spanish' },
    { value: 'fr', label: 'French' },
    { value: 'hi', label: 'Hindi' }
  ];

  return (
    <MultiSelect
      label={t('language_label') || 'Target languages'}
      placeholder={t('language_placeholder') || 'Select target languages'}
      data={data}
      value={value}
      onChange={onChange}
      searchable
      clearable
    />
  );
}
