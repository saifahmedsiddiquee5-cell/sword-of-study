// ============================================================
// HSC STUDY TRACKER — Complete Logic & Syllabus Data
// ============================================================

(function () {
  'use strict';

  // ---------- Complete HSC Science Subjects & Chapters Data ----------
  const HSC_SUBJECTS = [
    // --- Compulsory Subjects ---
    {
      id: 'bangla1',
      name: 'বাংলা ১ম পত্র',
      subName: 'Bangla 1st Paper (Sahitya & Sahapath)',
      group: 'compulsory',
      icon: '📖',
      chapters: [
        { id: 'b1_01', num: '01', tag: 'গদ্য', tagClass: 'tag-prose', title: 'অপরিচিতা' },
        { id: 'b1_02', num: '02', tag: 'গদ্য', tagClass: 'tag-prose', title: 'বিলাসী' },
        { id: 'b1_03', num: '03', tag: 'গদ্য', tagClass: 'tag-prose', title: 'আমার পথ' },
        { id: 'b1_04', num: '04', tag: 'গদ্য', tagClass: 'tag-prose', title: 'মানব কল্যাণ' },
        { id: 'b1_05', num: '05', tag: 'গদ্য', tagClass: 'tag-prose', title: 'মাসি-পিসি' },
        { id: 'b1_06', num: '06', tag: 'গদ্য', tagClass: 'tag-prose', title: 'বায়ান্নর দিনগুলো' },
        { id: 'b1_07', num: '07', tag: 'গদ্য', tagClass: 'tag-prose', title: 'রেইনকোট' },
        { id: 'b1_08', num: '08', tag: 'কবিতা', tagClass: 'tag-poem', title: 'সোনার তরী' },
        { id: 'b1_09', num: '09', tag: 'কবিতা', tagClass: 'tag-poem', title: 'বিদ্রোহী' },
        { id: 'b1_10', num: '10', tag: 'কবিতা', tagClass: 'tag-poem', title: 'প্রতিদান' },
        { id: 'b1_11', num: '11', tag: 'কবিতা', tagClass: 'tag-poem', title: 'সুচেতনা' },
        { id: 'b1_12', num: '12', tag: 'কবিতা', tagClass: 'tag-poem', title: 'ফেব্রুয়ারি ১৯৬৯' },
        { id: 'b1_13', num: '13', tag: 'কবিতা', tagClass: 'tag-poem', title: 'আমি কিংবদন্তির কথা বলছি' },
        { id: 'b1_14', num: '14', tag: 'সহপাঠ', tagClass: 'tag-novel', title: 'লালসালু (উপন্যাস)' },
        { id: 'b1_15', num: '15', tag: 'সহপাঠ', tagClass: 'tag-novel', title: 'সিরাজউদ্দৌলা (নাটক)' }
      ]
    },
    {
      id: 'bangla2',
      name: 'বাংলা ২য় পত্র',
      subName: 'Bangla 2nd Paper (Grammar & Composition)',
      group: 'compulsory',
      icon: '✍️',
      chapters: [
        { id: 'b2_01', num: '01', tag: 'ব্যাকরণ', tagClass: 'tag-grammar', title: 'বাংলা উচ্চারণের নিয়ম' },
        { id: 'b2_02', num: '02', tag: 'ব্যাকরণ', tagClass: 'tag-grammar', title: 'বাংলা বানানের নিয়ম' },
        { id: 'b2_03', num: '03', tag: 'ব্যাকরণ', tagClass: 'tag-grammar', title: 'বাংলা ভাষার ব্যাকরণিক শব্দশ্রেণি' },
        { id: 'b2_04', num: '04', tag: 'ব্যাকরণ', tagClass: 'tag-grammar', title: 'বাংলা শব্দ গঠন (উপসর্গ ও সমাস)' },
        { id: 'b2_05', num: '05', tag: 'ব্যাকরণ', tagClass: 'tag-grammar', title: 'বাক্যতত্ত্ব (বাক্যান্তর)' },
        { id: 'b2_06', num: '06', tag: 'ব্যাকরণ', tagClass: 'tag-grammar', title: 'বাংলা ভাষার অপপ্রয়োগ ও শুদ্ধপ্রয়োগ' },
        { id: 'b2_07', num: '07', tag: 'নির্মিতি', tagClass: 'tag-writing', title: 'পারিভাষিক শব্দ ও অনুবাদ' },
        { id: 'b2_08', num: '08', tag: 'নির্মিতি', tagClass: 'tag-writing', title: 'দিনলিপি, প্রতিবেদন ও বৈদ্যুতিন চিঠি' },
        { id: 'b2_09', num: '09', tag: 'নির্মিতি', tagClass: 'tag-writing', title: 'আবেদনপত্র ও দাপ্তরিক পত্র' },
        { id: 'b2_10', num: '10', tag: 'নির্মিতি', tagClass: 'tag-writing', title: 'ভাবসম্প্রসারণ ও সারসংক্ষেপ' },
        { id: 'b2_11', num: '11', tag: 'নির্মিতি', tagClass: 'tag-writing', title: 'সংবাদপত্রে প্রকাশের জন্য পত্র' },
        { id: 'b2_12', num: '12', tag: 'নির্মিতি', tagClass: 'tag-writing', title: 'প্রবন্ধ রচনা' }
      ]
    },
    {
      id: 'eng1',
      name: 'English 1st Paper',
      subName: 'Seen Passages, Comprehension & Writing',
      group: 'compulsory',
      icon: '🔤',
      chapters: [
        { id: 'e1_01', num: '01', tag: 'Unit 01', tagClass: 'tag-unit', title: 'People or Institutions Making History' },
        { id: 'e1_02', num: '02', tag: 'Unit 02', tagClass: 'tag-unit', title: 'Education and Life' },
        { id: 'e1_03', num: '03', tag: 'Unit 03', tagClass: 'tag-unit', title: 'Dreams' },
        { id: 'e1_04', num: '04', tag: 'Unit 04', tagClass: 'tag-unit', title: 'Youthful Encounters' },
        { id: 'e1_05', num: '05', tag: 'Unit 05', tagClass: 'tag-unit', title: 'Relationships' },
        { id: 'e1_06', num: '06', tag: 'Unit 06', tagClass: 'tag-unit', title: 'Art and Music' },
        { id: 'e1_07', num: '07', tag: 'Unit 07', tagClass: 'tag-unit', title: 'Human Rights' },
        { id: 'e1_08', num: '08', tag: 'Unit 08', tagClass: 'tag-unit', title: 'Environment and Nature' },
        { id: 'e1_09', num: '09', tag: 'Unit 09', tagClass: 'tag-unit', title: 'Myths and Literature' },
        { id: 'e1_10', num: '10', tag: 'Unit 10', tagClass: 'tag-unit', title: 'Tours and Travels' },
        { id: 'e1_11', num: '11', tag: 'Writing', tagClass: 'tag-writing', title: 'Summary Writing' },
        { id: 'e1_12', num: '12', tag: 'Writing', tagClass: 'tag-writing', title: 'Flow Chart / Info Transfer' },
        { id: 'e1_13', num: '13', tag: 'Writing', tagClass: 'tag-writing', title: 'Story Writing' },
        { id: 'e1_14', num: '14', tag: 'Writing', tagClass: 'tag-writing', title: 'Graph & Chart Description' }
      ]
    },
    {
      id: 'eng2',
      name: 'English 2nd Paper',
      subName: 'Applied Grammar & Formal Composition',
      group: 'compulsory',
      icon: '📝',
      chapters: [
        { id: 'e2_01', num: '01', tag: 'Grammar', tagClass: 'tag-grammar', title: 'Prepositions (Gap Filling)' },
        { id: 'e2_02', num: '02', tag: 'Grammar', tagClass: 'tag-grammar', title: 'Special Phrases & Words' },
        { id: 'e2_03', num: '03', tag: 'Grammar', tagClass: 'tag-grammar', title: 'Completing Sentences' },
        { id: 'e2_04', num: '04', tag: 'Grammar', tagClass: 'tag-grammar', title: 'Right Forms of Verbs' },
        { id: 'e2_05', num: '05', tag: 'Grammar', tagClass: 'tag-grammar', title: 'Narrative Style (Narration)' },
        { id: 'e2_06', num: '06', tag: 'Grammar', tagClass: 'tag-grammar', title: 'Modifiers' },
        { id: 'e2_07', num: '07', tag: 'Grammar', tagClass: 'tag-grammar', title: 'Sentence Connectors' },
        { id: 'e2_08', num: '08', tag: 'Grammar', tagClass: 'tag-grammar', title: 'Synonyms & Antonyms' },
        { id: 'e2_09', num: '09', tag: 'Grammar', tagClass: 'tag-grammar', title: 'Punctuation & Capitalization' },
        { id: 'e2_10', num: '10', tag: 'Writing', tagClass: 'tag-writing', title: 'Formal Letter / Email' },
        { id: 'e2_11', num: '11', tag: 'Writing', tagClass: 'tag-writing', title: 'Paragraph (Narrative & Listing)' },
        { id: 'e2_12', num: '12', tag: 'Writing', tagClass: 'tag-writing', title: 'Free Writing & Essays' }
      ]
    },
    {
      id: 'ict',
      name: 'তথ্য ও যোগাযোগ প্রযুক্তি (ICT)',
      subName: 'Information & Communication Technology',
      group: 'compulsory',
      icon: '💻',
      chapters: [
        { id: 'ict_01', num: '01', tag: 'Ch 01', tagClass: 'tag-chapter', title: 'বিশ্ব ও বাংলাদেশ প্রেক্ষিত' },
        { id: 'ict_02', num: '02', tag: 'Ch 02', tagClass: 'tag-chapter', title: 'কমিউনিকেশন সিস্টেমস ও নেটওয়ার্কিং' },
        { id: 'ict_03', num: '03', tag: 'Ch 03', tagClass: 'tag-chapter', title: 'সংখ্যা পদ্ধতি ও ডিজিটাল ডিভাইস' },
        { id: 'ict_04', num: '04', tag: 'Ch 04', tagClass: 'tag-chapter', title: 'ওয়েব ডিজাইন পরিচিতি এবং HTML' },
        { id: 'ict_05', num: '05', tag: 'Ch 05', tagClass: 'tag-chapter', title: 'প্রোগ্রামিং ভাষা (C Programming)' },
        { id: 'ict_06', num: '06', tag: 'Ch 06', tagClass: 'tag-chapter', title: 'ডেটাবেজ ম্যানেজমেন্ট সিস্টেম (DBMS)' }
      ]
    },

    // --- Science Group Subjects ---
    {
      id: 'physics1',
      name: 'পদার্থবিজ্ঞান ১ম পত্র',
      subName: 'Physics 1st Paper (Mechanics, Waves & Thermodynamics)',
      group: 'science',
      icon: '⚡',
      chapters: [
        { id: 'p1_01', num: '01', tag: 'Ch 01', tagClass: 'tag-chapter', title: 'ভৌতজগৎ ও পরিমাপ' },
        { id: 'p1_02', num: '02', tag: 'Ch 02', tagClass: 'tag-chapter', title: 'ভেক্টর' },
        { id: 'p1_03', num: '03', tag: 'Ch 03', tagClass: 'tag-chapter', title: 'গতিবিদ্যা' },
        { id: 'p1_04', num: '04', tag: 'Ch 04', tagClass: 'tag-chapter', title: 'নিউটনীয় বলবিদ্যা' },
        { id: 'p1_05', num: '05', tag: 'Ch 05', tagClass: 'tag-chapter', title: 'কাজ, শক্তি ও ক্ষমতা' },
        { id: 'p1_06', num: '06', tag: 'Ch 06', tagClass: 'tag-chapter', title: 'মহাকর্ষ ও অভিকর্ষ' },
        { id: 'p1_07', num: '07', tag: 'Ch 07', tagClass: 'tag-chapter', title: 'পদার্থের গাঠনিক ধর্ম' },
        { id: 'p1_08', num: '08', tag: 'Ch 08', tagClass: 'tag-chapter', title: 'পর্যায়বৃত্ত গতি' },
        { id: 'p1_09', num: '09', tag: 'Ch 09', tagClass: 'tag-chapter', title: 'তরঙ্গ' },
        { id: 'p1_10', num: '10', tag: 'Ch 10', tagClass: 'tag-chapter', title: 'আদর্শ গ্যাস ও গ্যাসের গতিতত্ত্ব' }
      ]
    },
    {
      id: 'physics2',
      name: 'পদার্থবিজ্ঞান ২য় পত্র',
      subName: 'Physics 2nd Paper (Electromagnetism & Modern Physics)',
      group: 'science',
      icon: '🔬',
      chapters: [
        { id: 'p2_01', num: '01', tag: 'Ch 01', tagClass: 'tag-chapter', title: 'তাপগতিবিদ্যা' },
        { id: 'p2_02', num: '02', tag: 'Ch 02', tagClass: 'tag-chapter', title: 'স্থির তড়িৎ' },
        { id: 'p2_03', num: '03', tag: 'Ch 03', tagClass: 'tag-chapter', title: 'চল তড়িৎ' },
        { id: 'p2_04', num: '04', tag: 'Ch 04', tagClass: 'tag-chapter', title: 'তড়িৎ প্রবাহের চৌম্বক ক্রিয়া ও চৌম্বকত্ব' },
        { id: 'p2_05', num: '05', tag: 'Ch 05', tagClass: 'tag-chapter', title: 'তাড়িতচৌম্বকীয় আবেশ ও পরিবর্তী প্রবাহ' },
        { id: 'p2_06', num: '06', tag: 'Ch 06', tagClass: 'tag-chapter', title: 'জ্যামিতিক আলোকবিজ্ঞান' },
        { id: 'p2_07', num: '07', tag: 'Ch 07', tagClass: 'tag-chapter', title: 'ভৌত আলোকবিজ্ঞান' },
        { id: 'p2_08', num: '08', tag: 'Ch 08', tagClass: 'tag-chapter', title: 'আধুনিক পদার্থবিজ্ঞানের সূচনা' },
        { id: 'p2_09', num: '09', tag: 'Ch 09', tagClass: 'tag-chapter', title: 'পরমাণুর মডেল ও নিউক্লিয়ার পদার্থবিজ্ঞান' },
        { id: 'p2_10', num: '10', tag: 'Ch 10', tagClass: 'tag-chapter', title: 'সেমিকন্ডাক্টর ও ইলেকট্রনিক্স' },
        { id: 'p2_11', num: '11', tag: 'Ch 11', tagClass: 'tag-chapter', title: 'জ্যোতির্বিজ্ঞান' }
      ]
    },
    {
      id: 'chem1',
      name: 'রসায়ন ১ম পত্র',
      subName: 'Chemistry 1st Paper (Inorganic & Physical Chemistry)',
      group: 'science',
      icon: '🧪',
      chapters: [
        { id: 'c1_01', num: '01', tag: 'Ch 01', tagClass: 'tag-chapter', title: 'ল্যাবরেটরির নিরাপদ ব্যবহার' },
        { id: 'c1_02', num: '02', tag: 'Ch 02', tagClass: 'tag-chapter', title: 'গুণগত রসায়ন' },
        { id: 'c1_03', num: '03', tag: 'Ch 03', tagClass: 'tag-chapter', title: 'মৌলের পর্যায়বৃত্ত ধর্ম ও রাসায়নিক বন্ধন' },
        { id: 'c1_04', num: '04', tag: 'Ch 04', tagClass: 'tag-chapter', title: 'রাসায়নিক পরিবর্তন' },
        { id: 'c1_05', num: '05', tag: 'Ch 05', tagClass: 'tag-chapter', title: 'কর্মমুখী রসায়ন' }
      ]
    },
    {
      id: 'chem2',
      name: 'রসায়ন ২য় পত্র',
      subName: 'Chemistry 2nd Paper (Organic & Environmental Chemistry)',
      group: 'science',
      icon: '⚗️',
      chapters: [
        { id: 'c2_01', num: '01', tag: 'Ch 01', tagClass: 'tag-chapter', title: 'পরিবেশ রসায়ন' },
        { id: 'c2_02', num: '02', tag: 'Ch 02', tagClass: 'tag-chapter', title: 'জৈব রসায়ন' },
        { id: 'c2_03', num: '03', tag: 'Ch 03', tagClass: 'tag-chapter', title: 'পরিমাণগত রসায়ন' },
        { id: 'c2_04', num: '04', tag: 'Ch 04', tagClass: 'tag-chapter', title: 'তড়িৎ রসায়ন' },
        { id: 'c2_05', num: '05', tag: 'Ch 05', tagClass: 'tag-chapter', title: 'অর্থনৈতিক রসায়ন' }
      ]
    },
    {
      id: 'bio1',
      name: 'জীববিজ্ঞান ১ম পত্র (উদ্ভিদবিজ্ঞান)',
      subName: 'Biology 1st Paper (Botany)',
      group: 'science',
      icon: '🌿',
      chapters: [
        { id: 'b1_bio_01', num: '01', tag: 'Ch 01', tagClass: 'tag-chapter', title: 'কোষ ও এর গঠন' },
        { id: 'b1_bio_02', num: '02', tag: 'Ch 02', tagClass: 'tag-chapter', title: 'কোষ বিভাজন' },
        { id: 'b1_bio_03', num: '03', tag: 'Ch 03', tagClass: 'tag-chapter', title: 'কোষ রসায়ন' },
        { id: 'b1_bio_04', num: '04', tag: 'Ch 04', tagClass: 'tag-chapter', title: 'অণুজীব' },
        { id: 'b1_bio_05', num: '05', tag: 'Ch 05', tagClass: 'tag-chapter', title: 'শৈবাল ও ছত্রাক' },
        { id: 'b1_bio_06', num: '06', tag: 'Ch 06', tagClass: 'tag-chapter', title: 'ব্রায়োফাইটা ও টেরিডোফাইটা' },
        { id: 'b1_bio_07', num: '07', tag: 'Ch 07', tagClass: 'tag-chapter', title: 'নগ্নবীজী ও আবৃতবীজী উদ্ভিদ' },
        { id: 'b1_bio_08', num: '08', tag: 'Ch 08', tagClass: 'tag-chapter', title: 'টিস্যু ও টিস্যুতন্ত্র' },
        { id: 'b1_bio_09', num: '09', tag: 'Ch 09', tagClass: 'tag-chapter', title: 'উদ্ভিদ শারীরতত্ত্ব' },
        { id: 'b1_bio_10', num: '10', tag: 'Ch 10', tagClass: 'tag-chapter', title: 'উদ্ভিদ প্রজনন' },
        { id: 'b1_bio_11', num: '11', tag: 'Ch 11', tagClass: 'tag-chapter', title: 'জীবপ্রযুক্তি' },
        { id: 'b1_bio_12', num: '12', tag: 'Ch 12', tagClass: 'tag-chapter', title: 'জীবের পরিবেশ, বিস্তার ও সংরক্ষণ' }
      ]
    },
    {
      id: 'bio2',
      name: 'জীববিজ্ঞান ২য় পত্র (প্রাণীবিজ্ঞান)',
      subName: 'Biology 2nd Paper (Zoology)',
      group: 'science',
      icon: '🐾',
      chapters: [
        { id: 'b2_bio_01', num: '01', tag: 'Ch 01', tagClass: 'tag-chapter', title: 'প্রাণীর বিভিন্নতা ও শ্রেণীবিন্যাস' },
        { id: 'b2_bio_02', num: '02', tag: 'Ch 02', tagClass: 'tag-chapter', title: 'প্রাণীর পরিচিতি (হাইড্রা, রুই মাছ, ঘাসফড়িং)' },
        { id: 'b2_bio_03', num: '03', tag: 'Ch 03', tagClass: 'tag-chapter', title: 'পরিপাক ও শোষণ' },
        { id: 'b2_bio_04', num: '04', tag: 'Ch 04', tagClass: 'tag-chapter', title: 'রক্ত ও সংবহন' },
        { id: 'b2_bio_05', num: '05', tag: 'Ch 05', tagClass: 'tag-chapter', title: 'শ্বাস ক্রিয়া ও শ্বসন' },
        { id: 'b2_bio_06', num: '06', tag: 'Ch 06', tagClass: 'tag-chapter', title: 'বর্জ্য ও নিষ্কাশন' },
        { id: 'b2_bio_07', num: '07', tag: 'Ch 07', tagClass: 'tag-chapter', title: 'চলন ও অঙ্গচালনা' },
        { id: 'b2_bio_08', num: '08', tag: 'Ch 08', tagClass: 'tag-chapter', title: 'মানব শারীরতত্ত্ব: সমন্বয় ও নিয়ন্ত্রণ' },
        { id: 'b2_bio_09', num: '09', tag: 'Ch 09', tagClass: 'tag-chapter', title: 'মানব জীবনের ধারাবাহিকতা' },
        { id: 'b2_bio_10', num: '10', tag: 'Ch 10', tagClass: 'tag-chapter', title: 'মানবদেহের প্রতিরক্ষা (ইমিউনিটি)' },
        { id: 'b2_bio_11', num: '11', tag: 'Ch 11', tagClass: 'tag-chapter', title: 'জিনতত্ত্ব ও বিবর্তন' },
        { id: 'b2_bio_12', num: '12', tag: 'Ch 12', tagClass: 'tag-chapter', title: 'প্রাণীর আচরণ' }
      ]
    },
    {
      id: 'hmath1',
      name: 'উচ্চতর গণিত ১ম পত্র',
      subName: 'Higher Mathematics 1st Paper (Algebra, Geometry & Calculus)',
      group: 'science',
      icon: '📐',
      chapters: [
        { id: 'hm1_01', num: '01', tag: 'Ch 01', tagClass: 'tag-chapter', title: 'ম্যাট্রিক্স ও নির্ণায়ক' },
        { id: 'hm1_02', num: '02', tag: 'Ch 02', tagClass: 'tag-chapter', title: 'ভেক্টর' },
        { id: 'hm1_03', num: '03', tag: 'Ch 03', tagClass: 'tag-chapter', title: 'সরলরেখা' },
        { id: 'hm1_04', num: '04', tag: 'Ch 04', tagClass: 'tag-chapter', title: 'বৃত্ত' },
        { id: 'hm1_05', num: '05', tag: 'Ch 05', tagClass: 'tag-chapter', title: 'বিন্যাস ও সমাবেশ' },
        { id: 'hm1_06', num: '06', tag: 'Ch 06', tagClass: 'tag-chapter', title: 'ত্রিকোণমিতিক অনুপাত' },
        { id: 'hm1_07', num: '07', tag: 'Ch 07', tagClass: 'tag-chapter', title: 'সংযুক্ত কোণের ত্রিকোণমিতিক অনুপাত' },
        { id: 'hm1_08', num: '08', tag: 'Ch 08', tagClass: 'tag-chapter', title: 'ফাংশন ও ফাংশনের লেখচিত্র' },
        { id: 'hm1_09', num: '09', tag: 'Ch 09', tagClass: 'tag-chapter', title: 'অন্তরীকরণ (Differentiation)' },
        { id: 'hm1_10', num: '10', tag: 'Ch 10', tagClass: 'tag-chapter', title: 'যোগজীকরণ (Integration)' }
      ]
    },
    {
      id: 'hmath2',
      name: 'উচ্চতর গণিত ২য় পত্র',
      subName: 'Higher Mathematics 2nd Paper (Statics, Dynamics & Probability)',
      group: 'science',
      icon: '📊',
      chapters: [
        { id: 'hm2_01', num: '01', tag: 'Ch 01', tagClass: 'tag-chapter', title: 'বাস্তব সংখ্যা ও অসমতা' },
        { id: 'hm2_02', num: '02', tag: 'Ch 02', tagClass: 'tag-chapter', title: 'রৈখিক প্রোগ্রামিং' },
        { id: 'hm2_03', num: '03', tag: 'Ch 03', tagClass: 'tag-chapter', title: 'জটিল সংখ্যা' },
        { id: 'hm2_04', num: '04', tag: 'Ch 04', tagClass: 'tag-chapter', title: 'বহুপদী ও বহুপদী সমীকরণ' },
        { id: 'hm2_05', num: '05', tag: 'Ch 05', tagClass: 'tag-chapter', title: 'দ্বিপদী বিস্তার' },
        { id: 'hm2_06', num: '06', tag: 'Ch 06', tagClass: 'tag-chapter', title: 'কণিক' },
        { id: 'hm2_07', num: '07', tag: 'Ch 07', tagClass: 'tag-chapter', title: 'বিপরীত ত্রিকোণমিতিক ফাংশন ও সমীকরণ' },
        { id: 'hm2_08', num: '08', tag: 'Ch 08', tagClass: 'tag-chapter', title: 'স্থিতিবিদ্যা' },
        { id: 'hm2_09', num: '09', tag: 'Ch 09', tagClass: 'tag-chapter', title: 'সমতলে বস্তুকণার গতি' },
        { id: 'hm2_10', num: '10', tag: 'Ch 10', tagClass: 'tag-chapter', title: 'সম্ভাবনা' }
      ]
    }
  ];

  // ---------- LocalStorage Helpers ----------
  function load(key, fallback) {
    try {
      const data = localStorage.getItem(key);
      return data ? JSON.parse(data) : fallback;
    } catch {
      return fallback;
    }
  }

  function save(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch {
      // Keep the page usable when the browser blocks local storage.
    }
  }

  // Count total chapters across all subjects
  const TOTAL_CHAPTERS = HSC_SUBJECTS.reduce((sum, s) => sum + s.chapters.length, 0);

  // ---------- 210 Original Study Reflections ----------
  const THEME_ICONS = {
    'Start Before You Feel Ready': '🎯',
    'Focus in a Noisy World': '🧘',
    'Consistency and Daily Practice': '⚡',
    'Patience with Hard Topics': '💡',
    'Setbacks, Exams, and Recovery': '🌱',
    'Confidence and Self-Belief': '✨',
    'Rest, Balance, and the Long Game': '☕'
  };

  const STUDY_QUOTES = [
    // Theme 1: Start Before You Feel Ready (1 - 30)
    { id: 1, theme: 'Start Before You Feel Ready', text: 'You do not need to feel ready to begin; beginning is how readiness grows.' },
    { id: 2, theme: 'Start Before You Feel Ready', text: 'Open the book, take one breath, and give the next ten minutes your attention.' },
    { id: 3, theme: 'Start Before You Feel Ready', text: 'A small start today can make tomorrow feel less heavy.' },
    { id: 4, theme: 'Start Before You Feel Ready', text: 'The first page is a doorway, not a test of your talent.' },
    { id: 5, theme: 'Start Before You Feel Ready', text: 'Begin with the question in front of you, not the whole mountain.' },
    { id: 6, theme: 'Start Before You Feel Ready', text: 'One focused minute is a real beginning.' },
    { id: 7, theme: 'Start Before You Feel Ready', text: 'You can start again at any point in the day.' },
    { id: 8, theme: 'Start Before You Feel Ready', text: 'A rough first attempt is proof that you have started learning.' },
    { id: 9, theme: 'Start Before You Feel Ready', text: 'Set your materials down, and let your next action be simple.' },
    { id: 10, theme: 'Start Before You Feel Ready', text: 'Progress often arrives after you begin, not before.' },
    { id: 11, theme: 'Start Before You Feel Ready', text: 'You are allowed to start slowly and still move forward.' },
    { id: 12, theme: 'Start Before You Feel Ready', text: 'A short session can break the spell of putting things off.' },
    { id: 13, theme: 'Start Before You Feel Ready', text: 'Do the first problem; let the second one wait its turn.' },
    { id: 14, theme: 'Start Before You Feel Ready', text: 'Starting imperfectly beats waiting for a perfect mood.' },
    { id: 15, theme: 'Start Before You Feel Ready', text: 'Your future self benefits from the effort you make now.' },
    { id: 16, theme: 'Start Before You Feel Ready', text: 'Make the task smaller until it feels possible, then begin there.' },
    { id: 17, theme: 'Start Before You Feel Ready', text: 'Every study session starts with one choice to show up.' },
    { id: 18, theme: 'Start Before You Feel Ready', text: 'You do not have to finish everything to make today count.' },
    { id: 19, theme: 'Start Before You Feel Ready', text: 'A blank page becomes less intimidating when you write one line.' },
    { id: 20, theme: 'Start Before You Feel Ready', text: 'Give yourself a beginning, and momentum can follow.' },
    { id: 21, theme: 'Start Before You Feel Ready', text: 'Put your phone aside and make room for your next good decision.' },
    { id: 22, theme: 'Start Before You Feel Ready', text: 'The easiest next step is still a step worth taking.' },
    { id: 23, theme: 'Start Before You Feel Ready', text: 'Let curiosity lead you into the first paragraph.' },
    { id: 24, theme: 'Start Before You Feel Ready', text: 'A timer can turn a huge task into a manageable start.' },
    { id: 25, theme: 'Start Before You Feel Ready', text: 'You are closer to progress when your pencil is moving.' },
    { id: 26, theme: 'Start Before You Feel Ready', text: 'You can begin with what you know and build from there.' },
    { id: 27, theme: 'Start Before You Feel Ready', text: 'One honest attempt teaches more than another hour of worry.' },
    { id: 28, theme: 'Start Before You Feel Ready', text: 'Start where you are; the lesson will meet you there.' },
    { id: 29, theme: 'Start Before You Feel Ready', text: 'You only need enough courage for the next small step.' },
    { id: 30, theme: 'Start Before You Feel Ready', text: 'Today can improve the moment you decide to start.' },

    // Theme 2: Focus in a Noisy World (31 - 60)
    { id: 31, theme: 'Focus in a Noisy World', text: 'Attention is a limited resource; spend it on what matters now.' },
    { id: 32, theme: 'Focus in a Noisy World', text: 'For this page, let one task be enough.' },
    { id: 33, theme: 'Focus in a Noisy World', text: 'Quieting one distraction can reveal how much you already know.' },
    { id: 34, theme: 'Focus in a Noisy World', text: 'Your focus grows stronger each time you gently return to the work.' },
    { id: 35, theme: 'Focus in a Noisy World', text: 'A single clear goal can guide a scattered afternoon.' },
    { id: 36, theme: 'Focus in a Noisy World', text: 'Give your mind one question to hold, and follow it carefully.' },
    { id: 37, theme: 'Focus in a Noisy World', text: 'Study the sentence you are on; the next one can wait.' },
    { id: 38, theme: 'Focus in a Noisy World', text: 'Put distractions farther away than your determination has to travel.' },
    { id: 39, theme: 'Focus in a Noisy World', text: 'A calm workspace begins with one clear surface.' },
    { id: 40, theme: 'Focus in a Noisy World', text: 'You can notice a distraction without following it.' },
    { id: 41, theme: 'Focus in a Noisy World', text: 'Focused effort turns minutes into understanding.' },
    { id: 42, theme: 'Focus in a Noisy World', text: 'Let your attention come back without judging where it went.' },
    { id: 43, theme: 'Focus in a Noisy World', text: 'Choose a stopping point for scrolling and a starting point for study.' },
    { id: 44, theme: 'Focus in a Noisy World', text: 'One tab, one task, one step closer.' },
    { id: 45, theme: 'Focus in a Noisy World', text: 'Protecting your focus is a way of respecting your goals.' },
    { id: 46, theme: 'Focus in a Noisy World', text: 'When your mind wanders, returning is part of the practice.' },
    { id: 47, theme: 'Focus in a Noisy World', text: 'Give this difficult paragraph your full attention, then take a breath.' },
    { id: 48, theme: 'Focus in a Noisy World', text: 'Small pockets of focus can carry a large amount of learning.' },
    { id: 49, theme: 'Focus in a Noisy World', text: 'You can choose what gets your attention next.' },
    { id: 50, theme: 'Focus in a Noisy World', text: 'A quiet mind is helpful; a returning mind is powerful.' },
    { id: 51, theme: 'Focus in a Noisy World', text: 'Keep a note nearby for thoughts that can wait until later.' },
    { id: 52, theme: 'Focus in a Noisy World', text: 'Focus is built by returning, not by never wandering.' },
    { id: 53, theme: 'Focus in a Noisy World', text: 'Make your next study block clear enough to begin without deciding again.' },
    { id: 54, theme: 'Focus in a Noisy World', text: 'Your phone can wait while your future gets a little stronger.' },
    { id: 55, theme: 'Focus in a Noisy World', text: 'Read with a question in mind and your attention has somewhere to go.' },
    { id: 56, theme: 'Focus in a Noisy World', text: 'A steady pace can be more focused than a frantic rush.' },
    { id: 57, theme: 'Focus in a Noisy World', text: 'Let each solved step earn the next moment of attention.' },
    { id: 58, theme: 'Focus in a Noisy World', text: 'You do not need to chase every thought that crosses your mind.' },
    { id: 59, theme: 'Focus in a Noisy World', text: 'Come back to the page; this moment is still yours.' },
    { id: 60, theme: 'Focus in a Noisy World', text: 'The work in front of you deserves the best attention you can give.' },

    // Theme 3: Consistency and Daily Practice (61 - 90)
    { id: 61, theme: 'Consistency and Daily Practice', text: 'A little practice repeated often can change what feels difficult.' },
    { id: 62, theme: 'Consistency and Daily Practice', text: 'Consistency is keeping a promise to your learning, one day at a time.' },
    { id: 63, theme: 'Consistency and Daily Practice', text: 'Ten minutes today keeps the door open for tomorrow.' },
    { id: 64, theme: 'Consistency and Daily Practice', text: 'Regular effort gives your memory more chances to connect ideas.' },
    { id: 65, theme: 'Consistency and Daily Practice', text: 'A routine can carry you on days when motivation feels quiet.' },
    { id: 66, theme: 'Consistency and Daily Practice', text: 'Each review strengthens a path your brain can find again.' },
    { id: 67, theme: 'Consistency and Daily Practice', text: 'The days you show up quietly shape the results you see later.' },
    { id: 68, theme: 'Consistency and Daily Practice', text: 'One page a day is still a book being written.' },
    { id: 69, theme: 'Consistency and Daily Practice', text: 'You build confidence by keeping small study promises.' },
    { id: 70, theme: 'Consistency and Daily Practice', text: 'Practice turns unfamiliar steps into familiar tools.' },
    { id: 71, theme: 'Consistency and Daily Practice', text: 'A steady habit can outlast a passing mood.' },
    { id: 72, theme: 'Consistency and Daily Practice', text: 'Every repetition gives your understanding another chance to settle.' },
    { id: 73, theme: 'Consistency and Daily Practice', text: 'Return to the material before it becomes a stranger again.' },
    { id: 74, theme: 'Consistency and Daily Practice', text: 'A good routine makes starting easier and stopping more intentional.' },
    { id: 75, theme: 'Consistency and Daily Practice', text: 'Short, regular reviews can make exam week feel more manageable.' },
    { id: 76, theme: 'Consistency and Daily Practice', text: 'Keep the chain simple: show up, try, reflect, repeat.' },
    { id: 77, theme: 'Consistency and Daily Practice', text: 'Your study habit is built in ordinary moments, not only big ones.' },
    { id: 78, theme: 'Consistency and Daily Practice', text: 'A modest plan you follow is stronger than a perfect plan you avoid.' },
    { id: 79, theme: 'Consistency and Daily Practice', text: 'Let today\'s effort be a vote for the person you want to become.' },
    { id: 80, theme: 'Consistency and Daily Practice', text: 'A few solved questions each day add up to real fluency.' },
    { id: 81, theme: 'Consistency and Daily Practice', text: 'Every session is practice in becoming someone who follows through.' },
    { id: 82, theme: 'Consistency and Daily Practice', text: 'You do not need a dramatic effort; you need a repeatable one.' },
    { id: 83, theme: 'Consistency and Daily Practice', text: 'Small gains compound while you are busy doing the work.' },
    { id: 84, theme: 'Consistency and Daily Practice', text: 'Review is not going backward; it is strengthening what you learned.' },
    { id: 85, theme: 'Consistency and Daily Practice', text: 'Build a rhythm that leaves room for life and returns to learning.' },
    { id: 86, theme: 'Consistency and Daily Practice', text: 'A reliable half hour can accomplish more than a rare all-nighter.' },
    { id: 87, theme: 'Consistency and Daily Practice', text: 'You grow through the sessions that feel ordinary, too.' },
    { id: 88, theme: 'Consistency and Daily Practice', text: 'Each day of practice makes the next return a little easier.' },
    { id: 89, theme: 'Consistency and Daily Practice', text: 'The routine you keep today can support the goal you hold tomorrow.' },
    { id: 90, theme: 'Consistency and Daily Practice', text: 'Consistency is progress you can come back to.' },

    // Theme 4: Patience with Hard Topics (91 - 120)
    { id: 91, theme: 'Patience with Hard Topics', text: 'Confusion is not a verdict; it is a signal to look more closely.' },
    { id: 92, theme: 'Patience with Hard Topics', text: 'Hard topics become clearer when you ask smaller questions.' },
    { id: 93, theme: 'Patience with Hard Topics', text: 'You are allowed to learn this one piece at a time.' },
    { id: 94, theme: 'Patience with Hard Topics', text: 'Needing another explanation is part of learning, not a failure.' },
    { id: 95, theme: 'Patience with Hard Topics', text: 'Stay with the problem long enough to find your next clue.' },
    { id: 96, theme: 'Patience with Hard Topics', text: 'Understanding often arrives in layers, not all at once.' },
    { id: 97, theme: 'Patience with Hard Topics', text: 'A slow solution can teach you more than a quick guess.' },
    { id: 98, theme: 'Patience with Hard Topics', text: 'The step you cannot see yet may become visible after practice.' },
    { id: 99, theme: 'Patience with Hard Topics', text: 'Mistakes can point directly toward the idea you need to strengthen.' },
    { id: 100, theme: 'Patience with Hard Topics', text: 'Take the concept apart, then put the pieces back together.' },
    { id: 101, theme: 'Patience with Hard Topics', text: 'A difficult chapter is still made of sentences you can understand.' },
    { id: 102, theme: 'Patience with Hard Topics', text: 'Let questions be signs of engagement, not reasons for shame.' },
    { id: 103, theme: 'Patience with Hard Topics', text: 'You can learn a hard thing without learning it instantly.' },
    { id: 104, theme: 'Patience with Hard Topics', text: 'A new perspective can unlock a problem that felt sealed.' },
    { id: 105, theme: 'Patience with Hard Topics', text: 'Patience gives your brain time to connect what it has practiced.' },
    { id: 106, theme: 'Patience with Hard Topics', text: 'If the method fails, keep the goal and try a different route.' },
    { id: 107, theme: 'Patience with Hard Topics', text: 'Hard work is easier to navigate when you name the exact obstacle.' },
    { id: 108, theme: 'Patience with Hard Topics', text: 'Ask what you understand so far; build from that foundation.' },
    { id: 109, theme: 'Patience with Hard Topics', text: 'One confusing symbol should not erase all the progress around it.' },
    { id: 110, theme: 'Patience with Hard Topics', text: 'Take a brief pause, then return with a smaller question.' },
    { id: 111, theme: 'Patience with Hard Topics', text: 'Every attempt gives you information about what to try next.' },
    { id: 112, theme: 'Patience with Hard Topics', text: 'Difficult material can stretch your skills without defining your ability.' },
    { id: 113, theme: 'Patience with Hard Topics', text: 'You are learning even when the answer is not visible yet.' },
    { id: 114, theme: 'Patience with Hard Topics', text: 'Break the problem into pieces small enough to reason through.' },
    { id: 115, theme: 'Patience with Hard Topics', text: 'A clear example can turn an abstract idea into something you can hold.' },
    { id: 116, theme: 'Patience with Hard Topics', text: 'Give new knowledge a chance to settle before you judge your progress.' },
    { id: 117, theme: 'Patience with Hard Topics', text: 'Slow progress is still a path through the material.' },
    { id: 118, theme: 'Patience with Hard Topics', text: 'The question you ask today may be the key you needed.' },
    { id: 119, theme: 'Patience with Hard Topics', text: 'Be patient with the learner you are while you become more capable.' },
    { id: 120, theme: 'Patience with Hard Topics', text: 'Keep working with the idea; familiarity often follows effort.' },

    // Theme 5: Setbacks, Exams, and Recovery (121 - 150)
    { id: 121, theme: 'Setbacks, Exams, and Recovery', text: 'One disappointing result is information, not your whole story.' },
    { id: 122, theme: 'Setbacks, Exams, and Recovery', text: 'An exam measures a moment of performance, not the limits of your future.' },
    { id: 123, theme: 'Setbacks, Exams, and Recovery', text: 'A wrong answer can show you exactly where to focus next.' },
    { id: 124, theme: 'Setbacks, Exams, and Recovery', text: 'Rest, review, and return; your next attempt can be wiser.' },
    { id: 125, theme: 'Setbacks, Exams, and Recovery', text: 'A setback may slow your plan without ending your progress.' },
    { id: 126, theme: 'Setbacks, Exams, and Recovery', text: 'Use the score as a map of what to practice, not a label for who you are.' },
    { id: 127, theme: 'Setbacks, Exams, and Recovery', text: 'You can recover from a rough study day by choosing one useful next step.' },
    { id: 128, theme: 'Setbacks, Exams, and Recovery', text: 'Preparation is built from what you do after you find a gap.' },
    { id: 129, theme: 'Setbacks, Exams, and Recovery', text: 'Nerves can be present while you still answer one question at a time.' },
    { id: 130, theme: 'Setbacks, Exams, and Recovery', text: 'You have solved difficult problems before; begin this one carefully.' },
    { id: 131, theme: 'Setbacks, Exams, and Recovery', text: 'A pause after a mistake can turn frustration into a plan.' },
    { id: 132, theme: 'Setbacks, Exams, and Recovery', text: 'One missed question does not cancel the questions you know.' },
    { id: 133, theme: 'Setbacks, Exams, and Recovery', text: 'Keep your breathing steady and your attention on the next step.' },
    { id: 134, theme: 'Setbacks, Exams, and Recovery', text: 'You can learn from a result without letting it define you.' },
    { id: 135, theme: 'Setbacks, Exams, and Recovery', text: 'A setback asks for adjustment, not surrender.' },
    { id: 136, theme: 'Setbacks, Exams, and Recovery', text: 'Use today\'s challenge to make tomorrow\'s revision more precise.' },
    { id: 137, theme: 'Setbacks, Exams, and Recovery', text: 'When a plan slips, revise it with kindness and continue.' },
    { id: 138, theme: 'Setbacks, Exams, and Recovery', text: 'Your effort still matters on the days when results arrive slowly.' },
    { id: 139, theme: 'Setbacks, Exams, and Recovery', text: 'A difficult exam is a moment to meet, not a mountain to fear.' },
    { id: 140, theme: 'Setbacks, Exams, and Recovery', text: 'You can be disappointed and still believe in your ability to improve.' },
    { id: 141, theme: 'Setbacks, Exams, and Recovery', text: 'Recovery starts with one calm decision about what to do next.' },
    { id: 142, theme: 'Setbacks, Exams, and Recovery', text: 'A score is a clue; your next practice is the response.' },
    { id: 143, theme: 'Setbacks, Exams, and Recovery', text: 'Take the lesson from the mistake and leave the insult behind.' },
    { id: 144, theme: 'Setbacks, Exams, and Recovery', text: 'One setback cannot measure all the work you have done.' },
    { id: 145, theme: 'Setbacks, Exams, and Recovery', text: 'There is strength in asking for help before frustration takes over.' },
    { id: 146, theme: 'Setbacks, Exams, and Recovery', text: 'You can reset your focus between questions.' },
    { id: 147, theme: 'Setbacks, Exams, and Recovery', text: 'A hard day deserves care, and your goal deserves another try.' },
    { id: 148, theme: 'Setbacks, Exams, and Recovery', text: 'What went wrong can help you decide what to change.' },
    { id: 149, theme: 'Setbacks, Exams, and Recovery', text: 'The next attempt benefits from the courage of this one.' },
    { id: 150, theme: 'Setbacks, Exams, and Recovery', text: 'You are allowed to begin again after an answer surprises you.' },

    // Theme 6: Confidence and Self-Belief (151 - 180)
    { id: 151, theme: 'Confidence and Self-Belief', text: 'You are capable of learning more than you know today.' },
    { id: 152, theme: 'Confidence and Self-Belief', text: 'Confidence grows when you keep evidence of your effort.' },
    { id: 153, theme: 'Confidence and Self-Belief', text: 'Your starting point is not a ceiling on your ability.' },
    { id: 154, theme: 'Confidence and Self-Belief', text: 'You belong in the room where you are learning.' },
    { id: 155, theme: 'Confidence and Self-Belief', text: 'Each skill you build began as something unfamiliar.' },
    { id: 156, theme: 'Confidence and Self-Belief', text: 'You can ask questions and still be capable.' },
    { id: 157, theme: 'Confidence and Self-Belief', text: 'Your progress deserves to be noticed, even when it is gradual.' },
    { id: 158, theme: 'Confidence and Self-Belief', text: 'Trust your preparation enough to take the next step.' },
    { id: 159, theme: 'Confidence and Self-Belief', text: 'You do not need to know everything to learn something valuable.' },
    { id: 160, theme: 'Confidence and Self-Belief', text: 'The work you put in is part of what makes you ready.' },
    { id: 161, theme: 'Confidence and Self-Belief', text: 'You can be a beginner and still be on your way.' },
    { id: 162, theme: 'Confidence and Self-Belief', text: 'Let your effort speak louder than a moment of self-doubt.' },
    { id: 163, theme: 'Confidence and Self-Belief', text: 'You have the ability to improve with practice and support.' },
    { id: 164, theme: 'Confidence and Self-Belief', text: 'A question is not proof that you cannot; it is a chance to learn.' },
    { id: 165, theme: 'Confidence and Self-Belief', text: 'Your persistence is a strength you can use today.' },
    { id: 166, theme: 'Confidence and Self-Belief', text: 'You are becoming more skilled each time you practice thoughtfully.' },
    { id: 167, theme: 'Confidence and Self-Belief', text: 'Give yourself credit for the work no one else can see.' },
    { id: 168, theme: 'Confidence and Self-Belief', text: 'You can meet a challenge without already knowing the outcome.' },
    { id: 169, theme: 'Confidence and Self-Belief', text: 'Believe that your next attempt can be better informed.' },
    { id: 170, theme: 'Confidence and Self-Belief', text: 'Your curiosity and effort are valuable tools.' },
    { id: 171, theme: 'Confidence and Self-Belief', text: 'There is room for you to grow at your own pace.' },
    { id: 172, theme: 'Confidence and Self-Belief', text: 'You can learn from others and still trust your own progress.' },
    { id: 173, theme: 'Confidence and Self-Belief', text: 'A difficult subject does not make you less intelligent.' },
    { id: 174, theme: 'Confidence and Self-Belief', text: 'Notice what you can do now that once felt impossible.' },
    { id: 175, theme: 'Confidence and Self-Belief', text: 'Your voice belongs in the questions and answers of learning.' },
    { id: 176, theme: 'Confidence and Self-Belief', text: 'You have permission to take your goals seriously.' },
    { id: 177, theme: 'Confidence and Self-Belief', text: 'Confidence can begin as the decision to try again.' },
    { id: 178, theme: 'Confidence and Self-Belief', text: 'You are allowed to feel proud of steady effort.' },
    { id: 179, theme: 'Confidence and Self-Belief', text: 'The learner you are today is building the options you will have tomorrow.' },
    { id: 180, theme: 'Confidence and Self-Belief', text: 'Trust the practice that brought you this far.' },

    // Theme 7: Rest, Balance, and the Long Game (181 - 210)
    { id: 181, theme: 'Rest, Balance, and the Long Game', text: 'Rest is part of learning; your mind needs room to consolidate.' },
    { id: 182, theme: 'Rest, Balance, and the Long Game', text: 'A break can help you return with clearer attention.' },
    { id: 183, theme: 'Rest, Balance, and the Long Game', text: 'Your worth is larger than any assignment or result.' },
    { id: 184, theme: 'Rest, Balance, and the Long Game', text: 'A balanced pace can take you farther than constant pressure.' },
    { id: 185, theme: 'Rest, Balance, and the Long Game', text: 'Sleep supports the effort you made while awake.' },
    { id: 186, theme: 'Rest, Balance, and the Long Game', text: 'Taking care of yourself is part of taking care of your goals.' },
    { id: 187, theme: 'Rest, Balance, and the Long Game', text: 'You can pause without giving up.' },
    { id: 188, theme: 'Rest, Balance, and the Long Game', text: 'A healthy study plan leaves room for meals, movement, and rest.' },
    { id: 189, theme: 'Rest, Balance, and the Long Game', text: 'Sustainable effort gives your ambition a longer road to travel.' },
    { id: 190, theme: 'Rest, Balance, and the Long Game', text: 'Your mind deserves patience as well as challenge.' },
    { id: 191, theme: 'Rest, Balance, and the Long Game', text: 'Step away for a moment, then come back with a little more space.' },
    { id: 192, theme: 'Rest, Balance, and the Long Game', text: 'Progress does not require you to be productive every hour.' },
    { id: 193, theme: 'Rest, Balance, and the Long Game', text: 'Rested effort can be more useful than exhausted repetition.' },
    { id: 194, theme: 'Rest, Balance, and the Long Game', text: 'A kind plan is one you can return to tomorrow.' },
    { id: 195, theme: 'Rest, Balance, and the Long Game', text: 'Let a short walk refresh the attention you have been using.' },
    { id: 196, theme: 'Rest, Balance, and the Long Game', text: 'The long journey is made of study, recovery, and study again.' },
    { id: 197, theme: 'Rest, Balance, and the Long Game', text: 'Learning can be important without becoming your only source of identity.' },
    { id: 198, theme: 'Rest, Balance, and the Long Game', text: 'Give yourself a stopping time so tomorrow can have a beginning.' },
    { id: 199, theme: 'Rest, Balance, and the Long Game', text: 'Breaks protect your ability to keep showing up.' },
    { id: 200, theme: 'Rest, Balance, and the Long Game', text: 'You can work steadily without speaking harshly to yourself.' },
    { id: 201, theme: 'Rest, Balance, and the Long Game', text: 'Caring for your energy is a practical part of preparation.' },
    { id: 202, theme: 'Rest, Balance, and the Long Game', text: 'A sustainable pace is a form of respect for your future.' },
    { id: 203, theme: 'Rest, Balance, and the Long Game', text: 'Close the book when it is time to rest, and trust your return.' },
    { id: 204, theme: 'Rest, Balance, and the Long Game', text: 'Celebrate the effort, then allow yourself to recover.' },
    { id: 205, theme: 'Rest, Balance, and the Long Game', text: 'A good night\'s rest can make familiar ideas easier to reach.' },
    { id: 206, theme: 'Rest, Balance, and the Long Game', text: 'Your goals matter, and so does the person pursuing them.' },
    { id: 207, theme: 'Rest, Balance, and the Long Game', text: 'Let balance support your ambition instead of competing with it.' },
    { id: 208, theme: 'Rest, Balance, and the Long Game', text: 'You can make progress and still make space for joy.' },
    { id: 209, theme: 'Rest, Balance, and the Long Game', text: 'The next season of learning needs the energy you protect today.' },
    { id: 210, theme: 'Rest, Balance, and the Long Game', text: 'Keep going in a way that lets you keep going.' }
  ];

  let previousQuoteIndex = -1;

  function displayRandomQuote() {
    const textEl = document.getElementById('heroQuoteText');
    const themeEl = document.getElementById('quoteTheme');
    const numEl = document.getElementById('quoteNumber');
    if (!textEl) return;

    let randomIndex = Math.floor(Math.random() * STUDY_QUOTES.length);
    if (STUDY_QUOTES.length > 1 && randomIndex === previousQuoteIndex) {
      randomIndex = (randomIndex + 1) % STUDY_QUOTES.length;
    }
    previousQuoteIndex = randomIndex;
    const q = STUDY_QUOTES[randomIndex];
    const icon = THEME_ICONS[q.theme] || '📖';

    textEl.textContent = `"${q.text}"`;
    if (themeEl) themeEl.textContent = `${icon} ${q.theme}`;
    if (numEl) numEl.textContent = `#${String(q.id).padStart(3, '0')}`;
  }

  // ============================================================
  // DASHBOARD PAGE LOGIC
  // ============================================================
  function initDashboard() {
    // Set random quote from 210 quotes collection
    displayRandomQuote();

    const newQuoteBtn = document.getElementById('newQuoteBtn');
    if (newQuoteBtn) {
      newQuoteBtn.addEventListener('click', displayRandomQuote);
    }

    // 6 Sections Daily Study To-Do Planner Logic (Tap-to-Add Next Task)
    let todos = load('hscTodoList', []);

    // 1. Populate Subject dropdown
    const subjectSelect = document.getElementById('todoSubjectSelect');
    const chapterSelect = document.getElementById('todoChapterSelect');
    const guideText = document.getElementById('todoGuideText');

    if (subjectSelect && chapterSelect) {
      subjectSelect.innerHTML = '<option value="" disabled selected>Select Subject...</option>';
      HSC_SUBJECTS.forEach((subj) => {
        const opt = document.createElement('option');
        opt.value = subj.id;
        opt.textContent = `${subj.icon} ${subj.name}`;
        subjectSelect.appendChild(opt);
      });

      // 2. Populate Chapter dropdown when Subject is selected
      subjectSelect.addEventListener('change', () => {
        const selectedSubjId = subjectSelect.value;
        const subj = HSC_SUBJECTS.find((s) => s.id === selectedSubjId);
        chapterSelect.innerHTML = '<option value="" disabled selected>Select Chapter...</option>';

        if (subj && subj.chapters.length > 0) {
          chapterSelect.disabled = false;
          subj.chapters.forEach((ch) => {
            const opt = document.createElement('option');
            opt.value = ch.id;
            opt.textContent = `${ch.num}. ${ch.title}`;
            chapterSelect.appendChild(opt);
          });
          if (guideText) {
            guideText.innerHTML = `👉 Now choose a <strong>Chapter</strong>, then tap the task you will do today!`;
          }
        } else {
          chapterSelect.disabled = true;
        }
      });
    }

    // Helper: Check if a task is completed
    function isTaskDone(task) {
      return !!task.done;
    }

    // 3. Render To-Do List
    function renderTodoList() {
      const list = document.getElementById('todoList');
      const empty = document.getElementById('todoEmptyMsg');
      const counter = document.getElementById('todoCounter');
      if (!list) return;

      const total = todos.length;
      const completed = todos.filter(isTaskDone).length;
      if (counter) {
        counter.textContent = `${completed} of ${total} Completed`;
      }

      list.innerHTML = '';
      if (todos.length === 0) {
        if (empty) empty.style.display = 'block';
      } else {
        if (empty) empty.style.display = 'none';
        todos.forEach((task) => {
          const li = document.createElement('li');
          const isDone = isTaskDone(task);
          li.className = `todo-single-task ${isDone ? 'completed' : ''}`;
          li.dataset.taskId = task.id;

          const typeClass = task.taskType ? 'type-' + task.taskType.toLowerCase().replace(/\s+/g, '-') : 'type-practice';
          const deadline = typeof task.deadline === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(task.deadline) ? task.deadline : '';

          li.innerHTML = `
            <div class="todo-task-left-wrap">
              <input type="checkbox" class="task-done-checkbox" data-task-id="${task.id}" aria-label="Mark ${task.taskType || 'study'} task for ${task.subjectName || 'subject'} ${isDone ? 'incomplete' : 'complete'}" ${isDone ? 'checked' : ''} />
              <div class="todo-task-details">
                ${task.subjectName ? `<span class="todo-subject-badge">${task.subjectIcon || ''} ${task.subjectName}</span>` : ''}
                ${task.taskType ? `<span class="task-type-badge ${typeClass}">${task.taskIcon || ''} ${task.taskType}</span>` : ''}
                <span class="todo-chapter-name">${task.chapterTitle || task.text || 'Study Task'}</span>
              </div>
            </div>
            <div class="todo-task-deadline">
              <label for="task-deadline-${task.id}">Deadline</label>
              <input id="task-deadline-${task.id}" class="task-deadline-input" type="date" data-task-id="${task.id}" value="${deadline}" aria-label="Deadline for ${task.taskType || 'study'} task for ${task.subjectName || 'subject'}" />
            </div>
            <button class="todo-delete-btn" type="button" data-task-id="${task.id}" title="Delete task" aria-label="Delete ${task.taskType || 'study'} task for ${task.subjectName || 'subject'}">✕</button>
          `;

          list.appendChild(li);
        });
      }
    }

    // 4. Tap to Add Stage Action Buttons
    const stageBtns = document.querySelectorAll('.stage-action-btn');
    stageBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const subjId = subjectSelect ? subjectSelect.value : '';
        const chId = chapterSelect ? chapterSelect.value : '';

        if (!subjId || !chId) {
          if (guideText) {
            guideText.innerHTML = `<span style="color:#ef4444; font-weight:700;">⚠️ Please select a Subject and Chapter first before tapping!</span>`;
            setTimeout(() => {
              guideText.innerHTML = `💡 Select <strong>Subject</strong> & <strong>Chapter</strong>, then simply <strong>tap</strong> the one you will do today to add as your next task.`;
            }, 3000);
          }
          if (!subjId && subjectSelect) subjectSelect.focus();
          else if (!chId && chapterSelect) chapterSelect.focus();
          return;
        }

        const subj = HSC_SUBJECTS.find((s) => s.id === subjId);
        const ch = subj ? subj.chapters.find((c) => c.id === chId) : null;
        if (!subj || !ch) return;

        const taskType = btn.dataset.type;
        const taskIcon = btn.dataset.icon;

        const newTask = {
          id: Date.now(),
          subjectId: subj.id,
          subjectName: subj.name,
          subjectIcon: subj.icon,
          chapterTitle: `${ch.num}. ${ch.title}`,
          taskType: taskType,
          taskIcon: taskIcon,
          done: false
        };

        todos.unshift(newTask);
        save('hscTodoList', todos);
        renderTodoList();

        const deadlineInput = document.getElementById(`task-deadline-${newTask.id}`);
        if (deadlineInput) {
          deadlineInput.focus({ preventScroll: true });
          if (typeof deadlineInput.showPicker === 'function') {
            try {
              deadlineInput.showPicker();
            } catch {
              // The calendar remains available from the date field if the browser blocks auto-opening it.
            }
          }
        }

        if (guideText) {
          guideText.innerHTML = `✅ Added <strong>${taskIcon} ${taskType}</strong> for <em>${ch.title}</em> to your study tasks!`;
        }
      });
    });

    // 5. Interactive Checkbox and Delete clicks
    const todoList = document.getElementById('todoList');
    if (todoList) {
      todoList.addEventListener('change', (e) => {
        if (e.target.classList.contains('task-deadline-input')) {
          const taskId = parseInt(e.target.dataset.taskId, 10);
          const targetTask = todos.find((t) => t.id === taskId);
          if (targetTask) {
            targetTask.deadline = e.target.value;
            save('hscTodoList', todos);
          }
        } else if (e.target.classList.contains('task-done-checkbox')) {
          const taskId = parseInt(e.target.dataset.taskId, 10);
          const targetTask = todos.find((t) => t.id === taskId);
          if (targetTask) {
            targetTask.done = e.target.checked;
            save('hscTodoList', todos);
            renderTodoList();
          }
        }
      });

      todoList.addEventListener('click', (e) => {
        const delBtn = e.target.closest('.todo-delete-btn');
        if (delBtn) {
          const taskId = parseInt(delBtn.dataset.taskId, 10);
          todos = todos.filter((t) => t.id !== taskId);
          save('hscTodoList', todos);
          renderTodoList();
        }
      });
    }

    // 6. Clear Completed tasks
    const clearCompletedBtn = document.getElementById('clearCompletedBtn');
    if (clearCompletedBtn) {
      clearCompletedBtn.addEventListener('click', () => {
        todos = todos.filter((t) => !t.done);
        save('hscTodoList', todos);
        renderTodoList();
      });
    }

    renderTodoList();
    renderDashboardStats();
    renderDashboardSubjectOverview();
  }

  function renderDashboardStats() {
    const completedMap = load('completedChapters', {});
    const completedCount = Object.values(completedMap).filter(Boolean).length;
    const pendingCount = Math.max(0, TOTAL_CHAPTERS - completedCount);
    const pct = TOTAL_CHAPTERS > 0 ? Math.round((completedCount / TOTAL_CHAPTERS) * 100) : 0;

    const el = (id) => document.getElementById(id);
    if (el('totalSubjects')) el('totalSubjects').textContent = TOTAL_CHAPTERS;
    if (el('completed')) el('completed').textContent = completedCount;
    if (el('pending')) el('pending').textContent = pendingCount;
    if (el('progress')) el('progress').textContent = pct + '%';
    if (el('progressBar')) el('progressBar').style.width = pct + '%';
    if (el('pctBadge')) el('pctBadge').textContent = pct + '%';
  }

  function renderDashboardSubjectOverview() {
    const container = document.getElementById('subjectOverviewList');
    if (!container) return;

    const completedMap = load('completedChapters', {});
    container.innerHTML = '';

    HSC_SUBJECTS.forEach((subj) => {
      const totalInSubj = subj.chapters.length;
      const doneInSubj = subj.chapters.filter((ch) => completedMap[ch.id]).length;
      const pct = Math.round((doneInSubj / totalInSubj) * 100);

      const item = document.createElement('div');
      item.className = 'sub-prog-item';
      item.innerHTML = `
        <div class="sub-prog-top">
          <span>${subj.icon} ${subj.name}</span>
          <span class="count">${doneInSubj}/${totalInSubj} (${pct}%)</span>
        </div>
        <div class="sub-mini-bar">
          <div class="sub-mini-fill ${pct === 100 ? 'completed' : ''}" style="width: ${pct}%"></div>
        </div>
      `;
      container.appendChild(item);
    });
  }

  // ============================================================
  // SUBJECTS & CHAPTERS PAGE LOGIC
  // ============================================================
  function initSubjectsPage() {
    const container = document.getElementById('subjectsContainer');
    if (!container) return;

    const completedMap = load('completedChapters', {});
    const collapsedMap = load('collapsedSubjects', {});

    // Render subjects and chapters cleanly
    function renderSubjects(filterGroup = 'science') {
      container.innerHTML = '';

      let visibleSubjectCount = 0;

      HSC_SUBJECTS.forEach((subj) => {
        // Group filter check
        if (subj.group !== filterGroup) {
          return;
        }

        visibleSubjectCount++;

        const totalInSubj = subj.chapters.length;
        const doneInSubj = subj.chapters.filter((ch) => completedMap[ch.id]).length;
        const isAllDone = doneInSubj === totalInSubj && totalInSubj > 0;
        const isCollapsed = collapsedMap[subj.id] === true;
        const pct = Math.round((doneInSubj / totalInSubj) * 100);

        const block = document.createElement('div');
        block.className = `subject-block ${isAllDone ? 'all-done' : ''} ${isCollapsed ? 'collapsed' : ''}`;
        block.dataset.group = subj.group;
        block.dataset.id = subj.id;

        // Build Chapter Cards
        const chaptersHtml = subj.chapters.map((ch) => {
          const isDone = !!completedMap[ch.id];
          return `
            <label class="chapter-card ${isDone ? 'completed' : ''}" data-ch-id="${ch.id}">
              <input type="checkbox" class="chapter-checkbox" data-id="${ch.id}" aria-label="Mark ${ch.title} ${isDone ? 'incomplete' : 'complete'}" ${isDone ? 'checked' : ''} />
              <div class="chapter-info">
                <span class="seq-badge">#${ch.num}</span>
                <span class="tag-badge ${ch.tagClass}">${ch.tag}</span>
                <span class="chapter-title">${ch.title}</span>
              </div>
              <span class="status-badge">Done ✓</span>
            </label>
          `;
        }).join('');

        block.innerHTML = `
          <h2 class="subject-header-heading">
            <button class="subject-header" type="button" aria-expanded="${!isCollapsed}" aria-controls="chapters-${subj.id}" data-toggle="${subj.id}">
              <span class="subject-header-left">
                <span class="subject-icon-box" aria-hidden="true">${subj.icon}</span>
                <span class="subject-titles">
                  <span class="subject-heading-title">${subj.name}</span>
                  <span class="sub-name">${subj.subName}</span>
                </span>
              </span>
              <span class="subject-header-right">
                <span class="subject-progress-pill">
                  <span class="progress-text" id="prog-text-${subj.id}">${doneInSubj} / ${totalInSubj} (${pct}%)</span>
                  <span class="header-mini-bar" aria-hidden="true">
                    <span class="header-mini-fill" id="prog-bar-${subj.id}" style="width: ${pct}%"></span>
                  </span>
                </span>
                <span class="chevron-icon" aria-hidden="true">▼</span>
              </span>
            </button>
          </h2>
          <div class="subject-sub-bar">
            <span>${totalInSubj} Chapters in this subject</span>
            <div>
              <button class="quick-action-btn select-all-btn" type="button" data-subj="${subj.id}" aria-label="Mark all ${subj.name} chapters complete">Select All</button>
              <span style="color:#cbd5e1; margin:0 4px;">|</span>
              <button class="quick-action-btn clear-all-btn" type="button" data-subj="${subj.id}" aria-label="Clear completed status for ${subj.name} chapters">Clear</button>
            </div>
          </div>
          <div class="chapter-container" id="chapters-${subj.id}">
            <div class="chapter-grid">
              ${chaptersHtml}
            </div>
          </div>
        `;

        container.appendChild(block);
      });

      if (visibleSubjectCount === 0) {
        container.innerHTML = `
          <div class="no-results-msg">
            No subjects found.
          </div>
        `;
      }

      updateTopSummaryPill();
    }

    // Top Summary Pill
    function updateTopSummaryPill() {
      const summaryEl = document.getElementById('topSummaryPill');
      if (!summaryEl) return;
      const filteredSubjects = HSC_SUBJECTS.filter((s) => s.group === currentFilter);
      const totalInFilter = filteredSubjects.reduce((sum, s) => sum + s.chapters.length, 0);
      const doneInFilter = filteredSubjects.reduce((sum, s) => {
        return sum + s.chapters.filter((ch) => completedMap[ch.id]).length;
      }, 0);
      const pct = totalInFilter > 0 ? Math.round((doneInFilter / totalInFilter) * 100) : 0;
      const groupName = currentFilter === 'science' ? 'Science' : 'Compulsory';
      summaryEl.textContent = `${doneInFilter} of ${totalInFilter} ${groupName} Chapters Completed (${pct}%)`;
    }

    // Helper to refresh a single subject header
    function updateSubjectHeader(subjId) {
      const subj = HSC_SUBJECTS.find((s) => s.id === subjId);
      if (!subj) return;
      const total = subj.chapters.length;
      const done = subj.chapters.filter((ch) => completedMap[ch.id]).length;
      const pct = Math.round((done / total) * 100);

      const textEl = document.getElementById(`prog-text-${subjId}`);
      const barEl = document.getElementById(`prog-bar-${subjId}`);
      if (textEl) textEl.textContent = `${done} / ${total} (${pct}%)`;
      if (barEl) barEl.style.width = `${pct}%`;

      const block = document.querySelector(`.subject-block[data-id="${subjId}"]`);
      if (block) {
        if (done === total && total > 0) {
          block.classList.add('all-done');
        } else {
          block.classList.remove('all-done');
        }
      }

      updateTopSummaryPill();
    }

    // Event Delegation: Checkbox Change
    container.addEventListener('change', (e) => {
      if (e.target.classList.contains('chapter-checkbox')) {
        const chId = e.target.dataset.id;
        const isChecked = e.target.checked;
        const card = e.target.closest('.chapter-card');

        if (isChecked) {
          completedMap[chId] = true;
          if (card) card.classList.add('completed');
        } else {
          delete completedMap[chId];
          if (card) card.classList.remove('completed');
        }

        save('completedChapters', completedMap);

        // Find subject
        const block = e.target.closest('.subject-block');
        if (block && block.dataset.id) {
          updateSubjectHeader(block.dataset.id);
        }
      }
    });

    // Event Delegation: Header Accordion Toggle
    container.addEventListener('click', (e) => {
      const header = e.target.closest('.subject-header');
      if (header) {
        const block = header.closest('.subject-block');
        if (block) {
          block.classList.toggle('collapsed');
          const isCollapsed = block.classList.contains('collapsed');
          header.setAttribute('aria-expanded', String(!isCollapsed));
          collapsedMap[block.dataset.id] = isCollapsed;
          save('collapsedSubjects', collapsedMap);
        }
        return;
      }

      // Select All Button
      const selectAllBtn = e.target.closest('.select-all-btn');
      if (selectAllBtn) {
        const subjId = selectAllBtn.dataset.subj;
        const subj = HSC_SUBJECTS.find((s) => s.id === subjId);
        if (subj) {
          subj.chapters.forEach((ch) => { completedMap[ch.id] = true; });
          save('completedChapters', completedMap);
          const block = selectAllBtn.closest('.subject-block');
          if (block) {
            block.querySelectorAll('.chapter-checkbox').forEach((cb) => { cb.checked = true; });
            block.querySelectorAll('.chapter-card').forEach((cd) => { cd.classList.add('completed'); });
          }
          updateSubjectHeader(subjId);
        }
        return;
      }

      // Clear All Button
      const clearBtn = e.target.closest('.clear-all-btn');
      if (clearBtn) {
        const subjId = clearBtn.dataset.subj;
        const subj = HSC_SUBJECTS.find((s) => s.id === subjId);
        if (subj) {
          subj.chapters.forEach((ch) => { delete completedMap[ch.id]; });
          save('completedChapters', completedMap);
          const block = clearBtn.closest('.subject-block');
          if (block) {
            block.querySelectorAll('.chapter-checkbox').forEach((cb) => { cb.checked = false; });
            block.querySelectorAll('.chapter-card').forEach((cd) => { cd.classList.remove('completed'); });
          }
          updateSubjectHeader(subjId);
        }
        return;
      }
    });

    // Filter State (Science auto-selected by default)
    let currentFilter = 'science';

    // Filter Buttons
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        filterBtns.forEach((b) => b.classList.remove('active'));
        filterBtns.forEach((b) => b.setAttribute('aria-pressed', 'false'));
        btn.classList.add('active');
        btn.setAttribute('aria-pressed', 'true');
        currentFilter = btn.dataset.group;
        renderSubjects(currentFilter);
      });
    });

    // Expand All / Collapse All Buttons
    const expandAllBtn = document.getElementById('expandAllBtn');
    if (expandAllBtn) {
      expandAllBtn.addEventListener('click', () => {
        document.querySelectorAll('.subject-block').forEach((b) => {
          b.classList.remove('collapsed');
          const header = b.querySelector('.subject-header');
          if (header) header.setAttribute('aria-expanded', 'true');
          collapsedMap[b.dataset.id] = false;
        });
        save('collapsedSubjects', collapsedMap);
      });
    }

    const collapseAllBtn = document.getElementById('collapseAllBtn');
    if (collapseAllBtn) {
      collapseAllBtn.addEventListener('click', () => {
        document.querySelectorAll('.subject-block').forEach((b) => {
          b.classList.add('collapsed');
          const header = b.querySelector('.subject-header');
          if (header) header.setAttribute('aria-expanded', 'false');
          collapsedMap[b.dataset.id] = true;
        });
        save('collapsedSubjects', collapsedMap);
      });
    }

    // Initial render (auto-select science)
    renderSubjects(currentFilter);
  }

  // ============================================================
  // INITIALIZATION ON DOM READY
  // ============================================================
  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.visual-photo img').forEach((img) => {
      const showFallback = () => {
        const frame = img.closest('.visual-photo');
        if (frame) frame.classList.add('image-missing');
        img.remove();
      };
      img.addEventListener('error', showFallback, { once: true });
      if (img.complete && img.naturalWidth === 0) showFallback();
    });

    if (document.getElementById('todoForm') || document.getElementById('heroQuoteText')) {
      initDashboard();
    }
    if (document.getElementById('subjectsContainer')) {
      initSubjectsPage();
    }
  });

})();
