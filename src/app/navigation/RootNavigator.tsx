import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  AppState,
  StatusBar,
  View,
  StyleSheet,
} from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationBar } from '@zoontek/react-native-navigation-bar';
import { LoginScreen } from '../../features/auth/screens/LoginScreen';
import { SignUpScreen } from '../../features/auth/screens/SignUpScreen';
import { useAuthStore } from '../../features/auth/store/useAuthStore';
import { useFavoritesStore } from '../../features/favorites/store/useFavoritesStore';
import { useThemeStore } from '../../core/theme/useThemeStore';
import { initI18n } from '../../core/i18n';
import type { AuthStackParamList, MainStackParamList } from './types';
import { MainTabNavigator } from './MainTabNavigator';
import { MovieDetailsScreen } from '../../features/movies/screens/MovieDetailsScreen';

const AuthStack = createNativeStackNavigator<AuthStackParamList>();
const MainStack = createNativeStackNavigator<MainStackParamList>();

export const RootNavigator: React.FC = () => {
  const { isAuthenticated, isHydrated, userId, hydrateSession } =
    useAuthStore();
  const hydrateAndSync = useFavoritesStore(s => s.hydrateAndSync);
  const syncPending = useFavoritesStore(s => s.syncPending);
  const { isDark, colors, hydrateTheme } = useThemeStore();

  const [i18nReady, setI18nReady] = useState(false);

  useEffect(() => {
    Promise.all([initI18n(), hydrateSession(), hydrateTheme()]).finally(() => {
      setI18nReady(true);
    });
  }, [hydrateSession, hydrateTheme]);

  useEffect(() => {
    if (isAuthenticated && userId) {
      hydrateAndSync(userId);
    }
  }, [isAuthenticated, userId, hydrateAndSync]);

  useEffect(() => {
    const sub = AppState.addEventListener('change', state => {
      if (state === 'active' && isAuthenticated && userId) {
        syncPending();
      }
    });
    return () => sub.remove();
  }, [isAuthenticated, userId, syncPending]);

  const barStyle = isDark ? 'light-content' : 'dark-content';

  if (!i18nReady || !isHydrated) {
    return (
      <View style={[styles.loader, { backgroundColor: colors.background }]}>
        <StatusBar barStyle={barStyle} />
        <NavigationBar barStyle={barStyle} />
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  return (
    <>
      <StatusBar barStyle={barStyle} />
      <NavigationBar barStyle={barStyle} />
      <NavigationContainer>
        {isAuthenticated ? (
          <MainStack.Navigator screenOptions={{ headerShown: false }}>
            <MainStack.Screen name="MainTabs" component={MainTabNavigator} />
            <MainStack.Screen
              name="MovieDetails"
              component={MovieDetailsScreen}
            />
          </MainStack.Navigator>
        ) : (
          <AuthStack.Navigator screenOptions={{ headerShown: false }}>
            <AuthStack.Screen name="Login" component={LoginScreen} />
            <AuthStack.Screen name="SignUp" component={SignUpScreen} />
          </AuthStack.Navigator>
        )}
      </NavigationContainer>
    </>
  );
};

const styles = StyleSheet.create({
  loader: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
