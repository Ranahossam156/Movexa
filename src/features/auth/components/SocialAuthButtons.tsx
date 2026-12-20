import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import { colors, radii, spacing } from '../../../core/theme';

interface SocialAuthButtonsProps {
  onFacebookPress?: () => void;
  onGooglePress?: () => void;
  onApplePress?: () => void;
}

export const SocialAuthButtons: React.FC<SocialAuthButtonsProps> = ({
  onFacebookPress,
  onGooglePress,
  onApplePress,
}) => (
  <View style={styles.row}>
    <TouchableOpacity style={styles.button} onPress={onFacebookPress}>
      <FontAwesome name="facebook-square" size={24} color="#1877F2" />
    </TouchableOpacity>
    <TouchableOpacity style={styles.button} onPress={onGooglePress}>
      <FontAwesome name="google" size={22} color="#EA4335" />
    </TouchableOpacity>
    <TouchableOpacity style={styles.button} onPress={onApplePress}>
      <Ionicons name="logo-apple" size={24} color={colors.textPrimary} />
    </TouchableOpacity>
  </View>
);

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: spacing.md,
    marginBottom: spacing.xl,
  },
  button: {
    width: 82,
    height: 58,
    borderRadius: radii.md,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
