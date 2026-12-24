import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { theme } from '../theme';

interface SkillGroup {
  label: string;
  items: string[];
}

const SKILL_COLUMNS: { title: string; groups: SkillGroup[] }[] = [
  {
    title: 'Technical',
    groups: [
      {
        label: 'Hardware',
        items: [
          'Soldering SMD & Through-hole',
          'CAD & 3D Modeling',
          'Rapid Prototyping & Design',
        ],
      },
      {
        label: 'Embedded Systems',
        items: [
          'Programming Low-Level Drivers',
          'Protocols: UART, I2C, SPI, JTAG, CAN',
          'Microcontrollers: AVR, ESP32, ARM',
        ],
      },
      {
        label: 'Analysis',
        items: ['Simulation Modeling', 'Signal Processing Techniques'],
      },
      {
        label: 'Lab Test Equipment',
        items: ['VNA', 'Logic Analyzers'],
      },
    ],
  },
  {
    title: 'Software',
    groups: [
      { label: 'Simulation & Analysis', items: ['Simulink', 'ANSYS', 'Multisim', 'LabVIEW'] },
      { label: 'PCB Design', items: ['KiCad', 'Altium'] },
      { label: 'Embedded & FPGA', items: ['STM32CubeIDE', 'Intel Quartus Prime'] },
      { label: 'CAD & 3D', items: ['SolidWorks', 'Fusion 360', 'Blender'] },
      { label: 'Networking', items: ['Wireshark'] },
    ],
  },
  {
    title: 'Programming Languages',
    groups: [
      { label: 'Core', items: ['Python', 'C / C++', 'MATLAB', 'Java'] },
      { label: 'Embedded & Hardware', items: ['RTOS', 'Verilog'] },
      { label: 'Robotics & Vision', items: ['ROS', 'OpenCV'] },
      { label: 'Web & Data', items: ['JavaScript', 'HTML', 'CSS', 'SQL'] },
      {
        label: 'Systems & Tooling',
        items: ['Linux', 'Bash', 'CMake', 'Git', 'Docker', 'TCP'],
      },
      { label: 'Documents & Scripting', items: ['LaTeX', 'VBA'] },
    ],
  },
];

const BIO = [
  "I'm an Electrical Engineer working in Software Engineering, with a multidisciplinary background spanning hardware, software, physics, and mathematics.",
  "My work sits at the intersection of Robotics, Embedded Systems, Signal Processing, and Software Engineering. I’ve designed and built robotic platforms across air, land, and sea, including underwater robots, drones, satellites, and rovers. Along the way, I’ve worked with embedded systems, power electronics, motor control, communication protocols, signal processing, algorithm development, and sensor data.",
  "I enjoy working across the full stack of a system, from hardware and low-level drivers to algorithms, real-time systems, and software. My experience also includes electrical hardware testing, radar emulators, and developing front-end and back-end systems for both slow and real-time applications involving large datasets.",
  "Currently, I’m pursuing an M.S. in Human-Robot Interaction at Tufts University while continuing to explore Machine Learning, AI, Optimization, and Control Theory.",
  "Ultimately, I’m interested in building intelligent systems where hardware, software, and algorithms come together to solve real-world problems.",
];

// Non-breaking spaces so "C / C++" never splits across lines.
function keepSlashesTogether(text: string) {
  return text.replace(/ \/ /g, '\u00A0/\u00A0');
}

export default function AboutPage() {
  return (
    <ScrollView contentContainerStyle={styles.scroll}>
      <View style={styles.page}>
        <Text style={styles.title}>About Me</Text>
        {BIO.map((paragraph, i) => (
          <Text key={i} style={styles.paragraph}>
            {paragraph}
          </Text>
        ))}
        <Text style={styles.sectionTitle}>Skills and Tools</Text>
        <View style={styles.columns}>
          {SKILL_COLUMNS.map((column) => (
            <View key={column.title} style={styles.column}>
              <Text style={styles.columnTitle}>{column.title}</Text>
              {column.groups.map((group) => (
                <View key={group.label} style={styles.group}>
                  <View style={styles.bulletRow}>
                    <Text style={styles.bullet}>•</Text>
                    <Text style={styles.groupLabel}>{group.label}</Text>
                  </View>
                  {group.items.map((item) => (
                    <View key={item} style={[styles.bulletRow, styles.subBulletRow]}>
                      <Text style={styles.subBullet}>◦</Text>
                      <Text style={styles.subBulletText}>{keepSlashesTogether(item)}</Text>
                    </View>
                  ))}
                </View>
              ))}
            </View>
          ))}
        </View>
        <Text style={styles.note}>All at a proficient level or above.</Text>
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
    gap: 16,
  },
  title: {
    color: theme.colors.text,
    fontSize: 34,
    fontWeight: '800',
  },
  paragraph: {
    color: theme.colors.textMuted,
    fontSize: 16,
    lineHeight: 26,
  },
  sectionTitle: {
    color: theme.colors.text,
    fontSize: 22,
    fontWeight: '700',
    marginTop: 8,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
    paddingBottom: 8,
  },
  columns: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    columnGap: 28,
    rowGap: 20,
  },
  column: {
    flexGrow: 1,
    flexBasis: 200,
    gap: 12,
  },
  columnTitle: {
    color: theme.colors.text,
    fontSize: 17,
    fontWeight: '700',
  },
  group: {
    gap: 2,
  },
  bulletRow: {
    flexDirection: 'row',
    gap: 8,
  },
  bullet: {
    color: theme.colors.textMuted,
    fontSize: 15,
    lineHeight: 22,
  },
  groupLabel: {
    flex: 1,
    color: theme.colors.textMuted,
    fontSize: 15,
    fontWeight: '600',
    lineHeight: 22,
  },
  subBulletRow: {
    paddingLeft: 18,
  },
  subBullet: {
    color: theme.colors.textMuted,
    fontSize: 14,
    lineHeight: 21,
  },
  subBulletText: {
    flex: 1,
    color: theme.colors.textMuted,
    fontSize: 14,
    lineHeight: 21,
  },
  note: {
    color: theme.colors.textMuted,
    fontSize: 13,
    fontStyle: 'italic',
  },
});
