import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useState } from 'react';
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

export default function PiggyBankScreen() {
  const {
    coins,
    goal,
    savedCoins,
    saveGoal,
    depositAvailableCoins,
    deleteGoal,
  } = useTrail();
  const scheme = useColorScheme();
  const colorScheme = scheme === 'dark' ? 'dark' : 'light';
  const colors = tokens.colors[colorScheme];
  const isDark = colorScheme === 'dark';

  const [modalVisible, setModalVisible] = useState(false);
  const [goalTitle, setGoalTitle] = useState('');
  const [targetCoinsInput, setTargetCoinsInput] = useState('');
  const [titleError, setTitleError] = useState('');
  const [targetError, setTargetError] = useState('');
  const [depositMessage, setDepositMessage] = useState('');
  const [goalFeedback, setGoalFeedback] = useState('');
  const [deleteConfirmationVisible, setDeleteConfirmationVisible] = useState(false);

  const openGoalModal = () => {
    setGoalTitle(goal?.title ?? '');
    setTargetCoinsInput(goal ? String(goal.targetCoins) : '');
    setTitleError('');
    setTargetError('');
    setDeleteConfirmationVisible(false);
    setModalVisible(true);
  };

  const closeGoalModal = () => {
    setModalVisible(false);
    setTitleError('');
    setTargetError('');
    setDeleteConfirmationVisible(false);
  };

  const handleSaveGoal = () => {
    const trimmedTitle = goalTitle.trim();
    const targetCoins = Number(targetCoinsInput);
    const hasTitle = trimmedTitle.length > 0;
    const hasValidTarget = Number.isInteger(targetCoins) && targetCoins > 0;

    setTitleError(hasTitle ? '' : 'Digite um nome para sua meta.');
    setTargetError(
      hasValidTarget ? '' : 'Informe uma quantidade inteira de moedas maior que zero.'
    );

    if (!hasTitle || !hasValidTarget) {
      return;
    }

    saveGoal(trimmedTitle, targetCoins);
    setDepositMessage('');
    setGoalFeedback('');
    closeGoalModal();
  };

  const handleDeleteGoal = () => {
    deleteGoal();
    setGoalTitle('');
    setTargetCoinsInput('');
    setTitleError('');
    setTargetError('');
    setDepositMessage('');
    setDeleteConfirmationVisible(false);
    setModalVisible(false);
    setGoalFeedback('Meta apagada.');
  };

  const handleDeposit = () => {
    const depositedCoins = depositAvailableCoins();
    setDepositMessage(
      depositedCoins > 0
        ? `Você guardou ${depositedCoins} moedas no cofrinho!`
        : 'No momento, não há moedas novas disponíveis na trilha.'
    );
  };

  const percentage = goal
    ? Math.min(100, Math.round((savedCoins / goal.targetCoins) * 100))
    : 0;
  const remainingCoins = goal ? Math.max(0, goal.targetCoins - savedCoins) : 0;
  const surfaceColor = isDark ? '#261F19' : '#FFFFFF';
  const inputColor = isDark ? '#261F19' : '#FFFFFF';
  const borderColor = isDark ? '#574B40' : '#D9CFC3';

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]}>
      <View style={styles.page}>
        <View style={styles.header}>
          <Text style={[styles.headerTitle, { color: colors.text }]}>
            Cofrinho Virtual
          </Text>
          <Text style={[styles.headerSubtitle, { color: colors.muted }]}>
            Transforme moedas em planos.
          </Text>
        </View>

        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={[
            styles.scrollContent,
            !goal && styles.emptyScrollContent,
          ]}
          showsVerticalScrollIndicator={false}
        >
          {!goal ? (
            <View style={styles.emptyState}>
              <View
                style={[
                  styles.emptyIconCircle,
                  { backgroundColor: isDark ? '#4A3A18' : '#FFF3CD' },
                ]}
              >
                <MaterialCommunityIcons
                  name="piggy-bank-outline"
                  size={42}
                  color="#7A5200"
                />
              </View>
              <Text style={[styles.emptyTitle, { color: colors.text }]}>
                Seu cofrinho está esperando
              </Text>
              <Text style={[styles.emptyDescription, { color: colors.muted }]}>
                Crie uma meta e escolha quantas moedas quer guardar.
              </Text>
              <Pressable
                accessibilityRole="button"
                onPress={openGoalModal}
                style={[styles.primaryButton, styles.emptyButton]}
              >
                <Text style={[styles.primaryButtonText, { color: colors.buttonText }]}>
                  Criar minha primeira meta
                </Text>
              </Pressable>
            </View>
          ) : (
            <View style={styles.goalContent}>
              <View
                style={[
                  styles.goalCard,
                  {
                    backgroundColor: surfaceColor,
                    borderColor: isDark ? '#382F27' : '#F0E8DE',
                  },
                ]}
              >
                <View style={styles.goalHeader}>
                  <View style={styles.goalHeading}>
                    <Text style={[styles.eyebrow, { color: colors.primary }]}>
                      MINHA META
                    </Text>
                    <Text style={[styles.goalTitle, { color: colors.text }]}>
                      {goal.title}
                    </Text>
                  </View>
                  <Pressable
                    accessibilityLabel="Editar meta"
                    accessibilityRole="button"
                    onPress={openGoalModal}
                    style={[
                      styles.editIconButton,
                      { backgroundColor: isDark ? 'rgba(255, 180, 0, 0.2)' : '#FFF3CD' },
                    ]}
                  >
                    <Ionicons name="pencil-outline" size={20} color="#7A5200" />
                  </Pressable>
                </View>

                <View style={styles.progressLabels}>
                  <Text style={[styles.progressText, { color: colors.muted }]}>
                    {savedCoins} de {goal.targetCoins} moedas
                  </Text>
                  <Text style={[styles.percentage, { color: colors.primary }]}>
                    {percentage}%
                  </Text>
                </View>
                <View
                  style={[
                    styles.progressTrack,
                    { backgroundColor: isDark ? '#443A31' : '#E9E2D9' },
                  ]}
                >
                  <View
                    style={[
                      styles.progressFill,
                      { width: `${percentage}%` },
                    ]}
                  />
                </View>
                <Text style={[styles.goalHint, { color: colors.muted }]}>
                  {savedCoins < goal.targetCoins
                    ? `Faltam ${remainingCoins} moedas. Continue completando missões!`
                    : 'Parabéns! Você alcançou sua meta!'}
                </Text>
              </View>

              <View
                style={[
                  styles.tipBanner,
                  { backgroundColor: isDark ? '#1F3A2B' : '#E6F5EC' },
                ]}
              >
                <Ionicons name="bulb-outline" size={22} color={colors.primary} />
                <Text
                  style={[
                    styles.tipText,
                    { color: isDark ? colors.primary : '#1F6B45' },
                  ]}
                >
                  Guardar um pouco de cada vez torna metas grandes mais possíveis.
                </Text>
              </View>

              <Pressable
                accessibilityRole="button"
                onPress={handleDeposit}
                style={[styles.primaryButton, styles.actionButton]}
              >
                <Text style={[styles.primaryButtonText, { color: colors.buttonText }]}>
                  Guardar moedas
                </Text>
              </Pressable>
              <Text
                accessibilityLiveRegion="polite"
                style={[styles.depositMessage, { color: colors.muted }]}
              >
                {depositMessage || `Moedas disponíveis na trilha: ${coins}`}
              </Text>
              <Pressable
                accessibilityRole="button"
                onPress={openGoalModal}
                style={[
                  styles.secondaryButton,
                  { backgroundColor: surfaceColor, borderColor },
                ]}
              >
                <Text style={[styles.secondaryButtonText, { color: colors.text }]}>
                  Editar meta
                </Text>
              </Pressable>
            </View>
          )}
          {!goal && goalFeedback ? (
            <Text
              accessibilityLiveRegion="polite"
              style={[styles.goalFeedback, { color: colors.primary }]}
            >
              {goalFeedback}
            </Text>
          ) : null}
        </ScrollView>
      </View>

      <ChildBottomBar active="cofrinho" />

      <Modal
        animationType="slide"
        transparent
        visible={modalVisible}
        onRequestClose={closeGoalModal}
      >
        <View style={styles.modalBackdrop}>
          <View style={[styles.modalCard, { backgroundColor: surfaceColor }]}>
            <Text style={[styles.modalTitle, { color: colors.text }]}>
              {deleteConfirmationVisible
                ? 'Apagar meta?'
                : goal
                  ? 'Editar meta'
                  : 'Criar uma meta'}
            </Text>
            {deleteConfirmationVisible ? (
              <View style={styles.deleteConfirmation}>
                <Text style={[styles.deleteMessage, { color: colors.text }]}>
                  Tem certeza? As moedas guardadas voltarão para sua trilha.
                </Text>
                <Pressable
                  accessibilityRole="button"
                  onPress={handleDeleteGoal}
                  style={styles.confirmDeleteButton}
                >
                  <Text style={styles.confirmDeleteText}>Sim, apagar meta</Text>
                </Pressable>
                <Pressable
                  accessibilityRole="button"
                  onPress={() => setDeleteConfirmationVisible(false)}
                  style={styles.cancelDeleteButton}
                >
                  <Text style={[styles.cancelButtonText, { color: colors.muted }]}>
                    Manter meta
                  </Text>
                </Pressable>
              </View>
            ) : (
              <>
                <Text style={[styles.inputLabel, { color: colors.text }]}>
                  Nome da meta
                </Text>
                <TextInput
                  accessibilityLabel="Nome da meta"
                  autoCapitalize="sentences"
                  onChangeText={(value) => {
                    setGoalTitle(value);
                    if (value.trim()) setTitleError('');
                  }}
                  placeholder="Ex.: Kit de desenho"
                  placeholderTextColor={colors.muted}
                  style={[
                    styles.input,
                    { backgroundColor: inputColor, borderColor, color: colors.text },
                  ]}
                  value={goalTitle}
                />
                {titleError ? (
                  <Text style={[styles.errorText, { color: colors.error }]}>
                    {titleError}
                  </Text>
                ) : null}

                <Text
                  style={[
                    styles.inputLabel,
                    styles.targetLabel,
                    { color: colors.text },
                  ]}
                >
                  Quantidade de moedas
                </Text>
                <TextInput
                  accessibilityLabel="Quantidade de moedas da meta"
                  keyboardType="number-pad"
                  onChangeText={(value) => {
                    setTargetCoinsInput(value.replace(/\D/g, ''));
                    if (Number(value) > 0) setTargetError('');
                  }}
                  placeholder="Ex.: 100"
                  placeholderTextColor={colors.muted}
                  style={[
                    styles.input,
                    { backgroundColor: inputColor, borderColor, color: colors.text },
                  ]}
                  value={targetCoinsInput}
                />
                {targetError ? (
                  <Text style={[styles.errorText, { color: colors.error }]}>
                    {targetError}
                  </Text>
                ) : null}

                <Pressable
                  accessibilityRole="button"
                  onPress={handleSaveGoal}
                  style={[styles.primaryButton, styles.modalPrimaryButton]}
                >
                  <Text
                    style={[styles.primaryButtonText, { color: colors.buttonText }]}
                  >
                    Salvar meta
                  </Text>
                </Pressable>
                {goal ? (
                  <Pressable
                    accessibilityLabel="Apagar meta"
                    accessibilityRole="button"
                    onPress={() => setDeleteConfirmationVisible(true)}
                    style={styles.deleteGoalButton}
                  >
                    <Ionicons name="trash-outline" size={18} color="#D9383A" />
                    <Text style={styles.deleteGoalText}>Apagar meta</Text>
                  </Pressable>
                ) : null}
              </>
            )}
            {!deleteConfirmationVisible ? (
              <Pressable
                accessibilityRole="button"
                onPress={closeGoalModal}
                style={styles.cancelButton}
              >
                <Text style={[styles.cancelButtonText, { color: colors.muted }]}>
                  Cancelar
                </Text>
              </Pressable>
            ) : null}
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}
