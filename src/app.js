(() => {
  'use strict';

  const translations = {
    en: {
      topline: 'Admissions are open for the new training batch', askUs: 'Ask us about eligibility <span aria-hidden="true">↗</span>', brandCaption: 'TRAINING FOR SERVICE', navHome: 'Home', navPrograms: 'Programs', navAcademy: 'About us', navSyllabus: 'Syllabus', navGallery: 'Gallery', navContact: 'Contact', signIn: 'Sign in <span aria-hidden="true">↗</span>',
      heroEyebrow: 'PURPOSE. DISCIPLINE. SERVICE.', heroTitle: 'Your ambition.<br><em>A life of service.</em>', heroDescription: 'Build the strength, knowledge and confidence to take your next step towards a career in the police force.', explorePrograms: 'Explore our programs', discoverAcademy: 'Discover the academy', communityTitle: 'A community with purpose', communitySubtitle: 'Learn, train and grow together', artTitle: 'Train with intention', artCaption: 'Every day moves you forward', heroFootnote: 'MADE FOR THE NEXT GENERATION OF LEADERS',
      yearsExperience: 'Years of focused training', focusedPrograms: 'Focused preparation programs', guidedSupport: 'Guidance for every learner', statNote: 'A steady path from preparation to progress.', programEyebrow: 'TRAIN WITH A CLEAR DIRECTION', programTitle: 'Preparation built<br>around <em>your goals.</em>', programIntro: 'Choose the path that fits your strengths. Our instructors help you build good habits and prepare with a plan.', groundKicker: 'BUILD YOUR BASE', groundTitle: 'Ground preparation', groundDescription: 'Develop endurance, speed and strength with structured physical training and steady coaching.', enquireNow: 'Enquire now', technicalKicker: 'LEARN WITH PURPOSE', technicalTitle: 'Technical preparation', technicalDescription: 'Strengthen your subject knowledge with clear lessons, practice and progress checks.', pathEyebrow: 'YOUR NEXT STEP STARTS HERE', pathTitle: 'Good preparation<br>builds <em>confidence.</em>', pathDescription: 'Come in with a goal. Leave with the tools, routine and support to keep moving.', talkToUs: 'Talk to our team',
      academyEyebrow: 'ABOUT CHAVA POLICE ACADEMY', academyTitle: 'More than a classroom.<br><em>A place to grow.</em>', academyDescription: 'Progress takes commitment and the right people in your corner. Chava Police Academy brings physical preparation, focused learning and personal guidance together under one roof.', valueOneTitle: 'Consistent coaching', valueOneDescription: 'Clear feedback and support at each stage.', valueTwoTitle: 'A balanced routine', valueTwoDescription: 'Build knowledge and physical readiness side by side.', valueThreeTitle: 'Progress you can see', valueThreeDescription: 'Track your work and keep your next goal in sight.', meetOurTeam: 'Meet the academy team', badgeYears: 'YEARS<br>OF GUIDANCE', visualCaption: 'ROOTED IN DISCIPLINE. READY FOR TOMORROW.',
      syllabusEyebrow: 'KNOW WHAT YOU ARE WORKING TOWARDS', syllabusTitle: 'A plan for every<br><em>step forward.</em>', syllabusIntro: 'Explore the topics and training milestones for each preparation track. Ask us if you need help choosing.', groundProgram: 'Ground program', technicalProgram: 'Technical program', bothPrograms: 'Both programs', loadingSyllabus: 'Loading the course outline…', syllabusEmpty: 'Course details will appear here soon.',
      galleryEyebrow: 'THE WORK BEHIND THE GOAL', galleryTitle: 'A little glimpse<br>of <em>academy life.</em>', galleryIntro: 'Training is made up of small moments, shared effort and milestones worth remembering.', galleryStudentsTag: 'STUDENT COMMUNITY', galleryStudents: 'Students learning together', galleryClassTag: 'IN THE CLASSROOM', galleryClass: 'Focused classroom learning', galleryTeacherTag: 'GUIDED BY OUR TEACHERS', galleryTeacher: 'Knowledge shared with purpose', galleryGroundTag: 'GROUND TRAINING', galleryGround: 'Strength built one lap at a time', galleryPracticeTag: 'PRACTICE WITH DISCIPLINE', galleryPractice: 'Every practice moves you forward', galleryPhoto: 'ACADEMY MOMENT', galleryPhotoAlt: 'A moment from academy life', imageAltStudents: 'Students learning and working together', imageAltClass: 'Students studying in a classroom', imageAltTeacher: 'Teacher guiding students during a lesson', imageAltGround: 'Athletes training on a running track', imageAltPractice: 'Students practicing physical fitness', galleryEmpty: 'Gallery photos will appear here soon.',
      noticeEyebrow: 'FROM THE ACADEMY', noticeTitle: 'The latest<br><em>from our team.</em>', noticeIntro: 'Useful information for students and anyone preparing to join us.', noNotices: 'Ask our team about upcoming batches, course options and how to get started.', noticeOne: 'Choose a preparation path', noticeOneText: 'Explore ground training, technical preparation or combine both.', noticeTwo: 'Get personal guidance', noticeTwoText: 'Send an enquiry and tell us what you are working towards.', noticeThree: 'Already a student?', noticeThreeText: 'Sign in to see your announcements, attendance and results.',
      contactEyebrow: 'LET’S TALK ABOUT YOUR GOAL', contactTitle: 'Your next chapter<br>starts with a <em>hello.</em>', contactDescription: 'Tell us what you are working towards. Our team will help you find the right preparation path.', fullName: 'Full name', namePlaceholder: 'Your name', email: 'Email address', emailPlaceholder: 'you@example.com', phone: 'Phone number', phonePlaceholder: '10-digit mobile', chooseProgram: 'Which program interests you?', selectProgram: 'Select a program', howCanWeHelp: 'How can we help?', messagePlaceholder: 'Tell us about your goal…', sendInquiry: 'Send an enquiry <span aria-hidden="true">↗</span>', inquirySent: 'Thank you. Your enquiry has been received.', inquiryError: 'We could not send your enquiry. Please try again.',
      footerPromise: 'Helping determined people prepare for a future in public service.', footerMade: 'Built on discipline. Guided by purpose.', memberAccess: 'MEMBER ACCESS', welcomeBack: 'Welcome back.', loginIntro: 'Sign in to continue to your academy portal.', password: 'Password', passwordPlaceholder: 'Enter your password', loginHelp: 'Need help accessing your account? Contact the academy team.', invalidLogin: 'Sign in failed. Check your email and password, then try again.',
      portalLabel: 'LEARNING PORTAL', signOut: 'Sign out', workspace: 'WORKSPACE', backToWebsite: 'Back to website', loadingDashboard: 'Loading your academy dashboard…', studentRole: 'STUDENT PORTAL', teacherRole: 'TEACHER PORTAL', adminRole: 'ACADEMY ADMINISTRATION', dashboard: 'Dashboard', announcements: 'Announcements', attendance: 'Attendance', results: 'Test results', batches: 'My batches', tests: 'Tests', students: 'Students', registrations: 'Registrations', inquiries: 'Inquiries', courses: 'Courses', batchList: 'Batches', teachers: 'Teachers', syllabus: 'Syllabus', attendanceReports: 'Attendance reports', overviewTitle: 'Your learning, at a glance.', teacherOverview: 'Your classes and teaching tools.', adminOverview: 'Academy activity and administration.', dashboardStudentSubtitle: 'Keep track of your progress and what is happening at the academy.', dashboardTeacherSubtitle: 'See your assigned batches and the latest academy updates.', dashboardAdminSubtitle: 'Review academy activity and manage its learning community.', today: 'TODAY', noticesCard: 'Notices', attendanceCard: 'Attendance', resultsCard: 'Published results', batchesCard: 'Assigned batches', testsCard: 'Tests', studentsCard: 'Students', registrationsCard: 'Registrations', inquiriesCard: 'Inquiries', recentUpdates: 'Recent updates', latestAttendance: 'Attendance summary', latestResults: 'Recent test results', emptyRecords: 'There is nothing to show here yet.', loadError: 'We could not load this information. Please sign in again or try later.', unauthorized: 'Your session has ended. Please sign in again.',
      status: 'Status', date: 'Date', marks: 'Marks', message: 'Message', name: 'Name', course: 'Course', category: 'Category', emailColumn: 'Email', mobile: 'Mobile', title: 'Title', batch: 'Batch', sessionName: 'Session', percentage: 'Percentage', attended: 'Attended', absent: 'Absent', late: 'Late', leave: 'Leave', passed: 'Passed', failed: 'Needs review', yes: 'Yes', no: 'No', close: 'Close'
    },
    mr: {
      topline: 'नवीन प्रशिक्षण तुकडीसाठी प्रवेश सुरू आहेत', askUs: 'पात्रतेबद्दल विचारा <span aria-hidden="true">↗</span>', brandCaption: 'सेवेसाठी प्रशिक्षण', navHome: 'मुख्यपृष्ठ', navPrograms: 'प्रशिक्षण अभ्यासक्रम', navAcademy: 'आमच्याबद्दल', navSyllabus: 'अभ्यासक्रम', navGallery: 'छायाचित्रे', navContact: 'संपर्क', signIn: 'लॉग इन <span aria-hidden="true">↗</span>',
      heroEyebrow: 'ध्येय. शिस्त. सेवा.', heroTitle: 'तुमचे ध्येय.<br><em>सेवेचे जीवन.</em>', heroDescription: 'पोलीस दलातील करिअरच्या दिशेने पुढचे पाऊल टाकण्यासाठी ताकद, ज्ञान आणि आत्मविश्वास वाढवा.', explorePrograms: 'अभ्यासक्रम पाहा', discoverAcademy: 'अकॅडमीची ओळख करून घ्या', communityTitle: 'ध्येयाने जोडलेला समुदाय', communitySubtitle: 'एकत्र शिका, प्रशिक्षण घ्या आणि प्रगती करा', artTitle: 'ध्येय ठेवून प्रशिक्षण घ्या', artCaption: 'प्रत्येक दिवस तुम्हाला पुढे नेतो', heroFootnote: 'नेतृत्वाच्या पुढील पिढीसाठी घडवलेले',
      yearsExperience: 'वर्षांचा प्रशिक्षण अनुभव', focusedPrograms: 'ध्येयाधारित तयारीचे अभ्यासक्रम', guidedSupport: 'प्रत्येक विद्यार्थ्यासाठी मार्गदर्शन', statNote: 'तयारीपासून प्रगतीपर्यंतचा ठाम प्रवास.', programEyebrow: 'स्पष्ट ध्येयाने प्रशिक्षण घ्या', programTitle: 'तुमच्या <em>ध्येयानुसार</em><br>तयारी.', programIntro: 'तुमच्या क्षमतेला अनुरूप मार्ग निवडा. प्रशिक्षक चांगल्या सवयी आणि नियोजनबद्ध तयारीसाठी मदत करतात.', groundKicker: 'मूलभूत तयारी करा', groundTitle: 'मैदानी तयारी', groundDescription: 'नियोजित शारीरिक प्रशिक्षण आणि नियमित मार्गदर्शनाने सहनशक्ती, वेग आणि ताकद वाढवा.', enquireNow: 'चौकशी करा', technicalKicker: 'ध्येयाने शिका', technicalTitle: 'लेखी परीक्षेची तयारी', technicalDescription: 'सोप्या धड्यांनी, सरावाने आणि प्रगतीच्या आढाव्याने विषयाचे ज्ञान मजबूत करा.', pathEyebrow: 'तुमचे पुढचे पाऊल इथून सुरू होते', pathTitle: 'चांगली तयारी<br><em>आत्मविश्वास देते.</em>', pathDescription: 'ध्येय घेऊन या. पुढे जाण्यासाठी साधने, दिनक्रम आणि पाठबळ घेऊन जा.', talkToUs: 'आमच्या टीमशी बोला',
      academyEyebrow: 'छावा पोलीस अकॅडमीविषयी', academyTitle: 'वर्गाच्या पलीकडे.<br><em>प्रगतीचे ठिकाण.</em>', academyDescription: 'प्रगतीसाठी चिकाटी आणि योग्य मार्गदर्शन आवश्यक आहे. छावा पोलीस अकॅडमीमध्ये शारीरिक तयारी, अभ्यास आणि वैयक्तिक मार्गदर्शन एकाच ठिकाणी मिळते.', valueOneTitle: 'नियमित प्रशिक्षण', valueOneDescription: 'प्रत्येक टप्प्यावर स्पष्ट अभिप्राय आणि मदत.', valueTwoTitle: 'संतुलित दिनक्रम', valueTwoDescription: 'ज्ञान आणि शारीरिक तयारी सोबत वाढवा.', valueThreeTitle: 'दिसणारी प्रगती', valueThreeDescription: 'तुमचा सराव नोंदवा आणि पुढचे ध्येय ठरवा.', meetOurTeam: 'अकॅडमी टीमला भेटा', badgeYears: 'वर्षांचे<br>मार्गदर्शन', visualCaption: 'शिस्तीचा पाया. उद्यासाठी सज्ज.',
      syllabusEyebrow: 'तुमचे ध्येय आणि तयारीचे टप्पे जाणून घ्या', syllabusTitle: 'प्रत्येक पुढच्या<br><em>पावलासाठी योजना.</em>', syllabusIntro: 'प्रत्येक तयारीच्या मार्गातील विषय आणि प्रशिक्षणाचे टप्पे पाहा. निवडण्यासाठी मदत हवी असल्यास विचारा.', groundProgram: 'मैदानी अभ्यासक्रम', technicalProgram: 'लेखी तयारीचा अभ्यासक्रम', bothPrograms: 'दोन्ही अभ्यासक्रम', loadingSyllabus: 'अभ्यासक्रमाची माहिती लोड होत आहे…', syllabusEmpty: 'अभ्यासक्रमाची माहिती लवकरच येथे दिसेल.',
      galleryEyebrow: 'ध्येयामागचा सराव', galleryTitle: 'अकॅडमीतील<br><em>काही क्षण.</em>', galleryIntro: 'प्रशिक्षणात छोटे क्षण, एकत्र केलेला प्रयत्न आणि लक्षात राहणारे टप्पे असतात.', galleryStudentsTag: 'विद्यार्थी समुदाय', galleryStudents: 'एकत्र शिकणारे विद्यार्थी', galleryClassTag: 'वर्गात', galleryClass: 'लक्षपूर्वक वर्गातील शिक्षण', galleryTeacherTag: 'शिक्षकांचे मार्गदर्शन', galleryTeacher: 'ध्येयाने दिलेले ज्ञान', galleryGroundTag: 'मैदानी प्रशिक्षण', galleryGround: 'प्रत्येक फेरीने वाढणारी ताकद', galleryPracticeTag: 'शिस्तबद्ध सराव', galleryPractice: 'प्रत्येक सराव पुढे नेतो', galleryPhoto: 'अकॅडमीतील क्षण', galleryPhotoAlt: 'अकॅडमीतील एक क्षण', imageAltStudents: 'एकत्र शिकणारे विद्यार्थी', imageAltClass: 'वर्गात अभ्यास करणारे विद्यार्थी', imageAltTeacher: 'धड्यादरम्यान विद्यार्थ्यांना मार्गदर्शन करणारे शिक्षक', imageAltGround: 'धावण्याच्या मैदानावर सराव करणारे खेळाडू', imageAltPractice: 'शारीरिक तंदुरुस्तीचा सराव करणारे विद्यार्थी', galleryEmpty: 'अकॅडमीची छायाचित्रे लवकरच येथे दिसतील.',
      noticeEyebrow: 'अकॅडमीकडून', noticeTitle: 'आमच्या टीमकडून<br><em>महत्त्वाची माहिती.</em>', noticeIntro: 'विद्यार्थी आणि प्रवेशासाठी तयारी करणाऱ्यांसाठी उपयुक्त माहिती.', noNotices: 'नवीन तुकड्या, अभ्यासक्रम आणि सुरुवातीबद्दल आमच्या टीमला विचारा.', noticeOne: 'तयारीचा मार्ग निवडा', noticeOneText: 'मैदानी प्रशिक्षण, लेखी तयारी किंवा दोन्ही पर्याय पाहा.', noticeTwo: 'वैयक्तिक मार्गदर्शन घ्या', noticeTwoText: 'तुमचे ध्येय सांगून चौकशी पाठवा.', noticeThree: 'तुम्ही आधीच विद्यार्थी आहात?', noticeThreeText: 'सूचना, उपस्थिती आणि निकाल पाहण्यासाठी लॉग इन करा.',
      contactEyebrow: 'तुमच्या ध्येयाबद्दल बोलूया', contactTitle: 'तुमच्या पुढच्या<br>प्रवासाची <em>सुरुवात.</em>', contactDescription: 'तुमचे ध्येय आम्हाला सांगा. योग्य तयारीचा मार्ग निवडण्यासाठी आमची टीम मदत करेल.', fullName: 'पूर्ण नाव', namePlaceholder: 'तुमचे नाव', email: 'ईमेल पत्ता', emailPlaceholder: 'you@example.com', phone: 'मोबाईल क्रमांक', phonePlaceholder: '१० अंकी मोबाईल', chooseProgram: 'तुम्हाला कोणता अभ्यासक्रम हवा आहे?', selectProgram: 'अभ्यासक्रम निवडा', howCanWeHelp: 'आम्ही कशी मदत करू?', messagePlaceholder: 'तुमच्या ध्येयाबद्दल सांगा…', sendInquiry: 'चौकशी पाठवा <span aria-hidden="true">↗</span>', inquirySent: 'धन्यवाद. तुमची चौकशी प्राप्त झाली आहे.', inquiryError: 'चौकशी पाठवता आली नाही. पुन्हा प्रयत्न करा.',
      footerPromise: 'सार्वजनिक सेवेसाठी ध्येयाने तयारी करणाऱ्यांना मदत.', footerMade: 'शिस्तीचा पाया. ध्येयाचे मार्गदर्शन.', memberAccess: 'सदस्य लॉग इन', welcomeBack: 'पुन्हा स्वागत आहे.', loginIntro: 'अकॅडमी पोर्टल सुरू ठेवण्यासाठी लॉग इन करा.', password: 'पासवर्ड', passwordPlaceholder: 'तुमचा पासवर्ड लिहा', loginHelp: 'खाते वापरण्यास मदत हवी आहे? अकॅडमी टीमशी संपर्क साधा.', invalidLogin: 'लॉग इन झाले नाही. ईमेल आणि पासवर्ड तपासून पुन्हा प्रयत्न करा.',
      portalLabel: 'विद्यार्थी पोर्टल', signOut: 'लॉग आउट', workspace: 'कार्यस्थळ', backToWebsite: 'वेबसाइटवर परत', loadingDashboard: 'तुमचे अकॅडमी डॅशबोर्ड लोड होत आहे…', studentRole: 'विद्यार्थी पोर्टल', teacherRole: 'शिक्षक पोर्टल', adminRole: 'अकॅडमी व्यवस्थापन', dashboard: 'डॅशबोर्ड', announcements: 'सूचना', attendance: 'उपस्थिती', results: 'परीक्षेचे निकाल', batches: 'माझ्या तुकड्या', tests: 'चाचण्या', students: 'विद्यार्थी', registrations: 'प्रवेश अर्ज', inquiries: 'चौकशी', courses: 'अभ्यासक्रम', batchList: 'तुकड्या', teachers: 'शिक्षक', syllabus: 'अभ्यासक्रम', attendanceReports: 'उपस्थिती अहवाल', overviewTitle: 'तुमच्या शिक्षणाचा आढावा.', teacherOverview: 'तुमचे वर्ग आणि अध्यापन साधने.', adminOverview: 'अकॅडमीची कामे आणि व्यवस्थापन.', dashboardStudentSubtitle: 'तुमची प्रगती आणि अकॅडमीतील घडामोडी पाहा.', dashboardTeacherSubtitle: 'तुमच्या तुकड्या आणि अकॅडमीतील नवीन सूचना पाहा.', dashboardAdminSubtitle: 'अकॅडमीच्या कामांचा आढावा घ्या आणि समुदाय व्यवस्थापित करा.', today: 'आज', noticesCard: 'सूचना', attendanceCard: 'उपस्थिती', resultsCard: 'प्रकाशित निकाल', batchesCard: 'नेमलेल्या तुकड्या', testsCard: 'चाचण्या', studentsCard: 'विद्यार्थी', registrationsCard: 'प्रवेश अर्ज', inquiriesCard: 'चौकशी', recentUpdates: 'नवीन सूचना', latestAttendance: 'उपस्थितीचा आढावा', latestResults: 'अलीकडील परीक्षांचे निकाल', emptyRecords: 'सध्या दाखवण्यासाठी माहिती उपलब्ध नाही.', loadError: 'माहिती लोड झाली नाही. पुन्हा लॉग इन करा किंवा नंतर प्रयत्न करा.', unauthorized: 'तुमचे सत्र संपले आहे. पुन्हा लॉग इन करा.',
      status: 'स्थिती', date: 'दिनांक', marks: 'गुण', message: 'संदेश', name: 'नाव', course: 'अभ्यासक्रम', category: 'विभाग', emailColumn: 'ईमेल', mobile: 'मोबाईल', title: 'शीर्षक', batch: 'तुकडी', sessionName: 'सत्र', percentage: 'टक्केवारी', attended: 'उपस्थित', absent: 'गैरहजर', late: 'उशिरा', leave: 'रजा', passed: 'उत्तीर्ण', failed: 'लक्ष द्या', yes: 'होय', no: 'नाही', close: 'बंद करा'
    }
  };

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const storageKey = 'chava-academy-language';
  const state = { language: localStorage.getItem(storageKey) === 'mr' ? 'mr' : 'en', user: null, role: null, dashboardPage: 'dashboard', galleryCount: 0, toastTimer: null };

  function t(key) { return translations[state.language]?.[key] ?? translations.en[key] ?? key; }
  function escapeHTML(value) {
    return String(value ?? '').replace(/[&<>"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]);
  }
  function applyLanguage(renderPortal = true) {
    document.documentElement.lang = state.language === 'mr' ? 'mr' : 'en';
    document.title = state.language === 'mr' ? 'छावा पोलीस अकॅडमी | सेवेसाठी प्रशिक्षण' : 'Chava Police Academy | Training for service';
    $('meta[name="description"]').content = state.language === 'mr' ? 'छावा पोलीस अकॅडमीमध्ये पोलीस भरतीसाठी नियोजनबद्ध प्रशिक्षण, मैदानी सराव आणि लेखी परीक्षेची तयारी.' : 'Chava Police Academy helps you prepare for a career in public service with focused police recruitment training.';
    $$('[data-i18n]').forEach(node => { node.innerHTML = t(node.dataset.i18n); });
    $$('[data-i18n-placeholder]').forEach(node => { node.placeholder = t(node.dataset.i18nPlaceholder); });
    $$('[data-i18n-alt]').forEach(node => { node.alt = t(node.dataset.i18nAlt); });
    const label = state.language === 'mr' ? 'भाषा निवडा' : 'Choose language';
    ['#language-select', '#dashboard-language-select'].forEach(selector => { const element = $(selector); if (element) { element.value = state.language; element.setAttribute('aria-label', label); } });
    const menuToggle = $('#menu-toggle');
    menuToggle.setAttribute('aria-label', menuToggle.getAttribute('aria-expanded') === 'true' ? (state.language === 'mr' ? 'मेनू बंद करा' : 'Close navigation') : (state.language === 'mr' ? 'मेनू उघडा' : 'Open navigation'));
    $('#login-close').setAttribute('aria-label', state.language === 'mr' ? 'लॉग इन बंद करा' : 'Close sign in');
    if (renderPortal && state.dashboardPage && state.user) renderDashboard();
  }
  function setLanguage(language) {
    state.language = language === 'mr' ? 'mr' : 'en';
    localStorage.setItem(storageKey, state.language);
    if (state.user?.email) localStorage.setItem(`${storageKey}:${state.user.email.toLowerCase()}`, state.language);
    applyLanguage();
  }

  async function request(path, options = {}) {
    const method = (options.method || 'GET').toUpperCase();
    const headers = new Headers(options.headers || {});
    if (options.body && !(options.body instanceof FormData) && !headers.has('Content-Type')) headers.set('Content-Type', 'application/json');
    if (method !== 'GET' && !path.startsWith('/api/public/') && !path.startsWith('/api/registrations/')) {
      const csrfResponse = await fetch('/api/csrf', { credentials: 'same-origin', headers: { Accept: 'application/json' } });
      if (csrfResponse.ok) {
        const csrf = await csrfResponse.json();
        if (csrf.token) headers.set('X-XSRF-TOKEN', csrf.token);
      }
    }
    const response = await fetch(path, { ...options, method, headers, credentials: 'same-origin' });
    const contentType = response.headers.get('content-type') || '';
    const payload = contentType.includes('application/json') ? await response.json() : await response.text();
    if (!response.ok) {
      const error = new Error(typeof payload === 'string' ? payload : (payload.message || payload.error || 'Request failed'));
      error.status = response.status;
      throw error;
    }
    return payload;
  }

  function showToast(message) {
    const toast = $('#toast');
    toast.textContent = message;
    toast.classList.add('is-visible');
    clearTimeout(state.toastTimer);
    state.toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 3600);
  }
  function setMessage(element, message, isError = false) {
    element.textContent = message;
    element.classList.toggle('is-error', isError);
  }

  function makeGalleryCard(photo) {
    const card = document.createElement('article');
    card.className = 'gallery-card';
    const image = document.createElement('img');
    image.src = photo.image_url;
    image.alt = photo.caption || t('galleryPhotoAlt');
    image.loading = 'lazy';
    image.onerror = () => image.remove();
    const caption = document.createElement('div');
    caption.className = 'gallery-card-caption';
    const text = document.createElement('div');
    const tag = document.createElement('span');
    tag.textContent = t('galleryPhoto');
    const title = document.createElement('strong');
    title.textContent = photo.caption || t('galleryPhotoAlt');
    const arrow = document.createElement('i');
    arrow.setAttribute('aria-hidden', 'true');
    arrow.textContent = '↗';
    text.append(tag, title);
    caption.append(text, arrow);
    card.append(image, caption);
    return card;
  }

  async function loadPublicContent() {
    const list = $('#syllabus-list');
    const syllabusTabs = $$('.syllabus-tab');
    let course = 'GROUND';
    async function showSyllabus(selectedCourse) {
      course = selectedCourse;
      syllabusTabs.forEach(tab => {
        const active = tab.dataset.course === selectedCourse;
        tab.classList.toggle('is-active', active);
        tab.setAttribute('aria-selected', String(active));
      });
      try {
        const data = await request('/api/public/syllabus');
        const rows = Array.isArray(data) ? data.filter(row => row.course === selectedCourse) : [];
        list.replaceChildren();
        if (!rows.length) {
          const empty = document.createElement('div');
          empty.className = 'loading-state';
          empty.textContent = t('syllabusEmpty');
          list.append(empty);
          return;
        }
        rows.forEach((row, index) => {
          const item = document.createElement('article');
          item.className = 'syllabus-item';
          item.innerHTML = `<span>${String(index + 1).padStart(2, '0')}</span><div><h3>${escapeHTML(row.title)}</h3><p>${escapeHTML(row.content)}</p></div><span aria-hidden="true">↗</span>`;
          list.append(item);
        });
      } catch {
        list.innerHTML = `<div class="loading-state">${escapeHTML(t('syllabusEmpty'))}</div>`;
      }
    }
    syllabusTabs.forEach(tab => tab.addEventListener('click', () => showSyllabus(tab.dataset.course)));
    showSyllabus(course);

    try {
      const photos = await request('/api/public/gallery');
      const grid = $('#gallery-grid');
      if (Array.isArray(photos) && photos.length) {
        photos.slice(0, 9).reverse().forEach(photo => grid.append(makeGalleryCard(photo)));
        state.galleryCount = photos.length;
      }
    } catch { /* Public stock gallery remains visible if the API is unavailable. */ }
  }

  const loginModal = $('#login-modal');
  function openLogin() {
    loginModal.classList.add('is-open');
    loginModal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    setTimeout(() => $('input[name="email"]', $('#login-form')).focus(), 80);
  }
  function closeLogin() {
    loginModal.classList.remove('is-open');
    loginModal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
  }

  const roleConfig = {
    student: { nav: [['dashboard', '⌂'], ['announcements', '◉'], ['attendance', '▤'], ['results', '✦']], roleKey: 'studentRole', subtitleKey: 'dashboardStudentSubtitle' },
    teacher: { nav: [['dashboard', '⌂'], ['batches', '▦'], ['tests', '✎'], ['announcements', '◉']], roleKey: 'teacherRole', subtitleKey: 'dashboardTeacherSubtitle' },
    admin: { nav: [['dashboard', '⌂'], ['students', '♙'], ['registrations', '▤'], ['inquiries', '✉'], ['courses', '◈'], ['batchList', '▦'], ['teachers', '♧'], ['syllabus', '▧'], ['attendanceReports', '◷']], roleKey: 'adminRole', subtitleKey: 'dashboardAdminSubtitle' }
  };
  const navKeys = { batchList: 'batchList', attendanceReports: 'attendanceReports' };
  const endpoints = {
    announcements: '/api/announcements', attendance: '/api/student/me/attendance', results: '/api/student/me/results', batches: '/api/teacher/batches', tests: '/api/teacher/tests',
    students: '/api/admin/students', registrations: '/api/admin/registrations', inquiries: '/api/admin/inquiries', courses: '/api/admin/courses', batchList: '/api/admin/batches', teachers: '/api/admin/teachers', syllabus: '/api/public/syllabus', attendanceReports: '/api/admin/reports/attendance'
  };
  function roleFromUser(user) {
    const roles = (user?.roles || []).map(role => String(role).replace('ROLE_', '').toLowerCase());
    return ['admin', 'teacher', 'student'].find(role => roles.includes(role)) || 'student';
  }
  function viewPublicSite() {
    state.user = null;
    document.body.classList.remove('portal-open');
    $('#dashboard').hidden = true;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  function showPortal(user) {
    state.user = user;
    state.role = roleFromUser(user);
    state.dashboardPage = 'dashboard';
    const accountLanguage = localStorage.getItem(`${storageKey}:${String(user.email || '').toLowerCase()}`);
    if (accountLanguage === 'en' || accountLanguage === 'mr') state.language = accountLanguage;
    localStorage.setItem(storageKey, state.language);
    applyLanguage(false);
    document.body.classList.add('portal-open');
    $('#dashboard').hidden = false;
    $('#user-email').textContent = user.email || '';
    $('#user-avatar').textContent = (user.email || 'P').slice(0, 1).toUpperCase();
    const config = roleConfig[state.role];
    $('#dashboard-role-label').textContent = t(config.roleKey);
    $('#dashboard-title').textContent = t('overviewTitle');
    $('#dashboard-subtitle').textContent = t(config.subtitleKey);
    const nav = $('#dashboard-nav');
    nav.replaceChildren();
    config.nav.forEach(([key, icon]) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.dataset.page = key;
      button.innerHTML = `<span aria-hidden="true">${icon}</span><span>${escapeHTML(t(navKeys[key] || key))}</span>`;
      button.addEventListener('click', () => { state.dashboardPage = key; renderDashboard(); });
      nav.append(button);
    });
    $('#dashboard-date').textContent = new Intl.DateTimeFormat(state.language === 'mr' ? 'mr-IN' : 'en-IN', { dateStyle: 'full' }).format(new Date());
    renderDashboard();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function createPanel(titleKey, bodyHTML = '') {
    return `<section class="dashboard-panel"><header class="dashboard-panel-header"><h2>${escapeHTML(t(titleKey))}</h2></header><div class="dashboard-panel-body">${bodyHTML}</div></section>`;
  }
  function createStat(labelKey, value) {
    return `<article class="dashboard-stat"><span>${escapeHTML(t(labelKey))}</span><strong>${escapeHTML(value)}</strong></article>`;
  }
  function renderEmpty() { return `<div class="dashboard-empty">${escapeHTML(t('emptyRecords'))}</div>`; }
  function labelKey(key) {
    const normalized = String(key).replace(/([a-z])([A-Z])/g, '$1_$2').toLowerCase();
    const lookup = { full_name: 'name', name: 'name', student_name: 'name', created_at: 'date', submitted_at: 'date', date: 'date', test_date: 'date', session_date: 'date', marks: 'marks', status: 'status', course: 'course', category: 'category', batch: 'batch', email: 'emailColumn', mobile: 'mobile', title: 'title', message: 'message', attendance: 'attendance', percentage: 'percentage', attended: 'attended', absent: 'absent', late: 'late', leave: 'leave' };
    return lookup[normalized] || normalized.replaceAll('_', ' ');
  }
  function formatValue(value) {
    if (value === null || value === undefined || value === '') return '—';
    if (typeof value === 'boolean') return value ? t('yes') : t('no');
    if (typeof value === 'object') return escapeHTML(JSON.stringify(value));
    return escapeHTML(value);
  }
  function renderTable(data) {
    if (!Array.isArray(data) || !data.length) return renderEmpty();
    const keys = Object.keys(data[0]).filter(key => !['public_id', 'photo_key', 'receipt_key'].includes(key));
    return `<div class="dashboard-table-wrap"><table class="dashboard-table"><thead><tr>${keys.map(key => `<th>${escapeHTML(t(labelKey(key)))}</th>`).join('')}</tr></thead><tbody>${data.map(row => `<tr>${keys.map(key => `<td>${key === 'status' ? `<span class="status-pill ${String(row[key]).includes('PENDING') || row[key] === 'NEW' ? 'is-pending' : ''}">${formatValue(row[key])}</span>` : formatValue(row[key])}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  }
  function renderList(data, titleField = 'title', descriptionField = 'message') {
    if (!Array.isArray(data) || !data.length) return renderEmpty();
    return `<div class="dashboard-list">${data.slice(0, 8).map(row => `<article class="dashboard-list-item"><div><strong>${formatValue(row[titleField] || row.name || row.session_name || t('recentUpdates'))}</strong><small>${formatValue(row[descriptionField] || row.date || row.batch || row.course || '')}</small></div><span>${formatValue(row.status || row.marks || '')}</span></article>`).join('')}</div>`;
  }
  async function safeLoad(path) {
    try { return await request(path); }
    catch (error) { if (error.status === 401) throw error; return null; }
  }
  async function renderDashboard() {
    if (!state.user) return;
    const config = roleConfig[state.role];
    $('#dashboard-role-label').textContent = t(config.roleKey);
    $('#dashboard-date').textContent = new Intl.DateTimeFormat(state.language === 'mr' ? 'mr-IN' : 'en-IN', { dateStyle: 'full' }).format(new Date());
    $$('#dashboard-nav button').forEach(button => {
      const label = $('span:last-child', button);
      if (label) label.textContent = t(navKeys[button.dataset.page] || button.dataset.page);
    });
    $('#dashboard-title').textContent = state.dashboardPage === 'dashboard' ? t('overviewTitle') : t(navKeys[state.dashboardPage] || state.dashboardPage);
    $('#dashboard-subtitle').textContent = t(config.subtitleKey);
    $$('#dashboard-nav button').forEach(button => button.classList.toggle('is-active', button.dataset.page === state.dashboardPage));
    const content = $('#dashboard-content');
    content.innerHTML = `<div class="loading-state">${escapeHTML(t('loadingDashboard'))}</div>`;
    if (state.dashboardPage === 'dashboard') {
      try {
        if (state.role === 'student') {
          const [notices, attendance, results] = await Promise.all([safeLoad('/api/announcements'), safeLoad('/api/student/me/attendance'), safeLoad('/api/student/me/results')]);
          const pct = attendance?.summary?.length ? attendance.summary.map(item => `${item.category}: ${item.percentage ?? 0}%`).join(' · ') : '—';
          content.innerHTML = `<div class="dashboard-content-grid">${createStat('noticesCard', Array.isArray(notices) ? notices.length : '0')}${createStat('attendanceCard', pct)}${createStat('resultsCard', Array.isArray(results) ? results.length : '0')}</div>${createPanel('recentUpdates', renderList(notices))}${createPanel('latestResults', renderTable(Array.isArray(results) ? results.slice(0, 5) : []))}`;
        } else if (state.role === 'teacher') {
          const [batches, tests, notices] = await Promise.all([safeLoad('/api/teacher/batches'), safeLoad('/api/teacher/tests'), safeLoad('/api/announcements')]);
          content.innerHTML = `<div class="dashboard-content-grid">${createStat('batchesCard', Array.isArray(batches) ? batches.length : '0')}${createStat('testsCard', Array.isArray(tests) ? tests.length : '0')}${createStat('noticesCard', Array.isArray(notices) ? notices.length : '0')}</div>${createPanel('batches', renderTable(batches))}${createPanel('recentUpdates', renderList(notices))}`;
        } else {
          const [students, registrations, inquiries] = await Promise.all([safeLoad('/api/admin/students'), safeLoad('/api/admin/registrations'), safeLoad('/api/admin/inquiries')]);
          content.innerHTML = `<div class="dashboard-content-grid">${createStat('studentsCard', Array.isArray(students) ? students.length : '0')}${createStat('registrationsCard', Array.isArray(registrations) ? registrations.length : '0')}${createStat('inquiriesCard', Array.isArray(inquiries) ? inquiries.length : '0')}</div>${createPanel('registrations', renderTable(Array.isArray(registrations) ? registrations.slice(0, 8) : []))}${createPanel('inquiries', renderTable(Array.isArray(inquiries) ? inquiries.slice(0, 8) : []))}`;
        }
      } catch (error) {
        content.innerHTML = `<div class="dashboard-error">${escapeHTML(error.status === 401 ? t('unauthorized') : t('loadError'))}</div>`;
        if (error.status === 401) { state.user = null; closeLogin(); viewPublicSite(); openLogin(); }
      }
      return;
    }
    const endpoint = endpoints[state.dashboardPage];
    if (!endpoint) { content.innerHTML = renderEmpty(); return; }
    try {
      const data = await request(endpoint);
      if (state.dashboardPage === 'attendance' && data && !Array.isArray(data)) {
        content.innerHTML = `${createPanel('attendanceCard', renderTable(data.summary))}${createPanel('latestAttendance', renderTable(data.records))}`;
      } else {
        content.innerHTML = createPanel(state.dashboardPage, renderTable(data));
      }
    } catch (error) {
      content.innerHTML = `<div class="dashboard-error">${escapeHTML(error.status === 401 ? t('unauthorized') : t('loadError'))}</div>`;
      if (error.status === 401) { state.user = null; closeLogin(); viewPublicSite(); openLogin(); }
    }
  }

  async function tryExistingSession() {
    try {
      const user = await request('/api/auth/me');
      if (user?.email && user?.roles?.length) showPortal(user);
    } catch { /* Anonymous visitors stay on the public landing page. */ }
  }

  $('#language-select').addEventListener('change', event => setLanguage(event.target.value));
  $('#dashboard-language-select').addEventListener('change', event => setLanguage(event.target.value));
  $('#login-open').addEventListener('click', openLogin);
  $('#login-close').addEventListener('click', closeLogin);
  loginModal.addEventListener('click', event => { if (event.target === loginModal) closeLogin(); });
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && loginModal.classList.contains('is-open')) closeLogin(); });
  $('#dashboard-home').addEventListener('click', event => { event.preventDefault(); viewPublicSite(); });
  $('.back-to-site').addEventListener('click', viewPublicSite);
  $('#logout-button').addEventListener('click', async () => {
    try { await request('/api/auth/logout', { method: 'POST' }); }
    catch { /* Clear the local portal even if the session expired already. */ }
    viewPublicSite();
    showToast(state.language === 'mr' ? 'तुम्ही लॉग आउट केले आहे.' : 'You have signed out.');
  });

  $('#login-form').addEventListener('submit', async event => {
    event.preventDefault();
    const form = event.currentTarget;
    const message = $('#login-message');
    setMessage(message, '');
    const button = $('button[type="submit"]', form);
    button.disabled = true;
    try {
      const user = await request('/api/public/login', { method: 'POST', body: JSON.stringify(Object.fromEntries(new FormData(form))) });
      closeLogin();
      form.reset();
      showPortal(user);
    } catch (error) {
      setMessage(message, error.status === 401 ? t('invalidLogin') : t('loadError'), true);
    } finally { button.disabled = false; }
  });

  $('#inquiry-form').addEventListener('submit', async event => {
    event.preventDefault();
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form));
    const message = $('#inquiry-message');
    setMessage(message, '');
    const button = $('button[type="submit"]', form);
    button.disabled = true;
    try {
      await request('/api/public/inquiries', { method: 'POST', body: JSON.stringify({ name: values.name, email: values.email || null, mobile: values.mobile, course: values.course, message: values.message || null }) });
      form.reset();
      setMessage(message, t('inquirySent'));
    } catch { setMessage(message, t('inquiryError'), true); }
    finally { button.disabled = false; }
  });

  const menuToggle = $('#menu-toggle');
  const nav = $('#main-nav');
  menuToggle.addEventListener('click', () => {
    const isOpen = menuToggle.getAttribute('aria-expanded') !== 'true';
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? (state.language === 'mr' ? 'मेनू बंद करा' : 'Close navigation') : (state.language === 'mr' ? 'मेनू उघडा' : 'Open navigation'));
    nav.classList.toggle('is-open', isOpen);
  });
  $$('#main-nav a').forEach(link => link.addEventListener('click', () => { menuToggle.setAttribute('aria-expanded', 'false'); nav.classList.remove('is-open'); }));

  $('#year').textContent = new Date().getFullYear();
  applyLanguage();
  loadPublicContent();
  tryExistingSession();
})();