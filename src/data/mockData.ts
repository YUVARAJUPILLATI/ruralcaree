import {
  User,
  Professional,
  HealthcareFacility,
  Appointment,
  MedicineReminder,
  HealthRecord,
  HealthDocument,
  Escalation,
  Article,
  NotificationItem
} from '../types';

export const MOCK_USERS: User[] = [
  {
    id: 'usr-1',
    name: 'Ramesh Goud',
    phone: '+91 98480 12345',
    email: 'ramesh.goud@ruralcare.demo',
    role: 'patient',
    age: 52,
    gender: 'Male',
    village: 'Narsampet',
    district: 'Warangal',
    state: 'Telangana',
    preferredLanguage: 'te',
    bloodGroup: 'O+',
    allergies: ['Penicillin', 'Sulfa drugs'],
    chronicConditions: ['Type 2 Diabetes (Diet controlled)', 'Mild Hypertension'],
    emergencyContacts: [
      { id: 'ec-1', name: 'Suresh Goud (Son)', relationship: 'Son', phone: '+91 98480 99887', isPrimary: true },
      { id: 'ec-2', name: 'Dr. Srinivas (Local RMP)', relationship: 'Local Health Worker', phone: '+91 94401 22334', isPrimary: false }
    ],
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    createdAt: '2026-01-10'
  },
  {
    id: 'usr-2',
    name: 'Lakshmi Devi',
    phone: '+91 94900 23456',
    email: 'lakshmi.devi@ruralcare.demo',
    role: 'patient',
    age: 28,
    gender: 'Female',
    village: 'Chennur',
    district: 'Mancherial',
    state: 'Telangana',
    preferredLanguage: 'te',
    bloodGroup: 'B+',
    allergies: ['Dust / Pollen'],
    chronicConditions: ['Prenatal care (2nd Trimester)'],
    emergencyContacts: [
      { id: 'ec-3', name: 'Venkatesh (Husband)', relationship: 'Husband', phone: '+91 94900 11223', isPrimary: true }
    ],
    avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80',
    createdAt: '2026-02-14'
  },
  {
    id: 'usr-3',
    name: 'Radhe Shyam Sharma',
    phone: '+91 98290 34567',
    email: 'radheshyam@ruralcare.demo',
    role: 'patient',
    age: 64,
    gender: 'Male',
    village: 'Bhandarej',
    district: 'Dausa',
    state: 'Rajasthan',
    preferredLanguage: 'hi',
    bloodGroup: 'A+',
    allergies: ['Aspirin'],
    chronicConditions: ['Arthritis', 'Asthma'],
    emergencyContacts: [
      { id: 'ec-4', name: 'Mukesh Sharma (Son)', relationship: 'Son', phone: '+91 98290 88776', isPrimary: true }
    ],
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    createdAt: '2026-01-20'
  },
  {
    id: 'usr-4',
    name: 'Anandi Murugan',
    phone: '+91 98401 45678',
    email: 'anandi.m@ruralcare.demo',
    role: 'patient',
    age: 45,
    gender: 'Female',
    village: 'Melmaruvathur',
    district: 'Chengalpattu',
    state: 'Tamil Nadu',
    preferredLanguage: 'ta',
    bloodGroup: 'AB+',
    allergies: [],
    chronicConditions: ['Hypothyroidism'],
    emergencyContacts: [
      { id: 'ec-5', name: 'Murugan (Husband)', relationship: 'Husband', phone: '+91 98401 99001', isPrimary: true }
    ],
    createdAt: '2026-03-01'
  },
  {
    id: 'usr-5',
    name: 'Basavaraj Patil',
    phone: '+91 94802 56789',
    email: 'basavaraj@ruralcare.demo',
    role: 'patient',
    age: 58,
    gender: 'Male',
    village: 'Huvina Hadagali',
    district: 'Vijayanagara',
    state: 'Karnataka',
    preferredLanguage: 'kn',
    bloodGroup: 'O-',
    allergies: [],
    chronicConditions: ['Hypertension'],
    emergencyContacts: [
      { id: 'ec-6', name: 'Manjunath (Brother)', relationship: 'Brother', phone: '+91 94802 77665', isPrimary: true }
    ],
    createdAt: '2026-02-18'
  },
  {
    id: 'usr-6',
    name: 'Shankar Mahato',
    phone: '+91 97340 67890',
    email: 'shankar.mahato@ruralcare.demo',
    role: 'patient',
    age: 39,
    gender: 'Male',
    village: 'Joypur',
    district: 'Purulia',
    state: 'West Bengal',
    preferredLanguage: 'bn',
    bloodGroup: 'B+',
    allergies: [],
    chronicConditions: ['Seasonal Allergies'],
    emergencyContacts: [
      { id: 'ec-7', name: 'Aparna Mahato (Wife)', relationship: 'Wife', phone: '+91 97340 55443', isPrimary: true }
    ],
    createdAt: '2026-04-05'
  },
  {
    id: 'usr-7',
    name: 'Kavita Shinde',
    phone: '+91 98220 78901',
    email: 'kavita.shinde@ruralcare.demo',
    role: 'patient',
    age: 32,
    gender: 'Female',
    village: 'Koregaon Bhima',
    district: 'Pune',
    state: 'Maharashtra',
    preferredLanguage: 'mr',
    bloodGroup: 'A-',
    allergies: [],
    chronicConditions: ['Anemia (Mild)'],
    emergencyContacts: [
      { id: 'ec-8', name: 'Sachin Shinde (Husband)', relationship: 'Husband', phone: '+91 98220 33221', isPrimary: true }
    ],
    createdAt: '2026-03-22'
  },
  {
    id: 'usr-8',
    name: 'Pabitra Pradhan',
    phone: '+91 94370 89012',
    email: 'pabitra.pradhan@ruralcare.demo',
    role: 'patient',
    age: 49,
    gender: 'Male',
    village: 'Pipili',
    district: 'Puri',
    state: 'Odisha',
    preferredLanguage: 'or',
    bloodGroup: 'O+',
    allergies: ['Ibuprofen'],
    chronicConditions: [],
    emergencyContacts: [
      { id: 'ec-9', name: 'Debendra (Nephew)', relationship: 'Family', phone: '+91 94370 22110', isPrimary: true }
    ],
    createdAt: '2026-05-12'
  },
  {
    id: 'usr-9',
    name: 'Mini Varghese',
    phone: '+91 94471 90123',
    email: 'mini.varghese@ruralcare.demo',
    role: 'patient',
    age: 61,
    gender: 'Female',
    village: 'Ranni',
    district: 'Pathanamthitta',
    state: 'Kerala',
    preferredLanguage: 'ml',
    bloodGroup: 'B+',
    allergies: [],
    chronicConditions: ['Diabetes', 'Osteoarthritis'],
    emergencyContacts: [
      { id: 'ec-10', name: 'Thomas (Son)', relationship: 'Son', phone: '+91 94471 88990', isPrimary: true }
    ],
    createdAt: '2026-01-30'
  },
  {
    id: 'usr-10',
    name: 'Balwinder Kaur',
    phone: '+91 98140 01234',
    email: 'balwinder.k@ruralcare.demo',
    role: 'patient',
    age: 50,
    gender: 'Female',
    village: 'Fatehgarh Churian',
    district: 'Gurdaspur',
    state: 'Punjab',
    preferredLanguage: 'hi',
    bloodGroup: 'O+',
    allergies: [],
    chronicConditions: ['Hypertension'],
    emergencyContacts: [
      { id: 'ec-11', name: 'Gurpreet Singh', relationship: 'Husband', phone: '+91 98140 77665', isPrimary: true }
    ],
    createdAt: '2026-02-05'
  }
];

export const MOCK_PROFESSIONALS: Professional[] = [
  {
    id: 'pro-1',
    name: 'Dr. Anita Sharma',
    title: 'Chief Medical Officer (MBBS, MD)',
    specialization: 'General Medicine & Rural Health',
    facilityId: 'fac-1',
    facilityName: 'Narsampet Community Health Centre (CHC)',
    phone: '+91 94401 55667',
    email: 'dr.anita@ruralcare.gov.in',
    languages: ['Telugu', 'Hindi', 'English'],
    verified: true,
    qualification: 'MBBS, MD (Community Medicine) - Osmania Medical College',
    experienceYears: 14,
    availableDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    avatarUrl: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=150&auto=format&fit=crop&q=80'
  },
  {
    id: 'pro-2',
    name: 'Dr. Rajeshwar Rao',
    title: 'Senior Pediatrician (MBBS, DCH)',
    specialization: 'Child & Maternal Health',
    facilityId: 'fac-1',
    facilityName: 'Narsampet Community Health Centre (CHC)',
    phone: '+91 94402 66778',
    email: 'dr.rajeshwar@ruralcare.gov.in',
    languages: ['Telugu', 'English'],
    verified: true,
    qualification: 'MBBS, DCH - Gandhi Medical College',
    experienceYears: 18,
    availableDays: ['Monday', 'Wednesday', 'Friday'],
    avatarUrl: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=150&auto=format&fit=crop&q=80'
  },
  {
    id: 'pro-3',
    name: 'K. Padma (ASHA Head)',
    title: 'Senior Village Health Worker (ASHA Coordinator)',
    specialization: 'Maternal Care & Immunization',
    facilityId: 'fac-2',
    facilityName: 'Duggondi Primary Health Centre (PHC)',
    phone: '+91 94403 77889',
    email: 'padma.asha@ruralcare.gov.in',
    languages: ['Telugu'],
    verified: true,
    qualification: 'Certified Auxiliary Nurse Midwife (ANM)',
    experienceYears: 11,
    availableDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80'
  },
  {
    id: 'pro-4',
    name: 'Dr. Meenakshi Sundaram',
    title: 'Consultant Obstetrician & Gynecologist',
    specialization: 'Women Health & High-Risk Pregnancy',
    facilityId: 'fac-3',
    facilityName: 'Warangal District Area Hospital',
    phone: '+91 98404 88990',
    email: 'dr.meenakshi@ruralcare.gov.in',
    languages: ['Tamil', 'Telugu', 'English', 'Hindi'],
    verified: true,
    qualification: 'MBBS, MS (OBGYN) - Madras Medical College',
    experienceYears: 12,
    availableDays: ['Tuesday', 'Thursday', 'Saturday'],
    avatarUrl: 'https://images.unsplash.com/photo-1594824813575-14f7b6d16c56?w=150&auto=format&fit=crop&q=80'
  },
  {
    id: 'pro-5',
    name: 'Dr. Vikramaditya Jha',
    title: 'Emergency Care Specialist (MBBS, DNB Emergency)',
    specialization: 'Emergency Trauma & Critical Care',
    facilityId: 'fac-3',
    facilityName: 'Warangal District Area Hospital',
    phone: '+91 98295 99001',
    email: 'dr.vikram@ruralcare.gov.in',
    languages: ['Hindi', 'English', 'Telugu'],
    verified: true,
    qualification: 'MBBS, DNB (Emergency Medicine)',
    experienceYears: 9,
    availableDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    avatarUrl: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=150&auto=format&fit=crop&q=80'
  }
];

export const MOCK_FACILITIES: HealthcareFacility[] = [
  {
    id: 'fac-1',
    name: 'Narsampet Community Health Centre (CHC)',
    type: 'Community Health Centre',
    address: 'Main Road, Near Bus Station, Narsampet',
    village: 'Narsampet',
    district: 'Warangal',
    latitude: 17.9255,
    longitude: 79.8974,
    phone: '08718-234567',
    emergencyPhone: '108',
    openingHours: '24 Hours Emergency / OPD: 9:00 AM - 4:00 PM',
    isOpen24x7: true,
    services: ['24x7 Emergency Room', 'Delivery & Maternity Care', 'General OPD', 'Basic Laboratory', 'Jan Aushadhi Pharmacy', 'Ambulance 108 Standby'],
    doctorInCharge: 'Dr. Anita Sharma',
    availableBeds: 30,
    rating: 4.6,
    distanceKm: 2.1
  },
  {
    id: 'fac-2',
    name: 'Duggondi Primary Health Centre (PHC)',
    type: 'Primary Health Centre',
    address: 'Gram Panchayat Road, Duggondi',
    village: 'Duggondi',
    district: 'Warangal',
    latitude: 17.9621,
    longitude: 79.7915,
    phone: '08718-245123',
    emergencyPhone: '108',
    openingHours: '9:00 AM - 5:00 PM (Emergency 24x7 on-call)',
    isOpen24x7: false,
    services: ['Vaccination & Immunization', 'Antenatal Checkups', 'Free Generic Medicines', 'Fever & Malaria Testing', 'ASHA Worker Support'],
    doctorInCharge: 'Dr. B. Kishan (MO)',
    availableBeds: 6,
    rating: 4.4,
    distanceKm: 6.4
  },
  {
    id: 'fac-3',
    name: 'Warangal District Area General Hospital',
    type: 'Hospital',
    address: 'MGM Hospital Road, Mattewada, Warangal',
    village: 'Warangal Urban',
    district: 'Warangal',
    latitude: 17.9784,
    longitude: 79.5941,
    phone: '0870-2441234',
    emergencyPhone: '108 / 0870-2445566',
    openingHours: '24 Hours Open',
    isOpen24x7: true,
    services: ['ICU & Critical Care', 'Trauma Centre', 'Pediatric ICU', 'Blood Bank (24x7)', 'Dialysis Unit', 'Surgical Theatres', 'CT Scan & Digital X-Ray'],
    doctorInCharge: 'Dr. K. Ramanujam (Superintendent)',
    availableBeds: 350,
    rating: 4.7,
    distanceKm: 18.5
  },
  {
    id: 'fac-4',
    name: 'Chennur Rural Primary Health Unit',
    type: 'Primary Health Centre',
    address: 'Near Old Water Tank, Chennur',
    village: 'Chennur',
    district: 'Mancherial',
    latitude: 18.8540,
    longitude: 79.7981,
    phone: '08737-222345',
    emergencyPhone: '108',
    openingHours: '9:00 AM - 4:00 PM',
    isOpen24x7: false,
    services: ['Routine Checkup', 'Mother & Child Care', 'Directly Observed Therapy (DOTS)', 'Basic First Aid'],
    doctorInCharge: 'Dr. Swapna Reddy',
    availableBeds: 4,
    rating: 4.2,
    distanceKm: 24.0
  },
  {
    id: 'fac-5',
    name: 'Sanjeevani Jan Aushadhi Kendra (Govt Pharmacy)',
    type: 'Pharmacy',
    address: 'Opp. Police Station, Narsampet',
    village: 'Narsampet',
    district: 'Warangal',
    latitude: 17.9238,
    longitude: 79.8950,
    phone: '+91 98485 11223',
    emergencyPhone: '+91 98485 11223',
    openingHours: '8:00 AM - 10:00 PM',
    isOpen24x7: false,
    services: ['Discounted Generic Medicines', 'Surgical Items', 'ORS & Nutritional Supplements', 'Blood Pressure Check', 'Glucometer Blood Sugar Test'],
    rating: 4.8,
    distanceKm: 1.8
  },
  {
    id: 'fac-6',
    name: '108 Emergency Ambulance Station (Narsampet Base)',
    type: 'Ambulance',
    address: 'Fire Station Complex, Bypass Road, Narsampet',
    village: 'Narsampet',
    district: 'Warangal',
    latitude: 17.9280,
    longitude: 79.9020,
    phone: '108',
    emergencyPhone: '108',
    openingHours: '24 Hours Emergency Response',
    isOpen24x7: true,
    services: ['Advanced Life Support (ALS)', 'Basic Life Support (BLS)', 'Oxygen Delivery En-route', 'Trained Emergency Medical Tech (EMT)'],
    rating: 4.9,
    distanceKm: 2.8
  },
  {
    id: 'fac-7',
    name: 'Gramin Sanjeevani Diagnostic & Sample Collection Lab',
    type: 'Diagnostic Centre',
    address: 'Station Road, Ward 4, Narsampet',
    village: 'Narsampet',
    district: 'Warangal',
    latitude: 17.9242,
    longitude: 79.8961,
    phone: '08718-238899',
    emergencyPhone: '+91 98481 44556',
    openingHours: '7:00 AM - 7:00 PM',
    isOpen24x7: false,
    services: ['Complete Blood Picture (CBP)', 'Typhoid / Dengue Rapid Tests', 'Blood Sugar & HbA1c', 'Urine Routine Analysis', 'Digital X-Ray', 'ECG Test'],
    rating: 4.5,
    distanceKm: 1.5
  },
  {
    id: 'fac-8',
    name: 'Khanapur Sub-Centre & Health Wellness Clinic',
    type: 'Clinic',
    address: 'Village Chowk, Khanapur',
    village: 'Khanapur',
    district: 'Warangal',
    latitude: 17.9420,
    longitude: 79.9150,
    phone: '08718-249001',
    emergencyPhone: '108',
    openingHours: '9:00 AM - 2:00 PM',
    isOpen24x7: false,
    services: ['ANM Health Worker Visits', 'Weekly Telemedicine Consultation', 'Child Nutrition Pack Distribution', 'Iron Folic Acid tablets'],
    rating: 4.1,
    distanceKm: 4.5
  },
  {
    id: 'fac-9',
    name: 'Mahabubabad Community Health Centre',
    type: 'Community Health Centre',
    address: 'Railway Station Road, Mahabubabad',
    village: 'Mahabubabad',
    district: 'Mahabubabad',
    latitude: 17.5986,
    longitude: 80.0044,
    phone: '08719-252345',
    emergencyPhone: '108',
    openingHours: '24 Hours Emergency / OPD 9 AM - 4 PM',
    isOpen24x7: true,
    services: ['Emergency & Trauma', 'General Surgery', 'Obstetrics & Gynecology', 'Pediatrics', '24x7 Free Pharmacy'],
    availableBeds: 50,
    rating: 4.5,
    distanceKm: 38.0
  },
  {
    id: 'fac-10',
    name: 'Sri Krishna Rural 24-Hour Medicals',
    type: 'Pharmacy',
    address: 'Opp. Bus Depot, Narsampet Main Road',
    village: 'Narsampet',
    district: 'Warangal',
    latitude: 17.9261,
    longitude: 79.8988,
    phone: '+91 94405 99887',
    emergencyPhone: '+91 94405 99887',
    openingHours: '24 Hours Open',
    isOpen24x7: true,
    services: ['24x7 Emergency Medicines', 'Nebulization Service', 'First Aid Dressing', 'Baby Diapers & Lactogen', 'Emergency O2 Cylinder Refills'],
    rating: 4.7,
    distanceKm: 2.0
  }
];

export const MOCK_APPOINTMENTS: Appointment[] = [
  {
    id: 'apt-1',
    userId: 'usr-1',
    userName: 'Ramesh Goud',
    userPhone: '+91 98480 12345',
    facilityId: 'fac-1',
    facilityName: 'Narsampet Community Health Centre (CHC)',
    professionalId: 'pro-1',
    professionalName: 'Dr. Anita Sharma',
    department: 'General Medicine',
    date: '2026-08-30',
    timeSlot: '10:30 AM - 11:00 AM',
    type: 'In-person',
    reason: 'Routine quarterly diabetes checkup and blood sugar monitoring review',
    preferredLanguage: 'te',
    status: 'Confirmed',
    doctorNotes: 'Please bring recent fasting and postprandial glucose lab slips.',
    createdAt: '2026-08-25'
  },
  {
    id: 'apt-2',
    userId: 'usr-1',
    userName: 'Ramesh Goud',
    userPhone: '+91 98480 12345',
    facilityId: 'fac-7',
    facilityName: 'Gramin Sanjeevani Diagnostic & Sample Collection Lab',
    department: 'Laboratory & Pathology',
    date: '2026-08-30',
    timeSlot: '08:00 AM - 08:30 AM',
    type: 'In-person',
    reason: 'Fasting Blood Sugar & HbA1c test before doctor consultation',
    preferredLanguage: 'te',
    status: 'Confirmed',
    createdAt: '2026-08-26'
  },
  {
    id: 'apt-3',
    userId: 'usr-2',
    userName: 'Lakshmi Devi',
    userPhone: '+91 94900 23456',
    facilityId: 'fac-1',
    facilityName: 'Narsampet Community Health Centre (CHC)',
    professionalId: 'pro-4',
    professionalName: 'Dr. Meenakshi Sundaram',
    department: 'Obstetrics & Gynecology',
    date: '2026-09-02',
    timeSlot: '11:00 AM - 11:30 AM',
    type: 'In-person',
    reason: '2nd Trimester routine ultrasound review and prenatal supplements check',
    preferredLanguage: 'te',
    status: 'Requested',
    createdAt: '2026-08-28'
  },
  {
    id: 'apt-4',
    userId: 'usr-3',
    userName: 'Radhe Shyam Sharma',
    userPhone: '+91 98290 34567',
    facilityId: 'fac-3',
    facilityName: 'Warangal District Area General Hospital',
    professionalId: 'pro-1',
    professionalName: 'Dr. Anita Sharma',
    department: 'General Medicine',
    date: '2026-08-15',
    timeSlot: '02:00 PM',
    type: 'Teleconsultation',
    reason: 'Follow-up consultation on joint pain and seasonal cough',
    preferredLanguage: 'hi',
    status: 'Completed',
    doctorNotes: 'Advised warm compresses and mild paracetamol. Patient reported relief.',
    createdAt: '2026-08-10'
  }
];

export const MOCK_MEDICINES: MedicineReminder[] = [
  {
    id: 'med-1',
    userId: 'usr-1',
    medicineName: 'Metformin 500mg',
    dosage: '1 Tablet after Breakfast & Dinner',
    frequency: 'Twice Daily',
    timeSlots: ['08:30', '20:30'],
    timeOfDay: ['Morning', 'Night'],
    startDate: '2026-01-15',
    endDate: '2026-12-31',
    instructions: 'Always take with or immediately after food to avoid stomach upset.',
    status: 'active',
    takenDates: {
      '2026-08-29': { '08:30': 'taken' },
      '2026-08-28': { '08:30': 'taken', '20:30': 'taken' }
    },
    createdAt: '2026-01-15'
  },
  {
    id: 'med-2',
    userId: 'usr-1',
    medicineName: 'Amlodipine 5mg',
    dosage: '1 Tablet in the Morning',
    frequency: 'Once Daily',
    timeSlots: ['09:00'],
    timeOfDay: ['Morning'],
    startDate: '2026-02-01',
    endDate: '2026-12-31',
    instructions: 'Take with a glass of water every morning.',
    status: 'active',
    takenDates: {
      '2026-08-29': { '09:00': 'taken' }
    },
    createdAt: '2026-02-01'
  },
  {
    id: 'med-3',
    userId: 'usr-1',
    medicineName: 'Vitamin B-Complex + Zinc',
    dosage: '1 Capsule after Lunch',
    frequency: 'Once Daily',
    timeSlots: ['13:30'],
    timeOfDay: ['Afternoon'],
    startDate: '2026-08-01',
    endDate: '2026-09-30',
    instructions: 'Helps with nerve health and general vitality.',
    status: 'active',
    takenDates: {},
    createdAt: '2026-08-01'
  }
];

export const MOCK_HEALTH_RECORDS: HealthRecord[] = [
  {
    id: 'rec-1',
    userId: 'usr-1',
    category: 'Vitals',
    title: 'Blood Pressure & Fasting Sugar Check',
    description: 'BP: 128/82 mmHg, Fasting Blood Glucose: 132 mg/dL. Pulse: 74 bpm.',
    date: '2026-08-20',
    recordedBy: 'Duggondi PHC Camp',
    createdAt: '2026-08-20'
  },
  {
    id: 'rec-2',
    userId: 'usr-1',
    category: 'Vaccination',
    title: 'Tetanus Toxoid (TT) Booster',
    description: 'Administered 0.5ml TT booster after minor farm scratch.',
    date: '2026-05-14',
    recordedBy: 'Narsampet CHC',
    createdAt: '2026-05-14'
  },
  {
    id: 'rec-3',
    userId: 'usr-1',
    category: 'Allergy',
    title: 'Penicillin Reaction Alert',
    description: 'Developed mild urticaria / skin hives during penicillin treatment in 2021.',
    date: '2021-04-10',
    recordedBy: 'Warangal General Hospital',
    createdAt: '2026-01-10'
  }
];

export const MOCK_DOCUMENTS: HealthDocument[] = [
  {
    id: 'doc-1',
    userId: 'usr-1',
    fileName: 'Narsampet_CHC_Prescription_July2026.pdf',
    fileType: 'PDF Document',
    fileSize: '1.2 MB',
    category: 'Prescription',
    uploadDate: '2026-07-28',
    doctorOrFacility: 'Dr. Anita Sharma (Narsampet CHC)',
    notes: 'Prescribed Metformin 500mg, Amlodipine 5mg, and B-Complex.',
    fileUrl: '#'
  },
  {
    id: 'doc-2',
    userId: 'usr-1',
    fileName: 'HbA1c_LipidProfile_Report_May2026.pdf',
    fileType: 'PDF Document',
    fileSize: '840 KB',
    category: 'Lab Report',
    uploadDate: '2026-05-20',
    doctorOrFacility: 'Sanjeevani Diagnostic Centre',
    notes: 'HbA1c: 6.8%, Total Cholesterol: 188 mg/dL.',
    fileUrl: '#'
  },
  {
    id: 'doc-3',
    userId: 'usr-1',
    fileName: 'COVID19_Vaccine_Certificate_Both_Doses.pdf',
    fileType: 'PDF Document',
    fileSize: '450 KB',
    category: 'Vaccination Certificate',
    uploadDate: '2026-01-10',
    doctorOrFacility: 'Cowin Govt Portal',
    notes: 'Covishield 2 doses completed.',
    fileUrl: '#'
  }
];

export const MOCK_ESCALATIONS: Escalation[] = [
  {
    id: 'esc-1',
    userId: 'usr-1',
    userName: 'Ramesh Goud',
    userPhone: '+91 98480 12345',
    userVillage: 'Narsampet, Warangal',
    userLanguage: 'te',
    reason: 'User requested clinical follow-up for fluctuating blood sugar readings and mild dizziness in afternoon.',
    symptomsSummary: 'Mild dizziness after lunch, fasting sugar fluctuating between 130-155 mg/dL.',
    priority: 'Attention Required',
    assignedProfessionalId: 'pro-1',
    assignedProfessionalName: 'Dr. Anita Sharma',
    status: 'Requested',
    createdAt: '2026-08-28 16:30'
  },
  {
    id: 'esc-2',
    userId: 'usr-3',
    userName: 'Radhe Shyam Sharma',
    userPhone: '+91 98290 34567',
    userVillage: 'Bhandarej, Dausa',
    userLanguage: 'hi',
    reason: 'Reported persistent wheezing and cough worsening during monsoon dampness.',
    symptomsSummary: 'Dry cough > 1 week, mild nighttime breathlessness, no chest pain.',
    priority: 'Attention Required',
    assignedProfessionalId: 'pro-1',
    assignedProfessionalName: 'Dr. Anita Sharma',
    status: 'Professional responded',
    responseNotes: 'Advised steam inhalation, avoiding cold water, and schedule in-person spirometry at CHC.',
    createdAt: '2026-08-27 10:15'
  },
  {
    id: 'esc-3',
    userId: 'usr-2',
    userName: 'Lakshmi Devi',
    userPhone: '+91 94900 23456',
    userVillage: 'Chennur, Mancherial',
    userLanguage: 'te',
    reason: 'Query regarding iron tablet intake causing mild constipation in 2nd trimester.',
    symptomsSummary: '24-week pregnancy, dark stools and constipation after Iron-Folic Acid tablets.',
    priority: 'Normal',
    assignedProfessionalId: 'pro-3',
    assignedProfessionalName: 'K. Padma (ASHA Head)',
    status: 'Closed',
    responseNotes: 'Explained that dark stools are a harmless side effect of iron tablets. Advised higher water intake, papaya/banana, and leafy vegetables.',
    createdAt: '2026-08-26 14:20'
  }
];

export const MOCK_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'notif-1',
    userId: 'usr-1',
    title: 'Medicine Reminder: Metformin 500mg',
    message: 'Time for your morning dose of Metformin 500mg after breakfast.',
    category: 'medicine',
    read: false,
    createdAt: '2026-08-29 08:30',
    actionLink: 'medicines'
  },
  {
    id: 'notif-2',
    userId: 'usr-1',
    title: 'Upcoming Appointment Tomorrow',
    message: 'You have a scheduled appointment with Dr. Anita Sharma at Narsampet CHC on Aug 30 at 10:30 AM.',
    category: 'appointment',
    read: false,
    createdAt: '2026-08-29 07:00',
    actionLink: 'appointments'
  },
  {
    id: 'notif-3',
    userId: 'usr-1',
    title: 'Escalation Update',
    message: 'Dr. Anita Sharma has reviewed your triage request and will attend to you during tomorrow\'s CHC OPD.',
    category: 'escalation',
    read: true,
    createdAt: '2026-08-28 18:00',
    actionLink: 'escalations'
  }
];

export const MOCK_ARTICLES: Article[] = [
  {
    id: 'art-fever',
    category: 'Common Illnesses',
    title: {
      en: 'Understanding Fever & Safe Home Care',
      te: 'జ్వరం వచ్చినప్పుడు తీసుకోవాల్సిన జాగ్రత్తలు',
      hi: 'बुखार और सुरक्षित घरेलू देखभाल',
      ta: 'காய்ச்சல் மற்றும் வீட்டுப் பராமரிப்பு',
      kn: 'ಜ್ವರ ಮತ್ತು ಮನೆಮದ್ದುಗಳು',
      ml: 'പനിയും പരിചരണവും',
      bn: 'জ্বর এবং ঘরোয়া যত্ন',
      mr: 'ताप आणि घरगुती काळजी',
      or: 'ଜ୍ୱର ଏବଂ ଘରୋଇ ଯତ୍ନ'
    },
    summary: {
      en: 'Fever is the body’s natural response to fight off infections. Learn safe cooling, hydration, and when to seek immediate medical attention.',
      te: 'జ్వరం అనేది శరీరం ఇన్ఫెక్షన్లతో పోరాడే సహజ ప్రక్రియ. నీరు పుష్కలంగా తాగడం, విశ్రాంతి మరియు ఎప్పుడు డాక్టర్‌ను సంప్రదించాలో తెలుసుకోండి.',
      hi: 'बुखार शरीर की संक्रमण से लड़ने की प्राकृतिक प्रतिक्रिया है। पर्याप्त पानी पिएं, आराम करें और डॉक्टर को कब दिखाना है यह जानें।'
    },
    explanation: {
      en: 'A body temperature above 98.6°F (37°C) or feeling unusually warm is commonly known as fever. In rural areas, seasonal viral infections, mosquito-borne fevers (like Malaria or Dengue), or throat infections are frequent causes. Fever helps the immune system kill germs, but high persistent fever requires professional evaluation.',
      te: 'శరీర ఉష్ణోగ్రత సాధారణం కంటే పెరగడాన్ని జ్వరం అంటారు. గ్రామీణ ప్రాంతాల్లో వాతావరణ మార్పులు, దోమల ద్వారా వచ్చే మలేరియా లేదా డెంగ్యూ, గొంతు ఇన్ఫెక్షన్ల వల్ల జ్వరం రావచ్చు.',
      hi: 'शरीर का तापमान 98.6°F से अधिक होना बुखार कहलाता है। मौसम बदलने, मच्छर जनित बीमारियों जैसे मलेरिया या डेंगू और गले के संक्रमण से बुखार हो सकता है।'
    },
    preventionTips: {
      en: [
        'Drink plenty of clean boiled and cooled water, tender coconut water, and rice gruel (kanji).',
        'Wipe forehead, neck, and limbs with a soft cloth soaked in lukewarm/room temperature water (never ice water).',
        'Wear loose, light cotton clothing and stay in a well-ventilated room.',
        'Get plenty of bed rest and avoid heavy manual farming work while feverish.'
      ],
      te: [
        'కాచి చల్లార్చిన నీరు, కొబ్బరి నీళ్లు, గంజి పుష్కలంగా తాగాలి.',
        'సాధారణ నీటిలో ముంచిన శుభ్రమైన గుడ్డతో ఒంటిని తుడవాలి (మంచు నీరు వాడకూడదు).',
        'వదులైన కాటన్ బట్టలు వేసుకోవాలి మరియు మంచి గాలి వెలుతురు ఉన్న గదిలో విశ్రాంతి తీసుకోవాలి.'
      ],
      hi: [
        'उबला हुआ गुनगुना पानी, नारियल पानी और पतला दलिया या खिचड़ी लें।',
        'सादे पानी की पट्टी माथे और शरीर पर रखें (बर्फ का पानी कभी न लगाएं)।',
        'ढीले और सूती कपड़े पहनें तथा पर्याप्त आराम करें।'
      ]
    },
    whenToSeekDoctor: {
      en: [
        'Fever lasting continuously for more than 3 days.',
        'Fever accompanied by intense shivering, chills, or body aches.',
        'Inability to drink liquids or frequent vomiting.',
        'High fever in children under 5 years or elderly above 60 years.'
      ],
      te: [
        'జ్వరం 3 రోజులకు మించి తగ్గకపోతే.',
        'తీవ్రమైన చలి, వణుకు లేదా కీళ్ల నొప్పులు ఉంటే.',
        'నీరు కూడా తాగలేకపోవడం లేదా వాంతులు అవుతుంటే.',
        'చిన్న పిల్లలు లేదా వృద్ధులలో తీవ్ర జ్వరం ఉంటే.'
      ],
      hi: [
        'बुखार लगातार 3 दिनों से अधिक रहे।',
        'कपकपी, ठंड लगना या अत्यधिक शरीर दर्द हो।',
        'उल्टी के कारण पानी भी न पच रहा हो।'
      ]
    },
    emergencyWarnings: {
      en: [
        '🚨 Stiff neck and severe headache with confusion or delirium.',
        '🚨 Difficulty breathing or chest pain.',
        '🚨 Sudden red skin rashes or bleeding from nose/gums (suspected Dengue).',
        '🚨 Seizures/fits (especially in young children).'
      ],
      te: [
        '🚨 మెడ బిగుతుగా మారడం, తలతిరగడం మరియు స్పృహ తప్పడం.',
        '🚨 ఊపిరి తీసుకోవడంలో తీవ్ర ఇబ్బంది లేదా ఛాతీ నొప్పి.',
        '🚨 ఒంటిపై ఎర్రటి మచ్చలు లేదా ముక్కు/చిగుళ్ల నుంచి రక్తం కారడం.',
        '🚨 పిల్లలకు ఫిట్స్ రావడం.'
      ],
      hi: [
        '🚨 गर्दन अकड़ना, अत्यधिक सिरदर्द और बेहोशी या भ्रम।',
        '🚨 सांस लेने में अत्यधिक तकलीफ या सीने में दर्द।',
        '🚨 त्वचा पर लाल चकत्ते या नाक/मसूड़ों से खून आना।'
      ]
    },
    readTime: '3 min read',
    imageUrl: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?w=500&auto=format&fit=crop&q=80'
  },
  {
    id: 'art-dehydration',
    category: 'Common Illnesses',
    title: {
      en: 'Preventing Dehydration & Making Homemade ORS',
      te: 'డీహైడ్రేషన్ నివారణ మరియు ఇంట్లోనే ORS తయారీ',
      hi: 'निर्जलीकरण (Dehydration) से बचाव और घर पर ORS बनाना',
      ta: 'நீரிழப்பு தடுப்பு மற்றும் ORS',
      kn: 'ನಿರ್ಜಲೀಕರಣ ತಡೆಗಟ್ಟುವಿಕೆ ಮತ್ತು ORS',
      ml: 'നിർജ്ജലീകരണവും ഒ.ആർ.എസും',
      bn: 'পানিশূন্যতা রোধ এবং ওআরএস',
      mr: 'डिहायड्रेशन प्रतिबंध आणि ओआरएस',
      or: 'ଡିହାଇଡ୍ରେସନ ରୋକିବା ଏବଂ ORS'
    },
    summary: {
      en: 'Dehydration occurs quickly during hot summer months, hard outdoor labor, or diarrhea. Learn how to prepare life-saving Oral Rehydration Solution at home.',
      te: 'ఎండకాలం పనుల్లో, విరేచనాలు లేదా వాంతులు అయినప్పుడు శరీరంలో నీరు తగ్గిపోతుంది. ఇంట్లోనే ఓఆర్ఎస్ ద్రావణం ఎలా తయారు చేసుకోవాలో తెలుసుకోండి.',
      hi: 'गर्मियों में खेतों में काम करने या दस्त/उल्टी होने पर पानी की कमी जानलेवा हो सकती है। घर पर जीवनरक्षक घोल (ORS) बनाना सीखें।'
    },
    explanation: {
      en: 'Water and essential salts (electrolytes) are lost through sweating, vomiting, or loose motions. If not replenished promptly, dehydration can cause extreme fatigue, kidney strain, and loss of consciousness.',
      te: 'చెమట, వాంతులు లేదా విరేచనాల వల్ల శరీరంలోని నీరు, లవణాలు తగ్గిపోతాయి. దీనివల్ల నిస్సత్తువ, కళ్లు తిరగడం, మూత్రం తగ్గిపోవడం జరుగుతుంది.',
      hi: 'पसीना, दस्त या उल्टी से शरीर में पानी और नमक की कमी हो जाती है। इसे तुरंत पूरा करना जरूरी है।'
    },
    preventionTips: {
      en: [
        'How to make Home ORS: 1 Liter clean boiled water + 6 level teaspoons Sugar + 1/2 level teaspoon Salt. Mix well until dissolved.',
        'Drink butter milk (chaas), lemon water with a pinch of salt, tender coconut, and barley water.',
        'During outdoor farming, take frequent shade breaks and carry drinking water in a clean earthen pot or bottle.',
        'Wear a wide-brim hat or wrap a light cotton gamcha/cloth over your head in hot sun.'
      ],
      te: [
        'ఇంట్లో ORS తయారీ: 1 లీటరు కాచి చల్లార్చిన నీటిలో 6 చెంచాల చక్కెర + అర చెంచా ఉప్పు వేసి బాగా కలపాలి.',
        'మజ్జిగ, నిమ్మరసం, కొబ్బరి నీళ్లు, గంజి తరచుగా తాగాలి.',
        'పొలం పనులకు వెళ్లేటప్పుడు తలకు తువ్వాలు లేదా టోపీ ధరించాలి.'
      ],
      hi: [
        'घर पर ORS: 1 लीटर पानी में 6 चम्मच चीनी और आधा चम्मच नमक अच्छी तरह घोलें।',
        'छाछ, नींबू-पानी (नमक के साथ), नारियल पानी का सेवन करें।',
        'धूप में काम करते समय सिर को गमछे से ढकें।'
      ]
    },
    whenToSeekDoctor: {
      en: [
        'No urination for more than 6-8 hours.',
        'Dry mouth, sunken eyes, and excessive thirst.',
        'Persistent diarrhea lasting more than 24 hours.'
      ],
      te: [
        '6-8 గంటలకు పైగా మూత్రం రాకపోవడం.',
        'నోరు ఎండిపోవడం, కళ్లు గుంటలు పడటం.',
        '24 గంటలకు మించి విరేచనాలు తగ్గకపోవడం.'
      ],
      hi: [
        '6-8 घंटे तक पेशाब न आना।',
        'मुंह सूखना, आंखें धंसना और अत्यधिक प्यास लगना।'
      ]
    },
    emergencyWarnings: {
      en: [
        '🚨 Inability to stay awake, severe confusion, or fainting.',
        '🚨 Cold, clammy skin and rapid weak pulse (Hypovolemic Shock).',
        '🚨 Blood in stools.'
      ],
      te: [
        '🚨 స్పృహ కోల్పోవడం లేదా తీవ్ర మైకం.',
        '🚨 శరీరం చల్లబడిపోవడం మరియు పల్స్ నెమ్మదించడం.',
        '🚨 విరేచనాల్లో రక్తం పడటం.'
      ],
      hi: [
        '🚨 बेहोशी या अत्यंत कमजोरी।',
        '🚨 हाथ-पैर ठंडे पड़ना और नब्ज कमजोर होना।'
      ]
    },
    readTime: '4 min read',
    imageUrl: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=500&auto=format&fit=crop&q=80'
  },
  {
    id: 'art-maternal',
    category: 'Maternal & Child',
    title: {
      en: 'Essential Antenatal & Maternal Health Care',
      te: 'గర్భిణీ స్త్రీలకు అవసరమైన ఆరోగ్య జాగ్రత్తలు & ఆహారం',
      hi: 'गर्भवती महिलाओं की देखभाल और पोषण',
      ta: 'கர்ப்பிணி பெண்கள் பராமரிப்பு',
      kn: 'ಗರ್ಭಿಣಿಯರ ಆರೈಕೆ ಮತ್ತು ಪೋಷಣೆ',
      ml: 'ഗർഭിണികളുടെ പരിചരണം',
      bn: 'গর্ভবতী মায়ের যত্ন ও পুষ্টি',
      mr: 'गरोदर महिलांची काळजी',
      or: 'ଗର୍ଭବତୀ ମହିଳାଙ୍କ ଯତ୍ନ'
    },
    summary: {
      en: 'Key care tips for pregnant mothers: monthly PHC checkups, Iron & Folic Acid tablets, nutritious local foods, and danger signs to recognize.',
      te: 'గర్భిణీ స్త్రీలకు నెలవారీ PHC పరీక్షలు, ఐరన్ మరియు ఫోలిక్ యాసిడ్ మాత్రలు, బలవర్ధకమైన ఆహారం మరియు అత్యవసర లక్షణాలు.',
      hi: 'गर्भावस्था में पोषण, नियमित जांच, आयरन की गोलियां और खतरे के लक्षणों की पहचान।'
    },
    explanation: {
      en: 'Proper maternal nutrition and regular healthcare visits ensure the healthy development of the baby and protect the mother from complications like anemia and high blood pressure during pregnancy.',
      te: 'సమతుల్య ఆహారం మరియు సకాలంలో ఆరోగ్య పరీక్షలు తల్లి మరియు బిడ్డ ఇద్దరి ఆరోగ్యానికి అత్యంత ముఖ్యం.',
      hi: 'संतुलित आहार और समय पर स्वास्थ्य जांच से जच्चा-बच्चा दोनों स्वस्थ रहते हैं।'
    },
    preventionTips: {
      en: [
        'Complete at least 4 registered Antenatal Care (ANC) visits at your nearest PHC / CHC.',
        'Take 1 Iron & Folic Acid (IFA) tablet daily for at least 180 days after the first trimester.',
        'Eat iron-rich local foods: Drumstick leaves (munakkaya), jaggery (bellam), spinach, groundnuts, eggs, and lentils.',
        'Get both doses of Tetanus Toxoid (TT) injections on schedule.'
      ],
      te: [
        'కనీసం 4 సార్లు సమీపంలోని PHC/CHC లో గర్భధారణ పరీక్షలు చేయించుకోవాలి.',
        'రోజూ ఐరన్-ఫోలిక్ యాసిడ్ మాత్రలు తప్పనిసరిగా వేసుకోవాలి.',
        'మునగాకు, బెల్లం, వేరుశనగపప్పు, గుడ్లు, పప్పుదినుసులు ఆహారంలో తీసుకోవాలి.'
      ],
      hi: [
        'कम से कम 4 बार नजदीकी PHC/CHC में जांच अवश्य कराएं।',
        'आयरन-फॉलिक एसिड की गोलियां नियमित रूप से लें।',
        'गुड़, चना, सहजन (मुनगा), पालक, दालें और अंडे का सेवन करें।'
      ]
    },
    whenToSeekDoctor: {
      en: [
        'Swelling in feet, face, or hands.',
        'Severe headaches or blurred vision (signs of high blood pressure).',
        'Reduced baby movement in the third trimester.'
      ],
      te: [
        'కాళ్లు, ముఖం లేదా చేతుల్లో వాపు రావడం.',
        'తీవ్రమైన తలనొప్పి లేదా కళ్లు మసకబారడం.',
        'కడుపులో బిడ్డ కదలికలు తగ్గడం.'
      ],
      hi: [
        'हाथ, पैर या चेहरे पर सूजन आना।',
        'तेज सिरदर्द या आंखों के आगे धुंधलापन।'
      ]
    },
    emergencyWarnings: {
      en: [
        '🚨 Any vaginal bleeding or leaking of fluid.',
        '🚨 Severe abdominal pain or convulsions/fits.',
        '🚨 High fever during pregnancy.'
      ],
      te: [
        '🚨 రక్తస్రావం కావడం లేదా ఉమ్మనీరు లీక్ అవ్వడం.',
        '🚨 తీవ్రమైన కడుపు నొప్పి లేదా ఫిట్స్ రావడం.'
      ],
      hi: [
        '🚨 योनि से रक्तस्राव या पानी का रिसाव।',
        '🚨 तेज पेट दर्द या दौरे पड़ना।'
      ]
    },
    readTime: '5 min read',
    imageUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=500&auto=format&fit=crop&q=80'
  },
  {
    id: 'art-snakebite',
    category: 'Emergency & First Aid',
    title: {
      en: 'Snakebite Emergency: Do’s and Don’ts in Rural Areas',
      te: 'పాము కాటు వేసినప్పుడు చేయాల్సినవి మరియు చేయకూడనివి',
      hi: 'सांप के काटने पर प्राथमिक उपचार (क्या करें और क्या न करें)',
      ta: 'பாம்பு கடி முதலுதவி',
      kn: 'ಹಾವು ಕಡಿತ ತುರ್ತು ಚಿಕಿತ್ಸೆ',
      ml: 'പാമ്പുകടിയേറ്റാൽ ചെയ്യേണ്ടവ',
      bn: 'সাপের কামড়ে প্রাথমিক চিকিৎসা',
      mr: 'सर्पदंश प्रथमोपचार',
      or: 'ସାପ କାମୁଡ଼ିଲେ କଣ କରିବେ'
    },
    summary: {
      en: 'Immediate life-saving steps: keep the victim calm and still, immobilize the limb, and reach a hospital with Anti-Snake Venom (ASV) immediately. Never cut, suck, or tie tight tourniquets.',
      te: 'పాము కాటు వేసినప్పుడు భయపడకుండా వ్యక్తిని నిశ్చలంగా ఉంచాలి. గాయాన్ని కోయడం, విషాన్ని నోటితో పీల్చడం చేయకూడదు. వెంటనే 108 కు కాల్ చేసి యాంటీ స్నేక్ వెనమ్ ఉన్న ఆసుపత్రికి తరలించాలి.',
      hi: 'सांप काटने पर घबराएं नहीं, मरीज को शांत रखें और बिना समय गंवाए सीधे अस्पताल ले जाएं जहां एंटी-वेनम उपलब्ध हो। चीरा न लगाएं।'
    },
    explanation: {
      en: 'In farming areas, snakebites are a serious medical emergency. Most snakebites are treatable with Anti-Snake Venom (ASV) available for free at government CHCs and District Hospitals. Traditional remedies, cutting the wound, or electrical shocks waste critical minutes.',
      te: 'గ్రామీణ వ్యవసాయ పనుల్లో పాము కాట్లు తరచుగా జరుగుతాయి. ప్రభుత్వ ఆసుపత్రుల్లో యాంటీ స్నేక్ వెనమ్ (ASV) ఉచితంగా లభిస్తుంది. నాటు వైద్యం వల్ల విలువైన సమయం వృధా అవుతుంది.',
      hi: 'सांप के काटने पर झाड़-फूंक में समय बर्बाद न करें। सरकारी अस्पतालों में एंटी-वेनम इंजेक्शन मुफ्त मिलता है।'
    },
    preventionTips: {
      en: [
        'Always carry a torch/flashlight and tap a stick while walking in fields or dark paths at night.',
        'Wear tall gumboots or sturdy leather shoes and long pants in paddy/grass fields.',
        'Keep surroundings of the house clean and free of firewood piles, dry bushes, and rodent burrows.',
        'Never stick hands blindly into tree holes, rat holes, or heaps of straw.'
      ],
      te: [
        'రాత్రి వేళల్లో పొలాల్లోకి వెళ్ళేటప్పుడు టార్చ్ లైట్ మరియు చేతి కర్రను వాడాలి.',
        'పొలంలో పని చేసేటప్పుడు బూట్లు ధరించాలి.',
        'ఇంటి చుట్టూ ఉన్న పొదలు, పిడకల కుప్పలను శుభ్రంగా ఉంచుకోవాలి.'
      ],
      hi: [
        'रात में टॉर्च और लाठी लेकर ही बाहर निकलें।',
        'खेतों में काम करते समय जूते पहनें।',
        'घर के आसपास लकड़ियों का ढेर या झाड़ियां न रखें।'
      ]
    },
    whenToSeekDoctor: {
      en: [
        'EVERY suspected snakebite must be evaluated at a hospital with ASV immediately, even if the snake is believed non-venomous.'
      ],
      te: [
        'పాము కాటు వేసిన వెంటనే ఏమాత్రం ఆలస్యం చేయకుండా ఆసుపత్రికి వెళ్ళాలి.'
      ],
      hi: [
        'सांप काटने के हर मामले में तुरंत नजदीकी अस्पताल पहुंचे।'
      ]
    },
    emergencyWarnings: {
      en: [
        '🚨 DO NOT cut the bite area with blades.',
        '🚨 DO NOT suck venom with mouth.',
        '🚨 DO NOT tie tight wire or tourniquet that stops blood flow (causes gangrene).',
        '🚨 DO NOT visit quacks or faith healers. Call 108 immediately!'
      ],
      te: [
        '🚨 గాయంపై బ్లేడుతో కోయకూడదు.',
        '🚨 నోటితో రక్తాన్ని పీల్చకూడదు.',
        '🚨 రక్తప్రసరణ ఆగిపోయేలా గట్టిగా తాడు కట్టకూడదు.',
        '🚨 నాటు వైద్యుల వద్దకు వెళ్లకుండా వెంటనే 108 కు కాల్ చేయండి!'
      ],
      hi: [
        '🚨 काटे हुए स्थान पर चीरा न लगाएं।',
        '🚨 मुंह से जहर चूसने की कोशिश न करें।',
        '🚨 बहुत कसकर पट्टी न बांधें। तुरंत 108 एम्बुलेंस बुलाएं!'
      ]
    },
    readTime: '4 min read',
    imageUrl: 'https://images.unsplash.com/photo-1534809027769-b00d750a6bac?w=500&auto=format&fit=crop&q=80'
  }
];
