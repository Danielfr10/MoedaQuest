import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect, useRouter } from 'expo-router';
import { useCallback, useState } from 'react';
import {
  Modal,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ChildBottomBar } from '@/components/ChildBottomBar';
import { useTrail } from '@/contexts/TrailContext';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { tokens } from '@/theme/tokens';
import { styles } from './styles';

type ParentsTab = 'progress' | 'privacy';

export default function ParentsAreaScreen() {
  const router = useRouter();
  const {
    childName,
    guardianName,
    parentPin,
    consentDate,
    coins,
    savedCoins,
    goal,
    missions,
    stars,
    completedHistory,
    resetAllData,
  } = useTrail();
  const scheme = useColorScheme();
  const colorScheme = scheme === 'dark' ? 'dark' : 'light';
  const colors = tokens.colors[colorScheme];
  const isDark = colorScheme === 'dark';

  const [activeTab, setActiveTab] = useState<ParentsTab>('progress');
  const [revokeModalVisible, setRevokeModalVisible] = useState(false);
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [unlockPin, setUnlockPin] = useState('');
  const [unlockError, setUnlockError] = useState(false);

  useFocusEffect(
    useCallback(() => {
      setIsUnlocked(false);
      if (parentPin) {
        setUnlockPin('');
        setUnlockError(false);
      }
      return () => setIsUnlocked(false);
    }, [parentPin])
  );

  const displayName = childName.trim() || 'Explorador';
  const completedCount = missions.filter(
    (mission) => mission.status === 'completed'
  ).length;
  const percentage = missions.length
    ? Math.round((completedCount / missions.length) * 100)
    : 0;
  const recentHistory = [...completedHistory].reverse().slice(0, 4);
  const surfaceColor = isDark ? '#261F19' : '#FFFFFF';
  const borderColor = isDark ? '#443A31' : '#E9E2D9';

  const handleRevokeConsent = () => {
    resetAllData();
    setRevokeModalVisible(false);
    router.replace('/');
  };

  const handleUnlock = () => {
    if (unlockPin === parentPin) {
      setIsUnlocked(true);
      setUnlockPin('');
      setUnlockError(false);
      return;
    }

    setUnlockPin('');
    setUnlockError(true);
  };

  if (parentPin && !isUnlocked) {
    return (
      <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]}>
        <View style={styles.page}>
          <View style={styles.lockContent}>
            <View
              style={[
                styles.lockCard,
                { backgroundColor: surfaceColor, borderColor },
              ]}
            >
              <View
                style={[
                  styles.lockIconCircle,
                  { backgroundColor: isDark ? '#1F3A2B' : '#E6F5EC' },
                ]}
              >
                <Ionicons
                  name="lock-closed-outline"
                  size={30}
                  color={colors.primary}
                />
              </View>
              <Text style={[styles.lockTitle, { color: colors.text }]}>
                Área exclusiva dos pais
              </Text>
              <Text style={[styles.lockDescription, { color: colors.muted }]}>
                Digite o PIN de 4 dígitos criado no consentimento para continuar.
              </Text>
              <TextInput
                accessibilityLabel="PIN de 4 dígitos"
                autoComplete="off"
                keyboardType="number-pad"
                maxLength={4}
                onChangeText={(value) => {
                  setUnlockPin(value.replace(/\D/g, '').slice(0, 4));
                  setUnlockError(false);
                }}
                onSubmitEditing={handleUnlock}
                placeholder="••••"
                placeholderTextColor={colors.muted}
                returnKeyType="done"
                secureTextEntry
                style={[
                  styles.lockInput,
                  {
                    backgroundColor: colors.input,
                    borderColor,
                    color: colors.text,
                  },
                ]}
                value={unlockPin}
              />
              {unlockError ? (
                <Text
                  accessibilityRole="alert"
                  accessibilityLiveRegion="polite"
                  style={[styles.lockError, { color: colors.error }]}
                >
                  PIN incorreto. Tente novamente.
                </Text>
              ) : null}
              <Pressable
                accessibilityRole="button"
                onPress={handleUnlock}
                style={({ pressed }) => [
                  styles.unlockButton,
                  { backgroundColor: pressed ? colors.buttonPressed : colors.button },
                  pressed && styles.unlockButtonPressed,
                ]}
              >
                <Text style={[styles.unlockButtonText, { color: colors.buttonText }]}>
                  Desbloquear painel
                </Text>
              </Pressable>
            </View>
          </View>
        </View>
        <ChildBottomBar active="pais" />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]}>
      <View style={styles.page}>
        <View style={styles.header}>
          <Text style={styles.eyebrow}>PAINEL DOS PAIS</Text>
          <View style={styles.titleRow}>
            <Text
              numberOfLines={2}
              style={[styles.pageTitle, { color: colors.text }]}
            >
              Progresso de {displayName}
            </Text>
          </View>
          <View
            style={[
              styles.guardianPill,
              { backgroundColor: isDark ? '#1F3A2B' : '#E6F5EC' },
            ]}
          >
            <Ionicons name="shield-checkmark-outline" size={16} color={colors.primary} />
            <Text style={[styles.guardianText, { color: colors.primary }]}>
              {guardianName
                ? `${guardianName} • Responsável`
                : 'Responsável autorizado'}
            </Text>
          </View>
        </View>

        <View
          accessibilityRole="tablist"
          style={[
            styles.tabList,
            {
              backgroundColor: isDark ? '#261F19' : '#F0E9E1',
              borderColor,
            },
          ]}
        >
          <Pressable
            accessibilityRole="tab"
            accessibilityState={{ selected: activeTab === 'progress' }}
            onPress={() => setActiveTab('progress')}
            style={[
              styles.tab,
              activeTab === 'progress' && {
                backgroundColor: surfaceColor,
                shadowColor: '#000',
              },
            ]}
          >
            <Text
              style={[
                styles.tabText,
                { color: activeTab === 'progress' ? colors.primary : colors.muted },
              ]}
            >
              Progresso
            </Text>
          </Pressable>
          <Pressable
            accessibilityRole="tab"
            accessibilityState={{ selected: activeTab === 'privacy' }}
            onPress={() => setActiveTab('privacy')}
            style={[
              styles.tab,
              activeTab === 'privacy' && {
                backgroundColor: surfaceColor,
                shadowColor: '#000',
              },
            ]}
          >
            <Text
              style={[
                styles.tabText,
                { color: activeTab === 'privacy' ? colors.primary : colors.muted },
              ]}
            >
              Privacidade e dados
            </Text>
          </Pressable>
        </View>

        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {activeTab === 'progress' ? (
            completedCount === 0 ? (
              <View style={styles.sectionContent}>
                <View style={styles.emptyState}>
                  <View
                    style={[
                      styles.emptyIconCircle,
                      { backgroundColor: isDark ? '#4A3A18' : '#FFF3CD' },
                    ]}
                  >
                    <Ionicons name="ribbon-outline" size={42} color="#9C6B00" />
                  </View>
                  <Text style={[styles.emptyTitle, { color: colors.text }]}>
                    Ainda não há progresso
                  </Text>
                  <Text style={[styles.emptyDescription, { color: colors.muted }]}>
                    Quando {displayName} concluir a primeira missão, o resumo
                    aparecerá aqui.
                  </Text>
                </View>

                <View
                  style={[
                    styles.highlightCard,
                    { backgroundColor: isDark ? '#4A3A18' : '#FFF3CD' },
                  ]}
                >
                  <Ionicons name="sparkles-outline" size={22} color="#9C6B00" />
                  <Text style={[styles.highlightText, { color: colors.text }]}>
                    Enquanto isso, explore a trilha junto com {displayName} e
                    conversem sobre a primeira escolha.
                  </Text>
                </View>

                <View
                  style={[
                    styles.infoCard,
                    { backgroundColor: surfaceColor, borderColor },
                  ]}
                >
                  <Text style={[styles.cardTitle, { color: colors.text }]}>
                    Dica para conversar
                  </Text>
                  <Text style={[styles.bodyText, { color: colors.muted }]}>
                    Pergunte a {displayName} qual meta gostaria de criar no
                    Cofrinho Virtual.
                  </Text>
                </View>
              </View>
            ) : (
              <View style={styles.sectionContent}>
                <View style={styles.statsRow}>
                  <View
                    style={[
                      styles.statCard,
                      { backgroundColor: surfaceColor, borderColor },
                    ]}
                  >
                    <Text style={styles.missionStatNumber}>{completedCount}</Text>
                    <Text style={[styles.statLabel, { color: colors.muted }]}>
                      missões concluídas
                    </Text>
                    <Text style={[styles.statDetail, { color: colors.muted }]}>
                      de {missions.length}
                    </Text>
                  </View>
                  <View
                    style={[
                      styles.statCard,
                      { backgroundColor: surfaceColor, borderColor },
                    ]}
                  >
                    <Text style={styles.starStatNumber}>{stars}</Text>
                    <Text style={[styles.statLabel, { color: colors.muted }]}>
                      estrelas ganhas
                    </Text>
                  </View>
                </View>

                <View
                  style={[
                    styles.infoCard,
                    { backgroundColor: surfaceColor, borderColor },
                  ]}
                >
                  <Text style={[styles.cardTitle, { color: colors.text }]}>
                    Evolução nesta semana
                  </Text>
                  <View style={styles.evolutionHeader}>
                    <Text style={[styles.bodyText, { color: colors.muted }]}>
                      Trilha Fundamentos
                    </Text>
                    <Text style={styles.percentage}>{percentage}%</Text>
                  </View>
                  <View
                    style={[
                      styles.progressTrack,
                      { backgroundColor: isDark ? '#443A31' : '#E9E2D9' },
                    ]}
                  >
                    <View
                      style={[styles.progressFill, { width: `${percentage}%` }]}
                    />
                  </View>
                  <Text style={[styles.bodyText, styles.evolutionDescription, { color: colors.muted }]}>
                    {completedCount < missions.length
                      ? `${displayName} já concluiu ${completedCount} de ${missions.length} missões e está avançando no planejamento financeiro.`
                      : `${displayName} concluiu todas as ${missions.length} missões da Trilha Fundamentos!`}
                  </Text>
                </View>

                <View
                  style={[
                    styles.infoCard,
                    { backgroundColor: surfaceColor, borderColor },
                  ]}
                >
                  <Text style={[styles.cardTitle, { color: colors.text }]}>
                    Atividade recente
                  </Text>
                  {recentHistory.length > 0 ? (
                    recentHistory.map((item) => (
                      <View key={item.id} style={styles.activityItem}>
                        <Text style={[styles.activityLine, { color: colors.text }]}>
                          ✓ {item.title} — {item.completedAtLabel}
                        </Text>
                        <Text style={[styles.activityBadge, { color: colors.primary }]}>
                          ★ {item.badgeTitle} — badge conquistado
                        </Text>
                      </View>
                    ))
                  ) : (
                    <Text style={[styles.bodyText, { color: colors.muted }]}>
                      Não há atividades recentes.
                    </Text>
                  )}
                </View>

                <View
                  style={[
                    styles.highlightCard,
                    { backgroundColor: isDark ? '#4A3A18' : '#FFF3CD' },
                  ]}
                >
                  <Text style={[styles.cardTitle, { color: colors.text }]}>
                    Visão rápida
                  </Text>
                  <Text style={[styles.bodyText, { color: colors.text }]}>
                    Saldo disponível na trilha: {coins} moedas.
                  </Text>
                  <Text style={[styles.bodyText, styles.quickViewSecondLine, { color: colors.text }]}>
                    {goal
                      ? `Meta no cofrinho: ${goal.title} (${savedCoins}/${goal.targetCoins} moedas).`
                      : 'Nenhuma meta ativa no cofrinho no momento.'}
                  </Text>
                </View>

                <View
                  style={[
                    styles.infoCard,
                    { backgroundColor: surfaceColor, borderColor },
                  ]}
                >
                  <Text style={[styles.cardTitle, { color: colors.text }]}>
                    Dica para conversar
                  </Text>
                  <Text style={[styles.bodyText, { color: colors.muted }]}>
                    {goal
                      ? `Converse com ${displayName} sobre quanto falta para alcançar a meta “${goal.title}”.`
                      : `Pergunte a ${displayName} qual meta escolheria para guardar moedas no cofrinho.`}
                  </Text>
                </View>
              </View>
            )
          ) : (
            <View style={styles.sectionContent}>
              <View
                style={[
                  styles.infoCard,
                  { backgroundColor: surfaceColor, borderColor },
                ]}
              >
                <Text style={[styles.cardTitle, { color: colors.text }]}>
                  Dados armazenados
                </Text>
                <Text style={[styles.bodyText, styles.dataBullet, { color: colors.muted }]}>
                  • Nome ou apelido: {displayName}
                </Text>
                <Text style={[styles.bodyText, styles.dataBullet, { color: colors.muted }]}>
                  • Progresso e respostas nas missões
                </Text>
                <Text style={[styles.bodyText, styles.dataBullet, { color: colors.muted }]}>
                  • Metas e saldo de moedas virtuais
                </Text>
                <Text style={[styles.bodyText, styles.dataBullet, { color: colors.muted }]}>
                  • Confirmação de consentimento
                </Text>
              </View>

              <View
                style={[
                  styles.privacyBanner,
                  { backgroundColor: isDark ? '#1F3A2B' : '#E6F5EC' },
                ]}
              >
                <Ionicons
                  name="lock-closed-outline"
                  size={24}
                  color={colors.primary}
                />
                <Text style={[styles.privacyText, { color: colors.primary }]}>
                  Não coletamos localização, fotos, contatos ou dados bancários.
                  Os dados servem apenas à experiência educativa.
                </Text>
              </View>

              <View
                style={[
                  styles.highlightCard,
                  { backgroundColor: isDark ? '#4A3A18' : '#FFF3CD' },
                ]}
              >
                <Ionicons name="shield-checkmark-outline" size={22} color="#9C6B00" />
                <Text style={[styles.highlightText, { color: colors.text }]}>
                  {consentDate
                    ? `Consentimento ativo desde ${consentDate}. Você mantém o controle dos dados.`
                    : 'Consentimento ativo para esta sessão. Você mantém o controle dos dados.'}
                </Text>
              </View>

              <View
                style={[
                  styles.infoCard,
                  { backgroundColor: surfaceColor, borderColor },
                ]}
              >
                <Text style={[styles.cardTitle, { color: colors.text }]}>
                  Dica para conversar
                </Text>
                <Text style={[styles.bodyText, { color: colors.muted }]}>
                  Explique a {displayName} por que proteger dados pessoais e
                  planejar gastos são hábitos importantes.
                </Text>
              </View>

              <Pressable
                accessibilityRole="button"
                onPress={() => router.push('/(responsavel)/consentimento')}
                style={[
                  styles.secondaryButton,
                  { backgroundColor: surfaceColor, borderColor: colors.border },
                ]}
              >
                <Text style={[styles.secondaryButtonText, { color: colors.text }]}>
                  Revisar consentimento
                </Text>
              </Pressable>
              <Pressable
                accessibilityRole="button"
                onPress={() => setRevokeModalVisible(true)}
                style={styles.revokeButton}
              >
                <Text style={styles.revokeButtonText}>
                  Revogar consentimento e excluir dados
                </Text>
              </Pressable>
            </View>
          )}
        </ScrollView>
      </View>

      <ChildBottomBar active="pais" />

      <Modal
        animationType="fade"
        transparent
        visible={revokeModalVisible}
        onRequestClose={() => setRevokeModalVisible(false)}
      >
        <View style={styles.modalBackdrop}>
          <View style={[styles.modalCard, { backgroundColor: surfaceColor }]}>
            <View style={styles.modalIconCircle}>
              <Ionicons name="warning-outline" size={30} color="#D9383A" />
            </View>
            <Text style={[styles.modalTitle, { color: colors.text }]}>
              Revogar consentimento?
            </Text>
            <Text style={[styles.modalDescription, { color: colors.muted }]}>
              Tem certeza? O progresso das missões, moedas, estrelas e metas do
              cofrinho de {displayName} serão apagados.
            </Text>
            <Pressable
              accessibilityRole="button"
              onPress={handleRevokeConsent}
              style={styles.confirmRevokeButton}
            >
              <Text style={styles.confirmRevokeText}>
                Sim, revogar e excluir
              </Text>
            </Pressable>
            <Pressable
              accessibilityRole="button"
              onPress={() => setRevokeModalVisible(false)}
              style={styles.keepDataButton}
            >
              <Text style={[styles.keepDataText, { color: colors.muted }]}>
                Manter dados
              </Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}
