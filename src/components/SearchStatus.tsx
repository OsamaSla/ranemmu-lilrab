import { View } from 'react-native';
import { AppText } from './AppText';
import { TextButton } from './TextButton';
import { useT } from '../hooks/useT';
import { useTheme } from '../hooks/useTheme';
import { spacing } from '../theme/tokens';

export function SearchStatus({ loading, failed, onRetry }: {
  loading: boolean;
  failed: boolean;
  onRetry: () => void;
}) {
  const { t } = useT();
  const { colors } = useTheme();
  if (!loading && !failed) return null;
  return (
    <View style={{ padding: spacing.md, gap: spacing.sm }}>
      <AppText accessibilityLiveRegion="polite" variant="caption" color={colors.textMuted} center>
        {t(failed ? 'ui.searchFailed' : 'search.lyricsLoading')}
      </AppText>
      {failed ? <TextButton label={t('ui.retry')} onPress={onRetry} /> : null}
    </View>
  );
}
