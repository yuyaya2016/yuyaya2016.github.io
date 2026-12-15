// Label and doorway coordinates use the map's 800 × 450 design grid.
const places = {
  station: ['Career Station',184,61,0,'Follow my career from product analytics to software engineering.'],
  factory: ['Data Factory',424,52,1,'Explore Salesforce CRM migration, batch matching, real-time events and system blueprints.'],
  sky: ['Observatory',609,52,2,'Explore how I use data analysis and experimentation to inform business decisions.'],
  lab: ['Innovation Workshop',662,164,3,'Discover HavenStudio, AI validation, lead list cleaning and merchant onboarding.'],
  post: ['Post Office',548,278,4,'Download my résumé or get in touch by email or LinkedIn.'],
  home: ['Home',232,287,5,'Meet Joanna and learn about my background and education.'],
  cafe: ['Coffee Shop',107,171,6,'Take a break on the pier and meet a mysterious café regular.']
}
const destinationSubtitles = {
  station: 'Work Experience',
  factory: 'Data Engineering',
  sky: 'Analytics & Experimentation',
  lab: 'Applied AI & Prototyping',
  post: 'Contact & Résumé',
  home: 'About Me',
  cafe: 'Beyond Work',
  bag: 'Technical Skills'
}
const havenStudio = {
 story:'I built HavenStudio while looking for a home. I could picture how I wanted to live, but I found it hard to put that picture into search filters.',
 approach:'I describe my ideal home in my own words. An AI agent looks for homes on the market that match my description, giving me real listings to compare as I decide what to buy.',
 example:'I want to read in the morning sun, grow herbs outside and walk to a café on weekends.',
 clues:['An east-facing reading nook','A sunny balcony or garden','A café within walking distance']
}
const previews = {
  station: 'Explore my career timeline, roles and results.',
  projects: 'Browse engineering and analytics case studies.',
  bag: 'Technical skills · See where I use Python, SQL, Airflow and more.',
  map: 'Browse all seven stops and choose where to go next.',
  recruit: 'Go straight to my experience, projects, résumé and contact details.'
}
const profile = 'I’m Joanna Yeh, an analytics and data engineer based in Seattle. Over the past decade I’ve gone from studying customer behavior to building the pipelines behind merchant onboarding. I love finding the point where a better data model can change how a business works.'
const cases = {
  factory: ['Self-Service Lead Upload Tool & Account Deduplication Engine','Lead uploads could take a month. Duplicate accounts caused downstream errors.','I built a self-service Salesforce upload workflow and replaced record-by-record lookups with set-based matching.','Uploads fell from 30 days to one day. Deduplication fell from up to a week to under five minutes.','Python · Salesforce · Snowflake'],
  migration: ['Salesforce CRM Migration & Data Model Redesign','Duplicate records led to double assignment and incorrect onboarding.','I led an eight-person migration, defined sources of truth and built the presale pipeline. Airflow automated validation and reconciliation.','The new system supported twice the onboarding volume. Manual fixes stayed below 5%.','Salesforce · Airflow · Snowflake · Data modeling'],
  ads: ['Testing advertising strategies','How could we improve conversion for prospecting and retargeting campaigns?','At Cognitiv, I worked with Strategy on audience segmentation, bidding and experiment design.','The work drove a 96% lift in conversion.','Experiment design · Audience segmentation'],
  payouts: ['Auditing sales incentives','Why were sales reps disputing their compensation?','At DoorDash, I built attainment trackers and payout audits to identify and resolve discrepancies.','Quarterly disputes fell from about 250 to fewer than five.','Sales analytics · Payout reconciliation'],
  sky: ['Measuring merchant growth','Which initiatives were helping merchants grow?','I used causal impact analysis to estimate what would have happened without an initiative and inform New Verticals planning.','The work contributed to a 26% quarterly GMV increase and a 23% lift in first-month activation.','Causal inference · SQL · Experimentation'],
  lab: ['A second set of eyes','How do you validate a migration while sales is still running?','An AI validation agent supported automated checks alongside Airflow reconciliation and row counts.','Across the migration, manual fixes stayed below 5%.','AI validation · Data quality · Airflow'],
  cleaning: ['LLM-Assisted Data Cleaning for the Lead List Upload Tool','Inconsistent addresses, postal codes and phone numbers can cause Salesforce lead uploads to fail.','I’m piloting an LLM-assisted cleaning step in the self-service lead upload tool to suggest corrections before submission.','Pilot in progress. The goal is to reduce failed uploads and manual corrections.','LLMs · Python · Salesforce · Data quality · Data validation']
}
const contactLinks = '<a href="mailto:joannayeh01@gmail.com">joannayeh01@gmail.com</a> · <a href="https://www.linkedin.com/in/yu-an-yeh/">LinkedIn</a> · <a href="https://github.com/yuyaya2016">GitHub</a><p><a class="primary" download href="../files/Joanna-Yeh-Resume.pdf">Download résumé ↓</a></p>'
