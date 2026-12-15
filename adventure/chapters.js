// Board labels, scenery and ticket details in chronological order.
const chapters = [
 {
  year:2014, stop:'CRM & Product Analytics', company:'Multiple companies', dates:'2014 – 2019',
  title:'CRM & Product Analytics', scene:'market', view:'Morning market with red lanterns',
  summary:'I started with customer loyalty programs and learned to follow the data from a campaign to a product decision.',
  highlights:['87% sales lift in CRM campaigns','25% growth in daily active users and conversion'],
  details:['Kaytune CRM · 2014–16 — I managed loyalty programs and tested campaigns that contributed to an 87% sales lift.',
   'Bits x Bites · 2016–17 — I digitized supply-chain workflows and built sales and operations dashboards.',
   'Codementor · 2019 — I ran growth experiments and analyzed conversion funnels. Daily active users and conversion increased by 25%.'],
  tools:'A/B testing · Tableau · Funnel analysis'
 },
 {
  year:2020, stop:'Advertising Analytics', company:'Cognitiv', dates:'Nov 2020 – Jun 2022',
  title:'Data Analyst → Senior Data Analyst', scene:'city', view:'City lights and advertising displays at night',
  summary:'I built the pipelines behind advertising experiments and measured how much additional performance our models delivered.',
  highlights:['Over 1 billion log records','7.46× return on ad spend'],
  details:['Data Analyst · Nov 2020 – Apr 2022 — I built dashboard backends and data pipelines for over a billion records. Statistical evaluation informed recommendations that delivered 23% incrementality in model-based strategies.',
   'Senior Data Analyst · Apr – Jun 2022 — I worked with Strategy on segmentation, bidding and experiment design for prospecting and retargeting. The work drove a 96% conversion lift.'],
  tools:'Data pipelines · Segmentation · Experiment design',link:'Observatory'
 },
 {
  year:2022, stop:'Sales Analytics', company:'DoorDash', dates:'Jun 2022 – Oct 2025',
  title:'Associate Manager', team:'Sales Analytics & Data Infrastructure', scene:'shops', view:'A delivery cyclist passing neighborhood restaurants',
  summary:'I built sales performance tools and used causal analysis to inform merchant growth plans.',
  highlights:['Quarterly disputes fell from ~250 to under 5','23% lift in first-month activation'],
  details:['I built attainment trackers and payout audits to help resolve discrepancies in sales compensation.',
   'My causal impact analysis informed New Verticals planning, contributing to a 26% quarter-over-quarter increase in GMV and a 23% lift in first-month merchant activation.'],
  tools:'SQL · Snowflake · Causal inference',link:'Observatory'
 },
 {
  year:2025, stop:'Analytics Engineering', company:'DoorDash', dates:'Oct 2025 – Jun 2026',
  title:'Staff Analytics Engineer',team:'GTM Data',scene:'harbor',view:'Brick factory and sailboats on the harbor',
  summary:'I led an eight-person CRM migration and rebuilt how we matched merchant accounts.',
  highlights:['2× merchant onboarding volume','Deduplication in under 5 minutes'],
  details:['I defined extraction criteria and sources of truth, built the presale pipeline and oversaw vendor delivery. Automated reconciliation helped keep manual fixes below 5%.',
   'I built a self-service lead upload workflow and moved matching from individual lookups to set-based processing. Upload turnaround dropped from 30 days to one.'],
  tools:'Airflow · Python · Salesforce · Snowflake',link:'Data Factory'
 },
 {
  year:2026, stop:'Software Engineering', company:'DoorDash', dates:'Jun 2026 – Present',
  title:'Senior Software Engineer',team:'GTM & Merchant Engineering',scene:'bridge',view:'A suspension bridge and signal towers at dusk',
  summary:'I build real-time connections between merchant systems and the tools used for onboarding.',
  highlights:['Kafka-to-Salesforce event pipeline','Go and gRPC data sync service'],
  details:['I took ownership of a Kafka-to-Salesforce event pipeline in my first week in the role.',
   'I built a Go and gRPC service connecting first-party databases to Salesforce for a self-service merchant onboarding prototype. The Signal Tower illustrates event delivery using sample data.'],
  tools:'Kafka · Salesforce · Go · gRPC',link:'Signal Tower'
 }
]
