import type { SyllabusSubject } from '../../types/nsct';
import { docLink, ytSearch } from './helpers';

const SID = 'databases';

export const databasesSubject: SyllabusSubject = {
  id: SID,
  code: 'NSCT-09',
  name: 'Databases',
  shortName: 'Databases',
  weightage: 10,
  mockQuestionCount: 10,
  description:
    'Relational and modern data management covering ER modeling, keys, relational algebra, SQL & advanced SQL (joins, window functions, triggers), normalization (1NF–BCNF), ACID transactions, concurrency control, recovery, B+ trees, NoSQL, and data warehousing.',
  focusNote:
    'Accounts for 10% of the NSCT blueprint. Heavily tests SQL output prediction, normalization to 2NF/3NF/BCNF, candidate key discovery, ACID properties, conflict serializability, and B/B+ tree indexing.',
  topics: [
    {
      id: 'db-01',
      subjectId: SID,
      order: 1,
      title: 'Introduction to Database Systems',
      subtopics: ['File Systems vs DBMS', 'Data Independence', 'DBMS Users & Roles', 'Metadata & Data Dictionary'],
      studyContent: {
        summary:
          'A DBMS resolves file-system anomalies—eliminating data redundancy/inconsistency, enforcing integrity constraints, managing concurrent access, and enabling crash recovery.',
        definitions: [
          { term: 'Physical Data Independence', definition: 'Ability to change physical storage structures/indexes without altering the logical conceptual schema or applications.' },
          { term: 'Logical Data Independence', definition: 'Ability to modify the conceptual schema (e.g. adding columns or splitting tables) without breaking external user views/apps.' },
        ],
        coreConcepts: [
          'File-processing drawbacks: redundancy, update/insertion/deletion anomalies, lack of concurrent isolation, no declarative query optimization.',
          'Logical data independence is harder to achieve than physical data independence.',
        ],
        advancedConcepts: [
          'Data Dictionary (System Catalog) stores schemas, constraints, indexes, and table statistics used by the query optimizer.',
        ],
        practicalExample: {
          title: 'Physical Independence Example',
          description: 'Adding a B+ tree index or moving a table onto NVMe partitions speeds up SQL queries with zero code changes in client apps.',
        },
        formulasAndDetails: [
          'Core DBMS wins: Controlled redundancy, Integrity, Concurrency, Crash Recovery, Security',
        ],
        commonMisconceptions: [
          'Swapping Physical and Logical data independence.',
        ],
        examKeyPoints: [
          'Know Physical vs Logical data independence and why DBMS replaces flat-file storage.',
        ],
        studyOrder: {
          studyFirst: 'File-system disadvantages and Data Independence levels',
          dependencies: 'Foundation for Architecture and Data Models',
          memorize: 'Physical vs Logical data independence',
          understandPractically: 'Spotting redundancy anomalies in flat CSV files',
          frequentlyConfused: 'Physical vs Logical data independence',
          numericalPractice: 'Storage savings from eliminating flat-file duplication',
        },
      },
      resources: [
        ytSearch('db01-v1', SID, 'db-01', 'Introduction to DBMS & Data Independence', 'Gate Smashers', 'Beginner', 'Gate Smashers DBMS file system data independence'),
        docLink('db01-d1', SID, 'db-01', 'DBMS Introduction & Architecture', 'GeeksforGeeks', 'Beginner', 'https://www.geeksforgeeks.org/introduction-of-dbms-database-management-system-set-1/'),
      ],
    },
    {
      id: 'db-02',
      subjectId: SID,
      order: 2,
      title: 'Database System Architecture',
      subtopics: ['Three-Schema Architecture (ANSI/SPARC)', '2-Tier vs 3-Tier Architecture', 'Query Processor & Storage Engine', 'Buffer & Transaction Managers'],
      studyContent: {
        summary:
          'The ANSI/SPARC Three-Schema Architecture cleanly separates External Views, the Conceptual Schema, and the Internal Physical Schema.',
        definitions: [
          { term: 'Three-Schema Architecture', definition: 'External Level (user views), Conceptual Level (logical enterprise schema), Internal Level (physical file organization and indexes).' },
        ],
        coreConcepts: [
          'External <-> Conceptual mapping enables Logical Data Independence; Conceptual <-> Internal mapping enables Physical Data Independence.',
          'Storage engine manages buffer pool pages, write-ahead logs (WAL), lock manager, and recovery manager.',
        ],
        advancedConcepts: [
          'Query processor pipeline: Parser -> Algebraic Translator -> Cost-Based Optimizer -> Execution Engine.',
        ],
        practicalExample: {
          title: 'Mapping Three-Schema Levels',
          description: 'A student portal view hiding instructor salary columns sits at the External Level; the normalized `Users` table definition sits at the Conceptual Level.',
        },
        formulasAndDetails: [
          'External (Views) <-> Conceptual (Tables/Constraints) <-> Internal (Bytes/B+ Trees)',
        ],
        commonMisconceptions: [
          'Thinking External schemas store separate duplicate copies of data on disk (views are virtual mappings over Conceptual tables).',
        ],
        examKeyPoints: [
          'Know the 3 ANSI/SPARC levels and which mapping provides which Data Independence.',
        ],
        studyOrder: {
          studyFirst: 'Three-Schema Architecture and DBMS engine components',
          dependencies: 'Follows DBMS Intro',
          memorize: 'External, Conceptual, Internal levels',
          understandPractically: 'Tracing a SQL query from Parser to Storage Buffer Pool',
          frequentlyConfused: 'Conceptual schema vs Internal physical schema',
          numericalPractice: 'Buffer pool hit-ratio calculations',
        },
      },
      resources: [
        ytSearch('db02-v1', SID, 'db-02', '3-Schema Architecture of DBMS', 'Gate Smashers', 'Beginner', 'Gate Smashers 3 schema architecture DBMS'),
        docLink('db02-d1', SID, 'db-02', 'Three-Schema Architecture', 'GeeksforGeeks', 'Beginner', 'https://www.geeksforgeeks.org/three-schema-architecture-of-dbms/'),
      ],
    },
    {
      id: 'db-03',
      subjectId: SID,
      order: 3,
      title: 'Data Models',
      subtopics: ['ER & EER Modeling', 'Strong vs Weak Entities', 'Cardinality (1:1, 1:N, M:N) & Participation', 'ER-to-Relational Table Mapping'],
      studyContent: {
        summary:
          'Conceptual ER diagrams model entities, attributes, and cardinality/participation constraints, which map deterministically into relational tables.',
        definitions: [
          { term: 'Weak Entity', definition: 'An entity lacking its own full primary key; identified by a partial key (discriminator) combined with its identifying Strong Entity’s primary key (total participation!).' },
          { term: 'M:N Relationship Mapping', definition: 'An M:N relationship ALWAYS requires a separate junction/associative table holding both entities’ primary keys as foreign keys.' },
        ],
        coreConcepts: [
          'ER Symbols: Rectangle (Entity), Double Rectangle (Weak Entity), Ellipse (Attribute), Dashed Ellipse (Derived), Double Ellipse (Multivalued), Diamond (Relationship).',
          '1:N relationship merges the "1" side’s PK as an FK into the "N" side table (no extra table needed unless optionality is sparse).',
          'Multivalued attribute requires its own separate table (Entity_PK, AttrValue).',
        ],
        advancedConcepts: [
          'EER generalization/specialization: Disjoint vs Overlapping, Total vs Partial inheritance.',
        ],
        practicalExample: {
          title: 'Minimum Tables for ER Diagram',
          description: '2 Strong Entities (Student, Course) with 1 M:N Enrollment relationship + 1 multivalued attribute on Student = 4 tables total (Student, Course, Enrollment, StudentPhones).',
        },
        formulasAndDetails: [
          '1:N merges FK into N side | M:N creates new junction table | Multivalued attr creates new table',
        ],
        commonMisconceptions: [
          'Trying to put a multi-value foreign key list inside one column for an M:N relationship instead of creating a junction table.',
        ],
        examKeyPoints: [
          'Practice "Minimum number of relational tables required for a given ER diagram" questions!',
        ],
        studyOrder: {
          studyFirst: 'ER notation, Weak entities, and ER-to-Table conversion rules',
          dependencies: 'Leads directly into Relational Model & Normalization',
          memorize: 'Double rectangle/ellipse/diamond meanings and M:N junction table rule',
          understandPractically: 'Counting minimum tables from ER cardinality/participation',
          frequentlyConfused: 'Total participation (double line) vs Weak entity',
          numericalPractice: 'Computing minimum relational tables from ER schemas',
        },
      },
      resources: [
        ytSearch('db03-v1', SID, 'db-03', 'ER Diagram & Minimum Tables Conversion', 'Gate Smashers', 'Intermediate', 'Gate Smashers ER diagram to relational table minimum tables'),
        docLink('db03-d1', SID, 'db-03', 'ER Model & Relational Mapping', 'GeeksforGeeks', 'Beginner', 'https://www.geeksforgeeks.org/introduction-of-er-model/'),
      ],
    },
    {
      id: 'db-04',
      subjectId: SID,
      order: 4,
      title: 'Relational Database Concepts',
      subtopics: ['Super Key, Candidate Key, Primary Key, Alternate Key', 'Foreign Keys & Referential Integrity', 'Entity Integrity & Domain Constraints', 'CASCADE vs RESTRICT vs SET NULL'],
      studyContent: {
        summary:
          'The relational model organizes data into relations (tables) governed by mathematical key uniqueness and referential integrity constraints.',
        definitions: [
          { term: 'Super Key vs Candidate Key', definition: 'A Super Key uniquely identifies rows; a Candidate Key is a MINIMAL Super Key (no proper subset is a super key).' },
          { term: 'Foreign Key', definition: 'Attribute(s) referencing a Primary/Candidate Key in another (or same) table to enforce Referential Integrity (must match an existing target key or be NULL).' },
        ],
        coreConcepts: [
          'Primary Key = chosen Candidate Key (cannot contain NULLs per Entity Integrity). Other candidate keys = Alternate Keys.',
          'Every Candidate Key is a Super Key, and every Primary Key is a Candidate Key.',
          'Referential actions on parent DELETE/UPDATE: `ON DELETE CASCADE` deletes child rows, `SET NULL` nulls FK, `RESTRICT`/`NO ACTION` blocks deletion.',
        ],
        advancedConcepts: [
          'Finding all Candidate Keys from Functional Dependencies by classifying attributes into Left-only, Middle, Right-only, and Neither.',
        ],
        practicalExample: {
          title: 'Counting Super Keys',
          description: 'In relation R(A, B, C, D) with single candidate key {A}: every subset containing A is a super key -> 2^3 = 8 super keys.',
        },
        formulasAndDetails: [
          'Super keys with 1 candidate key of size k out of n attrs: 2^(n - k)',
          'Entity Integrity: Primary Key != NULL',
        ],
        commonMisconceptions: [
          'Thinking a Foreign Key cannot be NULL or cannot reference the same table (self-referencing Employee.manager_id -> Employee.id is valid!).',
        ],
        examKeyPoints: [
          'Know Super vs Candidate vs Primary vs Foreign Key distinctions and Super Key counting formulas.',
        ],
        studyOrder: {
          studyFirst: 'Key hierarchy and Integrity constraints',
          dependencies: 'Essential for Relational Algebra, SQL, and Normalization',
          memorize: 'Candidate = minimal Super Key; 2^(n-k) super key count; FK can be NULL',
          understandPractically: 'Determining Candidate Keys given functional dependencies',
          frequentlyConfused: 'Super Key vs Candidate Key; Alternate Key vs Foreign Key',
          numericalPractice: 'Counting total Super Keys for 1 or 2 candidate keys (Inclusion-Exclusion)',
        },
      },
      resources: [
        ytSearch('db04-v1', SID, 'db-04', 'Keys in DBMS & Finding Candidate Keys', 'Gate Smashers', 'Intermediate', 'Gate Smashers keys in DBMS candidate super primary foreign'),
        docLink('db04-d1', SID, 'db-04', 'Keys in Relational Model', 'GeeksforGeeks', 'Beginner', 'https://www.geeksforgeeks.org/types-of-keys-in-relational-model-candidate-super-primary-alternate-and-foreign/'),
      ],
    },
    {
      id: 'db-05',
      subjectId: SID,
      order: 5,
      title: 'Relational Algebra and Calculus',
      subtopics: ['Selection (sigma) & Projection (pi)', 'Union, Intersection, Difference & Cartesian Product', 'Natural Join & Division (/)', 'Tuple vs Domain Relational Calculus'],
      studyContent: {
        summary:
          'Relational Algebra is a procedural query algebra underpinning SQL optimization, using unary (select, project) and binary (union, difference, product, join, division) operators.',
        definitions: [
          { term: 'Selection (sigma) vs Projection (pi)', definition: 'Selection filters ROWS horizontally by predicate; Projection selects COLUMNS vertically and automatically removes duplicate tuples (set semantics!).' },
          { term: 'Division (R / S)', definition: 'Finds tuples in R that match ALL tuples in S (used for "find students enrolled in EVERY course").' },
        ],
        coreConcepts: [
          'Union, Intersection, and Set Difference require Union-Compatibility (same number of columns and compatible domains).',
          'Natural Join joins on equal values of identically named attributes and merges duplicate columns.',
          'Relational Algebra is procedural (specifies operations/order); Relational Calculus (TRC/DRC) is declarative/non-procedural (specifies WHAT, not HOW).',
        ],
        advancedConcepts: [
          'Expressing Division R(A,B) / S(B) using basic operators: pi_A(R) - pi_A((pi_A(R) x S) - R).',
        ],
        practicalExample: {
          title: 'Translating "Find students enrolled in ALL CS courses"',
          description: 'Use Relational Division: `Enrolled(sid, cid) / CS_Courses(cid)` (or `NOT EXISTS` double negation in SQL!).',
        },
        formulasAndDetails: [
          'Cardinality bounds: |R x S| = |R| * |S|; 0 <= |R join S| <= |R| * |S|',
          'Division: R(A,B) / S(B) = pi_A(R) - pi_A((pi_A(R) x S) - R)',
        ],
        commonMisconceptions: [
          'Forgetting that Relational Algebra Projection (`pi`) eliminates duplicate rows unlike SQL `SELECT` (which keeps duplicates unless `DISTINCT` is used).',
        ],
        examKeyPoints: [
          'Know Division operator meaning, Union compatibility, RA (procedural) vs RC (declarative), and SQL `SELECT` vs RA `pi` duplicate difference.',
        ],
        studyOrder: {
          studyFirst: 'Basic RA operators (sigma, pi, U, -, x) and Natural Join + Division',
          dependencies: 'Directly explains SQL execution & Query Optimization',
          memorize: 'RA = procedural, RC = declarative; Division = "for all"; pi removes duplicates',
          understandPractically: 'Translating English queries into RA expressions',
          frequentlyConfused: 'Selection (rows) vs Projection (columns); Natural Join vs Cartesian Product',
          numericalPractice: 'Min/Max tuple counts of joins, unions, and products',
        },
      },
      resources: [
        ytSearch('db05-v1', SID, 'db-05', 'Relational Algebra & Division Operator', 'Gate Smashers', 'Intermediate', 'Gate Smashers relational algebra division natural join'),
        docLink('db05-d1', SID, 'db-05', 'Relational Algebra in DBMS', 'GeeksforGeeks', 'Intermediate', 'https://www.geeksforgeeks.org/introduction-of-relational-algebra-in-dbms/'),
      ],
    },
    {
      id: 'db-06',
      subjectId: SID,
      order: 6,
      title: 'Structured Query Language (SQL)',
      subtopics: ['DDL, DML, DCL, TCL Commands', 'WHERE vs HAVING & GROUP BY', 'INNER, LEFT, RIGHT, FULL & SELF JOINs', 'NULL Three-Valued Logic & Aggregates'],
      studyContent: {
        summary:
          'SQL queries, modifies, and governs relational tables. Mastering SQL execution order, JOIN semantics, GROUP BY/HAVING rules, and SQL NULL three-valued logic is crucial for NSCT.',
        definitions: [
          { term: 'SQL Sub-languages', definition: 'DDL (CREATE, ALTER, DROP, TRUNCATE), DML (SELECT, INSERT, UPDATE, DELETE), DCL (GRANT, REVOKE), TCL (COMMIT, ROLLBACK, SAVEPOINT).' },
          { term: 'SQL Logical Execution Order', definition: 'FROM/JOIN -> WHERE -> GROUP BY -> HAVING -> SELECT -> DISTINCT -> ORDER BY -> LIMIT.' },
        ],
        coreConcepts: [
          '`WHERE` filters individual rows BEFORE grouping (cannot use aggregate functions like COUNT/AVG); `HAVING` filters groups AFTER `GROUP BY`.',
          '`TRUNCATE` is DDL (removes all rows fast, resets auto-increment, generally non-logged/auto-committed depending on DBMS); `DELETE` is DML (can filter with `WHERE` and rollback).',
          'SQL NULL trap: `NULL = NULL` evaluates to `UNKNOWN` (not TRUE!)—always use `IS NULL` / `IS NOT NULL`.',
          '`COUNT(*)` counts all rows including NULLs; `COUNT(col)` ignores NULL values in `col`!',
        ],
        advancedConcepts: [
          'Every non-aggregated column in `SELECT` MUST appear in `GROUP BY`.',
        ],
        practicalExample: {
          title: 'COUNT(*) vs COUNT(col) and NULL Trap',
          description: 'Table with 4 rows where `score` has [90, 80, NULL, 70]: `COUNT(*)` = 4, `COUNT(score)` = 3, `AVG(score)` = (90+80+70)/3 = 80 (ignores NULL!).',
          code: `SELECT dept_id, AVG(salary)\nFROM employees\nWHERE status = 'ACTIVE'\nGROUP BY dept_id\nHAVING COUNT(*) >= 5\nORDER BY AVG(salary) DESC;`,
          language: 'sql',
        },
        formulasAndDetails: [
          'SQL Execution Order: FROM -> WHERE -> GROUP BY -> HAVING -> SELECT -> DISTINCT -> ORDER BY -> LIMIT',
          'Aggregate functions (SUM, AVG, MIN, MAX, COUNT(col)) ignore NULLs; COUNT(*) counts all rows',
        ],
        commonMisconceptions: [
          'Writing `WHERE col = NULL` or putting `AVG(salary) > 50000` inside `WHERE` instead of `HAVING`.',
          'Dividing `SUM(score) / COUNT(*)` thinking `AVG(score)` includes NULL rows as zero.',
        ],
        examKeyPoints: [
          'Memorize SQL execution order, `WHERE` vs `HAVING`, `DELETE` vs `TRUNCATE` vs `DROP`, and `COUNT(*)` vs `COUNT(col)` with NULLs!',
        ],
        studyOrder: {
          studyFirst: 'DDL/DML/DCL/TCL, Execution Order, JOINs, and NULL logic',
          dependencies: 'Core skill for Advanced SQL & Web Backend',
          memorize: 'FROM->WHERE->GROUP BY->HAVING->SELECT->ORDER BY; IS NULL; COUNT(*) vs COUNT(col)',
          understandPractically: 'Predicting exact row outputs on JOIN + GROUP BY + NULL tables',
          frequentlyConfused: 'WHERE vs HAVING; TRUNCATE vs DELETE; INNER JOIN vs LEFT JOIN',
          numericalPractice: 'Tracing row counts of LEFT/INNER/CROSS joins with duplicate keys & NULLs',
        },
      },
      resources: [
        ytSearch('db06-v1', SID, 'db-06', 'SQL Joins, Group By, Having & Subqueries', 'Gate Smashers', 'Intermediate', 'Gate Smashers SQL joins group by having count null'),
        docLink('db06-d1', SID, 'db-06', 'PostgreSQL SQL Tutorial', 'PostgreSQL Docs', 'Beginner', 'https://www.postgresql.org/docs/current/tutorial-sql.html'),
      ],
    },
    {
      id: 'db-07',
      subjectId: SID,
      order: 7,
      title: 'Advanced SQL',
      subtopics: ['Correlated vs Non-Correlated Subqueries', 'EXISTS vs IN & ANY/ALL', 'CTEs & Window Functions (RANK, ROW_NUMBER, PARTITION BY)', 'Views, Stored Procedures & Triggers'],
      studyContent: {
        summary:
          'Advanced SQL solves multi-level queries using correlated subqueries, CTEs, analytical Window Functions without collapsing rows, and procedural Triggers/Views.',
        definitions: [
          { term: 'Correlated Subquery', definition: 'Inner query references columns from the outer query and re-evaluates once per candidate outer row.' },
          { term: 'Window Function', definition: 'Performs calculations across a set of rows related to the current row (`OVER (PARTITION BY ... ORDER BY ...)`) WITHOUT collapsing rows like GROUP BY.' },
        ],
        coreConcepts: [
          'CRITICAL `NOT IN` NULL trap: `WHERE x NOT IN (1, 2, NULL)` returns ZERO rows because `x != NULL` evaluates to UNKNOWN! Use `NOT EXISTS` or filter `IS NOT NULL`.',
          'Window ranking differences for tied values [100, 100, 90]: `ROW_NUMBER()` -> 1, 2, 3; `RANK()` -> 1, 1, 3 (gap); `DENSE_RANK()` -> 1, 1, 2 (no gap).',
          'Views are stored virtual SQL queries (Materialized Views cache results physically and require refresh).',
          'Triggers fire automatically BEFORE/AFTER INSERT/UPDATE/DELETE events.',
        ],
        advancedConcepts: [
          'Finding the N-th highest salary cleanly using `DENSE_RANK() OVER (ORDER BY salary DESC)` inside a CTE.',
        ],
        practicalExample: {
          title: 'Nth Highest Salary with DENSE_RANK',
          description: 'Handles ties cleanly without missing ranks.',
          code: `WITH ranked AS (\n  SELECT name, salary, DENSE_RANK() OVER (ORDER BY salary DESC) AS rnk\n  FROM employees\n)\nSELECT name, salary FROM ranked WHERE rnk = 2;`,
          language: 'sql',
        },
        formulasAndDetails: [
          'Tied [100, 100, 90]: ROW_NUMBER=(1,2,3) | RANK=(1,1,3) | DENSE_RANK=(1,1,2)',
        ],
        commonMisconceptions: [
          'Using `NOT IN (subquery)` when the subquery column can return NULL (silently produces empty results!).',
        ],
        examKeyPoints: [
          'Know `NOT IN` NULL trap vs `NOT EXISTS`, `RANK` vs `DENSE_RANK` vs `ROW_NUMBER`, and Correlated Subqueries.',
        ],
        studyOrder: {
          studyFirst: 'Correlated subqueries, EXISTS, and Window functions',
          dependencies: 'Extends core SQL',
          memorize: 'NOT IN NULL trap; RANK vs DENSE_RANK vs ROW_NUMBER',
          understandPractically: 'Writing 2nd/Nth highest salary and running-total window queries',
          frequentlyConfused: 'GROUP BY (collapses rows) vs Window OVER() (keeps all rows)',
          numericalPractice: 'Predicting output ranks and subquery execution behavior',
        },
      },
      resources: [
        ytSearch('db07-v1', SID, 'db-07', 'Correlated Subqueries, Window Functions & Views', 'Gate Smashers', 'Advanced', 'SQL correlated subquery EXISTS window functions RANK DENSE_RANK'),
        docLink('db07-d1', SID, 'db-07', 'PostgreSQL Window Functions', 'PostgreSQL Docs', 'Intermediate', 'https://www.postgresql.org/docs/current/tutorial-window.html'),
      ],
    },
    {
      id: 'db-08',
      subjectId: SID,
      order: 8,
      title: 'Database Design and Normalization',
      subtopics: ['Functional Dependencies & Attribute Closure', '1NF, 2NF, 3NF & BCNF', 'Lossless Join & Dependency Preservation', '4NF (Multivalued Dependencies) & Denormalization'],
      studyContent: {
        summary:
          'Normalization systematically eliminates update/insertion/deletion anomalies by decomposing relations via Functional Dependencies up through 1NF, 2NF, 3NF, and BCNF.',
        definitions: [
          { term: '1NF', definition: 'Every attribute holds atomic (indivisible) values; no repeating groups or nested arrays.' },
          { term: '2NF', definition: 'In 1NF AND NO partial functional dependency (no non-prime attribute depends on a strict proper subset of any candidate key).' },
          { term: '3NF', definition: 'In 2NF AND NO transitive dependency of non-prime attributes (for every non-trivial FD X -> Y, either X is a super key OR Y is a prime attribute).' },
          { term: 'BCNF', definition: 'For every non-trivial FD X -> Y, X MUST be a super key (no exception for prime RHS!).' },
        ],
        coreConcepts: [
          'Prime attribute = belongs to AT LEAST ONE candidate key; Non-prime = belongs to NO candidate key.',
          'Every binary (2-attribute) relation is ALWAYS in BCNF!',
          'Decomposition properties: Lossless-join is MANDATORY (never lose/invent spurious tuples on join); 3NF ALWAYS admits a lossless AND dependency-preserving decomposition; BCNF always admits lossless decomposition, though occasionally loses a dependency.',
        ],
        advancedConcepts: [
          'Armstrong’s Axioms (Reflexivity, Augmentation, Transitivity) compute attribute closure X+ to test super keys and minimal canonical covers.',
        ],
        practicalExample: {
          title: '3NF vs BCNF Edge Case',
          description: 'R(A, B, C) with FDs {AB -> C, C -> B}. Candidate keys: {AB, AC}. All attributes are prime -> R is in 3NF! However, C -> B has non-superkey LHS C -> violates BCNF.',
        },
        formulasAndDetails: [
          'Strict hierarchy: BCNF subset 3NF subset 2NF subset 1NF',
          'Lossless 2-way split (R1, R2): (R1 intersect R2) -> R1 OR (R1 intersect R2) -> R2',
        ],
        comparisonTable: {
          title: 'Normal Forms Summary',
          headers: ['Normal Form', 'Condition (for non-trivial FD X -> Y)', 'Eliminates'],
          rows: [
            ['1NF', 'Atomic attribute values only', 'Repeating groups'],
            ['2NF', 'No non-prime Y depends on proper subset of any CK', 'Partial dependencies'],
            ['3NF', 'X is Super Key OR Y is Prime attribute', 'Transitive non-prime deps'],
            ['BCNF', 'X MUST be a Super Key', 'All FD-based redundancies'],
          ],
        },
        commonMisconceptions: [
          'Checking partial/transitive dependencies ONLY against the Primary Key instead of ALL Candidate Keys!',
          'Thinking BCNF always preserves all functional dependencies.',
        ],
        examKeyPoints: [
          'NORMALIZATION IS ONE OF THE MOST TESTED TOPICS! Practice computing X+, finding ALL candidate keys, and identifying the highest normal form (1NF/2NF/3NF/BCNF) of a schema.',
        ],
        studyOrder: {
          studyFirst: 'Attribute closure X+, Candidate Keys, Prime vs Non-Prime',
          dependencies: 'Builds directly on Relational Keys',
          memorize: 'Exact 2NF, 3NF, BCNF definitions and lossless join condition',
          understandPractically: 'Determining highest normal form of 4-attribute schemas with 2–4 FDs',
          frequentlyConfused: '3NF (allows prime RHS) vs BCNF (LHS must be superkey)',
          numericalPractice: 'Computing X+ closures, candidate keys, and normal form classification',
        },
      },
      resources: [
        ytSearch('db08-v1', SID, 'db-08', 'Normalization 1NF, 2NF, 3NF, BCNF Solved Examples', 'Gate Smashers', 'Intermediate', 'Gate Smashers normalization 1NF 2NF 3NF BCNF candidate key'),
        docLink('db08-d1', SID, 'db-08', 'Normal Forms in DBMS', 'GeeksforGeeks', 'Intermediate', 'https://www.geeksforgeeks.org/normal-forms-in-dbms/'),
      ],
    },
    {
      id: 'db-09',
      subjectId: SID,
      order: 9,
      title: 'Transaction Management',
      subtopics: ['ACID Properties', 'Transaction States', 'Schedules & Conflict Serializability', 'Precedence Graph & Isolation Levels'],
      studyContent: {
        summary:
          'Transactions execute logical units of work safely under concurrency and crashes by upholding ACID properties and conflict-serializable schedules.',
        definitions: [
          { term: 'ACID Properties', definition: 'Atomicity (all-or-nothing), Consistency (valid DB invariants), Isolation (concurrent executions match serial result), Durability (committed writes survive crashes).' },
          { term: 'Conflict Serializability', definition: 'A schedule is conflict-serializable iff its Precedence (Serialization) Graph contains NO directed cycles.' },
        ],
        coreConcepts: [
          'Two operations in different transactions conflict iff they access the SAME data item and at least one is a WRITE (RW, WR, WW).',
          'SQL Isolation anomalies: Dirty Read (reading uncommitted write), Non-Repeatable Read (re-reading modified row), Phantom Read (re-running range query sees newly inserted/deleted rows).',
          'SQL Isolation levels (weakest to strictest): Read Uncommitted -> Read Committed -> Repeatable Read -> Serializable.',
        ],
        advancedConcepts: [
          'Every conflict-serializable schedule is view-serializable, though some view-serializable schedules with "blind writes" are not conflict-serializable.',
        ],
        diagramType: 'acid',
        practicalExample: {
          title: 'Precedence Graph Cycle Check',
          description: 'If T1 reads X before T2 writes X (edge T1 -> T2), AND T2 writes Y before T1 reads Y (edge T2 -> T1), the graph has a cycle -> NOT conflict-serializable!',
        },
        formulasAndDetails: [
          'Conflicting pairs (different Ti, Tj, same item X): R-W, W-R, W-W (R-R never conflicts!)',
        ],
        comparisonTable: {
          title: 'SQL Isolation Levels vs Anomalies Prevented',
          headers: ['Isolation Level', 'Dirty Read', 'Non-Repeatable Read', 'Phantom Read'],
          rows: [
            ['Read Uncommitted', 'Possible', 'Possible', 'Possible'],
            ['Read Committed', 'Prevented', 'Possible', 'Possible'],
            ['Repeatable Read', 'Prevented', 'Prevented', 'Possible (standard SQL)'],
            ['Serializable', 'Prevented', 'Prevented', 'Prevented'],
          ],
        },
        commonMisconceptions: [
          'Drawing a conflict edge between two READ operations on the same item (R-R never conflicts!).',
        ],
        examKeyPoints: [
          'Practice drawing Precedence Graphs for 2–3 interleaved transactions to test conflict serializability, and memorize the Isolation vs Anomaly table.',
        ],
        studyOrder: {
          studyFirst: 'ACID properties, R-W/W-R/W-W conflicts, and Precedence Graphs',
          dependencies: 'Leads directly into Concurrency Control & Recovery',
          memorize: 'ACID meanings, Precedence Graph cycle test, SQL Isolation anomalies',
          understandPractically: 'Tracing interleaved schedules for Dirty Reads and Serializability',
          frequentlyConfused: 'Non-Repeatable Read (existing row changed) vs Phantom Read (new row matches range)',
          numericalPractice: 'Precedence graph edge tracing on schedules S1, S2',
        },
      },
      resources: [
        ytSearch('db09-v1', SID, 'db-09', 'ACID, Conflict Serializability & Precedence Graph', 'Gate Smashers', 'Intermediate', 'Gate Smashers ACID conflict serializability precedence graph'),
        docLink('db09-d1', SID, 'db-09', 'PostgreSQL Transaction Isolation', 'PostgreSQL Docs', 'Intermediate', 'https://www.postgresql.org/docs/current/transaction-iso.html'),
      ],
    },
    {
      id: 'db-10',
      subjectId: SID,
      order: 10,
      title: 'Concurrency Control',
      subtopics: ['Shared vs Exclusive Locks', 'Two-Phase Locking (2PL & Strict 2PL)', 'Timestamp Ordering & MVCC', 'Deadlock Handling in DBMS'],
      studyContent: {
        summary:
          'Concurrency control protocols coordinate simultaneous transactions—using Two-Phase Locking (2PL), Timestamp Ordering, or Multi-Version Concurrency Control (MVCC)—to ensure serializability without corruption.',
        definitions: [
          { term: 'Two-Phase Locking (2PL)', definition: 'Growing Phase (acquire locks only, no release) followed by Shrinking Phase (release locks only, no new acquires); guarantees conflict serializability!' },
          { term: 'Strict 2PL', definition: 'Holds all Exclusive (X) locks until COMMIT or ABORT, preventing cascading rollbacks and dirty reads.' },
        ],
        coreConcepts: [
          'Lock compatibility: Shared-Shared (S-S) is compatible; S-X and X-X conflict.',
          'Basic 2PL guarantees conflict serializability, but does NOT prevent Deadlocks or Cascading Rollbacks (Strict 2PL solves cascading rollbacks).',
          'MVCC (used by PostgreSQL, InnoDB): maintains row snapshots so readers never block writers and writers never block readers!',
        ],
        advancedConcepts: [
          'Wait-Die (non-preemptive: older waits for younger, younger aborts/dies) vs Wound-Wait (preemptive: older wounds/aborts younger, younger waits).',
        ],
        practicalExample: {
          title: 'Why 2PL Can Still Deadlock',
          description: 'T1 holds S(X) and requests X(Y); T2 holds S(Y) and requests X(X). Both are in Growing Phase -> deadlock!',
        },
        formulasAndDetails: [
          '2PL = Conflict Serializable (yes), Deadlock-Free (NO)',
          'Wait-Die: Older waits, Younger dies | Wound-Wait: Older wounds younger, Younger waits',
        ],
        commonMisconceptions: [
          'Assuming Two-Phase Locking prevents deadlocks (2PL guarantees serializability, NOT deadlock freedom!).',
        ],
        examKeyPoints: [
          'Remember 2PL guarantees conflict serializability (NOT deadlock freedom), Strict 2PL avoids cascading aborts, and MVCC lets readers never block writers.',
        ],
        studyOrder: {
          studyFirst: 'S/X locks, 2PL vs Strict 2PL, and MVCC',
          dependencies: 'Builds on Transactions & OS Deadlocks',
          memorize: '2PL phases; Strict 2PL prevents cascading rollback; MVCC non-blocking reads',
          understandPractically: 'Checking whether a locked schedule follows 2PL and identifying deadlocks',
          frequentlyConfused: 'Basic 2PL vs Strict 2PL; Wait-Die vs Wound-Wait',
          numericalPractice: 'Testing lock compatibility and timestamp ordering rules',
        },
      },
      resources: [
        ytSearch('db10-v1', SID, 'db-10', '2PL, Strict 2PL, Wait-Die & MVCC', 'Gate Smashers', 'Intermediate', 'Gate Smashers two phase locking strict 2PL timestamp ordering'),
        docLink('db10-d1', SID, 'db-10', 'Two-Phase Locking Protocol', 'GeeksforGeeks', 'Intermediate', 'https://www.geeksforgeeks.org/two-phase-locking-protocol/'),
      ],
    },
    {
      id: 'db-11',
      subjectId: SID,
      order: 11,
      title: 'Recovery Management',
      subtopics: ['Failure Classifications', 'Write-Ahead Logging (WAL)', 'UNDO / REDO & ARIES Overview', 'Checkpointing'],
      studyContent: {
        summary:
          'Recovery subsystems enforce Atomicity and Durability after crashes using Write-Ahead Logging (WAL), checkpoints, UNDO (for uncommitted writes), and REDO (for committed writes not yet flushed to disk).',
        definitions: [
          { term: 'Write-Ahead Logging (WAL)', definition: 'Rule mandating that log records describing a change MUST be flushed to durable log storage BEFORE the corresponding dirty data page is written to disk (UNDO) and before COMMIT succeeds (REDO).' },
        ],
        coreConcepts: [
          'Deferred Update (NO-UNDO / REDO): writes don’t touch disk DB pages until commit.',
          'Immediate Update (UNDO / REDO): allows dirty pages to flush early for buffer pressure, requiring both UNDO (uncommitted) and REDO (committed).',
          'Checkpoints bound recovery scan length by flushing dirty buffers/log metadata periodically.',
        ],
        advancedConcepts: [
          'ARIES 3 phases: Analysis (find dirty pages & active txns) -> Redo (repeat history forward) -> Undo (roll back loser txns backward with CLRs).',
        ],
        practicalExample: {
          title: 'Crash Recovery Action by Transaction Status',
          description: 'At crash: T1 committed before crash -> REDO T1; T2 started before crash without COMMIT record -> UNDO T2.',
        },
        formulasAndDetails: [
          'Committed before crash -> REDO | Uncommitted at crash -> UNDO',
        ],
        commonMisconceptions: [
          'Swapping UNDO (uncommitted loser transactions) and REDO (committed winner transactions).',
        ],
        examKeyPoints: [
          'Know WAL rule, UNDO vs REDO decisions on log traces, and ARIES 3 phases (Analysis, Redo, Undo).',
        ],
        studyOrder: {
          studyFirst: 'WAL principle, UNDO vs REDO, and Checkpoints',
          dependencies: 'Completes Transaction Atomicity & Durability',
          memorize: 'WAL rule; Committed -> REDO, Uncommitted -> UNDO; ARIES = Analysis->Redo->Undo',
          understandPractically: 'Tracing a crash recovery log containing <START>, <WRITE>, <COMMIT>, <CHECKPOINT>',
          frequentlyConfused: 'Deferred vs Immediate update recovery requirements',
          numericalPractice: 'Determining exact UNDO/REDO sets from a transaction log',
        },
      },
      resources: [
        ytSearch('db11-v1', SID, 'db-11', 'Database Recovery, WAL, Undo/Redo & Checkpoints', 'Gate Smashers', 'Intermediate', 'Gate Smashers database recovery log based undo redo checkpoint'),
        docLink('db11-d1', SID, 'db-11', 'Write-Ahead Logging (WAL)', 'PostgreSQL Docs', 'Intermediate', 'https://www.postgresql.org/docs/current/wal-intro.html'),
      ],
    },
    {
      id: 'db-12',
      subjectId: SID,
      order: 12,
      title: 'Indexing and File Organization',
      subtopics: ['Primary, Clustering & Secondary Indexes', 'Dense vs Sparse Indexes', 'B-Trees vs B+ Trees', 'Hash Indexing'],
      studyContent: {
        summary:
          'Database indexes accelerate disk lookups from O(N) table scans to O(log_B N) block reads using multi-way balanced B+ Trees.',
        definitions: [
          { term: 'B+ Tree vs B-Tree', definition: 'B+ Trees store ALL data record pointers ONLY in leaf nodes and link leaves sequentially for fast range queries; internal nodes store only keys/child pointers (higher fanout!).' },
          { term: 'Dense vs Sparse Index', definition: 'Dense has an index entry for EVERY search key value; Sparse has entries only for some keys (e.g., 1 per data block, requires sorted data file!).' },
        ],
        coreConcepts: [
          'Primary Index: on ordering key field (unique, sparse). Clustering Index: on ordering non-key field (non-unique, sparse). Secondary Index: on non-ordering field (MUST be dense!).',
          'B+ Tree higher branching factor means shallower tree height -> fewer disk block I/Os per lookup.',
          'Downside of excessive indexes: faster `SELECT` reads, slower `INSERT`/`UPDATE`/`DELETE` writes and extra disk space.',
        ],
        advancedConcepts: [
          'Covering Index (Index-Only Scan) includes all queried columns in the index leaf so the heap table need not be read at all.',
        ],
        practicalExample: {
          title: 'Why Secondary Indexes Must Be Dense',
          description: 'Since the underlying table isn’t sorted by the secondary column, adjacent matching records live in arbitrary blocks—a sparse index wouldn’t know where intermediate keys reside.',
        },
        formulasAndDetails: [
          'B+ Tree node order p: max p child pointers, max p-1 keys; min ceil(p/2) children (non-root)',
        ],
        commonMisconceptions: [
          'Thinking B+ Trees store data pointers inside internal nodes (only B-Trees do that; B+ Trees keep all data pointers at leaf level!).',
        ],
        examKeyPoints: [
          'Memorize B-Tree vs B+ Tree differences (leaf-linked range scans + higher fanout), Dense vs Sparse, and Read/Write trade-offs.',
        ],
        studyOrder: {
          studyFirst: 'Primary/Clustering/Secondary, Dense/Sparse, and B+ Trees',
          dependencies: 'Extends Tree DS to Disk Storage',
          memorize: 'B+ Tree: leaf-only data pointers + linked leaves; Secondary index = always dense',
          understandPractically: 'Computing B+ tree order from disk block size',
          frequentlyConfused: 'Primary vs Clustering vs Secondary index; B-Tree vs B+ Tree',
          numericalPractice: 'B+ tree max order p and tree height disk I/O calculations',
        },
      },
      resources: [
        ytSearch('db12-v1', SID, 'db-12', 'Indexing, B-Trees & B+ Trees in DBMS', 'Gate Smashers', 'Intermediate', 'Gate Smashers indexing B tree B+ tree primary secondary'),
        docLink('db12-d1', SID, 'db-12', 'PostgreSQL Indexes Overview', 'PostgreSQL Docs', 'Intermediate', 'https://www.postgresql.org/docs/current/indexes.html'),
      ],
    },
    {
      id: 'db-13',
      subjectId: SID,
      order: 13,
      title: 'Query Processing and Optimization',
      subtopics: ['Heuristic Optimization (Predicate Pushdown)', 'Cost-Based Optimization & Cardinality', 'Join Algorithms (Nested Loop, Hash Join, Sort-Merge)', 'EXPLAIN Plans'],
      studyContent: {
        summary:
          'The query optimizer transforms declarative SQL into an efficient physical execution plan using relational algebra equivalences (pushing selections early) and join cost estimation.',
        definitions: [
          { term: 'Predicate Pushdown', definition: 'Applying `WHERE` selection filters and `SELECT` projections as close to base table scans as possible BEFORE expensive Joins/Products.' },
        ],
        coreConcepts: [
          'Execution stages: Parsing -> Logical Plan -> Cost-Based Optimizer (uses table statistics/histograms) -> Physical Plan.',
          'Join algorithms: Block Nested-Loop Join (small tables/non-equijoins), Sort-Merge Join (pre-sorted or range-friendly), Hash Join (fast O(M + N) for large unsorted equijoins).',
          'Watch index anti-patterns: wrapping an indexed column in a function (`WHERE YEAR(created_at) = 2026`) or leading wildcard (`LIKE "%abc"`) disables standard B+ Tree index usage!',
        ],
        advancedConcepts: [
          'Using range predicate `created_at >= "2026-01-01" AND created_at < "2027-01-01"` keeps the index usable (SARGable!).',
        ],
        practicalExample: {
          title: 'Fixing Non-SARGable SQL Query',
          description: 'Replace `WHERE LOWER(email) = "a@b.com"` or `YEAR(dt) = 2026` with an expression index or range bounds so the B+ Tree index is used.',
        },
        formulasAndDetails: [
          'Heuristic priority: Apply Selection (sigma) & Projection (pi) BEFORE Join / Cartesian Product',
        ],
        commonMisconceptions: [
          'Assuming adding an index speeds up `LIKE "%term%"` leading-wildcard queries.',
        ],
        examKeyPoints: [
          'Know Predicate Pushdown, Hash Join vs Sort-Merge vs Nested Loop, and why functions/leading `%` break B+ tree indexes.',
        ],
        studyOrder: {
          studyFirst: 'Predicate pushdown and physical join strategies',
          dependencies: 'Combines Relational Algebra and B+ Tree Indexing',
          memorize: 'Selection before Join; leading `%` disables B+ tree index',
          understandPractically: 'Reading EXPLAIN Seq Scan vs Index Scan',
          frequentlyConfused: 'Logical Algebraic Equivalence vs Physical Cost-Based Join Choice',
          numericalPractice: 'Block I/O cost comparisons across Nested Loop vs Hash Join',
        },
      },
      resources: [
        ytSearch('db13-v1', SID, 'db-13', 'Query Optimization, Joins & EXPLAIN Plans', 'CMU Database Group', 'Advanced', 'query optimization predicate pushdown hash join sort merge join'),
        docLink('db13-d1', SID, 'db-13', 'Using EXPLAIN in PostgreSQL', 'PostgreSQL Docs', 'Intermediate', 'https://www.postgresql.org/docs/current/using-explain.html'),
      ],
    },
    {
      id: 'db-14',
      subjectId: SID,
      order: 14,
      title: 'Database Security',
      subtopics: ['SQL Injection Prevention', 'Privilege Management (GRANT/REVOKE)', 'Row-Level Security & Views', 'Encryption at Rest & in Transit'],
      studyContent: {
        summary:
          'Database security enforces least-privilege access via GRANT/REVOKE, views/row-level security, encrypted connections/storage, and parameterized SQL bindings.',
        definitions: [
          { term: 'GRANT / REVOKE', definition: 'DCL commands assigning or withdrawing specific privileges (`SELECT`, `INSERT`, `UPDATE`) on tables/views to roles.' },
        ],
        coreConcepts: [
          'Application DB user should have read/write DML privileges only—never superuser/DDL drop privileges.',
          'Views expose restricted column/row subsets cleanly without granting access to sensitive columns (like `password_hash`).',
          'Row-Level Security (RLS) enforces per-tenant/per-user row isolation directly inside the database engine.',
        ],
        advancedConcepts: [
          'Transparent Data Encryption (TDE) protects physical storage files/backups against disk theft, while TLS protects queries in transit.',
        ],
        practicalExample: {
          title: 'Least-Privilege GRANT',
          description: '`GRANT SELECT (id, name) ON students TO analytics_role;` prevents exposing phone numbers or hashes.',
        },
        formulasAndDetails: [
          'DCL: GRANT <priv> ON <obj> TO <role> | REVOKE <priv> ON <obj> FROM <role>',
        ],
        commonMisconceptions: [
          'Running web apps on the `postgres` or `root` database superuser account.',
        ],
        examKeyPoints: [
          'Know DCL syntax (`GRANT`/`REVOKE`), Views for column restriction, and parameterized queries against SQLi.',
        ],
        studyOrder: {
          studyFirst: 'GRANT/REVOKE, least-privilege DB roles, and Views/RLS',
          dependencies: 'Connects SQL to Cyber Security',
          memorize: 'GRANT/REVOKE DCL; Views for column isolation',
          understandPractically: 'Auditing DB permissions for app vs admin roles',
          frequentlyConfused: 'GRANT WITH GRANT OPTION vs standard GRANT',
          numericalPractice: 'Tracing privilege revocation cascades',
        },
      },
      resources: [
        ytSearch('db14-v1', SID, 'db-14', 'Database Security, GRANT/REVOKE & RLS', 'Gate Smashers', 'Beginner', 'database security GRANT REVOKE SQL injection views'),
        docLink('db14-d1', SID, 'db-14', 'PostgreSQL Row Security Policies', 'PostgreSQL Docs', 'Intermediate', 'https://www.postgresql.org/docs/current/ddl-rowsecurity.html'),
      ],
    },
    {
      id: 'db-15',
      subjectId: SID,
      order: 15,
      title: 'Distributed Databases',
      subtopics: ['Fragmentation (Horizontal, Vertical) & Replication', 'CAP Theorem & PACELC', 'Two-Phase Commit (2PC)', 'Sharding & Consistency Trade-offs'],
      studyContent: {
        summary:
          'Distributed databases partition (shard) and replicate data across network nodes, balancing Availability against Strong Consistency under CAP Theorem.',
        definitions: [
          { term: 'CAP Theorem', definition: 'During a network Partition (P), a distributed data store must choose between Consistency (C: linearizable reads) and Availability (A: non-error responses).' },
          { term: 'Sharding (Horizontal Fragmentation)', definition: 'Distributing subsets of rows across separate database servers using a shard key (e.g., hash(user_id) or range).' },
        ],
        coreConcepts: [
          'Horizontal fragmentation splits rows (`SELECT`); Vertical fragmentation splits columns (`PROJECT`, must retain PK in every fragment for lossless reconstruction!).',
          'Two-Phase Commit (2PC): Phase 1 Prepare/Vote -> Phase 2 Commit/Abort across coordinator and participants (blocking protocol if coordinator crashes after votes!).',
          'Eventual consistency guarantees replicas converge once writes stop, enabling high availability (AP systems).',
        ],
        advancedConcepts: [
          'Consistent Hashing minimizes key remapping to O(K/N) keys when adding/removing shard nodes.',
        ],
        practicalExample: {
          title: 'CAP Theorem Trade-off',
          description: 'Banking ledger transfers choose CP (reject/block conflicting partition writes rather than double-spending); social-media view counters choose AP (eventual consistency).',
        },
        formulasAndDetails: [
          'CAP: Partition Tolerance (P) + choose C or A | Quorum: R + W > N for strong read-your-writes',
        ],
        commonMisconceptions: [
          'Thinking CAP lets you drop Partition Tolerance (P) in a distributed network (network partitions are unavoidable!).',
        ],
        examKeyPoints: [
          'Memorize CAP Theorem (CP vs AP), Horizontal vs Vertical fragmentation, and 2PC blocking limitation.',
        ],
        studyOrder: {
          studyFirst: 'Fragmentation, Sharding, CAP Theorem, and 2PC',
          dependencies: 'Extends Transactions to Distributed Systems',
          memorize: 'CAP Theorem; Horizontal (rows) vs Vertical (columns + PK); R + W > N quorum',
          understandPractically: 'Choosing shard keys to avoid hot partitions',
          frequentlyConfused: 'Replication (copies for HA/reads) vs Sharding (splits rows for write/storage scale)',
          numericalPractice: 'Quorum R + W > N calculations',
        },
      },
      resources: [
        ytSearch('db15-v1', SID, 'db-15', 'Sharding, Replication & CAP Theorem', 'ByteByteGo', 'Intermediate', 'database sharding replication CAP theorem two phase commit'),
        docLink('db15-d1', SID, 'db-15', 'Distributed Databases Overview', 'GeeksforGeeks', 'Intermediate', 'https://www.geeksforgeeks.org/distributed-database-system/'),
      ],
    },
    {
      id: 'db-16',
      subjectId: SID,
      order: 16,
      title: 'NoSQL and Modern Databases',
      subtopics: ['Key-Value, Document (MongoDB), Column-Family & Graph DBs', 'BASE vs ACID', 'Embedding vs Referencing in MongoDB', 'SQL vs NoSQL Selection Criteria'],
      studyContent: {
        summary:
          'NoSQL databases trade rigid relational schemas and cross-table joins for horizontal scalability and specialized data models (Key-Value, Document, Wide-Column, Graph).',
        definitions: [
          { term: 'BASE Model', definition: 'Basically Available, Soft state, Eventually consistent—common consistency philosophy in horizontally scaled NoSQL stores.' },
          { term: 'Document Database (MongoDB)', definition: 'Stores semi-structured BSON/JSON documents in collections with dynamic schemas and nested subdocuments/arrays.' },
        ],
        coreConcepts: [
          '4 NoSQL families: Key-Value (Redis—caching/sessions), Document (MongoDB/Firestore—catalogs/profiles), Wide-Column (Cassandra—time-series/high write ingest), Graph (Neo4j—social/fraud traversals).',
          'MongoDB schema rule: embed 1-to-few tightly coupled subdocuments read together; reference 1-to-many unbounded lists to avoid hitting the 16 MB BSON document limit!',
        ],
        advancedConcepts: [
          'Graph databases outperform SQL recursive self-joins on multi-hop friend-of-friend traversals (index-free adjacency).',
        ],
        practicalExample: {
          title: 'MongoDB Aggregation / Query Example',
          description: '`db.orders.find({ status: "paid", total: { $gte: 5000 } })` queries BSON documents directly via secondary indexes.',
        },
        formulasAndDetails: [
          'MongoDB max BSON document size = 16 MB | Firestore max document = 1 MB',
        ],
        commonMisconceptions: [
          'Thinking NoSQL means "no indexes" or "no schema discipline" (schemaless means schema-on-read; bad structure still hurts performance!).',
        ],
        examKeyPoints: [
          'Match the 4 NoSQL categories to real workloads and know ACID vs BASE.',
        ],
        studyOrder: {
          studyFirst: '4 NoSQL types, MongoDB embedding vs referencing, and BASE vs ACID',
          dependencies: 'Complements Relational Databases',
          memorize: '4 NoSQL models + canonical examples (Redis, MongoDB, Cassandra, Neo4j)',
          understandPractically: 'Deciding SQL vs Document vs Graph DB for product specs',
          frequentlyConfused: 'Wide-Column (Cassandra) vs Relational Columnar Warehouse (Snowflake)',
          numericalPractice: 'Evaluating document nesting limits vs join round-trips',
        },
      },
      resources: [
        ytSearch('db16-v1', SID, 'db-16', 'SQL vs NoSQL & MongoDB Data Modeling', 'freeCodeCamp', 'Beginner', 'SQL vs NoSQL MongoDB document database Redis Cassandra Neo4j'),
        docLink('db16-d1', SID, 'db-16', 'MongoDB Data Modeling Docs', 'MongoDB Docs', 'Beginner', 'https://www.mongodb.com/docs/manual/data-modeling/'),
      ],
    },
    {
      id: 'db-17',
      subjectId: SID,
      order: 17,
      title: 'Data Warehousing and Data Mining (Introductory)',
      subtopics: ['OLTP vs OLAP', 'ETL / ELT Pipelines', 'Star Schema vs Snowflake Schema', 'Association Rules (Apriori Support & Confidence)'],
      studyContent: {
        summary:
          'Data warehouses optimize analytical OLAP aggregations over historical multi-dimensional Star/Snowflake schemas, enabling BI and data mining patterns like Association Rules.',
        definitions: [
          { term: 'OLTP vs OLAP', definition: 'OLTP handles fast concurrent operational transactions (normalized 3NF); OLAP handles complex historical analytical aggregations (denormalized Star/Snowflake).' },
          { term: 'Star Schema', definition: 'Central Fact table (numeric metrics + foreign keys) surrounded directly by denormalized Dimension tables (fewer joins, faster OLAP queries!).' },
        ],
        coreConcepts: [
          'Snowflake Schema normalizes Dimension tables into sub-dimensions (saves space, requires more joins).',
          'OLAP cube operations: Roll-up (aggregate up hierarchy), Drill-down (finer granularity), Slice (fix 1 dimension), Dice (subcube filter), Pivot.',
          'Association Rules (X -> Y): Support(X -> Y) = P(X U Y); Confidence(X -> Y) = P(Y | X) = Support(X U Y) / Support(X).',
        ],
        advancedConcepts: [
          'Lift(X -> Y) = Confidence(X -> Y) / Support(Y) (> 1 indicates positive association beyond chance).',
        ],
        practicalExample: {
          title: 'Calculating Support & Confidence',
          description: 'Out of 100 receipts: 25 contain Bread, 15 contain both Bread & Butter. Support(Bread->Butter) = 15/100 = 15%; Confidence(Bread->Butter) = 15/25 = 60%.',
        },
        formulasAndDetails: [
          'Support(X -> Y) = count(X U Y) / N',
          'Confidence(X -> Y) = count(X U Y) / count(X)',
          'Lift(X -> Y) = Confidence(X -> Y) / Support(Y)',
        ],
        commonMisconceptions: [
          'Normalizing an OLAP Data Warehouse strictly to BCNF (excessive joins slow analytical scans) or using OLTP production DBs for heavy BI scans.',
        ],
        examKeyPoints: [
          'Memorize OLTP vs OLAP, Star vs Snowflake, and Support / Confidence / Lift formulas!',
        ],
        studyOrder: {
          studyFirst: 'OLTP vs OLAP, Star vs Snowflake, and Support/Confidence',
          dependencies: 'Connects Databases to Big Data & ML',
          memorize: 'OLTP (3NF, operational) vs OLAP (Star, analytical); Support & Confidence formulas',
          understandPractically: 'Designing Fact & Dimension tables for sales analytics',
          frequentlyConfused: 'Support (joint frequency over all txns) vs Confidence (conditional given X)',
          numericalPractice: 'Computing Support, Confidence, and Lift from transaction baskets',
        },
      },
      resources: [
        ytSearch('db17-v1', SID, 'db-17', 'OLTP vs OLAP, Star Schema & Apriori Support/Confidence', 'Gate Smashers', 'Intermediate', 'OLTP vs OLAP star schema snowflake schema support confidence lift'),
        docLink('db17-d1', SID, 'db-17', 'Data Warehousing & OLAP Concepts', 'GeeksforGeeks', 'Beginner', 'https://www.geeksforgeeks.org/data-warehousing/'),
      ],
    },
  ],
};
