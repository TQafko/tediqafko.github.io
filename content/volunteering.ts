import { VolunteerEntry } from './types';

/**
 * Volunteering entries, newest first.
 *
 * The page sorts by `date`, so the order here does not matter.
 */
export const volunteering: VolunteerEntry[] = [
  {
    date: '2026-11',
    title: 'Mentor',
    organization: 'MIT Beaver Works Summer Institute',
    period: 'Nov 2026 – Present',
    logo: require('../assets/img/volunteering/bwsi.png'),
    description:
      'I mentor student teams in the Build a CubeSat Challenge. I provide technical guidance and support throughout the satellite design and development process.',
  },
  {
    date: '2024-02',
    title: 'Student Volunteer',
    organization: 'MATE ROV Competition',
    period: 'Feb 2024',
    logo: require('../assets/img/volunteering/mate.png'),
    description:
      'I volunteered as a student for the MATE ROV Competition. The event challenges student teams to design, build, and operate underwater remotely operated vehicles.',
  },
  {
    date: '2019-09',
    title: 'SOLIDWORKS Student Mentor',
    organization: 'FIRST',
    period: 'Sep 2019 – Mar 2020',
    logo: require('../assets/img/volunteering/first.png'),
    description:
      'I mentored students with FIRST as a SOLIDWORKS student mentor. I tutored 7 students on how to design drawing datasheets using SOLIDWORKS.',
  },
  {
    date: '2017-01',
    title: 'Core Value Judge',
    organization: 'FIRST Tech Challenge',
    period: '2017 – 2018',
    logo: require('../assets/img/volunteering/first-tech-challenge.png'),
    description:
      'I served as a Core Values Judge for FIRST Tech Challenge. I evaluated student presentations for the teamwork award.',
  },
];
