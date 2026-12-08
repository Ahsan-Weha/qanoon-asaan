import { SRC } from './sources.js';

const ref = (act, section, jurisdiction, url, note = '') => ({ act, section, jurisdiction, url, note });

export const CRIME_TOPICS = [
  // 15 ────────────────────────────────────────────────────────────
  {
    slug: 'theft',
    sections: ['crimes'],
    category: 'criminal',
    icon: 'hand',
    order: 15,
    jurisdiction: { level: 'federal', provinces: [] },
    keywords: [
      'chori ho gaya', 'chori hui', 'chura liya', 'snatching', 'chheen liya', 'cheena', 'dacoity', 'daketi', 'robbery', 'loot', 'loot liya', 'چھین', 'ڈکیتی', 'لوٹ','theft', 'steal', 'stolen', 'stole', 'chori', 'chor', 'churaya', 'mobile chori', 'pickpocket', 'mobile', 'phone', 'bike', 'motorcycle', 'wallet', 'purse', 'snatch', 'موبائل', 'فون', 'بٹوہ', 'جیب', 'چوری', 'چور'],
    related: ['fir-registration'],
    references: [
      ref('Pakistan Penal Code, 1860', 'Section 378', 'federal', SRC.pakistanCode, 'Definition of theft.'),
      ref('Pakistan Penal Code, 1860', 'Section 379', 'federal', SRC.pakistanCode, 'Punishment for theft.'),
      ref('Pakistan Penal Code, 1860', 'Section 380', 'federal', SRC.pakistanCode, 'Theft in a dwelling house.'),
    ],
    i18n: {
      en: {
        title: 'Theft',
        summary: 'Dishonestly taking movable property out of someone\'s possession without consent is theft.',
        meaning: 'Theft means dishonestly taking a movable thing (like money, a phone or a bike) out of someone\'s possession without their consent. The key word is "dishonestly" — there must be an intention to cause wrongful gain or loss.',
        example: 'Imran picks up a colleague\'s mobile phone from her desk and sells it. This is theft under PPC section 378.',
        notAllowed: [
          'Taking someone\'s belongings without permission, intending to keep them.',
          'Taking things from a shop without paying.',
          'Buying or keeping property you know is stolen (a separate offence).',
        ],
        consequences: 'Theft (PPC 379): imprisonment up to 3 years, or fine, or both. Theft in a house or building used for living or storing property (PPC 380): up to 7 years and fine. More serious forms such as robbery carry heavier punishments. These are maximum limits — the court decides the actual sentence based on the facts, and many factors matter.',
        exceptions: [
          'If you take something honestly believing it is yours, there may be no "dishonest intention" — and so no theft.',
          'Taking something with the owner\'s consent is not theft.',
        ],
        canDo: ['Report theft at the police station of the area where it happened and get an FIR registered.', 'For a stolen phone, also keep the IMEI number and box.'],
        avoid: ['Do not take the law into your own hands or beat a suspected thief.'],
        factsNeeded: ['What was taken and where?', 'Was it taken from a house or building?', 'Was force or a weapon used? (that may be robbery, a different offence)'],
      },
      roman: {
        title: 'Chori',
        summary: 'Kisi ki ijazat ke baghair bad-niyyati se uski cheez le lena chori hai.',
        meaning: 'Chori ka matlab hai kisi ki manqoola cheez (jaise paise, phone ya bike) uski ijazat ke baghair bad-niyyati se le lena. Aham lafz "bad-niyyati" hai — ghalat faida ya nuqsan pohanchane ka irada hona chahiye.',
        example: 'Imran ne colleague ki table se uska mobile utha kar bech diya. Ye PPC dafa 378 ke tehat chori hai.',
        notAllowed: [
          'Kisi ki cheez bina ijazat rakh lene ki niyyat se lena.',
          'Dukaan se bina paise diye cheez le jana.',
          'Jaante hue chori ka maal khareedna ya rakhna (alag jurm).',
        ],
        consequences: 'Chori (PPC 379): 3 saal tak qaid, ya jurmana, ya dono. Rehaish ya saman rakhne wale ghar/imarat mein chori (PPC 380): 7 saal tak aur jurmana. Daketi jaise sangeen jurm mein saza zyada hai. Ye zyada se zyada had hai — asal saza adalat haqaiq dekh kar tay karti hai.',
        exceptions: [
          'Agar aap imaandari se samajh kar koi cheez lein ke wo aapki hai, to "bad-niyyati" nahi — is liye chori nahi.',
          'Malik ki ijazat se cheez lena chori nahi.',
        ],
        canDo: ['Jis ilaqe mein chori hui wahan ke thane mein report karein aur FIR darj karwayen.', 'Chori ke phone ke liye IMEI number aur dabba sambhal kar rakhein.'],
        avoid: ['Qanoon apne haath mein na lein ya mashkook chor ko na maarein.'],
        factsNeeded: ['Kya cheez li gayi aur kahan se?', 'Kya ghar ya imarat se li gayi?', 'Kya zabardasti ya hathiyar istemal hua? (ye daketi ho sakti hai, alag jurm)'],
      },
      ur: {
        title: 'چوری',
        summary: 'کسی کی اجازت کے بغیر بدنیتی سے اس کی چیز لے لینا چوری ہے۔',
        meaning: 'چوری کا مطلب ہے کسی کی منقولہ چیز (جیسے پیسے، فون یا موٹر سائیکل) اس کی اجازت کے بغیر بدنیتی سے لے لینا۔ اہم لفظ "بدنیتی" ہے — ناجائز فائدہ یا نقصان پہنچانے کا ارادہ ہونا چاہیے۔',
        example: 'عمران نے ساتھی کی میز سے اس کا موبائل اٹھا کر بیچ دیا۔ یہ دفعہ 378 کے تحت چوری ہے۔',
        notAllowed: [
          'کسی کی چیز بغیر اجازت رکھ لینے کی نیت سے لینا۔',
          'دکان سے بغیر پیسے دیے چیز لے جانا۔',
          'جانتے ہوئے چوری کا مال خریدنا یا رکھنا (الگ جرم)۔',
        ],
        consequences: 'چوری (دفعہ 379): 3 سال تک قید، یا جرمانہ، یا دونوں۔ رہائش یا سامان رکھنے والے گھر/عمارت میں چوری (دفعہ 380): 7 سال تک اور جرمانہ۔ ڈکیتی جیسے سنگین جرائم میں سزا زیادہ ہے۔ یہ زیادہ سے زیادہ حد ہے — اصل سزا عدالت حقائق دیکھ کر طے کرتی ہے۔',
        exceptions: [
          'اگر آپ ایمانداری سے سمجھ کر کوئی چیز لیں کہ وہ آپ کی ہے، تو "بدنیتی" نہیں — اس لیے چوری نہیں۔',
          'مالک کی اجازت سے چیز لینا چوری نہیں۔',
        ],
        canDo: ['جس علاقے میں چوری ہوئی وہاں کے تھانے میں رپورٹ کریں اور ایف آئی آر درج کروائیں۔', 'چوری کے فون کے لیے آئی ایم ای آئی نمبر اور ڈبہ سنبھال کر رکھیں۔'],
        avoid: ['قانون اپنے ہاتھ میں نہ لیں یا مشکوک چور کو نہ ماریں۔'],
        factsNeeded: ['کیا چیز لی گئی اور کہاں سے؟', 'کیا گھر یا عمارت سے لی گئی؟', 'کیا زبردستی یا ہتھیار استعمال ہوا؟ (یہ ڈکیتی ہو سکتی ہے، الگ جرم)'],
      },
    },
  },

  // 16 ────────────────────────────────────────────────────────────
  {
    slug: 'cheating-and-fraud',
    sections: ['crimes'],
    category: 'criminal',
    icon: 'badge-alert',
    order: 16,
    jurisdiction: { level: 'federal', provinces: [] },
    keywords: [
      'paise le kar bhaag', 'paise wapis nahi', 'advance liya', 'fake call', 'lottery', 'inaam', 'bisp', 'account se paise', 'paise kat gaye', 'لاٹری', 'انعام', 'دھوکا',
      'fraud', 'cheat', 'cheating', 'cheated', 'dhoka', 'dhokha', 'scam', 'scammer', 'fake', 'online fraud', 'jazzcash', 'easypaisa',
      'bank fraud', 'investment scam', 'otp', 'دھوکہ', 'فراڈ', 'جعلسازی', 'اسکیم',
    ],
    related: ['online-harassment', 'dishonoured-cheque'],
    references: [
      ref('Pakistan Penal Code, 1860', 'Sections 415 and 417', 'federal', SRC.pakistanCode, 'Cheating and its punishment.'),
      ref('Pakistan Penal Code, 1860', 'Section 420', 'federal', SRC.pakistanCode, 'Cheating and dishonestly inducing delivery of property.'),
      ref('Prevention of Electronic Crimes Act, 2016', 'Section 14', 'federal', SRC.pakistanCode, 'Electronic fraud.'),
    ],
    i18n: {
      en: {
        title: 'Cheating and fraud (including online scams)',
        summary: 'Deceiving someone to get their money or property is cheating. Online fraud is a separate crime under PECA.',
        meaning: 'Cheating means deceiving someone — with lies or tricks — to make them hand over money or property, or do something they would not otherwise do, causing them harm. When this is done using phones, apps or the internet, it can also be electronic fraud under PECA.',
        example: 'A caller pretends to be from a bank and tricks Farhan into sharing his OTP, then empties his account. This may be cheating under PPC 420 and electronic fraud under PECA section 14.',
        notAllowed: [
          'Pretending to be someone else (a bank, a company, an official) to get money.',
          'Selling something that does not exist, or taking advance money with no intention to deliver.',
          'Fake investment or job schemes.',
        ],
        consequences: 'Cheating (PPC 417): up to 1 year, or fine, or both. Cheating and dishonestly inducing delivery of property (PPC 420): up to 7 years and fine. Electronic fraud (PECA 14): up to 2 years or fine up to Rs 10 million, or both. These are maximum limits; actual sentences depend on the facts.',
        exceptions: [
          'A simple failure to pay back money or fulfil a contract is not always cheating. Cheating needs dishonest intention from the start; otherwise it may be a civil dispute.',
        ],
        canDo: [
          'Call your bank immediately to block the account or card.',
          'Report online fraud to NCCIA and other fraud to the police.',
          'Keep screenshots, call logs and transaction IDs.',
        ],
        avoid: ['Never share OTPs, PINs or passwords with anyone — banks do not ask for them.'],
        factsNeeded: ['Was it online or in person?', 'How much money was lost, and how was it transferred?', 'Was there a lie from the start, or a business deal that went wrong?'],
      },
      roman: {
        title: 'Dhoka dahi aur fraud (online scams samait)',
        summary: 'Kisi ko dhoka de kar uske paise ya jaidad lena dhoka dahi hai. Online fraud PECA ke tehat alag jurm hai.',
        meaning: 'Dhoka dahi ka matlab hai kisi ko jhoot ya chaal se is tarah dhoka dena ke wo paise ya jaidad de de, ya aisa kaam kare jo warna na karta, aur usay nuqsan ho. Jab ye phone, apps ya internet se ho to ye PECA ke tehat electronic fraud bhi ho sakta hai.',
        example: 'Ek caller ne bank ka numainda ban kar Farhan se OTP le liya aur uska account khaali kar diya. Ye PPC 420 ke tehat dhoka dahi aur PECA dafa 14 ke tehat electronic fraud ho sakta hai.',
        notAllowed: [
          'Paise ke liye koi aur (bank, company, officer) ban kar pesh hona.',
          'Na-mojood cheez bechna, ya dene ki niyyat ke baghair advance lena.',
          'Jaali investment ya naukri schemes.',
        ],
        consequences: 'Dhoka dahi (PPC 417): 1 saal tak, ya jurmana, ya dono. Dhoka de kar maal hasil karna (PPC 420): 7 saal tak aur jurmana. Electronic fraud (PECA 14): 2 saal tak ya 1 crore rupay tak jurmana, ya dono. Ye zyada se zyada had hai; asal saza haqaiq par munhasir hai.',
        exceptions: [
          'Sirf qarz wapas na karna ya muahida poora na karna hamesha dhoka dahi nahi. Dhoka dahi ke liye shuru se bad-niyyati zaroori hai; warna ye civil tanaza ho sakta hai.',
        ],
        canDo: [
          'Account ya card band karwane ke liye fauran bank ko call karein.',
          'Online fraud NCCIA ko aur doosra fraud police ko report karein.',
          'Screenshots, call logs aur transaction IDs mehfooz rakhein.',
        ],
        avoid: ['Kabhi kisi ko OTP, PIN ya password na batayen — bank ye nahi maangta.'],
        factsNeeded: ['Ye online hua ya aamne saamne?', 'Kitne paise gaye aur kaise transfer hue?', 'Kya shuru se jhoot tha, ya karobari muamla bigar gaya?'],
      },
      ur: {
        title: 'دھوکہ دہی اور فراڈ (آن لائن اسکیمز سمیت)',
        summary: 'کسی کو دھوکہ دے کر اس کے پیسے یا جائیداد لینا دھوکہ دہی ہے۔ آن لائن فراڈ پیکا کے تحت الگ جرم ہے۔',
        meaning: 'دھوکہ دہی کا مطلب ہے کسی کو جھوٹ یا چال سے اس طرح دھوکہ دینا کہ وہ پیسے یا جائیداد دے دے، یا ایسا کام کرے جو ورنہ نہ کرتا، اور اسے نقصان ہو۔ جب یہ فون، ایپس یا انٹرنیٹ سے ہو تو یہ پیکا کے تحت الیکٹرانک فراڈ بھی ہو سکتا ہے۔',
        example: 'ایک کالر نے بینک کا نمائندہ بن کر فرحان سے او ٹی پی لے لیا اور اس کا اکاؤنٹ خالی کر دیا۔ یہ دفعہ 420 کے تحت دھوکہ دہی اور پیکا دفعہ 14 کے تحت الیکٹرانک فراڈ ہو سکتا ہے۔',
        notAllowed: [
          'پیسوں کے لیے کوئی اور (بینک، کمپنی، افسر) بن کر پیش ہونا۔',
          'غیر موجود چیز بیچنا، یا دینے کی نیت کے بغیر ایڈوانس لینا۔',
          'جعلی سرمایہ کاری یا نوکری اسکیمیں۔',
        ],
        consequences: 'دھوکہ دہی (دفعہ 417): 1 سال تک، یا جرمانہ، یا دونوں۔ دھوکہ دے کر مال حاصل کرنا (دفعہ 420): 7 سال تک اور جرمانہ۔ الیکٹرانک فراڈ (پیکا 14): 2 سال تک یا 1 کروڑ روپے تک جرمانہ، یا دونوں۔ یہ زیادہ سے زیادہ حد ہے؛ اصل سزا حقائق پر منحصر ہے۔',
        exceptions: [
          'صرف قرض واپس نہ کرنا یا معاہدہ پورا نہ کرنا ہمیشہ دھوکہ دہی نہیں۔ دھوکہ دہی کے لیے شروع سے بدنیتی ضروری ہے؛ ورنہ یہ دیوانی تنازعہ ہو سکتا ہے۔',
        ],
        canDo: [
          'اکاؤنٹ یا کارڈ بند کروانے کے لیے فوراً بینک کو کال کریں۔',
          'آن لائن فراڈ این سی سی آئی اے کو اور دوسرا فراڈ پولیس کو رپورٹ کریں۔',
          'اسکرین شاٹس، کال لاگز اور ٹرانزیکشن آئی ڈیز محفوظ رکھیں۔',
        ],
        avoid: ['کبھی کسی کو او ٹی پی، پن یا پاس ورڈ نہ بتائیں — بینک یہ نہیں مانگتا۔'],
        factsNeeded: ['یہ آن لائن ہوا یا آمنے سامنے؟', 'کتنے پیسے گئے اور کیسے منتقل ہوئے؟', 'کیا شروع سے جھوٹ تھا، یا کاروباری معاملہ بگڑ گیا؟'],
      },
    },
  },

  // 17 ────────────────────────────────────────────────────────────
  {
    slug: 'criminal-intimidation',
    sections: ['crimes'],
    category: 'criminal',
    icon: 'alert-triangle',
    order: 17,
    jurisdiction: { level: 'federal', provinces: [] },
    keywords: [
      'dhamki di', 'maarne ki dhamki', 'jaan se maar', 'dhamkiyan de raha', 'dara raha', 'threat call', 'دھمکی دی', 'ڈرا رہا','threat', 'threaten', 'threatened', 'threatening', 'dhamki', 'dhamkiyan', 'darana', 'intimidation', 'jaan se maarne', 'phone', 'call', 'calls', 'kill', 'فون', 'کال', 'جان سے مارنے', 'دھمکی', 'دھمکیاں', 'ڈرانا'],
    related: ['online-harassment', 'fir-registration'],
    references: [
      ref('Pakistan Penal Code, 1860', 'Section 503', 'federal', SRC.pakistanCode, 'Definition of criminal intimidation.'),
      ref('Pakistan Penal Code, 1860', 'Section 506', 'federal', SRC.pakistanCode, 'Punishment for criminal intimidation.'),
    ],
    i18n: {
      en: {
        title: 'Threats (criminal intimidation)',
        summary: 'Threatening to harm someone\'s body, reputation or property to scare them or force them to do something is a crime.',
        meaning: 'Criminal intimidation means threatening someone with injury to their person, reputation or property (or to someone they care about), with the intention of causing alarm or forcing them to do — or stop doing — something.',
        example: 'A neighbour tells Kashif: "Withdraw your complaint or I will burn your shop." This may be criminal intimidation under PPC section 503.',
        notAllowed: [
          'Threatening to hurt or kill someone.',
          'Threatening to damage someone\'s property or reputation to pressure them.',
          'Sending threats by phone, message or social media (PECA may also apply).',
        ],
        consequences: 'Criminal intimidation (PPC 506): up to 2 years, or fine, or both. If the threat is to cause death or grievous hurt, or to destroy property by fire, and similar serious threats: up to 7 years, or fine, or both. These are maximum limits.',
        exceptions: ['Angry words without a real intention to cause alarm may not amount to criminal intimidation. The context matters.'],
        canDo: ['Write down or record the threat, with date and time.', 'Report it to the police; call 15 if you are in immediate danger.'],
        avoid: ['Do not threaten back.'],
        factsNeeded: ['What exactly was threatened?', 'Was the threat in person, by phone or online?', 'Do you feel in immediate danger?'],
      },
      roman: {
        title: 'Dhamkiyan (criminal intimidation)',
        summary: 'Kisi ko darane ya majboor karne ke liye uske jism, izzat ya jaidad ko nuqsan ki dhamki dena jurm hai.',
        meaning: 'Criminal intimidation ka matlab hai kisi ko uske jism, izzat ya jaidad (ya uske kisi azeez) ko nuqsan ki dhamki dena, is niyyat se ke wo khauf zada ho ya koi kaam karne — ya rokne — par majboor ho.',
        example: 'Ek parosi Kashif se kehta hai: "Apni shikayat wapas lo warna tumhari dukaan jala doonga." Ye PPC dafa 503 ke tehat criminal intimidation ho sakta hai.',
        notAllowed: [
          'Kisi ko zakhmi karne ya maarne ki dhamki.',
          'Dabao ke liye jaidad ya izzat ko nuqsan ki dhamki.',
          'Phone, message ya social media par dhamkiyan (PECA bhi laagu ho sakta hai).',
        ],
        consequences: 'Criminal intimidation (PPC 506): 2 saal tak, ya jurmana, ya dono. Agar dhamki maut ya shadeed zarar, ya aag se jaidad tabah karne jaisi sangeen ho: 7 saal tak, ya jurmana, ya dono. Ye zyada se zyada had hai.',
        exceptions: ['Ghusse ke alfaaz jin mein khauf dene ka asal irada na ho, zaroori nahi ke criminal intimidation hon. Halaat aham hain.'],
        canDo: ['Dhamki tareekh aur waqt ke sath likhein ya record karein.', 'Police ko report karein; fori khatra ho to 15 par call karein.'],
        avoid: ['Jawab mein dhamki na dein.'],
        factsNeeded: ['Bilkul kya dhamki di gayi?', 'Dhamki aamne saamne, phone par ya online thi?', 'Kya aap fori khatra mehsoos karte hain?'],
      },
      ur: {
        title: 'دھمکیاں (مجرمانہ تخویف)',
        summary: 'کسی کو ڈرانے یا مجبور کرنے کے لیے اس کے جسم، عزت یا جائیداد کو نقصان کی دھمکی دینا جرم ہے۔',
        meaning: 'مجرمانہ تخویف کا مطلب ہے کسی کو اس کے جسم، عزت یا جائیداد (یا اس کے کسی عزیز) کو نقصان کی دھمکی دینا، اس نیت سے کہ وہ خوفزدہ ہو یا کوئی کام کرنے — یا روکنے — پر مجبور ہو۔',
        example: 'ایک پڑوسی کاشف سے کہتا ہے: "اپنی شکایت واپس لو ورنہ تمہاری دکان جلا دوں گا۔" یہ دفعہ 503 کے تحت مجرمانہ تخویف ہو سکتی ہے۔',
        notAllowed: [
          'کسی کو زخمی کرنے یا مارنے کی دھمکی۔',
          'دباؤ کے لیے جائیداد یا عزت کو نقصان کی دھمکی۔',
          'فون، پیغام یا سوشل میڈیا پر دھمکیاں (پیکا بھی لاگو ہو سکتا ہے)۔',
        ],
        consequences: 'مجرمانہ تخویف (دفعہ 506): 2 سال تک، یا جرمانہ، یا دونوں۔ اگر دھمکی موت یا شدید ضرر، یا آگ سے جائیداد تباہ کرنے جیسی سنگین ہو: 7 سال تک، یا جرمانہ، یا دونوں۔ یہ زیادہ سے زیادہ حد ہے۔',
        exceptions: ['غصے کے الفاظ جن میں خوف دینے کا اصل ارادہ نہ ہو، ضروری نہیں کہ مجرمانہ تخویف ہوں۔ حالات اہم ہیں۔'],
        canDo: ['دھمکی تاریخ اور وقت کے ساتھ لکھیں یا ریکارڈ کریں۔', 'پولیس کو رپورٹ کریں؛ فوری خطرہ ہو تو 15 پر کال کریں۔'],
        avoid: ['جواب میں دھمکی نہ دیں۔'],
        factsNeeded: ['بالکل کیا دھمکی دی گئی؟', 'دھمکی آمنے سامنے، فون پر یا آن لائن تھی؟', 'کیا آپ فوری خطرہ محسوس کرتے ہیں؟'],
      },
    },
  },

  // 18 ────────────────────────────────────────────────────────────
  {
    slug: 'dishonoured-cheque',
    sections: ['crimes'],
    category: 'criminal',
    icon: 'receipt',
    order: 18,
    jurisdiction: { level: 'federal', provinces: [] },
    keywords: [
      'cheque wapas', 'cheque dishonour', 'paise wapas nahi kar raha', 'udhaar wapas', 'loan wapas', 'قرض واپس','cheque', 'check bounce', 'cheque bounce', 'bounced', 'dishonoured', 'dishonored', 'qarz', 'loan', 'payment', 'udhaar', 'چیک', 'باؤنس', 'قرض', 'ادھار', '489-f', '489f'],
    related: ['cheating-and-fraud'],
    references: [
      ref('Pakistan Penal Code, 1860', 'Section 489-F', 'federal', SRC.pakistanCode, 'Dishonestly issuing a cheque that is dishonoured.'),
      ref('Code of Civil Procedure, 1908', 'Order XXXVII', 'federal', SRC.pakistanCode, 'Summary procedure for suits on negotiable instruments such as cheques.'),
    ],
    i18n: {
      en: {
        title: 'Bounced (dishonoured) cheque',
        summary: 'Dishonestly giving a cheque for a loan or obligation that then bounces can be a crime. You can also recover the money through a civil suit.',
        meaning: 'Under PPC section 489-F, if someone dishonestly issues a cheque to repay a loan or fulfil an obligation, and the cheque is dishonoured on presentation, it is an offence. Separately, the person who received the cheque can file a civil suit to recover the money through a faster summary procedure.',
        example: 'Asif borrows Rs 200,000 from a friend and gives a cheque. When the friend deposits it, the bank returns it for insufficient funds. The friend can file a complaint under section 489-F and/or a civil recovery suit.',
        notAllowed: [
          'Giving a cheque for a debt while knowing there is not enough money in the account.',
          'Closing the account or stopping payment dishonestly after giving the cheque.',
        ],
        consequences: 'PPC 489-F: imprisonment up to 3 years, or fine, or both. This is the maximum; the court decides based on the facts.',
        exceptions: [
          'The offence is not made out if the person proves they had made arrangements with their bank for the cheque to be paid and the bank was at fault (the burden of proof is on the accused).',
          'The cheque must be for repayment of a loan or fulfilment of an obligation.',
        ],
        canDo: ['Keep the bounced cheque and the bank\'s return memo.', 'Consult a lawyer about a criminal complaint and/or a civil recovery suit.'],
        avoid: ['Do not issue cheques without enough balance.'],
        factsNeeded: ['Was the cheque for a loan or payment owed?', 'Do you have the bank\'s return memo?', 'When was the cheque presented?'],
      },
      roman: {
        title: 'Cheque bounce hona',
        summary: 'Qarz ya zimmedari ke liye bad-niyyati se cheque dena jo bounce ho jaye, jurm ho sakta hai. Aap civil daawe se paise bhi wasool kar sakte hain.',
        meaning: 'PPC dafa 489-F ke tehat agar koi qarz ki adayegi ya zimmedari poori karne ke liye bad-niyyati se cheque de, aur cheque pesh karne par bounce ho jaye, to ye jurm hai. Alag se, cheque lene wala tez summary tareeqe se paise wasool karne ka civil daawa bhi kar sakta hai.',
        example: 'Asif ne dost se 2 lakh rupay udhaar liye aur cheque diya. Dost ne jama karaya to bank ne raqam na hone par wapas kar diya. Dost dafa 489-F ke tehat shikayat aur/ya civil recovery ka daawa kar sakta hai.',
        notAllowed: [
          'Ye jaante hue qarz ke liye cheque dena ke account mein paise kaafi nahi.',
          'Cheque dene ke baad bad-niyyati se account band karna ya payment rokna.',
        ],
        consequences: 'PPC 489-F: 3 saal tak qaid, ya jurmana, ya dono. Ye zyada se zyada had hai; adalat haqaiq dekh kar faisla karti hai.',
        exceptions: [
          'Agar shakhs saabit kar de ke usne cheque ki adayegi ke liye bank se intezam kiya tha aur ghalti bank ki thi, to jurm nahi banta (saboot ka bojh mulzim par hai).',
          'Cheque qarz ki adayegi ya zimmedari poori karne ke liye hona chahiye.',
        ],
        canDo: ['Bounce cheque aur bank ka return memo sambhal kar rakhein.', 'Faujdari shikayat aur/ya civil recovery daawe ke liye wakeel se mashwara karein.'],
        avoid: ['Kaafi balance ke baghair cheque na dein.'],
        factsNeeded: ['Kya cheque qarz ya wajib-ul-ada raqam ke liye tha?', 'Kya aapke paas bank ka return memo hai?', 'Cheque kab pesh kiya gaya?'],
      },
      ur: {
        title: 'چیک باؤنس ہونا',
        summary: 'قرض یا ذمہ داری کے لیے بدنیتی سے چیک دینا جو باؤنس ہو جائے، جرم ہو سکتا ہے۔ آپ دیوانی دعوے سے پیسے بھی وصول کر سکتے ہیں۔',
        meaning: 'تعزیراتِ پاکستان دفعہ 489-ایف کے تحت اگر کوئی قرض کی ادائیگی یا ذمہ داری پوری کرنے کے لیے بدنیتی سے چیک دے، اور چیک پیش کرنے پر باؤنس ہو جائے، تو یہ جرم ہے۔ الگ سے، چیک لینے والا تیز سمری طریقے سے پیسے وصول کرنے کا دیوانی دعویٰ بھی کر سکتا ہے۔',
        example: 'آصف نے دوست سے 2 لاکھ روپے ادھار لیے اور چیک دیا۔ دوست نے جمع کروایا تو بینک نے رقم نہ ہونے پر واپس کر دیا۔ دوست دفعہ 489-ایف کے تحت شکایت اور/یا دیوانی وصولی کا دعویٰ کر سکتا ہے۔',
        notAllowed: [
          'یہ جانتے ہوئے قرض کے لیے چیک دینا کہ اکاؤنٹ میں پیسے کافی نہیں۔',
          'چیک دینے کے بعد بدنیتی سے اکاؤنٹ بند کرنا یا ادائیگی روکنا۔',
        ],
        consequences: 'دفعہ 489-ایف: 3 سال تک قید، یا جرمانہ، یا دونوں۔ یہ زیادہ سے زیادہ حد ہے؛ عدالت حقائق دیکھ کر فیصلہ کرتی ہے۔',
        exceptions: [
          'اگر شخص ثابت کر دے کہ اس نے چیک کی ادائیگی کے لیے بینک سے انتظام کیا تھا اور غلطی بینک کی تھی، تو جرم نہیں بنتا (ثبوت کا بوجھ ملزم پر ہے)۔',
          'چیک قرض کی ادائیگی یا ذمہ داری پوری کرنے کے لیے ہونا چاہیے۔',
        ],
        canDo: ['باؤنس چیک اور بینک کا ریٹرن میمو سنبھال کر رکھیں۔', 'فوجداری شکایت اور/یا دیوانی وصولی دعوے کے لیے وکیل سے مشورہ کریں۔'],
        avoid: ['کافی بیلنس کے بغیر چیک نہ دیں۔'],
        factsNeeded: ['کیا چیک قرض یا واجب الادا رقم کے لیے تھا؟', 'کیا آپ کے پاس بینک کا ریٹرن میمو ہے؟', 'چیک کب پیش کیا گیا؟'],
      },
    },
  },
];
