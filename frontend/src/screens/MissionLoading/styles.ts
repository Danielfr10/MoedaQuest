import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  container: {
    flex: 1,
    width: '100%',
    maxWidth: 480,
    alignSelf: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
    paddingVertical: 32,
  },
  loadingContent: {
    alignItems: 'center',
    gap: 20,
  },
  workContent: {
    alignItems: 'center',
  },
  iconCircle: {
    width: 104,
    height: 104,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 52,
    marginBottom: 24,
  },
  title: {
    textAlign: 'center',
    fontSize: 26,
    lineHeight: 34,
    fontWeight: '800',
  },
  subtitle: {
    maxWidth: 360,
    textAlign: 'center',
    fontSize: 15,
    lineHeight: 22,
  },
});
