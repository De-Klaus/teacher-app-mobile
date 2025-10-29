import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ViewStyle, TextStyle } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../constants/colors';

interface NeonButtonProps {
  title: string;
  onPress: () => void;
  icon?: keyof typeof Ionicons.glyphMap;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'small' | 'medium' | 'large';
  disabled?: boolean;
  style?: ViewStyle;
}

export const NeonButton: React.FC<NeonButtonProps> = ({
  title,
  onPress,
  icon,
  variant = 'primary',
  size = 'medium',
  disabled = false,
  style,
}) => {
  const getGradientColors = () => {
    if (disabled) return ['#4B5563', '#374151'];
    
    switch (variant) {
      case 'primary':
        return [Colors.primaryIndigo, Colors.secondaryGreen];
      case 'secondary':
        return [Colors.accentPurple, Colors.accentBlue];
      case 'outline':
        return ['transparent', 'transparent'];
      default:
        return [Colors.primaryIndigo, Colors.secondaryGreen];
    }
  };

  const getButtonStyle = () => {
    const base = [styles.button];
    
    if (size === 'small') base.push(styles.buttonSmall);
    if (size === 'large') base.push(styles.buttonLarge);
    if (variant === 'outline') base.push(styles.buttonOutline);
    if (disabled) base.push(styles.buttonDisabled);
    
    return base;
  };

  const getTextStyle = () => {
    const base = [styles.text];
    
    if (size === 'small') base.push(styles.textSmall);
    if (size === 'large') base.push(styles.textLarge);
    if (variant === 'outline') base.push(styles.textOutline);
    
    return base;
  };

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.8}
      style={[...getButtonStyle(), style]}
    >
      <LinearGradient
        colors={getGradientColors()}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradient}
      >
        {icon && (
          <Ionicons
            name={icon}
            size={size === 'small' ? 18 : size === 'large' ? 24 : 20}
            color={Colors.textPrimary}
            style={styles.icon}
          />
        )}
        <Text style={getTextStyle()}>{title}</Text>
      </LinearGradient>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: Colors.primaryIndigo,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.6,
    shadowRadius: 20,
    elevation: 10,
  },
  buttonSmall: {
    borderRadius: 12,
  },
  buttonLarge: {
    borderRadius: 20,
  },
  buttonOutline: {
    borderWidth: 2,
    borderColor: Colors.primaryIndigo,
    shadowOpacity: 0.3,
  },
  buttonDisabled: {
    opacity: 0.5,
  },
  gradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    paddingHorizontal: 24,
    gap: 8,
  },
  icon: {
    marginRight: 4,
  },
  text: {
    fontSize: 16,
    fontWeight: '700' as any,
    color: Colors.textPrimary,
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  textSmall: {
    fontSize: 14,
  },
  textLarge: {
    fontSize: 18,
  },
  textOutline: {
    color: Colors.primaryIndigo,
  },
});
