import type { SyllabusSubject } from '../../types/nsct';
import { docLink, ytSearch } from './helpers';

const SID = 'software-engineering';

export const seSubject: SyllabusSubject = {
  id: SID,
  code: 'NSCT-05',
  name: 'Software Engineering',
  shortName: 'Software Engineering',
  weightage: 10,
  mockQuestionCount: 10,
  description:
    'Systematic engineering of reliable software: SDLC models, Agile/Scrum/Kanban, requirements, UML diagrams, architecture, design patterns, white/black-box testing, SQA, metrics, and risk.',
  focusNote:
    'Accounts for 10% of the NSCT blueprint. Expect practical scenario questions selecting SDLC models, testing techniques, UML diagram relationships, coupling/cohesion, and Scrum roles.',
  topics: [
    {
      id: 'se-01',
      subjectId: SID,
      order: 1,
      title: 'Introduction to Software Engineering',
      subtopics: ['Software Characteristics & Crisis', 'Engineering vs Coding', 'Verification vs Validation', 'Software Quality Attributes'],
      studyContent: {
        summary:
          'Software engineering applies disciplined, quantifiable processes to build maintainable, reliable software within cost and schedule constraints.',
        definitions: [
          { term: 'Verification', definition: '"Are we building the product right?" — Checking conformance against specifications (reviews, static analysis, unit tests).' },
          { term: 'Validation', definition: '"Are we building the right product?" — Checking fitness for actual user needs (acceptance testing, beta feedback).' },
        ],
        coreConcepts: [
          'Software does not wear out physically like hardware, but deteriorates functionally due to accumulated change complexity and technical debt.',
          'Cost of fixing a defect grows exponentially from Requirements -> Design -> Coding -> Production.',
          'Core quality attributes (ISO 25010): Reliability, Maintainability, Usability, Efficiency, Security, Portability.',
        ],
        advancedConcepts: [
          'Brooks’ Law: "Adding manpower to a late software project makes it later" due to O(n^2) communication overhead and onboarding.',
        ],
        practicalExample: {
          title: 'Verification vs Validation Scenario',
          description: 'A login form validates email format exactly per SRS (Verification passed), but users fail to log in with phone numbers as expected (Validation failed).',
        },
        formulasAndDetails: [
          'Communication channels among n engineers = n(n - 1) / 2',
        ],
        commonMisconceptions: [
          'Swapping Verification and Validation definitions.',
        ],
        examKeyPoints: [
          'Memorize Verification ("product right") vs Validation ("right product") and communication channel formula n(n-1)/2.',
        ],
        studyOrder: {
          studyFirst: 'Verification vs Validation and defect-cost escalation curve',
          dependencies: 'Foundation for all SE topics',
          memorize: 'V&V distinction and n(n-1)/2 communication paths',
          understandPractically: 'Identifying verification vs validation failures in scenarios',
          frequentlyConfused: 'Verification (spec compliance) vs Validation (user need)',
          numericalPractice: 'Communication overhead growth with team size',
        },
      },
      resources: [
        ytSearch('se01-v1', SID, 'se-01', 'Software Engineering & V&V Fundamentals', 'Gate Smashers', 'Beginner', 'Gate Smashers software engineering verification validation'),
        docLink('se01-d1', SID, 'se-01', 'Software Engineering Overview', 'GeeksforGeeks', 'Beginner', 'https://www.geeksforgeeks.org/software-engineering-introduction-to-software-engineering/'),
      ],
    },
    {
      id: 'se-02',
      subjectId: SID,
      order: 2,
      title: 'Software Process Models',
      subtopics: ['Waterfall & V-Model', 'Incremental & Evolutionary', 'Prototyping Model', 'Spiral Model (Risk-Driven)'],
      studyContent: {
        summary:
          'Process models structure SDLC phases (Planning, Requirements, Design, Implementation, Testing, Maintenance) according to requirement stability and project risk.',
        definitions: [
          { term: 'Spiral Model (Boehm)', definition: 'Risk-driven iterative model cycling through Objectives, Risk Analysis, Development/Testing, and Planning.' },
          { term: 'V-Model', definition: 'Verification & Validation model pairing each development phase directly with a corresponding testing level.' },
        ],
        coreConcepts: [
          'Waterfall: sequential, rigid, fits stable well-understood requirements (e.g., safety-critical firmware with fixed specs). Fails when requirements evolve.',
          'Prototyping: builds rapid throwaway or evolutionary mockups when users cannot articulate UI/requirements upfront.',
          'Incremental: delivers working prioritized slices early; Spiral: explicitly manages high technical/business risks each loop.',
        ],
        advancedConcepts: [
          'V-Model mappings: Requirements <-> Acceptance Test; System Design <-> System Test; Architecture <-> Integration Test; Module Design <-> Unit Test.',
        ],
        diagramType: 'sdlc',
        practicalExample: {
          title: 'Choosing a Process Model',
          description: 'A novel AI medical diagnostic tool with high algorithmic risk and unclear regulatory UX fits Spiral + Prototyping, NOT Waterfall.',
        },
        formulasAndDetails: [
          'Spiral 4 Quadrants: Determine Objectives -> Identify & Resolve Risks -> Develop & Test -> Plan Next Iteration',
        ],
        commonMisconceptions: [
          'Thinking Prototyping is the same as final production coding without redesign.',
        ],
        examKeyPoints: [
          'Match scenario clues: "risk analysis" -> Spiral; "unclear UI requirements" -> Prototyping; "fixed regulatory specs" -> Waterfall/V-Model.',
        ],
        studyOrder: {
          studyFirst: 'Waterfall, V-Model, Prototyping, Incremental, Spiral',
          dependencies: 'Prepares for Agile Software Development',
          memorize: 'V-Model phase-to-test pairs and Spiral 4 quadrants',
          understandPractically: 'Selecting the right SDLC model for project scenarios',
          frequentlyConfused: 'Incremental (planned slices) vs Iterative/Evolutionary (refined versions)',
          numericalPractice: 'Comparing delivery timelines across sequential vs incremental releases',
        },
      },
      resources: [
        ytSearch('se02-v1', SID, 'se-02', 'SDLC Models: Waterfall, Spiral, V-Model, Prototyping', 'Gate Smashers', 'Beginner', 'Gate Smashers SDLC models waterfall spiral prototyping'),
        docLink('se02-d1', SID, 'se-02', 'SDLC Models Comparison', 'GeeksforGeeks', 'Beginner', 'https://www.geeksforgeeks.org/software-development-life-cycle-sdlc/'),
      ],
    },
    {
      id: 'se-03',
      subjectId: SID,
      order: 3,
      title: 'Agile Software Development',
      subtopics: ['Agile Manifesto Values', 'Scrum Roles, Artifacts & Events', 'Kanban & WIP Limits', 'Extreme Programming (XP)'],
      studyContent: {
        summary:
          'Agile prioritizes iterative delivery, customer collaboration, and adaptability through frameworks like Scrum (time-boxed sprints) and Kanban (continuous flow with WIP limits).',
        definitions: [
          { term: 'Scrum Roles', definition: 'Product Owner (maximizes value, owns Product Backlog), Scrum Master (servant-leader, removes impediments), Developers (cross-functional delivery team).' },
          { term: 'Kanban WIP Limit', definition: 'Maximum number of work items allowed in a workflow column simultaneously to expose bottlenecks and keep flow smooth.' },
        ],
        coreConcepts: [
          'Scrum Artifacts: Product Backlog, Sprint Backlog, Increment (governed by Definition of Done).',
          'Scrum Events: Sprint (1–4 weeks), Sprint Planning, Daily Scrum (15 min), Sprint Review (inspect product), Sprint Retrospective (inspect process).',
          'XP practices: Pair Programming, Test-Driven Development (TDD: Red-Green-Refactor), Continuous Integration, Small Releases.',
        ],
        advancedConcepts: [
          'Velocity (story points completed per sprint) is a planning metric for the team, NOT a cross-team productivity benchmark.',
        ],
        practicalExample: {
          title: 'Sprint Review vs Sprint Retrospective',
          description: 'Sprint Review demos working software to stakeholders; Sprint Retrospective is internal team reflection on how to improve workflow.',
        },
        formulasAndDetails: [
          'Agile Manifesto: Individuals & interactions > processes & tools; Working software > comprehensive docs; Customer collaboration > contract negotiation; Responding to change > following a plan',
        ],
        commonMisconceptions: [
          'Thinking Agile means zero documentation or zero planning, or that Scrum Master assigns daily tasks like a traditional manager.',
        ],
        examKeyPoints: [
          'Distinguish Product Owner vs Scrum Master, Sprint Review vs Retrospective, and Scrum (time-boxed sprints) vs Kanban (continuous flow + WIP limits).',
        ],
        studyOrder: {
          studyFirst: 'Agile 4 values and Scrum 3 roles / 3 artifacts / 5 events',
          dependencies: 'Connects to Requirements (User Stories) and Testing (TDD)',
          memorize: 'Product Owner vs Scrum Master; Sprint Review vs Retrospective',
          understandPractically: 'Applying Kanban WIP limits and TDD Red-Green-Refactor',
          frequentlyConfused: 'Sprint Review (product/stakeholders) vs Sprint Retrospective (process/team)',
          numericalPractice: 'Burndown chart and velocity forecast calculations',
        },
      },
      resources: [
        ytSearch('se03-v1', SID, 'se-03', 'Agile, Scrum & Kanban Explained', 'Gate Smashers', 'Beginner', 'Agile Scrum Kanban Sprint Review Retrospective'),
        docLink('se03-d1', SID, 'se-03', 'Agile & Scrum Methodology', 'GeeksforGeeks', 'Beginner', 'https://www.geeksforgeeks.org/scrum-software-development/'),
      ],
    },
    {
      id: 'se-04',
      subjectId: SID,
      order: 4,
      title: 'Software Requirements Engineering',
      subtopics: ['Functional vs Non-Functional Requirements', 'SRS Document (IEEE 830)', 'User Stories & Acceptance Criteria', 'Requirements Elicitation & Traceability'],
      studyContent: {
        summary:
          'Requirements engineering discovers, analyzes, specifies, and validates what a system must do (functional) and how well it must perform (non-functional).',
        definitions: [
          { term: 'Functional Requirement (FR)', definition: 'Describes specific system behaviors, calculations, inputs, and outputs (e.g., "System shall send OTP on login").' },
          { term: 'Non-Functional Requirement (NFR)', definition: 'Quality attributes and constraints on performance, availability, security, scalability, and usability (e.g., "99.9% uptime, <200ms p95 latency").' },
        ],
        coreConcepts: [
          'User Story format: "As a [role], I want [capability], so that [benefit]" paired with INVEST criteria (Independent, Negotiable, Valuable, Estimable, Small, Testable).',
          'Requirements Traceability Matrix (RTM) links each requirement ID to design modules and test cases.',
          'Elicitation techniques: interviews, questionnaires, observation/ethnography, JAD workshops, prototyping.',
        ],
        advancedConcepts: [
          'Good SRS properties: Unambiguous, Complete, Verifiable, Consistent, Modifiable, Traceable.',
        ],
        practicalExample: {
          title: 'Classifying FR vs NFR',
          description: '"Export grades as CSV" = Functional. "Export 10,000 rows in under 2 seconds using TLS 1.3" = Non-Functional.',
        },
        formulasAndDetails: [
          'User Story: As a <user>, I want <goal>, so that <reason>',
        ],
        commonMisconceptions: [
          'Writing vague unmeasurable NFRs ("System must be fast and user-friendly") instead of testable metrics ("<200ms response").',
        ],
        examKeyPoints: [
          'Classify tricky requirement statements accurately into Functional vs Non-Functional (Domain/System constraints).',
        ],
        studyOrder: {
          studyFirst: 'FR vs NFR classification and SRS properties',
          dependencies: 'Feeds into Software Design and System Testing',
          memorize: 'INVEST acronym and FR vs NFR examples',
          understandPractically: 'Rewriting ambiguous wishes into verifiable requirements',
          frequentlyConfused: 'Functional behavior vs Non-functional performance/security constraints',
          numericalPractice: 'Requirements traceability coverage percentage',
        },
      },
      resources: [
        ytSearch('se04-v1', SID, 'se-04', 'Functional vs Non-Functional Requirements & SRS', 'Gate Smashers', 'Beginner', 'functional vs non functional requirements SRS IEEE'),
        docLink('se04-d1', SID, 'se-04', 'Functional vs Non-Functional Requirements', 'GeeksforGeeks', 'Beginner', 'https://www.geeksforgeeks.org/functional-vs-non-functional-requirements/'),
      ],
    },
    {
      id: 'se-05',
      subjectId: SID,
      order: 5,
      title: 'Software Project Management',
      subtopics: ['Effort Estimation (COCOMO, Function Points)', 'Critical Path Method (CPM) & PERT', 'Gantt Charts', 'Team Scheduling'],
      studyContent: {
        summary:
          'Project management estimates effort, schedules dependent tasks using CPM/PERT networks, and manages budgets and staffing.',
        definitions: [
          { term: 'Critical Path', definition: 'Longest-duration path from start to finish in a task dependency network; has zero slack/float and determines minimum project duration.' },
          { term: 'Slack / Float', definition: 'Amount of time a non-critical task can be delayed without delaying the overall project finish date.' },
        ],
        coreConcepts: [
          'PERT 3-point expected duration: E = (Optimistic + 4*MostLikely + Pessimistic) / 6.',
          'COCOMO estimates effort (Person-Months) from KLOC using Organic, Semi-detached, and Embedded modes.',
          'Function Point (FP) analysis estimates size independently of programming language from inputs, outputs, inquiries, internal files, and external interfaces.',
        ],
        advancedConcepts: [
          'Forward pass (Earliest Start/Finish) and Backward pass (Latest Start/Finish) compute exact slack = LS - ES.',
        ],
        practicalExample: {
          title: 'PERT Expected Time Calculation',
          description: 'If Optimistic=4d, Most Likely=7d, Pessimistic=16d: E = (4 + 4*7 + 16) / 6 = 48 / 6 = 8 days.',
        },
        formulasAndDetails: [
          'PERT: E = (O + 4M + P) / 6; SD = (P - O) / 6',
          'Task Slack = LS - ES = LF - EF',
          'COCOMO Basic: Effort = a * (KLOC)^b',
        ],
        commonMisconceptions: [
          'Thinking the Critical Path is the shortest path (it is the LONGEST path through the DAG!).',
        ],
        examKeyPoints: [
          'Practice PERT expected time and identifying the Critical Path + slack in small 5–7 node task graphs.',
        ],
        studyOrder: {
          studyFirst: 'Critical Path Method and PERT formula',
          dependencies: 'Applies DAG concepts to Project Scheduling',
          memorize: 'PERT (O + 4M + P)/6 and Critical Path = longest path, zero slack',
          understandPractically: 'Computing ES, EF, LS, LF on a task network',
          frequentlyConfused: 'Critical Path (longest duration) vs Shortest Path',
          numericalPractice: 'PERT duration and CPM slack calculations',
        },
      },
      resources: [
        ytSearch('se05-v1', SID, 'se-05', 'CPM, PERT & COCOMO Model', 'Gate Smashers', 'Intermediate', 'Gate Smashers CPM PERT COCOMO estimation'),
        docLink('se05-d1', SID, 'se-05', 'COCOMO & Function Point Estimation', 'GeeksforGeeks', 'Intermediate', 'https://www.geeksforgeeks.org/software-engineering-cocomo-model/'),
      ],
    },
    {
      id: 'se-06',
      subjectId: SID,
      order: 6,
      title: 'Software Design',
      subtopics: ['Cohesion & Coupling', 'UML Class, Sequence & Use-Case Diagrams', 'Structural vs Behavioral UML', 'GoF Design Patterns'],
      studyContent: {
        summary:
          'Good software design achieves high cohesion within modules and low coupling between modules, documented via UML diagrams and proven GoF design patterns.',
        definitions: [
          { term: 'Cohesion', definition: 'Degree to which elements inside a single module belong together (Best: Functional cohesion; Worst: Coincidental).' },
          { term: 'Coupling', definition: 'Degree of interdependence between separate modules (Best: Data coupling; Worst: Content coupling).' },
        ],
        coreConcepts: [
          'Target: HIGH Cohesion, LOW Coupling.',
          'UML Class Diagram relationships: Association, Aggregation (hollow diamond, independent lifetime: Dept–Prof), Composition (filled diamond, owned lifetime: House–Room), Generalization (inheritance), Dependency (dashed arrow).',
          'UML Sequence Diagram captures time-ordered message exchanges between objects; Use-Case Diagram captures actor-system goals (`<<include>>` mandatory vs `<<extend>>` optional).',
          'GoF Patterns: Creational (Singleton, Factory, Builder), Structural (Adapter, Decorator, Facade), Behavioral (Observer, Strategy, Command).',
        ],
        advancedConcepts: [
          'Decorator adds responsibilities dynamically via composition without subclass explosion; Strategy swaps interchangeable algorithms at runtime.',
        ],
        practicalExample: {
          title: 'Composition vs Aggregation',
          description: 'Deleting an Order deletes its OrderItems (Composition, filled diamond). Deleting a Playlist leaves Songs intact (Aggregation, hollow diamond).',
        },
        formulasAndDetails: [
          'Coupling (best to worst): Data < Stamp < Control < External < Common < Content',
          'Cohesion (worst to best): Coincidental < Logical < Temporal < Procedural < Communicational < Sequential < Functional',
        ],
        commonMisconceptions: [
          'Swapping `<<include>>` (always executed sub-use-case) and `<<extend>>` (conditional/optional extension) in UML Use-Case diagrams.',
        ],
        examKeyPoints: [
          'Memorize High Cohesion / Low Coupling, UML diamond types, and GoF pattern categories.',
        ],
        studyOrder: {
          studyFirst: 'Cohesion/Coupling scales and UML Class/Use-Case/Sequence diagrams',
          dependencies: 'Extends OOP & SOLID into system design',
          memorize: 'Best/Worst Coupling & Cohesion; Composition vs Aggregation; GoF triad',
          understandPractically: 'Matching real scenarios to Singleton, Factory, Observer, Strategy, Adapter',
          frequentlyConfused: 'Aggregation vs Composition; <<include>> vs <<extend>>',
          numericalPractice: 'Evaluating coupling/cohesion rankings',
        },
      },
      resources: [
        ytSearch('se06-v1', SID, 'se-06', 'Cohesion, Coupling, UML & Design Patterns', 'Gate Smashers', 'Intermediate', 'cohesion coupling UML class sequence diagram design patterns'),
        docLink('se06-d1', SID, 'se-06', 'Coupling and Cohesion in SE', 'GeeksforGeeks', 'Intermediate', 'https://www.geeksforgeeks.org/software-engineering-coupling-and-cohesion/'),
      ],
    },
    {
      id: 'se-07',
      subjectId: SID,
      order: 7,
      title: 'Software Architecture',
      subtopics: ['Layered (N-Tier) Architecture', 'MVC & MVVM', 'Event-Driven & Pipe-and-Filter', 'Monolith vs Microservices'],
      studyContent: {
        summary:
          'Software architecture defines high-level structural components, communication protocols, and non-functional quality trade-offs across the entire system.',
        definitions: [
          { term: 'MVC (Model-View-Controller)', definition: 'Separates domain data/logic (Model), UI presentation (View), and input/request coordination (Controller).' },
          { term: 'Microservices', definition: 'Independently deployable, domain-scoped services communicating over lightweight APIs or event buses with decentralized data ownership.' },
        ],
        coreConcepts: [
          'Layered Architecture (Presentation -> Business -> Persistence -> Database) enforces separation of concerns.',
          'Pipe-and-Filter (e.g., Unix pipelines, compilers): independent transformation filters connected by data streams.',
          'Monolith vs Microservices: Monoliths have simpler deployment, ACID transactions, and low latency; Microservices offer independent scaling and fault isolation at the cost of distributed systems complexity.',
        ],
        advancedConcepts: [
          'Event-driven pub/sub decouples producers from consumers asynchronously for spike resilience.',
        ],
        practicalExample: {
          title: 'Compiler Pipeline as Pipe-and-Filter',
          description: 'Lexer -> Parser -> Semantic Analyzer -> Optimizer -> Code Generator.',
        },
        formulasAndDetails: [
          'CAP Theorem reminder for distributed services: under Partition (P), choose Consistency (CP) or Availability (AP).',
        ],
        commonMisconceptions: [
          'Defaulting to microservices for small teams before domain boundaries stabilize (creates a "distributed monolith").',
        ],
        examKeyPoints: [
          'Compare Layered, MVC, Pipe-and-Filter, Event-Driven, and Microservices trade-offs.',
        ],
        studyOrder: {
          studyFirst: 'Layered, MVC, Pipe-and-Filter, Client-Server',
          dependencies: 'Connects Software Design to Web Backend & Cloud',
          memorize: 'MVC component responsibilities and Monolith vs Microservices tradeoffs',
          understandPractically: 'Choosing architecture styles for given NFR constraints',
          frequentlyConfused: 'Software Architecture (macro structure/NFRs) vs Design Pattern (class-level micro solution)',
          numericalPractice: 'Network hop latency impact in distributed microservices',
        },
      },
      resources: [
        ytSearch('se07-v1', SID, 'se-07', 'Software Architecture Patterns (MVC, Microservices, Layered)', 'ByteByteGo', 'Intermediate', 'software architecture patterns layered MVC microservices event driven'),
        docLink('se07-d1', SID, 'se-07', 'Software Architecture Patterns', 'GeeksforGeeks', 'Intermediate', 'https://www.geeksforgeeks.org/mvc-design-pattern/'),
      ],
    },
    {
      id: 'se-08',
      subjectId: SID,
      order: 8,
      title: 'User Interface Design',
      subtopics: ['Usability Heuristics (Nielsen)', 'User-Centered Design & Wireframing', 'Accessibility (WCAG)', 'Feedback & Error Prevention'],
      studyContent: {
        summary:
          'UI/UX engineering designs interfaces that minimize cognitive load, provide immediate feedback, prevent errors, and comply with accessibility standards.',
        definitions: [
          { term: 'Nielsen’s Heuristics', definition: 'Ten foundational usability principles including Visibility of System Status, Consistency, Error Prevention, and Recognition Rather Than Recall.' },
          { term: 'WCAG Accessibility', definition: 'Web Content Accessibility Guidelines ensuring Perceivable, Operable, Understandable, and Robust (POUR) interfaces.' },
        ],
        coreConcepts: [
          'Recognition rather than recall: show clear choices/labels instead of forcing users to memorize hidden commands.',
          'Error prevention (confirmation dialogs, input constraints) is superior to helpful error messages after failure.',
          'Fitts’ Law: time to acquire a target increases with distance and decreases with target size.',
        ],
        advancedConcepts: [
          'WCAG AA text contrast minimum is 4.5:1 (3:1 for large text), with full keyboard tab navigation and ARIA semantics.',
        ],
        practicalExample: {
          title: 'Applying Fitts’ Law & Error Prevention',
          description: 'Making primary submit actions large and placing destructive delete actions away from save buttons behind confirmation.',
        },
        formulasAndDetails: [
          'WCAG POUR: Perceivable, Operable, Understandable, Robust | AA Contrast >= 4.5:1',
        ],
        commonMisconceptions: [
          'Thinking UI design is purely visual styling rather than task efficiency, accessibility, and error reduction.',
        ],
        examKeyPoints: [
          'Know Nielsen’s key heuristics (Visibility of System Status, Recognition over Recall, Error Prevention) and WCAG POUR principles.',
        ],
        studyOrder: {
          studyFirst: 'Nielsen’s 10 Usability Heuristics and WCAG POUR',
          dependencies: 'Connects directly to Web Development HTML/CSS Accessibility',
          memorize: 'POUR acronym and 4.5:1 contrast rule',
          understandPractically: 'Evaluating forms for error prevention and keyboard usability',
          frequentlyConfused: 'UI (visual/interactive controls) vs UX (overall end-to-end usability)',
          numericalPractice: 'Applying Fitts’ Law target-size intuition',
        },
      },
      resources: [
        ytSearch('se08-v1', SID, 'se-08', 'UI/UX Design & Nielsen Usability Heuristics', 'freeCodeCamp', 'Beginner', 'Nielsen usability heuristics UI UX principles'),
        docLink('se08-d1', SID, 'se-08', 'Accessibility & WCAG Basics', 'MDN Web Docs', 'Beginner', 'https://developer.mozilla.org/en-US/docs/Web/Accessibility'),
      ],
    },
    {
      id: 'se-09',
      subjectId: SID,
      order: 9,
      title: 'Software Implementation and Coding',
      subtopics: ['Coding Standards & Readability', 'Defensive Programming', 'Code Reviews & Pair Programming', 'Static Analysis & Linting'],
      studyContent: {
        summary:
          'Implementation translates design blueprints into clean, readable, defensible source code validated by peer reviews and automated static analyzers.',
        definitions: [
          { term: 'Static Analysis', definition: 'Automated inspection of source/bytecode without executing it to catch type mismatches, unused variables, null risks, and security flaws.' },
          { term: 'Defensive Programming', definition: 'Validating inputs, checking preconditions, and handling failure paths explicitly so modules fail safely.' },
        ],
        coreConcepts: [
          'Consistent naming, shallow nesting (early returns / guard clauses), and small single-purpose functions improve maintainability.',
          'Code reviews detect design flaws and knowledge silos early before integration.',
        ],
        advancedConcepts: [
          'Cyclomatic complexity limits per function keep branches testable and understandable.',
        ],
        practicalExample: {
          title: 'Guard Clauses Reducing Nesting',
          description: 'Validating `if (!user) return;` at the top avoids 4-level nested `if` pyramids.',
        },
        formulasAndDetails: [
          'Review checklist: Correctness, Security, Edge Cases, Readability, Test Coverage',
        ],
        commonMisconceptions: [
          'Treating linters/type-checkers as replacements for human architectural code review.',
        ],
        examKeyPoints: [
          'Distinguish static analysis (no execution) from dynamic testing (runtime execution).',
        ],
        studyOrder: {
          studyFirst: 'Static vs dynamic inspection and defensive coding',
          dependencies: 'Bridges Programming Practices to Software Testing',
          memorize: 'Static analysis = compile/pre-run; Dynamic = runtime',
          understandPractically: 'Spotting guard-clause simplifications and input validation gaps',
          frequentlyConfused: 'Code Walkthrough (informal) vs Formal Inspection (Fagan roles & metrics)',
          numericalPractice: 'Defect detection yield across reviews vs testing',
        },
      },
      resources: [
        ytSearch('se09-v1', SID, 'se-09', 'Clean Coding & Code Review Practices', 'freeCodeCamp', 'Beginner', 'clean code defensive programming static analysis'),
        docLink('se09-d1', SID, 'se-09', 'Coding Standards & Guidelines', 'GeeksforGeeks', 'Beginner', 'https://www.geeksforgeeks.org/coding-standards-and-guidelines/'),
      ],
    },
    {
      id: 'se-10',
      subjectId: SID,
      order: 10,
      title: 'Software Testing',
      subtopics: ['Black-Box (Equivalence Partitioning, BVA)', 'White-Box (Statement, Branch, Path Coverage)', 'Unit, Integration, System, Acceptance', 'Regression, Alpha & Beta Testing'],
      studyContent: {
        summary:
          'Software testing systematically uncovers defects across structural levels (Unit -> Integration -> System -> Acceptance) using black-box specification and white-box code-structure techniques.',
        definitions: [
          { term: 'Black-Box Testing', definition: 'Tests functionality against requirements without inspecting internal code (Equivalence Partitioning, Boundary Value Analysis).' },
          { term: 'White-Box Testing', definition: 'Designs test cases using internal control flow and branches (Statement, Branch/Decision, Condition, Path coverage).' },
          { term: 'Regression Testing', definition: 'Re-running existing tests after code changes or bug fixes to confirm no previously working feature broke.' },
        ],
        coreConcepts: [
          'Testing hierarchy: Unit (individual functions/classes) -> Integration (top-down with Stubs, bottom-up with Drivers) -> System (end-to-end FR/NFR) -> Acceptance (Alpha at developer site, Beta at customer site).',
          'Coverage subsumption: 100% Path Coverage => 100% Branch Coverage => 100% Statement Coverage (reverse is NOT true!).',
          'Boundary Value Analysis (BVA) for valid range [1..100] tests 0, 1, 2, 50, 99, 100, 101.',
        ],
        advancedConcepts: [
          'Stubs simulate missing lower-level callee modules (Top-Down Integration); Drivers simulate missing higher-level caller modules (Bottom-Up Integration).',
        ],
        practicalExample: {
          title: 'Statement vs Branch Coverage',
          description: 'In `if (x > 0) y = 1;`, test case x = 5 achieves 100% Statement coverage, but only 50% Branch coverage because the False branch was never exercised.',
        },
        formulasAndDetails: [
          'Subsumption: Path >= Branch >= Statement coverage',
          'BVA single-variable test points (robust): min-1, min, min+1, nominal, max-1, max, max+1',
        ],
        comparisonTable: {
          title: 'Integration Testing Approaches',
          headers: ['Strategy', 'Direction', 'Helper Needed', 'Strength'],
          rows: [
            ['Top-Down', 'Main -> Leaf modules', 'Stubs (replace callees)', 'Early UI/control flow verification'],
            ['Bottom-Up', 'Leaf -> Main modules', 'Drivers (replace callers)', 'Early utility/data-layer testing'],
            ['Big-Bang', 'All at once', 'None', 'Hard to isolate defect root cause'],
          ],
        },
        commonMisconceptions: [
          'Swapping Stubs (top-down) and Drivers (bottom-up).',
          'Thinking 100% Statement coverage guarantees 100% Branch coverage.',
        ],
        examKeyPoints: [
          'Memorize Stubs vs Drivers, Alpha vs Beta, Equivalence Partitioning vs BVA, and Branch vs Statement coverage.',
        ],
        studyOrder: {
          studyFirst: 'Testing V-levels and Black-Box vs White-Box techniques',
          dependencies: 'Core SE exam topic; links to Cyclomatic Complexity',
          memorize: 'Stub = Top-Down; Driver = Bottom-Up; Path >= Branch >= Statement',
          understandPractically: 'Deriving BVA test inputs and minimum test cases for branch coverage',
          frequentlyConfused: 'Stub vs Driver; Alpha vs Beta testing',
          numericalPractice: 'Counting minimum test cases for Statement, Branch, and Path coverage',
        },
      },
      resources: [
        ytSearch('se10-v1', SID, 'se-10', 'Black-Box, White-Box, Stubs & Drivers', 'Gate Smashers', 'Intermediate', 'Gate Smashers software testing black box white box equivalence boundary'),
        docLink('se10-d1', SID, 'se-10', 'Software Testing Levels & Types', 'GeeksforGeeks', 'Intermediate', 'https://www.geeksforgeeks.org/types-of-software-testing/'),
      ],
    },
    {
      id: 'se-11',
      subjectId: SID,
      order: 11,
      title: 'Software Maintenance and Evolution',
      subtopics: ['Corrective, Adaptive, Perfective, Preventive', 'Lehman’s Laws of Evolution', 'Technical Debt & Legacy Refactoring', 'Reverse & Re-engineering'],
      studyContent: {
        summary:
          'Software maintenance accounts for the majority of total lifecycle cost, encompassing bug fixes, environment adaptation, new enhancements, and preventive restructuring.',
        definitions: [
          { term: 'Corrective Maintenance', definition: 'Fixing discovered defects/bugs after deployment.' },
          { term: 'Adaptive Maintenance', definition: 'Modifying software to remain compatible with changed OS, hardware, database, or regulations.' },
          { term: 'Perfective Maintenance', definition: 'Adding new features, UX enhancements, or performance optimizations requested by users (largest share!).' },
          { term: 'Preventive Maintenance', definition: 'Refactoring and updating code/docs now to reduce future failure risk and technical debt.' },
        ],
        coreConcepts: [
          'Maintenance consumes ~60–80% of total software lifecycle effort, with Perfective + Adaptive forming the majority.',
          'Reverse Engineering extracts design/architecture from existing code; Re-engineering = Reverse Engineering + alteration + Forward Engineering.',
        ],
        advancedConcepts: [
          'Lehman’s Law of Increasing Complexity: as a system evolves, its complexity grows unless explicit refactoring work reduces it.',
        ],
        practicalExample: {
          title: 'Classifying Maintenance Tasks',
          description: 'Migrating from MySQL 5.7 to PostgreSQL 16 = Adaptive. Fixing a tax rounding bug = Corrective. Adding dark mode = Perfective.',
        },
        formulasAndDetails: [
          '4 Maintenance Types: Corrective (bugs), Adaptive (environment), Perfective (new features/perf), Preventive (future maintainability)',
        ],
        commonMisconceptions: [
          'Thinking software maintenance only means fixing bugs (Corrective is actually smaller than Perfective!).',
        ],
        examKeyPoints: [
          'Classify any maintenance scenario cleanly into Corrective, Adaptive, Perfective, or Preventive.',
        ],
        studyOrder: {
          studyFirst: 'The 4 maintenance types and Re-engineering vs Reverse engineering',
          dependencies: 'Follows Software Testing and Implementation',
          memorize: 'Corrective / Adaptive / Perfective / Preventive definitions',
          understandPractically: 'Identifying maintenance category from real release notes',
          frequentlyConfused: 'Adaptive (external environment change) vs Perfective (user-requested feature/speed)',
          numericalPractice: 'Lifecycle cost distribution ratios',
        },
      },
      resources: [
        ytSearch('se11-v1', SID, 'se-11', 'Software Maintenance Types & Re-engineering', 'Gate Smashers', 'Beginner', 'Gate Smashers software maintenance corrective adaptive perfective preventive'),
        docLink('se11-d1', SID, 'se-11', 'Software Maintenance Categories', 'GeeksforGeeks', 'Beginner', 'https://www.geeksforgeeks.org/software-engineering-software-maintenance/'),
      ],
    },
    {
      id: 'se-12',
      subjectId: SID,
      order: 12,
      title: 'Software Quality Assurance',
      subtopics: ['SQA vs Quality Control (QC)', 'ISO 9001 & CMMI Maturity Levels', 'Reviews, Walkthroughs & Audits', 'Defect Density & MTBF'],
      studyContent: {
        summary:
          'SQA embeds systematic process checks across the SDLC to prevent defects (process-oriented), complementing Quality Control which inspects deliverables (product-oriented).',
        definitions: [
          { term: 'Quality Assurance (QA)', definition: 'Process-oriented activities ensuring the development methodology prevents defects from being introduced.' },
          { term: 'Quality Control (QC)', definition: 'Product-oriented inspection and testing activities that detect defects in completed artifacts.' },
        ],
        coreConcepts: [
          'CMMI 5 Maturity Levels: 1. Initial (ad-hoc) -> 2. Managed (project-level) -> 3. Defined (org-wide standard) -> 4. Quantitatively Managed (statistical) -> 5. Optimizing (continuous improvement).',
          'Reliability metrics: MTTF (Mean Time To Failure), MTTR (Mean Time To Repair), MTBF = MTTF + MTTR, Availability = MTTF / (MTTF + MTTR).',
        ],
        advancedConcepts: [
          'Defect Removal Efficiency (DRE) = E / (E + D), where E = defects found pre-release and D = defects found post-release.',
        ],
        practicalExample: {
          title: 'Calculating Availability & DRE',
          description: 'If MTTF = 99 hours and MTTR = 1 hour, Availability = 99 / 100 = 99%.',
        },
        formulasAndDetails: [
          'MTBF = MTTF + MTTR',
          'Availability = MTTF / MTBF = MTTF / (MTTF + MTTR)',
          'DRE = E / (E + D)',
        ],
        commonMisconceptions: [
          'Equating QA (process prevention) with Testing/QC (product defect detection).',
        ],
        examKeyPoints: [
          'Memorize CMMI levels 1–5 in exact order and Availability / DRE formulas.',
        ],
        studyOrder: {
          studyFirst: 'QA vs QC and CMMI 5 levels',
          dependencies: 'Builds on Testing & Process Models',
          memorize: 'CMMI 1–5 names; Availability = MTTF/(MTTF+MTTR); DRE = E/(E+D)',
          understandPractically: 'Computing system availability and defect removal efficiency',
          frequentlyConfused: 'QA (preventative process) vs QC (detective testing)',
          numericalPractice: 'Availability and DRE word problems',
        },
      },
      resources: [
        ytSearch('se12-v1', SID, 'se-12', 'SQA, CMMI Levels & Reliability Metrics', 'Gate Smashers', 'Intermediate', 'Gate Smashers CMMI levels SQA software quality assurance'),
        docLink('se12-d1', SID, 'se-12', 'CMMI & Software Quality Assurance', 'GeeksforGeeks', 'Intermediate', 'https://www.geeksforgeeks.org/capability-maturity-model-integration-cmmi/'),
      ],
    },
    {
      id: 'se-13',
      subjectId: SID,
      order: 13,
      title: 'Software Metrics and Measurement',
      subtopics: ['McCabe Cyclomatic Complexity', 'LOC vs Function Points', 'Halstead Complexity Basics', 'Product vs Process Metrics'],
      studyContent: {
        summary:
          'Software metrics quantify code complexity, size, and maintainability—most notably McCabe’s Cyclomatic Complexity V(G) which determines the minimum basis test paths.',
        definitions: [
          { term: 'Cyclomatic Complexity V(G)', definition: 'Number of linearly independent execution paths through a program’s Control Flow Graph (CFG).' },
        ],
        coreConcepts: [
          'Three equivalent formulas for connected Control Flow Graph G: (1) V(G) = E - N + 2, (2) V(G) = P + 1 (where P = predicate/decision nodes), (3) V(G) = R (number of bounded + 1 unbounded regions in planar CFG).',
          'V(G) acts as an upper bound on test cases needed for 100% branch coverage and an exact count for basis path testing.',
          'Compound conditions like `if (A && B)` count as 2 predicate decisions when counting atomic boolean branches.',
        ],
        advancedConcepts: [
          'Halstead metrics derive program volume and effort from distinct operators (n1) and operands (n2).',
        ],
        practicalExample: {
          title: 'Computing V(G) from CFG',
          description: 'A flowchart with N = 8 nodes and E = 10 edges has V(G) = 10 - 8 + 2 = 4 linearly independent paths.',
        },
        formulasAndDetails: [
          'V(G) = E - N + 2 (for 1 connected component)',
          'V(G) = P + 1 (P = binary decision nodes)',
          'V(G) = Number of planar regions',
        ],
        commonMisconceptions: [
          'Using `E - N + 2P` for a single component when P is predicates (for k components it is E - N + 2k, whereas P+1 uses predicate count P!).',
        ],
        examKeyPoints: [
          'V(G) = E - N + 2 and V(G) = P + 1 are guaranteed high-yield NSCT numericals.',
        ],
        studyOrder: {
          studyFirst: 'Control Flow Graphs and all 3 Cyclomatic Complexity formulas',
          dependencies: 'Directly guides White-Box Basis Path Testing',
          memorize: 'V(G) = E - N + 2 = P + 1 = Regions',
          understandPractically: 'Converting if/else/while code snippets into CFGs to compute V(G)',
          frequentlyConfused: 'P (number of predicates in P+1) vs number of connected components',
          numericalPractice: 'Computing V(G) from given E, N, or code snippets',
        },
      },
      resources: [
        ytSearch('se13-v1', SID, 'se-13', 'Cyclomatic Complexity Numericals', 'Gate Smashers', 'Intermediate', 'Gate Smashers cyclomatic complexity McCabe'),
        docLink('se13-d1', SID, 'se-13', 'Cyclomatic Complexity in SE', 'GeeksforGeeks', 'Intermediate', 'https://www.geeksforgeeks.org/cyclomatic-complexity/'),
      ],
    },
    {
      id: 'se-14',
      subjectId: SID,
      order: 14,
      title: 'Software Configuration Management',
      subtopics: ['Version Control (Git Branching & Merging)', 'Baselines & Change Control', 'CI/CD Pipelines', 'Release & Build Management'],
      studyContent: {
        summary:
          'Software Configuration Management (SCM) tracks, controls, and audits artifact versions, baselines, and automated build/deployment pipelines.',
        definitions: [
          { term: 'Baseline', definition: 'A formally reviewed, approved, and frozen version of a work product that serves as the stable basis for further development.' },
          { term: 'CI/CD', definition: 'Continuous Integration (automated merge + build + tests) and Continuous Delivery/Deployment (automated release pipeline).' },
        ],
        coreConcepts: [
          'SCM activities: Configuration Identification, Version Control, Change Control (CCB), Configuration Auditing, Status Reporting.',
          'Git workflows: `merge` preserves full branch history via a merge commit; `rebase` replays commits linearly onto a target base.',
          'Semantic Versioning (SemVer): MAJOR.MINOR.PATCH (breaking change . backward-compatible feature . bug fix).',
        ],
        advancedConcepts: [
          'Blue-green deployment and canary releases minimize production downtime and rollback risk.',
        ],
        practicalExample: {
          title: 'Semantic Versioning Bump',
          description: 'Removing a deprecated API endpoint increments MAJOR (2.4.1 -> 3.0.0); fixing a typo in response body increments PATCH (2.4.1 -> 2.4.2).',
        },
        formulasAndDetails: [
          'SemVer: MAJOR (breaking) . MINOR (compatible feature) . PATCH (compatible fix)',
        ],
        commonMisconceptions: [
          'Rebasing shared public branches that teammates have already pulled (rewrites commit hashes!).',
        ],
        examKeyPoints: [
          'Know SemVer rules, Baseline definition, and Git merge vs rebase.',
        ],
        studyOrder: {
          studyFirst: 'Baselines, Change Control Board, and Git basics',
          dependencies: 'Connects to Web Deployment & Hosting',
          memorize: 'SemVer MAJOR.MINOR.PATCH and Baseline definition',
          understandPractically: 'Resolving merge conflicts and understanding CI build gates',
          frequentlyConfused: 'git merge vs git rebase; Continuous Delivery vs Continuous Deployment',
          numericalPractice: 'Determining SemVer versions after API changes',
        },
      },
      resources: [
        ytSearch('se14-v1', SID, 'se-14', 'Git, Version Control & CI/CD Basics', 'freeCodeCamp', 'Beginner', 'Git version control branching merging CI CD'),
        docLink('se14-d1', SID, 'se-14', 'Software Configuration Management', 'GeeksforGeeks', 'Beginner', 'https://www.geeksforgeeks.org/software-configuration-management-in-software-engineering/'),
      ],
    },
    {
      id: 'se-15',
      subjectId: SID,
      order: 15,
      title: 'Software Risk Management',
      subtopics: ['Risk Identification & Taxonomy', 'Risk Exposure (RE = P * C)', 'Mitigation, Avoidance, Transfer, Acceptance', 'RMMM Plan'],
      studyContent: {
        summary:
          'Risk management proactively quantifies threats to schedule, budget, and technical success using probability-impact exposure scoring and RMMM contingency plans.',
        definitions: [
          { term: 'Risk Exposure (RE)', definition: 'Expected loss computed as Probability of risk occurring (P) multiplied by Impact/Cost if it occurs (C): RE = P * C.' },
          { term: 'RMMM Plan', definition: 'Risk Mitigation, Monitoring, and Management plan detailing proactive prevention, tracking triggers, and fallback responses.' },
        ],
        coreConcepts: [
          'Risk categories: Project risks (budget, staffing, schedule), Technical risks (design complexity, integration), Business risks (market shift).',
          'Four response strategies: Avoidance (eliminate cause), Mitigation (reduce P or C), Transfer (insurance/outsourcing), Acceptance (contingency reserve).',
        ],
        advancedConcepts: [
          'Risk Leverage = (RE_before - RE_after) / Cost_of_mitigation (> 1 indicates cost-effective mitigation).',
        ],
        practicalExample: {
          title: 'Computing Risk Exposure',
          description: 'If database corruption has 10% probability (0.10) and $50,000 impact, Risk Exposure = 0.10 * 50,000 = $5,000.',
        },
        formulasAndDetails: [
          'Risk Exposure: RE = P * Impact',
          'Risk Leverage = (RE_before - RE_after) / Mitigation_Cost',
        ],
        commonMisconceptions: [
          'Confusing Risk Mitigation (reducing likelihood/impact beforehand) with Contingency/Management (reacting after risk triggers).',
        ],
        examKeyPoints: [
          'Compute Risk Exposure RE = P * C and classify mitigation vs contingency scenarios.',
        ],
        studyOrder: {
          studyFirst: 'Risk types, RE = P * C, and RMMM',
          dependencies: 'Reinforces Spiral Model and Project Management',
          memorize: 'RE = P * C; RMMM = Mitigation, Monitoring, Management',
          understandPractically: 'Prioritizing risks in a Risk Table sorted by RE',
          frequentlyConfused: 'Mitigation (proactive) vs Management/Contingency (reactive)',
          numericalPractice: 'Risk Exposure and Risk Leverage calculations',
        },
      },
      resources: [
        ytSearch('se15-v1', SID, 'se-15', 'Software Risk Management & RMMM', 'Gate Smashers', 'Beginner', 'software risk management RMMM risk exposure'),
        docLink('se15-d1', SID, 'se-15', 'Risk Management in SE', 'GeeksforGeeks', 'Beginner', 'https://www.geeksforgeeks.org/risk-management-in-software-engineering/'),
      ],
    },
    {
      id: 'se-16',
      subjectId: SID,
      order: 16,
      title: 'Software Security Engineering',
      subtopics: ['Security by Design (SDLC Integration)', 'Threat Modeling (STRIDE)', 'Input Validation & Least Privilege', 'Dependency & Supply Chain Security'],
      studyContent: {
        summary:
          'Software security engineering embeds threat modeling, secure coding defaults, and automated security testing across every SDLC phase rather than bolting on patches after release.',
        definitions: [
          { term: 'STRIDE Threat Model', definition: 'Spoofing, Tampering, Repudiation, Information Disclosure, Denial of Service, Elevation of Privilege.' },
          { term: 'SAST vs DAST', definition: 'Static Application Security Testing analyzes source code; Dynamic Application Security Testing probes running applications.' },
        ],
        coreConcepts: [
          'Shift-left security: catch design flaws via threat modeling during Requirements/Design and via SAST/SCA during CI.',
          'Defense in depth: combine parameterized queries, strict server-side authorization, least privilege, and secret management.',
        ],
        advancedConcepts: [
          'SBOM (Software Bill of Materials) and SCA (Software Composition Analysis) detect vulnerable third-party transitive dependencies.',
        ],
        practicalExample: {
          title: 'Mapping Attack to STRIDE',
          description: 'Modifying an unauthenticated price parameter in an HTTP payload maps to Tampering (or Elevation of Privilege if gaining admin rights).',
        },
        formulasAndDetails: [
          'STRIDE: Spoofing | Tampering | Repudiation | Info Disclosure | DoS | Elevation of Privilege',
        ],
        commonMisconceptions: [
          'Relying on client-side form validation for security instead of server-side enforcement.',
        ],
        examKeyPoints: [
          'Memorize STRIDE categories and SAST vs DAST differences.',
        ],
        studyOrder: {
          studyFirst: 'STRIDE categories and Shift-Left SDLC integration',
          dependencies: 'Connects Software Engineering to Web Security & Cyber Security',
          memorize: 'STRIDE acronym and SAST vs DAST',
          understandPractically: 'Mapping application flaws to STRIDE threats',
          frequentlyConfused: 'SAST (white-box code scan) vs DAST (black-box runtime probe)',
          numericalPractice: 'CVSS severity & risk prioritization',
        },
      },
      resources: [
        ytSearch('se16-v1', SID, 'se-16', 'Secure SDLC & STRIDE Threat Modeling', 'freeCodeCamp', 'Intermediate', 'STRIDE threat modeling secure SDLC SAST DAST'),
        docLink('se16-d1', SID, 'se-16', 'OWASP Threat Modeling & Secure SDLC', 'OWASP', 'Intermediate', 'https://owasp.org/www-community/Threat_Modeling'),
      ],
    },
  ],
};
