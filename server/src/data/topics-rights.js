import { SRC } from './sources.js';

const ref = (act, section, jurisdiction, url, note = '') => ({ act, section, jurisdiction, url, note });

export const RIGHTS_TOPICS = [
  // 5 ─────────────────────────────────────────────────────────────
  {
    slug: 'privacy',
    sections: ['rights', 'laws'],
    category: 'constitutional',
    icon: 'eye-off',
    order: 5,
    jurisdiction: { level: 'federal', provinces: [] },
    keywords: [
      'viral', 'video viral', 'pic', 'pics', 'photos', 'pictures', 'whatsapp status', 'screenshot', 'number share', 'personal information', 'data leak', 'leak', 'وائرل', 'تصاویر', 'نمبر',
      'privacy', 'private', 'picture', 'photo', 'tasveer', 'video', 'upload', 'uploaded', 'post', 'share', 'shared', 'without permission',
      'bina ijazat', 'ijazat', 'consent', 'identity', 'cnic', 'personal data', 'home', 'ghar', 'record', 'recording',
      'پرائیویسی', 'تصویر', 'ویڈیو', 'اجازت', 'شناخت',
    ],
    related: ['online-harassment', 'police-search', 'freedom-of-expression'],
    references: [
      ref('Constitution of Pakistan, 1973', 'Article 14(1)', 'federal', SRC.pakistanCode, 'The dignity of man and, subject to law, the privacy of home are inviolable.'),
      ref('Prevention of Electronic Crimes Act, 2016', 'Section 16', 'federal', SRC.pakistanCode, 'Unauthorised use of someone\'s identity information.'),
      ref('Prevention of Electronic Crimes Act, 2016', 'Section 21', 'federal', SRC.pakistanCode, 'Offences against the modesty of a person (e.g. sharing sexually explicit or morphed images).'),
      ref('Prevention of Electronic Crimes Act, 2016', 'Section 24', 'federal', SRC.pakistanCode, 'Cyber stalking — includes taking and distributing a person\'s photo or video without consent in a harmful way.'),
    ],
    i18n: {
      en: {
        title: 'Your right to privacy',
        summary: 'Your home and dignity are protected. Sharing someone\'s photos or personal data online to harm them can be a crime.',
        meaning: 'The Constitution protects your dignity and the privacy of your home. Online, the Prevention of Electronic Crimes Act (PECA) makes it an offence to misuse someone\'s identity information, or to take and share their photos or videos without consent in a way that harms them.',
        why: 'Everyone deserves to feel safe at home and online, and to control how their personal pictures and information are used.',
        example: 'Hina\'s classmate posts her photo with insulting comments to embarrass her, after she asked him not to. This may count as [[cyber stalking|cyberstalking]] under PECA section 24, and Hina can report it.',
        allowed: [
          'Sharing your own photos and information.',
          'Sharing someone\'s photo with their permission.',
          'Lawful searches by police under legal rules.',
        ],
        notAllowed: [
          'Posting someone\'s private photos or videos without consent to harass, threaten or harm them.',
          'Using someone\'s CNIC, name or personal data to impersonate them.',
          'Creating or sharing fake (edited) sexual images of a person.',
        ],
        consequences: 'Under PECA: misuse of identity information (section 16) — up to 3 years imprisonment or fine up to Rs 5 million, or both. Cyber stalking (section 24) — up to 3 years or fine up to Rs 1 million, or both. Offences against modesty (section 21) carry heavier punishment. These are maximum limits; the court decides the actual sentence based on facts.',
        exceptions: [
          'Not every photo shared without permission is a crime. Whether it is illegal depends on intent and harm — for example, a group photo shared in good faith is different from a photo posted to humiliate someone.',
        ],
        canDo: [
          'Ask the person to remove the content.',
          'Report the post to the platform (Facebook, Instagram, TikTok, etc.).',
          'Take screenshots with date and link as evidence.',
          'File a complaint with the National Cyber Crime Investigation Agency (NCCIA).',
        ],
        avoid: [
          'Do not share others\' photos without asking.',
          'Do not respond with threats or by posting their pictures in revenge.',
        ],
        steps: [
          'Save evidence: screenshots, links, usernames and dates.',
          'Report and block on the platform.',
          'Ask the person to remove it, if it is safe to do so.',
          'File a cybercrime complaint with NCCIA.',
        ],
        factsNeeded: [
          'What kind of picture or information was shared?',
          'Was it shared to embarrass, threaten or blackmail someone?',
          'Was the person a minor (under 18)?',
        ],
      },
      roman: {
        title: 'Aapka privacy ka haq',
        summary: 'Aapka ghar aur izzat mehfooz hain. Kisi ki tasveer ya zaati maloomat nuqsan pohanchane ke liye online share karna jurm ho sakta hai.',
        meaning: 'Aaeen aapki izzat aur ghar ki privacy ki hifazat karta hai. Online, Prevention of Electronic Crimes Act (PECA) ke tehat kisi ki shanakhti maloomat ka ghalat istemal, ya kisi ki tasveer ya video bina ijazat le kar is tarah share karna ke usay nuqsan ho, jurm hai.',
        why: 'Har shakhs ko ghar aur online mehfooz mehsoos karne ka haq hai, aur ye faisla karne ka bhi ke uski tasveerein aur maloomat kaise istemal hon.',
        example: 'Hina ke classmate ne mana karne ke bawajood uski tasveer tauheen-amez comments ke sath post ki taake wo sharminda ho. Ye PECA dafa 24 ke tehat [[cyber stalking|cyberstalking]] ho sakta hai, aur Hina report kar sakti hai.',
        allowed: [
          'Apni tasveerein aur maloomat share karna.',
          'Kisi ki ijazat se uski tasveer share karna.',
          'Qanooni qawaid ke mutabiq police ki talashi.',
        ],
        notAllowed: [
          'Kisi ki zaati tasveer ya video bina ijazat harass karne, dhamkane ya nuqsan ke liye post karna.',
          'Kisi ka CNIC, naam ya zaati data uska roop dharne ke liye istemal karna.',
          'Kisi ki jaali (edit ki hui) fahash tasveerein banana ya share karna.',
        ],
        consequences: 'PECA ke tehat: shanakhti maloomat ka ghalat istemal (dafa 16) — 3 saal tak qaid ya 50 lakh rupay tak jurmana, ya dono. Cyber stalking (dafa 24) — 3 saal tak ya 10 lakh rupay tak jurmana, ya dono. Dafa 21 (izzat ke khilaf jurm) mein saza zyada hai. Ye zyada se zyada had hai; asal saza adalat haqaiq dekh kar tay karti hai.',
        exceptions: [
          'Har bina ijazat share ki gayi tasveer jurm nahi hoti. Ye niyyat aur nuqsan par munhasir hai — maslan neik niyyati se share ki gayi group photo aur tazleel ke liye post ki gayi photo mein farq hai.',
        ],
        canDo: [
          'Shakhs se content hatane ka kahen.',
          'Platform (Facebook, Instagram, TikTok waghera) par report karein.',
          'Tareekh aur link ke sath screenshots saboot ke taur par rakhein.',
          'National Cyber Crime Investigation Agency (NCCIA) mein shikayat darj karein.',
        ],
        avoid: [
          'Doosron ki tasveerein bina poochhe share na karein.',
          'Jawab mein dhamki ya badle mein unki tasveerein post na karein.',
        ],
        steps: [
          'Saboot mehfooz karein: screenshots, links, usernames aur tareekhein.',
          'Platform par report aur block karein.',
          'Agar mehfooz ho to shakhs se hatane ka kahen.',
          'NCCIA mein cybercrime shikayat darj karein.',
        ],
        factsNeeded: [
          'Kis qism ki tasveer ya maloomat share hui?',
          'Kya sharminda karne, dhamkane ya blackmail ke liye share ki gayi?',
          'Kya shakhs nabaligh (18 se kam) tha?',
        ],
      },
      ur: {
        title: 'آپ کا پرائیویسی کا حق',
        summary: 'آپ کا گھر اور عزت محفوظ ہیں۔ کسی کی تصویر یا ذاتی معلومات نقصان پہنچانے کے لیے آن لائن شیئر کرنا جرم ہو سکتا ہے۔',
        meaning: 'آئین آپ کی عزت اور گھر کی پرائیویسی کا تحفظ کرتا ہے۔ آن لائن، پریوینشن آف الیکٹرانک کرائمز ایکٹ (پیکا) کے تحت کسی کی شناختی معلومات کا غلط استعمال، یا کسی کی تصویر یا ویڈیو بغیر اجازت لے کر اس طرح شیئر کرنا کہ اسے نقصان ہو، جرم ہے۔',
        why: 'ہر شخص کو گھر اور آن لائن محفوظ محسوس کرنے کا حق ہے، اور یہ فیصلہ کرنے کا بھی کہ اس کی تصاویر اور معلومات کیسے استعمال ہوں۔',
        example: 'حنا کے کلاس فیلو نے منع کرنے کے باوجود اس کی تصویر توہین آمیز تبصروں کے ساتھ پوسٹ کی تاکہ وہ شرمندہ ہو۔ یہ پیکا دفعہ 24 کے تحت [[سائبر اسٹاکنگ|cyberstalking]] ہو سکتا ہے، اور حنا رپورٹ کر سکتی ہے۔',
        allowed: [
          'اپنی تصاویر اور معلومات شیئر کرنا۔',
          'کسی کی اجازت سے اس کی تصویر شیئر کرنا۔',
          'قانونی اصولوں کے مطابق پولیس کی تلاشی۔',
        ],
        notAllowed: [
          'کسی کی ذاتی تصویر یا ویڈیو بغیر اجازت ہراساں کرنے، دھمکانے یا نقصان کے لیے پوسٹ کرنا۔',
          'کسی کا شناختی کارڈ، نام یا ذاتی ڈیٹا اس کا روپ دھارنے کے لیے استعمال کرنا۔',
          'کسی کی جعلی (ایڈٹ شدہ) فحش تصاویر بنانا یا شیئر کرنا۔',
        ],
        consequences: 'پیکا کے تحت: شناختی معلومات کا غلط استعمال (دفعہ 16) — 3 سال تک قید یا 50 لاکھ روپے تک جرمانہ، یا دونوں۔ سائبر اسٹاکنگ (دفعہ 24) — 3 سال تک یا 10 لاکھ روپے تک جرمانہ، یا دونوں۔ دفعہ 21 (عزت کے خلاف جرم) میں سزا زیادہ ہے۔ یہ زیادہ سے زیادہ حد ہے؛ اصل سزا عدالت حقائق دیکھ کر طے کرتی ہے۔',
        exceptions: [
          'ہر بغیر اجازت شیئر کی گئی تصویر جرم نہیں ہوتی۔ یہ نیت اور نقصان پر منحصر ہے — مثلاً نیک نیتی سے شیئر کی گئی گروپ فوٹو اور تذلیل کے لیے پوسٹ کی گئی تصویر میں فرق ہے۔',
        ],
        canDo: [
          'شخص سے مواد ہٹانے کا کہیں۔',
          'پلیٹ فارم (فیس بک، انسٹاگرام، ٹک ٹاک وغیرہ) پر رپورٹ کریں۔',
          'تاریخ اور لنک کے ساتھ اسکرین شاٹس ثبوت کے طور پر رکھیں۔',
          'نیشنل سائبر کرائم انویسٹیگیشن ایجنسی (این سی سی آئی اے) میں شکایت درج کریں۔',
        ],
        avoid: [
          'دوسروں کی تصاویر بغیر پوچھے شیئر نہ کریں۔',
          'جواب میں دھمکی یا بدلے میں ان کی تصاویر پوسٹ نہ کریں۔',
        ],
        steps: [
          'ثبوت محفوظ کریں: اسکرین شاٹس، لنکس، یوزر نیم اور تاریخیں۔',
          'پلیٹ فارم پر رپورٹ اور بلاک کریں۔',
          'اگر محفوظ ہو تو شخص سے ہٹانے کا کہیں۔',
          'این سی سی آئی اے میں سائبر کرائم شکایت درج کریں۔',
        ],
        factsNeeded: [
          'کس قسم کی تصویر یا معلومات شیئر ہوئی؟',
          'کیا شرمندہ کرنے، دھمکانے یا بلیک میل کے لیے شیئر کی گئی؟',
          'کیا شخص نابالغ (18 سے کم) تھا؟',
        ],
      },
    },
  },

  // 6 ─────────────────────────────────────────────────────────────
  {
    slug: 'freedom-of-expression',
    sections: ['rights', 'laws', 'crimes'],
    category: 'constitutional',
    icon: 'megaphone',
    order: 6,
    jurisdiction: { level: 'federal', provinces: [] },
    keywords: [
      'comment', 'tweet', 'twitter', 'youtube', 'vlog', 'journalist', 'sahafi', 'protest', 'ehtijaj', 'government criticism', 'jhoota ilzam', 'false accusation', 'صحافی', 'احتجاج', 'جھوٹا الزام',
      'freedom of speech', 'freedom of expression', 'speech', 'opinion', 'raye', 'bolna', 'criticise', 'criticism', 'tanqeed', 'post',
      'social media', 'defamation', 'izzat', 'badnami', 'hatak-e-izzat', 'fake news', 'jhooti khabar', 'information', 'rti',
      'right to information', 'اظہار رائے', 'تنقید', 'ہتک عزت', 'بدنامی', 'معلومات',
    ],
    related: ['online-harassment', 'privacy'],
    references: [
      ref('Constitution of Pakistan, 1973', 'Article 19', 'federal', SRC.pakistanCode, 'Freedom of speech and press, subject to reasonable restrictions imposed by law.'),
      ref('Constitution of Pakistan, 1973', 'Article 19A', 'federal', SRC.pakistanCode, 'Right to access information in matters of public importance.'),
      ref('Pakistan Penal Code, 1860', 'Sections 499 and 500', 'federal', SRC.pakistanCode, 'Defamation and its punishment, with listed exceptions.'),
      ref('Prevention of Electronic Crimes Act, 2016', 'Section 20', 'federal', SRC.pakistanCode, 'Offences against the dignity of a person (knowingly spreading false information that harms reputation or privacy).'),
    ],
    i18n: {
      en: {
        title: 'Freedom of expression — and its limits',
        summary: 'You can share your opinions and criticise, but the law places limits — such as on spreading lies that damage someone\'s reputation.',
        meaning: 'Article 19 of the Constitution gives every citizen freedom of speech. This freedom has "reasonable restrictions" set by law — for example for public order, decency, contempt of court, or incitement to an offence. Spreading false claims that harm someone\'s reputation can be [[defamation]].',
        why: 'Free speech lets people share ideas and hold power to account. Limits protect people\'s dignity and public safety.',
        example: 'Ahmed writes a review: "The service at this restaurant was slow and the food was cold." That is an honest opinion. If he falsely writes "The owner is a thief", without any truth, that could be defamation.',
        allowed: [
          'Sharing your honest opinion or a fair review.',
          'Criticising government policies or the public conduct of officials in good faith.',
          'Asking public bodies for information under right-to-information laws.',
        ],
        notAllowed: [
          'Knowingly spreading false claims that harm someone\'s reputation.',
          'Inciting violence or hatred.',
          'Contempt of court.',
        ],
        consequences: 'Defamation (PPC section 500): simple imprisonment up to 2 years, or fine, or both. Online, knowingly spreading false information that harms a person\'s reputation or privacy (PECA section 20): up to 3 years or fine up to Rs 1 million, or both. Defamation can also lead to a civil claim for damages. These are maximum limits, not automatic sentences.',
        exceptions: [
          'The PPC lists exceptions to defamation — for example, a true statement made for the public good, or opinions in good faith about the public conduct of public servants.',
        ],
        canDo: [
          'Express opinions respectfully, based on facts.',
          'Use right-to-information laws to request public records.',
          'If someone defames you, keep evidence and consult a lawyer.',
        ],
        avoid: [
          'Do not share news or accusations without checking if they are true.',
          'Do not post personal attacks or abuse.',
        ],
        factsNeeded: [
          'Was the statement true or false?',
          'Was it an opinion or a claim of fact?',
          'Was it posted online, printed or spoken?',
        ],
      },
      roman: {
        title: 'Izhar-e-raye ki azadi — aur iski hadood',
        summary: 'Aap apni raye aur tanqeed share kar sakte hain, lekin qanoon kuch hadood rakhta hai — maslan kisi ki sakh kharab karne wale jhoot phailana.',
        meaning: 'Aaeen ka Article 19 har shehri ko izhar-e-raye ki azadi deta hai. Is azadi par qanoon ke zariye "maqool pabandiyan" hain — maslan amn-o-aman, akhlaq, tauheen-e-adalat ya jurm par uksane ke maamle mein. Kisi ki sakh kharab karne wale jhoote ilzamat [[defamation|defamation]] (hatak-e-izzat) ho sakte hain.',
        why: 'Azadi-e-raye se log khayalat share karte aur ikhtiyar walon se jawab talab karte hain. Hadood logon ki izzat aur awam ki hifazat ke liye hain.',
        example: 'Ahmed ne review likha: "Is restaurant ki service slow thi aur khana thanda tha." Ye imaandar raye hai. Agar wo bina kisi sach ke likhe "Malik chor hai", to ye hatak-e-izzat ho sakti hai.',
        allowed: [
          'Apni imaandar raye ya munsifana review share karna.',
          'Neik niyyati se hukumati policies ya officials ke awami kirdar par tanqeed.',
          'Right to information qawaneen ke tehat sarkari idaron se maloomat maangna.',
        ],
        notAllowed: [
          'Jaan boojh kar jhoote ilzamat phailana jo kisi ki sakh ko nuqsan dein.',
          'Tashaddud ya nafrat par uksana.',
          'Tauheen-e-adalat.',
        ],
        consequences: 'Hatak-e-izzat (PPC dafa 500): 2 saal tak saada qaid, ya jurmana, ya dono. Online jaan boojh kar jhooti maloomat phailana jo kisi ki sakh ya privacy ko nuqsan de (PECA dafa 20): 3 saal tak ya 10 lakh rupay tak jurmana, ya dono. Hatak-e-izzat par harjane ka civil daawa bhi ho sakta hai. Ye zyada se zyada had hai, khud-ba-khud saza nahi.',
        exceptions: [
          'PPC hatak-e-izzat ki kuch istisna deta hai — maslan awam ki bhalai ke liye sachi baat, ya sarkari mulazimeen ke awami kirdar par neik niyyati se raye.',
        ],
        canDo: [
          'Haqaiq ki bunyad par izzat se raye dein.',
          'Sarkari record ke liye right to information qawaneen istemal karein.',
          'Agar koi aapki hatak-e-izzat kare to saboot rakhein aur wakeel se mashwara karein.',
        ],
        avoid: [
          'Sach check kiye baghair khabrein ya ilzamat share na karein.',
          'Zaati hamle ya gaali-galoch post na karein.',
        ],
        factsNeeded: [
          'Kya baat sach thi ya jhoot?',
          'Kya ye raye thi ya haqeeqat ka daawa?',
          'Kya ye online post hui, chhapi ya boli gayi?',
        ],
      },
      ur: {
        title: 'اظہارِ رائے کی آزادی — اور اس کی حدود',
        summary: 'آپ اپنی رائے اور تنقید شیئر کر سکتے ہیں، لیکن قانون کچھ حدود رکھتا ہے — مثلاً کسی کی ساکھ خراب کرنے والے جھوٹ پھیلانا۔',
        meaning: 'آئین کا آرٹیکل 19 ہر شہری کو اظہارِ رائے کی آزادی دیتا ہے۔ اس آزادی پر قانون کے ذریعے "معقول پابندیاں" ہیں — مثلاً امن و امان، اخلاق، توہینِ عدالت یا جرم پر اکسانے کے معاملے میں۔ کسی کی ساکھ خراب کرنے والے جھوٹے الزامات [[ہتکِ عزت|defamation]] ہو سکتے ہیں۔',
        why: 'آزادیٔ رائے سے لوگ خیالات شیئر کرتے اور اختیار والوں سے جواب طلب کرتے ہیں۔ حدود لوگوں کی عزت اور عوام کی حفاظت کے لیے ہیں۔',
        example: 'احمد نے ریویو لکھا: "اس ریسٹورنٹ کی سروس سست تھی اور کھانا ٹھنڈا تھا۔" یہ ایماندار رائے ہے۔ اگر وہ بغیر کسی سچائی کے لکھے "مالک چور ہے"، تو یہ ہتکِ عزت ہو سکتی ہے۔',
        allowed: [
          'اپنی ایماندار رائے یا منصفانہ ریویو شیئر کرنا۔',
          'نیک نیتی سے حکومتی پالیسیوں یا افسران کے عوامی کردار پر تنقید۔',
          'معلومات تک رسائی کے قوانین کے تحت سرکاری اداروں سے معلومات مانگنا۔',
        ],
        notAllowed: [
          'جان بوجھ کر جھوٹے الزامات پھیلانا جو کسی کی ساکھ کو نقصان دیں۔',
          'تشدد یا نفرت پر اکسانا۔',
          'توہینِ عدالت۔',
        ],
        consequences: 'ہتکِ عزت (تعزیراتِ پاکستان دفعہ 500): 2 سال تک سادہ قید، یا جرمانہ، یا دونوں۔ آن لائن جان بوجھ کر جھوٹی معلومات پھیلانا جو کسی کی ساکھ یا پرائیویسی کو نقصان دے (پیکا دفعہ 20): 3 سال تک یا 10 لاکھ روپے تک جرمانہ، یا دونوں۔ ہتکِ عزت پر ہرجانے کا دیوانی دعویٰ بھی ہو سکتا ہے۔ یہ زیادہ سے زیادہ حد ہے، خودبخود سزا نہیں۔',
        exceptions: [
          'تعزیراتِ پاکستان ہتکِ عزت کی کچھ استثنائیں دیتا ہے — مثلاً عوامی بھلائی کے لیے سچی بات، یا سرکاری ملازمین کے عوامی کردار پر نیک نیتی سے رائے۔',
        ],
        canDo: [
          'حقائق کی بنیاد پر عزت سے رائے دیں۔',
          'سرکاری ریکارڈ کے لیے معلومات تک رسائی کے قوانین استعمال کریں۔',
          'اگر کوئی آپ کی ہتکِ عزت کرے تو ثبوت رکھیں اور وکیل سے مشورہ کریں۔',
        ],
        avoid: [
          'سچ چیک کیے بغیر خبریں یا الزامات شیئر نہ کریں۔',
          'ذاتی حملے یا گالی گلوچ پوسٹ نہ کریں۔',
        ],
        factsNeeded: [
          'کیا بات سچ تھی یا جھوٹ؟',
          'کیا یہ رائے تھی یا حقیقت کا دعویٰ؟',
          'کیا یہ آن لائن پوسٹ ہوئی، چھپی یا بولی گئی؟',
        ],
      },
    },
  },

  // 7 ─────────────────────────────────────────────────────────────
  {
    slug: 'online-harassment',
    sections: ['rights', 'laws', 'crimes'],
    category: 'cyber',
    icon: 'shield-alert',
    order: 7,
    jurisdiction: { level: 'federal', provinces: [] },
    keywords: [
      'nude', 'nudes', 'gandi tasveer', 'gandi video', 'private pictures', 'private video', 'msg', 'msgs', 'inbox', 'dm', 'tang kar raha', 'pareshan', 'pareshan kar raha', 'hacked', 'hack', 'account hack', 'ہیک', 'پریشان', 'میسج',
      'online', 'harass', 'harassment', 'harassing', 'tang', 'blackmail', 'threat', 'dhamki', 'messages', 'stalking', 'stalk', 'cyber',
      'cybercrime', 'fake account', 'fake id', 'whatsapp', 'facebook', 'instagram', 'tiktok', 'social media', 'pictures', 'nccia', 'fia',
      'peca', 'ہراسانی', 'بلیک میل', 'دھمکی', 'سائبر', 'جعلی اکاؤنٹ',
    ],
    related: ['privacy', 'freedom-of-expression', 'womens-rights'],
    references: [
      ref('Prevention of Electronic Crimes Act, 2016', 'Section 20', 'federal', SRC.pakistanCode, 'Offences against the dignity of a natural person.'),
      ref('Prevention of Electronic Crimes Act, 2016', 'Section 21', 'federal', SRC.pakistanCode, 'Offences against the modesty of a natural person and minor (sexually explicit or morphed images, sexual blackmail).'),
      ref('Prevention of Electronic Crimes Act, 2016', 'Section 24', 'federal', SRC.pakistanCode, 'Cyber stalking.'),
    ],
    i18n: {
      en: {
        title: 'Online harassment and cyber stalking',
        summary: 'Repeated unwanted messages, threats, blackmail or sharing your pictures to harm you can be crimes under PECA.',
        meaning: 'Under the Prevention of Electronic Crimes Act 2016 (PECA), it is a crime to use the internet or phone to repeatedly contact someone against their clear wishes, to watch their online activity in a way that causes fear, or to share their photos or videos without consent to harm them ([[cyber stalking|cyberstalking]]). Sharing sexual or edited images to blackmail or take revenge is a more serious offence.',
        why: 'To protect people — especially women and children — from fear, blackmail and humiliation online.',
        example: 'A stranger keeps messaging Ayesha from new accounts after she blocked him, and threatens to post her edited photos. This may fall under PECA sections 21 and 24. Ayesha saves the evidence and reports to NCCIA.',
        allowed: [
          'Blocking and reporting anyone who harasses you.',
          'Collecting screenshots and links as evidence.',
          'Filing a complaint with NCCIA even if you do not know the harasser\'s real identity.',
        ],
        notAllowed: [
          'Repeatedly contacting someone who has clearly said no.',
          'Threatening, blackmailing or demanding money or favours.',
          'Making fake accounts in someone\'s name.',
          'Sharing or editing someone\'s photos in a sexual way.',
        ],
        consequences: 'Cyber stalking (section 24): up to 3 years imprisonment or fine up to Rs 1 million, or both — more if the victim is a minor. Offences against modesty (section 21): up to 5 years or fine up to Rs 5 million, or both — more if the victim is a minor. These are maximum limits; the court decides based on the facts.',
        canDo: [
          'Do not delete chats — save screenshots with dates, usernames and profile links.',
          'Block and report the account on the platform.',
          'Tell someone you trust.',
          'File a complaint with the National Cyber Crime Investigation Agency (NCCIA).',
        ],
        avoid: [
          'Do not pay blackmailers or send more pictures — it usually makes things worse.',
          'Do not meet the harasser alone.',
          'Do not take revenge by harassing them back.',
        ],
        steps: [
          'Stay calm — it is not your fault.',
          'Save all evidence (screenshots, links, phone numbers).',
          'Block and report on the platform.',
          'File a complaint with NCCIA online or at its office.',
          'If you are in immediate danger, call 15.',
        ],
        factsNeeded: [
          'What happened — messages, threats, fake account, or pictures shared?',
          'Is the person under 18?',
          'Do you have screenshots or links?',
        ],
      },
      roman: {
        title: 'Online harassment aur cyber stalking',
        summary: 'Bar bar na-pasandeeda messages, dhamkiyan, blackmail ya nuqsan ke liye aapki tasveerein share karna PECA ke tehat jurm ho sakta hai.',
        meaning: 'Prevention of Electronic Crimes Act 2016 (PECA) ke tehat internet ya phone ke zariye kisi se uski wazeh mana\'i ke bawajood bar bar rabta karna, uski online activity par is tarah nazar rakhna ke wo khauf mehsoos kare, ya uski tasveer/video bina ijazat nuqsan pohanchane ke liye share karna jurm hai ([[cyber stalking|cyberstalking]]). Blackmail ya badle ke liye fahash ya edit ki hui tasveerein share karna zyada sangeen jurm hai.',
        why: 'Logon — khaas kar khawateen aur bachon — ko online khauf, blackmail aur ruswai se bachane ke liye.',
        example: 'Ek ajnabi Ayesha ke block karne ke baad naye accounts se messages karta raha aur edit ki hui tasveerein post karne ki dhamki di. Ye PECA dafa 21 aur 24 mein aa sakta hai. Ayesha ne saboot mehfooz kiye aur NCCIA ko report kiya.',
        allowed: [
          'Harass karne wale ko block aur report karna.',
          'Saboot ke liye screenshots aur links jama karna.',
          'Harasser ki asal shanakht na pata ho tab bhi NCCIA mein shikayat darj karna.',
        ],
        notAllowed: [
          'Wazeh inkar ke baad bhi bar bar rabta karna.',
          'Dhamki, blackmail ya paise/faide ka mutalba.',
          'Kisi ke naam se jaali account banana.',
          'Kisi ki tasveerein fahash tareeqe se edit ya share karna.',
        ],
        consequences: 'Cyber stalking (dafa 24): 3 saal tak qaid ya 10 lakh rupay tak jurmana, ya dono — nabaligh ke maamle mein zyada. Izzat ke khilaf jurm (dafa 21): 5 saal tak ya 50 lakh rupay tak jurmana, ya dono — nabaligh ke maamle mein zyada. Ye zyada se zyada had hai; adalat haqaiq dekh kar faisla karti hai.',
        canDo: [
          'Chats delete na karein — tareekh, username aur profile link ke sath screenshots rakhein.',
          'Platform par account block aur report karein.',
          'Kisi bharose wale ko batayen.',
          'National Cyber Crime Investigation Agency (NCCIA) mein shikayat darj karein.',
        ],
        avoid: [
          'Blackmailer ko paise ya mazeed tasveerein na bhejein — is se aksar maamla bigarta hai.',
          'Harasser se akele na milein.',
          'Badle mein usay harass na karein.',
        ],
        steps: [
          'Calm rahen — ye aapki ghalti nahi.',
          'Tamam saboot mehfooz karein (screenshots, links, phone numbers).',
          'Platform par block aur report karein.',
          'NCCIA mein online ya daftar ja kar shikayat darj karein.',
          'Fori khatra ho to 15 par call karein.',
        ],
        factsNeeded: [
          'Kya hua — messages, dhamkiyan, jaali account ya tasveerein share hueen?',
          'Kya shakhs 18 saal se kam hai?',
          'Kya aapke paas screenshots ya links hain?',
        ],
      },
      ur: {
        title: 'آن لائن ہراسانی اور سائبر اسٹاکنگ',
        summary: 'بار بار ناپسندیدہ پیغامات، دھمکیاں، بلیک میل یا نقصان کے لیے آپ کی تصاویر شیئر کرنا پیکا کے تحت جرم ہو سکتا ہے۔',
        meaning: 'پریوینشن آف الیکٹرانک کرائمز ایکٹ 2016 (پیکا) کے تحت انٹرنیٹ یا فون کے ذریعے کسی سے اس کی واضح ممانعت کے باوجود بار بار رابطہ کرنا، اس کی آن لائن سرگرمی پر اس طرح نظر رکھنا کہ وہ خوف محسوس کرے، یا اس کی تصویر/ویڈیو بغیر اجازت نقصان پہنچانے کے لیے شیئر کرنا جرم ہے ([[سائبر اسٹاکنگ|cyberstalking]])۔ بلیک میل یا بدلے کے لیے فحش یا ایڈٹ شدہ تصاویر شیئر کرنا زیادہ سنگین جرم ہے۔',
        why: 'لوگوں — خاص طور پر خواتین اور بچوں — کو آن لائن خوف، بلیک میل اور رسوائی سے بچانے کے لیے۔',
        example: 'ایک اجنبی عائشہ کے بلاک کرنے کے بعد نئے اکاؤنٹس سے پیغامات کرتا رہا اور ایڈٹ شدہ تصاویر پوسٹ کرنے کی دھمکی دی۔ یہ پیکا دفعہ 21 اور 24 میں آ سکتا ہے۔ عائشہ نے ثبوت محفوظ کیے اور این سی سی آئی اے کو رپورٹ کیا۔',
        allowed: [
          'ہراساں کرنے والے کو بلاک اور رپورٹ کرنا۔',
          'ثبوت کے لیے اسکرین شاٹس اور لنکس جمع کرنا۔',
          'ہراساں کرنے والے کی اصل شناخت معلوم نہ ہو تب بھی این سی سی آئی اے میں شکایت درج کرنا۔',
        ],
        notAllowed: [
          'واضح انکار کے بعد بھی بار بار رابطہ کرنا۔',
          'دھمکی، بلیک میل یا پیسے/فائدے کا مطالبہ۔',
          'کسی کے نام سے جعلی اکاؤنٹ بنانا۔',
          'کسی کی تصاویر فحش طریقے سے ایڈٹ یا شیئر کرنا۔',
        ],
        consequences: 'سائبر اسٹاکنگ (دفعہ 24): 3 سال تک قید یا 10 لاکھ روپے تک جرمانہ، یا دونوں — نابالغ کے معاملے میں زیادہ۔ عزت کے خلاف جرم (دفعہ 21): 5 سال تک یا 50 لاکھ روپے تک جرمانہ، یا دونوں — نابالغ کے معاملے میں زیادہ۔ یہ زیادہ سے زیادہ حد ہے؛ عدالت حقائق دیکھ کر فیصلہ کرتی ہے۔',
        canDo: [
          'چیٹس ڈیلیٹ نہ کریں — تاریخ، یوزر نیم اور پروفائل لنک کے ساتھ اسکرین شاٹس رکھیں۔',
          'پلیٹ فارم پر اکاؤنٹ بلاک اور رپورٹ کریں۔',
          'کسی بھروسے والے کو بتائیں۔',
          'نیشنل سائبر کرائم انویسٹیگیشن ایجنسی (این سی سی آئی اے) میں شکایت درج کریں۔',
        ],
        avoid: [
          'بلیک میلر کو پیسے یا مزید تصاویر نہ بھیجیں — اس سے اکثر معاملہ بگڑتا ہے۔',
          'ہراساں کرنے والے سے اکیلے نہ ملیں۔',
          'بدلے میں اسے ہراساں نہ کریں۔',
        ],
        steps: [
          'پرسکون رہیں — یہ آپ کی غلطی نہیں۔',
          'تمام ثبوت محفوظ کریں (اسکرین شاٹس، لنکس، فون نمبر)۔',
          'پلیٹ فارم پر بلاک اور رپورٹ کریں۔',
          'این سی سی آئی اے میں آن لائن یا دفتر جا کر شکایت درج کریں۔',
          'فوری خطرہ ہو تو 15 پر کال کریں۔',
        ],
        factsNeeded: [
          'کیا ہوا — پیغامات، دھمکیاں، جعلی اکاؤنٹ یا تصاویر شیئر ہوئیں؟',
          'کیا شخص 18 سال سے کم ہے؟',
          'کیا آپ کے پاس اسکرین شاٹس یا لنکس ہیں؟',
        ],
      },
    },
  },

  // 8 ─────────────────────────────────────────────────────────────
  {
    slug: 'consumer-rights',
    sections: ['rights', 'laws'],
    category: 'consumer',
    icon: 'shopping-bag',
    order: 8,
    jurisdiction: { level: 'provincial', provinces: ['punjab', 'sindh', 'kp', 'balochistan', 'ict'] },
    keywords: [
      'kharab cheez', 'nakli', 'fake product', 'duplicate', 'expired', 'expiry', 'zyada paise', 'overcharged', 'mehenga', 'online shopping', 'parcel', 'delivery', 'restaurant', 'mechanic', 'repair', 'theek nahi', 'warranty claim', 'نقلی', 'ایکسپائر', 'آرڈر',
      'consumer', 'shop', 'dukaan', 'dukan', 'dukandar', 'dukaandar', 'seller', 'paise wapas', 'refund dene', 'refund nahi', 'wapis nahi', 'دکاندار', 'shopkeeper', 'faulty', 'kharab', 'defective', 'refund', 'wapas', 'return', 'warranty',
      'guarantee', 'receipt', 'bill', 'overcharge', 'price', 'qeemat', 'service', 'online order', 'daraz', 'consumer court',
      'صارف', 'دکان', 'خراب', 'واپسی', 'وارنٹی', 'رسید', 'صارف عدالت',
    ],
    related: [],
    references: [
      ref('Punjab Consumer Protection Act, 2005', '', 'punjab', SRC.punjabCode),
      ref('Sindh Consumer Protection Act, 2014', '', 'sindh', SRC.sindhAssembly),
      ref('Khyber Pakhtunkhwa Consumer Protection Act, 1997', '', 'kp', SRC.kpCode),
      ref('Balochistan Consumer Protection Act, 2003', '', 'balochistan', SRC.balochistanAssembly),
      ref('Islamabad Consumer Protection Act, 1995', '', 'ict', SRC.pakistanCode),
    ],
    provincialNotes: [
      {
        province: 'punjab', act: 'Punjab Consumer Protection Act, 2005',
        text: {
          en: 'Before going to the Consumer Court, send a written notice to the seller or service provider and give them 15 days to fix the problem. Claims are generally filed within 30 days of the problem arising.',
          roman: 'Consumer Court jane se pehle bechne wale ya service provider ko likhit notice bhejein aur masla hal karne ke liye 15 din dein. Daawa aam taur par masla paida hone ke 30 din ke andar dayar kiya jata hai.',
          ur: 'صارف عدالت جانے سے پہلے فروخت کنندہ یا سروس فراہم کرنے والے کو تحریری نوٹس بھیجیں اور مسئلہ حل کرنے کے لیے 15 دن دیں۔ دعویٰ عام طور پر مسئلہ پیدا ہونے کے 30 دن کے اندر دائر کیا جاتا ہے۔',
        },
      },
      {
        province: 'sindh', act: 'Sindh Consumer Protection Act, 2014',
        text: {
          en: 'Sindh has its own consumer law and consumer courts. Check the notice period and deadlines in the Act.',
          roman: 'Sindh ka apna consumer qanoon aur consumer courts hain. Notice ki muddat aur deadlines Act mein check karein.',
          ur: 'سندھ کا اپنا صارف قانون اور صارف عدالتیں ہیں۔ نوٹس کی مدت اور ڈیڈ لائنز ایکٹ میں چیک کریں۔',
        },
      },
      {
        province: 'kp', act: 'Khyber Pakhtunkhwa Consumer Protection Act, 1997',
        text: {
          en: 'KP has its own consumer law with consumer courts and a Consumer Protection Council.',
          roman: 'KP ka apna consumer qanoon hai jis mein consumer courts aur Consumer Protection Council hain.',
          ur: 'خیبر پختونخوا کا اپنا صارف قانون ہے جس میں صارف عدالتیں اور کنزیومر پروٹیکشن کونسل ہیں۔',
        },
      },
      {
        province: 'balochistan', act: 'Balochistan Consumer Protection Act, 2003',
        text: {
          en: 'Balochistan has its own consumer law. Check the Act for the complaint process.',
          roman: 'Balochistan ka apna consumer qanoon hai. Shikayat ka tareeqa Act mein dekhein.',
          ur: 'بلوچستان کا اپنا صارف قانون ہے۔ شکایت کا طریقہ ایکٹ میں دیکھیں۔',
        },
      },
      {
        province: 'ict', act: 'Islamabad Consumer Protection Act, 1995',
        text: {
          en: 'In Islamabad, the Islamabad Consumer Protection Act, 1995 applies.',
          roman: 'Islamabad mein Islamabad Consumer Protection Act, 1995 laagu hota hai.',
          ur: 'اسلام آباد میں اسلام آباد کنزیومر پروٹیکشن ایکٹ 1995 لاگو ہوتا ہے۔',
        },
      },
    ],
    i18n: {
      en: {
        title: 'Consumer rights: faulty products and bad services',
        summary: 'You have the right to safe products, honest information and proper service. Each province has its own consumer law and consumer courts.',
        meaning: 'If a seller gives you a faulty product, lies about it, or a service provider does not deliver what was promised, consumer protection laws let you ask for repair, replacement, refund or compensation. You can go to a [[Consumer Court|consumer-court]] if the seller does not resolve the problem. These laws are provincial — the exact rules depend on where you live.',
        why: 'To protect ordinary buyers from cheating, unsafe products and poor services.',
        example: 'Zainab buys a new phone in Lahore that stops working in a week. The shop refuses to repair it despite the warranty. She sends a written notice to the shop. When they still do not respond, she files a claim in the Consumer Court.',
        allowed: [
          'Asking for a receipt or bill for what you buy.',
          'Asking for repair, replacement or a refund for a defective product.',
          'Filing a claim in the Consumer Court of your district.',
        ],
        notAllowed: [
          'Selling defective or unsafe products.',
          'False claims or misleading advertisements about a product.',
          'Refusing to honour a written warranty.',
        ],
        consequences: 'The Consumer Court can order repair, replacement, refund, compensation for damage, and can impose fines on the seller. The details depend on your province\'s Act.',
        canDo: [
          'Keep your receipt, warranty card and photos of the defect.',
          'Send a written notice to the seller and keep a copy.',
          'File a claim at the Consumer Court of your district.',
        ],
        avoid: [
          'Do not throw away the receipt or packaging.',
          'Do not wait too long — consumer laws have time limits.',
        ],
        steps: [
          'Talk to the seller and ask for a solution.',
          'Send a written notice with your details and the problem.',
          'Wait for the notice period given in your province\'s law.',
          'File a claim at the Consumer Court with your evidence.',
        ],
        factsNeeded: [
          'Which province did you buy from?',
          'Do you have a receipt or warranty card?',
          'When did the problem start?',
        ],
      },
      roman: {
        title: 'Consumer huqooq: kharab cheezein aur buri service',
        summary: 'Aapko mehfooz cheezon, sachi maloomat aur munasib service ka haq hai. Har soobe ka apna consumer qanoon aur consumer courts hain.',
        meaning: 'Agar dukaandar aapko kharab cheez de, uske baare mein jhoot bole, ya service provider wada poora na kare, to consumer protection qawaneen aapko marammat, tabdeeli, refund ya harjane ka haq dete hain. Agar dukaandar masla hal na kare to aap [[Consumer Court|consumer-court]] ja sakte hain. Ye qawaneen soobai hain — asal qawaid is par munhasir hain ke aap kahan rehte hain.',
        why: 'Aam kharidaron ko dhoke, ghair mehfooz cheezon aur buri service se bachane ke liye.',
        example: 'Zainab ne Lahore mein naya phone khareeda jo ek hafte mein kharab ho gaya. Warranty ke bawajood dukaan ne theek karne se inkar kiya. Usne dukaan ko likhit notice bheja. Jawab na milne par usne Consumer Court mein daawa dayar kiya.',
        allowed: [
          'Khareedi gayi cheez ki raseed ya bill maangna.',
          'Kharab cheez ki marammat, tabdeeli ya refund maangna.',
          'Apne district ki Consumer Court mein daawa dayar karna.',
        ],
        notAllowed: [
          'Kharab ya ghair mehfooz cheezein bechna.',
          'Cheez ke baare mein jhoote daawe ya gumraah-kun ishtehar.',
          'Likhit warranty poori karne se inkar.',
        ],
        consequences: 'Consumer Court marammat, tabdeeli, refund, nuqsan ka harjana aur dukaandar par jurmana ka hukm de sakti hai. Tafseelat aapke soobe ke Act par munhasir hain.',
        canDo: [
          'Raseed, warranty card aur kharabi ki tasveerein sambhal kar rakhein.',
          'Dukaandar ko likhit notice bhejein aur copy rakhein.',
          'Apne district ki Consumer Court mein daawa dayar karein.',
        ],
        avoid: [
          'Raseed ya packing na phenkein.',
          'Zyada der na karein — consumer qawaneen mein waqt ki had hoti hai.',
        ],
        steps: [
          'Dukaandar se baat karein aur hal maangein.',
          'Apni tafseelat aur masle ke sath likhit notice bhejein.',
          'Apne soobe ke qanoon mein di gayi notice ki muddat ka intezar karein.',
          'Saboot ke sath Consumer Court mein daawa dayar karein.',
        ],
        factsNeeded: [
          'Aapne kis soobe se khareeda?',
          'Kya aapke paas raseed ya warranty card hai?',
          'Masla kab shuru hua?',
        ],
      },
      ur: {
        title: 'صارف کے حقوق: خراب اشیاء اور ناقص سروس',
        summary: 'آپ کو محفوظ اشیاء، سچی معلومات اور مناسب سروس کا حق ہے۔ ہر صوبے کا اپنا صارف قانون اور صارف عدالتیں ہیں۔',
        meaning: 'اگر دکاندار آپ کو خراب چیز دے، اس کے بارے میں جھوٹ بولے، یا سروس فراہم کرنے والا وعدہ پورا نہ کرے، تو صارف تحفظ کے قوانین آپ کو مرمت، تبدیلی، رقم کی واپسی یا ہرجانے کا حق دیتے ہیں۔ اگر دکاندار مسئلہ حل نہ کرے تو آپ [[صارف عدالت|consumer-court]] جا سکتے ہیں۔ یہ قوانین صوبائی ہیں — اصل اصول اس پر منحصر ہیں کہ آپ کہاں رہتے ہیں۔',
        why: 'عام خریداروں کو دھوکے، غیر محفوظ اشیاء اور ناقص سروس سے بچانے کے لیے۔',
        example: 'زینب نے لاہور میں نیا فون خریدا جو ایک ہفتے میں خراب ہو گیا۔ وارنٹی کے باوجود دکان نے ٹھیک کرنے سے انکار کیا۔ اس نے دکان کو تحریری نوٹس بھیجا۔ جواب نہ ملنے پر اس نے صارف عدالت میں دعویٰ دائر کیا۔',
        allowed: [
          'خریدی گئی چیز کی رسید یا بل مانگنا۔',
          'خراب چیز کی مرمت، تبدیلی یا رقم کی واپسی مانگنا۔',
          'اپنے ضلع کی صارف عدالت میں دعویٰ دائر کرنا۔',
        ],
        notAllowed: [
          'خراب یا غیر محفوظ اشیاء بیچنا۔',
          'چیز کے بارے میں جھوٹے دعوے یا گمراہ کن اشتہار۔',
          'تحریری وارنٹی پوری کرنے سے انکار۔',
        ],
        consequences: 'صارف عدالت مرمت، تبدیلی، رقم کی واپسی، نقصان کا ہرجانہ اور دکاندار پر جرمانے کا حکم دے سکتی ہے۔ تفصیلات آپ کے صوبے کے ایکٹ پر منحصر ہیں۔',
        canDo: [
          'رسید، وارنٹی کارڈ اور خرابی کی تصاویر سنبھال کر رکھیں۔',
          'دکاندار کو تحریری نوٹس بھیجیں اور کاپی رکھیں۔',
          'اپنے ضلع کی صارف عدالت میں دعویٰ دائر کریں۔',
        ],
        avoid: [
          'رسید یا پیکنگ نہ پھینکیں۔',
          'زیادہ دیر نہ کریں — صارف قوانین میں وقت کی حد ہوتی ہے۔',
        ],
        steps: [
          'دکاندار سے بات کریں اور حل مانگیں۔',
          'اپنی تفصیلات اور مسئلے کے ساتھ تحریری نوٹس بھیجیں۔',
          'اپنے صوبے کے قانون میں دی گئی نوٹس کی مدت کا انتظار کریں۔',
          'ثبوت کے ساتھ صارف عدالت میں دعویٰ دائر کریں۔',
        ],
        factsNeeded: [
          'آپ نے کس صوبے سے خریدا؟',
          'کیا آپ کے پاس رسید یا وارنٹی کارڈ ہے؟',
          'مسئلہ کب شروع ہوا؟',
        ],
      },
    },
  },
];
