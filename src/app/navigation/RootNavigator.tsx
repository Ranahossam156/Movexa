import React, { useEffect, useState } from 'react';

import { ActivityIndicator, View, StyleSheet } from 'react-native';

import { NavigationContainer } from '@react-navigation/native';

import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { LoginScreen } from '../../features/auth/screens/LoginScreen';

import { SignUpScreen } from '../../features/auth/screens/SignUpScreen';

import { useAuthStore } from '../../features/auth/store/useAuthStore';

import { initI18n } from '../../core/i18n';

import { colors } from '../../core/theme';

import type { AuthStackParamList, MainStackParamList } from './types';

import { HomeScreen } from '../../features/movies/screens/HomeScreen';

import { MovieDetailsScreen } from '../../features/movies/screens/MovieDetailsScreen';

import { SearchScreen } from '../../features/movies/screens/SearchScreen';

const AuthStack = createNativeStackNavigator<AuthStackParamList>();

const MainStack = createNativeStackNavigator<MainStackParamList>();

export const RootNavigator: React.FC = () => {
  const { isAuthenticated, isHydrated, hydrateSession } = useAuthStore();

  const [i18nReady, setI18nReady] = useState(false);

  useEffect(() => {
    Promise.all([initI18n(), hydrateSession()]).finally(() => {
      setI18nReady(true);
    });
  }, [hydrateSession]);

  if (!i18nReady || !isHydrated) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  return (
    <NavigationContainer>
      {isAuthenticated ? (
        <MainStack.Navigator screenOptions={{ headerShown: false }}>
          <MainStack.Screen name="MoviesList" component={HomeScreen} />

          <MainStack.Screen
            name="MovieDetails"
            component={MovieDetailsScreen}
          />

          <MainStack.Screen name="Search" component={SearchScreen} />
        </MainStack.Navigator>
      ) : (
        <AuthStack.Navigator screenOptions={{ headerShown: false }}>
          <AuthStack.Screen name="Login" component={LoginScreen} />

          <AuthStack.Screen name="SignUp" component={SignUpScreen} />
        </AuthStack.Navigator>
      )}
    </NavigationContainer>
  );
};

const styles = StyleSheet.create({
  loader: {
    flex: 1,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
