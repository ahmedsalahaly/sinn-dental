// All clinic content. Structure (ids, prices, minutes) is shared; text exists in English and Arabic.
// Names, prices and quotes are sample content: replace them with real ones.

export const catKeys = ["checkups", "cosmetic", "kids", "restorative", "surgery"];

const serviceBase = [
  { id: "calm", cat: "checkups", minutes: 30, from: 0 },
  { id: "checkup", cat: "checkups", minutes: 45, from: 600 },
  { id: "whitening", cat: "cosmetic", minutes: 60, from: 2800 },
  { id: "veneers", cat: "cosmetic", minutes: 90, from: 6500 },
  { id: "aligners", cat: "cosmetic", minutes: 60, from: 28000 },
  { id: "kids", cat: "kids", minutes: 30, from: 450 },
  { id: "filling", cat: "restorative", minutes: 45, from: 1200 },
  { id: "rootcanal", cat: "restorative", minutes: 90, from: 3200 },
  { id: "extraction", cat: "surgery", minutes: 30, from: 900 },
  { id: "wisdom", cat: "surgery", minutes: 60, from: 3500 },
  { id: "implant", cat: "surgery", minutes: 90, from: 14000 },
];

const doctorBase = [
  { id: "mariam", years: 12, services: ["calm", "checkup", "whitening", "veneers", "filling"] },
  { id: "omar", years: 15, services: ["calm", "extraction", "wisdom", "implant", "rootcanal"] },
  { id: "salma", years: 9, services: ["calm", "aligners", "checkup"] },
  { id: "youssef", years: 8, services: ["kids", "filling", "checkup"] },
];

const articleBase = [
  { slug: "brush-better", minutes: 3 },
  { slug: "first-dental-visit", minutes: 3 },
  { slug: "whitening-facts", minutes: 4 },
  { slug: "toothache-what-to-do", minutes: 3 },
];

const toothBase = {
  wisdom: { services: ["wisdom", "extraction"] },
  molar: { services: ["filling", "rootcanal", "checkup"] },
  premolar: { services: ["filling", "aligners", "checkup"] },
  canine: { services: ["aligners", "veneers", "checkup"] },
  incisor: { services: ["whitening", "veneers", "aligners"] },
};

const shared = { phone: "+20 100 000 0000", email: "hello@sinn.example" };

const text = {
  // ------------------------------------------------ ENGLISH
  en: {
    clinic: {
      name: "Sinn Dental Studio",
      address: "14 Road 9, Maadi, Cairo",
      hours: [["Saturday to Thursday", "10:00 am to 8:00 pm"], ["Friday", "Closed"]],
    },
    categories: { checkups: "Check-ups", cosmetic: "Cosmetic", kids: "Kids", restorative: "Restorative", surgery: "Surgery" },
    services: {
      calm: { name: "Calm first visit", text: "No treatment. You meet your dentist, tell us what worries you, and we explain how we will work.",
        includes: ["Chat with your dentist", "A look around the clinic", "A plan with prices, in writing"], ideal: "Anyone who has been avoiding the dentist." },
      checkup: { name: "Check-up and clean", text: "A full examination, scale and polish, and honest advice on what needs doing and what can wait.",
        includes: ["Examination", "Digital X-rays if needed", "Scale and polish", "Brushing advice"], ideal: "Twice a year, or if it has been a while." },
      whitening: { name: "Teeth whitening", text: "In-clinic whitening with gum protection, followed by a take-home top-up kit.",
        includes: ["Shade check before and after", "Gum protection", "Take-home top-up kit"], ideal: "Healthy teeth with stains from tea, coffee or age." },
      veneers: { name: "Porcelain veneers", text: "Thin porcelain shells that reshape colour, size and spacing. Priced per tooth.",
        includes: ["Smile design preview", "Temporary veneers", "Final fitting and adjustment"], ideal: "Chipped, worn or uneven front teeth." },
      aligners: { name: "Clear aligners", text: "Removable clear trays that move teeth gradually. Includes a 3D scan and a preview of the result.",
        includes: ["3D scan", "Treatment preview", "Aligner sets", "Check-ins every 6 weeks"], ideal: "Crowding, gaps or a bite that needs gentle correction." },
      kids: { name: "Kids’ first visit", text: "A short, playful visit for children under 12. We count teeth, polish and let them hold the mirror.",
        includes: ["Gentle examination", "Fluoride varnish", "Tips for parents"], ideal: "From the first tooth, and no later than the first birthday." },
      filling: { name: "Tooth-coloured filling", text: "Repair a cavity with a filling that matches your tooth colour.",
        includes: ["Numbing", "Filling", "Bite check"], ideal: "Cavities and small chips." },
      rootcanal: { name: "Root canal treatment", text: "Remove infection from inside a tooth so you can keep it. Done under local anaesthetic.",
        includes: ["X-ray", "Cleaning of the canals", "Temporary filling", "Follow-up check"], ideal: "Deep pain, swelling or sensitivity that lingers." },
      extraction: { name: "Tooth removal", text: "Gentle removal of a tooth that cannot be saved, with clear aftercare instructions.",
        includes: ["Numbing", "Removal", "Aftercare sheet"], ideal: "Broken or badly infected teeth." },
      wisdom: { name: "Wisdom tooth surgery", text: "Surgical removal of impacted wisdom teeth, planned from a panoramic X-ray.",
        includes: ["Panoramic X-ray", "Surgery", "Stitches if needed", "Review after a week"], ideal: "Repeated gum pain or teeth stuck under the gum." },
      implant: { name: "Dental implant", text: "A titanium post and crown that replace a missing tooth. Priced per implant.",
        includes: ["3D scan", "Implant placement", "Healing review", "Crown fitting"], ideal: "One or more missing teeth and healthy gums." },
    },
    doctors: {
      mariam: { name: "Dr. Mariam Fathy", short: "Dr. Mariam", role: "General and cosmetic dentist", languages: "Arabic, English",
        bio: "Mariam runs the calm first visit herself. She is known for explaining every step before she starts." },
      omar: { name: "Dr. Omar Hegazy", short: "Dr. Omar", role: "Implants and oral surgery", languages: "Arabic, English, German",
        bio: "Omar trained in Munich and plans every implant on a 3D scan before the day of surgery." },
      salma: { name: "Dr. Salma Reda", short: "Dr. Salma", role: "Orthodontist", languages: "Arabic, English, French",
        bio: "Salma shows you a preview of your finished smile before you commit to a single tray." },
      youssef: { name: "Dr. Youssef Nabil", short: "Dr. Youssef", role: "Paediatric dentist", languages: "Arabic, English",
        bio: "Youssef lets children hold the mirror, count their own teeth and choose the toothpaste flavour." },
    },
    steps: [
      { title: "You tell us what is going on", text: "Book online or message us. Pain gets a same-day slot." },
      { title: "We look, then we talk", text: "Your dentist examines you and explains what they see, using your own X-rays on screen." },
      { title: "You get a written plan", text: "Every treatment with a price and a time. Nothing starts until you say yes." },
      { title: "We do it at your pace", text: "Raise your hand and we pause. Instalments are available for bigger plans." },
    ],
    testimonials: [
      { quote: "I had not been to a dentist in six years. The calm visit was just a conversation, and I booked the real one before I left.", name: "Nour A.", detail: "Calm first visit" },
      { quote: "My daughter asked to go back.", name: "Hana M.", detail: "Kids’ first visit" },
      { quote: "They showed me the X-ray and the price before anything else, and the price did not change.", name: "Karim S.", detail: "Dental implant" },
    ],
    faqs: [
      { q: "Does it hurt?", a: "We numb the area before any treatment that could hurt, and we wait until it is fully numb. If you feel anything, raise your hand and we stop." },
      { q: "What if I am very nervous?", a: "Book a calm first visit. It is free, 30 minutes, and no treatment happens. You only meet your dentist." },
      { q: "Do you take walk-ins for pain?", a: "Call us or message on WhatsApp. If you have swelling or pain, we keep same-day slots for you." },
      { q: "Can I pay in instalments?", a: "Yes. Treatments above 3,000 EGP can be split over 3, 6 or 12 months. See the Prices page for a calculator." },
      { q: "How often should I come for a check-up?", a: "Most adults every six months. If you have gum disease or a high cavity risk, your dentist may suggest every three to four months." },
      { q: "Do you treat children?", a: "Yes. Dr. Youssef sees children from their first tooth. Bring them by their first birthday." },
    ],
    articles: {
      "brush-better": { title: "How to brush better in two minutes", summary: "Most people brush for far less than two minutes. Here is how to use the time well.",
        body: [
          "Brush twice a day with a fluoride toothpaste for a full two minutes. A timer helps: most people stop at around 45 seconds.",
          "Angle the brush towards the gum line and use short, gentle strokes. Pressing hard does not clean better and can wear the gums back.",
          "Clean between your teeth once a day with floss or small interdental brushes. This is where cavities and gum disease usually start.",
          "After acidic drinks such as juice or fizzy water, rinse with water and wait a while before brushing.",
        ] },
      "first-dental-visit": { title: "When should a child first see a dentist?", summary: "The short answer: by the first birthday. Here is what happens and how to prepare.",
        body: [
          "Dentists and paediatric societies recommend a first visit when the first tooth appears and no later than the first birthday.",
          "The first visit is short. The dentist checks the teeth and gums, may apply fluoride varnish, and talks to you about feeding and cleaning.",
          "Keep your own language positive. Avoid words like hurt or needle, and let the dentist introduce the equipment.",
          "Sugar timing matters more than sugar amount. Sweets with a meal do less harm than sipping a sweet drink all afternoon.",
        ] },
      "whitening-facts": { title: "Teeth whitening: what to know before you start", summary: "It works, but it is not right for everyone. A quick guide to results, sensitivity and who should wait.",
        body: [
          "Whitening lightens stains inside and on the surface of your teeth. It does not change the colour of fillings, crowns or veneers.",
          "Temporary sensitivity is common. Professional treatment protects your gums and lets the dentist control the strength.",
          "Have a check-up first. Cavities and gum problems should be treated before whitening, and your dentist will tell you if you should wait, for example during pregnancy or if you are under 16.",
          "Results last longer if you limit tea, coffee and smoking, and use the top-up kit as advised.",
        ] },
      "toothache-what-to-do": { title: "Toothache at night: what to do until you see us", summary: "Simple steps that can ease pain, and the signs that mean you should be seen the same day.",
        body: [
          "Rinse gently with lukewarm water and clean between the teeth to remove trapped food. Avoid very hot, cold or sugary food.",
          "Over-the-counter pain relief can help in the short term. Follow the leaflet and check with a pharmacist if you take other medicines.",
          "Do not put aspirin on the gum. It can burn the tissue.",
          "Swelling of the face, fever, or trouble swallowing or breathing needs urgent medical attention. Otherwise, call us and we will find you a same-day slot.",
          "This article is general information and does not replace an examination.",
        ] },
    },
    toothTypes: {
      wisdom: { label: "Wisdom tooth", job: "The last molar to arrive, usually between 17 and 25.",
        issues: ["Stuck under the gum (impacted)", "Repeated gum infection", "Hard to clean"],
        tip: "If it is not causing trouble and can be cleaned, it can stay. An X-ray tells us." },
      molar: { label: "Molar", job: "Wide and ridged for grinding food. They do most of the chewing.",
        issues: ["Cavities in the deep grooves", "Cracks from grinding", "Root infections"], tip: "Sealants and regular check-ups protect the grooves." },
      premolar: { label: "Premolar", job: "Sit between canines and molars and tear and crush food.",
        issues: ["Cavities between teeth", "Wear at the gum line", "Crowding"], tip: "Floss here every day. Cavities between premolars are easy to miss." },
      canine: { label: "Canine", job: "The long, pointed corner tooth that guides your bite and holds the shape of your smile.",
        issues: ["Late or blocked eruption", "Gum recession", "Wear from grinding"], tip: "Canines have the longest roots. Losing one is rare when gums stay healthy." },
      incisor: { label: "Incisor", job: "Thin front teeth for biting. They shape your smile and help you speak.",
        issues: ["Chips and cracks", "Staining", "Gaps or overlap"], tip: "Do not open bottles or bite nails with these. Chips are common and fixable." },
    },
  },

  // ------------------------------------------------ ARABIC
  ar: {
    clinic: {
      name: "سِنّ دينتال ستوديو",
      address: "١٤ شارع ٩، المعادي، القاهرة",
      hours: [["السبت إلى الخميس", "١٠:٠٠ ص إلى ٨:٠٠ م"], ["الجمعة", "مغلق"]],
    },
    categories: { checkups: "الكشف والمتابعة", cosmetic: "التجميل", kids: "الأطفال", restorative: "العلاجات الترميمية", surgery: "الجراحة" },
    services: {
      calm: { name: "زيارة أولى هادئة", text: "من غير أي علاج. تقابل طبيبك وتحكي له عن مخاوفك، ونشرح لك طريقة عملنا.",
        includes: ["حديث مع طبيبك", "جولة في العيادة", "خطة مكتوبة بالأسعار"], ideal: "لكل من يؤجل زيارة الطبيب خوفاً." },
      checkup: { name: "كشف وتنظيف", text: "فحص شامل وإزالة للجير وتلميع، ونصيحة صادقة عمّا يحتاج علاجاً وما يمكن تأجيله.",
        includes: ["الفحص", "أشعة رقمية عند الحاجة", "إزالة الجير والتلميع", "نصائح التفريش"], ideal: "مرتين في السنة، أو إن طالت المدة منذ آخر زيارة." },
      whitening: { name: "تبييض الأسنان", text: "تبييض داخل العيادة مع حماية اللثة، ثم عبوة منزلية للمتابعة.",
        includes: ["مقارنة درجة اللون قبل وبعد", "حماية اللثة", "عبوة منزلية للمتابعة"], ideal: "أسنان سليمة بها بقع من الشاي أو القهوة أو مع التقدم في العمر." },
      veneers: { name: "فينير بورسلين", text: "قشور رقيقة من البورسلين تغيّر اللون والحجم والمسافات بين الأسنان. السعر للسن الواحدة.",
        includes: ["معاينة تصميم الابتسامة", "فينير مؤقت", "التركيب النهائي والضبط"], ideal: "أسنان أمامية مكسورة أو متآكلة أو غير منتظمة." },
      aligners: { name: "تقويم شفاف", text: "قوالب شفافة قابلة للإزالة تحرّك الأسنان تدريجياً. تشمل مسحاً ثلاثي الأبعاد ومعاينة للنتيجة.",
        includes: ["مسح ثلاثي الأبعاد", "معاينة النتيجة", "مجموعات القوالب", "متابعة كل ٦ أسابيع"], ideal: "زحام الأسنان أو الفراغات أو عضّة تحتاج إلى تصحيح بسيط." },
      kids: { name: "أول زيارة للأطفال", text: "زيارة قصيرة ولطيفة للأطفال دون ١٢ سنة. نعدّ الأسنان معاً وننظّفها ونترك الطفل يمسك المرآة.",
        includes: ["فحص لطيف", "ورنيش الفلوريد", "نصائح للأهل"], ideal: "من ظهور أول سن، وفي موعد أقصاه عيد الميلاد الأول." },
      filling: { name: "حشو بلون السن", text: "علاج التسوّس بحشو يطابق لون سنّك.",
        includes: ["التخدير", "الحشو", "ضبط العضّة"], ideal: "التسوّس والكسور الصغيرة." },
      rootcanal: { name: "علاج العصب", text: "إزالة العدوى من داخل السن لتحتفظ به. يتم تحت تخدير موضعي.",
        includes: ["أشعة", "تنظيف القنوات", "حشو مؤقت", "متابعة بعد العلاج"], ideal: "ألم شديد أو تورّم أو حساسية تستمر طويلاً." },
      extraction: { name: "خلع سن", text: "خلع لطيف لسن لا يمكن إنقاذه، مع تعليمات واضحة بعد الخلع.",
        includes: ["التخدير", "الخلع", "ورقة تعليمات"], ideal: "الأسنان المكسورة أو المصابة بشدة." },
      wisdom: { name: "جراحة ضرس العقل", text: "إزالة جراحية لأضراس العقل المدفونة، بتخطيط من أشعة بانوراما.",
        includes: ["أشعة بانوراما", "الجراحة", "غرز عند الحاجة", "مراجعة بعد أسبوع"], ideal: "ألم متكرر في اللثة أو أسنان عالقة تحتها." },
      implant: { name: "زراعة الأسنان", text: "دعامة من التيتانيوم وتاج يعوّضان السن المفقودة. السعر للزرعة الواحدة.",
        includes: ["مسح ثلاثي الأبعاد", "زراعة الدعامة", "مراجعة التئام", "تركيب التاج"], ideal: "سن أو أكثر مفقودة ولثة سليمة." },
    },
    doctors: {
      mariam: { name: "د. مريم فتحي", short: "د. مريم", role: "طبيبة أسنان عامة وتجميلية", languages: "العربية والإنجليزية",
        bio: "مريم هي من تتولى الزيارة الأولى الهادئة بنفسها، وتشتهر بشرح كل خطوة قبل أن تبدأ." },
      omar: { name: "د. عمر حجازي", short: "د. عمر", role: "زراعة الأسنان وجراحة الفم", languages: "العربية والإنجليزية والألمانية",
        bio: "تدرّب عمر في ميونخ، ويخطط لكل زرعة على مسح ثلاثي الأبعاد قبل يوم الجراحة." },
      salma: { name: "د. سلمى رضا", short: "د. سلمى", role: "أخصائية تقويم الأسنان", languages: "العربية والإنجليزية والفرنسية",
        bio: "تُريك سلمى معاينة لابتسامتك النهائية قبل أن تلتزم بقالب واحد." },
      youssef: { name: "د. يوسف نبيل", short: "د. يوسف", role: "طبيب أسنان الأطفال", languages: "العربية والإنجليزية",
        bio: "يترك يوسف الأطفال يمسكون المرآة ويعدّون أسنانهم ويختارون نكهة المعجون." },
    },
    steps: [
      { title: "تخبرنا بما يحدث", text: "احجز أونلاين أو راسلنا. حالات الألم تحصل على موعد في اليوم نفسه." },
      { title: "ننظر ثم نتحدث", text: "يفحصك طبيبك ويشرح لك ما يراه على الشاشة باستخدام أشعتك أنت." },
      { title: "تحصل على خطة مكتوبة", text: "كل علاج بسعره ومدته. لا يبدأ شيء قبل موافقتك." },
      { title: "نعمل بالسرعة التي تناسبك", text: "ارفع يدك فنتوقف. والتقسيط متاح للخطط الكبيرة." },
    ],
    testimonials: [
      { quote: "لم أزر طبيب أسنان منذ ست سنوات. كانت الزيارة الهادئة مجرد حديث، وحجزت الزيارة الفعلية قبل أن أغادر.", name: "نور أ.", detail: "زيارة أولى هادئة" },
      { quote: "ابنتي طلبت أن نعود.", name: "هناء م.", detail: "أول زيارة للأطفال" },
      { quote: "أروني الأشعة والسعر قبل أي شيء، والسعر لم يتغير.", name: "كريم س.", detail: "زراعة الأسنان" },
    ],
    faqs: [
      { q: "هل الأمر مؤلم؟", a: "نخدّر المنطقة قبل أي علاج قد يؤلم، وننتظر حتى يتم التخدير بالكامل. إن شعرت بأي شيء ارفع يدك فنتوقف." },
      { q: "ماذا لو كنت متوتراً جداً؟", a: "احجز زيارة أولى هادئة. هي مجانية ومدتها ٣٠ دقيقة ولا يتم فيها أي علاج، فقط تقابل طبيبك." },
      { q: "هل تستقبلون حالات الألم بدون موعد؟", a: "اتصل بنا أو راسلنا على واتساب. إن كان لديك ألم أو تورّم نحتفظ لك بموعد في اليوم نفسه." },
      { q: "هل يمكن التقسيط؟", a: "نعم. العلاجات التي تتجاوز ٣٬٠٠٠ جنيه يمكن تقسيطها على ٣ أو ٦ أو ١٢ شهراً. جرّب الحاسبة في صفحة الأسعار." },
      { q: "كل كم أزور العيادة للكشف؟", a: "أغلب البالغين كل ستة أشهر. وإن كان لديك التهاب لثة أو قابلية عالية للتسوّس فقد يقترح طبيبك كل ٣ إلى ٤ أشهر." },
      { q: "هل تعالجون الأطفال؟", a: "نعم. يستقبل د. يوسف الأطفال منذ ظهور أول سن. أحضر طفلك قبل عيد ميلاده الأول." },
    ],
    articles: {
      "brush-better": { title: "كيف تنظّف أسنانك بشكل أفضل في دقيقتين", summary: "أغلب الناس يفرشون أسنانهم أقل بكثير من دقيقتين. إليك كيف تستفيد من الوقت.",
        body: [
          "نظّف أسنانك مرتين يومياً بمعجون يحتوي على الفلورايد لمدة دقيقتين كاملتين. المؤقّت يساعد، فأغلب الناس يتوقفون عند نحو ٤٥ ثانية.",
          "وجّه الفرشاة نحو خط اللثة واستخدم حركات قصيرة ولطيفة. الضغط الشديد لا ينظّف أكثر، وقد يسبب انحسار اللثة.",
          "نظّف بين الأسنان مرة يومياً بالخيط أو بفرش صغيرة مخصصة لذلك، ففي هذه المنطقة يبدأ التسوّس وأمراض اللثة غالباً.",
          "بعد المشروبات الحمضية كالعصائر والمياه الغازية، اشطف فمك بالماء وانتظر قليلاً قبل التفريش.",
        ] },
      "first-dental-visit": { title: "متى يجب أن يزور الطفل طبيب الأسنان لأول مرة؟", summary: "الإجابة القصيرة: قبل عيد ميلاده الأول. وإليك ما يحدث وكيف تستعد.",
        body: [
          "ينصح أطباء الأسنان والجمعيات المتخصصة بالزيارة الأولى عند ظهور أول سن، وفي موعد أقصاه عيد الميلاد الأول.",
          "الزيارة الأولى قصيرة. يفحص الطبيب الأسنان واللثة، وقد يضع ورنيش الفلوريد، ويحدّثك عن التغذية والتنظيف.",
          "حافظ على لغة إيجابية. تجنّب كلمات مثل «يؤلم» و«إبرة»، ودع الطبيب يقدّم الأدوات بنفسه.",
          "توقيت السكر أهم من كميته. الحلوى مع الوجبة أقل ضرراً من الاستمرار في شرب مشروب محلّى طوال العصر.",
        ] },
      "whitening-facts": { title: "تبييض الأسنان: ما يجب أن تعرفه قبل البدء", summary: "التبييض فعّال لكنه لا يناسب الجميع. دليل سريع عن النتائج والحساسية ومن يجب أن ينتظر.",
        body: [
          "يفتّح التبييض البقع داخل الأسنان وعلى سطحها، لكنه لا يغيّر لون الحشوات أو التيجان أو الفينير.",
          "الحساسية المؤقتة شائعة. العلاج الاحترافي يحمي اللثة ويتيح للطبيب التحكم في تركيز المادة.",
          "اجرِ كشفاً أولاً. يجب علاج التسوّس ومشاكل اللثة قبل التبييض، وسيخبرك طبيبك إن كان عليك الانتظار، مثلاً أثناء الحمل أو إن كان عمرك أقل من ١٦ سنة.",
          "تدوم النتائج أطول إذا قللت الشاي والقهوة والتدخين واستخدمت عبوة المتابعة حسب التعليمات.",
        ] },
      "toothache-what-to-do": { title: "ألم أسنان في الليل: ماذا تفعل حتى تزورنا", summary: "خطوات بسيطة قد تخفف الألم، وعلامات تعني أنه يجب فحصك في اليوم نفسه.",
        body: [
          "اشطف فمك برفق بماء فاتر ونظّف بين الأسنان لإزالة بقايا الطعام العالقة. تجنّب الأطعمة الساخنة أو الباردة أو السكرية.",
          "قد تساعد المسكنات المتاحة دون وصفة طبية على المدى القصير. اتبع النشرة المرفقة واسأل الصيدلي إن كنت تتناول أدوية أخرى.",
          "لا تضع الأسبرين على اللثة، فقد يحرق النسيج.",
          "تورّم الوجه أو الحمّى أو صعوبة البلع أو التنفس تستدعي رعاية طبية عاجلة. وفي غير ذلك اتصل بنا وسنجد لك موعداً في اليوم نفسه.",
          "هذا المقال معلومات عامة ولا يغني عن الفحص.",
        ] },
    },
    toothTypes: {
      wisdom: { label: "ضرس العقل", job: "آخر ضرس يظهر، وعادةً بين سن ١٧ و٢٥.",
        issues: ["مدفون تحت اللثة", "التهاب متكرر في اللثة", "يصعب تنظيفه"],
        tip: "إن لم يسبب مشاكل ويمكن تنظيفه فيمكن أن يبقى. الأشعة هي التي تحسم الأمر." },
      molar: { label: "ضرس", job: "عريض وذو نتوءات للطحن، ويقوم بمعظم عمل المضغ.",
        issues: ["تسوّس في الأخاديد العميقة", "شروخ من صرير الأسنان", "التهابات في الجذور"], tip: "السدادات الواقية والكشف الدوري يحميان الأخاديد." },
      premolar: { label: "ضاحك", job: "يقع بين الناب والضرس ويمزّق الطعام ويسحقه.",
        issues: ["تسوّس بين الأسنان", "تآكل عند خط اللثة", "زحام الأسنان"], tip: "استخدم الخيط هنا يومياً، فالتسوّس بين الضواحك يسهل أن يفوتك." },
      canine: { label: "ناب", job: "السن الطويلة المدببة في الركن، توجّه عضّتك وتحفظ شكل ابتسامتك.",
        issues: ["تأخر الظهور أو انحشاره", "انحسار اللثة", "تآكل من الصرير"], tip: "للأنياب أطول الجذور. فقدان الناب نادر ما دامت اللثة سليمة." },
      incisor: { label: "قاطع", job: "أسنان أمامية رقيقة للقضم، ترسم ابتسامتك وتساعد على النطق.",
        issues: ["كسور وشروخ", "تصبّغات", "فراغات أو تراكب"], tip: "لا تفتح بها الزجاجات ولا تقضم بها الأظافر. الكسور شائعة وعلاجها ممكن." },
    },
  },
};

export function getData(lang) {
  const T = text[lang];
  return {
    clinic: { ...shared, ...T.clinic },
    categories: catKeys.map((key) => ({ key, label: T.categories[key] })),
    services: serviceBase.map((s) => ({ ...s, ...T.services[s.id] })),
    doctors: doctorBase.map((d) => ({ ...d, ...T.doctors[d.id] })),
    steps: T.steps,
    testimonials: T.testimonials,
    faqs: T.faqs,
    articles: articleBase.map((a) => ({ ...a, ...T.articles[a.slug] })),
    toothTypes: Object.fromEntries(Object.entries(toothBase).map(([k, v]) => [k, { ...v, ...T.toothTypes[k] }])),
  };
}
