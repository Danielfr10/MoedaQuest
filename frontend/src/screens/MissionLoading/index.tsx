import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect } from 'react';
import { ActivityIndicator, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useColorScheme } from '@/hooks/use-color-scheme';
import { tokens } from '@/theme/tokens';
import { styles } from './styles';

function firstParam(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

export default function MissionLoadingScreen() {
  const params = useLocalSearchParams<{ missionId?: string; missionTitle?: string }>();
  const missionId = firstParam(params.missionId) ?? '';
  const missionTitle = firstParam(params.missionTitle)?.trim() || 'Sua missão';
  const router = useRouter();
  const scheme = useColorScheme();
  const colorScheme = scheme === 'dark' ? 'dark' : 'light';
  const colors = tokens.colors[colorScheme];

  useEffect(() => {
    const timeout = setTimeout(() => {
      router.replace({
        pathname: '/(crianca)/desafio',
        params: { missionId, missionTitle },
      });
    }, 1500);

    return () => clearTimeout(timeout);
  }, [missionId, missionTitle, router]);

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]}>
      <View style={styles.container}>
        <View style={styles.loadingContent}>
          <View
            style={[
              styles.iconCircle,
              {
                backgroundColor: colorScheme === 'dark' ? '#1F3A2B' : '#E6F5EC',
              },
            ]}
          >
            <Ionicons name="leaf-outline" size={42} color={colors.primary} />
          </View>
          <ActivityIndicator size="large" color="#FFB400" />
          <Text style={[styles.title, { color: colors.text }]}>
            Preparando sua missão...
          </Text>
          <Text style={[styles.subtitle, { color: colors.muted }]}>
            Estamos separando um desafio para você.
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
}
