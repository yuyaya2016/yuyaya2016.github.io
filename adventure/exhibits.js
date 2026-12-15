const exhibits = {
 control: {
  title:'Migration Control', subtitle:'Salesforce CRM Migration & Data Modeling',
  tip:'Map legacy accounts, check the records and switch over to the new CRM.',
  study:'migration', flow:['Source records','Map accounts','Reconcile','Salesforce'],
  notes:['Choose a source of truth for each record before moving active sales work.','Resolve parent accounts before assigning merchants to avoid broken hierarchies.','Compare source and target counts and investigate exceptions. Counts alone cannot detect a wrong parent.','Switch over only after validation. Airflow automated transformation and checks during the migration.']
 },
 sorter: {
  title:'Lead Matching Machine', subtitle:'Self-Service Lead Upload & Deduplication Engine',
  tip:'Compare individual lookups with a single batch of account matches.',
  study:'factory', flow:['Lead list','Match accounts','Review','Salesforce'],
  notes:['The upload tool lets sales strategy submit a list directly.','Comparing records as a set replaces repeated individual lookups.','Ambiguous matches need review to avoid merging unrelated merchants.','The workflow handles multiple Salesforce objects. Upload turnaround fell from 30 days to one.']
 },
 signal: {
  title:'Signal Tower', subtitle:'Real-Time Data Pipelines',
  tip:'Trace a sample merchant event from Kafka to Salesforce and retry a failed delivery.',
  study:'events', flow:['Merchant event','Kafka','Processor','Salesforce'],
  notes:['A sample event records a merchant status change.','A stream separates the event producer from consumers.','A consumer can validate the payload before writing to the destination.','Retries can repeat a write. An event ID can help detect repeats in this illustrative design.']
 },
 plans: {
  title:'Blueprint Table', subtitle:'System Architecture',
  tip:'Unfold three diagrams and inspect the decisions behind each step.'
 }
}
cases.events=['Real-time merchant systems','Merchant systems need updates from upstream business events.','I took ownership of a Kafka-to-Salesforce event pipeline in my first week in the role. I also built a Go and gRPC data sync service for a self-service onboarding prototype.','The diagrams and retry scenarios here illustrate engineering concepts using fictional events.','Kafka · Salesforce · Go · gRPC']
const migrationSteps=[
 ['Inspect legacy records','Three stores are linked to two parent accounts. One store still points to an inactive account.','Inspect relationships'],
 ['Map the parent','ABC Liquor Store is still linked to the inactive ABC Co. account. Move it to ABC Retail. XYZ Market and MN Bakery stay with Valley Foods.','Apply mapping'],
 ['Validate the batch','All three merchants have active parents. Compare source and destination counts before cutover.','Run reconciliation'],
 ['Ready for cutover','3 of 3 rows matched. No missing parents in this example.','Switch to new CRM'],
 ['Migration complete','In the real migration I led eight people. Manual fixes stayed below 5% and the new system supported twice the onboarding volume.','Reset demo']
]
