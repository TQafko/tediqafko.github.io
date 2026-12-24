import { Image } from 'expo-image';
import { Link } from 'expo-router';
import { useState } from 'react';
import {
  ImageSourcePropType,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { Emphasis } from '../components/Emphasis';
import { StarField } from '../components/StarField';
import { projects } from '../content/projects';
import { theme } from '../theme';

const LINKS = [
  { href: '/about', label: 'About Me' },
  { href: '/projects', label: 'Projects' },
  { href: '/research', label: 'Research' },
] as const;

const FOCUS = [
  'Signal processing',
  'Space applications',
  'Robotics',
  'Embedded systems',
  'Embedded software engineering',
];

const SELECTED_SLUGS = ['rov-2024', 'nanosatellite', 'object-tracking-sphere'];

function TextLink({ href, label }: { href: string; label: string }) {
  const [hovered, setHovered] = useState(false);
  return (
    <Link href={href} asChild>
      <Pressable onHoverIn={() => setHovered(true)} onHoverOut={() => setHovered(false)}>
        <Text style={[styles.link, hovered && styles.linkHovered]}>{label}</Text>
      </Pressable>
    </Link>
  );
}

function WorkItem({
  href,
  title,
  description,
  image,
  imageHeight,
}: {
  href: string;
  title: string;
  description: string;
  image: ImageSourcePropType;
  imageHeight: number;
}) {
  const [hovered, setHovered] = useState(false);
  return (
    <Link href={href} asChild>
      <Pressable
        onHoverIn={() => setHovered(true)}
        onHoverOut={() => setHovered(false)}
      >
        <Text style={[styles.workTitle, hovered && styles.linkHovered]}>{title}</Text>
        <Image
          source={image}
          style={[styles.workImage, { height: imageHeight }]}
          contentFit="cover"
          accessibilityLabel={title}
        />
        <Text style={styles.workDescription} numberOfLines={3}>
          {description}
        </Text>
      </Pressable>
    </Link>
  );
}

export default function HomePage() {
  const { width } = useWindowDimensions();
  const stacked = width < 980;
  const selected = SELECTED_SLUGS.map((slug) => projects.find((project) => project.slug === slug)).filter(
    (project) => project != null,
  );

  return (
    <View style={styles.root}>
      <StarField />

      <ScrollView contentContainerStyle={[styles.scroll, stacked && styles.scrollStacked]}>
        <View style={[styles.page, stacked && styles.pageStacked]}>
          <View style={[styles.top, stacked && styles.topStacked]}>
            <View style={[styles.intro, stacked && styles.stackedBlock]}>
              <Text style={styles.name}>Tedi Qafko</Text>
              <View style={styles.rule} />
              <Text style={styles.lead}>
                <Emphasis text="Embedded software engineer" style={styles.emphasis} /> working in
                signal processing at <Emphasis text="MIT Lincoln Laboratory" style={styles.emphasis} />,
                with a focus on space applications.
              </Text>
              <Text style={styles.bio}>
                I studied electrical engineering and am now studying Human-Robot Interaction and
                robotics.
              </Text>
            </View>

            <View style={[styles.focus, stacked && styles.stackedBlock]}>
              <Text style={styles.sectionLabel}>Focus</Text>
              {FOCUS.map((item) => (
                <Text key={item} style={styles.focusItem}>
                  {item}
                </Text>
              ))}
            </View>
          </View>

          <View style={styles.work}>
            <Text style={styles.sectionLabel}>Selected work</Text>
            <View style={[styles.workRow, stacked && styles.workRowStacked]}>
              {selected.map((project) => (
                <View key={project.slug} style={stacked ? styles.stackedBlock : styles.workItem}>
                  <WorkItem
                    href={`/projects/${project.slug}`}
                    title={project.title}
                    description={project.description}
                    image={project.image}
                    imageHeight={stacked ? 76 : 102}
                  />
                </View>
              ))}
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  scroll: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 72,
    paddingVertical: 48,
  },
  scrollStacked: {
    paddingHorizontal: 28,
    paddingVertical: 32,
    justifyContent: 'flex-start',
  },
  page: {
    width: '100%',
    maxWidth: 980,
    gap: 48,
  },
  pageStacked: {
    gap: 36,
  },
  top: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 64,
  },
  topStacked: {
    flexDirection: 'column',
    gap: 36,
  },
  intro: {
    flex: 1.4,
    gap: 16,
    minWidth: 280,
  },
  stackedBlock: {
    flexGrow: 0,
    flexShrink: 0,
    flexBasis: 'auto',
    width: '100%',
    minWidth: 0,
  },
  name: {
    color: theme.colors.text,
    fontSize: 56,
    fontWeight: '700',
    letterSpacing: -0.6,
  },
  rule: {
    width: 56,
    height: 2,
    backgroundColor: theme.colors.accent,
    marginTop: 4,
    marginBottom: 4,
  },
  lead: {
    color: theme.colors.textMuted,
    fontSize: 26,
    lineHeight: 40,
  },
  emphasis: {
    color: theme.colors.text,
    fontWeight: '700',
  },
  bio: {
    color: theme.colors.textMuted,
    fontSize: 20,
    lineHeight: 32,
  },
  links: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 20,
    marginTop: 8,
  },
  link: {
    color: theme.colors.textMuted,
    fontSize: 18,
  },
  linkHovered: {
    color: theme.colors.accent,
  },
  focus: {
    flex: 0.7,
    gap: 10,
    minWidth: 200,
    paddingTop: 8,
  },
  sectionLabel: {
    color: theme.colors.textMuted,
    fontSize: 14,
    fontWeight: '600',
    letterSpacing: 1.1,
    textTransform: 'uppercase',
    marginBottom: 4,
  },
  focusItem: {
    color: theme.colors.text,
    fontSize: 20,
    lineHeight: 32,
  },
  work: {
    gap: 16,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
  },
  workRow: {
    flexDirection: 'row',
    gap: 28,
  },
  workRowStacked: {
    flexDirection: 'column',
    gap: 24,
  },
  workItem: {
    flex: 1,
    gap: 6,
  },
  workTitle: {
    color: theme.colors.text,
    fontSize: 20,
    fontWeight: '600',
  },
  workImage: {
    width: '100%',
    marginTop: 8,
    marginBottom: 8,
    borderRadius: 6,
    backgroundColor: theme.colors.surface,
  },
  workDescription: {
    color: theme.colors.textMuted,
    fontSize: 17,
    lineHeight: 26,
  },
});
