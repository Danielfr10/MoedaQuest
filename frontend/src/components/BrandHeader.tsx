import { StyleSheet, Text, View } from 'react-native';

import { BrandEmblem } from '@/components/BrandEmblem';
import { tokens } from '@/theme/tokens';

type BrandHeaderProps = {
  title: string;
  description: string;
  colorScheme?: 'light' | 'dark';
};

export function BrandHeader({
  title,
  description,
  colorScheme = 'light',
}: BrandHeaderProps) {
  const colors = tokens.colors[colorScheme];

  return (
    <>
      <View style={styles.emblem}>
        <BrandEmblem size="lg" colorScheme={colorScheme} />
      </View>
      <Text style={[styles.brand, { color: colors.primary }]}>MOEDAQUEST</Text>
      <Text style={[styles.title, { color: colors.text }]}>{title}</Text>
      <Text style={[styles.description, { color: colors.muted }]}>{description}</Text>
    </>
  );
}

const styles = StyleSheet.create({
  emblem: {
    alignSelf: 'center',
    marginBottom: tokens.spacing.medium,
  },
  brand: {
    marginBottom: 10,
    textAlign: 'center',
    fontSize: tokens.fontSize.small,
    fontWeight: '800',
  },
  title: {
    marginBottom: 18,
    textAlign: 'center',
    fontSize: tokens.fontSize.title,
    lineHeight: 38,
    fontWeight: '800',
  },
  description: {
    marginBottom: tokens.spacing.xLarge,
    maxWidth: 320,
    alignSelf: 'center',
    textAlign: 'center',
    fontSize: tokens.fontSize.body,
    lineHeight: 22,
  },
});
