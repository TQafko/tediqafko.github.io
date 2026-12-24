import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { theme } from '../theme';

const BIO = [
  "I'm an Electrical Engineer working in Software Engineering, with a multidisciplinary background spanning hardware, software, physics, and mathematics.",
  "My work sits at the intersection of Robotics, Embedded Systems, Signal Processing, and Software Engineering. I’ve designed and built robotic platforms across air, land, and sea, including underwater robots, drones, satellites, and rovers. Along the way, I’ve worked with embedded systems, power electronics, motor control, communication protocols, signal processing, algorithm development, and sensor data.",
  "I enjoy working across the full stack of a system, from hardware and low-level drivers to algorithms, real-time systems, and software. My experience also includes electrical hardware testing, radar emulators, and developing front-end and back-end systems for both slow and real-time applications involving large datasets.",
  "Currently, I’m pursuing an M.S. in Human-Robot Interaction at Tufts University while continuing to explore Machine Learning, AI, Optimization, and Control Theory.",
  "Ultimately, I’m interested in building intelligent systems where hardware, software, and algorithms come together to solve real-world problems.",
];

// `primary` is what I use day to day; `other` is supporting experience.
const SKILL_ROWS = [
  {
    label: 'Languages',
    primary: 'Python, C/C++, MATLAB',
    other: 'Java, Verilog, Bash, SQL, JavaScript',
  },
  {
    label: 'Embedded Systems',
    primary: 'Low-level drivers, RTOS, ARM (STM32), ESP32',
    other: 'AVR, UART, I2C, SPI, CAN, JTAG, TCP, STM32CubeIDE, ESP-IDF, Intel Quartus Prime',
  },
  {
    label: 'Signal Processing',
    primary: 'MATLAB, Simulink, Kalman filtering',
    other: 'Simulation modeling, ANSYS, LabVIEW',
  },
  {
    label: 'Robotics & Controls',
    primary: 'ROS, OpenCV, PID control',
    other: 'Motor control, sensor integration, camera triangulation',
  },
  {
    label: 'Hardware',
    primary: 'KiCad, Altium, SolidWorks',
    other: 'Fusion 360, Multisim, SMD and through-hole soldering, VNA, logic analyzers',
  },
  {
    label: 'Tools',
    primary: 'Linux, Git, Docker',
    other: 'CMake, Wireshark, LaTeX',
  },
];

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
        <View style={styles.skillTable}>
          {SKILL_ROWS.map((row, i) => (
            <View key={row.label} style={[styles.skillRow, i > 0 && styles.skillRowDivider]}>
              <Text style={styles.skillLabel}>{row.label}</Text>
              <Text style={styles.skillValue}>
                <Text style={styles.skillPrimary}>{row.primary}</Text>
                <Text style={styles.skillOther}>{`  ·  ${row.other}`}</Text>
              </Text>
            </View>
          ))}
        </View>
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
  skillTable: {
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: 10,
    backgroundColor: theme.colors.surface,
  },
  skillRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    columnGap: 20,
    rowGap: 4,
    paddingVertical: 14,
    paddingHorizontal: 18,
  },
  skillRowDivider: {
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
  },
  skillLabel: {
    flexBasis: 180,
    flexGrow: 0,
    color: theme.colors.accent,
    fontSize: 15,
    lineHeight: 24,
    fontWeight: '700',
  },
  skillValue: {
    flexBasis: 280,
    flexGrow: 1,
    flexShrink: 1,
    fontSize: 16,
    lineHeight: 24,
  },
  skillPrimary: {
    color: theme.colors.text,
    fontWeight: '600',
  },
  skillOther: {
    color: theme.colors.textMuted,
  },
});
