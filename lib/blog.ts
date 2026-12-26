/**
 * Blog posts. Paragraph and list strings support the inline **bold** and
 * [text](/href) markup rendered by components/Rich.tsx.
 *
 * Copy rules (Google Ads policy on this domain): no certification timelines,
 * no client counts, success rates or reviews, no comparisons with other consultants,
 * and we "prepare" clients for certification, never "certify" them.
 */

export type Block =
  | { h2: string }
  | { h3: string }
  | { p: string }
  | { ul: string[] }
  | { ol: string[] }
  | { table: { head: string[]; rows: string[][] } }
  | { note: string }

export interface BlogPost {
  slug: string
  title: string
  /** <title> tag, kept under 60 characters. */
  seoTitle: string
  description: string
  keywords: string[]
  published: string
  updated: string
  /** Answer-first summary shown at the top (and quoted by AI answers). */
  summary: string[]
  body: Block[]
  faqs: { q: string; a: string }[]
  related: string[]
}

export const BLOG_AUTHOR = {
  name: 'Evin Lim',
  role: 'Founder and Managing Director, AA Alive Sdn Bhd',
  url: 'https://isoconsultantmalaysia.com/about',
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'iso-9001-mandatory-documents',
    title: 'ISO 9001 mandatory documents and records: the complete list',
    seoTitle: 'ISO 9001 Mandatory Documents and Records List',
    description:
      'Every document and record ISO 9001:2015 requires, clause by clause, plus the documents most companies add and what changes with ISO 9001:2026.',
    keywords: [
      'ISO 9001 mandatory documents',
      'ISO 9001 documented information',
      'ISO 9001 required records',
      'ISO 9001 documents list',
      'ISO 9001 quality manual',
    ],
    published: '2026-09-24',
    updated: '2026-09-24',
    summary: [
      'ISO 9001:2015 does not require a quality manual or a fixed set of procedures. It requires "documented information" in specific clauses.',
      'Three items must be maintained as documents: the QMS scope (4.3), the quality policy (5.2) and the quality objectives (6.2).',
      'About twenty types of records must be retained, including competence, calibration, supplier evaluation, internal audit, management review and corrective action records.',
      'ISO 9001:2026 keeps the same approach to documented information, so a well-built 2015 document set carries forward.',
    ],
    body: [
      { h2: 'Documented information: what the standard actually asks for' },
      {
        p: 'ISO 9001:2015 replaced the old terms "documents" and "records" with one term: **documented information**. The standard uses two phrases to tell you which is which:',
      },
      {
        ul: [
          '**"Maintain documented information"** means a document you keep up to date, such as a policy or a procedure.',
          '**"Retain documented information"** means a record: evidence that something happened, such as an audit report or a training record.',
        ],
      },
      {
        p: 'Clause 7.5.1(b) also asks for any other documented information your organisation decides it needs for the QMS to work. That is where most procedures and work instructions come from. The size of your company, the complexity of your processes and the competence of your people all affect how much you need.',
      },
      { h2: 'Documents you must maintain' },
      {
        table: {
          head: ['Clause', 'Document', 'What it covers'],
          rows: [
            ['4.3', 'Scope of the QMS', 'Products and services covered, sites, and justification for any requirement you say does not apply'],
            ['4.4', 'Information to support process operation', 'Whatever you need so processes run as planned (to the extent necessary)'],
            ['5.2', 'Quality policy', 'Top management commitment, available to staff and relevant interested parties'],
            ['6.2', 'Quality objectives', 'Measurable objectives for relevant functions and levels'],
            ['8.1', 'Operational planning information', 'Enough to be confident processes were carried out as planned'],
          ],
        },
      },
      { h2: 'Records you must retain' },
      {
        table: {
          head: ['Clause', 'Record'],
          rows: [
            ['4.4', 'Evidence that processes are carried out as planned'],
            ['7.1.5.1', 'Evidence that monitoring and measuring resources are fit for purpose'],
            ['7.1.5.2', 'Basis used for calibration or verification when no national or international standard exists'],
            ['7.2', 'Evidence of competence (qualifications, training, experience)'],
            ['8.1', 'Evidence that products and services conform to requirements'],
            ['8.2.3.2', 'Results of the review of customer requirements, and any new requirements'],
            ['8.3.2 – 8.3.6', 'Design and development records: planning, inputs, controls, outputs and changes (only if design applies)'],
            ['8.4.1', 'Evaluation, selection, monitoring and re-evaluation of external providers'],
            ['8.5.2', 'Unique identification of outputs, when traceability is a requirement'],
            ['8.5.3', 'Customer or external provider property that is lost, damaged or unsuitable'],
            ['8.5.6', 'Review of changes to production or service provision, who authorised them and any actions'],
            ['8.6', 'Release of products and services, including acceptance criteria and who authorised release'],
            ['8.7.2', 'Nonconforming outputs: description, actions taken, concessions and who decided'],
            ['9.1.1', 'Results of monitoring, measurement, analysis and evaluation'],
            ['9.2.2', 'Internal audit programme and audit results'],
            ['9.3.3', 'Management review results'],
            ['10.2.2', 'Nature of nonconformities, actions taken and results of corrective action'],
          ],
        },
      },
      {
        note: 'If a clause does not apply to you, for example design and development (8.3) for a company that only builds to customer drawings, you state and justify that in your QMS scope. The related records are then not needed.',
      },
      { h2: 'Documents most companies add, even though they are optional' },
      {
        p: 'Certification auditors cannot raise a nonconformity just because an optional document is missing. They check whether your processes are controlled and effective. In practice, most Malaysian SMEs find these documents make that easier to show:',
      },
      {
        ul: [
          '**Quality manual**: a short overview of the QMS, its processes and how they interact. Useful for new staff and customers, even though it is no longer mandatory.',
          '**Context and interested parties register**: supports clauses 4.1 and 4.2, and is where climate change is considered under the 2024 amendment.',
          '**Risk and opportunity register**: supports clause 6.1.',
          '**Procedures** for document control, internal audit, nonconformity and corrective action, purchasing, and control of nonconforming output.',
          '**Work instructions and forms** where a mistake would affect product or service quality.',
          '**Organisation chart and job descriptions** to show roles, responsibilities and authorities (clause 5.3).',
        ],
      },
      { h2: 'How to keep the document set lean' },
      {
        ol: [
          'Start from your real processes, not from a template. Document only what people need in order to do the work consistently.',
          'Use the records you already keep. Delivery orders, job sheets, inspection checklists and WhatsApp approvals can all be evidence if they are controlled.',
          'Give each document an owner, a version and an approval, and keep the current version where people work.',
          'Set retention periods for records that match customer, legal and warranty needs.',
          'Review the set at each management review and remove anything nobody uses.',
        ],
      },
      { h2: 'What changes with ISO 9001:2026' },
      {
        p: 'ISO 9001:2026 keeps the same approach to documented information and the same 10-clause structure. The main updates to plan for are in context (including climate change), risks and opportunities, and quality culture. See our [ISO 9001:2026 transition guide](/iso-9001-2026-transition) for details. For the clause-by-clause requirements, see [ISO 9001 requirements](/iso-9001-requirements).',
      },
    ],
    faqs: [
      {
        q: 'Is a quality manual mandatory in ISO 9001:2015?',
        a: 'No. ISO 9001:2015 removed the requirement for a quality manual. Many companies keep a short one because it helps explain the QMS to staff, customers and auditors.',
      },
      {
        q: 'How many mandatory procedures does ISO 9001:2015 require?',
        a: 'None by name. The 2008 version required six documented procedures. ISO 9001:2015 instead requires documented information in specific clauses and lets you decide which procedures you need.',
      },
      {
        q: 'Can ISO 9001 documents be electronic?',
        a: 'Yes. Documented information can be in any format or media, including cloud folders and software, as long as it is controlled, protected and available where it is needed.',
      },
      {
        q: 'How long should ISO 9001 records be kept?',
        a: 'ISO 9001 does not set a retention period. You decide it, based on customer contracts, legal requirements, product life and warranty periods, and record it in your document control process.',
      },
    ],
    related: ['iso-9001-internal-audit-checklist', 'iso-9001-quality-objectives-examples'],
  },
  {
    slug: 'iso-9001-internal-audit-checklist',
    title: 'ISO 9001 internal audit checklist: how to plan and run an internal audit',
    seoTitle: 'ISO 9001 Internal Audit Checklist and Guide',
    description:
      'A practical ISO 9001 internal audit checklist by clause, how to build an audit programme, and how to write findings your certification body will accept.',
    keywords: [
      'ISO 9001 internal audit checklist',
      'ISO 9001 internal audit',
      'internal audit procedure ISO 9001',
      'ISO 9001 clause 9.2',
      'internal auditor training Malaysia',
    ],
    published: '2026-09-24',
    updated: '2026-09-24',
    summary: [
      'Clause 9.2 of ISO 9001 requires planned internal audits that check whether the QMS meets your own requirements and ISO 9001, and whether it is effectively implemented.',
      'You need an audit programme, defined criteria and scope for each audit, objective and impartial auditors, reported results, and retained records.',
      'Before the first certification audit, a full internal audit cycle and a management review must be completed.',
      'Good internal audits follow processes and evidence, not just a clause checklist.',
    ],
    body: [
      { h2: 'What clause 9.2 requires' },
      {
        p: 'ISO 9001 clause 9.2 asks you to run internal audits at planned intervals. Each audit checks two things: does the QMS conform to your own requirements and to ISO 9001, and is it **effectively implemented and maintained**? To meet the clause you need to:',
      },
      {
        ul: [
          'Plan an **audit programme** covering frequency, methods, responsibilities and reporting, taking into account the importance of each process, changes, and previous audit results.',
          'Define the **criteria and scope** of each audit.',
          'Choose auditors who are **objective and impartial**. In practice, people should not audit their own work.',
          'Report results to relevant management.',
          'Take correction and corrective action without undue delay.',
          'Keep records of the programme and the audit results.',
        ],
      },
      { h2: 'Build a simple audit programme' },
      {
        p: 'Most SMEs use a one-page annual plan: processes down the side, months across the top. Higher-risk processes, and areas with customer complaints or past findings, are audited more often. Every clause and every process should be covered at least once in each audit cycle.',
      },
      {
        table: {
          head: ['Process', 'Owner', 'Key clauses', 'Priority'],
          rows: [
            ['Sales and contract review', 'Sales manager', '8.2', 'High if orders are often changed'],
            ['Purchasing and suppliers', 'Purchasing', '8.4', 'High if suppliers affect quality'],
            ['Production or service delivery', 'Operations', '8.5, 8.6, 8.7', 'High'],
            ['Calibration and equipment', 'QA / maintenance', '7.1.5', 'Medium'],
            ['Training and competence', 'HR', '7.2, 7.3', 'Medium'],
            ['Management and planning', 'Top management', '4, 5, 6, 9.3', 'Medium'],
            ['Complaints and improvement', 'QA', '9.1.2, 10', 'High if complaints are rising'],
          ],
        },
      },
      { h2: 'ISO 9001 internal audit checklist by clause' },
      { p: 'Use these questions as prompts, then follow the evidence. Ask to see records, not just descriptions.' },
      { h3: 'Context and leadership (clauses 4 and 5)' },
      {
        ul: [
          'Is the QMS scope documented, and does it match what the company actually does?',
          'Have internal and external issues, and interested parties and their requirements, been reviewed recently?',
          'Can staff explain the quality policy and how their job affects it?',
          'Are roles, responsibilities and authorities for the QMS assigned and understood?',
        ],
      },
      { h3: 'Planning (clause 6)' },
      {
        ul: [
          'Is there a current list of risks and opportunities, with actions and owners?',
          'Are quality objectives measurable, monitored and updated? Is there a plan for each one?',
          'Were changes to the QMS planned, rather than made ad hoc?',
        ],
      },
      { h3: 'Support (clause 7)' },
      {
        ul: [
          'Is measuring equipment calibrated or verified, labelled, and are results recorded?',
          'Are competence requirements defined for each role, and is there evidence staff meet them?',
          'Are documents controlled: current version in use, obsolete versions removed or marked?',
          'Are records legible, retrievable and protected?',
        ],
      },
      { h3: 'Operation (clause 8)' },
      {
        ul: [
          'Are customer requirements reviewed before accepting an order, and are changes recorded?',
          'Are suppliers evaluated, and is performance monitored and re-evaluated?',
          'Are work instructions available where needed and followed in practice?',
          'Is product or service released only after planned checks are done and authorised?',
          'Is nonconforming output identified, controlled and recorded?',
        ],
      },
      { h3: 'Performance evaluation and improvement (clauses 9 and 10)' },
      {
        ul: [
          'Is customer satisfaction monitored, and are the results used?',
          'Was the previous internal audit completed as planned, and are its findings closed?',
          'Did management review cover all required inputs and record decisions?',
          'For each nonconformity, was the root cause found and was the corrective action checked for effectiveness?',
        ],
      },
      { h2: 'Running the audit: five steps' },
      {
        ol: [
          '**Prepare.** Read the procedure, the last audit report and open actions for the area. Draft your questions.',
          '**Opening.** Agree the scope and timing with the process owner.',
          '**Collect evidence.** Interview, observe and sample records. Note what you saw: record numbers, dates and names of documents.',
          '**Evaluate.** Compare the evidence with the criteria. Classify each finding as a nonconformity, an observation or an opportunity for improvement.',
          '**Report and follow up.** Share findings at a short closing meeting, issue the report and track corrective actions to closure.',
        ],
      },
      { h2: 'How to write a good finding' },
      {
        p: 'A finding your certification body will respect has three parts: the **requirement**, the **evidence** and the **gap**. For example:',
      },
      {
        note: 'Requirement: clause 7.1.5.2 and procedure QP-07 require measuring equipment used for final inspection to be calibrated. Evidence: vernier caliper VC-03, in use at final inspection on 12 September, had a calibration due date of 30 June. Gap: equipment used for product release was past its calibration date.',
      },
      {
        p: 'Then follow the corrective action process described in our guide to [nonconformities and corrective action](/blog/iso-9001-nonconformity-corrective-action).',
      },
      { h2: 'Common mistakes' },
      {
        ul: [
          'Auditing only documents and never watching the work being done.',
          'Asking "do you have a procedure?" instead of "show me the last three times you did this".',
          'Writing vague findings with no objective evidence.',
          'Closing findings with a correction only (fixing the instance) and no corrective action (fixing the cause).',
          'Auditing your own department.',
        ],
      },
      {
        p: 'Internal auditor training is part of our [ISO 9001 consulting](/). For how the internal audit fits into the path to certification, see the [ISO 9001 certification process](/iso-9001-certification-process).',
      },
    ],
    faqs: [
      {
        q: 'How often should ISO 9001 internal audits be done?',
        a: 'ISO 9001 says "at planned intervals" and does not fix a frequency. Most companies cover every process and clause at least once a year, and audit high-risk or problem areas more often.',
      },
      {
        q: 'Who can be an ISO 9001 internal auditor?',
        a: 'Any competent employee who is objective and impartial, usually someone trained in ISO 9001 and audit techniques who does not audit their own work. Small companies sometimes use an external auditor to keep audits impartial.',
      },
      {
        q: 'Do I need an internal audit before the certification audit?',
        a: 'Yes. Certification bodies expect to see at least one complete internal audit cycle and a management review before the Stage 2 audit.',
      },
      {
        q: 'What is the difference between an internal audit and a certification audit?',
        a: 'An internal audit is done by you, or someone acting for you, to check your own QMS. A certification audit is done by an independent certification body, which decides whether to issue or keep your ISO 9001 certificate.',
      },
    ],
    related: ['iso-9001-nonconformity-corrective-action', 'iso-9001-management-review'],
  },
  {
    slug: 'iso-9001-management-review',
    title: 'ISO 9001 management review: required inputs, outputs and an agenda template',
    seoTitle: 'ISO 9001 Management Review: Inputs, Outputs, Agenda',
    description:
      'What ISO 9001 clause 9.3 requires from a management review, the inputs and outputs auditors check, a ready-to-use agenda, and how to keep the meeting useful.',
    keywords: [
      'ISO 9001 management review',
      'management review meeting agenda',
      'ISO 9001 clause 9.3',
      'management review inputs and outputs',
      'management review minutes template',
    ],
    published: '2026-09-24',
    updated: '2026-09-24',
    summary: [
      'Clause 9.3 requires top management to review the QMS at planned intervals to make sure it stays suitable, adequate, effective and aligned with the company’s strategic direction.',
      'The review must consider specific inputs, including previous actions, changes, performance data, resources, risks and improvement opportunities.',
      'Outputs must include decisions on improvement, changes to the QMS and resource needs, and the results must be kept as a record.',
      'Certification bodies expect at least one management review before the first certification audit.',
    ],
    body: [
      { h2: 'Why the management review matters' },
      {
        p: 'The management review is where top management looks at the whole quality management system and decides what to change. Auditors use it to judge leadership commitment (clause 5.1), so a meeting that only reads out numbers without any decisions is a common weakness.',
      },
      { h2: 'Required inputs (clause 9.3.2)' },
      {
        table: {
          head: ['Input', 'What to bring to the meeting'],
          rows: [
            ['Status of actions from previous reviews', 'Action list from the last minutes, with status'],
            ['Changes in external and internal issues', 'Market, regulation, customers, staff, technology, climate-related issues'],
            ['Customer satisfaction and feedback from interested parties', 'Survey results, complaints, compliments, returns'],
            ['Extent quality objectives were met', 'Objective scorecard: target vs actual'],
            ['Process performance and conformity of products and services', 'KPIs, reject and rework rates, on-time delivery'],
            ['Nonconformities and corrective actions', 'Open and closed NCs, repeat issues'],
            ['Monitoring and measurement results', 'Trends from clause 9.1 data'],
            ['Audit results', 'Internal and external audit findings'],
            ['Performance of external providers', 'Supplier ratings, late or rejected deliveries'],
            ['Adequacy of resources', 'People, equipment, infrastructure, work environment'],
            ['Effectiveness of actions on risks and opportunities', 'Risk register review'],
            ['Opportunities for improvement', 'Suggestions from staff, customers and audits'],
          ],
        },
      },
      { h2: 'Required outputs (clause 9.3.3)' },
      {
        p: 'The results of the review must include decisions and actions on:',
      },
      {
        ul: [
          'Opportunities for improvement.',
          'Any need for changes to the QMS.',
          'Resource needs.',
        ],
      },
      { p: 'You must retain documented information as evidence of the results. Minutes with an action list are the usual format.' },
      { h2: 'Management review agenda template' },
      {
        ol: [
          'Attendance and purpose of the meeting.',
          'Actions from the previous management review.',
          'Changes in context: internal and external issues, interested parties, climate change relevance.',
          'Quality objectives: results and whether targets remain right.',
          'Customer satisfaction, complaints and feedback.',
          'Process performance and product or service conformity.',
          'Nonconformities and corrective actions.',
          'Internal and external audit results.',
          'Supplier performance.',
          'Risks and opportunities: are actions working?',
          'Resources: people, training, equipment, infrastructure.',
          'Improvement opportunities and decisions.',
          'Action list: what, who, by when.',
        ],
      },
      { h2: 'Tips for a management review that auditors respect' },
      {
        ul: [
          '**Collect data first.** Ask each process owner for a one-page summary a week before.',
          '**Look at trends, not single figures.** One month of complaints tells you little; twelve months shows direction.',
          '**Record decisions with owners and dates.** An output without an owner is hard to show as effective at the next audit.',
          '**Link to strategy.** Clause 9.3.1 asks for alignment with strategic direction, so discuss growth plans, new customers or new products.',
          '**It does not have to be one meeting.** You can cover inputs across several management meetings, as long as all inputs are covered and recorded.',
        ],
      },
      { h2: 'ISO 9001:2026 note' },
      {
        p: 'ISO 9001:2026 puts more weight on top management promoting a quality culture and ethical behaviour. Expect auditors to look for this in management review discussions and decisions. Read the [ISO 9001:2026 transition guide](/iso-9001-2026-transition) for the other changes.',
      },
    ],
    faqs: [
      {
        q: 'How often should an ISO 9001 management review be held?',
        a: 'ISO 9001 says "at planned intervals". Most organisations hold at least one full review a year, and many small companies prefer twice a year so issues are picked up sooner.',
      },
      {
        q: 'Who should attend the management review?',
        a: 'Top management, meaning the person or group who directs the organisation, plus the people who own the key processes. The certification body will expect top management to be personally involved.',
      },
      {
        q: 'Can the management review be combined with other meetings?',
        a: 'Yes, as long as every required input is covered, outputs are decided and the results are recorded. Many companies combine it with ISO 14001 or ISO 45001 reviews in an integrated management system.',
      },
    ],
    related: ['iso-9001-quality-objectives-examples', 'iso-9001-internal-audit-checklist'],
  },
  {
    slug: 'iso-9001-nonconformity-corrective-action',
    title: 'ISO 9001 nonconformity and corrective action: major vs minor, root cause and closing findings',
    seoTitle: 'ISO 9001 Nonconformity and Corrective Action Guide',
    description:
      'The difference between major and minor nonconformities, correction vs corrective action, root cause analysis with 5 Whys, and how to close audit findings under ISO 9001.',
    keywords: [
      'ISO 9001 nonconformity',
      'major and minor nonconformity',
      'corrective action ISO 9001',
      'root cause analysis ISO 9001',
      'ISO 9001 clause 10.2',
      'CAPA ISO 9001',
    ],
    published: '2026-09-24',
    updated: '2026-09-24',
    summary: [
      'A nonconformity is a requirement that is not met: from ISO 9001, from a customer, from the law or from your own procedures.',
      'A correction fixes the problem you found. A corrective action removes the cause so it does not happen again. ISO 9001 clause 10.2 requires both where appropriate.',
      'At a certification audit, a major nonconformity must be closed with evidence before the certification body can issue or keep the certificate. A minor nonconformity needs an accepted action plan.',
      'Root cause analysis tools such as 5 Whys and fishbone diagrams help avoid actions that only treat symptoms.',
    ],
    body: [
      { h2: 'What counts as a nonconformity' },
      {
        p: 'A nonconformity is the non-fulfilment of a requirement. The requirement can come from ISO 9001 itself, a customer contract, a statutory or regulatory rule, or your own QMS documents. Nonconformities are found through internal audits, certification audits, customer complaints, inspections and day-to-day work.',
      },
      { h2: 'Major vs minor nonconformity' },
      {
        p: 'ISO 9001 does not grade nonconformities. Certification bodies do, following accreditation rules (ISO/IEC 17021-1). Definitions vary slightly between certification bodies, but the principle is the same:',
      },
      {
        table: {
          head: ['', 'Major nonconformity', 'Minor nonconformity'],
          rows: [
            ['Meaning', 'Affects the ability of the QMS to achieve its intended results', 'Does not affect that ability'],
            ['Typical examples', 'A required process is missing entirely; no internal audit or management review done; a pattern of product released without inspection', 'One training record missing; one document at an old revision; a single late supplier evaluation'],
            ['What the certification body needs', 'Correction and corrective action, verified before a certification decision (sometimes by a follow-up visit)', 'An accepted correction and corrective action plan, verified at the next audit'],
          ],
        },
      },
      {
        note: 'Several minor nonconformities against the same requirement can be raised as one major nonconformity, because together they show a system failure.',
      },
      { h2: 'Correction vs corrective action' },
      {
        ul: [
          '**Correction** deals with the immediate problem. Example: recalibrate the out-of-date caliper and check the products measured with it.',
          '**Corrective action** removes the cause. Example: find out why the calibration was missed, such as no reminder system, and fix that.',
        ],
      },
      { p: 'Auditors often reject responses that contain only a correction, or that give "retrain the operator" as the corrective action without showing why the training failed.' },
      { h2: 'The corrective action process in clause 10.2' },
      {
        ol: [
          '**React**: control and correct the nonconformity and deal with the consequences.',
          '**Evaluate the need for action**: review the nonconformity, find its causes, and check whether similar problems exist or could occur elsewhere.',
          '**Implement** the actions needed.',
          '**Review effectiveness**: after enough time has passed, check that the problem has not come back.',
          '**Update risks and opportunities** and make changes to the QMS if needed.',
          '**Keep records** of the nonconformity, the actions taken and the results.',
        ],
      },
      { h2: 'Root cause analysis with 5 Whys: a worked example' },
      { p: 'Finding: a customer received a batch with the wrong label.' },
      {
        ol: [
          'Why was the wrong label used? The operator picked the label for a similar product.',
          'Why did they pick the wrong one? Both labels are stored in the same unmarked tray.',
          'Why are they in the same tray? The new product was added without a change review of the packing area.',
          'Why was there no change review? The new product introduction checklist does not include packing and labelling.',
          'Why not? The checklist was written before the company started private-label packing.',
        ],
      },
      {
        p: 'Root cause: the new product introduction checklist is out of date. **Corrective action**: add packing and labelling to the checklist, separate and label the trays, and add a label check to final inspection. **Effectiveness check**: review labelling complaints and final inspection records over the following months.',
      },
      { h2: 'How to respond to certification audit findings' },
      {
        ul: [
          'Agree the facts at the closing meeting and make sure you understand each finding.',
          'Send the correction, root cause and corrective action plan in the format and within the period your certification body sets.',
          'For a major nonconformity, attach evidence that the actions are complete, such as updated procedures, training records and sample records.',
          'Keep all of it in your corrective action log so the auditor can follow it at the next surveillance audit.',
        ],
      },
      {
        p: 'We support clients through audit findings as part of our [ISO 9001 consulting](/). For how certification bodies run audits, see [ISO 9001 certification bodies in Malaysia](/iso-9001-certification-body-malaysia).',
      },
    ],
    faqs: [
      {
        q: 'Does ISO 9001 require preventive action?',
        a: 'Not as a separate clause. ISO 9001:2015 replaced preventive action with risk-based thinking in clause 6.1, so potential problems are handled through your risks and opportunities.',
      },
      {
        q: 'Can I still be certified with minor nonconformities?',
        a: 'Usually yes, once the certification body accepts your correction and corrective action plan. Major nonconformities must be closed and verified first.',
      },
      {
        q: 'What is an observation or opportunity for improvement?',
        a: 'A note from the auditor that is not a nonconformity. It points to something that could become a problem or could work better. You are not required to act on it, but auditors often check what you decided.',
      },
      {
        q: 'What is CAPA?',
        a: 'Corrective and preventive action. The term is common in ISO 13485 and GMP. In ISO 9001:2015 the equivalent is corrective action (clause 10.2) plus risk-based thinking (clause 6.1).',
      },
    ],
    related: ['iso-9001-internal-audit-checklist', 'iso-9001-mandatory-documents'],
  },
  {
    slug: 'iso-9001-quality-objectives-examples',
    title: 'ISO 9001 quality objectives: examples by department and how to set them',
    seoTitle: 'ISO 9001 Quality Objectives: Examples and How to Set',
    description:
      'What ISO 9001 clause 6.2 requires for quality objectives, SMART examples for sales, production, purchasing, service and HR, and a simple planning template.',
    keywords: [
      'ISO 9001 quality objectives examples',
      'quality objectives ISO 9001',
      'ISO 9001 clause 6.2',
      'KPI for ISO 9001',
      'measurable quality objectives',
    ],
    published: '2026-09-24',
    updated: '2026-09-24',
    summary: [
      'Clause 6.2 requires quality objectives for relevant functions, levels and processes that are consistent with the quality policy and measurable.',
      'Objectives must be monitored, communicated and updated, and each needs a plan: what will be done, resources, who is responsible, when it will be completed and how results will be evaluated.',
      'Good objectives come from customer requirements, past problems and business goals, not from a template.',
      'Quality objectives must be kept as documented information.',
    ],
    body: [
      { h2: 'What clause 6.2 requires' },
      { p: 'Your quality objectives must:' },
      {
        ul: [
          'Be consistent with the quality policy.',
          'Be measurable.',
          'Take applicable requirements into account.',
          'Be relevant to conformity of products and services and to customer satisfaction.',
          'Be monitored, communicated, and updated as appropriate.',
        ],
      },
      {
        p: 'For each objective you also plan **what** will be done, **what resources** are needed, **who** is responsible, **when** it will be completed and **how** results will be evaluated (clause 6.2.2).',
      },
      { h2: 'Examples of quality objectives by department' },
      {
        p: 'The targets below are placeholders. Set yours from your own baseline data, because an objective that is too easy or impossible to reach will not help you improve.',
      },
      {
        table: {
          head: ['Department', 'Objective', 'Measure'],
          rows: [
            ['Sales / customer service', 'Respond to customer enquiries within one working day', 'Share of enquiries answered on time'],
            ['Sales / customer service', 'Improve customer satisfaction', 'Average survey score; number of complaints per quarter'],
            ['Production', 'Reduce internal rejects and rework', 'Reject rate per month'],
            ['Production / logistics', 'Deliver orders on time and in full', 'On-time-in-full (OTIF) rate'],
            ['Quality', 'Close corrective actions on time', 'Share of CARs closed by due date'],
            ['Purchasing', 'Improve supplier quality', 'Supplier reject rate; late deliveries per supplier'],
            ['Service companies', 'Complete jobs without rework', 'Jobs needing a return visit per month'],
            ['HR / training', 'Keep staff competent for their roles', 'Share of planned training completed; competence gaps closed'],
            ['Maintenance', 'Reduce unplanned downtime', 'Hours of breakdown per month'],
          ],
        },
      },
      { h2: 'A simple objectives plan' },
      {
        table: {
          head: ['Objective', 'Action', 'Resources', 'Owner', 'Due', 'How evaluated'],
          rows: [
            ['Reduce reject rate from baseline', 'Add first-article check at machine set-up', 'Checklist, gauge, 1 hour of training', 'Production supervisor', 'End of quarter', 'Monthly reject report reviewed at management review'],
          ],
        },
      },
      { h2: 'How to choose the right objectives' },
      {
        ol: [
          'Start with what your customers complain about or measure you on.',
          'Look at your biggest internal costs of poor quality: rework, scrap, returns, repeat visits.',
          'Pick a small number of objectives that people can influence. Too many objectives and none get attention.',
          'Cascade: a company objective such as on-time delivery becomes a target for purchasing, production and dispatch.',
          'Review them at every [management review](/blog/iso-9001-management-review) and change them when they are achieved or no longer relevant.',
        ],
      },
      { h2: 'Mistakes auditors often see' },
      {
        ul: [
          '"Make every customer happy" with no way to measure it.',
          'Objectives copied from a template that nobody in the company tracks.',
          'No action plan: the objective exists but nothing was done to reach it.',
          'Objectives never updated, even after being met every month for years.',
          'Staff who cannot say which objective relates to their work.',
        ],
      },
      {
        p: 'Quality objectives are one of the documents ISO 9001 requires. See the full list in [ISO 9001 mandatory documents and records](/blog/iso-9001-mandatory-documents).',
      },
    ],
    faqs: [
      {
        q: 'How many quality objectives should a company have?',
        a: 'ISO 9001 does not set a number. Small companies often manage well with a handful of company-level objectives, broken down into targets for the departments that affect them.',
      },
      {
        q: 'What is the difference between a quality objective and a KPI?',
        a: 'A KPI is a measure you track. A quality objective is a target you commit to, with a plan to reach it. Many quality objectives use a KPI as their measure.',
      },
      {
        q: 'Is it a nonconformity if we miss a quality objective?',
        a: 'Not by itself. Auditors look at whether you monitored the objective, analysed why it was missed and took action. Ignoring a missed objective is more likely to lead to a finding.',
      },
    ],
    related: ['iso-9001-management-review', 'iso-9001-mandatory-documents'],
  },
  {
    slug: 'iso-9001-vs-iso-14001-vs-iso-45001',
    title: 'ISO 9001 vs ISO 14001 vs ISO 45001: which standard does your company need?',
    seoTitle: 'ISO 9001 vs ISO 14001 vs ISO 45001 Explained',
    description:
      'How ISO 9001 (quality), ISO 14001 (environment) and ISO 45001 (occupational health and safety) differ, what each one covers, and when an integrated management system makes sense.',
    keywords: [
      'ISO 9001 vs ISO 14001',
      'ISO 9001 vs ISO 45001',
      'ISO 9001 ISO 14001 ISO 45001 difference',
      'integrated management system Malaysia',
      'IMS ISO Malaysia',
    ],
    published: '2026-09-24',
    updated: '2026-09-24',
    summary: [
      'ISO 9001 covers quality: meeting customer requirements and improving customer satisfaction.',
      'ISO 14001 covers environmental management: controlling your environmental aspects and meeting environmental compliance obligations.',
      'ISO 45001 covers occupational health and safety: preventing work-related injury and ill health.',
      'All three share the same high-level clause structure, so they can be run together as an integrated management system (IMS).',
    ],
    body: [
      { h2: 'The three standards at a glance' },
      {
        table: {
          head: ['', 'ISO 9001', 'ISO 14001', 'ISO 45001'],
          rows: [
            ['Focus', 'Quality of products and services', 'Environmental performance', 'Occupational health and safety'],
            ['Main interested party', 'Customers', 'Community, regulators, customers', 'Workers and regulators'],
            ['Current edition', 'ISO 9001:2015 (ISO 9001:2026 published September 2026)', 'ISO 14001:2015', 'ISO 45001:2018'],
            ['Core risk tool', 'Risks and opportunities', 'Environmental aspects and impacts', 'Hazard identification and risk assessment (HIRARC)'],
            ['Key Malaysian laws it helps you manage', 'Customer and product requirements', 'Environmental Quality Act 1974 and its regulations', 'Occupational Safety and Health Act 1994 (as amended in 2022)'],
            ['Typical triggers', 'Customer or tender requirements, supplier registration', 'Customer supply-chain and ESG requirements, environmental risk', 'Customer or contractor requirements, workplace safety risk'],
          ],
        },
      },
      { h2: 'What they have in common' },
      {
        p: 'All three follow the ISO Harmonized Structure: the same 10 clauses, with the same core text for context, leadership, planning, support, performance evaluation and improvement. That means several elements can be shared:',
      },
      {
        ul: [
          'Context of the organisation and interested parties.',
          'Policy, roles, responsibilities and authorities.',
          'Risks and opportunities, and objectives.',
          'Competence, awareness, communication and documented information.',
          'Internal audit, management review, nonconformity and corrective action.',
        ],
      },
      { h2: 'Which one should you start with?' },
      {
        ul: [
          '**Start with ISO 9001** if customers, tenders or supplier registrations ask for a quality certificate, or if your main problems are errors, rework and complaints.',
          '**Consider ISO 14001** if customers ask about environmental management in supplier questionnaires or ESG reporting, or if your operations produce significant waste, emissions or effluent.',
          '**Consider ISO 45001** if your work involves significant safety hazards, such as construction, manufacturing and logistics, or if clients ask for it in contractor pre-qualification.',
        ],
      },
      {
        note: 'Always check your actual customer, tender or contract requirements before deciding. They are the most reliable guide to which certificate you need.',
      },
      { h2: 'Integrated management system (IMS)' },
      {
        p: 'An IMS runs two or three standards as one system: one manual, one set of shared procedures, one internal audit programme and one management review. Many certification bodies can also run combined audits. Companies choose an IMS to reduce duplicated paperwork and to manage quality, environment and safety decisions together.',
      },
      {
        p: 'If you already hold ISO 9001, adding ISO 14001 or ISO 45001 builds on the shared clauses you have in place. The new work is mostly in the standard-specific parts: environmental aspects and compliance obligations, or hazard identification, worker consultation and emergency preparedness. For hazard identification worked through in one setting, see how [ISO 45001 applies to patient handling in care homes and home care](/blog/iso-45001-patient-handling-manual-handling).',
      },
      { h2: 'Where to go next' },
      {
        ul: [
          'ISO 9001 in Malaysia: [ISO 9001 certification Malaysia](/iso-9001-certification-malaysia).',
          'ISO 14001 and ESG: our sister site [esgiso.com](https://esgiso.com).',
          'Medical devices (ISO 13485): [iso13485.my](https://iso13485.my).',
        ],
      },
    ],
    faqs: [
      {
        q: 'Do I need ISO 9001 before ISO 14001 or ISO 45001?',
        a: 'No. Each standard can be certified on its own. Having ISO 9001 in place does make the others easier because the shared clauses are already working.',
      },
      {
        q: 'Can one certification body audit all three standards?',
        a: 'Yes, if it is accredited for each standard and your industry sector. Many offer combined or integrated audits.',
      },
      {
        q: 'Is ISO 45001 the same as OHSAS 18001?',
        a: 'ISO 45001 replaced OHSAS 18001. OHSAS 18001 certificates are no longer valid, so organisations moved to ISO 45001.',
      },
    ],
    related: ['iso-9001-mandatory-documents', 'iso-9001-management-review'],
  },
  {
    slug: 'iso-9001-home-medical-equipment-rental',
    title: 'ISO 9001 for home medical equipment rental: the clauses that work differently',
    seoTitle: 'ISO 9001 for Medical Equipment Rental Companies',
    description:
      'How ISO 9001:2015 applies to companies that rent hospital beds, oxygen concentrators and wheelchairs to patients at home: unit traceability, returns, installation records, complaints, and where MDA GDPMD applies separately.',
    keywords: [
      'ISO 9001 medical equipment rental',
      'ISO 9001 home care company Malaysia',
      'ISO 9001 equipment rental company',
      'ISO 9001 traceability rental equipment',
      'GDPMD vs ISO 9001',
    ],
    published: '2026-12-09',
    updated: '2026-12-09',
    summary: [
      'A rental company sends the same physical unit to one home after another, so identification and traceability (8.5.2), the handling of returned units and the control of nonconforming outputs (8.7) carry more weight than in a business that sells each item once.',
      'Clause 8.2.1 says customer communication includes handling customer property and setting contingency actions when relevant. For rental, that means a written scope of what the rental includes and what happens if a unit fails at home.',
      'ISO/TC 176 guidance says post-delivery activities (8.5.5) can include technical support, routine maintenance and, in some cases, recall.',
      'ISO 9001 certification is not GDPMD. MDA states that GDPMD is a requirement for the establishment licence of a distributor, and a management system certification audit is not a legal compliance audit.',
    ],
    body: [
      { h2: 'Why a rental business reads ISO 9001 differently' },
      {
        p: 'Companies that offer [hospital bed rental](https://www.katil-hospital-bed.my/en/rent-hospital-bed/), oxygen concentrators or wheelchairs to patients at home sell a mix of product and service. ISO 9000 defines a **service** as an output of an organisation with at least one activity necessarily performed between the organisation and the customer. The equipment is a product, but the customer is also paying for delivery, set-up in the home, support during the rental and collection at the end. Then the same unit goes to the next home.',
      },
      {
        p: 'That loop changes how several clauses play out. The clause numbers below are from ISO 9001:2015, which the Department of Standards Malaysia publishes as an identical Malaysian Standard (MS ISO 9001:2015). For the full clause-by-clause picture, see [ISO 9001 requirements](/iso-9001-requirements). ISO 9001:2026 was published in September 2026, and the certification body DNV says certified organisations will need to transition within three years. Our [ISO 9001:2026 transition guide](/iso-9001-2026-transition) covers what changes.',
      },
      { h2: 'Customer requirements: what the rental includes (8.2)' },
      {
        p: 'Clause 8.2.1 lists what communication with customers shall include:',
      },
      {
        ul: [
          'providing information relating to products and services;',
          'handling enquiries, contracts or orders, including changes;',
          'obtaining customer feedback relating to products and services, including customer complaints;',
          'handling or controlling customer property;',
          'establishing specific requirements for contingency actions, when relevant.',
        ],
      },
      {
        p: 'The ISO 9001 Auditing Practices Group, whose guidance papers are published by ISO and the International Accreditation Forum, lists the evidence auditors may look at here: quotations, order forms, order confirmations, delivery documentation, invoices, credit notes and correspondence. It also says product information on websites should be readily available, up to date and accurate.',
      },
      {
        p: 'For a rental company, the scope of the rental is the core of 8.2. Which model is supplied, whether a mattress or accessories are part of the price, who pays for delivery and collection, and how service during the rental works should all be settled before the order is accepted. One example of a published service scope is this page on [what a hospital bed rental includes](https://www.katil-hospital-bed.my/en/answers/what-hospital-bed-rental-includes/), which sets out item by item what the monthly price covers and what has to be written on the quotation. (That service is run by AA Alive Sdn Bhd, the company behind this site.)',
      },
      {
        p: 'Clause 8.2.3 requires you to review the requirements before you commit to supply, and to retain the results of that review and any new requirements. Item (e) of 8.2.1, contingency actions, is where a rental business decides in advance what happens if a unit fails in a patient\'s home: who the family calls, how quickly someone responds, and whether the unit is repaired on site or replaced.',
      },
      { h2: 'Suppliers, transporters and technicians (8.4)' },
      {
        p: 'ISO/TC 176 renamed the old "Purchasing" clause to "Control of externally provided processes, products and services" because not everything an organisation relies on is purchased in the traditional sense. The Auditing Practices Group notes that an external provider can be a supplier, partner, sister or parent organisation, or even a customer. You must retain records of the evaluation, selection, monitoring of performance and re-evaluation of external providers (8.4.1).',
      },
      {
        p: 'In equipment rental, external providers can include the manufacturer or importer of the equipment, any outsourced delivery or transport, and any outsourced cleaning or repair work. The same paper warns that approving a supplier only because it holds a quality certificate may not be enough: the scope of that certificate should be reviewed, and purchase orders should refer to any applicable statutory or regulatory requirements.',
      },
      { h2: 'One unit, many homes: identification and traceability (8.5.2)' },
      {
        p: 'ISO 9001 requires unique identification of outputs when traceability is a requirement, with documented information retained as evidence. In a rental fleet, the practical way to meet this is to give every unit its own identifier, usually the manufacturer\'s serial number, and link every rental, return, cleaning, inspection and repair to it.',
      },
      {
        p: 'For medical devices there is also a regulatory reason. Paragraph 26 of MDA\'s Good Distribution Practice for Medical Devices (GDPMD) requires an establishment to keep updated traceability records that include the make, model, batch number, serial number and quantity of devices, as appropriate, and to take measures to ensure traceability from the manufacturer or importer to the customer and to the patient. The records must be kept for the longest of: the period set by regulatory requirements, the device lifetime defined by the manufacturer, or no less than two years from the date the device is shipped. GDPMD also requires documented procedures for field corrective actions, field safety notices and recalls. A unit register that shows where each unit is today is what makes those procedures workable.',
      },
      { h2: 'Customer property, including customer information (8.5.3)' },
      {
        p: 'Clause 8.5.3 covers property belonging to customers or external providers. When such property is lost, damaged or otherwise found unsuitable for use, you must record it and communicate it to the owner. The Auditing Practices Group paper on scope and applicability gives "an organization that does not handle customer or supplier property, including customer information" as an example of when the clause may not apply. A home-care rental company handles home addresses and phone numbers, and may hold details of the patient\'s condition used to choose the right equipment, so the clause will usually apply. If some units in your fleet belong to another supplier, those units are external provider property under the same clause.',
      },
      { h2: 'Between rentals: preservation, cleaning and maintenance (8.5.4, 8.5.5)' },
      {
        p: 'Clause 8.5.4 is titled **Preservation**; the ISO/TC 176 correlation matrix maps it to "Preservation of product" in ISO 9001:2008. Clause 8.5.5 covers **post-delivery activities**. According to ISO/TC 176 guidance, based on customer agreements or other requirements, an organisation may be responsible for support after delivery, such as technical support, routine maintenance or, in some cases, recall. In rental, post-delivery support runs for the whole rental period, and preservation applies again every time a unit comes back.',
      },
      {
        p: 'GDPMD is direct about returns: paragraph 24 requires a documented procedure for handling returned medical devices, which "shall be treated as a non-conforming medical device". Paragraph 16 asks for special arrangements, documented, for the control of contaminated or potentially contaminated medical devices. For active medical devices, paragraph 28 requires documented procedures for installation, testing, commissioning and maintenance in accordance with MS 2058, the Malaysian code of practice for good engineering maintenance of active medical devices, plus acceptance criteria and maintenance service records.',
      },
      {
        p: 'Put together, a workable return-to-release process looks like this: the collected unit is tagged as not yet released; it is cleaned to a defined method; it is inspected and, for powered equipment such as the machines used in [oxygen concentrator rental](https://oxygen-concentrator.my/en/rent-oxygen-concentrator/), function-tested against written acceptance criteria; and only then is it released to stock. ISO 9001 clause 8.6 requires records of release, including evidence of conformity with the acceptance criteria and traceability to the person who authorised it.',
      },
      { h2: 'Delivery and installation at the patient\'s home' },
      {
        p: 'Setting up a bed or a machine in a home, and showing the family how to use it, happens at the point of contact with the customer. The Auditing Practices Group paper on service organisations explains that processes delivered in real time at the organisation-customer interface can rarely be verified before the customer receives them, so they need to be validated, and staff need the right tools, training and authority. ISO/TC 176 notes that the requirement to validate processes now sits in clause 8.5.1.',
      },
      {
        p: 'GDPMD paragraph 23 adds delivery records for medical devices: documentation showing the date, the device name, the quantity, the batch or lot number and/or model and serial number, and the name and address of the distributor and the addressee, with delivery transactions kept as proof of supply. It also requires user and service manuals and other relevant documents from the manufacturer to be provided to the customer. Planning the delivery belongs in the same process. The same operator\'s page on [hospital bed delivery time and cost](https://www.katil-hospital-bed.my/en/answers/hospital-bed-delivery-time-and-cost/) lists what it confirms before setting a delivery slot: stock, postcode, access to the home, the payment arrangement and a slot agreed in writing.',
      },
      { h2: 'Monitoring and measuring resources (7.1.5)' },
      {
        p: 'Clause 7.1.5 requires evidence that monitoring and measuring resources are fit for purpose. Where measurement traceability is a requirement, or you consider it essential to confidence in your results, measuring equipment must be calibrated or verified, identified and safeguarded (7.1.5.2). The Auditing Practices Group stresses that the level of control depends on how the equipment is used, and that having no equipment that needs calibration does not by itself make the clause non-applicable.',
      },
      {
        p: 'In a rental workshop, this clause covers any instrument used to decide whether a returned unit can be released: test equipment for powered devices, gauges, and the checklists themselves. GDPMD paragraph 28 also requires equipment used for testing, maintenance and conservation of medical devices to be calibrated or verified at specific intervals.',
      },
      { h2: 'Complaints, nonconforming outputs and corrective action (8.7, 10.2)' },
      {
        p: 'There is no single ISO 9001 clause on complaints. The Auditing Practices Group links complaint handling to clauses 5.1.2, 8.2.1 c), 9.1.2, 9.1.3, 9.3 and 10.2.1, and points to ISO 10002 as guidance (not requirements) for a complaints-handling process. For service processes that involve the customer directly, its service organisations paper says auditors look at whether staff are empowered to decide what to do, for example to stop the service, replace it or offer an alternative, and at the identification, segregation and replacement of the service equipment involved.',
      },
      {
        p: 'For a rental company, that translates into a simple rule: a unit that fails in a home is replaced, and the faulty unit is tagged and kept apart until it is investigated. Clause 8.7 requires records of the nonconformity, the actions taken, any concessions and who decided. Clause 10.2.2 requires records of the nature of nonconformities, the actions taken and the results of corrective action. Our guide to [nonconformity and corrective action](/blog/iso-9001-nonconformity-corrective-action) covers root cause and the difference between a correction and a corrective action.',
      },
      {
        p: 'GDPMD paragraph 38 sets its own complaint rules for medical devices: a documented complaint procedure, and every complaint about a defective device recorded and thoroughly investigated, with records of the investigation and follow-up actions.',
      },
      {
        p: 'Clause 9.1.3 also asks you to analyse and evaluate data, including data on customer satisfaction. Rental and delivery records are a ready source. For an example of an operator analysing its own completed orders, with its methods and limits stated, see the same operator\'s [home-care equipment operations report](https://www.katil-hospital-bed.my/en/data/malaysia-home-care-report-2026/), which covers rental duration, delivered orders and regional coverage.',
      },
      { h2: 'GDPMD is a separate legal requirement' },
      {
        p: 'GDPMD (MDA/RR No 1, first revision November 2015) is made under Appendix 4 of Schedule 3 of the Medical Device Regulations 2012. It applies to authorised representatives of foreign manufacturers, importers and distributors of medical devices in Malaysia, and does not cover manufacturers and retailers. MDA states that GDPMD is a requirement for the establishment licensing of a distributor, and that a distributor shall obtain an establishment licence. Section 15(1) of the Medical Device Act 2012 (Act 737), as MDA summarises it, says no establishment shall import, export or place in the market any registered medical device without that licence.',
      },
      {
        p: 'GDPMD certification is carried out by a conformity assessment body registered with MDA, and GDPMD itself states that certification to it does not imply compliance with any written law. On the ISO side, the Auditing Practices Group quotes ISO/IEC 17021-1: a management system certification audit is not a legal compliance audit. So an ISO 9001 certificate does not replace GDPMD or the establishment licence, and GDPMD does not replace ISO 9001 when a customer or tender asks for it.',
      },
      {
        p: 'Whether your rental company falls under GDPMD depends on your role. GDPMD defines a distributor as a person in the supply chain who, on its own behalf, places a medical device on the market and furthers its availability to the end user. Confirm your position with MDA. Many GDPMD paragraphs, such as management review, document control, complaints, internal audit and corrective action, overlap with ISO 9001, so one management system can be designed to cover both. For the GDPMD side, our sister site covers [GDPMD certification and MDA establishment licence support](https://www.gdpmd.my/).',
      },
      { h2: 'Where to start' },
      {
        ol: [
          'Write the scope of your QMS around what you actually do: rental, sale, delivery, set-up, servicing and collection.',
          'Build a unit register: one line per serial number, with every rental, return, cleaning, inspection and repair linked to it.',
          'Write the return-to-release procedure and its acceptance criteria, and name who may release a unit.',
          'Use a delivery and set-up checklist that the customer signs at the home.',
          'Log every complaint and every unit failure, and review them for corrective action and at management review.',
          'Check your records against [ISO 9001 mandatory documents and records](/blog/iso-9001-mandatory-documents).',
        ],
      },
      { h2: 'Sources' },
      {
        ul: [
          'ISO/TC 176/SC 2: [Guidance on the requirements for documented information of ISO 9001:2015](https://committee.iso.org/files/live/sites/tc176sc2/files/documents/ISO%209001%202015%20-%20Implementation%20guidance%20docs/ISO9001_2015_Guidance_on_Documented_Information.docx) (records required by 7.1.5, 8.2.3, 8.4.1, 8.5.2, 8.5.3, 8.6, 8.7 and 10.2.2).',
          'ISO/TC 176/SC 2: [ISO 9001:2015 frequently asked questions](https://committee.iso.org/files/live/sites/tc176sc2/files/documents/ISO%209001%202015%20-%20Implementation%20guidance%20docs/ISO9001_2015_Frequently_Asked_Questions.docx) (8.4 naming, validation in 8.5.1, post-delivery activities in 8.5.5).',
          'ISO/TC 176/SC 2: [Correlation matrices between ISO 9001:2008 and ISO 9001:2015](https://committee.iso.org/files/live/sites/tc176sc2/files/documents/ISO%209001%202015%20-%20Implementation%20guidance%20docs/ISO9001_2015_Correlation_Matrices.docx) (clause titles).',
          'ISO 9001 Auditing Practices Group: [Customer communication](https://committee.iso.org/files/live/sites/tc176/files/PDF%20APG%20New%20Disclaimer%2012-2023/ISO-TC%20176-TF_APG-CustomerCommunication.pdf) (text of 8.2.1), [Service organizations](https://committee.iso.org/files/live/sites/tc176/files/PDF%20APG%20New%20Disclaimer%2012-2023/ISO-TC%20176-TF_APG-ServiceOrganizations.pdf), [External providers](https://committee.iso.org/files/live/sites/tc176/files/PDF%20APG%20New%20Disclaimer%2012-2023/ISO-TC%20176-TF_APG-ExternalProviders.pdf), [Scope and applicability](https://committee.iso.org/files/live/sites/tc176/files/PDF%20APG%20New%20Disclaimer%2012-2023/ISO-TC%20176-TF_APG-Scope%20and%20app%20rev%2012-01-2023%20ed1.pdf), [Monitoring and measuring resources](https://committee.iso.org/files/live/sites/tc176/files/PDF%20APG%20New%20Disclaimer%2012-2023/ISO-TC%20176-TF_APG-MonitoringMeasuring.pdf), [Measurement traceability](https://committee.iso.org/files/live/sites/tc176/files/PDF%20APG%20New%20Disclaimer%2012-2023/ISO-TC%20176-TF_APG-MeasurementTraceability.pdf), [Customer complaints](https://committee.iso.org/files/live/sites/tc176/files/PDF%20APG%20New%20Disclaimer%2012-2023/ISO-TC%20176-TF_APG-CustomerComplaints.pdf) and [Statutory and regulatory requirements](https://committee.iso.org/files/live/sites/tc176/files/PDF%20APG%20New%20Disclaimer%2012-2023/ISO-TC%20176-TF_APG-StatutoryRegulatory.pdf).',
          'Department of Standards Malaysia: [MS ISO 9001:2015, Quality management systems - Requirements (ISO 9001:2015, IDT)](https://seal.matrade.gov.my/neuaxis-e/Record/0000036481/Description), library record.',
          'Medical Device Authority: [Good Distribution Practice for Medical Devices, MDA/RR No 1, November 2015](https://www.mda.gov.my/index.php/documents/guidance-documents/1781-good-distribution-practice-for-medical-devices-gdpmd/file) (paragraphs 2, 3, 16, 23, 24, 26, 28 and 38).',
          'Medical Device Authority: [FAQ](https://www.mda.gov.my/index.php/faq/tags) and [establishment licence information](https://www.mda.gov.my/index.php/industry/establishment-licence/establishment-license-information) (GDPMD and the distributor establishment licence; section 15(1) of Act 737).',
          'DNV: [The new edition of ISO 9001 is released](https://www.dnv.com/ca/news/2026/ba_new-edition-of-the-quality-management-system-standard-iso-9001-released/) (ISO 9001:2026 publication and three-year transition).',
        ],
      },
    ],
    faqs: [
      {
        q: 'Does an ISO 9001 certificate meet the MDA GDPMD requirement?',
        a: 'No. GDPMD is a separate regulatory requirement under the Medical Device Regulations 2012, certified by a conformity assessment body registered with MDA. An ISO 9001 certification audit is not a legal compliance audit, so it does not replace GDPMD or the MDA establishment licence.',
      },
      {
        q: 'Does ISO 9001 require a serial number on every rental unit?',
        a: 'ISO 9001 requires unique identification of outputs when traceability is a requirement. For medical devices, GDPMD traceability records include the serial number as appropriate. In practice, a rental fleet is hard to control without tracking each unit by its own identifier.',
      },
      {
        q: 'Is a returned rental unit a nonconforming output?',
        a: 'GDPMD says returned medical devices shall be treated as nonconforming. Under ISO 9001, you define the acceptance criteria a returned unit must meet and keep a record of who released it before it goes to the next customer.',
      },
      {
        q: 'Is customer information covered by ISO 9001 clause 8.5.3?',
        a: 'Yes, it can be. The ISO 9001 Auditing Practices Group treats customer information as customer property when it explains when clause 8.5.3 may not apply.',
      },
    ],
    related: ['iso-9001-nonconformity-corrective-action', 'iso-9001-mandatory-documents'],
  },
  {
    slug: 'iso-45001-patient-handling-manual-handling',
    title: 'ISO 45001 and patient handling: treating lifts and transfers as an occupational hazard',
    seoTitle: 'ISO 45001 Patient Handling: Lifting and Transfer Risks',
    description:
      'How a care home, clinic or home-care provider in Malaysia manages patient lifting and transfers under ISO 45001: OSHA 1994 section 18B, DOSH manual handling guidance, the hierarchy of controls and the records to keep.',
    keywords: [
      'ISO 45001 patient handling',
      'ISO 45001 care home Malaysia',
      'manual handling risk assessment Malaysia',
      'OSHA 1994 section 18B risk assessment',
      'hierarchy of controls patient transfer',
    ],
    published: '2026-12-10',
    updated: '2026-12-26',
    summary: [
      'DOSH defines manual handling as force exerted by a person in lifting, lowering, pushing, pulling, carrying, holding or restraining a person, animal or object, so moving a patient is a manual handling task in the same sense as moving a carton.',
      'Since 1 June 2024 the Occupational Safety and Health Act 1994 applies to all places of work in Malaysia, with three exclusions, and section 18B requires every employer to conduct a risk assessment and to implement the risk control it shows is needed.',
      'ISO 45001:2018 clause 8.1.2 is titled "Eliminating hazards and reducing OH&S risks". The hierarchy of controls runs from elimination and substitution through engineering and administrative controls to personal protective equipment.',
      'For patient transfers, the evidence trail is the risk assessment, the handling plan for each person, training records, equipment maintenance records and incident reports.',
    ],
    body: [
      { h2: 'Why patient handling belongs in an OH&S management system' },
      {
        p: 'A care home, a clinic or a home-care provider moves people all day: out of bed, into a chair, onto a toilet, into a car. The Department of Occupational Safety and Health (DOSH) defines manual handling in its Guidelines for Manual Handling at Workplace 2018 as any activity requiring the use of force exerted by a person in lifting, lowering, pushing, pulling, carrying, holding or restraining "a person, animal or any objects". The same guidelines say manual handling activities contribute to 40% of reported musculoskeletal disorder cases in Malaysia.',
      },
      {
        p: 'The UK Health and Safety Executive (HSE) says in its care home guidance, HSG220, that a significant number of injuries to care home staff are caused by moving and handling people. It lists three results of poor practice: back pain and musculoskeletal disorders, accidents that can injure both the employee and the resident, and discomfort and a lack of dignity for the resident.',
      },
      {
        p: 'ISO 45001:2018 defines a **hazard** as a "source with a potential to cause injury and ill health". A transfer done by hand fits that definition. The standard says it applies to any organisation regardless of its size, type and activities, so a ten-bed nursing home can use it as well as a factory. If you are still deciding between standards, see [ISO 9001 vs ISO 14001 vs ISO 45001](/blog/iso-9001-vs-iso-14001-vs-iso-45001).',
      },
      {
        note: 'Edition check: on 10 December 2026 the ISO catalogue listed ISO 45001:2018 as the published edition, last reviewed and confirmed in 2024, with one amendment, and listed a draft, ISO/DIS 45001, as the next version under development. The clause numbers in this article are from the 2018 edition.',
      },
      { h2: 'The law in Malaysia: OSHA 1994 after the 2022 amendment' },
      {
        p: 'The Occupational Safety and Health (Amendment) Act 2022 (Act A1648) came into operation on 1 June 2024, the date appointed by the Minister of Human Resources in gazette notification P.U. (B) 128. Section 1(2) of the amended Occupational Safety and Health Act 1994 (Act 514) says the Act applies to all places of work throughout Malaysia, including the public services and statutory authorities. The First Schedule lists the work it does not apply to: domestic employment of a domestic servant within the meaning of the Employment Act 1955, the armed forces, and work on board ships governed by the merchant shipping ordinances.',
      },
      {
        p: 'For an employer in care, these sections matter most:',
      },
      {
        ul: [
          '**Section 15**: the duty to ensure, so far as is practicable, the safety, health and welfare at work of all employees. It extends to safe plant and systems of work, and to the information, instruction, training and supervision employees need.',
          '**Section 16**: a written safety and health policy, revised as often as appropriate and brought to the notice of all employees, except in such cases as may be prescribed.',
          '**Section 18B**: every employer, self-employed person or principal shall conduct a risk assessment of the safety and health risk posed to any person who may be affected by the undertaking at the place of work. Where the assessment indicates that risk control is required, the control shall be implemented.',
          '**Section 19**: contravening section 15, 16, 17, 18, 18A or 18B is an offence, with a fine not exceeding RM500,000, imprisonment for up to two years, or both.',
          '**Section 29A**: an employer with five or more employees at a place of work that is not in a class gazetted under section 29(1) shall appoint one employee as occupational safety and health coordinator.',
          '**Section 30**: a safety and health committee where forty or more persons are employed at the place of work, or where the Director General directs.',
        ],
      },
      {
        p: 'ISO 45001 lists the fulfilment of legal requirements among the intended outcomes of the management system, and clause 6.1.3 is titled "Determination of legal requirements and other requirements". For a Malaysian care provider, the sections above go on that list. Two of the ergonomics guidelines DOSH publishes support the risk assessment: the Guidelines for Manual Handling at Workplace 2018 and the Guidelines on Ergonomics Risk Assessment at Workplace 2017. The scope statement of the 2018 guidelines refers to the industries listed in the schedule of the Act at that time. It was written before the amendment that extended the Act to all places of work.',
      },
      { h2: 'Where transfers sit in the ISO 45001 clauses' },
      {
        p: 'The clause titles below are from the contents page of ISO 45001:2018. The right-hand column is how each one applies to moving people.',
      },
      {
        table: {
          head: ['Clause', 'Title in ISO 45001:2018', 'Applied to patient handling'],
          rows: [
            ['5.4', 'Consultation and participation of workers', 'The carers and nurses who do the transfers take part in assessing them and in choosing equipment.'],
            ['6.1.2', 'Hazard identification and assessment of risks and opportunities', 'Every type of transfer and every other handling task is listed and assessed.'],
            ['6.1.3', 'Determination of legal requirements and other requirements', 'OSHA 1994 and the DOSH guidelines you follow are identified and kept up to date.'],
            ['7.2', 'Competence', 'Staff are trained and checked on the techniques and equipment they use.'],
            ['8.1.2', 'Eliminating hazards and reducing OH&S risks', 'Controls are chosen in order of the hierarchy of controls.'],
            ['8.1.3', 'Management of change', 'A new resident, a change in a person\'s mobility or a new piece of equipment triggers a fresh look at the assessment.'],
            ['8.1.4', 'Procurement', 'Handling equipment is bought or rented against stated requirements.'],
            ['8.2', 'Emergency preparedness and response', 'Falls and evacuations are planned for, because they are also handling tasks.'],
            ['9.1, 9.2', 'Monitoring, measurement, analysis and performance evaluation; Internal audit', 'Someone checks that the planned methods are the ones used on the floor.'],
            ['10.2', 'Incident, nonconformity and corrective action', 'Injuries and near-misses during transfers are investigated and acted on.'],
          ],
        },
      },
      {
        p: 'Home-care providers should read two definitions closely. A **worker** in ISO 45001 is a person performing work or work-related activities that are under the control of the organisation, and the notes to that definition include agency workers and workers of external providers. A **workplace** is a "place under the control of the organization where a person needs to be or to go for work purposes", with a note that the organisation\'s responsibilities for a workplace depend on its degree of control over it. A client\'s bedroom is not yours to rebuild, but the method, the equipment and the number of staff you send are within your control.',
      },
      { h2: 'Hazard identification: more than the lift itself' },
      {
        p: 'The DOSH manual handling guidelines describe three ways to identify hazards: an observation or walk-through survey, interviews with the employees who do the task, and a review of existing documents such as procedures, accident and near-miss reports, medical records and complaints about musculoskeletal injuries. They add a musculoskeletal pain and discomfort survey as an early indicator, and say that risk assessments should be conducted in consultation with the employees who perform the tasks.',
      },
      {
        p: 'The guidelines give assessment methods for lifting and lowering, repetitive lifting, lifting with a twisted posture, pushing and pulling, handling while seated and carrying. Two points in them carry over directly to care work. First, there is no weight threshold at which a manual handling operation changes from safe to unsafe. Second, individual employees may be at significant risk, for example pregnant workers, young workers, those new to the job, or those with a significant health problem or a recent injury.',
      },
      {
        p: 'The case studies in the DOSH guidelines come from industry, so for the person being moved it helps to borrow from HSG220. It says the risk assessment and care plan for an individual resident should cover, day and night:',
      },
      {
        ul: [
          'what the resident is able and unable to do independently;',
          'how far the resident can support their own weight, and other relevant factors such as pain, disability, spasm, fatigue, tissue viability or a tendency to fall;',
          'how far the resident can take part in or cooperate with transfers;',
          'whether the resident needs help to reposition or sit up in bed or in a chair, and how that will be done;',
          'the specific equipment to be used, including the type of bed, bath and chair, and the type of hoist and sling;',
          'the assistance needed for each type of transfer, including the number of staff;',
          'moving and handling in emergencies, such as a fire evacuation or a fall.',
        ],
      },
      {
        p: 'HSG220 also warns that a resident\'s needs and abilities can change over the course of a day, and that care homes have significant "non-people" handling risks in the laundry, kitchen, stores, cleaning and maintenance. The same applies to equipment that travels with a patient. Pushing a wheelchair is a pushing and pulling task. Taking someone to a clinic appointment means folding a wheelchair and lifting it into a vehicle, so the weight of the chair and how it folds belong in the assessment; a [lightweight folding electric wheelchair](https://travelwheelchair.my/) is one type sold for car-boot travel. A cylinder supplied under an [oxygen cylinder rental](https://sewamesinoksigen.my/products/oxygen-cylinder-rental/) arrangement is a load too, whenever staff carry or reposition it. (Both linked pages are in Malay, on sites run by AA Alive Sdn Bhd, the company behind this site.)',
      },
      { h2: 'The hierarchy of controls applied to transfers' },
      {
        p: 'DOSH\'s Guidelines for Hazard Identification, Risk Assessment and Risk Control (HIRARC) 2008 define the hierarchy of control as the established priority order for the types of measures used to control risks. They start with elimination and substitution at the source of the hazard, then engineering controls, then administrative controls, and call personal protective equipment the least desirable control. BSI describes the same five levels in its explanation of occupational health and safety management systems: elimination, substitution, engineering controls, administrative controls and personal protective equipment, moving to the next level down only when the one above is not feasible.',
      },
      {
        table: {
          head: ['Level', 'What it can look like for patient transfers'],
          rows: [
            ['Elimination', 'The person moves without being lifted. HSG220 lists helping a resident sit up in bed, and helping a resident stand from the bed, among the tasks where an electric profiling bed significantly reduces the risk of injury.'],
            ['Substitution', 'A manual lift is replaced by a different method: a hoist and sling, a transfer board from seat to wheelchair, or a slide sheet.'],
            ['Engineering controls', 'Hoists, standing aids, height-adjustable beds and baths, support rails, and the environment itself. HSG220 names flooring, ramps, lighting and space restrictions.'],
            ['Administrative controls', 'A written handling plan for each person, the number of carers for each transfer, practical training, supervision and periodic review.'],
            ['Personal protective equipment', 'The last resort. The DOSH manual handling guidelines do not recommend back support belts unless the employee is advised and supervised by the treating physician.'],
          ],
        },
      },
      {
        p: 'HSE\'s list of equipment a care provider may need includes hoists, slings of different types and sizes, slide sheets, transfer boards, turntables, electric profiling beds, wheelchairs, handling belts, lifting cushions and bed levers. Several of these come in versions for home use. [Patient transfer chairs and hoists](https://transferchair.my/) are made for moving a person between bed, wheelchair, toilet and car, and a hoist can be rented as well as bought. For a person who is hoisted, HSE says the risk assessment and care plan should specify which hoist to use for which task, and the type and size of sling. A side-by-side comparison of [electric and hydraulic patient hoists](https://yaya.med/en/patient-transfer) shows what changes for the carer: one lifts at the press of a button, the other is worked with a pump lever.',
      },
      {
        p: 'For care given in bed, this guide to the [electric hospital bed](https://www.katil-hospital-bed.my/en/electric-hospital-bed/) explains what the motors do: raise the backrest, lift the knees and change the height of the bed. Where a person can control a powered chair, the carer no longer pushes, and [electric wheelchair rental](https://ewheelchair.my/en/electric-wheelchair-rental-malaysia) is one way to meet a short-term need. (The four sites linked in this section are also run by AA Alive Sdn Bhd, the company behind this site. The transfer chair site is in Malay.)',
      },
      {
        p: 'Three cautions from the same sources. HSE says equipment should be introduced only after an assessment and used in accordance with the care plan and the manufacturer\'s instructions. It also says an across-the-board "no lifting" policy overlooks the needs of the individual and the benefit to them of appropriate help with mobility. And new equipment brings new hazards: HSG220 notes that electric profiling beds are significantly heavier than standard beds, that cables can be damaged or become a trip hazard, and that people can be trapped in moving parts. That is what clause 8.1.3, management of change, is for. The DOSH guidelines make the same point about powered equipment in general: it must be combined with employee training, a maintenance programme and compliance with safety precautions.',
      },
      { h2: 'Records an auditor will ask to see' },
      {
        p: 'ISO 45001 defines documented information as information the organisation is required to control and maintain, and says it can refer to evidence of results achieved, that is, records. Clause 7.5 covers how documented information is created, updated and controlled. For patient handling, an auditor following the trail from hazard to control will expect to find:',
      },
      {
        ol: [
          '**The risk assessment.** The HIRARC guidelines say each HIRARC must be fully documented, signed by the person in charge of the area, approved by the employer and communicated to employees, with a review every three years or whenever processes or activities change. They ask for assessment records to be kept for at least three years.',
          '**A handling plan for each person**, covering the points listed above, kept where staff can reach it. HSE describes the common practice of keeping the assessment in the care plan with a quick reference guide in a convenient place.',
          '**Training records.** HSG220 says training for some tasks needs practical instruction, demonstration and practice, such as safe use of a hoist and sling or a two-person handling task.',
          '**Equipment records.** HSE lists failure of equipment due to lack of maintenance or inspection among the common problems with hoists. A register that identifies each unit and its maintenance history answers this; our article on [ISO 9001 for home medical equipment rental](/blog/iso-9001-home-medical-equipment-rental) covers unit identification in detail.',
          '**Incident, near-miss and discomfort reports**, with the investigation and the corrective action taken. The same logic as [nonconformity and corrective action](/blog/iso-9001-nonconformity-corrective-action) in ISO 9001 applies.',
          '**Evidence of consultation**: minutes of the safety and health committee where section 30 applies, or the work of the coordinator under section 29A.',
          '**Monitoring.** HSG220 says monitoring should include checks that staff are using safe practices and should identify whether further instruction, training or supervision is required.',
        ],
      },
      {
        p: 'On retention, the DOSH manual handling guidelines are stricter than HIRARC: records generated under them should be kept for not less than five years, except assessment and investigation reports, which should be kept for not less than thirty years. If you already run internal audits for a quality system, the method in our [ISO 9001 internal audit checklist](/blog/iso-9001-internal-audit-checklist) carries over, with these records as the sample.',
      },
      {
        p: 'ISO 45001 is candid about its limits. Its introduction says that adopting the standard will not in itself guarantee prevention of work-related injury and ill health, and its scope says it does not state specific criteria for OH&S performance. The standard gives the structure. The handling methods come from the assessment you do for your own people, residents and rooms.',
      },
      { h2: 'Sources' },
      {
        ul: [
          'ISO: [ISO 45001:2018, Occupational health and safety management systems - Requirements with guidance for use](https://www.iso.org/standard/63787.html), catalogue page (edition status), and the [publisher sample of the standard](https://cdn.standards.iteh.ai/samples/63787/d11ebcad88d1415cb6c60ded136e0e03/ISO-45001-2018.pdf) (contents page, introduction, scope, and definitions 3.3, 3.6, 3.19 and 3.24).',
          'Department of Occupational Safety and Health: [Occupational Safety and Health Act 1994 (Act 514), reprint as at 1 June 2024](https://dosh.gov.my/wp-content/uploads/2025/01/Occupational-Safety-and-Health-Act-1994-Act-514_Reprint-Version-1.6.2024_English.pdf) (sections 1, 15, 16, 18B, 19, 29A and 30, and the First Schedule).',
          'Federal Government Gazette: [P.U. (B) 128, appointment of date of coming into operation of Act A1648](https://dosh.gov.my/wp-content/uploads/2024/10/Pemberitahuan-Tarikh-Kuat-Kuasa-Akta-A1648-PUB-128-2024.pdf), 2 April 2024.',
          'Department of Occupational Safety and Health: [Guidelines for Manual Handling at Workplace 2018](https://dosh.gov.my/wp-content/uploads/2024/10/Guidelines-for-Manual-Handling-at-Workplace-2018.pdf) (sections 1.0, 1.2, 2.2, 5.1 to 5.3, 6.2.3, 6.3.11 and 6.4.5), and the [list of DOSH ergonomics guidelines](https://dosh.gov.my/en/perundangan/garis-panduan/ergonomik/).',
          'Department of Occupational Safety and Health: [Guidelines for Hazard Identification, Risk Assessment and Risk Control (HIRARC) 2008](https://dosh.gov.my/wp-content/uploads/2026/05/Guidelines-for-Hazard-Identification-Risk-Assessment-and-Risk-Control-HIRARC-2008.pdf) (sections 5 and 6).',
          'Health and Safety Executive (UK): [Health and safety in care homes, HSG220, second edition 2014](https://books.hse.gov.uk/gempdf/hsg220.pdf) (chapter 3, Moving and handling).',
          'Health and Safety Executive (UK): [Moving and handling in health and social care: moving and handling equipment](https://www.hse.gov.uk/healthservices/moving-handling/moving-handling-equipment.htm).',
          'BSI: [What are the risks and opportunities in an occupational health and safety management system?](https://knowledge.bsigroup.com/articles/what-are-the-risks-and-opportunities-in-an-occupational-health-and-safety) (hierarchy of controls).',
        ],
      },
    ],
    faqs: [
      {
        q: 'Does ISO 45001 apply to a care home or a home-care agency?',
        a: 'Yes. The scope of ISO 45001:2018 says it is applicable to any organisation regardless of its size, type and activities. It does not set specific performance criteria, so the handling methods come from your own risk assessment.',
      },
      {
        q: 'Is a risk assessment for patient handling required by law in Malaysia?',
        a: 'Section 18B of the Occupational Safety and Health Act 1994, in force since 1 June 2024, requires every employer to conduct a risk assessment of the safety and health risk posed to any person who may be affected by the undertaking at the place of work, and to implement the risk control it shows is needed. DOSH defines manual handling to include lifting, pushing, pulling or holding a person.',
      },
      {
        q: 'Is a patient\'s home a workplace under ISO 45001?',
        a: 'ISO 45001 defines a workplace as a place under the control of the organisation where a person needs to be or to go for work purposes, and notes that the organisation\'s responsibilities depend on its degree of control over the workplace.',
      },
      {
        q: 'Should care staff wear back support belts for lifting?',
        a: 'The DOSH Guidelines for Manual Handling at Workplace 2018 do not recommend back supports unless the employee is advised and supervised by the treating physician. They cite the lack of scientific evidence, reduced mobility and a false sense of security.',
      },
      {
        q: 'Is a "no lifting" policy enough?',
        a: 'Not by itself. The UK Health and Safety Executive says an across-the-board no lifting policy overlooks the needs of the individual. It asks for a suitable and sufficient risk assessment for each person who needs help with moving and handling.',
      },
    ],
    related: ['iso-9001-vs-iso-14001-vs-iso-45001', 'iso-9001-home-medical-equipment-rental'],
  },
]

export function getPost(slug: string) {
  return BLOG_POSTS.find((p) => p.slug === slug)
}

export function formatPostDate(iso: string) {
  return new Date(`${iso}T00:00:00+08:00`).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'Asia/Kuala_Lumpur',
  })
}
