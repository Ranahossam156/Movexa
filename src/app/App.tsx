import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { I18nextProvider } from 'react-i18next';
import { RootNavigator } from './navigation/RootNavigator';
import i18n from '../core/i18n';

export default function App() {
  return (
    <SafeAreaProvider>
      <I18nextProvider i18n={i18n}>
        <RootNavigator />
      </I18nextProvider>
    </SafeAreaProvider>
  );
}
