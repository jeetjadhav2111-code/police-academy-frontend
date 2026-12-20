export const academy = {
  name: {
    en: 'Chava Police Academy',
    mr: 'छावा पोलीस अकॅडमी',
  },
  address: {
    en: 'Ghondale Nagar, Bekari Nagar, Hadapsar, Pune',
    mr: 'घोंडाळे नगर, बेकरी नगर, हडपसर, पुणे',
  },
  mapQuery: 'Ghondale Nagar, Bekari Nagar, Hadapsar, Pune',
  phone: '',
  email: '',
  ownerName: '',
  ownerPhone: '',
};

export const academyName = (language = 'en') => academy.name[language] || academy.name.en;
