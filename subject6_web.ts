import type { SyllabusSubject } from '../../types/nsct';
import { docLink, ytSearch } from './helpers';

const SID = 'web-development';

export const webSubject: SyllabusSubject = {
  id: SID,
  code: 'NSCT-06',
  name: 'Web Development',
  shortName: 'Web Development',
  weightage: 10,
  mockQuestionCount: 10,
  description:
    'Full-stack web engineering covering HTTP/HTTPS, DNS, semantic HTML5, CSS Flexbox/Grid, JavaScript event loop/closures/async, React, REST APIs, databases, CORS/XSS/CSRF, and deployment.',
  focusNote:
    'Accounts for 10% of the NSCT blueprint. Includes HTML/CSS layout questions, tricky JavaScript Event Loop / `this` / closure output prediction, HTTP status codes, and OWASP web security.',
  topics: [
    {
      id: 'web-01',
      subjectId: SID,
      order: 1,
      title: 'Introduction to Web Development',
      subtopics: ['Client vs Server Responsibilities', 'Static vs Dynamic vs SPA/SSR', 'Web Standards (W3C, WHATWG)', 'Browser Rendering Pipeline'],
      studyContent: {
        summary:
          'Modern web applications coordinate browser rendering engines (HTML/CSS/JS) with backend servers across standardized protocols.',
        definitions: [
          { term: 'Critical Rendering Path', definition: 'DOM construction + CSSOM construction -> Render Tree -> Layout (Reflow) -> Paint -> Composite.' },
          { term: 'SPA vs SSR', definition: 'Single Page Apps render views dynamically via JS in the browser; Server-Side Rendering generates complete HTML per request on the server.' },
        ],
        coreConcepts: [
          'Browsers parse HTML into DOM and CSS into CSSOM; combining them produces the Render Tree (excludes `display: none` nodes, includes `visibility: hidden`).',
          'Repaint changes visual styles (color) without geometry shifts; Reflow/Layout recalculates element positions/sizes (more expensive).',
        ],
        advancedConcepts: [
          'Hydration attaches interactive JS event listeners onto server-rendered HTML.',
        ],
        practicalExample: {
          title: 'display: none vs visibility: hidden in Render Tree',
          description: '`display: none` removes the element from the Render Tree and occupies zero layout space; `visibility: hidden` stays in the Render Tree and reserves space.',
        },
        formulasAndDetails: [
          'Render Pipeline: HTML -> DOM & CSS -> CSSOM -> Render Tree -> Layout -> Paint -> Composite',
        ],
        commonMisconceptions: [
          'Thinking `visibility: hidden` collapses layout space like `display: none`.',
        ],
        examKeyPoints: [
          'Know DOM + CSSOM -> Render Tree and SPA vs SSR trade-offs (SEO, initial TTFB, interactivity).',
        ],
        studyOrder: {
          studyFirst: 'Browser Critical Rendering Path and Static/SPA/SSR models',
          dependencies: 'Foundation for HTML, CSS, JS, and Performance',
          memorize: 'DOM + CSSOM = Render Tree; Reflow vs Repaint',
          understandPractically: 'Inspecting layout vs paint triggers in DevTools',
          frequentlyConfused: 'display: none vs visibility: hidden vs opacity: 0',
          numericalPractice: 'Round-trip latency estimation on initial page load',
        },
      },
      resources: [
        ytSearch('web01-v1', SID, 'web-01', 'How Browsers Work & Critical Rendering Path', 'freeCodeCamp', 'Beginner', 'browser critical rendering path DOM CSSOM'),
        docLink('web01-d1', SID, 'web-01', 'Populating the Page: How Browsers Work', 'MDN Web Docs', 'Beginner', 'https://developer.mozilla.org/en-US/docs/Web/Performance/How_browsers_work'),
      ],
    },
    {
      id: 'web-02',
      subjectId: SID,
      order: 2,
      title: 'Web Architecture and Protocols',
      subtopics: ['Client-Server & Statelessness', 'HTTP Methods & Idempotency', 'HTTP Status Codes', 'HTTPS (TLS), DNS & TCP/IP'],
      studyContent: {
        summary:
          'Web communication runs on stateless HTTP/HTTPS request-response exchanges layered atop DNS resolution and TCP/TLS transport.',
        definitions: [
          { term: 'Idempotent Method', definition: 'Making the same HTTP request multiple times produces the same server resource state as making it once (GET, PUT, DELETE, HEAD—NOT POST!).' },
          { term: 'Safe Method', definition: 'Does not modify server state (GET, HEAD, OPTIONS).' },
        ],
        coreConcepts: [
          'HTTP Methods: GET (retrieve), POST (create/non-idempotent), PUT (full replace/idempotent), PATCH (partial update), DELETE (remove/idempotent).',
          'Status code classes: 2xx Success (200 OK, 201 Created, 204 No Content), 3xx Redirect (301 Permanent, 304 Not Modified), 4xx Client Error (400 Bad Request, 401 Unauthorized, 403 Forbidden, 404 Not Found, 429 Too Many Requests), 5xx Server Error (500, 502, 503).',
          '401 Unauthorized means unauthenticated ("who are you?"); 403 Forbidden means authenticated but lacks permission ("I know you, not allowed").',
        ],
        advancedConcepts: [
          'HTTP/1.1 persistent keep-alive vs HTTP/2 multiplexing over one TCP connection vs HTTP/3 over QUIC (UDP) eliminating TCP head-of-line blocking.',
        ],
        diagramType: 'http_cycle',
        practicalExample: {
          title: 'Choosing Status Code 401 vs 403',
          description: 'Missing/expired JWT -> 401. Valid student JWT requesting `/api/admin/users` -> 403.',
        },
        formulasAndDetails: [
          'DNS (port 53) -> TCP 3-way handshake -> TLS handshake (HTTPS port 443) -> HTTP request/response',
        ],
        commonMisconceptions: [
          'Thinking POST is idempotent or confusing 401 (unauthenticated) with 403 (forbidden).',
        ],
        examKeyPoints: [
          'Memorize idempotent vs safe HTTP methods and exact meanings of 201, 204, 304, 401, 403, 404, 502, 503.',
        ],
        studyOrder: {
          studyFirst: 'HTTP methods, status codes, and DNS->TCP->TLS->HTTP flow',
          dependencies: 'Feeds into REST APIs, Security, and Computer Networks',
          memorize: 'Idempotency table (GET/PUT/DELETE = yes; POST = no); 401 vs 403',
          understandPractically: 'Inspecting request/response headers and status codes',
          frequentlyConfused: 'PUT (idempotent full replace) vs POST (non-idempotent create); 401 vs 403',
          numericalPractice: 'RTT calculations for DNS + TCP + TLS',
        },
      },
      resources: [
        ytSearch('web02-v1', SID, 'web-02', 'HTTP Methods, Status Codes & HTTPS Explained', 'Programming with Mosh', 'Beginner', 'HTTP methods idempotent status codes 401 403 HTTPS'),
        docLink('web02-d1', SID, 'web-02', 'An Overview of HTTP', 'MDN Web Docs', 'Beginner', 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview'),
      ],
    },
    {
      id: 'web-03',
      subjectId: SID,
      order: 3,
      title: 'HTML Fundamentals',
      subtopics: ['Document Structure & Metadata', 'Semantic HTML5 Elements', 'Forms, Inputs & Native Validation', 'Accessibility & ARIA'],
      studyContent: {
        summary:
          'HTML5 structures web documents meaningfully using semantic landmarks and accessible native form controls.',
        definitions: [
          { term: 'Semantic HTML', definition: 'Elements whose tag names convey structural meaning (`<header>`, `<nav>`, `<main>`, `<article>`, `<section>`, `<footer>`) rather than generic `<div>`/`<span>`.' },
        ],
        coreConcepts: [
          'Block vs Inline elements: `<div>`, `<p>`, `<h1>` take full width and start on new lines; `<span>`, `<a>`, `<strong>` flow inline.',
          'Form accessibility: associate `<label for="id">` with `<input id="id">`; use `method="POST"` for sensitive/mutating submissions (GET puts data in URL query string!).',
          'Always provide descriptive `alt` attributes on `<img>` for screen readers and broken-image fallback.',
        ],
        advancedConcepts: [
          'Use native `<button>` over clickable `<div>` for built-in keyboard Enter/Space activation and focusability.',
        ],
        practicalExample: {
          title: 'Accessible Form Input',
          description: 'Clicking the label focuses the linked input automatically.',
          code: `<label for="email">Email</label>\n<input id="email" name="email" type="email" required />`,
          language: 'html',
        },
        formulasAndDetails: [
          'GET form -> parameters in URL query (?k=v); POST form -> parameters in HTTP request body',
        ],
        commonMisconceptions: [
          'Using `<form method="GET">` for login/password forms (exposes credentials in browser history and server access logs!).',
        ],
        examKeyPoints: [
          'Know semantic tags, form GET vs POST differences, and `<label for>` accessibility.',
        ],
        studyOrder: {
          studyFirst: 'Semantic landmarks and HTML5 forms',
          dependencies: 'Prerequisite for CSS Selectors and DOM Manipulation',
          memorize: 'Semantic tag roles; GET vs POST form behavior',
          understandPractically: 'Building accessible forms with proper input types',
          frequentlyConfused: '<section> vs <article>; <strong> vs <b>',
          numericalPractice: 'DOM tree node depth and child counting',
        },
      },
      resources: [
        ytSearch('web03-v1', SID, 'web-03', 'Semantic HTML5 & Forms Crash Course', 'freeCodeCamp', 'Beginner', 'semantic HTML5 forms accessibility freeCodeCamp'),
        docLink('web03-d1', SID, 'web-03', 'HTML Elements Reference', 'MDN Web Docs', 'Beginner', 'https://developer.mozilla.org/en-US/docs/Web/HTML/Element'),
      ],
    },
    {
      id: 'web-04',
      subjectId: SID,
      order: 4,
      title: 'CSS Fundamentals',
      subtopics: ['CSS Box Model & box-sizing', 'Selector Specificity', 'Cascade & Inheritance', 'Positioning (static, relative, absolute, fixed, sticky)'],
      studyContent: {
        summary:
          'CSS controls visual layout through the Box Model, specificity resolution rules, and positioning contexts.',
        definitions: [
          { term: 'CSS Specificity', definition: 'Weight tuple (Inline, ID, Class/Attr/Pseudo-class, Element/Pseudo-element) deciding which rule wins when selectors target the same element.' },
          { term: 'box-sizing: border-box', definition: 'Includes padding and border INSIDE the declared width/height instead of adding them outside content-box.' },
        ],
        coreConcepts: [
          'Box Model layers inside-out: Content -> Padding -> Border -> Margin (vertical margins between siblings can collapse!).',
          'Specificity order: Inline style (1,0,0,0) > `#id` (0,1,0,0) > `.class / :hover / [attr]` (0,0,1,0) > `div / ::before` (0,0,0,1). Universal `*` has (0,0,0,0).',
          '`position: absolute` positions relative to the NEAREST positioned ancestor (non-`static`), or the initial containing block if none exists.',
        ],
        advancedConcepts: [
          'Stacking contexts (`z-index` only compares elements within the same stacking context, created by positioned elements with z-index, `opacity < 1`, or `transform`).',
        ],
        practicalExample: {
          title: 'Box-Sizing Total Width Calculation',
          description: 'With `width: 200px; padding: 20px; border: 5px solid`: `content-box` renders 250px wide; `border-box` renders exactly 200px wide.',
        },
        formulasAndDetails: [
          'content-box total width = width + 2*padding + 2*border',
          'Specificity: (inline, #id, .class/:pseudo/[attr], tag/::pseudo)',
        ],
        commonMisconceptions: [
          'Thinking `position: absolute` always positions relative to its immediate parent (parent must be `relative`/`absolute`/`fixed`/`sticky`, NOT `static`).',
        ],
        examKeyPoints: [
          'Practice computing exact rendered box dimensions and resolving competing CSS specificity rules.',
        ],
        studyOrder: {
          studyFirst: 'Box Model, box-sizing, and Specificity calculation',
          dependencies: 'Feeds into Flexbox, Grid, and Responsive Design',
          memorize: 'Specificity weights (1,0,0,0 / 0,1,0,0 / 0,0,1,0 / 0,0,0,1) and border-box math',
          understandPractically: 'Calculating total box width and absolute positioning anchors',
          frequentlyConfused: 'position: relative vs absolute vs fixed vs sticky',
          numericalPractice: 'Total element width/height and specificity comparisons',
        },
      },
      resources: [
        ytSearch('web04-v1', SID, 'web-04', 'CSS Box Model, Specificity & Positioning', 'freeCodeCamp', 'Beginner', 'CSS box model specificity position relative absolute'),
        docLink('web04-d1', SID, 'web-04', 'CSS Specificity & Box Model', 'MDN Web Docs', 'Beginner', 'https://developer.mozilla.org/en-US/docs/Web/CSS/Specificity'),
      ],
    },
    {
      id: 'web-05',
      subjectId: SID,
      order: 5,
      title: 'Advanced CSS and Responsive Design',
      subtopics: ['Flexbox (1D Axis Alignment)', 'CSS Grid (2D Tracks & fr)', 'Media Queries & Mobile-First', 'CSS Custom Properties & Units (rem, em, vw)'],
      studyContent: {
        summary:
          'Modern responsive layouts combine 1D Flexbox alignment, 2D CSS Grid track placement, fluid viewport units, and mobile-first media queries.',
        definitions: [
          { term: 'Flexbox', definition: 'One-dimensional layout model distributing space along a Main Axis (`justify-content`) and Cross Axis (`align-items`).' },
          { term: 'CSS Grid', definition: 'Two-dimensional layout system controlling rows and columns simultaneously via `grid-template-columns`/`rows` and `fr` units.' },
        ],
        coreConcepts: [
          '`rem` scales relative to root `<html>` font-size (default 16px); `em` scales relative to the element/parent font-size (compounds when nested!).',
          'Flexbox direction swap: when `flex-direction: column`, Main Axis becomes vertical (`justify-content` aligns vertically, `align-items` aligns horizontally!).',
          'CSS Grid `repeat(auto-fit, minmax(260px, 1fr))` creates fluid responsive grids without rigid media breakpoints.',
        ],
        advancedConcepts: [
          'Mobile-first media queries (`@media (min-width: 768px)`) keep base styles lightweight and progressively enhance larger screens.',
        ],
        practicalExample: {
          title: '2D Responsive Grid Definition',
          description: 'Creates equal fractional columns wrapping automatically.',
          code: `.grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 1.5rem; }`,
          language: 'css',
        },
        formulasAndDetails: [
          'Default 1rem = 16px',
          'Flexbox: justify-content = Main Axis | align-items = Cross Axis',
        ],
        commonMisconceptions: [
          'Assuming `justify-content` ALWAYS controls horizontal alignment (it follows `flex-direction`!).',
        ],
        examKeyPoints: [
          'Know `rem` vs `em`, Flexbox main/cross axis swap on `column`, and Grid `fr` distribution.',
        ],
        studyOrder: {
          studyFirst: 'Flexbox axes, Grid tracks, and relative CSS units',
          dependencies: 'Builds on CSS Box Model',
          memorize: 'rem (root) vs em (parent); justify-content vs align-items',
          understandPractically: 'Building responsive 2-column and card-grid layouts',
          frequentlyConfused: 'Flexbox (1D content-driven) vs Grid (2D layout-driven)',
          numericalPractice: 'Computing pixel sizes of nested `em` vs `rem` and `fr` column widths',
        },
      },
      resources: [
        ytSearch('web05-v1', SID, 'web-05', 'Flexbox & CSS Grid Complete Guide', 'freeCodeCamp', 'Intermediate', 'CSS Flexbox Grid responsive design media queries'),
        docLink('web05-d1', SID, 'web-05', 'CSS Grid & Flexbox Guides', 'MDN Web Docs', 'Intermediate', 'https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_grid_layout'),
      ],
    },
    {
      id: 'web-06',
      subjectId: SID,
      order: 6,
      title: 'JavaScript Fundamentals',
      subtopics: ['var vs let vs const & Hoisting', 'Type Coercion (== vs ===)', 'DOM Manipulation & Events', 'Event Bubbling & Delegation'],
      studyContent: {
        summary:
          'JavaScript powers browser interactivity with lexical block scoping (`let`/`const`), strict equality (`===`), dynamic DOM manipulation, and event propagation.',
        definitions: [
          { term: 'Temporal Dead Zone (TDZ)', definition: 'Region from start of block until `let`/`const` declaration where accessing the variable throws ReferenceError (unlike `var` which yields `undefined`).' },
          { term: 'Event Delegation', definition: 'Attaching a single event listener on a parent container and inspecting `event.target` via event bubbling.' },
        ],
        coreConcepts: [
          '`var` is function-scoped and hoisted initialized as `undefined`; `let`/`const` are block-scoped and sit in TDZ until initialized.',
          '`const` prevents variable reassignment, NOT mutation of object/array properties!',
          'Strict equality `===` checks value AND type without coercion; loose `==` coerces (`"5" == 5` true, `null == undefined` true, `[] == ![]` true!).',
          'Event propagation phases: Capturing (top -> target) -> Target -> Bubbling (target -> top); `e.stopPropagation()` halts bubbling.',
        ],
        advancedConcepts: [
          '`e.preventDefault()` cancels default browser action (e.g. form reload) without stopping event bubbling.',
        ],
        practicalExample: {
          title: 'var vs let in Async Loop',
          description: 'Looping `for (var i=0; i<3; i++) setTimeout(()=>log(i),0)` prints `3, 3, 3`; replacing `var` with `let` binds a fresh `i` per iteration and prints `0, 1, 2`.',
          code: `for (var i = 0; i < 3; i++) {\n  setTimeout(() => console.log(i), 0); // 3, 3, 3\n}`,
          language: 'javascript',
        },
        formulasAndDetails: [
          'Falsy values in JS (exactly 8): false, 0, -0, 0n, "", null, undefined, NaN',
        ],
        commonMisconceptions: [
          'Thinking `typeof null === "null"` (historical JS bug: `typeof null === "object"`, and `typeof NaN === "number"`!).',
        ],
        examKeyPoints: [
          'Memorize the 8 JS falsy values, `var`/`let` TDZ & loop behavior, and `typeof null` / `===` traps.',
        ],
        studyOrder: {
          studyFirst: 'var/let/const hoisting, coercion, and DOM event bubbling',
          dependencies: 'Prerequisite for Advanced JavaScript & React',
          memorize: 'Falsy values list, typeof null === "object", TDZ',
          understandPractically: 'Tracing JS output snippets with closures and coercion',
          frequentlyConfused: 'e.preventDefault() vs e.stopPropagation(); == vs ===',
          numericalPractice: 'Predicting console.log output on JS coercion & scope puzzles',
        },
      },
      resources: [
        ytSearch('web06-v1', SID, 'web-06', 'JavaScript Hoisting, Scope & DOM Events', 'freeCodeCamp', 'Beginner', 'JavaScript var let const hoisting event bubbling delegation'),
        docLink('web06-d1', SID, 'web-06', 'JavaScript Guide', 'MDN Web Docs', 'Beginner', 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide'),
      ],
    },
    {
      id: 'web-07',
      subjectId: SID,
      order: 7,
      title: 'Advanced JavaScript',
      subtopics: ['Closures & Lexical Scope', 'this Binding & Prototypes', 'Event Loop (Call Stack, Microtasks, Macrotasks)', 'Promises & async/await'],
      studyContent: {
        summary:
          'Advanced JavaScript execution depends on the single-threaded Event Loop ordering synchronous Call Stack frames, high-priority Microtasks (Promises), and Macrotasks (setTimeout).',
        definitions: [
          { term: 'Event Loop Priority', definition: 'After the Call Stack empties, JS drains ALL Microtasks (Promise `.then`, `queueMicrotask`) BEFORE picking the next Macrotask (`setTimeout`, I/O).' },
          { term: 'Arrow Function `this`', definition: 'Arrow functions do NOT have their own `this`; they lexically inherit `this` from the enclosing scope.' },
        ],
        coreConcepts: [
          'Promise combinators: `Promise.all` (rejects fast on first failure), `Promise.allSettled` (waits for all), `Promise.race` (first settled), `Promise.any` (first fulfilled).',
          '`async` functions always return a Promise; `await` pauses the async function and schedules its continuation as a Microtask.',
          'Spread `{...obj}` performs a shallow copy; `structuredClone(obj)` performs deep cloning.',
        ],
        advancedConcepts: [
          'Execution order rule: Sync logs -> Microtask queue (`Promise.then`) -> Macrotask queue (`setTimeout`).',
        ],
        practicalExample: {
          title: 'Classic Event Loop Output Prediction',
          description: 'Synchronous runs first, then Promise microtask, then setTimeout macrotask.',
          code: `console.log("A");\nsetTimeout(() => console.log("B"), 0);\nPromise.resolve().then(() => console.log("C"));\nconsole.log("D");\n// Output: A, D, C, B`,
          language: 'javascript',
        },
        formulasAndDetails: [
          'Execution order: Call Stack (Sync) -> Microtask Queue (Promises) -> Macrotask Queue (Timers)',
        ],
        commonMisconceptions: [
          'Thinking `setTimeout(fn, 0)` runs before a resolved `Promise.then(fn)`.',
        ],
        examKeyPoints: [
          'Event Loop microtask-before-macrotask output questions appear frequently in NSCT Web Development!',
        ],
        studyOrder: {
          studyFirst: 'Closures, `this` binding, and Event Loop queues',
          dependencies: 'Essential for React Hooks and Node.js backend async code',
          memorize: 'Microtask > Macrotask priority; Promise combinator behaviors',
          understandPractically: 'Tracing multi-stage async/await + setTimeout execution logs',
          frequentlyConfused: 'Promise.all vs Promise.allSettled vs Promise.race',
          numericalPractice: 'Predicting exact console output sequence',
        },
      },
      resources: [
        ytSearch('web07-v1', SID, 'web-07', 'JavaScript Event Loop, Closures & Promises', 'JSConf', 'Intermediate', 'JavaScript event loop microtasks macrotasks promises closures'),
        docLink('web07-d1', SID, 'web-07', 'Using Promises & Event Loop', 'MDN Web Docs', 'Intermediate', 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Event_loop'),
      ],
    },
    {
      id: 'web-08',
      subjectId: SID,
      order: 8,
      title: 'Frontend Frameworks and Libraries',
      subtopics: ['Component Architecture & Virtual DOM', 'React Props vs State', 'Hooks (useState, useEffect, useMemo)', 'Keys & Reconciliation'],
      studyContent: {
        summary:
          'Modern component libraries like React build declarative UIs as functions of state, using Virtual DOM reconciliation and Hooks.',
        definitions: [
          { term: 'Props vs State', definition: 'Props are immutable inputs passed down from parent to child; State is mutable data owned and updated within a component.' },
          { term: 'Reconciliation Keys', definition: 'Stable unique `key` props on list items enable React to match elements across renders without corrupting state.' },
        ],
        coreConcepts: [
          'Never mutate React state directly (`arr.push(x)` + `setArr(arr)` fails to trigger re-render because reference is unchanged); always create a new reference (`setArr([...arr, x])`).',
          'Functional state updates `setCount(c => c + 1)` prevent stale closures when batching multiple updates.',
          '`useEffect` dependency array: omitted = every render; `[]` = mount/unmount only; `[a, b]` = whenever `a` or `b` changes.',
        ],
        advancedConcepts: [
          'Rules of Hooks: call Hooks only at top level of React functions, never inside loops or conditions.',
        ],
        practicalExample: {
          title: 'React Stale State Batching Trap',
          description: 'Calling `setCount(count + 1)` three times in one click handler increments by 1; calling `setCount(c => c + 1)` three times increments by 3.',
        },
        formulasAndDetails: [
          'UI = f(state, props)',
        ],
        commonMisconceptions: [
          'Using array index as `key` on dynamic lists that reorder, insert, or delete items.',
        ],
        examKeyPoints: [
          'Know React immutability requirement, `useEffect` dependency semantics, and why stable IDs beat array index keys.',
        ],
        studyOrder: {
          studyFirst: 'Components, Props vs State, and React Hooks',
          dependencies: 'Applies Advanced JavaScript closures & immutability',
          memorize: 'useEffect dependency rules and Rules of Hooks',
          understandPractically: 'Fixing stale state and infinite useEffect render loops',
          frequentlyConfused: 'Props (read-only input) vs State (internal reactive data)',
          numericalPractice: 'Tracing render counts on state & effect updates',
        },
      },
      resources: [
        ytSearch('web08-v1', SID, 'web-08', 'React Hooks & Virtual DOM Explained', 'freeCodeCamp', 'Intermediate', 'React fundamentals hooks useState useEffect reconciliation'),
        docLink('web08-d1', SID, 'web-08', 'React Official Documentation', 'React Docs', 'Beginner', 'https://react.dev/learn'),
      ],
    },
    {
      id: 'web-09',
      subjectId: SID,
      order: 9,
      title: 'Backend Development Fundamentals',
      subtopics: ['RESTful API Principles', 'Middleware Pipeline', 'JSON Serialization & Validation', 'Error Handling & Rate Limiting'],
      studyContent: {
        summary:
          'Backend services expose stateless APIs, validate inputs, enforce authorization via middleware pipelines, and translate domain entities to JSON.',
        definitions: [
          { term: 'REST (Representational State Transfer)', definition: 'Resource-oriented architecture using uniform HTTP verbs over nouns (`/api/courses/12`), stateless requests, and standard status codes.' },
          { term: 'Middleware', definition: 'Composable functions intercepting HTTP requests/responses for logging, authentication, CORS headers, validation, and error handling.' },
        ],
        coreConcepts: [
          'REST APIs name resources as plural nouns (`/users/42/orders`), not verbs (`/getUserOrders`).',
          'Always validate request bodies and query parameters on the server regardless of frontend validation.',
          'Pagination (offset/limit or cursor-based) prevents memory exhaustion on large list endpoints.',
        ],
        advancedConcepts: [
          'Rate limiting (Token Bucket / Sliding Window) protects backend endpoints from brute-force and DoS exhaustion.',
        ],
        practicalExample: {
          title: 'RESTful Resource Endpoint Design',
          description: 'GET /api/questions (list), POST /api/questions (create -> 201), PATCH /api/questions/:id (partial update), DELETE /api/questions/:id (204).',
        },
        formulasAndDetails: [
          'Middleware chain: Request -> Auth -> Validation -> Route Handler -> Error Middleware -> Response',
        ],
        commonMisconceptions: [
          'Returning HTTP 200 OK with `{ "error": "Not found" }` instead of proper HTTP 404/400/500 semantics.',
        ],
        examKeyPoints: [
          'Identify RESTful URI violations and middleware execution order.',
        ],
        studyOrder: {
          studyFirst: 'REST constraints, resource naming, and middleware flow',
          dependencies: 'Extends HTTP Protocols to Server-Side Programming',
          memorize: 'REST noun conventions and HTTP verb mappings',
          understandPractically: 'Designing CRUD API endpoints with status codes',
          frequentlyConfused: 'REST (resource-oriented) vs RPC (action-oriented)',
          numericalPractice: 'Offset pagination math: offset = (page - 1) * pageSize',
        },
      },
      resources: [
        ytSearch('web09-v1', SID, 'web-09', 'REST APIs & Express Middleware Architecture', 'Programming with Mosh', 'Intermediate', 'REST API design middleware Node Express'),
        docLink('web09-d1', SID, 'web-09', 'Express Routing & Middleware', 'Express Docs', 'Intermediate', 'https://expressjs.com/en/guide/using-middleware.html'),
      ],
    },
    {
      id: 'web-10',
      subjectId: SID,
      order: 10,
      title: 'Server-Side Programming',
      subtopics: ['Node.js Non-Blocking Event Loop', 'Authentication (Sessions vs JWT)', 'Password Hashing (bcrypt/Argon2)', 'Environment Configuration'],
      studyContent: {
        summary:
          'Server-side engineering manages concurrent I/O, verifies user identity via stateful sessions or stateless signed JWTs, and protects credentials with salted slow hashing.',
        definitions: [
          { term: 'JWT (JSON Web Token)', definition: 'Three Base64Url segments `Header.Payload.Signature` signed cryptographically to verify claims without DB session lookup—payload is encoded, NOT encrypted!' },
          { term: 'Session Cookie', definition: 'Opaque random session ID stored in an HttpOnly cookie referencing server-side session state (easy instant revocation).' },
        ],
        coreConcepts: [
          'NEVER store plaintext or fast-hashed (MD5/SHA-256) passwords—use salted adaptive KDFs (`bcrypt`, `Argon2`, `scrypt`).',
          'JWT payload is only Base64Url-encoded and readable by anyone; never place secrets/passwords inside JWT claims.',
          'Node.js handles high I/O concurrency via libuv event loop, but heavy CPU work blocks the event loop unless offloaded to worker threads.',
        ],
        advancedConcepts: [
          'Cookie security flags: `HttpOnly` (blocks JS `document.cookie` access against XSS), `Secure` (HTTPS only), `SameSite=Lax/Strict` (mitigates CSRF).',
        ],
        practicalExample: {
          title: 'Session vs JWT Revocation Trade-off',
          description: 'Logging out a compromised session is trivial on server-side session stores (delete row), whereas stateless JWTs remain valid until expiry unless blocklisted.',
        },
        formulasAndDetails: [
          'JWT Structure: Base64Url(Header) . Base64Url(Payload) . Signature',
        ],
        commonMisconceptions: [
          'Thinking JWT payloads are encrypted and hidden from the client.',
        ],
        examKeyPoints: [
          'Know `HttpOnly` (defends XSS token theft), `SameSite` (defends CSRF), and that JWT is signed (integrity), NOT encrypted (confidentiality).',
        ],
        studyOrder: {
          studyFirst: 'Stateful Sessions vs Stateless JWTs and Cookie flags',
          dependencies: 'Connects Backend Fundamentals to Web Security',
          memorize: 'HttpOnly, Secure, SameSite flags; JWT 3 parts; bcrypt/Argon2',
          understandPractically: 'Tracing login -> token issue -> Bearer authorization header',
          frequentlyConfused: 'Authentication (who you are) vs Authorization (what you can access); Encoding vs Encryption',
          numericalPractice: 'Token expiry TTL and refresh flow timing',
        },
      },
      resources: [
        ytSearch('web10-v1', SID, 'web-10', 'Sessions vs JWT & Cookie Security Flags', 'ByteByteGo', 'Intermediate', 'session vs JWT authentication HttpOnly SameSite cookies'),
        docLink('web10-d1', SID, 'web-10', 'Using HTTP Cookies', 'MDN Web Docs', 'Intermediate', 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Cookies'),
      ],
    },
    {
      id: 'web-11',
      subjectId: SID,
      order: 11,
      title: 'Databases for Web Applications',
      subtopics: ['SQL vs NoSQL Integration', 'Connection Pooling & ORMs', 'N+1 Query Problem', 'Parameterized Queries'],
      studyContent: {
        summary:
          'Web backends integrate relational and document databases efficiently using connection pools, eager joins/batching to prevent N+1 queries, and parameterized bindings.',
        definitions: [
          { term: 'N+1 Query Problem', definition: 'Fetching N parent rows in 1 query and firing N separate queries inside a loop for child records, degrading latency severely.' },
          { term: 'Connection Pool', definition: 'Reusable cache of pre-established database TCP connections shared across concurrent web requests.' },
        ],
        coreConcepts: [
          'Fix N+1 queries with SQL `JOIN`, `WHERE id IN (...)` batching, or ORM eager loading.',
          'Always use parameterized queries / prepared statements (`$1`, `?`), never string concatenation (`"SELECT ... " + req.body.email`).',
          'Choose SQL for strict ACID multi-entity transactions; NoSQL for flexible schema / horizontal sharding.',
        ],
        advancedConcepts: [
          'Cursor-based pagination (`WHERE id > last_seen_id LIMIT 20`) stays O(log n) at deep pages unlike `OFFSET 100000` which scans and discards 100k rows.',
        ],
        practicalExample: {
          title: 'Fixing N+1 Query',
          description: 'Instead of running 1 query for 50 posts + 50 queries for each author, run 1 `JOIN` or 2 queries (`posts` + `WHERE id IN (...)`).',
        },
        formulasAndDetails: [
          'N+1 queries = 1 + N round-trips vs Batched/JOIN = 1 or 2 round-trips',
        ],
        commonMisconceptions: [
          'Opening and closing a fresh TCP DB connection inside every HTTP handler.',
        ],
        examKeyPoints: [
          'Identify N+1 query patterns and parameterized query injection defense.',
        ],
        studyOrder: {
          studyFirst: 'Connection pooling, N+1 queries, and parameterized queries',
          dependencies: 'Bridges Web Backend and Databases',
          memorize: 'N+1 fix = JOIN or IN batching; Parameterized queries stop SQLi',
          understandPractically: 'Spotting N+1 loops in backend API controllers',
          frequentlyConfused: 'ORM lazy loading vs eager loading',
          numericalPractice: 'Total DB round-trips with vs without N+1',
        },
      },
      resources: [
        ytSearch('web11-v1', SID, 'web-11', 'N+1 Query Problem & Connection Pooling', 'ByteByteGo', 'Intermediate', 'N+1 query problem database connection pooling'),
        docLink('web11-d1', SID, 'web-11', 'SQL Injection Prevention Cheat Sheet', 'OWASP', 'Intermediate', 'https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html'),
      ],
    },
    {
      id: 'web-12',
      subjectId: SID,
      order: 12,
      title: 'Web Security',
      subtopics: ['Same-Origin Policy & CORS', 'XSS (Stored, Reflected, DOM)', 'CSRF Attacks & Defenses', 'SQL Injection & Clickjacking'],
      studyContent: {
        summary:
          'Web security protects browsers and servers from Cross-Site Scripting (XSS), Cross-Site Request Forgery (CSRF), SQL Injection, and unauthorized cross-origin reads.',
        definitions: [
          { term: 'XSS (Cross-Site Scripting)', definition: 'Injecting malicious JavaScript into pages viewed by other users (Stored, Reflected, or DOM-based).' },
          { term: 'CSRF (Cross-Site Request Forgery)', definition: 'Tricking an authenticated user’s browser into sending unintended state-changing requests accompanied automatically by session cookies.' },
          { term: 'CORS', definition: 'Cross-Origin Resource Sharing: HTTP server headers (`Access-Control-Allow-Origin`) selectively relaxing the browser’s Same-Origin Policy.' },
        ],
        coreConcepts: [
          'Same Origin = identical Scheme (https) + Host (example.com) + Port (443). CORS is enforced by the BROWSER (not curl/Postman!).',
          'Prevent XSS: contextual output encoding/escaping, avoid `innerHTML` with untrusted data (use `textContent`), Content Security Policy (CSP), and `HttpOnly` cookies.',
          'Prevent CSRF: anti-CSRF synchronizer tokens + `SameSite=Lax` or `Strict` cookies.',
          'Prevent SQLi: Prepared Statements / Parameterized Queries.',
        ],
        advancedConcepts: [
          'Preflight `OPTIONS` requests trigger automatically before non-simple cross-origin requests (e.g., `Content-Type: application/json`, custom `Authorization` header, `PUT`/`DELETE`).',
        ],
        practicalExample: {
          title: 'Origin Equality Check',
          description: '`https://app.edu:443` and `http://app.edu:80` are DIFFERENT origins (scheme & port differ).',
        },
        formulasAndDetails: [
          'Origin = (Protocol/Scheme, Host/Domain, Port)',
          'XSS fix = Output escaping + CSP | CSRF fix = CSRF Token + SameSite | SQLi fix = Parameterized Queries',
        ],
        comparisonTable: {
          title: 'Top Web Vulnerabilities & Primary Defenses',
          headers: ['Attack', 'Root Cause', 'Primary Defense'],
          rows: [
            ['XSS', 'Unescaped untrusted input executed as JS', 'Contextual escaping, textContent, CSP, HttpOnly'],
            ['CSRF', 'Ambient browser cookies sent on forged cross-site request', 'CSRF tokens, SameSite=Lax/Strict'],
            ['SQL Injection', 'String-concatenated SQL query with user input', 'Parameterized queries / Prepared statements'],
          ],
        },
        commonMisconceptions: [
          'Thinking CORS protects the server from curl/scripts (CORS only restricts browser JS reads!) or that `HttpOnly` alone prevents XSS execution (`HttpOnly` protects cookies from theft, not script execution!).',
        ],
        examKeyPoints: [
          'Know exact Origin definition, XSS vs CSRF vs SQLi defenses, and when CORS preflight OPTIONS fires.',
        ],
        studyOrder: {
          studyFirst: 'Same-Origin Policy, CORS, XSS, CSRF, SQLi',
          dependencies: 'Connects directly to Cyber Security Web App Security',
          memorize: 'Origin = scheme+host+port; XSS/CSRF/SQLi defense matrix',
          understandPractically: 'Identifying vulnerable `innerHTML` and SQL concatenation code',
          frequentlyConfused: 'XSS (malicious JS in victim origin) vs CSRF (forged cross-origin request with victim cookie)',
          numericalPractice: 'Evaluating pairs of URLs for Same-Origin match',
        },
      },
      resources: [
        ytSearch('web12-v1', SID, 'web-12', 'CORS, XSS, CSRF & SQL Injection Explained', 'freeCodeCamp', 'Intermediate', 'CORS XSS CSRF SQL injection explained web security'),
        docLink('web12-d1', SID, 'web-12', 'Same-Origin Policy & CORS', 'MDN Web Docs', 'Intermediate', 'https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS'),
      ],
    },
    {
      id: 'web-13',
      subjectId: SID,
      order: 13,
      title: 'Web Performance and Optimization',
      subtopics: ['Core Web Vitals (LCP, INP, CLS)', 'Caching (Cache-Control, ETag, CDN)', 'Code Splitting & Lazy Loading', 'Compression (Gzip, Brotli) & Asset Optimization'],
      studyContent: {
        summary:
          'Web performance engineering minimizes page-load latency and layout instability using HTTP caching, CDNs, compression, bundle splitting, and Core Web Vitals optimization.',
        definitions: [
          { term: 'Core Web Vitals', definition: 'LCP (Largest Contentful Paint <= 2.5s), INP (Interaction to Next Paint <= 200ms), CLS (Cumulative Layout Shift <= 0.1).' },
          { term: 'ETag', definition: 'Entity tag hash enabling conditional HTTP GET (`If-None-Match`) returning lightweight `304 Not Modified`.' },
        ],
        coreConcepts: [
          '`<script defer>` downloads in parallel and executes in document order after HTML parsing; `<script async>` executes immediately once downloaded (order not guaranteed).',
          'Serve static content-hashed bundles with `Cache-Control: public, max-age=31536000, immutable` via edge CDNs.',
          'Always set explicit `width`/`height` or `aspect-ratio` on images/ads to prevent CLS layout jumps.',
        ],
        advancedConcepts: [
          'Debouncing delays execution until quiet period after rapid input (search box); Throttling caps execution to at most once per interval (scroll handler).',
        ],
        practicalExample: {
          title: 'Async vs Defer Script Loading',
          description: 'Use `defer` for scripts needing full DOM or strict order; use `async` for independent analytics scripts.',
        },
        formulasAndDetails: [
          'LCP <= 2.5s | INP <= 200ms | CLS <= 0.1',
        ],
        commonMisconceptions: [
          'Confusing `async` and `defer` execution timing, or omitting image dimensions causing CLS spikes.',
        ],
        examKeyPoints: [
          'Know LCP/INP/CLS meanings, `async` vs `defer`, `304 Not Modified` with ETag, and Debounce vs Throttle.',
        ],
        studyOrder: {
          studyFirst: 'Core Web Vitals, HTTP caching, and script async/defer',
          dependencies: 'Follows Critical Rendering Path and JS',
          memorize: 'LCP/INP/CLS definitions; async vs defer; 304 ETag flow',
          understandPractically: 'Choosing debounce vs throttle for UI events',
          frequentlyConfused: 'Debounce vs Throttle; async vs defer',
          numericalPractice: 'Payload reduction via compression and cache hit savings',
        },
      },
      resources: [
        ytSearch('web13-v1', SID, 'web-13', 'Web Performance, Caching & Core Web Vitals', 'Chrome for Developers', 'Intermediate', 'Core Web Vitals LCP CLS INP HTTP caching ETag'),
        docLink('web13-d1', SID, 'web-13', 'HTTP Caching Guide', 'MDN Web Docs', 'Intermediate', 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Caching'),
      ],
    },
    {
      id: 'web-14',
      subjectId: SID,
      order: 14,
      title: 'Web Testing and Debugging',
      subtopics: ['Browser DevTools (Network, Console, Performance)', 'Unit, Integration & E2E Testing', 'API Testing & Mocking', 'Accessibility & Lighthouse Audits'],
      studyContent: {
        summary:
          'Web testing verifies frontend components, API contracts, and full end-to-end user journeys alongside DevTools diagnostics.',
        definitions: [
          { term: 'E2E Testing', definition: 'Automated headless browser testing (Playwright/Cypress) simulating real clicks, navigation, and backend responses.' },
        ],
        coreConcepts: [
          'Testing Pyramid: many fast Unit tests -> Integration/API tests -> fewer critical-path E2E browser tests.',
          'DevTools Network tab diagnoses CORS preflights, status codes, waterfall blocking, and payload sizes.',
        ],
        advancedConcepts: [
          'Contract testing and MSW (Mock Service Worker) isolate frontend tests from flaky network dependencies.',
        ],
        practicalExample: {
          title: 'Diagnosing Failed CORS in DevTools',
          description: 'Network tab shows preflight `OPTIONS` returning 403 or missing `Access-Control-Allow-Origin` before the actual `POST` is blocked.',
        },
        formulasAndDetails: [
          'Testing Pyramid base -> apex: Unit -> Integration -> E2E',
        ],
        commonMisconceptions: [
          'Testing implementation internals (private state variables) instead of user-visible DOM behavior.',
        ],
        examKeyPoints: [
          'Know Unit vs Integration vs E2E tradeoffs and DevTools Network/Performance inspection.',
        ],
        studyOrder: {
          studyFirst: 'Testing pyramid and DevTools Network diagnostics',
          dependencies: 'Applies SE Testing to Web Apps',
          memorize: 'Testing pyramid order and Playwright/Cypress E2E role',
          understandPractically: 'Tracing API status failures in Network waterfall',
          frequentlyConfused: 'Component integration test vs Full browser E2E test',
          numericalPractice: 'Waterfall critical-path timing analysis',
        },
      },
      resources: [
        ytSearch('web14-v1', SID, 'web-14', 'Web Testing & Chrome DevTools Mastery', 'freeCodeCamp', 'Beginner', 'Chrome DevTools network performance debugging E2E testing'),
        docLink('web14-d1', SID, 'web-14', 'Cross-Browser & Web Testing', 'MDN Web Docs', 'Beginner', 'https://developer.mozilla.org/en-US/docs/Learn/Tools_and_testing/Cross_browser_testing'),
      ],
    },
    {
      id: 'web-15',
      subjectId: SID,
      order: 15,
      title: 'Deployment and Hosting',
      subtopics: ['Static Hosting vs PaaS vs Containers', 'Reverse Proxies (Nginx) & TLS Termination', 'Environment Variables & Secrets', 'DNS Records (A, AAAA, CNAME, TXT)'],
      studyContent: {
        summary:
          'Production deployment serves static bundles via CDNs, terminates HTTPS at reverse proxies, configures DNS records, and isolates secrets in runtime environment variables.',
        definitions: [
          { term: 'Reverse Proxy', definition: 'Server (e.g., Nginx) sitting in front of application servers to handle TLS termination, load balancing, caching, and compression.' },
          { term: 'DNS A vs CNAME Record', definition: 'A maps domain to IPv4 address; AAAA maps to IPv6; CNAME aliases one domain name to another canonical domain.' },
        ],
        coreConcepts: [
          'Never commit `.env` secrets to Git; configure secrets via platform environment variables.',
          'SPA routing on static hosts requires fallback rewrite to `index.html` so deep links do not 404.',
          'Containerizing apps with Docker ensures dev-prod parity.',
        ],
        advancedConcepts: [
          'Zero-downtime health checks (`/healthz`) ensure load balancers only route traffic to ready instances.',
        ],
        practicalExample: {
          title: 'Why SPA Direct URL Refresh 404s Without Rewrite',
          description: 'Refreshing `/dashboard` sends a GET to Nginx; without `try_files $uri /index.html;`, the server looks for a missing `/dashboard` file.',
        },
        formulasAndDetails: [
          'DNS: A -> IPv4 | AAAA -> IPv6 | CNAME -> Domain alias | MX -> Mail | TXT -> Verification/SPF',
        ],
        commonMisconceptions: [
          'Thinking `VITE_*` client environment variables stay secret (anything bundled into frontend JS is visible to every browser user!).',
        ],
        examKeyPoints: [
          'Memorize DNS record types (A, AAAA, CNAME, MX, TXT) and Reverse Proxy vs Forward Proxy.',
        ],
        studyOrder: {
          studyFirst: 'DNS record types, Reverse Proxy, and Env Security',
          dependencies: 'Connects to Cloud Computing & Networks',
          memorize: 'A/AAAA/CNAME/MX/TXT; client vs server env vars',
          understandPractically: 'Configuring reverse proxy + SPA fallback routing',
          frequentlyConfused: 'Forward Proxy (acts for client) vs Reverse Proxy (acts for server)',
          numericalPractice: 'TTL cache propagation windows',
        },
      },
      resources: [
        ytSearch('web15-v1', SID, 'web-15', 'Reverse Proxy, DNS Records & Deployment', 'ByteByteGo', 'Intermediate', 'reverse proxy nginx DNS A CNAME record deployment'),
        docLink('web15-d1', SID, 'web-15', 'Deploying Web Applications', 'MDN Web Docs', 'Beginner', 'https://developer.mozilla.org/en-US/docs/Learn/Getting_started_with_the_web/Publishing_your_website'),
      ],
    },
    {
      id: 'web-16',
      subjectId: SID,
      order: 16,
      title: 'Web APIs and Integration',
      subtopics: ['Fetch API & Error Handling', 'WebSockets vs SSE vs Polling', 'Browser Storage (localStorage, sessionStorage, IndexedDB)', 'OAuth 2.0 Flows Overview'],
      studyContent: {
        summary:
          'Modern web apps integrate browser APIs (`fetch`, storage, WebSockets) and third-party APIs via OAuth 2.0.',
        definitions: [
          { term: 'WebSockets vs SSE', definition: 'WebSockets provide full-duplex bidirectional communication over a persistent TCP upgrade; Server-Sent Events (SSE) provide unidirectional server-to-client HTTP streaming.' },
        ],
        coreConcepts: [
          'CRITICAL `fetch()` gotcha: `fetch()` does NOT reject on HTTP 404 or 500 errors! It only rejects on network failure—you MUST check `if (!response.ok) throw ...`.',
          'Browser Storage: `localStorage` (~5MB, persists across tabs/restarts, synchronous), `sessionStorage` (tab-scoped), `IndexedDB` (async large structured storage).',
          'OAuth 2.0 delegates authorization using short-lived access tokens without sharing user passwords with third parties.',
        ],
        advancedConcepts: [
          'AbortController cancels stale in-flight `fetch` requests to prevent race conditions during rapid typing.',
        ],
        practicalExample: {
          title: 'Correct fetch() Error Checking',
          description: 'Checking `res.ok` catches 4xx/5xx responses properly.',
          code: `const res = await fetch("/api/data");\nif (!res.ok) throw new Error(\`HTTP \${res.status}\`);\nconst data = await res.json();`,
          language: 'javascript',
        },
        formulasAndDetails: [
          'Real-time options: Short Polling < Long Polling < SSE (1-way) < WebSockets (2-way full-duplex)',
        ],
        commonMisconceptions: [
          'Assuming `fetch().catch()` triggers on HTTP 404/500 responses.',
        ],
        examKeyPoints: [
          'Remember `fetch()` HTTP 404/500 behavior, WebSockets vs SSE, and `localStorage` vs `sessionStorage` vs cookies.',
        ],
        studyOrder: {
          studyFirst: 'fetch() error semantics, browser storage comparison, and WebSockets/SSE',
          dependencies: 'Extends JS Promises to real APIs',
          memorize: 'fetch() resolves on 404/500 (check res.ok); localStorage vs sessionStorage',
          understandPractically: 'Choosing between SSE, WebSockets, and polling',
          frequentlyConfused: 'SSE (unidirectional HTTP) vs WebSockets (bidirectional ws://)',
          numericalPractice: 'Polling overhead vs persistent WebSocket connections',
        },
      },
      resources: [
        ytSearch('web16-v1', SID, 'web-16', 'Fetch API, WebSockets, SSE & Browser Storage', 'freeCodeCamp', 'Intermediate', 'JavaScript fetch API error handling WebSockets SSE localStorage'),
        docLink('web16-d1', SID, 'web-16', 'Using the Fetch API', 'MDN Web Docs', 'Intermediate', 'https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch'),
      ],
    },
    {
      id: 'web-17',
      subjectId: SID,
      order: 17,
      title: 'Modern Web Development Practices',
      subtopics: ['TypeScript Type Safety', 'PWAs & Service Workers', 'SEO & Structured Metadata', 'State Management & Monorepos'],
      studyContent: {
        summary:
          'Modern web engineering leverages TypeScript static type checking, Progressive Web App offline caching, semantic SEO, and scalable state architectures.',
        definitions: [
          { term: 'Service Worker', definition: 'Background browser worker script intercepting network requests for offline caching, push notifications, and PWA installability.' },
        ],
        coreConcepts: [
          'TypeScript catches null/undefined and API shape mismatches at compile time before shipping JS bundles.',
          'PWA core requirements: HTTPS, Web App Manifest (`manifest.json`), and registered Service Worker.',
          'SEO fundamentals: semantic headings, unique `<title>`/`<meta description>`, OpenGraph tags, fast Core Web Vitals, and SSR/prerendering.',
        ],
        advancedConcepts: [
          'Separating server-cache state (SWR/React Query) from ephemeral UI state reduces redundant client state boilerplate.',
        ],
        practicalExample: {
          title: 'TypeScript Narrowing',
          description: 'Discriminated unions (`type State = { status: "loading" } | { status: "error"; msg: string }`) eliminate impossible UI states.',
        },
        formulasAndDetails: [
          'PWA = HTTPS + manifest.json + Service Worker',
        ],
        commonMisconceptions: [
          'Thinking TypeScript runs type checks at runtime in the browser (types are erased during compilation to JS!).',
        ],
        examKeyPoints: [
          'Know TypeScript compile-time erasure and the 3 pillars of a PWA.',
        ],
        studyOrder: {
          studyFirst: 'TypeScript static checking and PWA architecture',
          dependencies: 'Synthesizes modern Frontend & Backend Web practices',
          memorize: 'TS types erase at runtime; PWA = HTTPS + Manifest + Service Worker',
          understandPractically: 'Modelling UI state with discriminated unions',
          frequentlyConfused: 'Web Worker (CPU offload) vs Service Worker (network proxy/offline cache)',
          numericalPractice: 'Cache-first vs Network-first latency impact',
        },
      },
      resources: [
        ytSearch('web17-v1', SID, 'web-17', 'TypeScript & Progressive Web Apps (PWA)', 'Programming with Mosh', 'Intermediate', 'TypeScript fundamentals PWA service worker'),
        docLink('web17-d1', SID, 'web-17', 'Progressive Web Apps Guide', 'MDN Web Docs', 'Intermediate', 'https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps'),
      ],
    },
  ],
};
