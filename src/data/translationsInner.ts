import { Language } from '../context/LanguageContext';

export const MEMBER_NAME_OR: Record<string, string> = {
  'Jagadish Hessa': 'ଜଗଦୀଶ ହେସା',
  'Nandi Kerai': 'ନନ୍ଦୀ କେରାଇ',
  'Dinabandhu Hembrom': 'ଦୀନବନ୍ଧୁ ହେମ୍ବ୍ରମ୍',
  'Sarat Jaris': 'ଶରତ ଜାରିସ୍',
  'Kalicharan Purty': 'କାଳୀଚରଣ ପୂର୍ତ୍ତି',
  'Laba Gagrai': 'ଲବ ଗାଗରାଇ',
  'Rauf Mundla': 'ରୌଫ୍ ମୁଣ୍ଡଲା',
  'Raghun Hembrom': 'ରଘୁନ୍ ହେମ୍ବ୍ରମ୍',
  'Chaitanya Munda': 'ଚୈତନ୍ୟ ମୁଣ୍ଡା',
  'Kisan Samad': 'କିଷାନ୍ ସମାଦ',
  'Sundar Kumar Tiyu': 'ସୁନ୍ଦର କୁମାର ତିୟୁ',
  'Turi Laguri': 'ତୁରୀ ଲାଗୁରୀ',
  'Deben Munda': 'ଦେବେନ୍ ମୁଣ୍ଡା',
  'Budhram Purty': 'ବୁଧରାମ ପୂର୍ତ୍ତି',
  'Trinath Purty': 'ତ୍ରିନାଥ ପୂର୍ତ୍ତି',
  'Matei Alda': 'ମାତେଇ ଆଲ୍ଡା',
  'Jatin Hembrom': 'ଯତୀନ୍ ହେମ୍ବ୍ରମ୍',
  'Dubulia Banara': 'ଦୁବୁଲିଆ ବାନାରା',
  'Matei Jamuda': 'ମାତେଇ ଜାମୁଦା',
};

export const DESIGNATION_OR: Record<string, string> = {
  All: 'ସମସ୍ତ ପଦବୀ',
  President: 'ସଭାପତି',
  'Vice-President': 'ଉପ-ସଭାପତି',
  Secretary: 'ସମ୍ପାଦକ',
  'Assistant Secretary': 'ସହ-ସମ୍ପାଦକ',
  Treasurer: 'କୋଷାଧ୍ୟକ୍ଷ',
  'Assistant Treasurer': 'ସହ-କୋଷାଧ୍ୟକ୍ଷ',
  'Co-ordinator': 'ସଂଯୋଜକ',
  'Joint Co-ordinator': 'ଯୁଗ୍ମ ସଂଯୋଜକ',
  Advisor: 'ଉପଦେଷ୍ଟା',
  Member: 'ସଦସ୍ୟ',
};

export const CATEGORY_OR: Record<string, string> = {
  All: 'ସମସ୍ତ',
  'Community Development': 'ସାମାଜିକ ବିକାଶ',
  'Sports Activities': 'କ୍ରୀଡ଼ା କାର୍ଯ୍ୟକଳାପ',
  'Social Welfare': 'ସମାଜ କଲ୍ୟାଣ',
  'Cultural Events': 'ସାଂସ୍କୃତିକ କାର୍ଯ୍ୟକ୍ରମ',
  'Education & Awareness': 'ଶିକ୍ଷା ଓ ସଚେତନତା',
  'Rights & Justice': 'ଅଧିକାର ଓ ନ୍ୟାୟ',
  'Meetings & Conferences': 'ବୈଠକ ଓ ସମ୍ମିଳନୀ',
  'Awareness Programmes': 'ସଚେତନତା କାର୍ଯ୍ୟକ୍ରମ',
  'Community Meeting': 'ସାମାଜିକ ବୈଠକ',
  'Sports Tournament': 'କ୍ରୀଡ଼ା ପ୍ରତିଯୋଗିତା',
  'Rights & Awareness': 'ଅଧିକାର ଓ ସଚେତନତା',
};

export const STATUS_OR: Record<string, string> = {
  All: 'ସମସ୍ତ',
  Upcoming: 'ଆଗାମୀ',
  Ongoing: 'ଚାଲୁ ରହିଛି',
  Completed: 'ସମ୍ପୂର୍ଣ୍ଣ',
  Announcement: 'ଘୋଷଣା',
  Pending: 'ବିଚାରାଧୀନ',
  Approved: 'ଅନୁମୋଦିତ',
  Rejected: 'ଅଗ୍ରାହ୍ୟ',
};

export const ACTIVITY_OR_BY_ID: Record<
  string,
  { title: string; summary: string; dateLabel: string; location: string }
> = {
  'act-1': {
    title: 'ଗୋବରଘାଟି ସାମାଜିକ ଆଲୋଚନା ଓ ସ୍ଥାନୀୟ ବିକାଶ ବୈଠକ',
    summary:
      'ନମୁନା କାର୍ଯ୍ୟକଳାପ: ସ୍ଥାନୀୟ ଭିତ୍ତିଭୂମି, ପରିମଳ ଏବଂ ନାଗରିକ ପ୍ରାଥମିକତା ଚିହ୍ନଟ କରିବା ପାଇଁ ଗ୍ରାମବାସୀଙ୍କ ସହ ଆଲୋଚନା।',
    dateLabel: 'ନମୁନା ପ୍ରଦର୍ଶନ',
    location: 'ଗୋବରଘାଟି, ଦାନଗଦୀ, ଯାଜପୁର',
  },
  'act-2': {
    title: 'ଦାନଗଦୀ ଯୁବ ଫୁଟବଲ୍ ଓ ଆଥଲେଟିକ୍ସ ପ୍ରତିଯୋଗିତା',
    summary:
      'ନମୁନା କାର୍ଯ୍ୟକଳାପ: ଶାରୀରିକ ସୁସ୍ଥତା, ଦଳଗତ ଭାବନା ଏବଂ ସ୍ଥାନୀୟ କ୍ରୀଡ଼ା ପ୍ରତିଭାକୁ ଉତ୍ସାହିତ କରିବା ପାଇଁ ତୃଣମୂଳ ଫୁଟବଲ୍ ପ୍ରତିଯୋଗିତା।',
    dateLabel: 'ନମୁନା ପ୍ରଦର୍ଶନ',
    location: 'ଦାନଗଦୀ ବ୍ଲକ୍ ପଡ଼ିଆ, ଯାଜପୁର',
  },
  'act-3': {
    title: 'ସ୍ୱେଚ୍ଛାକୃତ ରକ୍ତଦାନ ଓ ସ୍ୱାସ୍ଥ୍ୟ ସଚେତନତା ଶିବିର',
    summary:
      'ନମୁନା କାର୍ଯ୍ୟକଳାପ: ସ୍ଥାନୀୟ ପରିବାରଙ୍କ ସହାୟତା ପାଇଁ ପ୍ରତିଷେଧକ ସ୍ୱାସ୍ଥ୍ୟ ପରୀକ୍ଷା, ପରିଚ୍ଛନ୍ନତା ସଚେତନତା ଓ ରକ୍ତଦାନ ଶିବିର।',
    dateLabel: 'ନମୁନା ପ୍ରଦର୍ଶନ',
    location: 'ସୂର୍ଯ୍ୟ ମାର୍କେଟ୍ କମ୍ପ୍ଲେକ୍ସ, ଗୋବରଘାଟି',
  },
  'act-4': {
    title: 'ସାମ୍ବିଧାନିକ ଅଧିକାର ଓ ସରକାରୀ କଲ୍ୟାଣ ଯୋଜନା ସହାୟତା କେନ୍ଦ୍ର',
    summary:
      'ନମୁନା କାର୍ଯ୍ୟକଳାପ: ମୌଳିକ ଅଧିକାର, ଆଇନଗତ ଅଭିଯୋଗ ପ୍ରଣାଳୀ ଏବଂ ସରକାରୀ କଲ୍ୟାଣ ଯୋଜନା ବିଷୟରେ ନାଗରିକଙ୍କୁ ମାର୍ଗଦର୍ଶନ।',
    dateLabel: 'ନମୁନା ପ୍ରଦର୍ଶନ',
    location: 'ଗୋବରଘାଟି ସାମୁଦାୟିକ ହଲ୍',
  },
  'act-5': {
    title: 'ଛାତ୍ରଛାତ୍ରୀ କ୍ୟାରିଅର୍ ଓ ଡିଜିଟାଲ୍ ସାକ୍ଷରତା କର୍ମଶାଳା',
    summary:
      'ନମୁନା କାର୍ଯ୍ୟକଳାପ: ବିଦ୍ୟାଳୟ ଓ କଲେଜ ଛାତ୍ରଛାତ୍ରୀଙ୍କ ପାଇଁ ଶିକ୍ଷା ମାର୍ଗ, ବୃତ୍ତି ଓ ମୌଳିକ ଡିଜିଟାଲ୍ ଦକ୍ଷତା ସମ୍ପର୍କିତ କର୍ମଶାଳା।',
    dateLabel: 'ନମୁନା ପ୍ରଦର୍ଶନ',
    location: 'ଗୋବରଘାଟି, ଯାଜପୁର',
  },
  'act-6': {
    title: 'ଓଡ଼ିଶା ଐତିହ୍ୟ ଓ ପାରମ୍ପରିକ ଲୋକକଳା ଉତ୍ସବ',
    summary:
      'ନମୁନା କାର୍ଯ୍ୟକଳାପ: ଯୁବ ପିଢ଼ିଙ୍କ ମଧ୍ୟରେ ସାଂସ୍କୃତିକ ଗୌରବ ବଜାୟ ରଖିବା ପାଇଁ ଲୋକସଂଗୀତ, ନୃତ୍ୟ ଓ ପାରମ୍ପରିକ ଉତ୍ସବ।',
    dateLabel: 'ନମୁନା ପ୍ରଦର୍ଶନ',
    location: 'ଗୋବରଘାଟି, ଯାଜପୁର',
  },
};

export const EVENT_OR_BY_ID: Record<
  string,
  { title: string; description: string; date: string; location: string }
> = {
  'evt-1': {
    title: 'କାର୍ଯ୍ୟକାରୀ କମିଟି ସାମାଜିକ ସମୀକ୍ଷା ବୈଠକ',
    description:
      'ନମୁନା ଘୋଷଣା: ଆଗାମୀ ସମାଜ କଲ୍ୟାଣ ଅଭିଯାନ, ଯୁବ କ୍ରୀଡ଼ା ସୂଚୀ ଏବଂ ସଚେତନତା କାର୍ଯ୍ୟକ୍ରମ ପାଇଁ ତ୍ରୈମାସିକ ଯୋଜନା ବୈଠକ।',
    date: 'ଆଗାମୀ — ତାରିଖ ଘୋଷଣା କରାଯିବ',
    location: 'ସୂର୍ଯ୍ୟ ମାର୍କେଟ୍ କମ୍ପ୍ଲେକ୍ସ, ଗୋବରଘାଟି',
  },
  'evt-2': {
    title: 'ଆନ୍ତଃ-ଗ୍ରାମ୍ୟ ଫୁଟବଲ୍ ଓ କ୍ରିକେଟ୍ ପ୍ରତିଯୋଗିତା',
    description:
      'ନମୁନା କାର୍ଯ୍ୟକ୍ରମ: ଗୋବରଘାଟି, ଦାନଗଦୀ ଏବଂ ନିକଟବର୍ତ୍ତୀ ପଞ୍ଚାୟତର ଯୁବ ଦଳଗୁଡ଼ିକୁ ନେଇ ବାର୍ଷିକ ସାମାଜିକ କ୍ରୀଡ଼ା ପ୍ରତିଯୋଗିତା।',
    date: 'ଆଗାମୀ — ସୂଚୀ ପ୍ରକାଶିତ ହେବ',
    location: 'ଦାନଗଦୀ କ୍ରୀଡ଼ା ପଡ଼ିଆ, ଯାଜପୁର',
  },
  'evt-3': {
    title: 'ମୌଳିକ ଅଧିକାର ଓ କଲ୍ୟାଣ ଯୋଜନା ସଚେତନତା ଅଭିଯାନ',
    description:
      'ନମୁନା କାର୍ଯ୍ୟକ୍ରମ: କାଗଜପତ୍ର, ସରକାରୀ ସେବା ଏବଂ ଆଇନଗତ ଅଭିଯୋଗ ସମାଧାନ ବିଷୟରେ ପରିବାରଗୁଡ଼ିକୁ ମାର୍ଗଦର୍ଶନ କର୍ମଶାଳା।',
    date: 'ଆଗାମୀ — ସୂଚୀ ପ୍ରକାଶିତ ହେବ',
    location: 'ଗୋବରଘାଟି, ଯାଜପୁର',
  },
};

export const GALLERY_OR_BY_ID: Record<string, { title: string; caption: string }> = {
  'gal-1': {
    title: 'ସାମାଜିକ ଯୋଜନା ବୈଠକ',
    caption: 'ନମୁନା ଚିତ୍ର: ତୃଣମୂଳ ସାମାଜିକ ଆଲୋଚନା ଏବଂ ସ୍ଥାନୀୟ ବିକାଶ ଯୋଜନା।',
  },
  'gal-2': {
    title: 'ଯୁବ ଦୌଡ଼ ଓ ଫୁଟବଲ୍ ପ୍ରତିଯୋଗିତା',
    caption: 'ନମୁନା ଚିତ୍ର: ଗ୍ରାମୀଣ ଓଡ଼ିଶାରେ ଯୁବ କ୍ରୀଡ଼ାବିତ୍‌ଙ୍କ ଦୌଡ଼ ଓ ଫୁଟବଲ୍ ଖେଳ।',
  },
  'gal-3': {
    title: 'ସବୁଜ ଓଡ଼ିଶା ଓ କଲ୍ୟାଣ ସେବା',
    caption: 'ନମୁନା ଚିତ୍ର: ବୃକ୍ଷରୋପଣ ଏବଂ ପରିବାର କଲ୍ୟାଣ ସହାୟତା କାର୍ଯ୍ୟକ୍ରମ।',
  },
  'gal-4': {
    title: 'ଓଡ଼ିଆ ସାଂସ୍କୃତିକ ଉତ୍ସବ',
    caption: 'ନମୁନା ଚିତ୍ର: ପାରମ୍ପରିକ ଲୋକସଂଗୀତ, ଦୀପ ଓ ସାମୁଦାୟିକ ଉତ୍ସବ।',
  },
  'gal-5': {
    title: 'କାର୍ଯ୍ୟକାରୀ କମିଟି ଓ ଗ୍ରାମ୍ୟ ଆଲୋଚନା',
    caption: 'ନମୁନା ଚିତ୍ର: ସାମାଜିକ ନେତୃତ୍ୱ ଓ ଗ୍ରାମ୍ୟ ସମନ୍ୱୟ ବୈଠକ।',
  },
  'gal-6': {
    title: 'ପ୍ରଭାତୀ ସଚେତନତା ପଦଯାତ୍ରା',
    caption: 'ନମୁନା ଚିତ୍ର: ସବୁଜ ପ୍ରକୃତି ମଧ୍ୟରେ ସାମାଜିକ ଏକତା ଓ ସଚେତନତା।',
  },
  'gal-vid-1': {
    title: 'ସାମାଜିକ କ୍ରୀଡ଼ା ଝଲକ (ନମୁନା ସ୍ଥାନ)',
    caption: 'ନମୁନା ଭିଡିଓ ସ୍ଥାନ: ଅଫିସିଆଲ୍ କାର୍ଯ୍ୟକ୍ରମ ଭିଡିଓ ଶୀଘ୍ର ଯୋଗ ହେବ।',
  },
  'gal-vid-2': {
    title: 'ସମାଜ କଲ୍ୟାଣ ଓ ସଚେତନତା (ନମୁନା ସ୍ଥାନ)',
    caption: 'ନମୁନା ଭିଡିଓ ସ୍ଥାନ: ଡକ୍ୟୁମେଣ୍ଟାରୀ କିମ୍ବା କାର୍ଯ୍ୟକ୍ରମ ଭିଡିଓ।',
  },
};

export const INNER_TEXT: Record<
  Language,
  {
    breadcrumbHome: string;
    about: {
      eyebrow: string;
      title: string;
      desc: string;
      breadcrumb: string;
      whoWeAre: string;
      p2: string;
      p3: string;
      profileTitle: string;
      officialName: string;
      typeLabel: string;
      typeValue: string;
      estLabel: string;
      estValue: string;
      regLabel: string;
      regValue: string;
      visionTitle: string;
      visionText: string;
      approachTitle: string;
      approachText: string;
      objectivesTitle: string;
      objectives: string[];
      goalsTitle: string;
      goals: string[];
    };
    mission: {
      eyebrow: string;
      title: string;
      desc: string;
      breadcrumb: string;
      coreVision: string;
      coreVisionText: string;
      commitmentsTitle: string;
      statements: string[];
      actionBadge: string;
      ctaTitle: string;
      ctaBtn: string;
    };
    activities: {
      eyebrow: string;
      title: string;
      desc: string;
      breadcrumb: string;
      pillars: { title: string; points: string[] }[];
      rightsTitle: string;
      rightsLeft: string[];
      rightsRight: string[];
      rightsDisclaimerLabel: string;
      rightsDisclaimer: string;
      logTitle: string;
    };
    sports: {
      eyebrow: string;
      title: string;
      desc: string;
      breadcrumb: string;
      badge: string;
      heading: string;
      intro: string;
      disciplines: { name: string; desc: string }[];
      upcomingTitle: string;
      noEvents: string;
      winnersTitle: string;
      winnersDesc: string;
      winnersNote: string;
      cultureBadge: string;
      cultureHeading: string;
      cultureDesc: string;
      galleryTitle: string;
      sportsCards: string[];
      cardNote: string;
    };
    welfare: {
      eyebrow: string;
      title: string;
      desc: string;
      breadcrumb: string;
      heading: string;
      intro: string;
      cta: string;
      programs: { title: string; desc: string }[];
    };
    rights: {
      eyebrow: string;
      title: string;
      desc: string;
      breadcrumb: string;
      heading: string;
      intro: string;
      scopeLabel: string;
      scopeText: string;
      pillars: { title: string; desc: string }[];
      cta: string;
    };
    members: {
      eyebrow: string;
      title: string;
      desc: string;
      breadcrumb: string;
      searchPlaceholder: string;
      directoryTitle: string;
      noMatch: string;
    };
    gallery: {
      eyebrow: string;
      title: string;
      desc: string;
      breadcrumb: string;
      photosTitle: string;
      noPhotos: string;
      placeholderBadge: string;
      videosTitle: string;
      noVideos: string;
      videoSlotLabel: string;
    };
    news: {
      eyebrow: string;
      title: string;
      desc: string;
      breadcrumb: string;
      noEvents: string;
      registerLink: string;
    };
    contact: {
      eyebrow: string;
      title: string;
      desc: string;
      breadcrumb: string;
      emailPending: string;
      phonePending: string;
      whatsappBtn: string;
      whatsappPending: string;
      formTitle: string;
      formSub: string;
      thankYou: string;
      fullName: string;
      email: string;
      mobile: string;
      subject: string;
      message: string;
      submit: string;
    };
    join: {
      eyebrow: string;
      title: string;
      desc: string;
      breadcrumb: string;
      tabApply: string;
      tabStatus: string;
      submittedTitle: string;
      submittedDesc: string;
      refLabel: string;
      submitAnother: string;
      fields: {
        fullName: string;
        guardian: string;
        dob: string;
        gender: string;
        genderNone: string;
        male: string;
        female: string;
        other: string;
        occupation: string;
        mobile: string;
        email: string;
        address: string;
        village: string;
        district: string;
        state: string;
        interestsLabel: string;
        reason: string;
        consent: string;
        submitBtn: string;
      };
      interests: string[];
      statusTitle: string;
      statusDesc: string;
      statusPlaceholder: string;
      assignedId: string;
      notFound: string;
    };
    legal: {
      eyebrow: string;
      privacyTitle: string;
      privacyDesc: string;
      privacyBreadcrumb: string;
      privacyH1: string;
      privacyP1: string;
      privacyH2: string;
      privacyP2: string;
      privacyH3: string;
      privacyP3: string;
      termsTitle: string;
      termsDesc: string;
      termsBreadcrumb: string;
      termsH1: string;
      termsP1: string;
      termsH2: string;
      termsP2: string;
      termsH3: string;
      termsP3: string;
      notFoundCode: string;
      notFoundTitle: string;
      notFoundDesc: string;
      returnHome: string;
    };
  }
> = {
  en: {
    breadcrumbHome: 'Home',
    about: {
      eyebrow: 'About Us',
      title: 'Our Purpose Goes Beyond an Organisation – We Stand for Community.',
      desc: 'Learn about JOHARDISUM DEVELOPMENT OF ODISHA, our roots in Gobarghati, Jajpur, and our long-term commitment to community empowerment.',
      breadcrumb: 'About Us',
      whoWeAre: 'Who We Are',
      p2: 'Based at Surya Market Complex, Gobarghati (Via Danagadi, District Jajpur, Odisha – 755026), our Society cum Club serves as a united platform for social development, youth sports, cultural preservation, educational awareness, public welfare, and constitutional rights awareness.',
      p3: 'We operate with transparency, democratic participation, and mutual respect—bringing together citizens, youth, advisors, and community leaders to address local needs collectively.',
      profileTitle: 'Organisation Profile',
      officialName: 'Official Name',
      typeLabel: 'Type',
      typeValue: 'Society cum Club / Community Development Organisation',
      estLabel: 'Establishment Date (Editable)',
      estValue: 'To be updated by organisation admin',
      regLabel: 'Registration Number (Editable)',
      regValue: 'Not yet published',
      visionTitle: 'Our Vision',
      visionText:
        'To build an empowered, educated, united and self-reliant society where every individual has equal opportunities, dignity, justice and access to development.',
      approachTitle: 'Community Approach',
      approachText:
        'We believe lasting development comes from grassroots participation—listening to villagers, engaging youth through sports and education, and guiding families toward lawful rights and public welfare programmes.',
      objectivesTitle: 'Key Objectives',
      objectives: [
        'Strengthen grassroots unity and community participation across Jajpur.',
        'Identify and nurture sporting talent among rural youth.',
        'Support underprivileged families through welfare and health awareness drives.',
        'Promote education, career guidance, and digital literacy.',
        'Preserve Odisha’s local cultural heritage and traditions.',
      ],
      goalsTitle: 'Long-Term Goals',
      goals: [
        'Establish sustainable annual sports and cultural festivals in Danagadi block.',
        'Build an informed community aware of constitutional rights and public welfare.',
        'Create active volunteer networks for emergency community assistance.',
        'Foster environmental stewardship and clean, sustainable local neighbourhoods.',
        'Ensure women, children, and youth have safe, inclusive platforms to grow.',
      ],
    },
    mission: {
      eyebrow: 'Our Mission',
      title: 'Guided by Unity, Dignity & Collective Progress',
      desc: 'Every initiative of JOHARDISUM DEVELOPMENT OF ODISHA is rooted in twelve core mission commitments.',
      breadcrumb: 'Our Mission',
      coreVision: 'Core Vision',
      coreVisionText:
        'To build an empowered, educated, united and self-reliant society where every individual has equal opportunities, dignity, justice and access to development.',
      commitmentsTitle: 'Our Twelve Mission Commitments',
      statements: [
        'Promote social and community development.',
        'Protect individual, community and constitutional rights.',
        'Support underprivileged and economically weaker sections.',
        'Promote education, awareness and youth empowerment.',
        'Encourage sports, physical fitness and sporting talent.',
        'Preserve local culture, traditions and heritage.',
        'Organise social welfare and NGO activities.',
        'Promote equality, unity, peace and brotherhood.',
        'Raise awareness against discrimination, exploitation and social injustice.',
        'Support people in accessing government welfare schemes and public services.',
        'Encourage environmental protection and sustainable development.',
        'Create opportunities for women, children and youth.',
      ],
      actionBadge: 'Action Together',
      ctaTitle: 'Want to support our mission in Jajpur & Odisha?',
      ctaBtn: 'Join Our Community',
    },
    activities: {
      eyebrow: 'Our Activities',
      title: 'Grassroots Action Across Development, Sports, Welfare & Education',
      desc: 'Explore our core activity categories and demonstration programme records.',
      breadcrumb: 'Our Activities',
      pillars: [
        {
          title: 'Community Development',
          points: [
            'Rural development initiatives',
            'Community meetings',
            'Public awareness',
            'Local development participation',
          ],
        },
        {
          title: 'Sports Development',
          points: [
            'Football competitions',
            'Cricket tournaments',
            'Volleyball and other sporting activities',
            'Annual sports events & youth sports engagement',
          ],
        },
        {
          title: 'Social Welfare',
          points: [
            'Blood donation camps',
            'Health awareness',
            'Helping underprivileged families',
            'Emergency community assistance & environmental awareness',
          ],
        },
        {
          title: 'Education & Youth Empowerment',
          points: [
            'Educational awareness',
            'Student support initiatives',
            'Career guidance',
            'Skill development & youth leadership',
          ],
        },
      ],
      rightsTitle: 'Rights & Justice Commitment',
      rightsLeft: [
        'Raising awareness about fundamental rights',
        'Promoting equality and dignity',
        'Standing against discrimination',
      ],
      rightsRight: [
        'Supporting individuals facing social injustice',
        'Guiding people towards appropriate legal aid and government authorities',
        'Promoting peaceful, lawful and democratic approaches to resolving grievances',
      ],
      rightsDisclaimerLabel: 'Important Clarification:',
      rightsDisclaimer:
        'JOHARDISUM DEVELOPMENT OF ODISHA conducts community awareness, advocacy, and guidance activities only. We do not provide professional legal representation and do not claim legal authority or enforcement powers.',
      logTitle: 'Published Activity Log',
    },
    sports: {
      eyebrow: 'Sports & Culture',
      title: "Empowering Youth Through Sports & Preserving Odisha's Heritage",
      desc: 'Strong sporting spirit meets proud cultural traditions in Gobarghati, Danagadi, and across Jajpur.',
      breadcrumb: 'Sports & Culture',
      badge: 'Sports Development Programmes',
      heading: 'Building Character, Fitness & Sporting Talent',
      intro:
        'As a Society cum Club, JOHARDISUM DEVELOPMENT OF ODISHA actively promotes rural sports and youth engagement—giving local players structured tournaments, team participation opportunities, and community encouragement.',
      disciplines: [
        {
          name: 'Football Competitions',
          desc: 'Inter-village and block-level football tournaments fostering teamwork, stamina, and youth unity.',
        },
        {
          name: 'Cricket Tournaments',
          desc: 'Seasonal community cricket leagues engaging youth across Gobarghati, Danagadi, and Jajpur.',
        },
        {
          name: 'Volleyball & Athletics',
          desc: 'Volleyball matches, track events, and physical fitness initiatives for young athletes.',
        },
        {
          name: 'Annual Sports Events',
          desc: 'Organised annual sporting festivals celebrating local talent and fair play.',
        },
      ],
      upcomingTitle: 'Upcoming Sporting Events',
      noEvents: 'Tournament schedules will be published here once finalised.',
      winnersTitle: 'Winners & Achievements',
      winnersDesc:
        'Verified tournament winners, team participation records, and youth sporting recognitions will be published here as events conclude. We never invent past trophies or unverified records.',
      winnersNote: 'Team registration & winner honours will be updated here after each tournament.',
      cultureBadge: 'Traditional Cultural Activities',
      cultureHeading: 'Celebrating Odisha’s Living Heritage',
      cultureDesc:
        'Alongside sports, we organise traditional cultural programmes, folk art showcases, and community festivals that strengthen intergenerational bonds and honour local customs in Jajpur and Odisha.',
      galleryTitle: 'Sports Visual Showcase (Placeholder Slots)',
      sportsCards: ['Football', 'Cricket', 'Volleyball', 'Community Athletics'],
      cardNote: 'Placeholder visual — official tournament photographs will be added here.',
    },
    welfare: {
      eyebrow: 'Social Welfare',
      title: 'Compassionate Action & Public Welfare Support',
      desc: 'Standing beside families in need through health awareness, community relief, environmental care, and welfare guidance.',
      breadcrumb: 'Social Welfare',
      heading: 'NGO & Community Welfare Initiatives',
      intro:
        'JOHARDISUM DEVELOPMENT OF ODISHA believes social welfare is a shared community responsibility. Our volunteers and executive members coordinate grassroots initiatives that bridge awareness gaps and support families with dignity.',
      cta: 'Volunteer for Social Welfare',
      programs: [
        {
          title: 'Blood Donation Camps',
          desc: 'Organising voluntary blood donation drives and raising awareness to support patients and local hospitals in times of need.',
        },
        {
          title: 'Health & Hygiene Awareness',
          desc: 'Community health camps, preventive care sessions, and maternal/child wellness awareness in Gobarghati and surrounding villages.',
        },
        {
          title: 'Support for Underprivileged Families',
          desc: 'Extending community solidarity, essential relief, and emergency assistance to economically weaker and vulnerable households.',
        },
        {
          title: 'Government Welfare Scheme Guidance',
          desc: 'Helping citizens understand eligibility, documentation, and official channels for public welfare schemes and civic services.',
        },
        {
          title: 'Environmental Protection',
          desc: 'Tree plantation, clean neighbourhood drives, and sustainable rural development awareness.',
        },
      ],
    },
    rights: {
      eyebrow: 'Rights & Justice',
      title: 'Standing for Dignity, Equality & Lawful Awareness',
      desc: 'Empowering individuals with knowledge of their rights and guiding them toward lawful, democratic support channels.',
      breadcrumb: 'Rights & Justice',
      heading: 'Awareness, Advocacy & Community Support',
      intro:
        'Every individual deserves dignity, equality, and access to justice. Our Rights & Justice wing focuses on educating communities about their constitutional rights and supporting people facing social injustice through lawful guidance.',
      scopeLabel: 'Scope Notice:',
      scopeText:
        'Our work is strictly limited to community awareness, advocacy, and guidance toward recognised legal aid and government authorities. JOHARDISUM DEVELOPMENT OF ODISHA does not offer professional legal representation and holds no legal enforcement authority.',
      pillars: [
        {
          title: 'Awareness of Fundamental & Constitutional Rights',
          desc: 'Conducting community workshops so citizens know their constitutional rights, entitlements, and civic protections.',
        },
        {
          title: 'Standing Against Discrimination & Exploitation',
          desc: 'Promoting equality, human dignity, and social harmony while raising awareness against unfair treatment and exploitation.',
        },
        {
          title: 'Guidance Toward Legal Aid & Authorities',
          desc: 'Helping individuals connect with appropriate legal aid services, public grievance portals, and government authorities.',
        },
        {
          title: 'Peaceful & Democratic Grievance Resolution',
          desc: 'Encouraging lawful, peaceful, and democratic approaches to resolving community and individual concerns.',
        },
      ],
      cta: 'Reach Out for Community Guidance',
    },
    members: {
      eyebrow: 'Executive Committee',
      title: 'Our Leadership & Executive Committee',
      desc: 'Dedicated individuals working together for community development.',
      breadcrumb: 'Our Members',
      searchPlaceholder: 'Search member by name...',
      directoryTitle: 'Executive Committee Directory',
      noMatch: 'No members match your current search or designation filter.',
    },
    gallery: {
      eyebrow: 'Gallery',
      title: 'Moments of Unity, Action & Community Pride',
      desc: 'Browse photographs and videos across our six focus categories. Temporary placeholder visuals are labeled until official media is published.',
      breadcrumb: 'Gallery',
      photosTitle: 'Photo Gallery',
      noPhotos: 'No photographs in this category yet.',
      placeholderBadge: 'Placeholder',
      videosTitle: 'Video Gallery',
      noVideos: 'No videos in this category yet.',
      videoSlotLabel: 'Video Slot (Official Video Link Pending)',
    },
    news: {
      eyebrow: 'News & Events',
      title: 'Announcements, Community Meetings & Upcoming Programmes',
      desc: 'Stay informed about sports tournaments, social welfare drives, and community gatherings. Items marked Demo Sample are placeholders until official updates are published.',
      breadcrumb: 'News & Events',
      noEvents: 'No events or announcements in this status.',
      registerLink: 'Register / Learn More',
    },
    contact: {
      eyebrow: 'Contact Us',
      title: 'Connect With JOHARDISUM DEVELOPMENT OF ODISHA',
      desc: 'Visit our office in Gobarghati, Jajpur, or send us an enquiry using the form below.',
      breadcrumb: 'Contact Us',
      emailPending: 'Official email to be updated',
      phonePending: 'Official phone number to be updated',
      whatsappBtn: 'Message on WhatsApp',
      whatsappPending: 'WhatsApp contact will be enabled once the official number is published.',
      formTitle: 'Send Us a Message',
      formSub:
        'All fields marked with * are required. Enquiries are saved for review by the organisation team.',
      thankYou: 'Thank you for contacting us! Your enquiry reference is',
      fullName: 'Full Name *',
      email: 'Email Address *',
      mobile: 'Mobile Number *',
      subject: 'Subject *',
      message: 'Message *',
      submit: 'Submit Message',
    },
    join: {
      eyebrow: 'Membership & Volunteering',
      title: 'Join JOHARDISUM DEVELOPMENT OF ODISHA',
      desc: 'Submit a membership or volunteer application. Applications are reviewed by the Executive Committee and are never auto-approved.',
      breadcrumb: 'Join Our Community',
      tabApply: 'Membership Application',
      tabStatus: 'Check Application Status',
      submittedTitle: 'Application Submitted — Pending Review',
      submittedDesc:
        'Your membership application has been received with status Pending. An Executive Committee administrator will review your application before assigning a Membership ID.',
      refLabel: 'Application Reference ID:',
      submitAnother: 'Submit Another Application',
      fields: {
        fullName: 'Full Name *',
        guardian: "Father's / Guardian's Name (Optional)",
        dob: 'Date of Birth *',
        gender: 'Gender (Optional)',
        genderNone: 'Prefer not to say',
        male: 'Male',
        female: 'Female',
        other: 'Other',
        occupation: 'Occupation *',
        mobile: 'Mobile Number *',
        email: 'Email *',
        address: 'Address *',
        village: 'Village *',
        district: 'District *',
        state: 'State *',
        interestsLabel: 'Areas of Interest * (Select at least one)',
        reason: 'Why do you want to join? *',
        consent:
          'I consent to JOHARDISUM DEVELOPMENT OF ODISHA collecting and reviewing my application details for membership consideration. Personal details will not be publicly exposed without consent.',
        submitBtn: 'Submit Membership Application',
      },
      interests: [
        'Social Welfare',
        'Sports',
        'Education',
        'Community Development',
        'Cultural Activities',
        'Rights & Awareness',
        'Volunteering',
      ],
      statusTitle: 'Check Application Status',
      statusDesc: 'Enter your Application Reference ID (e.g., APP-2026-1234) to view your review status.',
      statusPlaceholder: 'Enter Application ID...',
      assignedId: 'Assigned Membership ID:',
      notFound: "No application found with that ID in this browser's records.",
    },
    legal: {
      eyebrow: 'Legal',
      privacyTitle: 'Privacy Policy',
      privacyDesc:
        'How JOHARDISUM DEVELOPMENT OF ODISHA handles enquiries and membership application data.',
      privacyBreadcrumb: 'Privacy Policy',
      privacyH1: '1. Information We Collect',
      privacyP1:
        'When you submit a contact enquiry or a membership/volunteer application, we collect only the details you voluntarily provide (such as your name, contact details, village/district, areas of interest, and consent confirmation).',
      privacyH2: '2. Protection of Personal Details',
      privacyP2:
        'Personal member information, phone numbers, email addresses, and home addresses are never publicly displayed on the website without explicit consent. Executive Committee listings display only official names and designations.',
      privacyH3: '3. Browser Storage Notice',
      privacyP3:
        'This static website stores demonstration enquiries and applications locally in your browser storage so you can test workflows interactively.',
      termsTitle: 'Terms & Conditions',
      termsDesc: 'Terms governing the use of the official website of JOHARDISUM DEVELOPMENT OF ODISHA.',
      termsBreadcrumb: 'Terms & Conditions',
      termsH1: '1. Community Purpose',
      termsP1:
        'This website provides information about the social development, sports, cultural, educational, and awareness initiatives of JOHARDISUM DEVELOPMENT OF ODISHA.',
      termsH2: '2. Membership Approval',
      termsP2:
        'Submitting a membership application does not automatically grant membership. All applications are subject to review and approval by the Executive Committee.',
      termsH3: '3. Awareness & Guidance Scope',
      termsP3:
        'Rights & Justice initiatives consist strictly of public awareness and guidance toward recognised authorities and legal aid services, and do not constitute formal legal representation.',
      notFoundCode: '404 Error',
      notFoundTitle: 'Page Not Found',
      notFoundDesc: 'The page you are looking for does not exist or may have been moved.',
      returnHome: 'Return to Homepage',
    },
  },
  or: {
    breadcrumbHome: 'ମୁଖ୍ୟ ପୃଷ୍ଠା',
    about: {
      eyebrow: 'ଆମ ପରିଚୟ',
      title: 'ଆମର ଉଦ୍ଦେଶ୍ୟ କେବଳ ଏକ ସଂଗଠନରେ ସୀମିତ ନୁହେଁ – ଆମେ ସମାଜ ପାଇଁ ଠିଆ ହୋଇଛୁ।',
      desc: 'ଗୋବରଘାଟି, ଯାଜପୁରରେ ଜୋହାର୍ଡିସୁମ୍ ଡେଭଲପମେଣ୍ଟ ଅଫ୍ ଓଡ଼ିଶାର ମୂଳ ଉଦ୍ଦେଶ୍ୟ ଏବଂ ସାମାଜିକ ସଶକ୍ତିକରଣ ପ୍ରତି ଦୀର୍ଘକାଳୀନ ପ୍ରତିବଦ୍ଧତା ବିଷୟରେ ଜାଣନ୍ତୁ।',
      breadcrumb: 'ଆମ ପରିଚୟ',
      whoWeAre: 'ଆମେ କିଏ',
      p2: 'ସୂର୍ଯ୍ୟ ମାର୍କେଟ୍ କମ୍ପ୍ଲେକ୍ସ, ଗୋବରଘାଟି (ଭାୟା: ଦାନଗଦୀ, ଜିଲ୍ଲା: ଯାଜପୁର, ଓଡ଼ିଶା – ୭୫୫୦୨୬) ଠାରେ ପ୍ରତିଷ୍ଠିତ ଆମର ଏହି Society cum Club ସାମାଜିକ ବିକାଶ, ଯୁବ କ୍ରୀଡ଼ା, ସାଂସ୍କୃତିକ ସଂରକ୍ଷଣ, ଶିକ୍ଷାଗତ ସଚେତନତା, ଜନକଲ୍ୟାଣ ଏବଂ ସାମ୍ବିଧାନିକ ଅଧିକାର ସଚେତନତା ପାଇଁ ଏକ ମିଳିତ ମଞ୍ଚ।',
      p3: 'ଆମେ ସ୍ୱଚ୍ଛତା, ଗଣତାନ୍ତ୍ରିକ ଅଂଶଗ୍ରହଣ ଏବଂ ପାରସ୍ପରିକ ସମ୍ମାନ ସହିତ କାର୍ଯ୍ୟ କରୁ — ସ୍ଥାନୀୟ ଆବଶ୍ୟକତାଗୁଡ଼ିକର ସମାଧାନ ପାଇଁ ନାଗରିକ, ଯୁବକ, ଉପଦେଷ୍ଟା ଏବଂ ସାମାଜିକ ନେତୃତ୍ୱଙ୍କୁ ଏକତ୍ର କରୁ।',
      profileTitle: 'ସଂଗଠନ ବିବରଣୀ',
      officialName: 'ଅଫିସିଆଲ୍ ନାମ',
      typeLabel: 'ସଂଗଠନ ପ୍ରକାର',
      typeValue: 'ସୋସାଇଟି କମ୍ କ୍ଲବ୍ / ସାମାଜିକ ବିକାଶ ସଂଗଠନ',
      estLabel: 'ପ୍ରତିଷ୍ଠା ତାରିଖ',
      estValue: 'ସଂଗଠନ ଦ୍ୱାରା ଅଦ୍ୟତନ କରାଯିବ',
      regLabel: 'ପଞ୍ଜୀକରଣ ସଂଖ୍ୟା',
      regValue: 'ଏପର୍ଯ୍ୟନ୍ତ ପ୍ରକାଶିତ ହୋଇନାହିଁ',
      visionTitle: 'ଆମର ଦୃଷ୍ଟିଭଙ୍ଗୀ',
      visionText:
        'ଏକ ସଶକ୍ତ, ଶିକ୍ଷିତ, ଏକତ୍ରିତ ଏବଂ ଆତ୍ମନିର୍ଭରଶୀଳ ସମାଜ ଗଠନ କରିବା ଯେଉଁଠାରେ ପ୍ରତ୍ୟେକ ବ୍ୟକ୍ତିଙ୍କର ସମାନ ସୁଯୋଗ, ସମ୍ମାନ, ନ୍ୟାୟ ଏବଂ ବିକାଶର ଅଧିକାର ଥିବ।',
      approachTitle: 'ସାମାଜିକ ଦୃଷ୍ଟିକୋଣ',
      approachText:
        'ଆମେ ବିଶ୍ୱାସ କରୁ ଯେ ତୃଣମୂଳ ଅଂଶଗ୍ରହଣ ଦ୍ୱାରା ହିଁ ସ୍ଥାୟୀ ବିକାଶ ସମ୍ଭବ — ଗ୍ରାମବାସୀଙ୍କ କଥା ଶୁଣିବା, କ୍ରୀଡ଼ା ଓ ଶିକ୍ଷା ମାଧ୍ୟମରେ ଯୁବକମାନଙ୍କୁ ଯୋଡ଼ିବା ଏବଂ ଆଇନଗତ ଅଧିକାର ଓ କଲ୍ୟାଣ ଯୋଜନା ଦିଗରେ ପରିବାରଗୁଡ଼ିକୁ ମାର୍ଗଦର୍ଶନ କରିବା।',
      objectivesTitle: 'ମୁଖ୍ୟ ଉଦ୍ଦେଶ୍ୟ',
      objectives: [
        'ଯାଜପୁରରେ ତୃଣମୂଳ ଏକତା ଏବଂ ସାମାଜିକ ଅଂଶଗ୍ରହଣକୁ ସୁଦୃଢ଼ କରିବା।',
        'ଗ୍ରାମୀଣ ଯୁବକମାନଙ୍କ ମଧ୍ୟରେ କ୍ରୀଡ଼ା ପ୍ରତିଭାକୁ ଚିହ୍ନଟ ଓ ପ୍ରୋତ୍ସାହନ ଦେବା।',
        'କଲ୍ୟାଣ ଓ ସ୍ୱାସ୍ଥ୍ୟ ସଚେତନତା ମାଧ୍ୟମରେ ଅସହାୟ ପରିବାରଙ୍କୁ ସହାୟତା କରିବା।',
        'ଶିକ୍ଷା, କ୍ୟାରିଅର୍ ମାର୍ଗଦର୍ଶନ ଏବଂ ଡିଜିଟାଲ୍ ସାକ୍ଷରତାର ପ୍ରସାର କରିବା।',
        'ଓଡ଼ିଶାର ସ୍ଥାନୀୟ ସାଂସ୍କୃତିକ ଐତିହ୍ୟ ଓ ପରମ୍ପରାର ସଂରକ୍ଷଣ କରିବା।',
      ],
      goalsTitle: 'ଦୀର୍ଘକାଳୀନ ଲକ୍ଷ୍ୟ',
      goals: [
        'ଦାନଗଦୀ ବ୍ଲକରେ ନିୟମିତ ବାର୍ଷିକ କ୍ରୀଡ଼ା ଓ ସାଂସ୍କୃତିକ ଉତ୍ସବ ଆୟୋଜନ କରିବା।',
        'ସାମ୍ବିଧାନିକ ଅଧିକାର ଓ ଜନକଲ୍ୟାଣ ବିଷୟରେ ସଚେତନ ସମାଜ ଗଠନ କରିବା।',
        'ଜରୁରୀ ସାମାଜିକ ସହାୟତା ପାଇଁ ସକ୍ରିୟ ସ୍ୱେଚ୍ଛାସେବୀ ନେଟୱର୍କ ଗଠନ କରିବା।',
        'ପରିବେଶ ସୁରକ୍ଷା ଏବଂ ସ୍ୱଚ୍ଛ, ସ୍ଥାୟୀ ଗ୍ରାମ୍ୟ ପରିବେଶ ସୃଷ୍ଟି କରିବା।',
        'ମହିଳା, ଶିଶୁ ଏବଂ ଯୁବକମାନଙ୍କ ବିକାଶ ପାଇଁ ସୁରକ୍ଷିତ ମଞ୍ଚ ଯୋଗାଇବା।',
      ],
    },
    mission: {
      eyebrow: 'ଆମର ଲକ୍ଷ୍ୟ',
      title: 'ଏକତା, ସମ୍ମାନ ଏବଂ ସାମୂହିକ ପ୍ରଗତି ଦ୍ୱାରା ପରିଚାଳିତ',
      desc: 'ଜୋହାର୍ଡିସୁମ୍ ଡେଭଲପମେଣ୍ଟ ଅଫ୍ ଓଡ଼ିଶାର ପ୍ରତ୍ୟେକ ପଦକ୍ଷେପ ବାରଟି ମୂଳ ଲକ୍ଷ୍ୟ ଉପରେ ଆଧାରିତ।',
      breadcrumb: 'ଆମର ଲକ୍ଷ୍ୟ',
      coreVision: 'ମୂଳ ଦୃଷ୍ଟିଭଙ୍ଗୀ',
      coreVisionText:
        'ଏକ ସଶକ୍ତ, ଶିକ୍ଷିତ, ଏକତ୍ରିତ ଏବଂ ଆତ୍ମନିର୍ଭରଶୀଳ ସମାଜ ଗଠନ କରିବା ଯେଉଁଠାରେ ପ୍ରତ୍ୟେକ ବ୍ୟକ୍ତିଙ୍କର ସମାନ ସୁଯୋଗ, ସମ୍ମାନ, ନ୍ୟାୟ ଏବଂ ବିକାଶର ଅଧିକାର ଥିବ।',
      commitmentsTitle: 'ଆମର ବାରଟି ମୂଳ ସଂକଳ୍ପ',
      statements: [
        'ସାମାଜିକ ଏବଂ ସାମୁଦାୟିକ ବିକାଶର ପ୍ରସାର କରିବା।',
        'ବ୍ୟକ୍ତିଗତ, ସାମାଜିକ ଏବଂ ସାମ୍ବିଧାନିକ ଅଧିକାରର ସୁରକ୍ଷା କରିବା।',
        'ଅସହାୟ ଏବଂ ଆର୍ଥିକ ଦୁର୍ବଳ ଶ୍ରେଣୀର ଲୋକଙ୍କୁ ସହାୟତା କରିବା।',
        'ଶିକ୍ଷା, ସଚେତନତା ଏବଂ ଯୁବ ସଶକ୍ତିକରଣର ପ୍ରସାର କରିବା।',
        'କ୍ରୀଡ଼ା, ଶାରୀରିକ ସୁସ୍ଥତା ଏବଂ କ୍ରୀଡ଼ା ପ୍ରତିଭାକୁ ଉତ୍ସାହିତ କରିବା।',
        'ସ୍ଥାନୀୟ ସଂସ୍କୃତି, ପରମ୍ପରା ଏବଂ ଐତିହ୍ୟର ସଂରକ୍ଷଣ କରିବା।',
        'ସମାଜ କଲ୍ୟାଣ ଏବଂ ଏନଜିଓ କାର୍ଯ୍ୟକ୍ରମ ଆୟୋଜନ କରିବା।',
        'ସମାନତା, ଏକତା, ଶାନ୍ତି ଏବଂ ଭାଇଚାରାର ପ୍ରସାର କରିବା।',
        'ଭେଦଭାବ, ଶୋଷଣ ଏବଂ ସାମାଜିକ ଅନ୍ୟାୟ ବିରୁଦ୍ଧରେ ସଚେତନତା ସୃଷ୍ଟି କରିବା।',
        'ସରକାରୀ କଲ୍ୟାଣ ଯୋଜନା ଓ ଜନସେବା ପାଇବାରେ ଲୋକଙ୍କୁ ସହାୟତା କରିବା।',
        'ପରିବେଶ ସୁରକ୍ଷା ଏବଂ ସ୍ଥାୟୀ ବିକାଶକୁ ଉତ୍ସାହିତ କରିବା।',
        'ମହିଳା, ଶିଶୁ ଏବଂ ଯୁବକମାନଙ୍କ ପାଇଁ ସୁଯୋଗ ସୃଷ୍ଟି କରିବା।',
      ],
      actionBadge: 'ଏକତ୍ର କାର୍ଯ୍ୟ',
      ctaTitle: 'ଯାଜପୁର ଓ ଓଡ଼ିଶାରେ ଆମର ଲକ୍ଷ୍ୟକୁ ସମର୍ଥନ କରିବାକୁ ଚାହୁଁଛନ୍ତି କି?',
      ctaBtn: 'ସମାଜରେ ଯୋଗ ଦିଅନ୍ତୁ',
    },
    activities: {
      eyebrow: 'ଆମର କାର୍ଯ୍ୟକଳାପ',
      title: 'ବିକାଶ, କ୍ରୀଡ଼ା, କଲ୍ୟାଣ ଓ ଶିକ୍ଷା କ୍ଷେତ୍ରରେ ତୃଣମୂଳ କାର୍ଯ୍ୟ',
      desc: 'ଆମର ମୁଖ୍ୟ କାର୍ଯ୍ୟକଳାପ ବିଭାଗ ଏବଂ ନମୁନା କାର୍ଯ୍ୟକ୍ରମ ବିବରଣୀ ଦେଖନ୍ତୁ।',
      breadcrumb: 'ଆମର କାର୍ଯ୍ୟକଳାପ',
      pillars: [
        {
          title: 'ସାମାଜିକ ବିକାଶ',
          points: [
            'ଗ୍ରାମ୍ୟ ବିକାଶ ପଦକ୍ଷେପ',
            'ସାମାଜିକ ବୈଠକ',
            'ଜନ ସଚେତନତା',
            'ସ୍ଥାନୀୟ ବିକାଶରେ ଅଂଶଗ୍ରହଣ',
          ],
        },
        {
          title: 'କ୍ରୀଡ଼ା ବିକାଶ',
          points: [
            'ଫୁଟବଲ୍ ପ୍ରତିଯୋଗିତା',
            'କ୍ରିକେଟ୍ ଟୁର୍ଣ୍ଣାମେଣ୍ଟ',
            'ଭଲିବଲ୍ ଏବଂ ଅନ୍ୟାନ୍ୟ କ୍ରୀଡ଼ା',
            'ବାର୍ଷିକ କ୍ରୀଡ଼ା ଉତ୍ସବ ଓ ଯୁବ କ୍ରୀଡ଼ା ଅଂଶଗ୍ରହଣ',
          ],
        },
        {
          title: 'ସମାଜ କଲ୍ୟାଣ',
          points: [
            'ରକ୍ତଦାନ ଶିବିର',
            'ସ୍ୱାସ୍ଥ୍ୟ ସଚେତନତା',
            'ଅସହାୟ ପରିବାରକୁ ସହାୟତା',
            'ଜରୁରୀ ସାମାଜିକ ସହାୟତା ଓ ପରିବେଶ ସଚେତନତା',
          ],
        },
        {
          title: 'ଶିକ୍ଷା ଓ ଯୁବ ସଶକ୍ତିକରଣ',
          points: [
            'ଶିକ୍ଷାଗତ ସଚେତନତା',
            'ଛାତ୍ରଛାତ୍ରୀ ସହାୟତା ପଦକ୍ଷେପ',
            'କ୍ୟାରିଅର୍ ମାର୍ଗଦର୍ଶନ',
            'ଦକ୍ଷତା ବିକାଶ ଓ ଯୁବ ନେତୃତ୍ୱ',
          ],
        },
      ],
      rightsTitle: 'ଅଧିକାର ଓ ନ୍ୟାୟ ପ୍ରତିବଦ୍ଧତା',
      rightsLeft: [
        'ମୌଳିକ ଅଧିକାର ବିଷୟରେ ସଚେତନତା ସୃଷ୍ଟି',
        'ସମାନତା ଓ ସମ୍ମାନର ପ୍ରସାର',
        'ଭେଦଭାବ ବିରୁଦ୍ଧରେ ଠିଆ ହେବା',
      ],
      rightsRight: [
        'ସାମାଜିକ ଅନ୍ୟାୟର ଶିକାର ବ୍ୟକ୍ତିଙ୍କୁ ସହାୟତା',
        'ଉପଯୁକ୍ତ ଆଇନଗତ ସହାୟତା ଓ ସରକାରୀ କର୍ତ୍ତୃପକ୍ଷଙ୍କ ନିକଟକୁ ମାର୍ଗଦର୍ଶନ',
        'ଶାନ୍ତିପୂର୍ଣ୍ଣ, ଆଇନସମ୍ମତ ଓ ଗଣତାନ୍ତ୍ରିକ ଉପାୟରେ ସମସ୍ୟା ସମାଧାନ',
      ],
      rightsDisclaimerLabel: 'ଗୁରୁତ୍ୱପୂର୍ଣ୍ଣ ସ୍ପଷ୍ଟୀକରଣ:',
      rightsDisclaimer:
        'ଜୋହାର୍ଡିସୁମ୍ ଡେଭଲପମେଣ୍ଟ ଅଫ୍ ଓଡ଼ିଶା କେବଳ ସାମାଜିକ ସଚେତନତା, ପ୍ରଚାର ଏବଂ ମାର୍ଗଦର୍ଶନ କାର୍ଯ୍ୟ କରେ। ଆମେ କୌଣସି ପେଶାଦାର ଆଇନଗତ ପ୍ରତିନିଧିତ୍ୱ ପ୍ରଦାନ କରୁନାହୁଁ କିମ୍ବା ଆଇନଗତ କ୍ଷମତା ଦାବି କରୁନାହୁଁ।',
      logTitle: 'ପ୍ରକାଶିତ କାର୍ଯ୍ୟକଳାପ ତାଲିକା',
    },
    sports: {
      eyebrow: 'କ୍ରୀଡ଼ା ଓ ସଂସ୍କୃତି',
      title: 'କ୍ରୀଡ଼ା ମାଧ୍ୟମରେ ଯୁବ ସଶକ୍ତିକରଣ ଓ ଓଡ଼ିଶାର ଐତିହ୍ୟ ସଂରକ୍ଷଣ',
      desc: 'ଗୋବରଘାଟି, ଦାନଗଦୀ ଏବଂ ଯାଜପୁରରେ ସୁଦୃଢ଼ କ୍ରୀଡ଼ା ଭାବନା ଓ ଗୌରବମୟ ସାଂସ୍କୃତିକ ପରମ୍ପରା।',
      breadcrumb: 'କ୍ରୀଡ଼ା ଓ ସଂସ୍କୃତି',
      badge: 'କ୍ରୀଡ଼ା ବିକାଶ କାର୍ଯ୍ୟକ୍ରମ',
      heading: 'ଚରିତ୍ର ଗଠନ, ସୁସ୍ଥତା ଓ କ୍ରୀଡ଼ା ପ୍ରତିଭା ବିକାଶ',
      intro:
        'ଏକ Society cum Club ଭାବରେ ଜୋହାର୍ଡିସୁମ୍ ଡେଭଲପମେଣ୍ଟ ଅଫ୍ ଓଡ଼ିଶା ଗ୍ରାମୀଣ କ୍ରୀଡ଼ା ଏବଂ ଯୁବ ଅଂଶଗ୍ରହଣକୁ ସକ୍ରିୟ ଭାବରେ ଉତ୍ସାହିତ କରେ — ସ୍ଥାନୀୟ ଖେଳାଳିଙ୍କୁ ସୁସଂଗଠିତ ପ୍ରତିଯୋଗିତା ଏବଂ ସାମାଜିକ ଉତ୍ସାହ ପ୍ରଦାନ କରେ।',
      disciplines: [
        {
          name: 'ଫୁଟବଲ୍ ପ୍ରତିଯୋଗିତା',
          desc: 'ଦଳଗତ ଭାବନା, ସୁସ୍ଥତା ଏବଂ ଯୁବ ଏକତା ବୃଦ୍ଧି ପାଇଁ ଆନ୍ତଃ-ଗ୍ରାମ୍ୟ ଓ ବ୍ଲକ୍ ସ୍ତରୀୟ ଫୁଟବଲ୍ ଟୁର୍ଣ୍ଣାମେଣ୍ଟ।',
        },
        {
          name: 'କ୍ରିକେଟ୍ ଟୁର୍ଣ୍ଣାମେଣ୍ଟ',
          desc: 'ଗୋବରଘାଟି, ଦାନଗଦୀ ଏବଂ ଯାଜପୁରର ଯୁବକମାନଙ୍କୁ ଯୋଡ଼ୁଥିବା ଋତୁକାଳୀନ କ୍ରିକେଟ୍ ଲିଗ୍।',
        },
        {
          name: 'ଭଲିବଲ୍ ଓ ଆଥଲେଟିକ୍ସ',
          desc: 'ଯୁବ କ୍ରୀଡ଼ାବିତ୍‌ଙ୍କ ପାଇଁ ଭଲିବଲ୍ ମ୍ୟାଚ୍, ଦୌଡ଼ ପ୍ରତିଯୋଗିତା ଏବଂ ଶାରୀରିକ ସୁସ୍ଥତା କାର୍ଯ୍ୟକ୍ରମ।',
        },
        {
          name: 'ବାର୍ଷିକ କ୍ରୀଡ଼ା ଉତ୍ସବ',
          desc: 'ସ୍ଥାନୀୟ ପ୍ରତିଭା ଏବଂ ଖେଳୁଆଡ଼ ମନୋଭାବକୁ ସମ୍ମାନ ଜଣାଇବା ପାଇଁ ଆୟୋଜିତ ବାର୍ଷିକ କ୍ରୀଡ଼ା ମହୋତ୍ସବ।',
        },
      ],
      upcomingTitle: 'ଆଗାମୀ କ୍ରୀଡ଼ା ପ୍ରତିଯୋଗିତା',
      noEvents: 'ଟୁର୍ଣ୍ଣାମେଣ୍ଟ ସୂଚୀ ଚୂଡ଼ାନ୍ତ ହେବା ପରେ ଏଠାରେ ପ୍ରକାଶିତ ହେବ।',
      winnersTitle: 'ବିଜେତା ଓ ସଫଳତା',
      winnersDesc:
        'ପ୍ରତିଯୋଗିତା ସମାପ୍ତ ହେବା ପରେ ପ୍ରକୃତ ବିଜେତା, ଦଳ ଅଂଶଗ୍ରହଣ ଏବଂ ଯୁବ କ୍ରୀଡ଼ା ସମ୍ମାନ ଏଠାରେ ପ୍ରକାଶିତ ହେବ। ଆମେ କୌଣସି ଅପ୍ରମାଣିତ କିମ୍ବା କାଳ୍ପନିକ ରେକର୍ଡ ପ୍ରକାଶ କରୁନାହୁଁ।',
      winnersNote: 'ପ୍ରତ୍ୟେକ ଟୁର୍ଣ୍ଣାମେଣ୍ଟ ପରେ ଦଳ ପଞ୍ଜୀକରଣ ଓ ବିଜେତା ତାଲିକା ଏଠାରେ ଅଦ୍ୟତନ ହେବ।',
      cultureBadge: 'ପାରମ୍ପରିକ ସାଂସ୍କୃତିକ କାର୍ଯ୍ୟକ୍ରମ',
      cultureHeading: 'ଓଡ଼ିଶାର ଜୀବନ୍ତ ଐତିହ୍ୟର ଉତ୍ସବ',
      cultureDesc:
        'କ୍ରୀଡ଼ା ସହିତ ଆମେ ପାରମ୍ପରିକ ସାଂସ୍କୃତିକ କାର୍ଯ୍ୟକ୍ରମ, ଲୋକକଳା ପ୍ରଦର୍ଶନ ଏବଂ ସାମୁଦାୟିକ ପର୍ବ ଆୟୋଜନ କରୁ ଯାହା ଯାଜପୁର ଓ ଓଡ଼ିଶାର ସ୍ଥାନୀୟ ପରମ୍ପରାକୁ ସମ୍ମାନ ଜଣାଏ।',
      galleryTitle: 'କ୍ରୀଡ଼ା ଚିତ୍ର ପ୍ରଦର୍ଶନୀ (ନମୁନା)',
      sportsCards: ['ଫୁଟବଲ୍', 'କ୍ରିକେଟ୍', 'ଭଲିବଲ୍', 'ସାମୁଦାୟିକ ଆଥଲେଟିକ୍ସ'],
      cardNote: 'ନମୁନା ଚିତ୍ର — ଅଫିସିଆଲ୍ ଟୁର୍ଣ୍ଣାମେଣ୍ଟ ଫଟୋ ଏଠାରେ ଯୋଗ କରାଯିବ।',
    },
    welfare: {
      eyebrow: 'ସମାଜ କଲ୍ୟାଣ',
      title: 'ସହାନୁଭୂତିଶୀଳ କାର୍ଯ୍ୟ ଓ ଜନକଲ୍ୟାଣ ସହାୟତା',
      desc: 'ସ୍ୱାସ୍ଥ୍ୟ ସଚେତନତା, ସାମୁଦାୟିକ ରିଲିଫ୍, ପରିବେଶ ସୁରକ୍ଷା ଏବଂ କଲ୍ୟାଣ ମାର୍ଗଦର୍ଶନ ମାଧ୍ୟମରେ ପରିବାରଗୁଡ଼ିକ ପାଖରେ ଠିଆ ହେବା।',
      breadcrumb: 'ସମାଜ କଲ୍ୟାଣ',
      heading: 'ଏନଜିଓ ଏବଂ ସାମାଜିକ କଲ୍ୟାଣ ପଦକ୍ଷେପ',
      intro:
        'ଜୋହାର୍ଡିସୁମ୍ ଡେଭଲପମେଣ୍ଟ ଅଫ୍ ଓଡ଼ିଶା ବିଶ୍ୱାସ କରେ ଯେ ସମାଜ କଲ୍ୟାଣ ଆମ ସମସ୍ତଙ୍କର ମିଳିତ ଦାୟିତ୍ୱ। ଆମର ସ୍ୱେଚ୍ଛାସେବୀ ଏବଂ ସଦସ୍ୟମାନେ ସମ୍ମାନର ସହ ପରିବାରଗୁଡ଼ିକୁ ସହାୟତା କରିବା ପାଇଁ ତୃଣମୂଳ କାର୍ଯ୍ୟକ୍ରମ ପରିଚାଳନା କରନ୍ତି।',
      cta: 'ସମାଜ କଲ୍ୟାଣ ପାଇଁ ସ୍ୱେଚ୍ଛାସେବୀ ହୁଅନ୍ତୁ',
      programs: [
        {
          title: 'ରକ୍ତଦାନ ଶିବିର',
          desc: 'ଆବଶ୍ୟକ ସମୟରେ ରୋଗୀ ଏବଂ ସ୍ଥାନୀୟ ଡାକ୍ତରଖାନାଗୁଡ଼ିକୁ ସହାୟତା କରିବା ପାଇଁ ସ୍ୱେଚ୍ଛାକୃତ ରକ୍ତଦାନ ଶିବିର ଆୟୋଜନ।',
        },
        {
          title: 'ସ୍ୱାସ୍ଥ୍ୟ ଓ ପରିଚ୍ଛନ୍ନତା ସଚେତନତା',
          desc: 'ଗୋବରଘାଟି ଏବଂ ନିକଟବର୍ତ୍ତୀ ଗ୍ରାମଗୁଡ଼ିକରେ ସ୍ୱାସ୍ଥ୍ୟ ଶିବିର, ପ୍ରତିଷେଧକ ଯତ୍ନ ଏବଂ ମାତୃ-ଶିଶୁ ସ୍ୱାସ୍ଥ୍ୟ ସଚେତନତା।',
        },
        {
          title: 'ଅସହାୟ ପରିବାରକୁ ସହାୟତା',
          desc: 'ଆର୍ଥିକ ଦୁର୍ବଳ ଏବଂ ଅସହାୟ ପରିବାରଗୁଡ଼ିକୁ ସାମାଜିକ ଏକତା, ଅତ୍ୟାବଶ୍ୟକ ସହାୟତା ଏବଂ ଜରୁରୀ ରିଲିଫ୍ ପ୍ରଦାନ।',
        },
        {
          title: 'ସରକାରୀ କଲ୍ୟାଣ ଯୋଜନା ମାର୍ଗଦର୍ଶନ',
          desc: 'ଜନକଲ୍ୟାଣ ଯୋଜନା ଏବଂ ନାଗରିକ ସେବା ପାଇଁ ଯୋଗ୍ୟତା, କାଗଜପତ୍ର ଏବଂ ଅଫିସିଆଲ୍ ପ୍ରକ୍ରିୟା ବୁଝିବାରେ ସହାୟତା।',
        },
        {
          title: 'ପରିବେଶ ସୁରକ୍ଷା',
          desc: 'ବୃକ୍ଷରୋପଣ, ସ୍ୱଚ୍ଛ ପଡ଼ୋଶୀ ଅଭିଯାନ ଏବଂ ସ୍ଥାୟୀ ଗ୍ରାମ୍ୟ ବିକାଶ ସଚେତନତା।',
        },
      ],
    },
    rights: {
      eyebrow: 'ଅଧିକାର ଓ ନ୍ୟାୟ',
      title: 'ସମ୍ମାନ, ସମାନତା ଏବଂ ଆଇନସମ୍ମତ ସଚେତନତା ପାଇଁ ପ୍ରତିବଦ୍ଧ',
      desc: 'ବ୍ୟକ୍ତିବିଶେଷଙ୍କୁ ସେମାନଙ୍କର ଅଧିକାର ବିଷୟରେ ସଚେତନ କରିବା ଏବଂ ଆଇନସମ୍ମତ, ଗଣତାନ୍ତ୍ରିକ ସହାୟତା ଦିଗରେ ମାର୍ଗଦର୍ଶନ କରିବା।',
      breadcrumb: 'ଅଧିକାର ଓ ନ୍ୟାୟ',
      heading: 'ସଚେତନତା, ପ୍ରଚାର ଏବଂ ସାମାଜିକ ସହାୟତା',
      intro:
        'ପ୍ରତ୍ୟେକ ବ୍ୟକ୍ତି ସମ୍ମାନ, ସମାନତା ଏବଂ ନ୍ୟାୟ ପାଇବାକୁ ଯୋଗ୍ୟ। ଆମର ଅଧିକାର ଓ ନ୍ୟାୟ ବିଭାଗ ସାମ୍ବିଧାନିକ ଅଧିକାର ବିଷୟରେ ସମାଜକୁ ଶିକ୍ଷିତ କରିବା ଏବଂ ଆଇନସମ୍ମତ ମାର୍ଗଦର୍ଶନ ମାଧ୍ୟମରେ ଅନ୍ୟାୟର ଶିକାର ଲୋକଙ୍କୁ ସହାୟତା କରିବା ଉପରେ ଧ୍ୟାନ ଦିଏ।',
      scopeLabel: 'ସୀମା ସୂଚନା:',
      scopeText:
        'ଆମର କାର୍ଯ୍ୟ କେବଳ ସାମାଜିକ ସଚେତନତା, ପ୍ରଚାର ଏବଂ ସ୍ୱୀକୃତିପ୍ରାପ୍ତ ଆଇନଗତ ସହାୟତା ଓ ସରକାରୀ କର୍ତ୍ତୃପକ୍ଷଙ୍କ ନିକଟକୁ ମାର୍ଗଦର୍ଶନରେ ସୀମିତ। ଜୋହାର୍ଡିସୁମ୍ ଡେଭଲପମେଣ୍ଟ ଅଫ୍ ଓଡ଼ିଶା କୌଣସି ପେଶାଦାର ଆଇନଗତ ପ୍ରତିନିଧିତ୍ୱ ପ୍ରଦାନ କରେ ନାହିଁ।',
      pillars: [
        {
          title: 'ମୌଳିକ ଓ ସାମ୍ବିଧାନିକ ଅଧିକାର ସଚେତନତା',
          desc: 'ନାଗରିକମାନେ ସେମାନଙ୍କର ସାମ୍ବିଧାନିକ ଅଧିକାର ଏବଂ ସୁରକ୍ଷା ବିଷୟରେ ଜାଣିବା ପାଇଁ ସାମୁଦାୟିକ କର୍ମଶାଳା ଆୟୋଜନ।',
        },
        {
          title: 'ଭେଦଭାବ ଓ ଶୋଷଣ ବିରୁଦ୍ଧରେ ଠିଆ ହେବା',
          desc: 'ସମାନତା, ମାନବୀୟ ସମ୍ମାନ ଏବଂ ସାମାଜିକ ସଦ୍ଭାବର ପ୍ରସାର ସହିତ ଅନ୍ୟାୟ ବିରୁଦ୍ଧରେ ସଚେତନତା।',
        },
        {
          title: 'ଆଇନଗତ ସହାୟତା ଓ କର୍ତ୍ତୃପକ୍ଷଙ୍କ ନିକଟକୁ ମାର୍ଗଦର୍ଶନ',
          desc: 'ଉପଯୁକ୍ତ ଆଇନଗତ ସହାୟତା ସେବା, ଜନ ଅଭିଯୋଗ ପୋର୍ଟାଲ୍ ଏବଂ ସରକାରୀ କର୍ତ୍ତୃପକ୍ଷଙ୍କ ସହ ଯୋଗାଯୋଗରେ ସହାୟତା।',
        },
        {
          title: 'ଶାନ୍ତିପୂର୍ଣ୍ଣ ଓ ଗଣତାନ୍ତ୍ରିକ ଅଭିଯୋଗ ସମାଧାନ',
          desc: 'ସାମାଜିକ ଏବଂ ବ୍ୟକ୍ତିଗତ ସମସ୍ୟାର ସମାଧାନ ପାଇଁ ଆଇନସମ୍ମତ, ଶାନ୍ତିପୂର୍ଣ୍ଣ ଓ ଗଣତାନ୍ତ୍ରିକ ଉପାୟକୁ ଉତ୍ସାହିତ କରିବା।',
        },
      ],
      cta: 'ସାମାଜିକ ମାର୍ଗଦର୍ଶନ ପାଇଁ ଯୋଗାଯୋଗ କରନ୍ତୁ',
    },
    members: {
      eyebrow: 'କାର୍ଯ୍ୟକାରୀ କମିଟି',
      title: 'ଆମର ନେତୃତ୍ୱ ଓ କାର୍ଯ୍ୟକାରୀ କମିଟି',
      desc: 'ସମାଜର ବିକାଶ ପାଇଁ ଏକତ୍ର କାର୍ଯ୍ୟରତ ସମର୍ପିତ ବ୍ୟକ୍ତିତ୍ୱ।',
      breadcrumb: 'ଆମର ସଦସ୍ୟ',
      searchPlaceholder: 'ନାମ ଦ୍ୱାରା ସଦସ୍ୟ ଖୋଜନ୍ତୁ...',
      directoryTitle: 'କାର୍ଯ୍ୟକାରୀ କମିଟି ତାଲିକା',
      noMatch: 'ଆପଣଙ୍କ ସନ୍ଧାନ କିମ୍ବା ପଦବୀ ଅନୁଯାୟୀ କୌଣସି ସଦସ୍ୟ ମିଳିଲେ ନାହିଁ।',
    },
    gallery: {
      eyebrow: 'ଗ୍ୟାଲେରୀ',
      title: 'ଏକତା, କାର୍ଯ୍ୟ ଏବଂ ସାମାଜିକ ଗୌରବର ମୁହୂର୍ତ୍ତ',
      desc: 'ଆମର ଛଅଟି ମୁଖ୍ୟ ବିଭାଗର ଫଟୋ ଏବଂ ଭିଡିଓ ଦେଖନ୍ତୁ। ଅଫିସିଆଲ୍ ଫଟୋ ପ୍ରକାଶିତ ହେବା ପର୍ଯ୍ୟନ୍ତ ନମୁନା ଚିତ୍ର ପ୍ରଦର୍ଶିତ ହୋଇଛି।',
      breadcrumb: 'ଗ୍ୟାଲେରୀ',
      photosTitle: 'ଫଟୋ ଗ୍ୟାଲେରୀ',
      noPhotos: 'ଏହି ବିଭାଗରେ ଏପର୍ଯ୍ୟନ୍ତ କୌଣସି ଫଟୋ ନାହିଁ।',
      placeholderBadge: 'ନମୁନା',
      videosTitle: 'ଭିଡିଓ ଗ୍ୟାଲେରୀ',
      noVideos: 'ଏହି ବିଭାଗରେ ଏପର୍ଯ୍ୟନ୍ତ କୌଣସି ଭିଡିଓ ନାହିଁ।',
      videoSlotLabel: 'ଭିଡିଓ ସ୍ଥାନ (ଅଫିସିଆଲ୍ ଲିଙ୍କ୍ ଶୀଘ୍ର ଯୋଗ ହେବ)',
    },
    news: {
      eyebrow: 'ସମ୍ବାଦ ଓ କାର୍ଯ୍ୟକ୍ରମ',
      title: 'ଘୋଷଣା, ସାମାଜିକ ବୈଠକ ଏବଂ ଆଗାମୀ କାର୍ଯ୍ୟକ୍ରମ',
      desc: 'କ୍ରୀଡ଼ା ପ୍ରତିଯୋଗିତା, ସମାଜ କଲ୍ୟାଣ ଅଭିଯାନ ଏବଂ ସାମାଜିକ ସମାବେଶ ବିଷୟରେ ସୂଚନା ପାଆନ୍ତୁ।',
      breadcrumb: 'ସମ୍ବାଦ ଓ କାର୍ଯ୍ୟକ୍ରମ',
      noEvents: 'ଏହି ସ୍ଥିତିରେ କୌଣସି କାର୍ଯ୍ୟକ୍ରମ କିମ୍ବା ଘୋଷଣା ନାହିଁ।',
      registerLink: 'ପଞ୍ଜୀକରଣ / ଅଧିକ ଜାଣନ୍ତୁ',
    },
    contact: {
      eyebrow: 'ଯୋଗାଯୋଗ କରନ୍ତୁ',
      title: 'ଜୋହାର୍ଡିସୁମ୍ ଡେଭଲପମେଣ୍ଟ ଅଫ୍ ଓଡ଼ିଶା ସହ ଯୋଗାଯୋଗ କରନ୍ତୁ',
      desc: 'ଗୋବରଘାଟି, ଯାଜପୁର ସ୍ଥିତ ଆମ କାର୍ଯ୍ୟାଳୟକୁ ଆସନ୍ତୁ କିମ୍ବା ନିମ୍ନଲିଖିତ ଫର୍ମ ମାଧ୍ୟମରେ ବାର୍ତ୍ତା ପଠାନ୍ତୁ।',
      breadcrumb: 'ଯୋଗାଯୋଗ କରନ୍ତୁ',
      emailPending: 'ଅଫିସିଆଲ୍ ଇମେଲ୍ ଶୀଘ୍ର ଅଦ୍ୟତନ ହେବ',
      phonePending: 'ଅଫିସିଆଲ୍ ଫୋନ୍ ନମ୍ବର ଶୀଘ୍ର ଅଦ୍ୟତନ ହେବ',
      whatsappBtn: 'WhatsApp ରେ ବାର୍ତ୍ତା ପଠାନ୍ତୁ',
      whatsappPending: 'ଅଫିସିଆଲ୍ ନମ୍ବର ପ୍ରକାଶିତ ହେବା ପରେ WhatsApp ଯୋଗାଯୋଗ ସକ୍ରିୟ ହେବ।',
      formTitle: 'ଆମକୁ ବାର୍ତ୍ତା ପଠାନ୍ତୁ',
      formSub: '* ଚିହ୍ନିତ ସମସ୍ତ ଘର ପୂରଣ କରିବା ଆବଶ୍ୟକ।',
      thankYou: 'ଯୋଗାଯୋଗ କରିଥିବାରୁ ଧନ୍ୟବାଦ! ଆପଣଙ୍କ ସନ୍ଦର୍ଭ ସଂଖ୍ୟା:',
      fullName: 'ସମ୍ପୂର୍ଣ୍ଣ ନାମ *',
      email: 'ଇମେଲ୍ ଠିକଣା *',
      mobile: 'ମୋବାଇଲ୍ ନମ୍ବର *',
      subject: 'ବିଷୟ *',
      message: 'ବାର୍ତ୍ତା *',
      submit: 'ବାର୍ତ୍ତା ପଠାନ୍ତୁ',
    },
    join: {
      eyebrow: 'ସଦସ୍ୟତା ଓ ସ୍ୱେଚ୍ଛାସେବା',
      title: 'ଜୋହାର୍ଡିସୁମ୍ ଡେଭଲପମେଣ୍ଟ ଅଫ୍ ଓଡ଼ିଶାରେ ଯୋଗ ଦିଅନ୍ତୁ',
      desc: 'ସଦସ୍ୟତା କିମ୍ବା ସ୍ୱେଚ୍ଛାସେବୀ ଆବେଦନ ଦାଖଲ କରନ୍ତୁ। ସମସ୍ତ ଆବେଦନ କାର୍ଯ୍ୟକାରୀ କମିଟି ଦ୍ୱାରା ସମୀକ୍ଷା କରାଯାଏ।',
      breadcrumb: 'ସମାଜରେ ଯୋଗ ଦିଅନ୍ତୁ',
      tabApply: 'ସଦସ୍ୟତା ଆବେଦନ',
      tabStatus: 'ଆବେଦନ ସ୍ଥିତି ଯାଞ୍ଚ କରନ୍ତୁ',
      submittedTitle: 'ଆବେଦନ ଦାଖଲ ହୋଇଛି — ସମୀକ୍ଷାଧୀନ',
      submittedDesc:
        'ଆପଣଙ୍କ ସଦସ୍ୟତା ଆବେଦନ ଗ୍ରହଣ କରାଯାଇଛି। କାର୍ଯ୍ୟକାରୀ କମିଟି ଦ୍ୱାରା ସମୀକ୍ଷା ପରେ ସଦସ୍ୟତା ID ପ୍ରଦାନ କରାଯିବ।',
      refLabel: 'ଆବେଦନ ସନ୍ଦର୍ଭ ID:',
      submitAnother: 'ଆଉ ଏକ ଆବେଦନ ଦାଖଲ କରନ୍ତୁ',
      fields: {
        fullName: 'ସମ୍ପୂର୍ଣ୍ଣ ନାମ *',
        guardian: 'ପିତା / ଅଭିଭାବକଙ୍କ ନାମ (ଇଚ୍ଛାଧୀନ)',
        dob: 'ଜନ୍ମ ତାରିଖ *',
        gender: 'ଲିଙ୍ଗ (ଇଚ୍ଛାଧୀନ)',
        genderNone: 'କହିବାକୁ ଚାହୁଁନାହିଁ',
        male: 'ପୁରୁଷ',
        female: 'ମହିଳା',
        other: 'ଅନ୍ୟାନ୍ୟ',
        occupation: 'ପେଶା *',
        mobile: 'ମୋବାଇଲ୍ ନମ୍ବର *',
        email: 'ଇମେଲ୍ *',
        address: 'ଠିକଣା *',
        village: 'ଗ୍ରାମ *',
        district: 'ଜିଲ୍ଲା *',
        state: 'ରାଜ୍ୟ *',
        interestsLabel: 'ଆଗ୍ରହର କ୍ଷେତ୍ର * (ଅତିକମରେ ଗୋଟିଏ ବାଛନ୍ତୁ)',
        reason: 'ଆପଣ କାହିଁକି ଯୋଗ ଦେବାକୁ ଚାହୁଁଛନ୍ତି? *',
        consent:
          'ସଦସ୍ୟତା ବିଚାର ପାଇଁ ମୋର ଆବେଦନ ତଥ୍ୟ ସଂଗ୍ରହ ଓ ସମୀକ୍ଷା କରିବାକୁ ମୁଁ ଜୋହାର୍ଡିସୁମ୍ ଡେଭଲପମେଣ୍ଟ ଅଫ୍ ଓଡ଼ିଶାକୁ ସମ୍ମତି ଦେଉଛି।',
        submitBtn: 'ସଦସ୍ୟତା ଆବେଦନ ଦାଖଲ କରନ୍ତୁ',
      },
      interests: [
        'ସମାଜ କଲ୍ୟାଣ',
        'କ୍ରୀଡ଼ା',
        'ଶିକ୍ଷା',
        'ସାମାଜିକ ବିକାଶ',
        'ସାଂସ୍କୃତିକ କାର୍ଯ୍ୟକ୍ରମ',
        'ଅଧିକାର ଓ ସଚେତନତା',
        'ସ୍ୱେଚ୍ଛାସେବା',
      ],
      statusTitle: 'ଆବେଦନ ସ୍ଥିତି ଯାଞ୍ଚ କରନ୍ତୁ',
      statusDesc: 'ଆପଣଙ୍କ ସମୀକ୍ଷା ସ୍ଥିତି ଦେଖିବା ପାଇଁ ଆବେଦନ ସନ୍ଦର୍ଭ ID (ଯଥା: APP-2026-1234) ଦିଅନ୍ତୁ।',
      statusPlaceholder: 'ଆବେଦନ ID ଲେଖନ୍ତୁ...',
      assignedId: 'ଆବଣ୍ଟିତ ସଦସ୍ୟତା ID:',
      notFound: 'ଏହି ID ସହିତ କୌଣସି ଆବେଦନ ମିଳିଲା ନାହିଁ।',
    },
    legal: {
      eyebrow: 'ଆଇନଗତ ସୂଚନା',
      privacyTitle: 'ଗୋପନୀୟତା ନୀତି',
      privacyDesc: 'ଜୋହାର୍ଡିସୁମ୍ ଡେଭଲପମେଣ୍ଟ ଅଫ୍ ଓଡ଼ିଶା କିପରି ବାର୍ତ୍ତା ଓ ଆବେଦନ ତଥ୍ୟ ପରିଚାଳନା କରେ।',
      privacyBreadcrumb: 'ଗୋପନୀୟତା ନୀତି',
      privacyH1: '୧. ଆମେ ସଂଗ୍ରହ କରୁଥିବା ସୂଚନା',
      privacyP1:
        'ଆପଣ ଯୋଗାଯୋଗ ବାର୍ତ୍ତା କିମ୍ବା ସଦସ୍ୟତା ଆବେଦନ ଦାଖଲ କଲେ, ଆମେ କେବଳ ଆପଣ ସ୍ୱେଚ୍ଛାରେ ପ୍ରଦାନ କରିଥିବା ତଥ୍ୟ ସଂଗ୍ରହ କରୁ।',
      privacyH2: '୨. ବ୍ୟକ୍ତିଗତ ତଥ୍ୟର ସୁରକ୍ଷା',
      privacyP2:
        'ବିନା ସମ୍ମତିରେ ସଦସ୍ୟଙ୍କ ଫୋନ୍ ନମ୍ବର, ଇମେଲ୍ କିମ୍ବା ଘର ଠିକଣା ସର୍ବସାଧାରଣରେ ପ୍ରକାଶ କରାଯାଏ ନାହିଁ।',
      privacyH3: '୩. ବ୍ରାଉଜର୍ ସଂରକ୍ଷଣ ସୂଚନା',
      privacyP3:
        'ଏହି ଷ୍ଟାଟିକ୍ ୱେବସାଇଟ୍ ନମୁନା ଆବେଦନ ଏବଂ ବାର୍ତ୍ତାଗୁଡ଼ିକୁ ଆପଣଙ୍କ ବ୍ରାଉଜର୍ ମଧ୍ୟରେ ସ୍ଥାନୀୟ ଭାବରେ ସଂରକ୍ଷଣ କରେ।',
      termsTitle: 'ନିୟମ ଓ ସର୍ତ୍ତାବଳୀ',
      termsDesc: 'ଜୋହାର୍ଡିସୁମ୍ ଡେଭଲପମେଣ୍ଟ ଅଫ୍ ଓଡ଼ିଶାର ଅଫିସିଆଲ୍ ୱେବସାଇଟ୍ ବ୍ୟବହାର ସମ୍ବନ୍ଧୀୟ ନିୟମ।',
      termsBreadcrumb: 'ନିୟମ ଓ ସର୍ତ୍ତାବଳୀ',
      termsH1: '୧. ସାମାଜିକ ଉଦ୍ଦେଶ୍ୟ',
      termsP1:
        'ଏହି ୱେବସାଇଟ୍ ଜୋହାର୍ଡିସୁମ୍ ଡେଭଲପମେଣ୍ଟ ଅଫ୍ ଓଡ଼ିଶାର ସାମାଜିକ ବିକାଶ, କ୍ରୀଡ଼ା, ସଂସ୍କୃତି, ଶିକ୍ଷା ଓ ସଚେତନତା କାର୍ଯ୍ୟକ୍ରମ ବିଷୟରେ ସୂଚନା ପ୍ରଦାନ କରେ।',
      termsH2: '୨. ସଦସ୍ୟତା ଅନୁମୋଦନ',
      termsP2:
        'ଆବେଦନ ଦାଖଲ କରିବା ଦ୍ୱାରା ସ୍ୱତଃପ୍ରବୃତ୍ତ ଭାବରେ ସଦସ୍ୟତା ମିଳେ ନାହିଁ। ସମସ୍ତ ଆବେଦନ କାର୍ଯ୍ୟକାରୀ କମିଟିର ଅନୁମୋଦନ ସାପେକ୍ଷ।',
      termsH3: '୩. ସଚେତନତା ଓ ମାର୍ଗଦର୍ଶନ ସୀମା',
      termsP3:
        'ଅଧିକାର ଓ ନ୍ୟାୟ କାର୍ଯ୍ୟକ୍ରମ କେବଳ ଜନ ସଚେତନତା ଓ ମାର୍ଗଦର୍ଶନରେ ସୀମିତ ଏବଂ ଏହା କୌଣସି ଆଇନଗତ ପ୍ରତିନିଧିତ୍ୱ ନୁହେଁ।',
      notFoundCode: '୪୦୪ ତ୍ରୁଟି',
      notFoundTitle: 'ପୃଷ୍ଠା ମିଳିଲା ନାହିଁ',
      notFoundDesc: 'ଆପଣ ଖୋଜୁଥିବା ପୃଷ୍ଠାଟି ଉପଲବ୍ଧ ନାହିଁ କିମ୍ବା ସ୍ଥାନାନ୍ତରିତ ହୋଇଛି।',
      returnHome: 'ମୁଖ୍ୟ ପୃଷ୍ଠାକୁ ଫେରନ୍ତୁ',
    },
  },
};
