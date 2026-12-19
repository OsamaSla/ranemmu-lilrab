import { ScrollView, Text, View, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { IconButton } from '../../components/IconButton';
import { useGoBack } from '../../hooks/useGoBack';
import { useTheme } from '../../hooks/useTheme';
import { palette, radius, spacing } from '../../theme/tokens';

const arabicLines = [
  'قد فدانى بالصليب · قد هدانى ذا الحبيب',
  'رافعاً حملى الثقيل · ذا حبيبى يا جموع',
];

const latinLines = [
  'Qad fadānī biṣ-ṣalīb · qad hadānī dhā al-ḥabīb',
  'Rāfiʿan ḥamlī ath-thaqīl · dhā ḥabībī yā jumūʿ',
];

const englishLines = [
  'He has redeemed me on the cross · He has guided me, this beloved one',
  'Raising my heavy burden · This beloved one, oh crowds',
];

export default function HymnSlideSampleScreen() {
  const goBack = useGoBack();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const { colors } = useTheme();
  const compact = width < 520;

  const labelStyle = {
    color: '#AEB8CF',
    fontSize: compact ? 9 : 10,
    lineHeight: compact ? 14 : 16,
    letterSpacing: compact ? 0.4 : 1,
    textTransform: 'uppercase' as const,
  };
  const sourceStyle = {
    color: '#F5F2E9',
    fontSize: compact ? 16 : 25,
    lineHeight: compact ? 30 : 42,
    textAlign: 'right' as const,
    writingDirection: 'rtl' as const,
  };
  const latinStyle = {
    color: '#F5F2E9',
    fontSize: compact ? 11 : 17,
    lineHeight: compact ? 17 : 30,
    textAlign: 'left' as const,
  };

  return (
    <View style={{ flex: 1, backgroundColor: palette.readerBg }}>
      <ScrollView
        contentContainerStyle={{
          flexGrow: 1,
          justifyContent: 'center',
          alignItems: 'center',
          paddingTop: insets.top + spacing.md,
          paddingBottom: insets.bottom + spacing.lg,
          paddingHorizontal: spacing.md,
        }}>
        <View style={{ width: '100%', maxWidth: 900 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: spacing.md }}>
            <IconButton
              name="arrow-right"
              label="العودة إلى التطبيق"
              color={palette.readerText}
              onPress={goBack}
            />
            <View style={{ flex: 1, alignItems: 'center', marginRight: 44 }}>
              <Text style={{ ...labelStyle, color: palette.gold }}>نموذج شريحة ترنيمة</Text>
            </View>
          </View>

          <View
            style={{
              backgroundColor: '#080B16',
              borderColor: 'rgba(190,204,235,0.18)',
              borderWidth: 1,
              borderRadius: radius.lg,
              padding: compact ? spacing.md : spacing.xl,
              minHeight: compact ? undefined : 620,
              justifyContent: compact ? 'flex-start' : 'space-between',
            }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: spacing.sm }}>
              <Text style={labelStyle}>الكتاب الثالث · ترنيمة ٢ · المقطع ١</Text>
              <Text style={{ ...labelStyle, textAlign: 'right' }}>قد فدانى بالصليب</Text>
            </View>

            <View style={{ alignItems: 'center', marginTop: compact ? spacing.lg : spacing.xl }}>
              <Text style={{ ...labelStyle, color: colors.link, textAlign: 'center' }}>
                النص العربي الأصلي
              </Text>
              {arabicLines.map((line, index) => (
                <Text
                  key={`${index}-${line}`}
                  style={{
                    ...sourceStyle,
                    textAlign: 'center',
                    marginTop: index === 0 ? spacing.sm : 2,
                  }}>
                  {line}
                </Text>
              ))}
            </View>

            <View
              style={{
                borderTopWidth: 1,
                borderTopColor: 'rgba(190,204,235,0.18)',
                marginTop: spacing.lg,
                paddingTop: spacing.md,
              }}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: spacing.sm }}>
                <Text style={labelStyle}>كتابة صوتية لاتينية</Text>
                <Text style={{ ...labelStyle, textAlign: 'right' }}>Transliteration</Text>
              </View>
              {latinLines.map((line, index) => (
                <Text key={`${index}-${line}`} style={{ ...latinStyle, marginTop: index === 0 ? spacing.sm : 2 }}>
                  {line}
                </Text>
              ))}
            </View>

            <View
              style={{
                borderTopWidth: 1,
                borderTopColor: 'rgba(190,204,235,0.18)',
                marginTop: spacing.lg,
                paddingTop: spacing.md,
                alignItems: 'center',
              }}>
              <Text style={{ ...labelStyle, color: colors.link, textAlign: 'center' }}>
                الترجمة الإنجليزية في التطبيق · مسودة آلية
              </Text>
              {englishLines.map((line, index) => (
                <Text
                  key={`${index}-${line}`}
                  style={{
                    color: '#F5F2E9',
                    fontSize: compact ? 12 : 15,
                    lineHeight: compact ? 19 : 25,
                    textAlign: 'center',
                    marginTop: index === 0 ? spacing.sm : 2,
                  }}>
                  {line}
                </Text>
              ))}
              <Text
                style={{
                  color: '#AEB8CF',
                  fontSize: compact ? 9 : 11,
                  lineHeight: compact ? 13 : 17,
                  textAlign: 'center',
                  marginTop: spacing.md,
                  maxWidth: 680,
                }}>
                الكتابة اللاتينية للتوضيح الصوتي. الترجمة الإنجليزية هي النص المحفوظ في التطبيق وموسومة بأنها مسودة آلية.
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}
