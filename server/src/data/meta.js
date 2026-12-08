import { SRC } from './sources.js';

export const META = {
  provinces: [
    { id: 'punjab', en: 'Punjab', roman: 'Punjab', ur: 'پنجاب' },
    { id: 'sindh', en: 'Sindh', roman: 'Sindh', ur: 'سندھ' },
    { id: 'kp', en: 'Khyber Pakhtunkhwa', roman: 'Khyber Pakhtunkhwa', ur: 'خیبر پختونخوا' },
    { id: 'balochistan', en: 'Balochistan', roman: 'Balochistan', ur: 'بلوچستان' },
    { id: 'ict', en: 'Islamabad Capital Territory', roman: 'Islamabad Capital Territory', ur: 'اسلام آباد کیپیٹل ٹیریٹری' },
  ],

  popularQuestions: [
    {
      slug: 'police-stop-and-vehicle-check',
      en: 'Can the police check my car?',
      roman: 'Kya police meri gaari check kar sakti hai?',
      ur: 'کیا پولیس میری گاڑی چیک کر سکتی ہے؟',
    },
    {
      slug: 'arrest-and-detention',
      en: 'How long can police keep me without a court order?',
      roman: 'Police mujhe adalat ke hukm ke baghair kitni dair rakh sakti hai?',
      ur: 'پولیس مجھے عدالت کے حکم کے بغیر کتنی دیر رکھ سکتی ہے؟',
    },
    {
      slug: 'online-harassment',
      en: 'Someone is harassing me online. What can I do?',
      roman: 'Koi mujhe online tang kar raha hai. Main kya karoon?',
      ur: 'کوئی مجھے آن لائن تنگ کر رہا ہے۔ میں کیا کروں؟',
    },
    {
      slug: 'fir-registration',
      en: 'Police are refusing to register my FIR.',
      roman: 'Police meri FIR darj nahi kar rahi.',
      ur: 'پولیس میری ایف آئی آر درج نہیں کر رہی۔',
    },
    {
      slug: 'consumer-rights',
      en: 'A shop sold me a faulty product.',
      roman: 'Dukaan ne mujhe kharab cheez bechi.',
      ur: 'دکان نے مجھے خراب چیز بیچی۔',
    },
    {
      slug: 'workplace-harassment',
      en: 'I am being harassed at work.',
      roman: 'Mujhe kaam ki jagah par harass kiya ja raha hai.',
      ur: 'مجھے کام کی جگہ پر ہراساں کیا جا رہا ہے۔',
    },
  ],

  emergency: [
    {
      number: '15',
      en: 'Police emergency',
      roman: 'Police emergency',
      ur: 'پولیس ایمرجنسی',
    },
    {
      number: '1122',
      en: 'Rescue & ambulance (in most districts)',
      roman: 'Rescue aur ambulance (zyada tar districts mein)',
      ur: 'ریسکیو اور ایمبولینس (زیادہ تر اضلاع میں)',
    },
    {
      number: '1099',
      en: 'Ministry of Human Rights helpline',
      roman: 'Wazarat-e-Insani Huqooq helpline',
      ur: 'وزارتِ انسانی حقوق ہیلپ لائن',
    },
  ],

  resources: [
    {
      url: SRC.pakistanCode,
      en: { name: 'Pakistan Code', desc: 'Official federal laws by the Ministry of Law and Justice.' },
      roman: { name: 'Pakistan Code', desc: 'Wazarat-e-Qanoon ki official website — federal qawaneen.' },
      ur: { name: 'پاکستان کوڈ', desc: 'وزارتِ قانون کی سرکاری ویب سائٹ — وفاقی قوانین۔' },
    },
    {
      url: SRC.punjabCode,
      en: { name: 'Punjab Code', desc: 'Official laws of Punjab.' },
      roman: { name: 'Punjab Code', desc: 'Punjab ke official qawaneen.' },
      ur: { name: 'پنجاب کوڈ', desc: 'پنجاب کے سرکاری قوانین۔' },
    },
    {
      url: SRC.kpCode,
      en: { name: 'KP Code', desc: 'Official laws of Khyber Pakhtunkhwa.' },
      roman: { name: 'KP Code', desc: 'Khyber Pakhtunkhwa ke official qawaneen.' },
      ur: { name: 'کے پی کوڈ', desc: 'خیبر پختونخوا کے سرکاری قوانین۔' },
    },
    {
      url: SRC.sindhAssembly,
      en: { name: 'Provincial Assembly of Sindh', desc: 'Acts passed by the Sindh Assembly.' },
      roman: { name: 'Sindh Assembly', desc: 'Sindh Assembly ke paas kiye gaye qawaneen.' },
      ur: { name: 'صوبائی اسمبلی سندھ', desc: 'سندھ اسمبلی کے منظور کردہ قوانین۔' },
    },
    {
      url: SRC.balochistanAssembly,
      en: { name: 'Provincial Assembly of Balochistan', desc: 'Acts passed by the Balochistan Assembly.' },
      roman: { name: 'Balochistan Assembly', desc: 'Balochistan Assembly ke qawaneen.' },
      ur: { name: 'صوبائی اسمبلی بلوچستان', desc: 'بلوچستان اسمبلی کے قوانین۔' },
    },
    {
      url: 'https://citizenportal.gov.pk/',
      en: { name: 'Pakistan Citizen Portal', desc: 'Government complaint portal and app.' },
      roman: { name: 'Pakistan Citizen Portal', desc: 'Hukumat ka complaint portal aur app.' },
      ur: { name: 'پاکستان سٹیزن پورٹل', desc: 'حکومت کا شکایت پورٹل اور ایپ۔' },
    },
    {
      url: 'https://www.mohtasib.gov.pk/',
      en: { name: 'Wafaqi Mohtasib (Federal Ombudsman)', desc: 'Complaints against federal government offices.' },
      roman: { name: 'Wafaqi Mohtasib', desc: 'Federal sarkari daftaron ke khilaf shikayat.' },
      ur: { name: 'وفاقی محتسب', desc: 'وفاقی سرکاری دفاتر کے خلاف شکایت۔' },
    },
    {
      url: 'https://www.fospah.gov.pk/',
      en: { name: 'Federal Ombudsperson (Workplace Harassment)', desc: 'Complaints about harassment at work.' },
      roman: { name: 'Federal Ombudsperson (Harassment)', desc: 'Kaam ki jagah harassment ki shikayat.' },
      ur: { name: 'وفاقی محتسب برائے ہراسانی', desc: 'کام کی جگہ ہراسانی کی شکایت۔' },
    },
    {
      url: 'https://www.nccia.gov.pk/',
      en: { name: 'National Cyber Crime Investigation Agency', desc: 'Report cybercrime (took over from the FIA Cyber Crime Wing).' },
      roman: { name: 'NCCIA (Cyber Crime)', desc: 'Cybercrime report karein (pehle FIA Cyber Crime Wing).' },
      ur: { name: 'این سی سی آئی اے (سائبر کرائم)', desc: 'سائبر کرائم رپورٹ کریں (پہلے ایف آئی اے سائبر کرائم ونگ)۔' },
    },
  ],
};
