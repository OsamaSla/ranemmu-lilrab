import { ScrollView, Text, View, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { IconButton } from '../../components/IconButton';
import { useGoBack } from '../../hooks/useGoBack';
import { useTheme } from '../../hooks/useTheme';
import { palette, radius, spacing } from '../../theme/tokens';

/**
 * Full-hymn preview using Book 3, hymn 7 ("إله الحب نجانى") from the bundled
 * corpus. The Arabic and English text match the stored record; the Latin lines
 * are a reading aid authored for this slide experiment.
 */
const STANZAS = [
  {
    label: 'القرار',
    refrain: true,
    arabic: [
      'إله الحب نجانى · بموت الصلب أحيانى',
      'بروح القدس يهدينى · يعزينى ويرعانى',
    ],
    latin: [
      'Ilāh al-ḥubbi najjānī · bi-mawti aṣ-ṣalbi aḥyānī',
      'Bi-rūḥi al-qudusi yahdīnī · yuʿazzīnī wa-yarʿānī',
    ],
    english: [
      'God of Love, Rescue Me · By the cross of death, You make me live',
      'Guide me by the Holy Spirit · Comfort me and care for me',
    ],
  },
  {
    label: '١',
    arabic: [
      'فهل ياقوم من حب · نظير ذلك الحب',
      'برغم الشر والبعد · لأجلى مات بالصلب',
    ],
    latin: [
      'Fa-hal yā qawmi min ḥubbin · naẓīru dhālika al-ḥubb',
      'Bi-raghmi ash-sharri wal-buʿd · li-ajlī māta biṣ-ṣalb',
    ],
    english: [
      'Is there love like this love?',
      'Despite evil and distance, He died on the cross for me',
    ],
  },
  {
    label: '٢',
    arabic: [
      'غدا ماضى مستوراً · وصار الإثم مغفوراً',
      'وفاض القلب تسبيحاً · وتهليلاً وتقديراً',
    ],
    latin: [
      'Ghadā māḍī mastūran · wa-ṣāra al-ithmu maghfūran',
      'Wa-fāḍa al-qalbu tasbīḥan · wa-tahlīlan wa-taqdīran',
    ],
    english: [
      'The past is covered and hidden away · Sin is forgiven',
      'The heart overflows with praise · Worship and glorification',
    ],
  },
  {
    label: '٣',
    arabic: [
      'تعالوا واشهدوا الحب · وذوقوا وانظروا الرب',
      'إلى الحياة يدعوكم · فلبوا وافتحوا القلب',
    ],
    latin: [
      'Taʿālaw wa-shhadū al-ḥubb · wa-dhūqū wa-nẓurū ar-Rabb',
      'Ilā al-ḥayāti yadʿūkum · fa-labbū wa-ftaḥū al-qalb',
    ],
    english: [
      'Come and witness love, taste and see the Lord',
      'He calls you to life, respond and open your heart',
    ],
  },
];

const HYMN_TITLE = 'إله الحب نجانى';
const HYMN_META = 'الكتاب الثالث · ترنيمة ٧ · القرار و٣ مقاطع';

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
    fontSize: compact ? 16 : 23,
    lineHeight: compact ? 29 : 38,
    textAlign: 'center' as const,
    writingDirection: 'rtl' as const,
  };
  const latinStyle = {
    color: '#D8DEEA',
    fontSize: compact ? 11 : 15,
    lineHeight: compact ? 17 : 24,
    textAlign: 'center' as const,
    writingDirection: 'ltr' as const,
  };
  const englishStyle = {
    color: '#F5F2E9',
    fontSize: compact ? 12 : 15,
    lineHeight: compact ? 19 : 24,
    textAlign: 'center' as const,
    writingDirection: 'ltr' as const,
  };

  return (
    <View style={{ flex: 1, backgroundColor: palette.readerBg }}>
      <ScrollView
        contentContainerStyle={{
          alignItems: 'center',
          paddingTop: insets.top + spacing.md,
          // The fixed tab bar overlays the ScrollView, so leave room for it.
          paddingBottom: insets.bottom + 96,
          paddingHorizontal: spacing.md,
        }}>
        <View style={{ width: '100%', maxWidth: 760 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: spacing.md }}>
            <IconButton
              name="arrow-right"
              label="العودة إلى التطبيق"
              color={palette.readerText}
              onPress={goBack}
            />
            <View style={{ flex: 1, alignItems: 'center', marginRight: 44 }}>
              <Text style={{ ...labelStyle, color: palette.gold }}>نموذج الترنيمة كاملة</Text>
            </View>
          </View>

          <View
            style={{
              backgroundColor: '#080B16',
              borderColor: 'rgba(190,204,235,0.18)',
              borderWidth: 1,
              borderRadius: radius.lg,
              padding: compact ? spacing.md : spacing.xl,
              marginBottom: spacing.md,
              alignItems: 'center',
            }}>
            <Text style={{ ...labelStyle, color: colors.link, textAlign: 'center' }}>
              {HYMN_META}
            </Text>
            <Text
              style={{
                color: '#F5F2E9',
                fontSize: compact ? 22 : 32,
                lineHeight: compact ? 36 : 48,
                fontWeight: '700',
                textAlign: 'center',
                writingDirection: 'rtl',
                marginTop: spacing.sm,
              }}>
              {HYMN_TITLE}
            </Text>
            <Text style={{ ...labelStyle, textAlign: 'center', marginTop: spacing.sm }}>
              النص العربي + الكتابة اللاتينية + الترجمة الإنجليزية
            </Text>
          </View>

          {STANZAS.map((stanza, stanzaIndex) => (
            <View
              key={`${stanzaIndex}-${stanza.label}`}
              style={{
                backgroundColor: '#080B16',
                borderColor: 'rgba(190,204,235,0.18)',
                borderWidth: 1,
                borderRadius: radius.lg,
                padding: compact ? spacing.md : spacing.xl,
                marginBottom: spacing.md,
              }}>
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: spacing.sm,
                }}>
                <Text
                  style={{
                    ...labelStyle,
                    color: stanza.refrain ? colors.link : '#AEB8CF',
                    fontSize: compact ? 11 : 12,
                    lineHeight: compact ? 17 : 18,
                  }}>
                  {stanza.refrain ? 'القرار' : `المقطع ${stanza.label}`}
                </Text>
                <Text style={{ ...labelStyle, textAlign: 'right' }}>
                  {`${stanzaIndex + 1} / ${STANZAS.length}`}
                </Text>
              </View>

              <View style={{ marginTop: spacing.sm }}>
                {stanza.arabic.map((line, index) => (
                  <Text key={`${index}-${line}`} style={sourceStyle}>
                    {line}
                  </Text>
                ))}
              </View>

              <View
                style={{
                  borderTopWidth: 1,
                  borderTopColor: 'rgba(190,204,235,0.18)',
                  marginTop: spacing.md,
                  paddingTop: spacing.sm,
                }}>
                <Text style={{ ...labelStyle, marginBottom: spacing.xs }}>كتابة صوتية لاتينية</Text>
                {stanza.latin.map((line, index) => (
                  <Text key={`${index}-${line}`} style={latinStyle}>
                    {line}
                  </Text>
                ))}
              </View>

              <View
                style={{
                  borderTopWidth: 1,
                  borderTopColor: 'rgba(190,204,235,0.18)',
                  marginTop: spacing.md,
                  paddingTop: spacing.sm,
                }}>
                <Text style={{ ...labelStyle, color: colors.link, marginBottom: spacing.xs }}>
                  الترجمة الإنجليزية في التطبيق · مسودة آلية
                </Text>
                {stanza.english.map((line, index) => (
                  <Text key={`${index}-${line}`} style={englishStyle}>
                    {line}
                  </Text>
                ))}
              </View>
            </View>
          ))}

          <View
            style={{
              backgroundColor: '#080B16',
              borderColor: 'rgba(190,204,235,0.18)',
              borderWidth: 1,
              borderRadius: radius.lg,
              padding: compact ? spacing.md : spacing.xl,
              alignItems: 'center',
            }}>
            <Text style={{ ...labelStyle, color: colors.link, textAlign: 'center' }}>
              نهاية الترنيمة
            </Text>
            <Text
              style={{
                color: '#AEB8CF',
                fontSize: compact ? 10 : 12,
                lineHeight: compact ? 16 : 19,
                textAlign: 'center',
                marginTop: spacing.sm,
              }}>
              الكتابة اللاتينية للتوضيح الصوتي. النص الإنجليزي هو ترجمة التطبيق المحفوظة وموسومة
              بأنها مسودة آلية.
            </Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}
