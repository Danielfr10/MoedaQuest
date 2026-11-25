import { StyleSheet } from 'react-native';

import { tokens } from '@/theme/tokens';

export const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  page: {
    flex: 1,
    width: '100%',
    maxWidth: 480,
    alignSelf: 'center',
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 16,
  },
  headerTitle: {
    fontSize: 28,
    lineHeight: 34,
    fontWeight: '800',
  },
  headerSubtitle: {
    marginTop: 4,
    fontSize: 15,
    lineHeight: 21,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 120,
  },
  scrollView: {
    flex: 1,
  },
  emptyScrollContent: {
    justifyContent: 'center',
  },
  emptyState: {
    alignItems: 'center',
    paddingBottom: 20,
  },
  emptyIconCircle: {
    width: 88,
    height: 88,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 44,
    marginBottom: 20,
  },
  emptyTitle: {
    textAlign: 'center',
    fontSize: 22,
    lineHeight: 28,
    fontWeight: '800',
  },
  emptyDescription: {
    maxWidth: 340,
    marginTop: 8,
    textAlign: 'center',
    fontSize: 15,
    lineHeight: 22,
  },
  goalFeedback: {
    marginTop: 16,
    textAlign: 'center',
    fontSize: 14,
    fontWeight: '700',
  },
  primaryButton: {
    minHeight: 54,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: tokens.radius.pill,
    backgroundColor: '#FFB400',
    paddingHorizontal: 20,
  },
  emptyButton: {
    width: '100%',
    marginTop: 24,
  },
  primaryButtonText: {
    textAlign: 'center',
    fontSize: 15,
    fontWeight: '800',
  },
  goalContent: {
    gap: 16,
    paddingBottom: 16,
  },
  goalCard: {
    borderWidth: 1,
    borderRadius: 22,
    padding: 18,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 3,
  },
  goalHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: 22,
  },
  goalHeading: {
    flex: 1,
    paddingRight: 12,
  },
  eyebrow: {
    marginBottom: 6,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.8,
  },
  goalTitle: {
    fontSize: 22,
    lineHeight: 28,
    fontWeight: '800',
  },
  editIconButton: {
    width: 42,
    height: 42,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 21,
    backgroundColor: '#FFF3CD',
  },
  progressLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  progressText: {
    fontSize: 13,
    fontWeight: '600',
  },
  percentage: {
    fontSize: 13,
    fontWeight: '800',
  },
  progressTrack: {
    height: 12,
    overflow: 'hidden',
    borderRadius: 6,
  },
  progressFill: {
    height: '100%',
    borderRadius: 6,
    backgroundColor: '#38A169',
  },
  goalHint: {
    marginTop: 12,
    fontSize: 13,
    lineHeight: 19,
  },
  tipBanner: {
    minHeight: 70,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderRadius: 18,
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  tipText: {
    flex: 1,
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '600',
  },
  actionButton: {
    width: '100%',
  },
  depositMessage: {
    marginTop: -8,
    textAlign: 'center',
    fontSize: 13,
    lineHeight: 19,
  },
  secondaryButton: {
    minHeight: 52,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderRadius: tokens.radius.pill,
    paddingHorizontal: 20,
  },
  secondaryButtonText: {
    fontSize: 15,
    fontWeight: '800',
  },
  modalBackdrop: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.48)',
    padding: 20,
  },
  modalCard: {
    width: '100%',
    maxWidth: 440,
    borderRadius: 24,
    padding: 22,
  },
  modalTitle: {
    marginBottom: 20,
    fontSize: 22,
    lineHeight: 28,
    fontWeight: '800',
  },
  inputLabel: {
    marginBottom: 8,
    fontSize: 14,
    fontWeight: '700',
  },
  targetLabel: {
    marginTop: 16,
  },
  input: {
    minHeight: 50,
    borderWidth: 1,
    borderRadius: 14,
    paddingHorizontal: 14,
    fontSize: 15,
  },
  errorText: {
    marginTop: 6,
    fontSize: 12,
    lineHeight: 17,
  },
  modalPrimaryButton: {
    width: '100%',
    marginTop: 24,
  },
  cancelButton: {
    minHeight: 46,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 6,
  },
  cancelButtonText: {
    fontSize: 15,
    fontWeight: '700',
  },
  deleteGoalButton: {
    minHeight: 48,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginTop: 8,
    borderRadius: 14,
  },
  deleteGoalText: {
    color: '#D9383A',
    fontSize: 14,
    fontWeight: '700',
  },
  deleteConfirmation: {
    alignItems: 'center',
  },
  deleteMessage: {
    marginBottom: 20,
    textAlign: 'center',
    fontSize: 15,
    lineHeight: 22,
  },
  confirmDeleteButton: {
    width: '100%',
    minHeight: 52,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: tokens.radius.pill,
    backgroundColor: '#D9383A',
  },
  confirmDeleteText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '800',
  },
  cancelDeleteButton: {
    width: '100%',
    minHeight: 46,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
  },
});
