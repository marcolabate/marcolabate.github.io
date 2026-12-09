export type SoftwareQaSection = {
 title:string;
 description:string;
 points:string[];
};

export type RoleProgressionStep = {
 title:string;
 period:string;
};

export type SoftwareQaExperience = {
 companyName:string;
 logoSrc:string;
 logoAlt:string;
 fallbackInitials:string;
 role:string;
 roleProgression?:RoleProgressionStep[];
 engagementType:string;
 date:string;
 tags:string[];
 description:string;
 bullets:string[];
};

export const softwareQaExperience: SoftwareQaExperience[] = [
 {
  companyName:'IBM',
  logoSrc:'/assets/company-logos/ibm.svg',
  logoAlt:'IBM logo',
  fallbackInitials:'IBM',
  role:'QA Consultant / Test Analyst',
  engagementType:'Consulting engagement · completed',
  date:'Sep 2023 – Jun 2025',
  tags:['Banking','Finance','UAT','Regression','Mobile / Web'],
  description:'Supported QA activities across banking and financial services projects, covering functional testing, regression, requirements analysis, test case design, defect tracking and stakeholder-facing QA updates across mobile and web platforms.',
  bullets:['Banking and financial services QA','Mobile and web application testing','Requirements analysis and test scenario design','Functional, regression and end-to-end testing','Defect reporting, follow-up and stakeholder communication']
 },
 {
  companyName:'Kosmoy',
  logoSrc:'/assets/company-logos/kosmoy.svg',
  logoAlt:'Kosmoy logo',
  fallbackInitials:'K',
  role:'Senior QA, Security Testing & Process Quality Lead',
  roleProgression:[
   {title:'Senior QA, Security Testing & Process Quality Lead',period:'Sep 2026 – Present'},
   {title:'Senior QA Lead',period:'Jun 2025 – Present'}
  ],
  engagementType:'Freelance / consulting engagement · ongoing',
  date:'Jun 2025 – Present',
  tags:['QA & Security Lead','Process Quality','OWASP ZAP','ISO Readiness','Xray'],
  description:'Sole QA owner on an AI-powered modular platform. Built the QA function from scratch in June 2025 and expanded scope in September 2026 across platform security testing, release readiness, and company-wide process quality.',
  bullets:[
   'Final UAT sign-off and release gate before every platform rollout',
   'Built and run security testing: OWASP ZAP, dependency and API scans, and multi-tenant isolation',
   'Enterprise identity and cost governance QA: RBAC/ABAC, SSO, audit logging, and FinOps',
   'Leading the company-wide quality system: process documentation, delivery map with quality gates, role/access mapping, and ISO-based gap analysis for regulated-customer audit readiness',
   'Xray test management and API-first automation with AI-assisted test derivation',
   'End-to-end QA process design, AI failure-mode exploratory testing, and UX/UI friction reviews'
  ]
 },
 {
  companyName:'TXT Group',
  logoSrc:'/assets/company-logos/txt-group.png',
  logoAlt:'TXT Group logo',
  fallbackInitials:'TXT',
  role:'Senior QA Finance Consultant',
  engagementType:'Freelance / consulting engagement · completed',
  date:'Mar 2026 – Sep 2026',
  tags:['Finance','UAT','Oracle SQL','XML','Defect Analysis'],
  description:'Supported UAT, data validation and defect analysis for enterprise finance systems, focusing on accounting flows, electronic invoicing, Oracle SQL/PLSQL checks, XML validation and business-critical workflow verification.',
  bullets:['UAT test case design and execution','Oracle SQL and PL/SQL validation','XML, logs and workflow state checks','Finance and invoicing workflow testing','Defect reports with technical evidence and impact assessment']
 }
];

export const softwareQaSections: SoftwareQaSection[] = [
 {
  title:'Enterprise QA & UAT',
  description:'Supported Software QA across enterprise, finance and banking environments, with a focus on functional testing, UAT, regression coverage, requirements validation and end-to-end workflow verification. This work helped translate business expectations into stable scenarios, clear documentation and actionable defects.',
  points:['UAT planning and execution','Functional and regression testing','Requirements validation','Test case and testbook maintenance','End-to-end workflow validation','Release-readiness checks']
 },
 {
  title:'SQL, Data & Backend Validation',
  description:'A significant part of my Software QA work involves using SQL and backend evidence to validate data consistency, process states, logs, XML payloads and workflow outcomes. This helps turn unclear issues into reproducible defects with stronger technical evidence.',
  points:['Oracle SQL and PL/SQL checks','Data consistency validation','XML and log investigation','Workflow state verification','Controlled UAT dataset preparation','Technical evidence for defect analysis']
 },
 {
  title:'QA Ownership, Security & Process Quality',
  description:'Worked as sole QA, security testing, and process quality lead inside a fast-moving Agile AI-platform team, building quality practices from scratch and expanding into security testing, governance validation, company-wide ISO-aligned quality systems, Xray/API automation, and final UAT release sign-off.',
  points:['End-to-end QA process definition and release gates','Company-wide quality system, delivery map, and ISO-based audit readiness','OWASP ZAP, dependency/API scans, and multi-tenant isolation','RBAC/ABAC, SSO, audit logging, and FinOps validation','Xray test management and API-first automation','AI failure-mode exploratory testing and UX/UI friction reviews']
 },
 {
  title:'Stakeholder Communication',
  description:'Acted as a quality reference point across technical teams, business stakeholders and clients. Focused on making risks, blockers, defects and QA status clear, actionable and easy to track.',
  points:['Clear defect reports','Status updates and QA summaries','Risk and blocker communication','Collaboration with developers, analysts and stakeholders','Translating technical issues into practical impact']
 }
];
