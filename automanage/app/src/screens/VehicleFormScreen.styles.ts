import { StyleSheet } from 'react-native';
import { theme } from '../theme';

export const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: theme.colors.background,
    flexGrow: 1,
  },
  input: {
    backgroundColor: theme.colors.card,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.md,
    padding: 14,
    fontSize: 16,
    marginBottom: 6,
  },
  errorText: {
    color: theme.colors.error,
    fontSize: 12,
    marginBottom: 12,
    marginLeft: 4,
  },
  buttonContainer: {
    marginTop: 20,
    borderRadius: theme.radius.md,
    overflow: 'hidden',
  },
});
