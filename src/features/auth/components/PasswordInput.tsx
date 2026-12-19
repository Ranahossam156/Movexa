import React, { useState } from 'react';
import { TouchableOpacity } from 'react-native';
import LockIcon from '../../../assets/images/lock.svg';
import EyeClosedIcon from '../../../assets/images/closed_eye.svg';
import EyeOpenedIcon from '../../../assets/images/opened_eye.svg';
import { AppTextInput, AppTextInputProps } from './AppTextInput';
import { useResponsive } from '../../../shared/hooks/useResponsive';

type PasswordInputProps = Omit<
  AppTextInputProps,
  'secureTextEntry' | 'renderLeftIcon' | 'renderRightIcon'
>;

export const PasswordInput: React.FC<PasswordInputProps> = props => {
  const [secure, setSecure] = useState(true);
  const { moderateScale } = useResponsive();
  const iconSize = moderateScale(20);
  const EyeToggleIcon = secure ? EyeClosedIcon : EyeOpenedIcon;

  return (
    <AppTextInput
      {...props}
      secureTextEntry={secure}
      renderLeftIcon={color => (
        <LockIcon width={iconSize} height={iconSize} color={color} />
      )}
      renderRightIcon={color => (
        <TouchableOpacity
          onPress={() => setSecure(prev => !prev)}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <EyeToggleIcon width={iconSize} height={iconSize} color={color} />
        </TouchableOpacity>
      )}
    />
  );
};
