import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useRef, useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { missions as missionCatalog } from '@/data/missions';
import { useTrail } from '@/contexts/TrailContext';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { tokens } from '@/theme/tokens';
import { styles } from './styles';

type CompletionResult = {
  coinsEarned: number;
  alreadyCompleted: boolean;
};

function firstParam(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

export default function MissionChallengeScreen() {
  const params = useLocalSearchParams<{
    missionId?: string;
    missionTitle?: string;
  }>();
  const missionId = firstParam(params.missionId) ?? '';
  const router = useRouter();
  const { childName, missions: trailMissions, completeMission } = useTrail();
  const scheme = useColorScheme();
  const colorScheme = scheme === 'dark' ? 'dark' : 'light';
  const colors = tokens.colors[colorScheme];
  const isDark = colorScheme === 'dark';

  const mission = missionCatalog.find((item) => item.id === missionId);
  const missionProgress = trailMissions.find((item) => item.id === missionId);
  const isUnavailable = !mission || !missionProgress || missionProgress.status === 'locked';
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [answerState, setAnswerState] = useState<'neutral' | 'correct' | 'wrong'>(
    'neutral'
  );
  const [isComplete, setIsComplete] = useState(false);
  const [completionResult, setCompletionResult] =
    useState<CompletionResult | null>(null);
  const completionCalled = useRef(false);

  const currentQuestion = mission?.questions[currentQuestionIndex];
  const questionPercentage = Math.round(((currentQuestionIndex + 1) / 3) * 100);
  const displayName = childName.trim() || 'Explorador';
  const surfaceColor = isDark ? '#261F19' : '#FFFFFF';
  const borderColor = isDark ? '#574B40' : '#E5DBD0';

  const handleConfirmAnswer = () => {
    if (!currentQuestion || selectedOption === null || answerState !== 'neutral') {
      return;
    }

    setAnswerState(
      selectedOption === currentQuestion.correctIndex ? 'correct' : 'wrong'
    );
  };

  const handleRetry = () => {
    setSelectedOption(null);
    setAnswerState('neutral');
  };

  const handleContinue = () => {
    if (!mission || answerState !== 'correct') {
      return;
    }

    if (currentQuestionIndex < mission.questions.length - 1) {
      setCurrentQuestionIndex((index) => index + 1);
      setSelectedOption(null);
      setAnswerState('neutral');
      return;
    }

    if (!completionCalled.current) {
      const result = completeMission(mission.id);
      setCompletionResult(result);
      completionCalled.current = true;
    }
    setIsComplete(true);
  };

  if (isUnavailable || !mission || !missionProgress) {
    return (
      <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]}>
        <View style={styles.unavailableContainer}>
          <Text style={[styles.unavailableTitle, { color: colors.text }]}>
            Missão indisponível
          </Text>
          <Text style={[styles.unavailableText, { color: colors.muted }]}>
            Esta missão ainda não foi liberada na sua trilha.
          </Text>
          <Pressable
            accessibilityRole="button"
            onPress={() => router.replace('/trilha')}
            style={styles.primaryButton}
          >
            <Text style={styles.primaryButtonText}>Voltar para a trilha</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  if (isComplete) {
    return (
      <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]}>
        <ScrollView
          contentContainerStyle={styles.completionScrollContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.completionContent}>
            <View style={styles.starRow} accessibilityLabel="Três estrelas">
              {[0, 1, 2].map((star) => (
                <Ionicons key={star} name="star" size={30} color="#FFB400" />
              ))}
            </View>
            <View
              style={[
                styles.completionLeafCircle,
                { backgroundColor: isDark ? '#1F3A2B' : '#E6F5EC' },
              ]}
            >
              <Ionicons name="leaf-outline" size={46} color={colors.primary} />
            </View>
            <Text style={[styles.completionTitle, { color: colors.text }]}>
              Missão concluída!
            </Text>
            <Text style={[styles.completionMessage, { color: colors.primary }]}>
              Mandou bem, {displayName}! {mission.completionMessage}
            </Text>

            <View
              style={[
                styles.rewardCard,
                { backgroundColor: isDark ? '#4A3A18' : '#FFF3CD' },
              ]}
            >
              <View style={styles.rewardColumn}>
                <Ionicons name="cash-outline" size={26} color="#7A5200" />
                <Text style={styles.rewardAmount}>
                  {completionResult?.alreadyCompleted
                    ? 'Treino'
                    : `+${completionResult?.coinsEarned ?? mission.rewardCoins}`}
                </Text>
                {!completionResult?.alreadyCompleted ? (
                  <Text style={styles.rewardLabel}>moedas</Text>
                ) : null}
              </View>
              <View style={styles.rewardDivider} />
              <View style={styles.rewardColumn}>
                <Ionicons name="star" size={26} color="#FFB400" />
                <Text style={styles.rewardAmount}>
                  +{mission.rewardStars}
                </Text>
                <Text style={styles.rewardLabel}>
                  {mission.rewardStars === 1 ? 'estrela' : 'estrelas'}
                </Text>
              </View>
            </View>

            <View
              style={[
                styles.badgePill,
                { backgroundColor: isDark ? '#1F3A2B' : '#E6F5EC' },
              ]}
            >
              <Ionicons name="ribbon-outline" size={20} color={colors.primary} />
              <Text style={[styles.badgeText, { color: colors.primary }]}>
                Badge: {mission.badgeTitle}
              </Text>
            </View>

            <Pressable
              accessibilityRole="button"
              onPress={() => router.replace('/trilha')}
              style={styles.primaryButton}
            >
              <Text style={styles.primaryButtonText}>Voltar para a trilha</Text>
            </Pressable>
          </View>
        </ScrollView>
      </SafeAreaView>
    );
  }

  if (!currentQuestion) {
    return null;
  }

  const answerIsCorrect = answerState === 'correct';
  const answerIsWrong = answerState === 'wrong';

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]}>
      <ScrollView
        contentContainerStyle={styles.questionScrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.questionContent}>
          <View style={styles.topRow}>
            <Pressable
              accessibilityRole="button"
              onPress={() => router.replace('/trilha')}
              style={styles.backButton}
            >
              <Text style={styles.backButtonText}>‹ Voltar</Text>
            </Pressable>
            <Text style={[styles.questionCounter, { color: colors.muted }]}>
              {currentQuestionIndex + 1} DE {mission.questions.length}
            </Text>
          </View>

          <View style={styles.missionProgressHeader}>
            <Text style={[styles.missionHeaderTitle, { color: colors.text }]}>
              {mission.title}
            </Text>
            <Text style={styles.questionPercentage}>{questionPercentage}%</Text>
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
                { width: `${questionPercentage}%` },
              ]}
            />
          </View>

          <View
            style={[
              styles.questionLeafCircle,
              { backgroundColor: isDark ? '#1F3A2B' : '#E6F5EC' },
            ]}
          >
            <Ionicons name="leaf-outline" size={36} color={colors.primary} />
          </View>
          <Text style={[styles.questionPrompt, { color: colors.text }]}>
            {currentQuestion.prompt}
          </Text>

          <View style={styles.optionsList} accessibilityRole="radiogroup">
            {currentQuestion.options.map((option, index) => {
              const isSelected = selectedOption === index;
              const optionStyle =
                isSelected && answerIsCorrect
                  ? styles.correctOption
                  : isSelected && answerIsWrong
                    ? styles.wrongOption
                    : {
                        backgroundColor: surfaceColor,
                        borderColor,
                      };

              return (
                <Pressable
                  key={`${currentQuestion.id}-${index}`}
                  accessibilityRole="radio"
                  accessibilityState={{
                    selected: isSelected,
                    disabled: answerState !== 'neutral',
                  }}
                  disabled={answerState !== 'neutral'}
                  onPress={() => setSelectedOption(index)}
                  style={[styles.optionCard, optionStyle]}
                >
                  <View
                    style={[
                      styles.radioOuter,
                      isSelected && answerIsCorrect && styles.radioCorrect,
                      isSelected && answerIsWrong && styles.radioWrong,
                      isSelected && answerState === 'neutral' && styles.radioSelected,
                    ]}
                  >
                    {isSelected ? <View style={styles.radioInner} /> : null}
                  </View>
                  <Text style={[styles.optionText, { color: colors.text }]}>
                    {option}
                  </Text>
                </Pressable>
              );
            })}
          </View>

          {answerIsCorrect ? (
            <View
              accessibilityLiveRegion="polite"
              style={[
                styles.feedbackCard,
                { backgroundColor: isDark ? '#1F3A2B' : '#E6F5EC' },
              ]}
            >
              <Ionicons name="checkmark-circle" size={24} color="#38A169" />
              <View style={styles.feedbackTextContainer}>
                <Text style={[styles.feedbackTitle, { color: colors.primary }]}>
                ✓ {currentQuestion.correctFeedback}
                </Text>
                <Text style={[styles.feedbackSubtitle, { color: colors.muted }]}>
                  Você ganhou 10 moedas! Continue mandando bem.
                </Text>
              </View>
            </View>
          ) : null}

          {answerIsWrong ? (
            <View
              accessibilityLiveRegion="polite"
              style={[
                styles.feedbackCard,
                { backgroundColor: isDark ? '#4A2D29' : '#FDECE8' },
              ]}
            >
              <Ionicons name="refresh-circle-outline" size={24} color="#E05A47" />
              <View style={styles.feedbackTextContainer}>
                <Text style={styles.wrongFeedbackTitle}>
                ↻ Quase! Errar também faz parte de aprender.
                </Text>
                <Text style={[styles.feedbackSubtitle, { color: colors.text }]}>
                  {currentQuestion.wrongHint}
                </Text>
              </View>
            </View>
          ) : null}

          {answerIsCorrect ? (
            <Pressable
              accessibilityRole="button"
              onPress={handleContinue}
              style={styles.primaryButton}
            >
              <Text style={styles.primaryButtonText}>
                {currentQuestionIndex === mission.questions.length - 1
                  ? 'Concluir missão'
                  : 'Próxima pergunta'}
              </Text>
            </Pressable>
          ) : answerIsWrong ? (
            <Pressable
              accessibilityRole="button"
              onPress={handleRetry}
              style={styles.retryButton}
            >
              <Text style={styles.retryButtonText}>Tentar novamente</Text>
            </Pressable>
          ) : (
            <Pressable
              accessibilityRole="button"
              accessibilityState={{ disabled: selectedOption === null }}
              disabled={selectedOption === null}
              onPress={handleConfirmAnswer}
              style={[
                styles.primaryButton,
                selectedOption === null && styles.disabledButton,
              ]}
            >
              <Text style={styles.primaryButtonText}>Confirmar resposta</Text>
            </Pressable>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
