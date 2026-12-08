import { SRC } from './sources.js';

const ref = (act, section, jurisdiction, url, note = '') => ({ act, section, jurisdiction, url, note });

export const PEOPLE_TOPICS = [
  // 9 ─────────────────────────────────────────────────────────────
  {
    slug: 'womens-rights',
    sections: ['rights', 'laws'],
    category: 'family',
    icon: 'heart-handshake',
    order: 9,
    jurisdiction: { level: 'mixed', provinces: [] },
    keywords: [
      'مارتا', 'مارا', 'پیٹتا', 'مارتی',
      'husband', 'shohar', 'susral', 'in-laws', 'maar peet', 'marta', 'maarta', 'beats me', 'abuse', 'zulm', 'tashaddud', 'jahez', 'dowry', 'ghar se nikal', 'nikal diya', 'شوہر', 'سسرال', 'مار پیٹ', 'جہیز', 'ظلم',
      'women', 'woman', 'aurat', 'khawateen', 'female', 'wife', 'biwi', 'domestic violence', 'gharelu tashaddud', 'violence', 'beating',
      'inheritance', 'wirasat', 'jaidad', 'jaedad', 'behan', 'bahen', 'sister', 'daughter', 'beti', 'جائیداد', 'بہن', 'بیٹی', 'virasat', 'property share', 'hissa', 'harassment', 'eve teasing', 'equal', 'barabari',
      'خواتین', 'عورت', 'گھریلو تشدد', 'وراثت', 'حصہ', 'ہراسانی',
    ],
    related: ['workplace-harassment', 'online-harassment', 'nikah-and-divorce'],
    references: [
      ref('Constitution of Pakistan, 1973', 'Articles 25 and 34', 'federal', SRC.pakistanCode, 'Equality before law; no discrimination on the basis of sex; full participation of women in national life.'),
      ref('Pakistan Penal Code, 1860', 'Section 509', 'federal', SRC.pakistanCode, 'Insulting the modesty of a woman and sexual harassment.'),
      ref('Pakistan Penal Code, 1860', 'Section 498A', 'federal', SRC.pakistanCode, 'Depriving a woman of her inheritance by deceitful or illegal means.'),
      ref('Punjab Protection of Women against Violence Act, 2016', '', 'punjab', SRC.punjabCode),
      ref('Sindh Domestic Violence (Prevention and Protection) Act, 2013', '', 'sindh', SRC.sindhAssembly),
      ref('Khyber Pakhtunkhwa Domestic Violence against Women (Prevention and Protection) Act, 2021', '', 'kp', SRC.kpCode),
      ref('Balochistan Domestic Violence (Prevention and Protection) Act, 2014', '', 'balochistan', SRC.balochistanAssembly),
      ref('Domestic Violence (Prevention and Protection) Act, 2020', '', 'ict', SRC.pakistanCode),
    ],
    provincialNotes: [
      { province: 'punjab', act: 'Punjab Protection of Women against Violence Act, 2016', text: { en: 'Punjab\'s law allows protection orders, residence orders and monetary orders for women facing violence.', roman: 'Punjab ka qanoon tashaddud ka shikar khawateen ke liye protection, residence aur monetary orders ki ijazat deta hai.', ur: 'پنجاب کا قانون تشدد کا شکار خواتین کے لیے تحفظ، رہائش اور مالی احکامات کی اجازت دیتا ہے۔' } },
      { province: 'sindh', act: 'Sindh Domestic Violence (Prevention and Protection) Act, 2013', text: { en: 'Sindh\'s law covers domestic violence against women, children and other vulnerable persons, and allows protection orders.', roman: 'Sindh ka qanoon khawateen, bachon aur doosre kamzor afraad ke khilaf gharelu tashaddud ko cover karta hai aur protection orders deta hai.', ur: 'سندھ کا قانون خواتین، بچوں اور دیگر کمزور افراد کے خلاف گھریلو تشدد کا احاطہ کرتا ہے اور تحفظ کے احکامات دیتا ہے۔' } },
      { province: 'kp', act: 'KP Domestic Violence against Women (Prevention and Protection) Act, 2021', text: { en: 'KP\'s 2021 law provides protection orders and district protection committees for women facing domestic violence.', roman: 'KP ka 2021 ka qanoon gharelu tashaddud ka shikar khawateen ke liye protection orders aur district protection committees deta hai.', ur: 'خیبر پختونخوا کا 2021 کا قانون گھریلو تشدد کا شکار خواتین کے لیے تحفظ کے احکامات اور ضلعی تحفظ کمیٹیاں فراہم کرتا ہے۔' } },
      { province: 'balochistan', act: 'Balochistan Domestic Violence (Prevention and Protection) Act, 2014', text: { en: 'Balochistan\'s law allows courts to give protection orders against domestic violence.', roman: 'Balochistan ka qanoon adalat ko gharelu tashaddud ke khilaf protection orders dene ki ijazat deta hai.', ur: 'بلوچستان کا قانون عدالت کو گھریلو تشدد کے خلاف تحفظ کے احکامات دینے کی اجازت دیتا ہے۔' } },
      { province: 'ict', act: 'Domestic Violence (Prevention and Protection) Act, 2020', text: { en: 'In Islamabad, the 2020 Act provides protection orders and makes domestic violence punishable.', roman: 'Islamabad mein 2020 ka Act protection orders deta hai aur gharelu tashaddud ko qabil-e-saza banata hai.', ur: 'اسلام آباد میں 2020 کا ایکٹ تحفظ کے احکامات دیتا ہے اور گھریلو تشدد کو قابلِ سزا بناتا ہے۔' } },
    ],
    i18n: {
      en: {
        title: 'Women\'s rights',
        summary: 'Women are equal before the law. The law protects women from harassment, domestic violence and being denied their inheritance.',
        meaning: 'The Constitution says all citizens are equal and bans discrimination on the basis of sex. Criminal law punishes sexual harassment and depriving a woman of her inheritance. Each province also has its own law against domestic violence, so the exact protection depends on where you live.',
        why: 'To make sure women can live, work and own property safely and with dignity.',
        example: 'After her father dies, Rubina\'s brothers pressure her to give up her share of the land. Depriving a woman of inheritance by deceit or force is a crime under PPC section 498A. Rubina can seek help from a lawyer, the court or the relevant ombudsperson.',
        allowed: [
          'Women working, studying and owning property in their own name.',
          'Women getting their full legal share of inheritance.',
          'Seeking a protection order against domestic violence.',
        ],
        notAllowed: [
          'Sexual harassment — by words, gestures or actions.',
          'Domestic violence — physical, emotional or economic abuse.',
          'Forcing or tricking a woman into giving up her inheritance.',
        ],
        consequences: 'Sexual harassment (PPC 509): up to 3 years imprisonment or fine up to Rs 500,000, or both. Depriving a woman of inheritance (PPC 498A): imprisonment of 5 to 10 years or a fine of Rs 1 million, or both. Domestic violence penalties differ by province. These are limits set by law — the court decides the sentence.',
        canDo: [
          'Call 15 in an emergency.',
          'Contact your province\'s women\'s protection services or helpline.',
          'Seek a protection order from the court under your province\'s law.',
          'Get free legal aid where available.',
        ],
        avoid: [
          'Do not sign property documents under pressure or without reading them.',
          'Do not delete evidence such as messages or medical reports.',
        ],
        factsNeeded: [
          'Which province do you live in?',
          'Is it harassment, domestic violence or an inheritance issue?',
          'Are you in immediate danger?',
        ],
      },
      roman: {
        title: 'Khawateen ke huqooq',
        summary: 'Qanoon ki nazar mein khawateen barabar hain. Qanoon unhein harassment, gharelu tashaddud aur wirasat se mehroomi se bachata hai.',
        meaning: 'Aaeen kehta hai ke tamam shehri barabar hain aur jins ki bunyad par imtiyaz mana hai. Faujdari qanoon jinsi harassment aur aurat ko wirasat se mehroom karne par saza deta hai. Har soobe ka gharelu tashaddud ke khilaf apna qanoon bhi hai, is liye asal tahaffuz is par munhasir hai ke aap kahan rehti hain.',
        why: 'Taake khawateen izzat aur hifazat ke sath zindagi guzar sakein, kaam kar sakein aur jaidad ki malik ban sakein.',
        example: 'Walid ki wafat ke baad Rubina ke bhai us par zameen ka hissa chhorne ka dabao daalte hain. Dhoke ya zabardasti se aurat ko wirasat se mehroom karna PPC dafa 498A ke tehat jurm hai. Rubina wakeel, adalat ya mutalliqa mohtasib se madad le sakti hai.',
        allowed: [
          'Khawateen ka kaam karna, parhna aur apne naam par jaidad rakhna.',
          'Khawateen ko wirasat mein poora qanooni hissa milna.',
          'Gharelu tashaddud ke khilaf protection order lena.',
        ],
        notAllowed: [
          'Jinsi harassment — alfaaz, isharon ya harkaton se.',
          'Gharelu tashaddud — jismani, jazbati ya maali zulm.',
          'Aurat ko zabardasti ya dhoke se wirasat chhorne par majboor karna.',
        ],
        consequences: 'Jinsi harassment (PPC 509): 3 saal tak qaid ya 5 lakh rupay tak jurmana, ya dono. Aurat ko wirasat se mehroom karna (PPC 498A): 5 se 10 saal qaid ya 10 lakh rupay jurmana, ya dono. Gharelu tashaddud ki sazayen har soobe mein alag hain. Ye qanoon ki muqarrar had hai — saza adalat tay karti hai.',
        canDo: [
          'Emergency mein 15 par call karein.',
          'Apne soobe ki women protection services ya helpline se rabta karein.',
          'Apne soobe ke qanoon ke tehat adalat se protection order lein.',
          'Jahan mumkin ho muft qanooni madad lein.',
        ],
        avoid: [
          'Dabao mein ya bina parhe jaidad ke kaghzat par sign na karein.',
          'Messages ya medical reports jaise saboot delete na karein.',
        ],
        factsNeeded: [
          'Aap kis soobe mein rehti hain?',
          'Masla harassment, gharelu tashaddud ya wirasat ka hai?',
          'Kya aapko fori khatra hai?',
        ],
      },
      ur: {
        title: 'خواتین کے حقوق',
        summary: 'قانون کی نظر میں خواتین برابر ہیں۔ قانون انہیں ہراسانی، گھریلو تشدد اور وراثت سے محرومی سے بچاتا ہے۔',
        meaning: 'آئین کہتا ہے کہ تمام شہری برابر ہیں اور جنس کی بنیاد پر امتیاز ممنوع ہے۔ فوجداری قانون جنسی ہراسانی اور عورت کو وراثت سے محروم کرنے پر سزا دیتا ہے۔ ہر صوبے کا گھریلو تشدد کے خلاف اپنا قانون بھی ہے، اس لیے اصل تحفظ اس پر منحصر ہے کہ آپ کہاں رہتی ہیں۔',
        why: 'تاکہ خواتین عزت اور حفاظت کے ساتھ زندگی گزار سکیں، کام کر سکیں اور جائیداد کی مالک بن سکیں۔',
        example: 'والد کی وفات کے بعد روبینہ کے بھائی اس پر زمین کا حصہ چھوڑنے کا دباؤ ڈالتے ہیں۔ دھوکے یا زبردستی سے عورت کو وراثت سے محروم کرنا تعزیراتِ پاکستان دفعہ 498-اے کے تحت جرم ہے۔ روبینہ وکیل، عدالت یا متعلقہ محتسب سے مدد لے سکتی ہے۔',
        allowed: [
          'خواتین کا کام کرنا، پڑھنا اور اپنے نام پر جائیداد رکھنا۔',
          'خواتین کو وراثت میں پورا قانونی حصہ ملنا۔',
          'گھریلو تشدد کے خلاف تحفظ کا حکم لینا۔',
        ],
        notAllowed: [
          'جنسی ہراسانی — الفاظ، اشاروں یا حرکات سے۔',
          'گھریلو تشدد — جسمانی، جذباتی یا مالی زیادتی۔',
          'عورت کو زبردستی یا دھوکے سے وراثت چھوڑنے پر مجبور کرنا۔',
        ],
        consequences: 'جنسی ہراسانی (دفعہ 509): 3 سال تک قید یا 5 لاکھ روپے تک جرمانہ، یا دونوں۔ عورت کو وراثت سے محروم کرنا (دفعہ 498-اے): 5 سے 10 سال قید یا 10 لاکھ روپے جرمانہ، یا دونوں۔ گھریلو تشدد کی سزائیں ہر صوبے میں الگ ہیں۔ یہ قانون کی مقرر حد ہے — سزا عدالت طے کرتی ہے۔',
        canDo: [
          'ہنگامی صورت میں 15 پر کال کریں۔',
          'اپنے صوبے کی خواتین کے تحفظ کی سروس یا ہیلپ لائن سے رابطہ کریں۔',
          'اپنے صوبے کے قانون کے تحت عدالت سے تحفظ کا حکم لیں۔',
          'جہاں ممکن ہو مفت قانونی مدد لیں۔',
        ],
        avoid: [
          'دباؤ میں یا بغیر پڑھے جائیداد کے کاغذات پر دستخط نہ کریں۔',
          'پیغامات یا میڈیکل رپورٹس جیسے ثبوت ڈیلیٹ نہ کریں۔',
        ],
        factsNeeded: [
          'آپ کس صوبے میں رہتی ہیں؟',
          'مسئلہ ہراسانی، گھریلو تشدد یا وراثت کا ہے؟',
          'کیا آپ کو فوری خطرہ ہے؟',
        ],
      },
    },
  },

  // 10 ────────────────────────────────────────────────────────────
  {
    slug: 'childrens-rights',
    sections: ['rights', 'laws'],
    category: 'constitutional',
    icon: 'baby',
    order: 10,
    jurisdiction: { level: 'mixed', provinces: [] },
    keywords: [
      'beta', 'school nahi', 'kam umri', 'underage marriage', 'naukar', 'gharelu mulazim', 'domestic worker', 'maid', 'chhota bacha', 'بچی', 'گھریلو ملازم', 'اسکول',
      'child', 'children', 'bacha', 'bachay', 'bachon', 'kids', 'minor', 'nabaligh', 'school', 'education', 'taleem', 'child labour',
      'child labor', 'child marriage', 'year old', 'saal ka', 'saal ki', 'boy', 'girl', 'larka', 'larki', 'factory', 'kiln', 'bhatta', 'works', 'لڑکا', 'لڑکی', 'فیکٹری', 'kam umar', 'shadi', 'juvenile', 'under 18', 'بچہ', 'بچے', 'نابالغ', 'تعلیم', 'چائلڈ لیبر', 'کم عمری کی شادی',
    ],
    related: ['womens-rights', 'online-harassment'],
    references: [
      ref('Constitution of Pakistan, 1973', 'Article 25A', 'federal', SRC.pakistanCode, 'Free and compulsory education for all children aged 5 to 16.'),
      ref('Constitution of Pakistan, 1973', 'Article 11(3)', 'federal', SRC.pakistanCode, 'No child below 14 shall be engaged in any factory, mine or other hazardous employment.'),
      ref('Juvenile Justice System Act, 2018', '', 'federal', SRC.pakistanCode, 'Special protections for persons under 18 accused of offences.'),
      ref('Sindh Child Marriages Restraint Act, 2013', '', 'sindh', SRC.sindhAssembly),
      ref('Child Marriage Restraint Act, 1929 (as amended in Punjab, 2015)', '', 'punjab', SRC.punjabCode),
      ref('Islamabad Capital Territory Child Marriage Restraint Act, 2025', '', 'ict', SRC.pakistanCode),
    ],
    provincialNotes: [
      { province: 'sindh', act: 'Sindh Child Marriages Restraint Act, 2013', text: { en: 'In Sindh, the minimum age of marriage is 18 for both boys and girls.', roman: 'Sindh mein shadi ki kam az kam umar larkon aur larkiyon dono ke liye 18 saal hai.', ur: 'سندھ میں شادی کی کم از کم عمر لڑکوں اور لڑکیوں دونوں کے لیے 18 سال ہے۔' } },
      { province: 'ict', act: 'ICT Child Marriage Restraint Act, 2025', text: { en: 'In Islamabad, the 2025 Act sets the minimum age of marriage at 18 for both boys and girls.', roman: 'Islamabad mein 2025 ka Act larkon aur larkiyon dono ke liye shadi ki kam az kam umar 18 saal muqarrar karta hai.', ur: 'اسلام آباد میں 2025 کا ایکٹ لڑکوں اور لڑکیوں دونوں کے لیے شادی کی کم از کم عمر 18 سال مقرر کرتا ہے۔' } },
      { province: 'punjab', act: 'Child Marriage Restraint Act, 1929 (Punjab amendment 2015)', text: { en: 'In Punjab, the 1929 Act as amended in 2015 applies: the minimum age is 18 for boys and 16 for girls, with stricter penalties.', roman: 'Punjab mein 2015 mein tarmeem shuda 1929 ka Act laagu hai: kam az kam umar larkon ke liye 18 aur larkiyon ke liye 16 saal, sakht sazaon ke sath.', ur: 'پنجاب میں 2015 میں ترمیم شدہ 1929 کا ایکٹ لاگو ہے: کم از کم عمر لڑکوں کے لیے 18 اور لڑکیوں کے لیے 16 سال، سخت سزاؤں کے ساتھ۔' } },
      { province: 'kp', act: 'Child Marriage Restraint Act, 1929', text: { en: 'In KP, the 1929 Act applies: the minimum age is 18 for boys and 16 for girls.', roman: 'KP mein 1929 ka Act laagu hai: kam az kam umar larkon ke liye 18 aur larkiyon ke liye 16 saal.', ur: 'خیبر پختونخوا میں 1929 کا ایکٹ لاگو ہے: کم از کم عمر لڑکوں کے لیے 18 اور لڑکیوں کے لیے 16 سال۔' } },
      { province: 'balochistan', act: 'Child Marriage Restraint Act, 1929', text: { en: 'In Balochistan, the 1929 Act applies: the minimum age is 18 for boys and 16 for girls.', roman: 'Balochistan mein 1929 ka Act laagu hai: kam az kam umar larkon ke liye 18 aur larkiyon ke liye 16 saal.', ur: 'بلوچستان میں 1929 کا ایکٹ لاگو ہے: کم از کم عمر لڑکوں کے لیے 18 اور لڑکیوں کے لیے 16 سال۔' } },
    ],
    i18n: {
      en: {
        title: 'Children\'s rights',
        summary: 'Every child aged 5–16 has a right to free education. Children must be protected from hazardous work, early marriage and abuse.',
        meaning: 'The Constitution requires the State to provide free and compulsory education to children aged 5 to 16, and bans employing children under 14 in factories, mines and hazardous work. Children under 18 accused of crimes get special protection under the Juvenile Justice System Act 2018. The minimum age of marriage differs by province.',
        why: 'Children cannot always protect themselves. These laws help them grow up safe, healthy and educated.',
        example: 'A 12-year-old boy is made to work full-time in a brick kiln instead of going to school. This goes against his constitutional rights. Neighbours can report it to the provincial labour department or child protection authorities.',
        allowed: [
          'Free education at government schools for children aged 5–16.',
          'Separate and child-friendly handling for juveniles in the justice system.',
        ],
        notAllowed: [
          'Employing children under 14 in factories, mines or hazardous work.',
          'Marrying a child below the minimum age set by provincial law.',
          'Physical, sexual or online abuse of children.',
        ],
        consequences: 'Penalties depend on the specific offence and province. Child marriage, child labour and child abuse can all lead to imprisonment and fines. Online offences against minors under PECA carry higher punishments.',
        canDo: [
          'Call 15 if a child is in danger.',
          'Report child labour to the labour department of your province.',
          'Report child abuse to police or your province\'s child protection authority.',
        ],
        avoid: [
          'Do not ignore signs of abuse.',
          'Do not share pictures of child victims online.',
        ],
        factsNeeded: [
          'How old is the child?',
          'Which province is this in?',
          'Is the issue education, work, marriage or abuse?',
        ],
      },
      roman: {
        title: 'Bachon ke huqooq',
        summary: '5 se 16 saal ke har bache ko muft taleem ka haq hai. Bachon ko khatarnak kaam, kam umri ki shadi aur zulm se bachana zaroori hai.',
        meaning: 'Aaeen riyasat par laazim karta hai ke 5 se 16 saal ke bachon ko muft aur laazmi taleem de, aur 14 saal se kam umar bachon ko factory, kaan aur khatarnak kaam mein rakhna mana hai. Jurm ke ilzam mein 18 saal se kam bachon ko Juvenile Justice System Act 2018 ke tehat khaas tahaffuz milta hai. Shadi ki kam az kam umar har soobe mein alag hai.',
        why: 'Bache hamesha apni hifazat nahi kar sakte. Ye qawaneen unhein mehfooz, sehatmand aur taleem yafta banne mein madad dete hain.',
        example: 'Ek 12 saal ke larke se school ke bajaye bhatte par poora din kaam liya jata hai. Ye uske aaini huqooq ke khilaf hai. Parosi soobai labour department ya child protection idaron ko report kar sakte hain.',
        allowed: [
          '5 se 16 saal ke bachon ke liye sarkari schools mein muft taleem.',
          'Nizam-e-insaf mein nabaligh bachon se alag aur munasib bartao.',
        ],
        notAllowed: [
          '14 saal se kam bachon ko factory, kaan ya khatarnak kaam mein rakhna.',
          'Soobai qanoon ki kam az kam umar se pehle bache ki shadi.',
          'Bachon par jismani, jinsi ya online zulm.',
        ],
        consequences: 'Sazayen jurm aur soobe par munhasir hain. Kam umri ki shadi, child labour aur bachon par zulm sab par qaid aur jurmana ho sakta hai. PECA ke tehat nabaligh ke khilaf online jurm ki saza zyada hai.',
        canDo: [
          'Bacha khatre mein ho to 15 par call karein.',
          'Child labour apne soobe ke labour department ko report karein.',
          'Bachon par zulm police ya soobe ki child protection authority ko report karein.',
        ],
        avoid: [
          'Zulm ki alamaat ko nazar andaaz na karein.',
          'Mutasira bachon ki tasveerein online share na karein.',
        ],
        factsNeeded: [
          'Bache ki umar kya hai?',
          'Ye kis soobe mein hai?',
          'Masla taleem, kaam, shadi ya zulm ka hai?',
        ],
      },
      ur: {
        title: 'بچوں کے حقوق',
        summary: '5 سے 16 سال کے ہر بچے کو مفت تعلیم کا حق ہے۔ بچوں کو خطرناک کام، کم عمری کی شادی اور زیادتی سے بچانا ضروری ہے۔',
        meaning: 'آئین ریاست پر لازم کرتا ہے کہ 5 سے 16 سال کے بچوں کو مفت اور لازمی تعلیم دے، اور 14 سال سے کم عمر بچوں کو فیکٹری، کان اور خطرناک کام میں رکھنا ممنوع ہے۔ جرم کے الزام میں 18 سال سے کم بچوں کو جووینائل جسٹس سسٹم ایکٹ 2018 کے تحت خاص تحفظ ملتا ہے۔ شادی کی کم از کم عمر ہر صوبے میں الگ ہے۔',
        why: 'بچے ہمیشہ اپنی حفاظت نہیں کر سکتے۔ یہ قوانین انہیں محفوظ، صحت مند اور تعلیم یافتہ بننے میں مدد دیتے ہیں۔',
        example: 'ایک 12 سال کے لڑکے سے اسکول کے بجائے بھٹے پر پورا دن کام لیا جاتا ہے۔ یہ اس کے آئینی حقوق کے خلاف ہے۔ پڑوسی صوبائی محکمہ محنت یا تحفظِ اطفال کے اداروں کو رپورٹ کر سکتے ہیں۔',
        allowed: [
          '5 سے 16 سال کے بچوں کے لیے سرکاری اسکولوں میں مفت تعلیم۔',
          'نظامِ انصاف میں نابالغ بچوں سے الگ اور مناسب برتاؤ۔',
        ],
        notAllowed: [
          '14 سال سے کم بچوں کو فیکٹری، کان یا خطرناک کام میں رکھنا۔',
          'صوبائی قانون کی کم از کم عمر سے پہلے بچے کی شادی۔',
          'بچوں پر جسمانی، جنسی یا آن لائن زیادتی۔',
        ],
        consequences: 'سزائیں جرم اور صوبے پر منحصر ہیں۔ کم عمری کی شادی، چائلڈ لیبر اور بچوں سے زیادتی سب پر قید اور جرمانہ ہو سکتا ہے۔ پیکا کے تحت نابالغ کے خلاف آن لائن جرم کی سزا زیادہ ہے۔',
        canDo: [
          'بچہ خطرے میں ہو تو 15 پر کال کریں۔',
          'چائلڈ لیبر اپنے صوبے کے محکمہ محنت کو رپورٹ کریں۔',
          'بچوں سے زیادتی پولیس یا صوبے کی تحفظِ اطفال اتھارٹی کو رپورٹ کریں۔',
        ],
        avoid: [
          'زیادتی کی علامات کو نظر انداز نہ کریں۔',
          'متاثرہ بچوں کی تصاویر آن لائن شیئر نہ کریں۔',
        ],
        factsNeeded: [
          'بچے کی عمر کیا ہے؟',
          'یہ کس صوبے میں ہے؟',
          'مسئلہ تعلیم، کام، شادی یا زیادتی کا ہے؟',
        ],
      },
    },
  },

  // 11 ────────────────────────────────────────────────────────────
  {
    slug: 'workplace-harassment',
    sections: ['laws', 'rights'],
    category: 'employment',
    icon: 'briefcase',
    order: 11,
    jurisdiction: { level: 'mixed', provinces: [] },
    keywords: [
      'office mein', 'co-worker', 'coworker', 'supervisor', 'teacher', 'university', 'student', 'professor', 'naukri se nikal', 'fired', 'chhuna', 'touched me', 'یونیورسٹی', 'استاد', 'کمپنی',
      'workplace', 'office', 'daftar', 'job', 'naukri', 'boss', 'manager', 'colleague', 'harassment at work', 'kaam ki jagah', 'employer',
      'inquiry committee', 'ombudsperson', 'mohtasib', 'fospah', 'دفتر', 'نوکری', 'باس', 'کام کی جگہ', 'محتسب', 'انکوائری کمیٹی',
    ],
    related: ['womens-rights', 'online-harassment'],
    references: [
      ref('Protection against Harassment of Women at the Workplace Act, 2010', 'Sections 3, 4 and 8', 'federal', SRC.pakistanCode, 'Code of conduct, inquiry committee at every organisation, and complaint to the Ombudsperson. Applies to federal organisations and Islamabad; amended in 2022.'),
      ref('Punjab Protection against Harassment of Women at the Workplace (Amendment) Act, 2012', '', 'punjab', SRC.punjabCode),
      ref('Balochistan Protection against Harassment of Women at Workplace Act, 2016', '', 'balochistan', SRC.balochistanAssembly),
    ],
    provincialNotes: [
      { province: 'punjab', act: 'Punjab Protection against Harassment of Women at the Workplace (Amendment) Act, 2012', text: { en: 'Punjab has its own amended law and a Provincial Ombudsperson for harassment complaints.', roman: 'Punjab ka apna tarmeem shuda qanoon aur harassment shikayaat ke liye Soobai Mohtasib hai.', ur: 'پنجاب کا اپنا ترمیم شدہ قانون اور ہراسانی کی شکایات کے لیے صوبائی محتسب ہے۔' } },
      { province: 'sindh', act: 'Provincial law on harassment at the workplace', text: { en: 'Sindh has a Provincial Ombudsperson for harassment at the workplace. Check the current provincial law.', roman: 'Sindh mein kaam ki jagah harassment ke liye Soobai Mohtasib hai. Maujooda soobai qanoon check karein.', ur: 'سندھ میں کام کی جگہ ہراسانی کے لیے صوبائی محتسب ہے۔ موجودہ صوبائی قانون چیک کریں۔' } },
      { province: 'kp', act: 'Provincial law on harassment at the workplace', text: { en: 'KP has a Provincial Ombudsperson for harassment at the workplace. Check the current provincial law.', roman: 'KP mein kaam ki jagah harassment ke liye Soobai Mohtasib hai. Maujooda soobai qanoon check karein.', ur: 'خیبر پختونخوا میں کام کی جگہ ہراسانی کے لیے صوبائی محتسب ہے۔ موجودہ صوبائی قانون چیک کریں۔' } },
      { province: 'balochistan', act: 'Balochistan Protection against Harassment of Women at Workplace Act, 2016', text: { en: 'Balochistan has its own 2016 law and a Provincial Ombudsperson.', roman: 'Balochistan ka apna 2016 ka qanoon aur Soobai Mohtasib hai.', ur: 'بلوچستان کا اپنا 2016 کا قانون اور صوبائی محتسب ہے۔' } },
      { province: 'ict', act: 'Protection against Harassment of Women at the Workplace Act, 2010', text: { en: 'In Islamabad and federal organisations, complain to the Federal Ombudsperson (FOSPAH).', roman: 'Islamabad aur wafaqi idaron mein Federal Ombudsperson (FOSPAH) ko shikayat karein.', ur: 'اسلام آباد اور وفاقی اداروں میں وفاقی محتسب برائے ہراسانی (فوسپاہ) کو شکایت کریں۔' } },
    ],
    i18n: {
      en: {
        title: 'Harassment at the workplace',
        summary: 'Every organisation must have a code of conduct and an inquiry committee. You can complain inside your organisation or directly to the Ombudsperson.',
        meaning: 'Workplace harassment includes unwelcome sexual advances, requests for sexual favours, or other behaviour that creates a hostile work environment. The 2010 federal law requires every organisation to display a code of conduct and form an [[inquiry committee]]. You can also complain directly to the [[Ombudsperson|ombudsperson]]. Provinces have their own versions of this law.',
        why: 'So that everyone — especially women — can work safely and with dignity.',
        example: 'Sana\'s manager keeps making sexual comments and threatens to stop her promotion if she complains. She writes down each incident and files a complaint with her organisation\'s inquiry committee. She could also go directly to the Ombudsperson.',
        allowed: [
          'Complaining to your organisation\'s inquiry committee.',
          'Complaining directly to the Federal or Provincial Ombudsperson.',
          'Bringing evidence and witnesses.',
        ],
        notAllowed: [
          'Unwelcome sexual comments, messages or touching.',
          'Threatening someone\'s job or promotion for refusing advances.',
          'Punishing someone for making a complaint.',
        ],
        consequences: 'If harassment is proved, the employer can impose minor penalties (such as censure or withholding promotion) or major penalties (such as demotion, removal or dismissal from service, and fines). The Ombudsperson can also order compensation.',
        canDo: [
          'Write down dates, times, words used and any witnesses.',
          'Save messages and emails.',
          'File a written complaint with the inquiry committee or the Ombudsperson.',
        ],
        avoid: [
          'Do not delete evidence.',
          'Do not resign in a hurry before getting advice.',
        ],
        factsNeeded: [
          'Is your workplace a federal, provincial or private organisation?',
          'Which province is it in?',
          'Does your organisation have an inquiry committee?',
        ],
      },
      roman: {
        title: 'Kaam ki jagah harassment',
        summary: 'Har idare mein code of conduct aur inquiry committee hona zaroori hai. Aap idare ke andar ya seedha Mohtasib ko shikayat kar sakte hain.',
        meaning: 'Kaam ki jagah harassment mein na-pasandeeda jinsi peshkash, jinsi faide ka mutalba, ya aisa rawaiya shamil hai jo kaam ka mahaul dushman bana de. 2010 ka wafaqi qanoon har idare par laazim karta hai ke code of conduct lagaye aur [[inquiry committee]] banaye. Aap seedha [[Mohtasib|ombudsperson]] ko bhi shikayat kar sakte hain. Soobon ke is qanoon ke apne versions hain.',
        why: 'Taake har koi — khaas kar khawateen — hifazat aur izzat ke sath kaam kar sake.',
        example: 'Sana ka manager bar bar jinsi comments karta hai aur shikayat karne par promotion rokne ki dhamki deta hai. Wo har waqiya likhti hai aur idare ki inquiry committee mein shikayat karti hai. Wo seedha Mohtasib ke paas bhi ja sakti thi.',
        allowed: [
          'Idare ki inquiry committee ko shikayat karna.',
          'Seedha Wafaqi ya Soobai Mohtasib ko shikayat karna.',
          'Saboot aur gawah pesh karna.',
        ],
        notAllowed: [
          'Na-pasandeeda jinsi comments, messages ya chhoona.',
          'Peshkash thukrane par naukri ya promotion ki dhamki.',
          'Shikayat karne par saza dena.',
        ],
        consequences: 'Harassment saabit hone par employer chhoti saza (maslan sarzanish ya promotion rokna) ya bari saza (maslan tanazzul, naukri se nikalna aur jurmana) de sakta hai. Mohtasib harjane ka hukm bhi de sakta hai.',
        canDo: [
          'Tareekh, waqt, alfaaz aur gawah likh lein.',
          'Messages aur emails mehfooz karein.',
          'Inquiry committee ya Mohtasib ko likhit shikayat dein.',
        ],
        avoid: [
          'Saboot delete na karein.',
          'Mashwara liye baghair jaldi mein istifa na dein.',
        ],
        factsNeeded: [
          'Aapka idara wafaqi, soobai ya private hai?',
          'Ye kis soobe mein hai?',
          'Kya aapke idare mein inquiry committee hai?',
        ],
      },
      ur: {
        title: 'کام کی جگہ ہراسانی',
        summary: 'ہر ادارے میں ضابطۂ اخلاق اور انکوائری کمیٹی ہونا ضروری ہے۔ آپ ادارے کے اندر یا براہِ راست محتسب کو شکایت کر سکتے ہیں۔',
        meaning: 'کام کی جگہ ہراسانی میں ناپسندیدہ جنسی پیشکش، جنسی فائدے کا مطالبہ، یا ایسا رویہ شامل ہے جو کام کا ماحول معاندانہ بنا دے۔ 2010 کا وفاقی قانون ہر ادارے پر لازم کرتا ہے کہ ضابطۂ اخلاق آویزاں کرے اور [[انکوائری کمیٹی|inquiry committee]] بنائے۔ آپ براہِ راست [[محتسب|ombudsperson]] کو بھی شکایت کر سکتے ہیں۔ صوبوں کے اس قانون کے اپنے ورژن ہیں۔',
        why: 'تاکہ ہر کوئی — خاص طور پر خواتین — حفاظت اور عزت کے ساتھ کام کر سکے۔',
        example: 'ثنا کا مینیجر بار بار جنسی تبصرے کرتا ہے اور شکایت کرنے پر ترقی روکنے کی دھمکی دیتا ہے۔ وہ ہر واقعہ لکھتی ہے اور ادارے کی انکوائری کمیٹی میں شکایت کرتی ہے۔ وہ براہِ راست محتسب کے پاس بھی جا سکتی تھی۔',
        allowed: [
          'ادارے کی انکوائری کمیٹی کو شکایت کرنا۔',
          'براہِ راست وفاقی یا صوبائی محتسب کو شکایت کرنا۔',
          'ثبوت اور گواہ پیش کرنا۔',
        ],
        notAllowed: [
          'ناپسندیدہ جنسی تبصرے، پیغامات یا چھونا۔',
          'پیشکش ٹھکرانے پر نوکری یا ترقی کی دھمکی۔',
          'شکایت کرنے پر سزا دینا۔',
        ],
        consequences: 'ہراسانی ثابت ہونے پر آجر چھوٹی سزا (مثلاً سرزنش یا ترقی روکنا) یا بڑی سزا (مثلاً تنزلی، نوکری سے برخاستگی اور جرمانہ) دے سکتا ہے۔ محتسب ہرجانے کا حکم بھی دے سکتا ہے۔',
        canDo: [
          'تاریخ، وقت، الفاظ اور گواہ لکھ لیں۔',
          'پیغامات اور ای میلز محفوظ کریں۔',
          'انکوائری کمیٹی یا محتسب کو تحریری شکایت دیں۔',
        ],
        avoid: [
          'ثبوت ڈیلیٹ نہ کریں۔',
          'مشورہ لیے بغیر جلدی میں استعفیٰ نہ دیں۔',
        ],
        factsNeeded: [
          'آپ کا ادارہ وفاقی، صوبائی یا نجی ہے؟',
          'یہ کس صوبے میں ہے؟',
          'کیا آپ کے ادارے میں انکوائری کمیٹی ہے؟',
        ],
      },
    },
  },
];
