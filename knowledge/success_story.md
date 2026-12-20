# Success Stories — GM Tech Partner

Last updated: 2026-12-20

Register of all success stories (client projects). For roles and people see [team.md](team.md).

The website ([success-stories.html](../success-stories.html)) only shows projects marked `Publishable: Yes`
or `Anonymous`; this file also keeps confidential and ongoing ones.

> **Prior experience.** Projects P-01 → P-15 were delivered by the Founder before GM Tech Partner
> was established, as a consultant or employee of other companies. Client and company names are
> anonymised.

## Index

| ID | Project name | Sector | Client | Area | Publishable |
|----|---------|--------|--------|------|-------------|
| P-01 | Near real-time data lake and data activation | Media | Italian media group | Data | Anonymous |
| P-02 | Multi-entity accounting data migration | Media | UK media company | Data | Anonymous |
| P-03 | Serverless data lake on AWS | Energy & utilities | Italian multi-utility | Data | Anonymous |
| P-04 | Trusted data layer | Financial services | UK fintech (online mortgages) | Data | Anonymous |
| P-05 | Real-time transaction fraud detection | Banking | UK digital bank | Data | Anonymous |
| P-06 | Real-time and batch data lake for market data | Financial information | Global commodity data provider | Data | Anonymous |
| P-07 | Microservices migration to Azure | Banking | International investment bank | Cloud | Anonymous |
| P-08 | PaaS insurance platform on Azure | Insurance | Specialist insurer (UK) | Full-stack | Anonymous |
| P-09 | Data warehouse for mortgage remediation | Banking | Retail bank (Ireland/UK) | Data | Anonymous |
| P-10 | Current account remediation | Banking | Major UK retail bank | Data | Anonymous |
| P-11 | Lambda architecture and Hadoop cluster | IT services | International IT consultancy | Data | Anonymous |
| P-12 | Basel III regulatory reporting | Banking | European banking group (Luxembourg) | Data | Anonymous |
| P-13 | Economic analysis platform | Public finance | International financial institution | Data | Anonymous |
| P-14 | Shared service centre architecture | Banking | European custodian bank | Strategy | Anonymous |
| P-15 | Back Office and Middle Office software | Asset management | Asset management company (Luxembourg) | Full-stack | Anonymous |

**Allowed values**
- **Area:** Data · AI · Full-stack · Cloud · Strategy (the website shows a filter for each area that has at least one publishable project)
- **Publishable:** Yes (client-approved) · Anonymous (publishable without the client's name) · No

---

## Template

Copy this block for each new project.

```markdown
### P-XX — Project name
- **Project name:** name shown on the website (story title)
- **Client:** name (or anonymous description for the website)
- **Sector:**
- **Area:** Data | AI | Full-stack | Cloud | Strategy
- **Publishable:** Yes | Anonymous | No
- **Team:** lead (Founder/Principal) + Associates involved
- **Challenge:** the client's problem before the project
- **Approach:** what we did and how
- **Outcome:** measurable results (figures, time, cost)
- **Stack:** technologies
- **Notes:** references, contacts, available material
```

---

## Project sheets

### P-01 — Near real-time data lake and data activation
- **Project name:** Near real-time data lake and data activation
- **Client:** Italian media group
- **Sector:** Media
- **Area:** Data
- **Publishable:** Anonymous
- **Team:** Founder — Solution Data Cloud Engineer
- **Challenge:** as part of a global digital transformation programme, the client needed to collect app usage data in near real time, together with application datasets, in a single place.
- **Approach:** designed and built a data lake / data warehouse on AWS with streaming (Kinesis, Kafka, Flink) and Airflow orchestration; lakehouse pattern with Apache Iceberg, git-like data versioning with Nessie, and DuckDB; infrastructure as code with Terraform and Terragrunt; Node.js applications for the back end, third-party integrations and marketing operations.
- **Outcome:** a single near real-time data platform supporting analytics (Looker) and data activation for marketing.
- **Stack:** AWS · Kinesis · Kafka · Flink · EMR · Athena · Airflow · PySpark · Apache Iceberg · Parquet · Terraform · Java · Node.js · Looker · Airship

### P-02 — Multi-entity accounting data migration
- **Project name:** Multi-entity accounting data migration
- **Client:** UK media company
- **Sector:** Media
- **Area:** Data
- **Publishable:** Anonymous
- **Team:** Founder + Associate
- **Challenge:** the group's subsidiaries each ran their own accounting software; their data had to be migrated into the newly adopted global accounting platform.
- **Approach:** designed and orchestrated the data flows that collect, process and validate subsidiary data and sync it to the new platform; a second flow extracts the loaded data back for verification and data quality checks.
- **Outcome:** subsidiary data is collected on a defined schedule and synced to the global accounting platform, with automated verification and data quality checks on every load.
- **Stack:** Airflow · Snowflake · Python · SQL

### P-03 — Serverless data lake on AWS
- **Project name:** Serverless data lake on AWS
- **Client:** Italian multi-utility (energy and gas)
- **Sector:** Energy & utilities
- **Area:** Data
- **Publishable:** Anonymous
- **Team:** Founder — Solution Data Cloud Engineer
- **Challenge:** customer data had to be collected and processed in a company-wide data lake, without managing servers.
- **Approach:** serverless data lake on AWS; Python pipelines to ingest and process customer data; infrastructure as code.
- **Outcome:** an operational, scalable data lake with low running overhead, fully defined as code.
- **Stack:** AWS · Athena · Lambda · Step Functions · AWS Batch · CloudFormation · Serverless Framework · Python · pandas

### P-04 — Trusted data layer
- **Project name:** Trusted data layer
- **Client:** UK fintech (online mortgages)
- **Sector:** Financial services
- **Area:** Data
- **Publishable:** Anonymous
- **Team:** Founder — Lead Data Engineer
- **Challenge:** data came from many internal and external sources, with no reliable, shared layer to base analysis and decisions on.
- **Approach:** led the team building the trusted data layer: Python and SQL ingestion pipelines, data quality and integrity checks, data lineage; full-stack development in Node.js / React.
- **Outcome:** a single verified and traceable data layer, the foundation for reporting and analytics.
- **Stack:** PostgreSQL · Redshift · Redshift Spectrum · Athena · Python · dbt · Segment · Stitch · Looker · Node.js · React · Java

### P-05 — Real-time transaction fraud detection
- **Project name:** Real-time transaction fraud detection
- **Client:** UK digital bank
- **Sector:** Banking
- **Area:** Data
- **Publishable:** Anonymous
- **Team:** Founder — Lead Engineer
- **Challenge:** the bank needed to assess fraud risk on transactions in real time and run fraud operations inside its microservices platform.
- **Approach:** led the integration of the fraud service into the platform (Java / PostgreSQL microservices on AWS); supported fraud prevention and machine learning work; built a reporting pipeline over data from the microservices ecosystem.
- **Outcome:** real-time fraud assessment built into the transaction flow, with centralised reporting.
- **Stack:** Java · Microservices · PostgreSQL · SQL · AWS · Python · Spark · Looker

### P-06 — Real-time and batch data lake for market data
- **Project name:** Real-time and batch data lake for market data
- **Client:** Global commodity data and benchmark provider
- **Sector:** Financial information
- **Area:** Data
- **Publishable:** Anonymous
- **Team:** Founder — Solution Expert Leader
- **Challenge:** the client needed an AWS data lake able to handle both real-time streams and batch loads.
- **Approach:** data lake with real-time and batch ingestion based on Hortonworks (HDP, HDF/NiFi), native AWS services (Lambda, API Gateway) and Redshift and Elasticsearch databases; CI/CD pipelines.
- **Outcome:** a single platform for real-time and batch data, exposed through REST APIs.
- **Stack:** AWS · Lambda · API Gateway · Kafka · NiFi · HDF · HDP · Redshift · Elasticsearch · REST API · CI/CD

### P-07 — Microservices migration to Azure
- **Project name:** Microservices migration to Azure
- **Client:** International investment bank
- **Sector:** Banking
- **Area:** Cloud
- **Publishable:** Anonymous
- **Team:** Founder — Solution Expert Leader
- **Challenge:** the bank wanted to move an on-premises microservices architecture to a Microsoft Azure cloud platform.
- **Approach:** assessed migration strategies and Kafka as the main communication protocol; real-time streaming with Kafka Streams; Azure Cosmos DB integration; deployment on a Kubernetes cluster.
- **Outcome:** a defined migration strategy and a reference architecture validated on Azure.
- **Stack:** Azure · Kubernetes · Kafka · Kafka Streams · Cosmos DB

### P-08 — PaaS insurance platform on Azure
- **Project name:** PaaS insurance platform on Azure
- **Client:** Specialist insurer (UK)
- **Sector:** Insurance
- **Area:** Full-stack
- **Publishable:** Anonymous
- **Team:** Founder — Solution Expert Leader
- **Challenge:** the insurer was building a new cloud insurance platform and needed to integrate document management into it.
- **Approach:** owned the integration of the MongoDB-based document management service; developed the Spring back end as part of the product team, using Agile.
- **Outcome:** a PaaS insurance platform on Azure with integrated document management.
- **Stack:** Java · Spring · MongoDB · SQL Server · REST · Azure · Agile

### P-09 — Data warehouse for mortgage remediation
- **Project name:** Data warehouse for mortgage remediation
- **Client:** Retail bank (Ireland/UK)
- **Sector:** Banking
- **Area:** Data
- **Publishable:** Anonymous
- **Team:** Founder — Senior Technical Consultant
- **Challenge:** a mortgage remediation programme required a reliable data management strategy.
- **Approach:** defined and implemented the data management strategy; data warehouse on Teradata and Cloudera Hadoop.
- **Outcome:** a single, auditable data foundation for the remediation programme.
- **Stack:** Teradata · SQL · Cloudera Hadoop · Hive · Hue · Sqoop

### P-10 — Current account remediation
- **Project name:** Current account remediation
- **Client:** Major UK retail bank
- **Sector:** Banking
- **Area:** Data
- **Publishable:** Anonymous
- **Team:** Founder — Team leader
- **Challenge:** the bank had to identify the customers in scope of a current account remediation programme and calculate the amounts owed.
- **Approach:** led the remediation team; built an analytics tool to identify in-scope customers and calculate remediation amounts; managed stakeholders.
- **Outcome:** customer scope and amounts calculated traceably, with management reporting.
- **Stack:** Teradata · SQL · ETL · MI reporting

### P-11 — Lambda architecture and Hadoop cluster
- **Project name:** Lambda architecture and Hadoop cluster
- **Client:** International IT consultancy (internal project)
- **Sector:** IT services
- **Area:** Data
- **Publishable:** Anonymous
- **Team:** Founder — Senior Technical Consultant
- **Challenge:** the company needed an internal big data platform for both real-time and batch processing.
- **Approach:** implemented a lambda architecture on the Hadoop ecosystem; member of the team administering the company's Hortonworks cluster.
- **Outcome:** a real-time / batch platform and a shared Hadoop cluster available to delivery projects.
- **Stack:** Hadoop · HDFS · Hive · Pig · NiFi · Storm · Kafka · Ranger · REST · Hibernate

### P-12 — Basel III regulatory reporting
- **Project name:** Basel III regulatory reporting
- **Client:** European banking group (Luxembourg)
- **Sector:** Banking
- **Area:** Data
- **Publishable:** Anonymous
- **Team:** Founder — Senior Consultant
- **Challenge:** the group had to produce Basel III regulatory reports (FINREP, COREP, LIQREP) for several entities across Europe, with accurate, reconciled data.
- **Approach:** designed a .NET Business Intelligence solution for the reporting; designed a data quality tool reconciling Back Office and accounting data.
- **Outcome:** a reporting platform used by 13 entities across Europe, with built-in quality and reconciliation checks.
- **Stack:** VB.NET · ETL · Business Intelligence · SQL · Oracle · PL/SQL · Java · REST

### P-13 — Economic analysis platform
- **Project name:** Economic analysis platform
- **Client:** International financial institution (economics department)
- **Sector:** Public finance
- **Area:** Data
- **Publishable:** Anonymous
- **Team:** Founder — Senior Consultant
- **Challenge:** the economics department needed a dedicated platform for data analysis and economic reporting.
- **Approach:** defined the target operating model, business and functional requirements; followed up development, testing and go-live.
- **Outcome:** a platform in production for economic analysis and reporting.
- **Stack:** VB.NET · ETL · SQL · XML · UML · PMO

### P-14 — Shared service centre architecture
- **Project name:** Shared service centre architecture
- **Client:** European custodian bank (securities services)
- **Sector:** Banking
- **Area:** Strategy
- **Publishable:** Anonymous
- **Team:** Founder — Senior Consultant
- **Challenge:** the bank was moving accounting and control processes to an offshore shared service centre and had to define the architecture and the links with its Italian site.
- **Approach:** defined architecture scenarios; analysed processes (financial and management accounting, group reporting, periodic controls); assessed IT architecture impacts and ran a gap analysis.
- **Outcome:** architecture scenarios and a process map supporting the outsourcing decision.
- **Stack:** Process analysis · IT architecture · Gap analysis · PMO

### P-15 — Back Office and Middle Office software
- **Project name:** Back Office and Middle Office software
- **Client:** Asset management company (Luxembourg)
- **Sector:** Asset management
- **Area:** Full-stack
- **Publishable:** Anonymous
- **Team:** Founder — Lead Developer
- **Challenge:** Back Office and Middle Office operations needed dedicated software and integration with the SWIFT standard.
- **Approach:** led the operations support work stream; designed and developed the software in Java and PostgreSQL; implemented the SWIFT standard; acted as Database Administrator and IT Security Manager.
- **Outcome:** in-house software supporting daily operations, integrated with the SWIFT network.
- **Stack:** Java EE · PostgreSQL · PL/pgSQL · SQL · Web services · ETL · Data warehouse · SWIFT
