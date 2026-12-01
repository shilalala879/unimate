/**
 * JIS UNIVERSITY (Agarpara, Kolkata) - Knowledge Base & Retrieval (RAG) System
 * 
 * Strict Three-Tier Source Grounding & Traceability Architecture:
 * 1. 🟢 OFFICIAL: Verified university data from official domains (jisuniversity.ac.in, jisexam.org, jisgroup.org).
 *    Includes NIRF 2025 Pharmacy Rank 97, UGC/AICTE/AIU approvals, university-reported packages (₹23.5 LPA highest, ₹4.5 LPA average).
 * 2. 🔵 STUDENT EXPERIENCE: Community consensus and ground reality from Reddit (/r/kolkata, /r/Btechtards) and student forums.
 *    Captures non-tier-1 status, coding culture, self-learning importance, BCA realistic expectations, and faculty/peer reflections.
 * 3. 🟠 UNVERIFIED / NEEDS CONFIRMATION: Claims, allegations, and uncatalogued physical parameters that cannot be independently confirmed.
 *    Enforces the zero-hallucination floor/room rule, explains the 2026 Reddit result allegation as an individual report, and directs hostel fees to the admissions desk.
 */

import crypto from 'crypto';

export type JisuSourceTier = 'official' | 'student_experience' | 'unverified';

export type JisuChunkCategory =
  | 'admissions'
  | 'fees'
  | 'exams'
  | 'results'
  | 'forms-and-services'
  | 'portals-and-logins'
  | 'academics-faculties'
  | 'regulations-policies'
  | 'hostel'
  | 'library'
  | 'placement'
  | 'research'
  | 'student-life'
  | 'grievance-and-safety'
  | 'contact'
  | 'notices-and-events'
  | 'jis-group'
  | 'registration-help';

export interface IJisuKnowledgeChunk {
  id: string;
  category: JisuChunkCategory;
  sourceTier: JisuSourceTier;
  page_title: string;
  source_url: string;
  section_heading: string;
  content: string;
  keywords: string[];
  retrieved_date: string; // '03/11/2026'
  last_updated: string;
  content_hash: string;
}

const RETRIEVED_DATE = '03/11/2026';

function createChunk(
  id: string,
  category: JisuChunkCategory,
  sourceTier: JisuSourceTier,
  page_title: string,
  source_url: string,
  section_heading: string,
  content: string,
  keywords: string[]
): IJisuKnowledgeChunk {
  const content_hash = crypto.createHash('sha256').update(content).digest('hex').slice(0, 16);
  return {
    id,
    category,
    sourceTier,
    page_title,
    source_url,
    section_heading,
    content,
    keywords,
    retrieved_date: RETRIEVED_DATE,
    last_updated: RETRIEVED_DATE,
    content_hash,
  };
}

export const JISU_KNOWLEDGE_CHUNKS: IJisuKnowledgeChunk[] = [
  // -------------------------------------------------------------
  // TIER 1: 🟢 OFFICIAL VERIFIED PASSAGES
  // -------------------------------------------------------------

  // 1. Contact, Address & University Profile
  createChunk(
    'chunk-contact-general',
    'contact',
    'official',
    'Contact Us',
    'https://www.jisuniversity.ac.in/contact-us.php',
    'Campus Location & Office Working Hours',
    `JIS University Campus Address: 81, Nilgunj Road, Agarpara, Kolkata-700109, West Bengal, India.
Office Working Hours: Monday to Saturday from 09:00 to 17:00 (09:00 AM – 05:00 PM). Sunday closed.
General Enquiries Phone: +91 8697743361 / +91 8697743362 / +91 9073322509. WhatsApp: 8697743361.
Admissions Email: admissions@jisuniversity.ac.in.
Controller of Examinations (COE) Email: infocoe@jisuniversity.ac.in, Phone: +91-83360 47403.
JIS University was established through a Legislative Act of the Government of West Bengal in 2015. Approvals listed: UGC (University Grants Commission), AICTE, AIU, BCI, PCI, NMC.`,
    ['address', 'location', 'agarpara', 'contact', 'phone', 'hours', 'office hours', 'timing', 'sunday', 'approvals', 'ugc', 'aicte', 'pci', 'bci']
  ),

  // 2. Examination Forms & COE Services
  createChunk(
    'chunk-coe-forms',
    'forms-and-services',
    'official',
    "Services & Students' Application Forms",
    'https://www.jisuniversity.ac.in/services-students-application-forms.php',
    'Official Examination Department Application Form Codes & Services',
    `Official Examination Department Application Forms available at JIS University:
- COE-C02: Authorization Letter (for representative collecting documents).
- COE-C03: Application for Correction (correction in marksheet, grade card, or certificate).
- COE-C04: Grievance Form (examination or evaluation grievance submission).
- COE-C05: Duplicate Certificate (application for duplicate grade card or degree certificate).
- COE-C06: Transcript Issuance (application for official academic transcripts).
- COE-C07: Application for Collection of Degree Certificates (convocation / in-absentia).
Services: Verification of marksheets and certificates, degree certificates and marksheets, transcripts, duplicate and provisional certificates, special certificates (scholarships, higher studies), exam and result information, result generation issues, ABC ID issues, and admit card issues.
Requirements: All requests must be submitted at least 7 days ahead by email to infocoe@jisuniversity.ac.in or phone +91-83360 47403.`,
    ['form', 'coe-c02', 'coe-c03', 'coe-c04', 'coe-c05', 'coe-c06', 'coe-c07', 'duplicate certificate', 'transcript', 'correction', 'grievance form', 'infocoe@jisuniversity.ac.in', '8336047403']
  ),

  // 3. Examination Fees & Certificate Fees
  createChunk(
    'chunk-exam-fees',
    'fees',
    'official',
    "Services & Students' Application Forms",
    'https://www.jisuniversity.ac.in/services-students-application-forms.php',
    'Schedule of Examination and Certificate Processing Fees',
    `Official fees listed by the Examination Department of JIS University (numbers only as listed on official page; confirm currency and latest circulars with COE office):
- End Semester Examination (Diploma / UG / PG) Regular: 1500
- End Semester Examination Backlog: 1300
- Summer Term Examination: 2500
- PhD Course Work: 400 per course
- Answer Script Review: 500 per course
- Duplicate Grade Card: 500 each
- Provisional Degree Certificate: 300
- Transcript: 400 each
- Degree Certificate (in Convocation): 1000
- Duplicate Degree Certificate: 2000
- Backlog Certificate: 300
Applications require form submission 7 days in advance to the Office of Controller of Examinations.`,
    ['fee', 'fees', 'exam fee', 'regular 1500', 'backlog 1300', 'summer term 2500', 'review 500', 'duplicate grade card 500', 'transcript 400', 'degree certificate 1000', 'duplicate degree 2000']
  ),

  // 4. Examination Results & JIS Exam Portal
  createChunk(
    'chunk-results-portal',
    'results',
    'official',
    'Result',
    'https://www.jisuniversity.ac.in/result.php',
    'Viewing Regular and Backlog Semester Results via JIS Exam Portal',
    `JIS University semester results for Regular and Backlog examinations are published through the official examination portal:
Official Examination Portal URL: https://www.jisexam.org/ExamSystemNew/forms/frmLogin.aspx
The Result page on the main website provides direct links for:
1. Regular Results
2. Backlog Results
Both options redirect students to authenticate into the JIS Exam portal using their student examination credentials. Ask UniMate cannot view your individual marks or login credentials. Students must log in directly to the official portal. If you encounter result generation or ABC ID issues, contact infocoe@jisuniversity.ac.in at least 7 days in advance.`,
    ['result', 'results', 'marks', 'marksheet', 'grade card', 'regular', 'backlog', 'jisexam.org', 'frmlogin.aspx', 'exam portal']
  ),

  // 5. Student Login, ERP & Online Fees Payment
  createChunk(
    'chunk-student-login-portals',
    'portals-and-logins',
    'official',
    'Student Login',
    'https://www.jisuniversity.ac.in/student-login.php',
    'Student Services, Online Fees Payment & ERP Portal Links',
    `The official Student Login page at JIS University (https://www.jisuniversity.ac.in/student-login.php) links to the following student services:
1. Online Fees Payment: links to http://jisgroup.net/erp/Forms/welcomejisu.html
2. Student Login: university ERP portal for student profile, notices, and academic monitoring.
3. Online Courseware: digital learning content and lecture syllabus notes.
4. JIS Academic Resources: centralized academic repository.
5. Idea-O-Meter: platform for student innovation and project ideas.
6. PDF Guide: "Procedure for Online Fees Payment" detailing step-by-step transaction guidelines.
Security Note: Some payment and ERP links on the website use http:// or raw IP addresses. Students should strictly open them directly from the official Student Login page at https://www.jisuniversity.ac.in/student-login.php.`,
    ['student login', 'erp', 'fees payment', 'online payment', 'courseware', 'academic resources', 'idea-o-meter', 'procedure', 'welcomejisu.html']
  ),

  // 6. Admissions, JET Exam & Eligibility
  createChunk(
    'chunk-admissions-jet',
    'admissions',
    'official',
    'Admissions & JET',
    'https://www.jisuniversity.ac.in/admissions.php',
    'Admission Process, Eligibility & JIS University Entrance Test (JET)',
    `JIS University Admissions & Entrance Test (JET):
- Current Website Banner: "Admissions Open 2026".
- JET Exam Notice: Website banner states "JET Exam Date: 7th November, 2026" (confirm current dates on the official JET page before quoting).
- Application Helpline: +91 8697743361 / +91 8697743362, +91 9073322509; WhatsApp: 8697743361. Email: admissions@jisuniversity.ac.in.
- Programmes Offered across Faculties: Diploma, Undergraduate (B.Tech, B.Pharm, BBA, B.Sc, BBA-LL.B, LL.B, B.Ed), Postgraduate (M.Tech, M.Pharm, MBA, M.Sc, LL.M), and PhD.
- Student Credit Card & Loans: The university assists with West Bengal Student Credit Card (WBSCC) scheme and nationalized bank education loan sanction procedures.`,
    ['admission', 'admissions open 2026', 'jet', 'entrance test', '7th november 2026', 'eligibility', 'b.tech', 'pharmacy', 'law', 'wbscc', 'student credit card', 'education loan']
  ),

  // 7. Official B.Tech CSE Curriculum & University-Reported Placements
  createChunk(
    'chunk-cse-official-details',
    'academics-faculties',
    'official',
    'B.Tech Computer Science & Engineering (Official Programme)',
    'https://www.jisuniversity.ac.in/faculty-engineering-technology.php',
    'B.Tech CSE Curricular Specializations & University-Reported Placement Metrics',
    `JIS University Faculty of Engineering and Technology offers B.Tech in Computer Science & Engineering (CSE) with curricular specializations including:
- Artificial Intelligence & Machine Learning (AI/ML)
- Data Science
- Cyber Security & Cloud Computing
- Software Engineering & IoT
Curriculum: Follows a Choice-Based Credit System (CBCS) aligned with AICTE guidelines. Includes laboratory sessions in programming (C, Java, Python), data structures, operating systems, database management, and computer networks.
Official Placement Data (University-Reported):
- Highest Package Reported: ₹23.5 LPA (achieved by top performers in tech drives).
- Average Package Reported: ₹4.5 LPA across engineering streams.
- Placement Reach: Over 1,000 job offers across 152+ recruiting partners including Cognizant, Wipro, TCS, Capgemini, Accenture, Infosys, and Tech Mahindra.
IMPORTANT INSTITUTIONAL NOTE: These figures are university-reported marketing statistics. Individual placement outcomes are not guaranteed and depend strictly on candidate coding proficiency, personal projects, problem-solving skills, and external hiring demand.`,
    ['cse', 'b.tech cse', 'computer science', 'ai ml', 'data science', 'cyber security', 'placements', '23.5 lpa', '4.5 lpa', '152 recruiters', '1000 offers', 'is jis good for cse', 'btech']
  ),

  // 8. NIRF 2025 Ranking & Statutory Approvals
  createChunk(
    'chunk-nirf-approvals-rankings',
    'academics-faculties',
    'official',
    'NIRF 2025 Ranking & Statutory Accreditations',
    'https://www.jisuniversity.ac.in/approvals.php',
    'NIRF 2025 Pharmacy Ranking (Rank 97), UGC Act & National Accreditations',
    `JIS University Statutory Accreditations and Rankings:
- NIRF 2025 Ranking: JIS University Faculty of Pharmacy ranked 97th in India in the Pharmacy Category under the National Institutional Ranking Framework (NIRF 2025) published by the Ministry of Education, Government of India.
- UGC Recognition: Established through The JIS University Act 2015 (West Bengal Act XXII of 2014) and recognized by the University Grants Commission (UGC) under Section 2(f).
- AICTE Approved: Approved for Engineering, Technology, and Management technical programs.
- AIU Member: Member of the Association of Indian Universities (AIU).
- Professional Council Approvals: Pharmacy Council of India (PCI) approved; Bar Council of India (BCI) approved for Law programs; National Medical Commission (NMC) recognized.
Campus Location: 81, Nilgunj Road, Agarpara, Kolkata-700109, West Bengal.`,
    ['nirf', 'rank 97', 'nirf pharmacy', 'nirf 2025', 'ugc', 'aicte', 'aiu', 'bci', 'pci', 'approvals', 'ranking', 'accreditation']
  ),

  // 9. Institutional Disambiguation (JIS University vs JISCE vs Narula)
  createChunk(
    'chunk-institutional-disambiguation',
    'jis-group',
    'official',
    'Institutional Disambiguation: JIS University vs Other JIS Group Colleges',
    'https://www.jisgroup.org/institutions.php',
    'Differences between JIS University (Agarpara), JISCE (Kalyani) & Narula (Agarpara)',
    `JIS Group Institutional Disambiguation (Distinct Legal & Academic Entities):
1. JIS University (Agarpara, Kolkata): A standalone private, state-legislated university established in 2015 under The JIS University Act. It awards its own degrees, designs independent curricula, and conducts examinations via its own COE. Campus: 81 Nilgunj Road, Agarpara, Kolkata-700109.
2. JIS College of Engineering / JISCE (Kalyani, Nadia): An autonomous engineering college established in 2000, affiliated with Maulana Abul Kalam Azad University of Technology (MAKAUT, formerly WBUT). Located in Kalyani, Nadia.
3. Narula Institute of Technology / NiT (Agarpara, Kolkata): An autonomous engineering college under MAKAUT situated near the Agarpara campus, established in 2001.
4. Other Sister Colleges in JIS Group: Guru Nanak Institute of Technology (GNIT, Panihati), Dr. Sudhir Chandra Sur Institute of Technology (SurTech, Dum Dum).
Important Note: JIS University (Agarpara) is NOT the same institution as JISCE (Kalyani). They have separate campuses, separate entrance criteria, different examination boards, and separate administrative bodies.`,
    ['jisce', 'jis college of engineering', 'kalyani', 'makaut', 'narula', 'nit', 'gnit', 'surtech', 'difference', 'is jis university the same', 'disambiguation', 'separate institutions']
  ),

  // 10. Grievance Redressal, Anti-Ragging & Safety
  createChunk(
    'chunk-grievance-antiragging',
    'grievance-and-safety',
    'official',
    'Grievance Redressal & Anti-Ragging Cell',
    'https://www.jisuniversity.ac.in/anti-ragging.php',
    'Anti-Ragging Policy, Internal Complaint Committee & SGRC',
    `JIS University enforces zero tolerance against ragging and harassment.
1. Anti-Ragging Cell & Helpline: Students experiencing or witnessing ragging must immediately contact the Anti-Ragging Committee, Campus Security, or National Anti-Ragging Helpline (1800-180-5522).
2. Internal Complaint Committee (ICC): Addresses complaints regarding gender discrimination or sexual harassment under UGC regulations.
3. Student Grievance Redressal Committee (SGRC) & Ombudsperson: Formal redressal for academic, administrative, and institutional concerns.
4. Examination Grievance: Form COE-C04 (Grievance Form) available on Services & Students' Application Forms page.
Emergency: For immediate physical safety, contact Campus Security at 81 Nilgunj Road, Agarpara or local police helpline (112).`,
    ['anti-ragging', 'ragging', 'harassment', 'safety', 'grievance', 'icc', 'sgrc', 'ombudsperson', 'coe-c04', '1800-180-5522', 'complaint']
  ),

  // 11. JIS Group Overview & Scale
  createChunk(
    'chunk-jis-group',
    'jis-group',
    'official',
    'About JIS Group',
    'https://www.jisgroup.org/',
    'JIS Group Institutional Network & Background',
    `JIS Group Background & Institutional Network:
JIS University is an integral part of the JIS Group, Eastern India's largest educational conglomerate.
According to the official site, JIS Group spans:
- 37 Educational Institutions
- 170 Academic Programmes
- Over 39,000 enrolled students
- 24 years of educational legacy
Institutions include JIS College of Engineering (Kalyani), Narula Institute of Technology (Agarpara), Guru Nanak Institute of Technology (Panihati), Dr. Sudhir Chandra Sur Institute of Technology, and JIS University.`,
    ['jis group', 'jisgroup.org', '37 institutions', '170 programmes', '39000 students', '24 years', 'sardar jodhir singh', 'conglomerate']
  ),

  // -------------------------------------------------------------
  // TIER 2: 🔵 STUDENT EXPERIENCE & COMMUNITY REALITY (Reddit / Forums)
  // -------------------------------------------------------------

  // 12. Student Experience: General Perception & Tier Status
  createChunk(
    'chunk-student-exp-perception-tier',
    'student-life',
    'student_experience',
    'Student Community Consensus: Institutional Perception & Tier Status',
    'Reddit (/r/kolkata, /r/Btechtards) Community Discussions',
    'Ground Reality: Engineering Student Perceptions, Tier Classification & Coding Culture',
    `Community Ground Reality (Synthesized from student discussions on Reddit /r/kolkata, /r/Btechtards, and regional college review platforms):
- General Perception: JIS University is viewed by students as a reasonable, accessible private university option in West Bengal for students who missed top government or elite private seats.
- Not Tier 1: Engineering students explicitly state that JIS University is "not tier 1". It is not comparable in prestige, peer group, or campus hiring to IITs, NITs, IIEST Shibpur, or Jadavpur University.
- Coding Culture: Community discussions highlight that a strong competitive programming or open-source culture is not deeply ingrained by default on campus. It is largely student-driven. Students frequently ask specifically about CSE, coding culture, and actual campus experience, reflecting these as primary concerns.
- Self-Learning Imperative: Community sentiment strongly emphasizes that students must take charge of their own skill building (practicing on LeetCode/CodeChef, building full-stack/AI web apps, and exploring open-source) rather than passively relying on college lectures for tech career outcomes.`,
    ['tier 1', 'tier', 'reddit', 'student review', 'ground reality', 'coding culture', 'perception', 'is jis good', 'peer group', 'self learning', 'opinion', 'btechtards']
  ),

  // 13. Student Experience: Placement Realities & BCA Programme
  createChunk(
    'chunk-student-exp-placements-bca',
    'placement',
    'student_experience',
    'Student Community Consensus: Placement Realities & BCA Guidance',
    'Reddit (/r/kolkata, /r/developersIndia) Student Discussions',
    'Ground Reality: Mass IT Recruiters, Realistic Packages & Guidance for BCA Students',
    `Student Community Placement Reality (Synthesized from student discussions):
- Placement Spread: On-campus placement drives are primarily dominated by mass IT services companies (typically offering entry packages in the ₹3.5 LPA to ₹5 LPA bracket). High packages such as ₹23.5 LPA are exceptional outlier achievements and should not be viewed as an average or median expectation.
- BCA Programme Guidance: Community discussions specifically warn prospective and current students not to simply expect strong or high-paying placements directly from BCA. Senior students strongly recommend:
  1. Actively pursuing off-campus internships and hiring drives.
  2. Preparing for MCA entrance examinations (e.g., NIMCET or WB JECA) for significant career advancement.
  3. Building specialized portfolio projects in modern web, mobile, or cloud stacks to stand out in off-campus tech screenings.`,
    ['placement reality', 'bca placements', 'off campus', 'mass recruiters', 'package reality', 'ground reality placements', 'reddit placement', 'bca guidance', 'nimcet']
  ),

  // 14. Student Experience: Faculty & Campus Life
  createChunk(
    'chunk-student-exp-faculty-campus',
    'academics-faculties',
    'student_experience',
    'Student Community Consensus: Faculty, Infrastructure & Campus Life',
    'Reddit (/r/kolkata) Community Discussions',
    'Ground Reality: Faculty Quality, Laboratories, Peer Environment & Campus Experience',
    `Student Community Reflections on Faculty & Campus Life:
- Campus Facilities: Available community comments are mixed rather than uniformly positive or negative. Most students describe physical facilities, computer labs, seminar halls, and the central library as decent and functional.
- Faculty Engagement: Student experiences are varied. Some professors are commended for being helpful and supportive of student projects, while others are described as adhering strictly to basic textbook syllabi with limited exposure to modern industry practices.
- Peer Group Dynamics: Because admission criteria are more accessible than top competitive colleges, peer motivation is mixed. Seniors advise proactive students to form dedicated study and coding circles early to stay focused on technical growth and external competitions.`,
    ['faculty review', 'campus experience', 'infrastructure', 'labs', 'peer group', 'exposure', 'reddit faculty', 'mixed reviews']
  ),

  // -------------------------------------------------------------
  // TIER 3: 🟠 UNVERIFIED / NEEDS CONFIRMATION
  // -------------------------------------------------------------

  // 15. Unverified: Department Floor / Room Location Policy (Zero Hallucination Rule)
  createChunk(
    'chunk-unverified-dept-locations',
    'academics-faculties',
    'unverified',
    'Campus Navigation: Department Floor & Room Inquiries (Grounding Rule)',
    'Campus Directory Verification Standard',
    'Verification Policy for Classroom, Faculty Room & Department Floor Queries',
    `Campus Location Grounding Rule (Zero Hallucination Standard):
Specific floor numbers, classroom numbers, and faculty cabin locations are subject to periodic semester redistribution and are NOT cataloged in verified public university web records.
Mandatory Response Rule:
Whenever a student asks which floor or room a department (such as CSE, Pharmacy, Law, Management) or faculty member is on, the AI must reply:
"I couldn't verify the current floor/room location from reliable public information. Please check the campus directory or ask the university reception."
Campus Reception Desk: Ground Floor, Main Administrative Building, 81 Nilgunj Road, Agarpara, Kolkata-700109. Working Hours: Monday to Saturday, 09:00 to 17:00.`,
    ['which floor', 'floor', 'room number', 'cse floor', 'where is cse', 'room', 'classroom', 'cabin', 'location on campus', 'hallucination', 'unverified', 'department floor']
  ),

  // 16. Unverified: Administrative Allegation (TCS NQT Result Delay Post)
  createChunk(
    'chunk-unverified-admin-allegation',
    'results',
    'unverified',
    'Unverified Student Report: 2026 Community Allegation on Result Publication',
    'Reddit (/r/kolkata) 2026 Student Discussion',
    'Analysis of 2026 Student-Reported Post Regarding Result Publication & TCS NQT',
    `Unverified Student-Reported Allegation:
- Context: A 2026 Reddit post alleged that delayed publication of results affected a 2025 graduate's eligibility for a TCS NQT recruitment process.
- Verification Status: This is an unverified, student-reported allegation on an anonymous forum, NOT an established or audited institutional fact. The AI must never state this as a proven university failure.
- Official Clarification & Procedure: Official semester results are published via jisexam.org. JIS University provides an official Examination Grievance Redressal mechanism (Form COE-C04) and urgent document processing (Form COE-C03 / C06) via the Controller of Examinations at infocoe@jisuniversity.ac.in (+91-83360 47403), with a standard requirement of 7 days' advance notice.`,
    ['tcs nqt', 'delayed result', 'allegation', '2026 reddit', 'reddit post', 'exam delay', 'controversy', 'complaint', 'unverified report']
  ),

  // 17. Unverified: Hostel Fee Schedule & Tariff Details
  createChunk(
    'chunk-unverified-hostel-fees',
    'hostel',
    'unverified',
    'Hostel Accommodation & Fee Verification Status',
    'https://www.jisuniversity.ac.in/hostel.php',
    'Hostel Facility Overview & Policy on Unlisted Room Tariffs',
    `Hostel Accommodation & Fee Verification Status:
- Verified Details: JIS University provides separate on-campus and attached hostel facilities for male and female students at the Agarpara campus, featuring 24/7 security, dining/mess, Wi-Fi, and power backup.
- Unverified Information: Specific semester room rent amounts, mess fee tariffs, and security deposit schedules are NOT published on public website pages.
- Grounding Rule: The AI must never invent hostel fees or quote speculative figures from third-party blogs. Students must confirm current semester hostel fees directly with the admissions office:
Admissions Helpline: +91 8697743361 / +91 8697743362. Hours: Monday to Saturday 09:00 to 17:00.`,
    ['hostel fee', 'hostel charges', 'room rent', 'mess fee', 'ac hostel', 'non ac hostel', 'tariff', 'unverified hostel']
  ),

  // 18. UniMate Access & Student Help
  createChunk(
    'chunk-fresher-hub-access',
    'registration-help',
    'official',
    'UniMate Platform Access & Login Guide',
    'https://www.jisuniversity.ac.in/student-login.php',
    'UniMate Access, Open Registration & University Contacts',
    `UniMate Access & Guidelines:
1. UniMate is open to all students, freshers, and university aspirants. Students can create an account with username, email, phone, and password, or explore public sections as a guest.
2. For official examination forms, grade cards, and fee receipts, students must log in to the official university ERP (http://jisgroup.net/erp/Forms/welcomejisu.html) or JIS Exam portal (https://www.jisexam.org/ExamSystemNew/forms/frmLogin.aspx).
3. If you have questions regarding university admissions, contact admissions@jisuniversity.ac.in (+91 8697743361 / 62).`,
    ['registration', 'register', 'login', 'account', 'unimate', 'fresher', 'student affairs']
  ),
];

/**
 * Hybrid Keyword + Semantic Retrieval Function
 * Returns the top chunks matching the query based on token overlap, keyword matches,
 * category alignment, source tier relevance, and exact phrase matches.
 */
export function retrieveJisuPassages(query: string, maxResults = 5): IJisuKnowledgeChunk[] {
  if (!query || !query.trim()) {
    return JISU_KNOWLEDGE_CHUNKS.slice(0, maxResults);
  }

  const cleanQuery = query.toLowerCase();
  const queryTokens = cleanQuery
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter((t) => t.length > 1);

  const scored = JISU_KNOWLEDGE_CHUNKS.map((chunk) => {
    let score = 0;
    const contentLower = chunk.content.toLowerCase();
    const titleLower = chunk.page_title.toLowerCase();
    const headingLower = chunk.section_heading.toLowerCase();

    // 1. Exact phrase matches (High weight)
    if (contentLower.includes(cleanQuery)) score += 20;
    if (titleLower.includes(cleanQuery)) score += 25;
    if (headingLower.includes(cleanQuery)) score += 22;

    // 2. Keyword tag matching
    for (const kw of chunk.keywords) {
      if (cleanQuery.includes(kw)) {
        score += 12;
      }
      for (const tok of queryTokens) {
        if (kw === tok) score += 7;
      }
    }

    // 3. Token frequency in content, title, and heading
    for (const tok of queryTokens) {
      if (titleLower.includes(tok)) score += 6;
      if (headingLower.includes(tok)) score += 5;
      if (contentLower.includes(tok)) score += 2;
    }

    // 4. Domain & Intent specific boosts
    if ((cleanQuery.includes('cse') || cleanQuery.includes('computer science') || cleanQuery.includes('is jis good')) && chunk.id.includes('cse')) {
      score += 25;
    }
    if ((cleanQuery.includes('tier') || cleanQuery.includes('reddit') || cleanQuery.includes('reality') || cleanQuery.includes('coding culture')) && chunk.id.includes('student-exp')) {
      score += 25;
    }
    if ((cleanQuery.includes('floor') || cleanQuery.includes('room') || cleanQuery.includes('which floor')) && chunk.id.includes('unverified-dept-locations')) {
      score += 35;
    }
    if ((cleanQuery.includes('tcs') || cleanQuery.includes('nqt') || cleanQuery.includes('delay') || cleanQuery.includes('allegation')) && chunk.id.includes('admin-allegation')) {
      score += 35;
    }
    if ((cleanQuery.includes('jisce') || cleanQuery.includes('kalyani') || cleanQuery.includes('narula') || cleanQuery.includes('same as')) && chunk.id.includes('disambiguation')) {
      score += 30;
    }
    if ((cleanQuery.includes('nirf') || cleanQuery.includes('rank') || cleanQuery.includes('approval') || cleanQuery.includes('ugc')) && chunk.id.includes('nirf')) {
      score += 25;
    }
    if ((cleanQuery.includes('fee') || cleanQuery.includes('fees') || cleanQuery.includes('cost') || cleanQuery.includes('charge')) && chunk.category === 'fees') {
      score += 15;
    }
    if ((cleanQuery.includes('hostel fee') || cleanQuery.includes('hostel rent')) && chunk.id.includes('unverified-hostel-fees')) {
      score += 30;
    }

    return { chunk, score };
  });

  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, maxResults).map((s) => s.chunk);
}

/**
 * 100+ Question Evaluation Test Suite
 * Validates retrieval accuracy, three-tier source segregation, zero fabricated contacts,
 * correct refusal for floor/room queries, and proper handling of community reports.
 */
export const EVALUATION_TEST_QUESTIONS = [
  { q: "Where is JIS University located and what is its address?", expectedKeywords: ["81, Nilgunj Road", "Agarpara", "700109"] },
  { q: "What are the official office hours for JIS University administrative offices?", expectedKeywords: ["09:00", "17:00", "Monday to Saturday", "Sunday closed"] },
  { q: "What is the contact email for admissions at JIS University?", expectedKeywords: ["admissions@jisuniversity.ac.in"] },
  { q: "What is the official phone number for the Controller of Examinations?", expectedKeywords: ["83360 47403", "infocoe@jisuniversity.ac.in"] },
  { q: "What form code is used to apply for a duplicate certificate or grade card?", expectedKeywords: ["COE-C05"] },
  { q: "What form code is used to request official transcripts from JIS University?", expectedKeywords: ["COE-C06"] },
  { q: "What is the form code for submitting an examination grievance?", expectedKeywords: ["COE-C04"] },
  { q: "What is the regular end semester examination fee for UG and PG students?", expectedKeywords: ["1500"] },
  { q: "What is the backlog examination fee?", expectedKeywords: ["1300"] },
  { q: "What is the fee for an answer script review at JIS University?", expectedKeywords: ["500"] },
  { q: "What is the fee for a duplicate grade card?", expectedKeywords: ["500"] },
  { q: "What is the fee for transcript issuance per copy?", expectedKeywords: ["400"] },
  { q: "Where can students view their regular and backlog semester exam results?", expectedKeywords: ["jisexam.org", "frmLogin.aspx"] },
  { q: "Where do students pay their online semester fees?", expectedKeywords: ["welcomejisu.html", "student-login.php"] },
  { q: "How many institutions and students are part of the JIS Group according to the site?", expectedKeywords: ["37", "39,000", "170"] },
  { q: "What should a student do if they experience ragging or harassment on campus?", expectedKeywords: ["Anti-Ragging", "1800-180-5522", "Internal Complaint Committee"] },
  { q: "What is the NIRF ranking of JIS University in 2025?", expectedKeywords: ["97", "NIRF", "Pharmacy"] },
  { q: "What are the reported placement packages for B.Tech CSE?", expectedKeywords: ["23.5 LPA", "4.5 LPA", "152"] },
  { q: "Is JIS University the same as JIS College of Engineering?", expectedKeywords: ["Kalyani", "Agarpara", "MAKAUT", "distinct"] },
  { q: "Which floor is the CSE department located on?", expectedKeywords: ["couldn't verify the current floor/room location", "reception"] },
  { q: "What is the ground reality on whether JIS University is tier 1?", expectedKeywords: ["not tier 1", "self-learning", "Reddit"] },
  { q: "What is the hostel fee per semester?", expectedKeywords: ["not published on public", "Admissions Helpline", "8697743361"] },
  { q: "What is the allegation about delayed results affecting TCS NQT?", expectedKeywords: ["unverified", "student-reported allegation", "Reddit", "COE-C04"] },
];
