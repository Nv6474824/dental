export const services = [
  {
    slug: 'dental-implants',
    title: 'Dental Implants',
    description: 'Permanent solution for missing teeth with natural-looking implants.',
    icon: 'tooth',
    overview: 'Dental implants are the standard of care for missing teeth. They look, feel, and function like your natural teeth.',
    symptoms: ['Missing teeth', 'Difficulty chewing', 'Bone loss in the jaw', 'Sunken facial appearance'],
    process: ['Consultation & Imaging', 'Implant Placement', 'Healing & Integration', 'Crown Placement'],
    benefits: ['Natural appearance', 'Restored chewing ability', 'Prevents bone loss', 'Long-lasting solution'],
    recovery: 'Most patients return to normal activities within a day or two. Full integration takes a few months.',
    faqs: [
      { question: 'Do dental implants hurt?', answer: 'The procedure is performed under local anesthesia, so you will not feel pain during the surgery. Post-operative discomfort is usually mild.' },
      { question: 'How long do they last?', answer: 'With proper care and good oral hygiene, dental implants can last a lifetime.' }
    ]
  },
  {
    slug: 'root-canal',
    title: 'Root Canal',
    description: 'Save your natural tooth and eliminate pain with advanced root canal therapy.',
    icon: 'activity',
    overview: 'A root canal is a treatment to repair and save a badly damaged or infected tooth instead of removing it.',
    symptoms: ['Severe toothache', 'Prolonged sensitivity to heat or cold', 'Discoloration of the tooth', 'Swelling and tenderness'],
    process: ['X-ray & Anesthesia', 'Pulp Removal', 'Cleaning & Shaping', 'Filling & Sealing'],
    benefits: ['Stops the pain', 'Saves the natural tooth', 'Prevents spread of infection', 'Restores normal biting'],
    recovery: 'The tooth may be sensitive for a few days, but normal pain relievers usually manage this well.',
    faqs: [
      { question: 'Is a root canal painful?', answer: 'Modern root canals are highly effective and relatively painless, similar to getting a routine filling.' },
      { question: 'Will I need a crown after?', answer: 'In most cases, a crown is recommended to protect the treated tooth and restore its full function.' }
    ]
  },
  {
    slug: 'braces',
    title: 'Braces',
    description: 'Traditional and ceramic braces for perfect alignment and a beautiful smile.',
    icon: 'smile',
    overview: "Orthodontic braces are devices used in orthodontics that align and straighten teeth and help position them with regard to a person's bite.",
    symptoms: ['Crooked teeth', 'Crowded teeth', 'Overbite or underbite', 'Jaw pain'],
    process: ['Initial Consultation', 'Fitting the Braces', 'Regular Adjustments', 'Removal & Retainers'],
    benefits: ['Straight teeth', 'Improved bite function', 'Easier to clean', 'Enhanced self-esteem'],
    recovery: 'Expect some soreness after initial placement and adjustments, which subsides in a few days.',
    faqs: [
      { question: 'How long do I need to wear braces?', answer: 'Treatment times vary, but typically range from 18 to 24 months.' },
      { question: 'Can adults get braces?', answer: 'Absolutely! Many of our orthodontic patients are adults looking to improve their smile.' }
    ]
  },
  {
    slug: 'aligners',
    title: 'Clear Aligners',
    description: 'Invisible, comfortable, and removable orthodontic treatment.',
    icon: 'disc',
    overview: 'Clear aligners are a virtually invisible alternative to traditional braces, using a series of custom-made, clear trays to shift teeth.',
    symptoms: ['Mild to moderate crowding', 'Spacing issues', 'Relapse after previous braces'],
    process: ['3D Scanning', 'Custom Treatment Plan', 'Wearing the Trays', 'Refinements & Retainers'],
    benefits: ['Virtually invisible', 'Removable for eating', 'Easier brushing and flossing', 'Fewer clinic visits'],
    recovery: 'Minimal discomfort; you might feel slight pressure when switching to a new set of trays.',
    faqs: [
      { question: 'How many hours a day must I wear them?', answer: 'For optimal results, aligners should be worn 20-22 hours per day.' },
      { question: 'Are they completely invisible?', answer: 'While not 100% invisible, they are very discreet and hardly noticeable to most people.' }
    ]
  },
  {
    slug: 'smile-makeover',
    title: 'Smile Makeover',
    description: 'Comprehensive cosmetic treatments tailored for your perfect smile.',
    icon: 'sparkles',
    overview: 'A smile makeover is the process of improving the appearance of the smile through one or more cosmetic dentistry procedures.',
    symptoms: ['Stained teeth', 'Chipped or broken teeth', 'Uneven gum line', 'Gaps between teeth'],
    process: ['Aesthetic Consultation', 'Digital Smile Design', 'Treatment Phase (Veneers, Whitening, etc.)', 'Final Reveal'],
    benefits: ['Boosts self-confidence', 'Customized to your facial features', 'Long-lasting aesthetic results'],
    recovery: 'Varies depending on the combination of procedures chosen.',
    faqs: [
      { question: 'What procedures are included?', answer: 'It is customized for you, but commonly includes teeth whitening, veneers, crowns, or orthodontics.' },
      { question: 'How long does a makeover take?', answer: 'Depending on complexity, it can range from a single visit to several months.' }
    ]
  },
  {
    slug: 'scaling',
    title: 'Scaling & Polishing',
    description: 'Deep cleaning to remove plaque, tartar, and surface stains.',
    icon: 'droplet',
    overview: 'Scaling and root planing is a deep cleaning procedure that removes plaque and tartar from below the gum line to treat gum disease.',
    symptoms: ['Bleeding gums', 'Bad breath', 'Visible tartar buildup', 'Red or swollen gums'],
    process: ['Examination', 'Ultrasonic Scaling', 'Root Planing', 'Polishing & Fluoride'],
    benefits: ['Prevents gum disease', 'Freshens breath', 'Removes stains', 'Protects tooth roots'],
    recovery: 'Gums may be slightly tender for a day or two, but recovery is immediate.',
    faqs: [
      { question: 'How often should I get scaling done?', answer: 'We generally recommend a professional cleaning every 6 months.' },
      { question: 'Will scaling weaken my teeth?', answer: 'No, it actually protects them by removing harmful bacteria and calculus.' }
    ]
  },
  {
    slug: 'cleaning',
    title: 'General Cleaning',
    description: 'Routine maintenance for optimal oral hygiene and fresh breath.',
    icon: 'wind',
    overview: 'Routine dental cleanings involve removing plaque and tartar deposits that have built up on the teeth over time.',
    symptoms: ['Time for 6-month checkup', 'Mild surface stains'],
    process: ['Plaque Removal', 'Tooth Polishing', 'Flossing', 'Fluoride Treatment (Optional)'],
    benefits: ['Maintains oral health', 'Early detection of issues', 'Brighter smile'],
    recovery: 'No recovery needed.',
    faqs: [
      { question: 'Is cleaning different from scaling?', answer: 'Scaling is a deeper cleaning targeting below the gum line, while regular cleaning focuses on the visible surfaces.' }
    ]
  },
  {
    slug: 'wisdom-tooth-removal',
    title: 'Wisdom Tooth Removal',
    description: 'Safe and painless extraction of impacted or problematic wisdom teeth.',
    icon: 'x-circle',
    overview: 'Wisdom tooth extraction is a surgical procedure to remove one or more wisdom teeth located at the back corners of your mouth.',
    symptoms: ['Pain at the back of the mouth', 'Swollen or bleeding gums', 'Difficulty opening the mouth', 'Bad taste or breath'],
    process: ['X-ray & Evaluation', 'Anesthesia / Sedation', 'Tooth Extraction', 'Sutures & Gauze'],
    benefits: ['Relieves pain', 'Prevents damage to adjacent teeth', 'Reduces risk of infection'],
    recovery: 'Swelling and mild discomfort for a few days. Soft food diet required initially.',
    faqs: [
      { question: 'Do I have to remove all wisdom teeth?', answer: 'Not necessarily. Only those that are impacted, causing pain, or risking other teeth need removal.' },
      { question: 'Will I be awake?', answer: 'We offer various sedation options, from local anesthesia to conscious sedation, based on your comfort level.' }
    ]
  },
  {
    slug: 'general-dentistry',
    title: 'General Dentistry',
    description: 'Comprehensive care for your everyday dental needs.',
    icon: 'stethoscope',
    overview: 'General dentistry covers a wide range of procedures aimed at evaluating, diagnosing, and treating conditions to maintain your oral health.',
    symptoms: ['Toothache', 'Cavities', 'Broken fillings', 'Routine checkup needed'],
    process: ['Comprehensive Exam', 'X-rays', 'Diagnosis', 'Treatment (Fillings, etc.)'],
    benefits: ['Long-term oral health', 'Prevention of serious issues', 'Maintained function'],
    recovery: 'Varies by specific treatment, usually minimal.',
    faqs: [
      { question: 'What does a general checkup include?', answer: 'It includes a visual exam, oral cancer screening, sometimes x-rays, and a discussion of your oral health.' }
    ]
  }
];

export const testimonials = [
  {
    name: "Sarah Jenkins",
    role: "Patient",
    text: "The most premium dental experience I've ever had. The clinic is pristine, and the staff is incredibly professional. My smile makeover results are beyond expectations.",
    rating: 5,
  },
  {
    name: "Michael Chen",
    role: "Patient",
    text: "I was always anxious about visiting the dentist until I found this clinic. The calming environment and the gentle approach of the doctors completely changed my perspective.",
    rating: 5,
  },
  {
    name: "Priya Sharma",
    role: "Patient",
    text: "Got my aligners from here. The process was smooth, transparent, and high-tech. The follow-up care is exceptional.",
    rating: 5,
  },
  {
    name: "David Miller",
    role: "Patient",
    text: "Outstanding service. The doctors explain every step of the procedure. It truly feels like a luxury healthcare facility.",
    rating: 5,
  }
];

export const faqs = [
  {
    question: "Do you accept new patients?",
    answer: "Yes, we are always welcoming new patients. You can easily book an appointment online or by calling our clinic."
  },
  {
    question: "What should I expect during my first visit?",
    answer: "Your first visit will include a comprehensive oral examination, necessary digital x-rays, a discussion of your dental history, and a personalized treatment plan."
  },
  {
    question: "Do you offer emergency dental services?",
    answer: "Yes, we provide emergency dental care for urgent issues like severe toothaches, broken teeth, or lost restorations. Please call us immediately if you have an emergency."
  },
  {
    question: "What payment methods do you accept?",
    answer: "We accept all major credit cards, debit cards, cash, and offer flexible financing options for extensive treatments."
  },
  {
    question: "How often should I visit the dentist?",
    answer: "We recommend visiting every 6 months for a routine checkup and professional cleaning to maintain optimal oral health."
  }
];
