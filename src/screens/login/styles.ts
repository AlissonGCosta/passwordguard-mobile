import { StyleSheet } from 'react-native';
import { lightColors } from '../../theme/colors';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: lightColors.background,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },

  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: lightColors.text,
  },

  subtitle: {
    fontSize: 16,
    color: lightColors.textSecondary,
    marginTop: 8,
  },
});
