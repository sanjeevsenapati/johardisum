import { Language } from '../context/LanguageContext';

export const TRANSLATIONS: Record<
  Language,
  {
    orgName: string;
    orgShortLocation: string;
    tagline: string;
    nav: {
      home: string;
      about: string;
      aboutUs: string;
      mission: string;
      members: string;
      programmes: string;
      activities: string;
      sportsCulture: string;
      socialWelfare: string;
      rightsJustice: string;
      gallery: string;
      newsEvents: string;
      contact: string;
      join: string;
      groups: {
        main: string;
        organisation: string;
        programmes: string;
        connect: string;
      };
    };
    hero: {
      badge: string;
      heading: string;
      subheading: string;
      exploreMission: string;
      becomeMember: string;
      pillarsLine: string;
      quote: string;
    };
    home: {
      whoWeAreEyebrow: string;
      whoWeAreHeading: string;
      whoWeAreP1: string;
      whoWeAreP2: string;
      whoWeAreP3: string;
      readMore: string;
      coreVision: string;
      coreVisionText: string;
      execMembersCountLabel: string;
      corePillarsCountLabel: string;
      focusEyebrow: string;
      focusHeading: string;
      focusDesc: string;
      valuesEyebrow: string;
      valuesHeading: string;
      values: string[];
      recentEyebrow: string;
      recentHeading: string;
      recentDesc: string;
      viewAllActivities: string;
      demoSample: string;
      joinHeading: string;
      joinText: string;
      volunteerWithUs: string;
      leadershipEyebrow: string;
      leadershipHeading: string;
      leadershipSub: string;
      viewAllMembers: string;
      newsEyebrow: string;
      newsHeading: string;
      allNewsEvents: string;
      contactEyebrow: string;
      contactHeading: string;
      sendEnquiry: string;
      enquiryDesc: string;
      submitEnquiry: string;
    };
    focusAreas: {
      title: string;
      items: string[];
    }[];
    footer: {
      quickLinks: string;
      officialAddress: string;
      privacyPolicy: string;
      terms: string;
      rightsReserved: string;
      emailPending: string;
      phonePending: string;
    };
    publicNoticeBadge: string;
  }
> = {
  en: {
    orgName: 'JOHARDISUM DEVELOPMENT OF ODISHA',
    orgShortLocation: 'Gobarghati, Jajpur, Odisha',
    tagline: 'United for Society. Committed to Development. Standing for Justice.',
    nav: {
      home: 'Home',
      about: 'About',
      aboutUs: 'About Us',
      mission: 'Our Mission',
      members: 'Our Members',
      programmes: 'Programmes',
      activities: 'Our Activities',
      sportsCulture: 'Sports & Culture',
      socialWelfare: 'Social Welfare',
      rightsJustice: 'Rights & Justice',
      gallery: 'Gallery',
      newsEvents: 'News & Events',
      contact: 'Contact Us',
      join: 'Join Our Community',
      groups: {
        main: 'Main',
        organisation: 'Organisation',
        programmes: 'Focus & Programmes',
        connect: 'Updates & Connect',
      },
    },
    hero: {
      badge: 'Gobarghati • Danagadi • Jajpur • Odisha',
      heading: 'Together for a Better Society. United for a Better Odisha.',
      subheading:
        "JOHARDISUM DEVELOPMENT OF ODISHA is committed to empowering communities, promoting sports and education, protecting people's rights and creating meaningful opportunities for social development.",
      exploreMission: 'Explore Our Mission',
      becomeMember: 'Become a Member',
      pillarsLine:
        'SOCIAL DEVELOPMENT • SPORTS • EDUCATION • CULTURE • HUMAN RIGHTS • SOCIAL JUSTICE',
      quote: '“Our Strength is Unity. Our Purpose is Development. Our Commitment is to Society.”',
    },
    home: {
      whoWeAreEyebrow: 'Who We Are',
      whoWeAreHeading: 'Building an Empowered, Educated & Self-Reliant Community',
      whoWeAreP1:
        'JOHARDISUM DEVELOPMENT OF ODISHA is a community-oriented Society cum Club dedicated to the overall development of society. We believe that meaningful social change begins with unity, awareness, education and collective action.',
      whoWeAreP2:
        'Our organisation works towards strengthening communities, supporting individuals in need, encouraging sports and cultural activities, promoting education and standing for the rights, dignity and justice of every individual.',
      whoWeAreP3:
        'Through collective participation and responsible social initiatives, we aim to contribute towards a progressive, inclusive and empowered Odisha.',
      readMore: 'Read More',
      coreVision: 'Core Vision',
      coreVisionText:
        'To build an empowered, educated, united and self-reliant society where every individual has equal opportunities, dignity, justice and access to development.',
      execMembersCountLabel: 'Executive Committee Members',
      corePillarsCountLabel: 'Core Development Pillars',
      focusEyebrow: 'Our Core Focus Areas',
      focusHeading: 'Pillars of Community Transformation',
      focusDesc:
        'Six interconnected areas guiding our grassroots initiatives across Gobarghati, Danagadi, Jajpur, and Odisha.',
      valuesEyebrow: 'Our Values',
      valuesHeading: 'Our Commitment is to People, Progress and Justice.',
      values: [
        'Equality',
        'Unity',
        'Integrity',
        'Transparency',
        'Social Responsibility',
        'Justice',
        'Respect',
        'Empowerment',
      ],
      recentEyebrow: 'Recent Activities',
      recentHeading: 'Community Initiatives & Programmes',
      recentDesc:
        'Sample demonstration entries are clearly labeled below until actual activity records are published.',
      viewAllActivities: 'View All Activities',
      demoSample: 'Demo Sample',
      joinHeading: 'Be a Part of the Change',
      joinText:
        'Positive social transformation requires collective participation. Join hands with JOHARDISUM DEVELOPMENT OF ODISHA and contribute your time, skills and ideas towards building a stronger society.',
      volunteerWithUs: 'Volunteer With Us',
      leadershipEyebrow: 'Leadership Preview',
      leadershipHeading: 'Our Executive Leadership',
      leadershipSub: 'Dedicated individuals working together for community development.',
      viewAllMembers: 'View All 20 Executive Members',
      newsEyebrow: 'Latest News & Events',
      newsHeading: 'Announcements & Upcoming Programmes',
      allNewsEvents: 'All News & Events',
      contactEyebrow: 'Contact Us',
      contactHeading: 'Reach Our Office in Gobarghati',
      sendEnquiry: 'Send an Enquiry',
      enquiryDesc: 'Have a question, community proposal, or welfare request? Write to us directly.',
      submitEnquiry: 'Submit Enquiry',
    },
    focusAreas: [
      {
        title: 'Community Development',
        items: [
          'Rural development',
          'Community participation',
          'Infrastructure & local development awareness',
          'Community empowerment',
        ],
      },
      {
        title: 'Sports & Youth Development',
        items: [
          'Sports tournaments',
          'Football, cricket and other sports',
          'Youth engagement',
          'Talent identification and encouragement',
        ],
      },
      {
        title: 'Social Welfare & NGO Activities',
        items: [
          'Support for needy families',
          'Health and blood donation awareness',
          'Social awareness campaigns',
          'Community assistance',
        ],
      },
      {
        title: 'Rights & Justice',
        items: [
          'Protection of individual rights',
          'Human dignity and equality',
          'Awareness of constitutional & legal rights',
          'Support and guidance for people facing injustice',
        ],
      },
      {
        title: 'Education & Awareness',
        items: [
          'Educational support',
          'Awareness programmes',
          'Youth skill development',
          'Digital literacy',
        ],
      },
      {
        title: 'Culture & Heritage',
        items: [
          "Promotion of Odisha's cultural heritage",
          'Traditional events',
          'Community celebrations',
          'Preservation of local traditions',
        ],
      },
    ],
    footer: {
      quickLinks: 'Quick Links',
      officialAddress: 'Official Address',
      privacyPolicy: 'Privacy Policy',
      terms: 'Terms & Conditions',
      rightsReserved: 'All rights reserved.',
      emailPending: 'Official email to be updated',
      phonePending: 'Official phone to be updated',
    },
    publicNoticeBadge: 'Public Notice',
  },
  or: {
    orgName: 'ଜୋହାର୍ଡିସୁମ୍ ଡେଭଲପମେଣ୍ଟ ଅଫ୍ ଓଡ଼ିଶା',
    orgShortLocation: 'ଗୋବରଘାଟି, ଯାଜପୁର, ଓଡ଼ିଶା',
    tagline: 'ସମାଜ ପାଇଁ ଏକତା। ବିକାଶ ପାଇଁ ପ୍ରତିବଦ୍ଧ। ନ୍ୟାୟ ପାଇଁ ଅବିଚଳ।',
    nav: {
      home: 'ମୁଖ୍ୟ ପୃଷ୍ଠା',
      about: 'ଆମ ବିଷୟରେ',
      aboutUs: 'ଆମ ପରିଚୟ',
      mission: 'ଆମର ଲକ୍ଷ୍ୟ',
      members: 'ଆମର ସଦସ୍ୟ',
      programmes: 'କାର୍ଯ୍ୟକ୍ରମ',
      activities: 'ଆମର କାର୍ଯ୍ୟକଳାପ',
      sportsCulture: 'କ୍ରୀଡ଼ା ଓ ସଂସ୍କୃତି',
      socialWelfare: 'ସମାଜ କଲ୍ୟାଣ',
      rightsJustice: 'ଅଧିକାର ଓ ନ୍ୟାୟ',
      gallery: 'ଗ୍ୟାଲେରୀ',
      newsEvents: 'ସମ୍ବାଦ ଓ କାର୍ଯ୍ୟକ୍ରମ',
      contact: 'ଯୋଗାଯୋଗ କରନ୍ତୁ',
      join: 'ସମାଜରେ ଯୋଗ ଦିଅନ୍ତୁ',
      groups: {
        main: 'ମୁଖ୍ୟ',
        organisation: 'ସଂଗଠନ',
        programmes: 'କାର୍ଯ୍ୟକ୍ରମ ଓ ଉଦ୍ଦେଶ୍ୟ',
        connect: 'ସମ୍ବାଦ ଓ ଯୋଗାଯୋଗ',
      },
    },
    hero: {
      badge: 'ଗୋବରଘାଟି • ଦାନଗଦୀ • ଯାଜପୁର • ଓଡ଼ିଶା',
      heading: 'ଏକ ଉନ୍ନତ ସମାଜ ପାଇଁ ଏକତା। ଏକ ସଶକ୍ତ ଓଡ଼ିଶା ପାଇଁ ଆମେ ଏକତ୍ର।',
      subheading:
        'ଜୋହାର୍ଡିସୁମ୍ ଡେଭଲପମେଣ୍ଟ ଅଫ୍ ଓଡ଼ିଶା ସମାଜର ସଶକ୍ତିକରଣ, କ୍ରୀଡ଼ା ଓ ଶିକ୍ଷାର ପ୍ରସାର, ଲୋକଙ୍କ ଅଧିକାରର ସୁରକ୍ଷା ଏବଂ ସାମାଜିକ ବିକାଶ ପାଇଁ ପ୍ରତିଶ୍ରୁତିବଦ୍ଧ।',
      exploreMission: 'ଆମର ଲକ୍ଷ୍ୟ ଦେଖନ୍ତୁ',
      becomeMember: 'ସଦସ୍ୟ ହୁଅନ୍ତୁ',
      pillarsLine:
        'ସାମାଜିକ ବିକାଶ • କ୍ରୀଡ଼ା • ଶିକ୍ଷା • ସଂସ୍କୃତି • ମାନବାଧିକାର • ସାମାଜିକ ନ୍ୟାୟ',
      quote: '“ଏକତା ଆମର ଶକ୍ତି। ବିକାଶ ଆମର ଉଦ୍ଦେଶ୍ୟ। ସମାଜ ପ୍ରତି ଆମର ପ୍ରତିବଦ୍ଧତା।”',
    },
    home: {
      whoWeAreEyebrow: 'ଆମ ପରିଚୟ',
      whoWeAreHeading: 'ଏକ ସଶକ୍ତ, ଶିକ୍ଷିତ ଓ ଆତ୍ମନିର୍ଭରଶୀଳ ସମାଜ ଗଠନ',
      whoWeAreP1:
        'ଜୋହାର୍ଡିସୁମ୍ ଡେଭଲପମେଣ୍ଟ ଅଫ୍ ଓଡ଼ିଶା ହେଉଛି ସମାଜର ସାମଗ୍ରିକ ବିକାଶ ପାଇଁ ସମର୍ପିତ ଏକ ସାମାଜିକ ସଂଗଠନ (Society cum Club)। ଆମେ ବିଶ୍ୱାସ କରୁ ଯେ ଏକତା, ସଚେତନତା, ଶିକ୍ଷା ଓ ସାମୂହିକ ପ୍ରୟାସ ଦ୍ୱାରା ସକାରାତ୍ମକ ସାମାଜିକ ପରିବର୍ତ୍ତନ ସମ୍ଭବ।',
      whoWeAreP2:
        'ଆମ ସଂଗଠନ ସମାଜକୁ ସୁଦୃଢ଼ କରିବା, ଅସହାୟ ବ୍ୟକ୍ତିଙ୍କୁ ସହାୟତା କରିବା, କ୍ରୀଡ଼ା ଓ ସାଂସ୍କୃତିକ କାର୍ଯ୍ୟକ୍ରମକୁ ଉତ୍ସାହିତ କରିବା, ଶିକ୍ଷାର ପ୍ରସାର ଏବଂ ପ୍ରତ୍ୟେକ ବ୍ୟକ୍ତିଙ୍କ ଅଧିକାର, ସମ୍ମାନ ଓ ନ୍ୟାୟ ପାଇଁ କାର୍ଯ୍ୟ କରେ।',
      whoWeAreP3:
        'ସାମୂହିକ ଅଂଶଗ୍ରହଣ ଏବଂ ଦାୟିତ୍ୱଶୀଳ ସାମାଜିକ ପଦକ୍ଷେପ ମାଧ୍ୟମରେ ଆମେ ଏକ ପ୍ରଗତିଶୀଳ ଓ ସଶକ୍ତ ଓଡ଼ିଶା ଗଠନରେ ଯୋଗଦାନ କରିବାକୁ ଲକ୍ଷ୍ୟ ରଖିଛୁ।',
      readMore: 'ଅଧିକ ପଢ଼ନ୍ତୁ',
      coreVision: 'ମୂଳ ଦୃଷ୍ଟିଭଙ୍ଗୀ',
      coreVisionText:
        'ଏକ ସଶକ୍ତ, ଶିକ୍ଷିତ, ଏକତ୍ରିତ ଏବଂ ଆତ୍ମନିର୍ଭରଶୀଳ ସମାଜ ଗଠନ କରିବା ଯେଉଁଠାରେ ପ୍ରତ୍ୟେକ ବ୍ୟକ୍ତିଙ୍କର ସମାନ ସୁଯୋଗ, ସମ୍ମାନ, ନ୍ୟାୟ ଏବଂ ବିକାଶର ଅଧିକାର ଥିବ।',
      execMembersCountLabel: 'କାର୍ଯ୍ୟକାରୀ କମିଟି ସଦସ୍ୟ',
      corePillarsCountLabel: 'ମୁଖ୍ୟ ବିକାଶ ସ୍ତମ୍ଭ',
      focusEyebrow: 'ଆମର ମୁଖ୍ୟ କ୍ଷେତ୍ର',
      focusHeading: 'ସାମାଜିକ ପରିବର୍ତ୍ତନର ଛଅଟି ସ୍ତମ୍ଭ',
      focusDesc:
        'ଗୋବରଘାଟି, ଦାନଗଦୀ, ଯାଜପୁର ଏବଂ ଓଡ଼ିଶାରେ ଆମର ତୃଣମୂଳ କାର୍ଯ୍ୟକ୍ରମକୁ ମାର୍ଗଦର୍ଶନ କରୁଥିବା ଛଅଟି ମୁଖ୍ୟ କ୍ଷେତ୍ର।',
      valuesEyebrow: 'ଆମର ମୂଲ୍ୟବୋଧ',
      valuesHeading: 'ଲୋକ, ପ୍ରଗତି ଏବଂ ନ୍ୟାୟ ପ୍ରତି ଆମର ପ୍ରତିବଦ୍ଧତା।',
      values: [
        'ସମାନତା',
        'ଏକତା',
        'ସଚ୍ଚୋଟତା',
        'ସ୍ୱଚ୍ଛତା',
        'ସାମାଜିକ ଦାୟିତ୍ୱ',
        'ନ୍ୟାୟ',
        'ସମ୍ମାନ',
        'ସଶକ୍ତିକରଣ',
      ],
      recentEyebrow: 'ସାମ୍ପ୍ରତିକ କାର୍ଯ୍ୟକଳାପ',
      recentHeading: 'ସାମାଜିକ ପଦକ୍ଷେପ ଓ କାର୍ଯ୍ୟକ୍ରମ',
      recentDesc:
        'ପ୍ରକୃତ କାର୍ଯ୍ୟକଳାପ ତଥ୍ୟ ପ୍ରକାଶିତ ହେବା ପର୍ଯ୍ୟନ୍ତ ନମୁନା ବିବରଣୀ ନିମ୍ନରେ ପ୍ରଦର୍ଶିତ ହୋଇଛି।',
      viewAllActivities: 'ସମସ୍ତ କାର୍ଯ୍ୟକଳାପ ଦେଖନ୍ତୁ',
      demoSample: 'ନମୁନା',
      joinHeading: 'ପରିବର୍ତ୍ତନର ଅଂଶ ହୁଅନ୍ତୁ',
      joinText:
        'ସକାରାତ୍ମକ ସାମାଜିକ ପରିବର୍ତ୍ତନ ପାଇଁ ସାମୂହିକ ଅଂଶଗ୍ରହଣ ଆବଶ୍ୟକ। ଜୋହାର୍ଡିସୁମ୍ ଡେଭଲପମେଣ୍ଟ ଅଫ୍ ଓଡ଼ିଶା ସହ ହାତ ମିଳାନ୍ତୁ ଏବଂ ଏକ ସୁଦୃଢ଼ ସମାଜ ଗଠନରେ ଆପଣଙ୍କ ସମୟ, ଦକ୍ଷତା ଓ ଚିନ୍ତାଧାରା ଯୋଗଦାନ କରନ୍ତୁ।',
      volunteerWithUs: 'ସ୍ୱେଚ୍ଛାସେବୀ ହୁଅନ୍ତୁ',
      leadershipEyebrow: 'ନେତୃତ୍ୱ ପରିଚୟ',
      leadershipHeading: 'ଆମର କାର୍ଯ୍ୟକାରୀ ନେତୃତ୍ୱ',
      leadershipSub: 'ସମାଜର ବିକାଶ ପାଇଁ ଏକତ୍ର କାର୍ଯ୍ୟରତ ସମର୍ପିତ ବ୍ୟକ୍ତିତ୍ୱ।',
      viewAllMembers: 'ସମସ୍ତ ୨୦ ଜଣ କାର୍ଯ୍ୟକାରୀ ସଦସ୍ୟଙ୍କୁ ଦେଖନ୍ତୁ',
      newsEyebrow: 'ସମ୍ବାଦ ଓ କାର୍ଯ୍ୟକ୍ରମ',
      newsHeading: 'ଘୋଷଣା ଏବଂ ଆଗାମୀ କାର୍ଯ୍ୟକ୍ରମ',
      allNewsEvents: 'ସମସ୍ତ ସମ୍ବାଦ ଓ କାର୍ଯ୍ୟକ୍ରମ',
      contactEyebrow: 'ଯୋଗାଯୋଗ କରନ୍ତୁ',
      contactHeading: 'ଗୋବରଘାଟି ସ୍ଥିତ ଆମ କାର୍ଯ୍ୟାଳୟ',
      sendEnquiry: 'ବାର୍ତ୍ତା ପଠାନ୍ତୁ',
      enquiryDesc: 'କିଛି ପ୍ରଶ୍ନ, ପ୍ରସ୍ତାବ କିମ୍ବା ସହାୟତା ଅନୁରୋଧ ଅଛି କି? ଆମକୁ ସିଧାସଳଖ ଲେଖନ୍ତୁ।',
      submitEnquiry: 'ବାର୍ତ୍ତା ଦାଖଲ କରନ୍ତୁ',
    },
    focusAreas: [
      {
        title: 'ସାମାଜିକ ବିକାଶ',
        items: [
          'ଗ୍ରାମ୍ୟ ବିକାଶ',
          'ସାମୂହିକ ଅଂଶଗ୍ରହଣ',
          'ଭିତ୍ତିଭୂମି ଓ ସ୍ଥାନୀୟ ବିକାଶ ସଚେତନତା',
          'ସମାଜର ସଶକ୍ତିକରଣ',
        ],
      },
      {
        title: 'କ୍ରୀଡ଼ା ଓ ଯୁବ ବିକାଶ',
        items: [
          'କ୍ରୀଡ଼ା ପ୍ରତିଯୋଗିତା',
          'ଫୁଟବଲ୍, କ୍ରିକେଟ୍ ଓ ଅନ୍ୟାନ୍ୟ କ୍ରୀଡ଼ା',
          'ଯୁବ ଅଂଶଗ୍ରହଣ',
          'ପ୍ରତିଭା ଚିହ୍ନଟ ଓ ଉତ୍ସାହ',
        ],
      },
      {
        title: 'ସମାଜ କଲ୍ୟାଣ ଓ ଏନଜିଓ କାର୍ଯ୍ୟ',
        items: [
          'ଅସହାୟ ପରିବାରକୁ ସହାୟତା',
          'ସ୍ୱାସ୍ଥ୍ୟ ଓ ରକ୍ତଦାନ ସଚେତନତା',
          'ସାମାଜିକ ସଚେତନତା ଅଭିଯାନ',
          'ସାମୂହିକ ସହାୟତା',
        ],
      },
      {
        title: 'ଅଧିକାର ଓ ନ୍ୟାୟ',
        items: [
          'ବ୍ୟକ୍ତିଗତ ଅଧିକାରର ସୁରକ୍ଷା',
          'ମାନବୀୟ ସମ୍ମାନ ଓ ସମାନତା',
          'ସାମ୍ବିଧାନିକ ଓ ଆଇନଗତ ଅଧିକାର ସଚେତନତା',
          'ଅନ୍ୟାୟର ଶିକାର ବ୍ୟକ୍ତିଙ୍କୁ ମାର୍ଗଦର୍ଶନ',
        ],
      },
      {
        title: 'ଶିକ୍ଷା ଓ ସଚେତନତା',
        items: [
          'ଶିକ୍ଷାଗତ ସହାୟତା',
          'ସଚେତନତା କାର୍ଯ୍ୟକ୍ରମ',
          'ଯୁବ ଦକ୍ଷତା ବିକାଶ',
          'ଡିଜିଟାଲ୍ ସାକ୍ଷରତା',
        ],
      },
      {
        title: 'ସଂସ୍କୃତି ଓ ଐତିହ୍ୟ',
        items: [
          'ଓଡ଼ିଶାର ସାଂସ୍କୃତିକ ଐତିହ୍ୟର ପ୍ରସାର',
          'ପାରମ୍ପରିକ କାର୍ଯ୍ୟକ୍ରମ',
          'ସାମୂହିକ ଉତ୍ସବ',
          'ସ୍ଥାନୀୟ ପରମ୍ପରାର ସଂରକ୍ଷଣ',
        ],
      },
    ],
    footer: {
      quickLinks: 'ତ୍ୱରିତ ଲିଙ୍କ୍',
      officialAddress: 'କାର୍ଯ୍ୟାଳୟ ଠିକଣା',
      privacyPolicy: 'ଗୋପନୀୟତା ନୀତି',
      terms: 'ନିୟମ ଓ ସର୍ତ୍ତାବଳୀ',
      rightsReserved: 'ସର୍ବସ୍ୱତ୍ୱ ସଂରକ୍ଷିତ।',
      emailPending: 'ଅଫିସିଆଲ୍ ଇମେଲ୍ ଶୀଘ୍ର ଅଦ୍ୟତନ ହେବ',
      phonePending: 'ଅଫିସିଆଲ୍ ଫୋନ୍ ନମ୍ବର ଶୀଘ୍ର ଅଦ୍ୟତନ ହେବ',
    },
    publicNoticeBadge: 'ସର୍ବସାଧାରଣ ବିଜ୍ଞପ୍ତି',
  },
};
