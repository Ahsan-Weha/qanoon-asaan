import { SRC } from './sources.js';

const ref = (act, section, jurisdiction, url, note = '') => ({ act, section, jurisdiction, url, note });

export const LAW_TOPICS = [
  // 12 ────────────────────────────────────────────────────────────
  {
    slug: 'traffic-licence-and-safe-driving',
    sections: ['laws'],
    category: 'traffic',
    icon: 'traffic-cone',
    order: 12,
    jurisdiction: { level: 'mixed', provinces: [] },
    keywords: [
      'helmet nahi', 'seat belt', 'over speeding', 'tez raftar', 'red light', 'signal tora', 'wrong way', 'impound', 'motorway', 'number plate', 'tinted', 'kala sheesha', 'ہیلمٹ', 'سگنل', 'اوور اسپیڈنگ',
      'driving', 'drive', 'licence', 'license', 'without licence', 'bina licence', 'underage', 'rash driving', 'tez', 'speed',
      'accident', 'hadsa', 'helmet', 'seatbelt', 'one way', 'signal', 'traffic fine', 'challan', 'jurmana',
      'ڈرائیونگ', 'لائسنس', 'حادثہ', 'ہیلمٹ', 'چالان', 'جرمانہ',
    ],
    related: ['police-stop-and-vehicle-check'],
    references: [
      ref('Provincial Motor Vehicles Ordinance, 1965', 'Section 3', 'punjab', SRC.punjabCode, 'No one may drive a motor vehicle on a public place without a valid driving licence. Each province applies its own version.'),
      ref('Provincial Motor Vehicles Ordinance, 1965 (as applied in ICT)', 'Section 3', 'ict', SRC.pakistanCode),
      ref('Pakistan Penal Code, 1860', 'Section 279', 'federal', SRC.pakistanCode, 'Rash or negligent driving on a public way that endangers human life.'),
    ],
    i18n: {
      en: {
        title: 'Driving licence and safe driving',
        summary: 'You need a valid licence to drive. Rash driving that puts lives at risk is a crime. Traffic fines differ by province.',
        meaning: 'The Motor Vehicles Ordinance 1965 — which each province applies in its own version — says nobody can drive a motor vehicle in a public place without a valid driving licence. Separately, the Pakistan Penal Code makes rash or negligent driving that endangers human life a criminal offence. Traffic rules such as helmets, seatbelts and mobile phone use are set by provincial rules, and fines are revised from time to time.',
        why: 'Road accidents kill and injure thousands of people every year. Licensing and traffic rules keep everyone safer.',
        example: 'A 15-year-old drives his father\'s car without a licence and nearly hits a pedestrian. Driving without a licence is an offence, and the rash driving could also be a crime under PPC section 279.',
        allowed: [
          'Driving with a valid licence for that type of vehicle.',
          'Driving on a learner permit under the conditions given in the rules.',
        ],
        notAllowed: [
          'Driving without a licence, or with an expired licence.',
          'Rash or negligent driving that puts lives at risk.',
          'Letting someone without a licence drive your vehicle.',
        ],
        consequences: 'Driving without a licence and breaking traffic rules lead to fines (a challan), and in some cases the vehicle can be impounded. Rash driving under PPC section 279 can lead to imprisonment and/or fine. If someone is hurt or killed, more serious offences apply. Fine amounts differ by province — check your provincial traffic police website for current amounts.',
        canDo: [
          'Get a licence from the licensing authority of your province.',
          'Carry your licence and vehicle registration while driving.',
          'Pay challans only through official channels.',
        ],
        avoid: [
          'Do not drive without a licence or let children drive.',
          'Do not use a mobile phone while driving.',
          'Do not over-speed or drive the wrong way.',
        ],
        factsNeeded: [
          'Which province were you driving in?',
          'Did you have a valid licence?',
          'Was anyone injured?',
        ],
      },
      roman: {
        title: 'Driving licence aur mehfooz driving',
        summary: 'Gaari chalane ke liye valid licence zaroori hai. Jaan khatre mein daalne wali laparwah driving jurm hai. Traffic jurmane har soobe mein alag hain.',
        meaning: 'Motor Vehicles Ordinance 1965 — jo har soobah apne version mein laagu karta hai — kehta hai ke koi bhi bina valid driving licence awami jagah par gaari nahi chala sakta. Alag se, Pakistan Penal Code insani jaan khatre mein daalne wali tez ya laparwah driving ko faujdari jurm banata hai. Helmet, seatbelt aur mobile phone jaise traffic qawaid soobai rules mein hain, aur jurmane waqt ke sath badalte hain.',
        why: 'Sarak haadson mein har saal hazaron log maare aur zakhmi hote hain. Licence aur traffic qawaid sab ko mehfooz rakhte hain.',
        example: 'Ek 15 saal ka larka bina licence apne abbu ki gaari chalata hai aur ek paidal ko takkar maarte maarte bachta hai. Bina licence driving jurm hai, aur laparwah driving PPC dafa 279 ke tehat bhi jurm ho sakti hai.',
        allowed: [
          'Us qism ki gaari ke valid licence ke sath driving.',
          'Rules mein di gayi shuroot ke mutabiq learner permit par driving.',
        ],
        notAllowed: [
          'Bina licence ya expire licence ke sath driving.',
          'Jaan khatre mein daalne wali tez ya laparwah driving.',
          'Bina licence shakhs ko apni gaari chalane dena.',
        ],
        consequences: 'Bina licence driving aur traffic qawaid torne par jurmana (challan) hota hai, aur kuch soorat mein gaari band ki ja sakti hai. PPC dafa 279 ke tehat laparwah driving par qaid aur/ya jurmana ho sakta hai. Agar koi zakhmi ya halaak ho to zyada sangeen jurm laagu hote hain. Jurmane ki raqam har soobe mein alag hai — maujooda raqam apne soobe ki traffic police website par dekhein.',
        canDo: [
          'Apne soobe ki licensing authority se licence banwayen.',
          'Driving ke waqt licence aur gaari ki registration sath rakhein.',
          'Challan sirf official tareeqe se ada karein.',
        ],
        avoid: [
          'Bina licence gaari na chalayen ya bachon ko na chalane dein.',
          'Driving ke dauran mobile phone istemal na karein.',
          'Over-speeding ya ulti taraf driving na karein.',
        ],
        factsNeeded: [
          'Aap kis soobe mein gaari chala rahe the?',
          'Kya aapke paas valid licence tha?',
          'Kya koi zakhmi hua?',
        ],
      },
      ur: {
        title: 'ڈرائیونگ لائسنس اور محفوظ ڈرائیونگ',
        summary: 'گاڑی چلانے کے لیے درست لائسنس ضروری ہے۔ جان خطرے میں ڈالنے والی لاپروا ڈرائیونگ جرم ہے۔ ٹریفک جرمانے ہر صوبے میں الگ ہیں۔',
        meaning: 'موٹر وہیکلز آرڈیننس 1965 — جو ہر صوبہ اپنے ورژن میں لاگو کرتا ہے — کہتا ہے کہ کوئی بھی بغیر درست ڈرائیونگ لائسنس عوامی جگہ پر گاڑی نہیں چلا سکتا۔ الگ سے، تعزیراتِ پاکستان انسانی جان خطرے میں ڈالنے والی تیز یا لاپروا ڈرائیونگ کو فوجداری جرم بناتا ہے۔ ہیلمٹ، سیٹ بیلٹ اور موبائل فون جیسے ٹریفک اصول صوبائی قواعد میں ہیں، اور جرمانے وقت کے ساتھ بدلتے ہیں۔',
        why: 'سڑک حادثات میں ہر سال ہزاروں لوگ جاں بحق اور زخمی ہوتے ہیں۔ لائسنس اور ٹریفک اصول سب کو محفوظ رکھتے ہیں۔',
        example: 'ایک 15 سال کا لڑکا بغیر لائسنس اپنے والد کی گاڑی چلاتا ہے اور ایک پیدل شخص کو ٹکر مارتے مارتے بچتا ہے۔ بغیر لائسنس ڈرائیونگ جرم ہے، اور لاپروا ڈرائیونگ دفعہ 279 کے تحت بھی جرم ہو سکتی ہے۔',
        allowed: [
          'اس قسم کی گاڑی کے درست لائسنس کے ساتھ ڈرائیونگ۔',
          'قواعد میں دی گئی شرائط کے مطابق لرنر پرمٹ پر ڈرائیونگ۔',
        ],
        notAllowed: [
          'بغیر لائسنس یا میعاد ختم لائسنس کے ساتھ ڈرائیونگ۔',
          'جان خطرے میں ڈالنے والی تیز یا لاپروا ڈرائیونگ۔',
          'بغیر لائسنس شخص کو اپنی گاڑی چلانے دینا۔',
        ],
        consequences: 'بغیر لائسنس ڈرائیونگ اور ٹریفک اصول توڑنے پر جرمانہ (چالان) ہوتا ہے، اور کچھ صورتوں میں گاڑی بند کی جا سکتی ہے۔ دفعہ 279 کے تحت لاپروا ڈرائیونگ پر قید اور/یا جرمانہ ہو سکتا ہے۔ اگر کوئی زخمی یا جاں بحق ہو تو زیادہ سنگین جرائم لاگو ہوتے ہیں۔ جرمانے کی رقم ہر صوبے میں الگ ہے — موجودہ رقم اپنے صوبے کی ٹریفک پولیس ویب سائٹ پر دیکھیں۔',
        canDo: [
          'اپنے صوبے کی لائسنسنگ اتھارٹی سے لائسنس بنوائیں۔',
          'ڈرائیونگ کے وقت لائسنس اور گاڑی کی رجسٹریشن ساتھ رکھیں۔',
          'چالان صرف سرکاری طریقے سے ادا کریں۔',
        ],
        avoid: [
          'بغیر لائسنس گاڑی نہ چلائیں یا بچوں کو نہ چلانے دیں۔',
          'ڈرائیونگ کے دوران موبائل فون استعمال نہ کریں۔',
          'تیز رفتاری یا الٹی سمت ڈرائیونگ نہ کریں۔',
        ],
        factsNeeded: [
          'آپ کس صوبے میں گاڑی چلا رہے تھے؟',
          'کیا آپ کے پاس درست لائسنس تھا؟',
          'کیا کوئی زخمی ہوا؟',
        ],
      },
    },
  },

  // 13 ────────────────────────────────────────────────────────────
  {
    slug: 'nikah-and-divorce',
    sections: ['laws'],
    category: 'family',
    icon: 'users',
    order: 13,
    jurisdiction: { level: 'federal', provinces: [] },
    keywords: [
      'biwi', 'wife', 'husband', 'shohar', 'talaq di', 'talaq dena', 'talaq lena', 'khula lena', 'separation', 'kharcha', 'kharcha nahi', 'bachon ka kharcha', 'custody of children', 'mehr', 'خرچہ', 'بیوی', 'شوہر',
      'nikah', 'marriage', 'shadi', 'nikahnama', 'registration', 'divorce', 'talaq', 'khula', 'second marriage', 'doosri shadi',
      'polygamy', 'maintenance', 'nafqa', 'union council', 'arbitration council', 'family court', 'haq mehr', 'dower',
      'نکاح', 'شادی', 'نکاح نامہ', 'طلاق', 'خلع', 'دوسری شادی', 'نان نفقہ', 'یونین کونسل', 'فیملی کورٹ', 'حق مہر',
    ],
    related: ['womens-rights'],
    references: [
      ref('Muslim Family Laws Ordinance, 1961', 'Section 5', 'federal', SRC.pakistanCode, 'Registration of marriages.'),
      ref('Muslim Family Laws Ordinance, 1961', 'Section 6', 'federal', SRC.pakistanCode, 'A second marriage during an existing marriage needs written permission of the Arbitration Council.'),
      ref('Muslim Family Laws Ordinance, 1961', 'Section 7', 'federal', SRC.pakistanCode, 'Talaq: written notice to the Chairman of the Union Council; effective 90 days after notice.'),
      ref('Muslim Family Laws Ordinance, 1961', 'Section 9', 'federal', SRC.pakistanCode, 'Maintenance.'),
      ref('Dissolution of Muslim Marriages Act, 1939', 'Section 2', 'federal', SRC.pakistanCode, 'Grounds on which a wife can seek dissolution of marriage through the court.'),
      ref('Family Courts Act, 1964', '', 'federal', SRC.pakistanCode, 'Family courts decide cases on dissolution, dower, maintenance, custody and related matters.'),
    ],
    i18n: {
      en: {
        title: 'Nikah registration, divorce and maintenance (Muslim family law)',
        summary: 'A nikah must be registered. Talaq needs written notice to the Union Council. A wife can seek khula or dissolution through the Family Court.',
        meaning: 'For Muslims, the Muslim Family Laws Ordinance 1961 requires every marriage to be registered with a Nikah Registrar. A man cannot contract a second marriage during an existing one without written permission from the [[Arbitration Council|arbitration-council]]. A husband who pronounces talaq must send written notice to the Chairman of the [[Union Council|union-council]] and a copy to the wife; it takes effect 90 days after notice. A wife can go to the Family Court for khula or dissolution of marriage. Some provinces have amended these rules (for example, Punjab in 2015), and different laws apply to non-Muslim citizens.',
        why: 'Registration and notice protect both spouses — especially women — by creating an official record and time for reconciliation.',
        example: 'Kamran wants to divorce his wife. He sends written notice of talaq to the Union Council chairman and a copy to his wife. The Council tries reconciliation. The divorce becomes effective 90 days after the notice was received.',
        allowed: [
          'Registering your nikah and getting a copy of the nikahnama.',
          'A wife seeking khula or dissolution through the Family Court.',
          'Claiming maintenance (nafqa) and dower (haq mehr) through the Family Court.',
        ],
        notAllowed: [
          'Not registering a nikah.',
          'A second marriage without the Arbitration Council\'s permission.',
          'Pronouncing talaq without sending notice to the Union Council.',
        ],
        consequences: 'Failure to register a nikah, contracting a second marriage without permission, and not giving talaq notice are punishable with imprisonment and/or fine. Amounts were increased by amendments in some provinces — check the current provincial version.',
        canDo: [
          'Read the nikahnama carefully before signing — including the haq mehr and the right of divorce (talaq-e-tafweez) clauses.',
          'Keep a copy of the registered nikahnama.',
          'Contact a family lawyer or the Family Court for khula, maintenance or custody.',
        ],
        avoid: [
          'Do not sign a nikahnama with clauses crossed out without understanding them.',
          'Do not rely on verbal divorce without the legal notice process.',
        ],
        factsNeeded: [
          'Is the nikah registered?',
          'Was written talaq notice sent to the Union Council?',
          'Which province do you live in?',
        ],
      },
      roman: {
        title: 'Nikah registration, talaq aur nafqa (Muslim family law)',
        summary: 'Nikah ki registration zaroori hai. Talaq ke liye Union Council ko likhit notice zaroori hai. Biwi Family Court ke zariye khula ya tanseekh-e-nikah le sakti hai.',
        meaning: 'Musalmanon ke liye Muslim Family Laws Ordinance 1961 har nikah ki Nikah Registrar ke paas registration laazmi karta hai. Mard maujooda shadi ke dauran [[Arbitration Council|arbitration-council]] ki likhit ijazat ke baghair doosri shadi nahi kar sakta. Talaq dene wala shohar [[Union Council|union-council]] ke Chairman ko likhit notice aur biwi ko copy bheje; ye notice ke 90 din baad muasir hoti hai. Biwi khula ya tanseekh ke liye Family Court ja sakti hai. Kuch soobon ne in qawaid mein tarmeem ki hai (maslan Punjab 2015), aur ghair Muslim shehriyon par alag qawaneen laagu hote hain.',
        why: 'Registration aur notice dono miyan biwi — khaas kar khawateen — ko sarkari record aur sulah ka waqt de kar tahaffuz dete hain.',
        example: 'Kamran apni biwi ko talaq dena chahta hai. Wo Union Council chairman ko likhit notice aur biwi ko copy bhejta hai. Council sulah ki koshish karti hai. Notice milne ke 90 din baad talaq muasir hoti hai.',
        allowed: [
          'Nikah register karwana aur nikahnama ki copy lena.',
          'Biwi ka Family Court ke zariye khula ya tanseekh lena.',
          'Family Court ke zariye nafqa aur haq mehr ka daawa.',
        ],
        notAllowed: [
          'Nikah register na karwana.',
          'Arbitration Council ki ijazat ke baghair doosri shadi.',
          'Union Council ko notice bheje baghair talaq.',
        ],
        consequences: 'Nikah register na karwana, bina ijazat doosri shadi, aur talaq ka notice na dena qaid aur/ya jurmane ke qabil hain. Kuch soobon mein tarmeem se raqam barhayi gayi — maujooda soobai version check karein.',
        canDo: [
          'Sign se pehle nikahnama ghaur se parhein — haq mehr aur talaq-e-tafweez ki shiqein bhi.',
          'Registered nikahnama ki copy rakhein.',
          'Khula, nafqa ya custody ke liye family wakeel ya Family Court se rabta karein.',
        ],
        avoid: [
          'Bina samjhe kati hui shiqon wale nikahnama par sign na karein.',
          'Qanooni notice ke baghair sirf zubani talaq par bharosa na karein.',
        ],
        factsNeeded: [
          'Kya nikah registered hai?',
          'Kya Union Council ko likhit talaq notice bheja gaya?',
          'Aap kis soobe mein rehte hain?',
        ],
      },
      ur: {
        title: 'نکاح کی رجسٹریشن، طلاق اور نان نفقہ (مسلم عائلی قانون)',
        summary: 'نکاح کی رجسٹریشن ضروری ہے۔ طلاق کے لیے یونین کونسل کو تحریری نوٹس ضروری ہے۔ بیوی فیملی کورٹ کے ذریعے خلع یا تنسیخِ نکاح لے سکتی ہے۔',
        meaning: 'مسلمانوں کے لیے مسلم عائلی قوانین آرڈیننس 1961 ہر نکاح کی نکاح رجسٹرار کے پاس رجسٹریشن لازمی کرتا ہے۔ مرد موجودہ شادی کے دوران [[ثالثی کونسل|arbitration-council]] کی تحریری اجازت کے بغیر دوسری شادی نہیں کر سکتا۔ طلاق دینے والا شوہر [[یونین کونسل|union-council]] کے چیئرمین کو تحریری نوٹس اور بیوی کو کاپی بھیجے؛ یہ نوٹس کے 90 دن بعد مؤثر ہوتی ہے۔ بیوی خلع یا تنسیخ کے لیے فیملی کورٹ جا سکتی ہے۔ کچھ صوبوں نے ان اصولوں میں ترمیم کی ہے (مثلاً پنجاب 2015)، اور غیر مسلم شہریوں پر الگ قوانین لاگو ہوتے ہیں۔',
        why: 'رجسٹریشن اور نوٹس دونوں میاں بیوی — خاص طور پر خواتین — کو سرکاری ریکارڈ اور صلح کا وقت دے کر تحفظ دیتے ہیں۔',
        example: 'کامران اپنی بیوی کو طلاق دینا چاہتا ہے۔ وہ یونین کونسل کے چیئرمین کو تحریری نوٹس اور بیوی کو کاپی بھیجتا ہے۔ کونسل صلح کی کوشش کرتی ہے۔ نوٹس ملنے کے 90 دن بعد طلاق مؤثر ہوتی ہے۔',
        allowed: [
          'نکاح رجسٹر کروانا اور نکاح نامہ کی کاپی لینا۔',
          'بیوی کا فیملی کورٹ کے ذریعے خلع یا تنسیخ لینا۔',
          'فیملی کورٹ کے ذریعے نان نفقہ اور حق مہر کا دعویٰ۔',
        ],
        notAllowed: [
          'نکاح رجسٹر نہ کروانا۔',
          'ثالثی کونسل کی اجازت کے بغیر دوسری شادی۔',
          'یونین کونسل کو نوٹس بھیجے بغیر طلاق۔',
        ],
        consequences: 'نکاح رجسٹر نہ کروانا، بغیر اجازت دوسری شادی، اور طلاق کا نوٹس نہ دینا قید اور/یا جرمانے کے قابل ہیں۔ کچھ صوبوں میں ترمیم سے رقم بڑھائی گئی — موجودہ صوبائی ورژن چیک کریں۔',
        canDo: [
          'دستخط سے پہلے نکاح نامہ غور سے پڑھیں — حق مہر اور طلاقِ تفویض کی شقیں بھی۔',
          'رجسٹرڈ نکاح نامہ کی کاپی رکھیں۔',
          'خلع، نان نفقہ یا حوالگی کے لیے فیملی وکیل یا فیملی کورٹ سے رابطہ کریں۔',
        ],
        avoid: [
          'بغیر سمجھے کٹی ہوئی شقوں والے نکاح نامہ پر دستخط نہ کریں۔',
          'قانونی نوٹس کے بغیر صرف زبانی طلاق پر بھروسہ نہ کریں۔',
        ],
        factsNeeded: [
          'کیا نکاح رجسٹرڈ ہے؟',
          'کیا یونین کونسل کو تحریری طلاق نوٹس بھیجا گیا؟',
          'آپ کس صوبے میں رہتے ہیں؟',
        ],
      },
    },
  },

  // 14 ────────────────────────────────────────────────────────────
  {
    slug: 'illegal-dispossession',
    sections: ['laws', 'crimes'],
    category: 'property',
    icon: 'home',
    order: 14,
    jurisdiction: { level: 'federal', provinces: [] },
    keywords: [
      'ghar khali', 'tenant not leaving', 'kiraya', 'zabardasti qabza', 'zameen par qabza', 'ghar par qabza', 'property dispute', 'jaidad ka jhagra', 'کرایہ', 'کرایہ دار', 'زبردستی',
      'property', 'land', 'zameen', 'plot', 'house', 'makan', 'qabza', 'qabza group', 'grabbed', 'grab', 'grabbing', 'occupy', 'occupation', 'wall', 'deewar', 'boundary', 'kabza', 'land grabbing', 'occupied', 'dispossess',
      'tenant', 'kirayedar', 'registry', 'sale deed', 'intiqal', 'جائیداد', 'زمین', 'پلاٹ', 'مکان', 'قبضہ', 'قبضہ گروپ', 'رجسٹری',
    ],
    related: ['womens-rights'],
    references: [
      ref('Illegal Dispossession Act, 2005', 'Section 3', 'federal', SRC.pakistanCode, 'Entering or occupying someone\'s property to dispossess or grab it without lawful authority.'),
      ref('Illegal Dispossession Act, 2005', 'Section 4', 'federal', SRC.pakistanCode, 'The offence is tried by the Court of Session on a complaint.'),
      ref('Transfer of Property Act, 1882', 'Section 54', 'federal', SRC.pakistanCode, 'Sale of immovable property (worth Rs 100 or more) is made by a registered instrument.'),
      ref('Registration Act, 1908', 'Section 17', 'federal', SRC.pakistanCode, 'Documents that must be registered.'),
    ],
    i18n: {
      en: {
        title: 'Illegal occupation of property (qabza)',
        summary: 'Taking over someone\'s land or house without lawful authority is a crime. The owner or lawful occupier can file a complaint in the Sessions Court.',
        meaning: 'The Illegal Dispossession Act 2005 makes it a crime to enter or take over someone\'s property — land, house or plot — to grab or occupy it without lawful authority. The owner or lawful occupier can file a complaint directly before the Court of Session. To buy property safely, the sale must be made through a registered sale deed.',
        why: 'To protect owners and lawful occupiers from land grabbers (qabza groups) and to give them a faster legal remedy.',
        example: 'Nadia owns a plot in her city. While she is abroad, a group puts up a boundary wall and claims it. Nadia\'s representative files a complaint under the Illegal Dispossession Act in the Sessions Court with her registry papers.',
        allowed: [
          'Filing a complaint under the Illegal Dispossession Act in the Sessions Court.',
          'Filing a civil suit for possession or declaration.',
          'Checking ownership records before buying.',
        ],
        notAllowed: [
          'Occupying someone\'s property by force or fraud.',
          'Using fake documents to claim property.',
          'Buying land with only a stamp-paper agreement and no registered sale deed (it may not transfer ownership).',
        ],
        consequences: 'Under section 3 of the Illegal Dispossession Act: imprisonment up to 10 years and fine, and the court can order compensation and return of the property. This is the maximum — the court decides based on facts.',
        exceptions: [
          'The Act is for illegal occupation. Genuine disputes over ownership, inheritance or tenancy may need a civil case instead.',
        ],
        canDo: [
          'Keep copies of your registry, intiqal (mutation) and tax records.',
          'Visit and check your property regularly, or appoint someone you trust.',
          'Consult a lawyer quickly if someone occupies your property.',
        ],
        avoid: [
          'Do not use force to take back property — use the court.',
          'Do not buy property without verifying records at the relevant land office.',
        ],
        factsNeeded: [
          'Are you the registered owner or a lawful occupier?',
          'When was the property occupied?',
          'Is this a family or inheritance dispute?',
        ],
      },
      roman: {
        title: 'Jaidad par ghair qanooni qabza',
        summary: 'Kisi ki zameen ya ghar par bina qanooni ikhtiyar qabza karna jurm hai. Malik ya qanooni qabiz Sessions Court mein shikayat dayar kar sakta hai.',
        meaning: 'Illegal Dispossession Act 2005 kisi ki jaidad — zameen, ghar ya plot — mein bina qanooni ikhtiyar daakhil ho kar ya qabza kar ke usay hathiyane ko jurm banata hai. Malik ya qanooni qabiz seedha Sessions Court mein shikayat dayar kar sakta hai. Mehfooz khareed ke liye bai\' registered sale deed (registry) ke zariye honi chahiye.',
        why: 'Malikon aur qanooni qabizon ko qabza groups se bachane aur jaldi qanooni hal dene ke liye.',
        example: 'Nadia ka shehar mein plot hai. Uske bairoon-e-mulk hone par ek group ne chaardiwari bana kar qabza kar liya. Nadia ke numainde ne registry ke kaghzat ke sath Sessions Court mein Illegal Dispossession Act ke tehat shikayat dayar ki.',
        allowed: [
          'Sessions Court mein Illegal Dispossession Act ke tehat shikayat.',
          'Qabze ya declaration ke liye civil daawa.',
          'Khareedne se pehle malkiyat ka record check karna.',
        ],
        notAllowed: [
          'Zabardasti ya dhoke se kisi ki jaidad par qabza.',
          'Jaidad ke daawe ke liye jaali kaghzat.',
          'Sirf stamp paper agreement par zameen khareedna bina registered sale deed (is se malkiyat muntaqil nahi bhi ho sakti).',
        ],
        consequences: 'Illegal Dispossession Act dafa 3 ke tehat: 10 saal tak qaid aur jurmana, aur adalat harjane aur jaidad wapas dilane ka hukm de sakti hai. Ye zyada se zyada had hai — adalat haqaiq dekh kar faisla karti hai.',
        exceptions: [
          'Ye Act ghair qanooni qabze ke liye hai. Malkiyat, wirasat ya kirayedari ke asal tanaze mein civil muqadma zaroori ho sakta hai.',
        ],
        canDo: [
          'Registry, intiqal aur tax record ki copies rakhein.',
          'Apni jaidad ka bakaidagi se chakkar lagayen ya kisi bharose wale ko muqarrar karein.',
          'Qabza ho to fauran wakeel se mashwara karein.',
        ],
        avoid: [
          'Jaidad wapas lene ke liye taqat ka istemal na karein — adalat jayen.',
          'Mutalliqa land office mein record check kiye baghair jaidad na khareedein.',
        ],
        factsNeeded: [
          'Kya aap registered malik ya qanooni qabiz hain?',
          'Qabza kab hua?',
          'Kya ye khandani ya wirasati tanaza hai?',
        ],
      },
      ur: {
        title: 'جائیداد پر غیر قانونی قبضہ',
        summary: 'کسی کی زمین یا گھر پر بغیر قانونی اختیار قبضہ کرنا جرم ہے۔ مالک یا قانونی قابض سیشن کورٹ میں شکایت دائر کر سکتا ہے۔',
        meaning: 'ناجائز بے دخلی ایکٹ 2005 کسی کی جائیداد — زمین، گھر یا پلاٹ — میں بغیر قانونی اختیار داخل ہو کر یا قبضہ کر کے اسے ہتھیانے کو جرم بناتا ہے۔ مالک یا قانونی قابض براہِ راست سیشن کورٹ میں شکایت دائر کر سکتا ہے۔ محفوظ خریداری کے لیے بیع رجسٹرڈ بیع نامہ (رجسٹری) کے ذریعے ہونی چاہیے۔',
        why: 'مالکان اور قانونی قابضین کو قبضہ گروپوں سے بچانے اور جلد قانونی حل دینے کے لیے۔',
        example: 'نادیہ کا شہر میں پلاٹ ہے۔ اس کے بیرونِ ملک ہونے پر ایک گروپ نے چار دیواری بنا کر قبضہ کر لیا۔ نادیہ کے نمائندے نے رجسٹری کے کاغذات کے ساتھ سیشن کورٹ میں ناجائز بے دخلی ایکٹ کے تحت شکایت دائر کی۔',
        allowed: [
          'سیشن کورٹ میں ناجائز بے دخلی ایکٹ کے تحت شکایت۔',
          'قبضے یا استقرارِ حق کے لیے دیوانی دعویٰ۔',
          'خریدنے سے پہلے ملکیت کا ریکارڈ چیک کرنا۔',
        ],
        notAllowed: [
          'زبردستی یا دھوکے سے کسی کی جائیداد پر قبضہ۔',
          'جائیداد کے دعوے کے لیے جعلی کاغذات۔',
          'صرف اسٹامپ پیپر معاہدے پر زمین خریدنا بغیر رجسٹرڈ بیع نامہ (اس سے ملکیت منتقل نہیں بھی ہو سکتی)۔',
        ],
        consequences: 'ناجائز بے دخلی ایکٹ دفعہ 3 کے تحت: 10 سال تک قید اور جرمانہ، اور عدالت ہرجانے اور جائیداد واپس دلانے کا حکم دے سکتی ہے۔ یہ زیادہ سے زیادہ حد ہے — عدالت حقائق دیکھ کر فیصلہ کرتی ہے۔',
        exceptions: [
          'یہ ایکٹ غیر قانونی قبضے کے لیے ہے۔ ملکیت، وراثت یا کرایہ داری کے اصل تنازعے میں دیوانی مقدمہ ضروری ہو سکتا ہے۔',
        ],
        canDo: [
          'رجسٹری، انتقال اور ٹیکس ریکارڈ کی کاپیاں رکھیں۔',
          'اپنی جائیداد کا باقاعدگی سے چکر لگائیں یا کسی بھروسے والے کو مقرر کریں۔',
          'قبضہ ہو تو فوراً وکیل سے مشورہ کریں۔',
        ],
        avoid: [
          'جائیداد واپس لینے کے لیے طاقت کا استعمال نہ کریں — عدالت جائیں۔',
          'متعلقہ لینڈ آفس میں ریکارڈ چیک کیے بغیر جائیداد نہ خریدیں۔',
        ],
        factsNeeded: [
          'کیا آپ رجسٹرڈ مالک یا قانونی قابض ہیں؟',
          'قبضہ کب ہوا؟',
          'کیا یہ خاندانی یا وراثتی تنازعہ ہے؟',
        ],
      },
    },
  },
];
