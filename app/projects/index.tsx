import { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { ProjectCard } from '../../components/ProjectCard';
import { projects } from '../../content/projects';
import { theme } from '../../theme';

const GRID_GAP = 20;
const MIN_CARD_WIDTH = 300;

const TAG_LABELS: Record<string, string> = {
  '3dcad': '3D CAD',
  ardunio: 'Arduino',
  esp32: 'ESP32',
  iot: 'IoT',
  kicad: 'KiCad',
  matlab: 'MATLAB',
  ros: 'ROS',
  solidworks: 'SolidWorks',
  stm32: 'STM32',
};

function tagKey(tag: string) {
  return tag.trim().toLowerCase();
}

function tagLabel(key: string) {
  return TAG_LABELS[key] ?? key.charAt(0).toUpperCase() + key.slice(1);
}

function FilterChip({
  label,
  active,
  onPress,
}: {
  label: string;
  active: boolean;
  onPress: () => void;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <Pressable
      onPress={onPress}
      onHoverIn={() => setHovered(true)}
      onHoverOut={() => setHovered(false)}
      accessibilityRole="button"
      accessibilityState={{ selected: active }}
      style={[styles.chip, hovered && !active && styles.chipHovered, active && styles.chipActive]}
    >
      <Text style={[styles.chipText, active && styles.chipTextActive]}>{label}</Text>
    </Pressable>
  );
}

export default function ProjectsPage() {
  const { width: windowWidth } = useWindowDimensions();
  const [gridWidth, setGridWidth] = useState(0);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [allowMultiple, setAllowMultiple] = useState(false);
  // Fall back to the window width until the grid reports its layout.
  const availableWidth =
    gridWidth || windowWidth - (windowWidth < 900 ? 0 : theme.sidebarWidth) - 48;

  const filters = useMemo(() => {
    const keys = new Set<string>();
    for (const project of projects) {
      for (const tag of project.tags) keys.add(tagKey(tag));
    }
    return [...keys].sort((a, b) => tagLabel(a).localeCompare(tagLabel(b)));
  }, []);

  const visibleProjects = useMemo(() => {
    if (selectedTags.length === 0) return projects;
    return projects.filter((project) => {
      const keys = new Set(project.tags.map(tagKey));
      return selectedTags.every((tag) => keys.has(tag));
    });
  }, [selectedTags]);

  // Compute a fixed column width so every card is exactly the same size,
  // including the last row.
  const columns = Math.max(1, Math.floor((availableWidth + GRID_GAP) / (MIN_CARD_WIDTH + GRID_GAP)));
  const cardWidth = (availableWidth - GRID_GAP * (columns - 1)) / columns;

  function toggleTag(tag: string) {
    setSelectedTags((current) => {
      if (!allowMultiple) return current.includes(tag) ? [] : [tag];
      return current.includes(tag) ? current.filter((item) => item !== tag) : [...current, tag];
    });
  }

  function toggleMultiple() {
    setAllowMultiple((current) => {
      const next = !current;
      if (!next) setSelectedTags((tags) => tags.slice(-1));
      return next;
    });
  }

  return (
    <ScrollView contentContainerStyle={styles.scroll}>
      <View style={styles.page}>
        <Text style={styles.title}>Projects</Text>
        <Text style={styles.subtitle}>
          Robotics, embedded systems, and hardware projects across air, land, and sea.
        </Text>
        <View style={styles.filterHeader}>
          <Text style={styles.filterHint}>
            {allowMultiple ? 'Showing projects with every selected tag.' : 'Select one tag at a time.'}
          </Text>
          <FilterChip label="Select multiple" active={allowMultiple} onPress={toggleMultiple} />
        </View>
        <View style={styles.filters}>
          <FilterChip label="All" active={selectedTags.length === 0} onPress={() => setSelectedTags([])} />
          {filters.map((tag) => (
            <FilterChip
              key={tag}
              label={tagLabel(tag)}
              active={selectedTags.includes(tag)}
              onPress={() => toggleTag(tag)}
            />
          ))}
        </View>
        <View
          style={styles.grid}
          onLayout={(e) => setGridWidth(e.nativeEvent.layout.width)}
        >
          {availableWidth > 0 &&
            visibleProjects.map((project) => (
              <View key={project.slug} style={{ width: cardWidth }}>
                <ProjectCard project={project} />
              </View>
            ))}
        </View>
        {visibleProjects.length === 0 && (
          <Text style={styles.empty}>No projects match those filters.</Text>
        )}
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
    maxWidth: theme.contentMaxWidth + 200,
    gap: 12,
  },
  title: {
    color: theme.colors.text,
    fontSize: 34,
    fontWeight: '800',
  },
  subtitle: {
    color: theme.colors.textMuted,
    fontSize: 16,
  },
  filterHeader: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: 12,
  },
  filterHint: {
    color: theme.colors.textMuted,
    fontSize: 14,
  },
  filters: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 8,
  },
  chip: {
    borderWidth: 1,
    borderColor: theme.colors.border,
    backgroundColor: theme.colors.surface,
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 6,
    cursor: 'pointer',
  },
  chipHovered: {
    backgroundColor: theme.colors.surfaceHover,
    borderColor: theme.colors.textMuted,
  },
  chipActive: {
    backgroundColor: theme.colors.accentSoft,
    borderColor: theme.colors.accent,
  },
  chipText: {
    color: theme.colors.textMuted,
    fontSize: 14,
    fontWeight: '600',
  },
  chipTextActive: {
    color: theme.colors.accent,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 20,
  },
  empty: {
    color: theme.colors.textMuted,
    fontSize: 16,
  },
});
