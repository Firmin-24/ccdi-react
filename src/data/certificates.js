export const certificateEvents = {
  'table-ronde': {
    id: 'table-ronde',
    name: 'Table ronde de l’élite congolaise',
    date: '17 décembre 2026',
    venue: 'Cyprus International University',
    code: 'TR',
    year: 2026,
  },
};

const recognitionNames = [
  'FLAVIEN MONDELE MOSUMBE',
  'GRACE KISONGA MULONGO',
  'KERENE MUSAU RUBUZ',
  'SYLVA WA BABZA KIBWE',
  'KHEREN KONDONGA YAKOY',
  'ISAAC KABALE ILUNGA',
  'YVES PUNGU',
  'TABITHA BAKUTU ISANJOLA',
  'FRANCESCA MWEPU DIASIKILA',
  'BEATRICE BINTI',
  'ELIEL TSHIMBALANGA',
  'EXAUCE ETAY NKOY',
  'DAVID ISHONGO',
  'FIRMIN PUNGU',
];

const scientificParticipants = [
  ['Ben Antoine Manongi', 'Génie Informatique'],
  ['Elie Kayumba', 'Computer'],
  ['Elisee Kizabi', 'Energy system'],
  ['Chris Kyoni Lupela', 'Mechanics'],
  ['German Ngelwa', 'Relations internationales'],
  ['Jean Robert Kalwene', 'Agriculture'],
  ['Sophonie Budju', 'Medicine'],
  ['Elisee Kizabi', 'Economics'],
  ['Audrine Madika', 'Architecture'],
  ['Melissa Syahera', 'International Relations'],
  ['Moise Omadimba Losasa', 'Architecture'],
  ['Heritier Alfani', 'Architecture'],
  ['Fabien Alimasi Yamba', 'Economics & Finance'],
  ['Benjamin Josue', 'International Law'],
  ['Grace Kelekele Iteku', 'International Law'],
  ['Jeannette Mayumba Ilunga', 'International Law'],
  ['Larissa Kembe', 'International Law'],
  ['Sublime Bulueme', 'International Law'],
];

export const participants = [
  ...recognitionNames.map((name, i) => ({
    name,
    eventId: 'table-ronde',
    category: 'recognition',
    reference: `CCDI-TR-2026-R-${String(i + 1).padStart(3, '0')}`,
  })),
  ...scientificParticipants.map(([name, domain], i) => ({
    name,
    eventId: 'table-ronde',
    category: 'scientific',
    domain,
    reference: `CCDI-TR-2026-S-${String(i + 1).padStart(3, '0')}`,
  })),
];
