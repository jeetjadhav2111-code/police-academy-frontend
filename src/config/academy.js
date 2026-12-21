export const academy = {
  name: {
    en: 'Chava Police Academy',
    mr: 'छावा पोलीस अकॅडमी',
  },
  address: {
    en: 'Ghondale Nagar, Bekari Nagar, Hadapsar, Pune',
    mr: 'घोंडाळे नगर, बेकरी नगर, हडपसर, पुणे',
  },
  // Replace these bilingual placeholders with the academy's own About Us content.
  about: {
    story: {
      en: 'Tell visitors how the academy began, what inspired it, and the community it serves.',
      mr: 'अकॅडमीची सुरुवात कशी झाली, तिची प्रेरणा काय होती आणि ती कोणत्या समुदायासाठी काम करते, ते येथे लिहा.',
    },
    mission: {
      en: 'Describe the skills, discipline, and values the academy helps students build.',
      mr: 'अकॅडमी विद्यार्थ्यांमध्ये कोणती कौशल्ये, शिस्त आणि मूल्ये विकसित करते, ते येथे लिहा.',
    },
    vision: {
      en: 'Describe the future the academy wants to help its students achieve.',
      mr: 'विद्यार्थ्यांना कोणते भविष्य घडवण्यासाठी मदत करायची आहे, ते येथे लिहा.',
    },
    whyChooseUs: {
      en: [
        'Add a reason students choose your academy here.',
        'Describe a benefit students receive here.',
        'Highlight an academy facility or support service here.',
      ],
      mr: [
        'विद्यार्थी तुमची अकॅडमी का निवडतात, याचे एक कारण येथे लिहा.',
        'विद्यार्थ्यांना मिळणारा एक फायदा येथे लिहा.',
        'अकॅडमीची सुविधा किंवा मदतसेवा येथे नमूद करा.',
      ],
    },
    trainingPrograms: {
      en: [
        'Describe your physical fitness and ground training program here.',
        'Describe your technical exam preparation program here.',
        'Add recruitment guidance or practice test details here.',
      ],
      mr: [
        'मैदानी शारीरिक प्रशिक्षण कार्यक्रमाचे तपशील येथे लिहा.',
        'तांत्रिक परीक्षेच्या तयारीच्या कार्यक्रमाचे तपशील येथे लिहा.',
        'भरती मार्गदर्शन किंवा सराव चाचण्यांचे तपशील येथे लिहा.',
      ],
    },
  },
  mapQuery: 'Ghondale Nagar, Bekari Nagar, Hadapsar, Pune',
  phone: '',
  email: '',
  ownerName: '',
  ownerPhone: '',
};

export const academyName = (language = 'en') => academy.name[language] || academy.name.en;
