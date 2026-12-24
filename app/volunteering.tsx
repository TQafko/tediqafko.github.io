import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import { volunteering } from '../content/volunteering';
import { theme } from '../theme';

export default function VolunteeringPage() {
  const entries = [...volunteering].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <ScrollView contentContainerStyle={styles.scroll}>
      <View style={styles.page}>
        <Text style={styles.title}>Volunteering</Text>
        {entries.map((entry, index) => (
          <View key={`${entry.date}-${entry.title}`}>
            {index > 0 && <View style={styles.divider} />}
            <View style={styles.entry}>
              <View style={styles.logoFrame}>
                <Image
                  source={entry.logo}
                  style={styles.logo}
                  resizeMode="cover"
                  accessibilityLabel={`${entry.organization} logo`}
                />
              </View>
              <View style={styles.copy}>
                <Text style={styles.heading}>
                  {entry.title}
                  <Text style={styles.headingMuted}>{`  ·  ${entry.organization}`}</Text>
                </Text>
                <Text style={styles.period}>{entry.period}</Text>
                <Text style={styles.paragraph}>{entry.description}</Text>
              </View>
            </View>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    padding: 24,
    alignItems: 'center',
  },
  page: {
    width: '100%',
    maxWidth: theme.contentMaxWidth,
  },
  title: {
    color: theme.colors.text,
    fontSize: 34,
    fontWeight: '800',
    marginBottom: 20,
  },
  entry: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 16,
    paddingVertical: 8,
  },
  logoFrame: {
    width: 72,
    height: 72,
    borderRadius: 6,
    overflow: 'hidden',
    backgroundColor: theme.colors.background,
  },
  logo: {
    width: '100%',
    height: '100%',
  },
  copy: {
    flex: 1,
    gap: 6,
  },
  heading: {
    color: theme.colors.text,
    fontSize: 18,
    fontWeight: '700',
    lineHeight: 26,
  },
  headingMuted: {
    color: theme.colors.textMuted,
    fontWeight: '500',
  },
  period: {
    color: theme.colors.accent,
    fontSize: 14,
    fontWeight: '600',
  },
  paragraph: {
    color: theme.colors.textMuted,
    fontSize: 16,
    lineHeight: 26,
  },
  divider: {
    height: 1,
    backgroundColor: theme.colors.border,
    marginVertical: 18,
  },
});
