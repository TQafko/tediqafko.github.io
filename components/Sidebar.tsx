import { Link, usePathname } from 'expo-router';
import { useEffect, useState } from 'react';
import { Image, Linking, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { projects } from '../content/projects';
import { theme } from '../theme';

const SOCIAL_LINKS = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/tediqafko' },
  { label: 'GitHub', href: 'https://github.com/TQafko' },
] as const;

function openExternal(url: string) {
  if (Platform.OS === 'web') {
    window.open(url, '_blank', 'noopener,noreferrer');
    return;
  }
  void Linking.openURL(url);
}

function SocialLink({ href, label }: { href: string; label: string }) {
  const [hovered, setHovered] = useState(false);

  return (
    <Pressable
      accessibilityRole="link"
      accessibilityLabel={label}
      onPress={() => openExternal(href)}
      onHoverIn={() => setHovered(true)}
      onHoverOut={() => setHovered(false)}
      style={[styles.socialLink, hovered && styles.socialLinkHovered]}
    >
      <Text style={[styles.socialText, hovered && styles.socialTextHovered]}>{label}</Text>
    </Pressable>
  );
}

interface Props {
  onNavigate?: () => void;
}

interface NavItemProps {
  href: string;
  label: string;
  active: boolean;
  nested?: boolean;
  onNavigate?: () => void;
}

function NavItem({ href, label, active, nested, onNavigate }: NavItemProps) {
  const [hovered, setHovered] = useState(false);

  // Visual styles live on the inner View: expo-router's `Link asChild`
  // drops the style prop of its direct child.
  return (
    <Link href={href} asChild>
      <Pressable
        onPress={onNavigate}
        onHoverIn={() => setHovered(true)}
        onHoverOut={() => setHovered(false)}
      >
        <View
          style={[
            styles.navItem,
            nested && styles.navItemNested,
            hovered && !active && styles.navItemHovered,
            active && styles.navItemActive,
          ]}
        >
          <View style={[styles.marker, active && styles.markerActive, hovered && !active && styles.markerHover]} />
          <Text
            style={[
              styles.navText,
              nested && styles.navTextNested,
              hovered && !active && styles.navTextHovered,
              active && styles.navTextActive,
            ]}
          >
            {label}
          </Text>
        </View>
      </Pressable>
    </Link>
  );
}

/** Sidebar with page links and a collapsible project list. */
export function Sidebar({ onNavigate }: Props) {
  const pathname = usePathname();
  const onProject = pathname.startsWith('/projects/');
  const [projectsOpen, setProjectsOpen] = useState(onProject);
  const [projectsHovered, setProjectsHovered] = useState(false);
  const [toggleHovered, setToggleHovered] = useState(false);

  useEffect(() => {
    if (onProject) setProjectsOpen(true);
  }, [onProject]);

  return (
    <View style={styles.sidebar}>
      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent}>
        <Link href="/" asChild>
          <Pressable onPress={onNavigate}>
            <View style={styles.brand}>
              <Image source={require('../assets/img/logo_tedi.jpg')} style={styles.brandLogo} />
              <Text style={styles.brandName}>Portfolio</Text>
            </View>
          </Pressable>
        </Link>

        <NavItem href="/" label="Home" active={pathname === '/'} onNavigate={onNavigate} />
        <NavItem href="/about" label="About Me" active={pathname === '/about'} onNavigate={onNavigate} />
        <View style={styles.projectsRow}>
          <View style={styles.projectsLink}>
            <Link href="/projects" asChild>
              <Pressable
                onPress={() => setProjectsOpen(true)}
                onHoverIn={() => setProjectsHovered(true)}
                onHoverOut={() => setProjectsHovered(false)}
              >
                <View
                  style={[
                    styles.navItem,
                    styles.projectsNavItem,
                    projectsHovered && pathname !== '/projects' && styles.navItemHovered,
                    pathname === '/projects' && styles.navItemActive,
                  ]}
                >
                  <View
                    style={[
                      styles.marker,
                      pathname === '/projects' && styles.markerActive,
                      projectsHovered && pathname !== '/projects' && styles.markerHover,
                    ]}
                  />
                  <Text
                    style={[
                      styles.navText,
                      projectsHovered && pathname !== '/projects' && styles.navTextHovered,
                      pathname === '/projects' && styles.navTextActive,
                    ]}
                  >
                    Projects
                  </Text>
                </View>
              </Pressable>
            </Link>
          </View>
          <Pressable
            onPress={() => setProjectsOpen((open) => !open)}
            onHoverIn={() => setToggleHovered(true)}
            onHoverOut={() => setToggleHovered(false)}
            accessibilityRole="button"
            accessibilityLabel={projectsOpen ? 'Hide project list' : 'Show project list'}
            style={[styles.toggle, toggleHovered && styles.toggleHovered]}
          >
            <Text style={[styles.chevron, projectsOpen && styles.chevronOpen]}>›</Text>
          </Pressable>
        </View>

        {projectsOpen &&
          projects.map((project) => (
            <NavItem
              key={project.slug}
              href={`/projects/${project.slug}`}
              label={project.title}
              active={pathname === `/projects/${project.slug}`}
              nested
              onNavigate={onNavigate}
            />
          ))}

        <NavItem href="/research" label="Research" active={pathname === '/research'} onNavigate={onNavigate} />
        <NavItem
          href="/volunteering"
          label="Volunteering"
          active={pathname === '/volunteering'}
          onNavigate={onNavigate}
        />
      </ScrollView>

      <View style={styles.footer}>
        <View style={styles.socialRow}>
          {SOCIAL_LINKS.map((link) => (
            <SocialLink key={link.href} href={link.href} label={link.label} />
          ))}
        </View>
        <Text style={styles.copyright}>© {new Date().getFullYear()} Tedi Qafko</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  sidebar: {
    width: theme.sidebarWidth,
    backgroundColor: theme.colors.surface,
    borderRightWidth: 1,
    borderRightColor: theme.colors.border,
    height: '100%',
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
    gap: 4,
  },
  footer: {
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 16,
    gap: 8,
  },
  socialRow: {
    flexDirection: 'row',
    gap: 8,
  },
  socialLink: {
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 8,
    cursor: 'pointer',
  },
  socialLinkHovered: {
    backgroundColor: theme.colors.surfaceHover,
  },
  socialText: {
    color: theme.colors.text,
    fontSize: 16,
    lineHeight: 22,
    fontWeight: '600',
  },
  socialTextHovered: {
    color: theme.colors.accent,
  },
  copyright: {
    color: theme.colors.textMuted,
    fontSize: 13,
    lineHeight: 18,
    paddingHorizontal: 10,
  },
  brand: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 8,
    paddingHorizontal: 4,
    marginBottom: 16,
    cursor: 'pointer',
  },
  brandLogo: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  brandName: {
    color: theme.colors.text,
    fontSize: 24,
    lineHeight: 30,
    fontWeight: '700',
  },
  navItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingVertical: 11,
    paddingHorizontal: 10,
    borderRadius: 8,
    cursor: 'pointer',
  },
  navItemNested: {
    marginLeft: 18,
    paddingVertical: 8,
  },
  navItemHovered: {
    backgroundColor: theme.colors.surfaceHover,
  },
  navItemActive: {
    backgroundColor: theme.colors.accentSoft,
  },
  marker: {
    width: 3,
    height: 18,
    borderRadius: 2,
    backgroundColor: 'transparent',
  },
  markerHover: {
    backgroundColor: theme.colors.textMuted,
  },
  markerActive: {
    backgroundColor: theme.colors.accent,
  },
  navText: {
    color: theme.colors.text,
    fontSize: 18,
    lineHeight: 24,
    fontWeight: '500',
    flexShrink: 1,
  },
  navTextNested: {
    color: theme.colors.textMuted,
    fontSize: 16,
    lineHeight: 22,
    fontWeight: '500',
  },
  navTextHovered: {
    color: theme.colors.text,
    fontWeight: '600',
  },
  navTextActive: {
    color: theme.colors.accent,
    fontWeight: '700',
  },
  projectsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  projectsLink: {
    flex: 1,
  },
  projectsNavItem: {
    flex: 1,
  },
  toggle: {
    width: 36,
    height: 36,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
  },
  toggleHovered: {
    backgroundColor: theme.colors.surfaceHover,
  },
  chevron: {
    color: theme.colors.text,
    fontSize: 24,
    lineHeight: 26,
    fontWeight: '600',
  },
  chevronOpen: {
    transform: [{ rotate: '90deg' }],
  },
});
