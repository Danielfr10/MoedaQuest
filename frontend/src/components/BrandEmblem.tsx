import { FontAwesome5 } from '@expo/vector-icons';
import { StyleSheet, View } from 'react-native';

import { useColorScheme } from '@/hooks/use-color-scheme';

type BrandEmblemProps = {
  size?: 'sm' | 'md' | 'lg';
  colorScheme?: 'light' | 'dark';
};

const dimensions = {
  sm: { circle: 44, icon: 20 },
  md: { circle: 64, icon: 28 },
  lg: { circle: 76, icon: 34 },
} as const;

export function BrandEmblem({
  size = 'lg',
  colorScheme,
}: BrandEmblemProps) {
  const currentScheme = useColorScheme();
  const scheme = colorScheme ?? (currentScheme === 'dark' ? 'dark' : 'light');
  const colors =
    scheme === 'dark'
      ? {
          backgroundColor: 'rgba(255, 180, 0, 0.16)',
          borderColor: '#FFB400',
          iconColor: '#FFD166',
        }
      : {
          backgroundColor: '#FFF3CD',
          borderColor: '#FFB400',
          iconColor: '#9C6B00',
        };
  const { circle, icon } = dimensions[size];

  return (
    <View
      accessible={false}
      importantForAccessibility="no"
      style={[
        styles.container,
        {
          width: circle,
          height: circle,
          borderRadius: circle / 2,
          backgroundColor: colors.backgroundColor,
          borderColor: colors.borderColor,
        },
      ]}
    >
      <FontAwesome5
        accessible={false}
        name="coins"
        size={icon}
        color={colors.iconColor}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
  },
});
