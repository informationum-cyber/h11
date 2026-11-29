import type { PMPQuestion } from './pmp-quiz-types'

const AGILE = 'Agile Frameworks/Methodologies'
const FUNDAMENTALS = 'Project Management Fundamentals and Core Concepts'
const PREDICTIVE = 'Predictive, Plan-Based Methodologies'

export const brettPracticeQuestions: PMPQuestion[] = [
  // --- Agile weak-area focus (25 questions) ---
  {
    id: 1,
    domain: AGILE,
    topic: 'Agile artifacts',
    prompt:
      "A Scrum team wants a single artifact that shows the ordered list of everything that might be needed in the product, maintained by the Product Owner. Which artifact is this?",
    options: [
      { key: 'a', text: 'Product backlog' },
      { key: 'b', text: 'Sprint backlog' },
      { key: 'c', text: 'Burndown chart' },
      { key: 'd', text: 'Definition of Done' },
    ],
    correct: 'a',
    explanation:
      'The product backlog is the single, ordered source of everything that might be needed in the product, ordered and refined by the Product Owner.',
  },
  {
    id: 2,
    domain: AGILE,
    topic: 'Agile artifacts',
    prompt:
      'During sprint planning, the team pulls a subset of backlog items and breaks them into a plan for delivering the sprint goal. What do they create?',
    options: [
      { key: 'a', text: 'Release plan' },
      { key: 'b', text: 'Product roadmap' },
      { key: 'c', text: 'Risk register' },
      { key: 'd', text: 'Sprint backlog' },
    ],
    correct: 'd',
    explanation: 'The sprint backlog is the set of items pulled for the sprint, plus the plan for delivering them.',
  },
  {
    id: 3,
    domain: AGILE,
    topic: 'Agile artifacts',
    prompt:
      'A team declares a user story finished only once it has passed every criterion on an agreed checklist (coded, tested, documented, deployed to staging). What artifact captures that checklist?',
    options: [
      { key: 'a', text: 'Acceptance criteria written specifically for that one story' },
      { key: 'b', text: 'Sprint backlog' },
      { key: 'c', text: 'Definition of Done' },
      { key: 'd', text: 'Product vision statement' },
    ],
    correct: 'c',
    explanation:
      "The Definition of Done is a shared checklist that applies across all stories, distinct from a single story's own acceptance criteria.",
  },
  {
    id: 4,
    domain: AGILE,
    topic: 'Kanban — WIP limits',
    prompt:
      "On a Kanban board, what do you call the cap limiting how many cards can sit in a column such as 'In Progress' at once?",
    options: [
      { key: 'a', text: 'Takt time' },
      { key: 'b', text: 'WIP (work-in-progress) limit' },
      { key: 'c', text: 'Lead time' },
      { key: 'd', text: 'Velocity cap' },
    ],
    correct: 'b',
    explanation:
      'A WIP limit caps how many items can be in a column at once, which surfaces bottlenecks and discourages multitasking.',
  },
  {
    id: 5,
    domain: AGILE,
    topic: 'Kanban — WIP limits',
    prompt:
      "A Kanban team notices cards are piling up in the 'Testing' column far beyond its stated capacity. What should the team do first?",
    options: [
      { key: 'a', text: 'Stop starting new work upstream and help clear Testing' },
      { key: 'b', text: 'Raise the WIP limit for Testing so the backlog clears faster' },
      { key: 'c', text: 'Ask the Product Owner to reprioritize the backlog' },
      { key: 'd', text: 'Switch to Scrum sprints to add structure' },
    ],
    correct: 'a',
    explanation:
      'A breached WIP limit signals a bottleneck. The team should stop pulling new work and swarm on clearing the stuck stage, not simply raise the limit.',
  },
  {
    id: 6,
    domain: AGILE,
    topic: 'Kanban — WIP limits',
    prompt: 'Which of these is a core practice of Kanban that Scrum does not require?',
    options: [
      { key: 'a', text: 'A product backlog' },
      { key: 'b', text: 'A daily stand-up' },
      { key: 'c', text: 'A retrospective' },
      { key: 'd', text: 'Continuous flow using explicit WIP limits' },
    ],
    correct: 'd',
    explanation:
      'Kanban manages work as continuous flow bounded by WIP limits, rather than in fixed-length sprints — Scrum has no such requirement.',
  },
  {
    id: 7,
    domain: AGILE,
    topic: 'Burn up / burn down charts',
    prompt:
      'A burndown chart is trending flat for several days even though the team reports being busy. What does this most likely indicate?',
    options: [
      { key: 'a', text: 'The team has pulled significantly ahead of the original plan' },
      { key: 'b', text: 'The sprint goal was already met several days early' },
      { key: 'c', text: "Completed work isn't being marked done, or scope keeps growing" },
      { key: 'd', text: 'The entire product backlog has been completed and emptied' },
    ],
    correct: 'c',
    explanation:
      'A flat line despite active work usually means finished items are not being marked done, or new scope is being added as fast as work is completed.',
  },
  {
    id: 8,
    domain: AGILE,
    topic: 'Burn up / burn down charts',
    prompt: 'Unlike a burndown chart, a burn-up chart adds a second line. What does that second line show?',
    options: [
      { key: 'a', text: "The team's velocity trend over the last 3 sprints" },
      { key: 'b', text: 'Total project scope, shown separately from work completed' },
      { key: 'c', text: 'The cumulative count of defects logged against the product each day' },
      { key: 'd', text: 'Budget spent so far compared with the budget originally planned' },
    ],
    correct: 'b',
    explanation:
      'A burn-up chart tracks two lines: total scope and work completed, so scope changes are visible separately from progress.',
  },
  {
    id: 9,
    domain: AGILE,
    topic: 'Burn up / burn down charts',
    prompt:
      'A sprint has 80 story points of remaining work at day 1 of a 10-day sprint. The team burns down evenly. On day 5, roughly how much work should remain for the team to be on track?',
    options: [
      { key: 'a', text: '40 points' },
      { key: 'b', text: '80 points' },
      { key: 'c', text: '64 points' },
      { key: 'd', text: '0 points' },
    ],
    correct: 'a',
    explanation: 'An even burndown clears half the remaining work by the halfway point of the sprint: 40 of 80 points.',
  },
  {
    id: 10,
    domain: AGILE,
    topic: 'Three roles of agile',
    prompt: "In Scrum, who is accountable for maximizing the value of the product resulting from the team's work?",
    options: [
      { key: 'a', text: 'Scrum Master' },
      { key: 'b', text: 'Development Team' },
      { key: 'c', text: 'Project sponsor' },
      { key: 'd', text: 'Product Owner' },
    ],
    correct: 'd',
    explanation: "The Product Owner is accountable for maximizing the value of the product and the team's work.",
  },
  {
    id: 11,
    domain: AGILE,
    topic: 'Three roles of agile',
    prompt:
      "Who on a Scrum team is responsible for removing impediments and coaching the team on agile practices, rather than directing the team's day-to-day work?",
    options: [
      { key: 'a', text: 'Product Owner' },
      { key: 'b', text: 'Functional manager' },
      { key: 'c', text: 'Scrum Master' },
      { key: 'd', text: 'Business analyst' },
    ],
    correct: 'c',
    explanation: 'The Scrum Master coaches the team, facilitates events, and removes impediments without directing the work.',
  },
  {
    id: 12,
    domain: AGILE,
    topic: 'Three roles of agile',
    prompt:
      "A cross-functional group that self-organizes to turn backlog items into a done increment each sprint, without needing a single 'lead' to assign tasks, is called the:",
    options: [
      { key: 'a', text: 'Steering committee' },
      { key: 'b', text: 'Development team' },
      { key: 'c', text: 'Change control board' },
      { key: 'd', text: 'PMO' },
    ],
    correct: 'b',
    explanation: 'The development team is the self-organizing, cross-functional group that delivers a done increment each sprint.',
  },
  {
    id: 13,
    domain: AGILE,
    topic: 'Work item age',
    prompt: "'Work item age' on a Kanban board measures:",
    options: [
      { key: 'a', text: "Time elapsed since a card entered 'in progress' without reaching done" },
      { key: 'b', text: 'The total number of story points assigned to that particular card' },
      { key: 'c', text: 'How long a card waited in the backlog before anyone pulled it onto the board' },
      { key: 'd', text: 'The number of separate times that a card has been reopened after being closed' },
    ],
    correct: 'a',
    explanation:
      'Work item age tracks how long an item has been in progress without reaching done — not its size, backlog wait time, or reopen count.',
  },
  {
    id: 14,
    domain: AGILE,
    topic: 'Work item age',
    prompt:
      "A team reviews work item age during their daily stand-up and notices one card has been 'In Progress' for 12 days while similar cards usually take 3. What should the team do?",
    options: [
      { key: 'a', text: 'Ignore it, it will finish eventually' },
      { key: 'b', text: 'Remove the card from the board so it stops skewing metrics' },
      { key: 'c', text: 'Increase the WIP limit to start more new work' },
      { key: 'd', text: 'Investigate why the item is stuck and swarm to unblock it' },
    ],
    correct: 'd',
    explanation: 'An aging outlier is a signal to investigate the blocker and swarm, not to hide it or start more work.',
  },
  {
    id: 15,
    domain: AGILE,
    topic: 'MoSCoW',
    prompt: "In MoSCoW prioritization, a requirement labeled 'Must have' means:",
    options: [
      { key: 'a', text: 'It would be nice to include if time allows' },
      { key: 'b', text: 'It is explicitly out of scope for this release' },
      { key: 'c', text: 'It is required for this delivery to count as a success' },
      { key: 'd', text: 'It can be deferred to any future release without discussion' },
    ],
    correct: 'c',
    explanation: "'Must have' items are mandatory — the delivery is not considered successful without them.",
  },
  {
    id: 16,
    domain: AGILE,
    topic: 'MoSCoW',
    prompt: "A stakeholder insists a feature is a 'Should have' and not a 'Must have.' What does this tell the team?",
    options: [
      { key: 'a', text: 'The feature is not important and should be removed from the backlog entirely' },
      { key: 'b', text: 'The feature matters, but the release can still succeed without it' },
      { key: 'c', text: 'The feature must ship in the very next sprint regardless of capacity' },
      { key: 'd', text: 'The feature requires executive sign-off before anyone can work on it' },
    ],
    correct: 'b',
    explanation: "'Should have' items are important but, unlike 'Must have' items, are not mandatory for success.",
  },
  {
    id: 17,
    domain: AGILE,
    topic: 'MoSCoW',
    prompt: 'MoSCoW is most useful for:',
    options: [
      { key: 'a', text: 'Negotiating scope priority with stakeholders' },
      { key: 'b', text: 'Estimating how many story points a team can complete per sprint' },
      { key: 'c', text: 'Calculating the variance between planned and actual schedule performance' },
      { key: 'd', text: "Measuring how much work a team's velocity trend predicts" },
    ],
    correct: 'a',
    explanation: 'MoSCoW is a prioritization technique for negotiating and communicating relative scope priority, not an estimating or metrics tool.',
  },
  {
    id: 18,
    domain: AGILE,
    topic: 'Kano model',
    prompt:
      'The Kano model sorts features by how they affect customer satisfaction. A feature customers simply expect to be present, such that its absence causes dissatisfaction but its presence barely raises satisfaction, is called a:',
    options: [
      { key: 'a', text: 'Delighter (exciter)' },
      { key: 'b', text: 'Performance need' },
      { key: 'c', text: 'Indifferent attribute' },
      { key: 'd', text: 'Basic (must-be) need' },
    ],
    correct: 'd',
    explanation: 'A basic (must-be) need is expected; its absence dissatisfies, but its presence only barely satisfies.',
  },
  {
    id: 19,
    domain: AGILE,
    topic: 'Kano model',
    prompt:
      "An unexpected feature that delights customers when present, but whose absence they don't particularly notice or complain about, is best described in the Kano model as a:",
    options: [
      { key: 'a', text: 'Must-be need' },
      { key: 'b', text: 'Performance need' },
      { key: 'c', text: 'Delighter (exciter)' },
      { key: 'd', text: 'Reverse feature' },
    ],
    correct: 'c',
    explanation: 'Delighters (exciters) are unexpected features that boost satisfaction when present but are not missed when absent.',
  },
  {
    id: 20,
    domain: AGILE,
    topic: 'Kano model',
    prompt: 'Why do agile teams use the Kano model when ordering the backlog?',
    options: [
      { key: 'a', text: 'To calculate exactly how much velocity the team will have next sprint' },
      { key: 'b', text: 'To separate must-have features from ones that could truly delight customers' },
      { key: 'c', text: "To determine which activities form the project's critical path" },
      { key: 'd', text: 'To decide how many work-in-progress limits the Kanban board should use' },
    ],
    correct: 'b',
    explanation: 'The Kano model helps distinguish baseline/expected features from ones that could meaningfully delight customers, informing prioritization.',
  },
  {
    id: 21,
    domain: AGILE,
    topic: 'XP basics',
    prompt: 'Extreme Programming (XP) promotes pair programming primarily to:',
    options: [
      { key: 'a', text: 'Improve code quality and spread knowledge through continuous review' },
      { key: 'b', text: "Allow one developer to formally supervise the other's attendance each day" },
      { key: 'c', text: 'Reduce the total number of developers a project needs to employ' },
      { key: 'd', text: 'Eliminate any need for the team to write automated tests' },
    ],
    correct: 'a',
    explanation: 'Pair programming has two developers review each other\'s work continuously, improving quality and spreading knowledge.',
  },
  {
    id: 22,
    domain: AGILE,
    topic: 'XP basics',
    prompt: 'Which of these is a core XP practice aimed at keeping the codebase always in a releasable state?',
    options: [
      { key: 'a', text: 'Big design up front' },
      { key: 'b', text: 'Annual release planning' },
      { key: 'c', text: 'Fixed-price contracting' },
      { key: 'd', text: 'Continuous integration' },
    ],
    correct: 'd',
    explanation: 'Continuous integration merges and tests code frequently, keeping the codebase in a releasable state rather than accumulating untested changes.',
  },
  {
    id: 23,
    domain: AGILE,
    topic: 'SAFe basics',
    prompt: 'In SAFe (Scaled Agile Framework), a Program Increment (PI) is best described as:',
    options: [
      { key: 'a', text: "A single developer's personal daily task list and schedule" },
      { key: 'b', text: 'The total budget allocated to one project for its entire lifecycle' },
      { key: 'c', text: 'An 8-12 week timebox where multiple teams on a train plan and deliver together' },
      { key: 'd', text: "The acceptance criteria written for a single user story" },
    ],
    correct: 'c',
    explanation: 'A Program Increment is a timebox, typically 8-12 weeks, in which an Agile Release Train plans, delivers, and inspects together.',
  },
  {
    id: 24,
    domain: AGILE,
    topic: 'SAFe basics',
    prompt: "SAFe's 'Agile Release Train' refers to:",
    options: [
      { key: 'a', text: 'A literal fixed shipping schedule used for physical hardware releases' },
      { key: 'b', text: 'Several Agile teams and stakeholders delivering together on a shared cadence' },
      { key: 'c', text: 'The automated CI/CD pipeline a team uses to deploy its code' },
      { key: 'd', text: "A single Scrum team's own sprint backlog of committed work" },
    ],
    correct: 'b',
    explanation: 'An Agile Release Train is a team of Agile teams, plus other stakeholders, that plans and delivers together on a regular cadence.',
  },
  {
    id: 25,
    domain: AGILE,
    topic: 'Kanban — flow metrics',
    prompt:
      "A Kanban team's lead time has been creeping upward even though no single work-item-age outlier stands out, and WIP limits are being respected. Which action best fits Kanban's emphasis on managing flow?",
    options: [
      { key: 'a', text: "Check the cumulative flow diagram for the stage that's piling up, then fix its capacity" },
      { key: 'b', text: 'Add an entirely new column to the board and assign one dedicated person to it' },
      { key: 'c', text: 'Ask leadership to approve team overtime so that cards move through faster' },
      { key: 'd', text: 'Simply abandon the WIP limits entirely so work no longer has to queue' },
    ],
    correct: 'a',
    explanation:
      'A cumulative flow diagram is the right diagnostic for a flow problem that work-item age alone does not explain — it shows which stage is accumulating items.',
  },

  // --- Other topics (25 questions) ---
  {
    id: 26,
    domain: FUNDAMENTALS,
    topic: 'Project vs. operations',
    prompt:
      'A factory produces the same model of car every day using a repeatable process. This ongoing, repetitive work is best classified as:',
    options: [
      { key: 'a', text: 'A project, because it creates a unique product' },
      { key: 'b', text: "A program, because it's a group of related projects" },
      { key: 'c', text: "An operation, because it's ongoing and repetitive" },
      { key: 'd', text: 'A portfolio, because it includes multiple initiatives' },
    ],
    correct: 'c',
    explanation: 'Repeatable, ongoing work that produces the same output is an operation, not a project, program, or portfolio.',
  },
  {
    id: 27,
    domain: FUNDAMENTALS,
    topic: 'Project charter',
    prompt:
      'Which document formally authorizes a project to exist and gives the project manager authority to apply organizational resources to it?',
    options: [
      { key: 'a', text: 'Project charter' },
      { key: 'b', text: 'Business case' },
      { key: 'c', text: 'Stakeholder register' },
      { key: 'd', text: 'Scope statement' },
    ],
    correct: 'a',
    explanation: 'The project charter formally authorizes the project and grants the project manager authority over resources.',
  },
  {
    id: 28,
    domain: FUNDAMENTALS,
    topic: 'Servant leadership',
    prompt:
      "A project manager spends most of their time removing obstacles for the team, coaching individuals, and shielding the team from unnecessary interruptions rather than directing their work. This style is best described as:",
    options: [
      { key: 'a', text: 'Autocratic leadership' },
      { key: 'b', text: 'Laissez-faire leadership' },
      { key: 'c', text: 'Transactional leadership' },
      { key: 'd', text: 'Servant leadership' },
    ],
    correct: 'd',
    explanation: 'Servant leadership prioritizes removing obstacles and supporting the team over directing their work.',
  },
  {
    id: 29,
    domain: FUNDAMENTALS,
    topic: 'Stakeholder register',
    prompt:
      'A document that lists identified project stakeholders along with their assessment information, such as their interest, influence, and expectations, is the:',
    options: [
      { key: 'a', text: 'RACI chart' },
      { key: 'b', text: 'Stakeholder register' },
      { key: 'c', text: 'Communications management plan' },
      { key: 'd', text: 'Risk register' },
    ],
    correct: 'b',
    explanation: 'The stakeholder register lists identified stakeholders along with their assessment information.',
  },
  {
    id: 30,
    domain: FUNDAMENTALS,
    topic: 'Organizational structures',
    prompt: 'In a weak matrix organization, who typically holds the most authority over project resources?',
    options: [
      { key: 'a', text: 'The project manager' },
      { key: 'b', text: 'The project sponsor' },
      { key: 'c', text: 'The functional manager' },
      { key: 'd', text: 'The steering committee' },
    ],
    correct: 'c',
    explanation: 'In a weak matrix, the functional manager retains most authority over resources; the project manager role is more of a coordinator.',
  },
  {
    id: 31,
    domain: FUNDAMENTALS,
    topic: 'Organizational structures',
    prompt: 'In a projectized organization, team members are generally:',
    options: [
      { key: 'a', text: 'Co-located and dedicated full-time to the project' },
      { key: 'b', text: 'Split 50/50 between functional work and project work' },
      { key: 'c', text: "Entirely outside the project manager's authority" },
      { key: 'd', text: 'Managed exclusively by a functional manager who assigns their daily tasks' },
    ],
    correct: 'a',
    explanation: 'Projectized organizations dedicate team members full-time to projects, with the project manager holding most of the authority.',
  },
  {
    id: 32,
    domain: FUNDAMENTALS,
    topic: 'Project life cycle',
    prompt: "Which best describes the typical shape of a project's cost and staffing levels over its life cycle?",
    options: [
      { key: 'a', text: 'High at the start, then dropping steadily to zero by the midpoint' },
      { key: 'b', text: 'Flat and constant from initiation through closure' },
      { key: 'c', text: 'Highest at closing, when all deliverables are finalized at once' },
      { key: 'd', text: 'Low at the start, peaking during execution, then tapering near closure' },
    ],
    correct: 'd',
    explanation: 'Cost and staffing are typically low at the start, rise through execution, and drop as the project approaches closure.',
  },
  {
    id: 33,
    domain: FUNDAMENTALS,
    topic: 'Benefits realization',
    prompt:
      "A new CRM system goes live on schedule and on budget, but six months later the sales team still isn't using it and revenue hasn't improved. From a benefits realization standpoint, this project:",
    options: [
      { key: 'a', text: 'Succeeded, because the deliverable was produced on time and on budget' },
      { key: 'b', text: "Fell short — delivering the output isn't the same as realizing the benefit" },
      { key: 'c', text: 'Succeeded, because benefits realization is only measured at project closure' },
      { key: 'd', text: 'Is irrelevant to benefits realization, which only applies to programs' },
    ],
    correct: 'b',
    explanation: "On-time, on-budget delivery of the output doesn't guarantee the intended business benefit is actually realized.",
  },
  {
    id: 34,
    domain: FUNDAMENTALS,
    topic: 'Project selection methods',
    prompt:
      'A company is comparing two project proposals using the ratio of the present value of expected benefits to the present value of expected costs. Which method are they using?',
    options: [
      { key: 'a', text: 'Benefit-cost ratio (BCR)' },
      { key: 'b', text: 'Earned value management' },
      { key: 'c', text: 'Critical path method' },
      { key: 'd', text: 'Monte Carlo simulation' },
    ],
    correct: 'a',
    explanation: 'Benefit-cost ratio compares the present value of benefits to the present value of costs to support project selection.',
  },
  {
    id: 35,
    domain: FUNDAMENTALS,
    topic: 'Communication methods',
    prompt:
      "A project manager posts the latest schedule to a shared project site where team members can access it whenever they need to, rather than sending it directly to each person. This is an example of:",
    options: [
      { key: 'a', text: 'Interactive communication' },
      { key: 'b', text: 'Push communication' },
      { key: 'c', text: 'Pull communication' },
      { key: 'd', text: 'Formal verbal communication' },
    ],
    correct: 'c',
    explanation: "Pull communication makes information available for recipients to retrieve on their own, such as posting to a shared site.",
  },
  {
    id: 36,
    domain: FUNDAMENTALS,
    topic: 'Communication methods',
    prompt:
      'Emailing a status report directly to a distribution list, without confirming each recipient actually read it, is an example of:',
    options: [
      { key: 'a', text: 'Pull communication' },
      { key: 'b', text: 'Push communication' },
      { key: 'c', text: 'Interactive communication' },
      { key: 'd', text: 'Informal communication' },
    ],
    correct: 'b',
    explanation: 'Push communication sends information directly to recipients without confirming they received or understood it.',
  },
  {
    id: 37,
    domain: FUNDAMENTALS,
    topic: 'Team development stages',
    prompt:
      "A newly formed project team is polite but tentative, unsure of roles, and avoiding disagreement. According to Tuckman's model, this team is most likely in which stage?",
    options: [
      { key: 'a', text: 'Performing' },
      { key: 'b', text: 'Norming' },
      { key: 'c', text: 'Storming' },
      { key: 'd', text: 'Forming' },
    ],
    correct: 'd',
    explanation: 'Forming is the earliest stage, marked by politeness, uncertainty about roles, and avoidance of conflict.',
  },
  {
    id: 38,
    domain: FUNDAMENTALS,
    topic: 'Code of ethics',
    prompt:
      "A project manager discovers a conflict of interest between their own financial stake in a vendor and their duty to recommend the best vendor for the project. The PMI Code of Ethics most directly calls for the project manager to:",
    options: [
      { key: 'a', text: 'Disclose the conflict of interest to the appropriate stakeholders' },
      { key: 'b', text: 'Quietly recommend the vendor they have a stake in, since it saves time' },
      { key: 'c', text: 'Avoid the topic entirely and let procurement decide without input' },
      { key: 'd', text: 'Resign from the project immediately without explanation' },
    ],
    correct: 'a',
    explanation: 'The Code of Ethics requires disclosing conflicts of interest to the appropriate stakeholders rather than hiding or acting on them unilaterally.',
  },
  {
    id: 39,
    domain: PREDICTIVE,
    topic: 'Work breakdown structure',
    prompt: 'A hierarchical decomposition of the total scope of work into smaller, more manageable components is called a:',
    options: [
      { key: 'a', text: 'Network diagram' },
      { key: 'b', text: 'Work breakdown structure (WBS)' },
      { key: 'c', text: 'RACI matrix' },
      { key: 'd', text: 'Responsibility assignment matrix' },
    ],
    correct: 'b',
    explanation: 'A WBS breaks down the total project scope into smaller, manageable components.',
  },
  {
    id: 40,
    domain: PREDICTIVE,
    topic: 'Gantt chart',
    prompt:
      "A bar chart that shows project activities along a timeline, with each bar's length representing the activity's planned duration, is a:",
    options: [
      { key: 'a', text: 'Pareto chart' },
      { key: 'b', text: 'Control chart' },
      { key: 'c', text: 'Gantt chart' },
      { key: 'd', text: 'Fishbone diagram' },
    ],
    correct: 'c',
    explanation: 'A Gantt chart displays activities as bars along a timeline, with bar length representing planned duration.',
  },
  {
    id: 41,
    domain: PREDICTIVE,
    topic: 'Critical path method',
    prompt:
      'The longest sequence of dependent activities that determines the shortest possible duration for completing a project is the:',
    options: [
      { key: 'a', text: 'Critical path' },
      { key: 'b', text: 'Free float' },
      { key: 'c', text: 'Lag' },
      { key: 'd', text: 'Resource calendar' },
    ],
    correct: 'a',
    explanation: 'The critical path is the longest sequence of dependent activities, setting the minimum project duration.',
  },
  {
    id: 42,
    domain: PREDICTIVE,
    topic: 'Network diagrams — float',
    prompt: 'An activity has 3 days of total float. What does this mean?',
    options: [
      { key: 'a', text: 'The activity must start exactly 3 days after the project begins' },
      { key: 'b', text: 'The activity is on the critical path and cannot be delayed at all' },
      { key: "c", text: "The activity's duration is 3 days longer than originally estimated" },
      { key: 'd', text: 'The activity can slip up to 3 days without delaying the project finish' },
    ],
    correct: 'd',
    explanation: 'Total float is how much an activity can be delayed without delaying the project finish date.',
  },
  {
    id: 43,
    domain: PREDICTIVE,
    topic: 'Schedule compression',
    prompt:
      'A project manager adds extra workers to a critical-path activity to shorten its duration, accepting that this will increase cost. This technique is:',
    options: [
      { key: 'a', text: 'Fast tracking' },
      { key: 'b', text: 'Crashing' },
      { key: 'c', text: 'Resource leveling' },
      { key: 'd', text: 'Rolling wave planning' },
    ],
    correct: 'b',
    explanation: 'Crashing adds resources to shorten a critical-path activity, typically at increased cost.',
  },
  {
    id: 44,
    domain: PREDICTIVE,
    topic: 'Schedule compression',
    prompt:
      'A project manager starts the detailed design phase before the requirements phase is fully complete, running them partly in parallel to save time. This technique is:',
    options: [
      { key: 'a', text: 'Fast tracking' },
      { key: 'b', text: 'Crashing' },
      { key: 'c', text: 'Monte Carlo simulation' },
      { key: 'd', text: 'Reserve analysis' },
    ],
    correct: 'a',
    explanation: 'Fast tracking overlaps phases or activities that would normally be done in sequence, to compress the schedule.',
  },
  {
    id: 45,
    domain: PREDICTIVE,
    topic: 'Cost baseline',
    prompt:
      'The approved, time-phased budget used as the basis against which actual project spending is measured is called the:',
    options: [
      { key: 'a', text: 'Contingency reserve' },
      { key: 'b', text: 'Rough order of magnitude estimate' },
      { key: 'c', text: 'Cost baseline' },
      { key: 'd', text: 'Management reserve' },
    ],
    correct: 'c',
    explanation: 'The cost baseline is the approved, time-phased budget used to measure and monitor actual cost performance.',
  },
  {
    id: 46,
    domain: PREDICTIVE,
    topic: 'Earned value management',
    prompt: "A project's Cost Performance Index (CPI) is calculated as 0.8. What does this indicate?",
    options: [
      { key: 'a', text: 'The project is ahead of schedule' },
      { key: 'b', text: 'The project is earning $1.00 of value for every $0.80 spent' },
      { key: 'c', text: 'The project has no cost variance' },
      { key: 'd', text: 'The project is earning only $0.80 of value for every $1.00 spent' },
    ],
    correct: 'd',
    explanation: 'A CPI below 1.0 means the project is earning less value than it is spending — $0.80 of value for every $1.00 spent.',
  },
  {
    id: 47,
    domain: PREDICTIVE,
    topic: 'Earned value management',
    prompt: "A project's Schedule Performance Index (SPI) is 1.1. This means the project is:",
    options: [
      { key: 'a', text: 'Ahead of schedule — about 10% more work done than planned' },
      { key: 'b', text: 'Behind schedule, having completed about 10% less work than planned' },
      { key: 'c', text: 'Precisely on schedule, with no variance from the plan' },
      { key: 'd', text: 'Over budget by roughly 10%, unrelated to schedule' },
    ],
    correct: 'a',
    explanation: 'An SPI above 1.0 means more work has been completed than planned at this point — the project is ahead of schedule.',
  },
  {
    id: 48,
    domain: PREDICTIVE,
    topic: 'Procurement types',
    prompt:
      "A buyer wants a contract where the seller bears most of the cost risk because the total price is set in advance regardless of the seller's actual costs. Which contract type fits best?",
    options: [
      { key: 'a', text: 'Cost-plus-fixed-fee (CPFF)' },
      { key: 'b', text: 'Time and materials (T&M)' },
      { key: 'c', text: 'Firm fixed price (FFP)' },
      { key: 'd', text: 'Cost-plus-incentive-fee (CPIF)' },
    ],
    correct: 'c',
    explanation: "Firm fixed price sets the total price in advance, putting cost risk mainly on the seller.",
  },
  {
    id: 49,
    domain: PREDICTIVE,
    topic: 'Change control',
    prompt:
      "A team member wants to add a new feature that wasn't in the original scope baseline. Per standard change control, this request should first go to:",
    options: [
      { key: 'a', text: "The sponsor's personal email for a quick yes/no" },
      { key: 'b', text: 'The change control board, through a formal change request' },
      { key: 'c', text: 'The development team, to implement if they have spare capacity' },
      { key: 'd', text: 'The customer directly, bypassing the project manager' },
    ],
    correct: 'b',
    explanation: 'Changes to the scope baseline go through formal change control, typically a change request reviewed by the change control board.',
  },
  {
    id: 50,
    domain: PREDICTIVE,
    topic: 'Quality control vs. assurance',
    prompt:
      "Inspecting a finished deliverable against requirements to confirm it's correct before handing it to the customer is an example of quality control. Auditing the project's processes to confirm they're being followed correctly, regardless of any single deliverable, is instead an example of:",
    options: [
      { key: 'a', text: 'Quality control as well, just applied earlier' },
      { key: 'b', text: 'Scope verification' },
      { key: 'c', text: 'Configuration management' },
      { key: 'd', text: 'Quality assurance' },
    ],
    correct: 'd',
    explanation: 'Quality assurance audits whether processes are being followed correctly, distinct from quality control, which inspects deliverables.',
  },
]
