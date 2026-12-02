
/* SkillRadar objective assessment engine
   Supports all careers returned by the MongoDB careers API.
   Existing specialist question banks are preserved.
   Additional skills use scenario-based diagnostic questions. */

const QUESTION_BANK = {
  "Data Analyst": {
    "Python": [
      ["Which Python structure stores key-value pairs?", ["List", "Tuple", "Dictionary", "Set"], 2, "Dictionaries map unique keys to values."],
      ["What does len([4, 8, 12]) return?", ["2", "3", "4", "12"], 1, "The list contains three elements."],
      ["Which library is commonly used to work with tabular data?", ["Pandas", "Turtle", "Pygame", "Tkinter"], 0, "Pandas provides DataFrame tools for tabular analysis."]
    ],
    "SQL": [
      ["Which SQL clause filters rows before grouping?", ["ORDER BY", "WHERE", "HAVING", "SELECT"], 1, "WHERE filters individual rows before GROUP BY."],
      ["Which query returns the number of rows in Employees?", ["SUM(*)", "COUNT(*)", "TOTAL(*)", "ROWS()"], 1, "COUNT(*) counts rows."],
      ["What does an INNER JOIN return?", ["Every row from the left table", "Only matching rows from both tables", "Only unmatched rows", "A Cartesian product"], 1, "INNER JOIN keeps rows with matching join keys."]
    ],
    "Excel": [
      ["Which formula adds values from B2 through B10?", ["=ADD(B2:B10)", "=SUM(B2:B10)", "=TOTAL(B2:B10)", "=PLUS(B2:B10)"], 1, "SUM adds the values in the selected range."],
      ["Which Excel feature quickly summarizes data by category?", ["WordArt", "PivotTable", "Goal Seek only", "Freeze Panes"], 1, "PivotTables summarize and aggregate data by fields."],
      ["Which reference stays fixed when a formula is copied?", ["A1", "$A$1", "A$", "A1:A"], 1, "Absolute references use dollar signs for row and column."]
    ],
    "Statistics": [
      ["What is the median of 2, 4, 7, 9, 20?", ["4", "7", "8", "9"], 1, "The middle ordered value is 7."],
      ["A correlation close to -1 indicates…", ["Strong positive association", "No linear association", "Strong negative association", "Proof of causation"], 2, "-1 indicates a strong negative linear relationship."],
      ["What does a p-value of 0.03 mean in a test with alpha 0.05?", ["Reject the null hypothesis", "Accept the null as proven", "The effect is 97% large", "The sample has no bias"], 0, "Since 0.03 is below 0.05, the result is statistically significant under that test."]
    ],
    "Power BI": [
      ["What is the main purpose of a Power BI relationship?", ["Format a chart", "Connect tables through related columns", "Compress images", "Write HTML"], 1, "Relationships let visuals combine related model tables."],
      ["Which language is used for Power BI measures?", ["DAX", "CSS", "Bash", "PHP"], 0, "DAX defines measures and calculated expressions."],
      ["A measure should usually calculate based on…", ["The current filter context", "The file name", "The screen resolution", "The order of visuals"], 0, "Measures respond to filter and report context."]
    ],
    "Data Visualization": [
      ["Which chart is usually best for a trend over time?", ["Line chart", "Pie chart", "Word cloud", "Treemap"], 0, "Line charts make time trends easy to see."],
      ["A chart starts its y-axis at 95 and exaggerates small changes. What is the concern?", ["Data normalization", "Misleading scale", "Sampling frame", "Deduplication"], 1, "A truncated axis can visually exaggerate differences."],
      ["What should a clear chart title communicate?", ["The software used", "The main finding or subject", "The author's favorite color", "Every raw data row"], 1, "A useful title tells viewers what the visual is about."]
    ]
  },

  "Full Stack Developer": {
    "HTML": [
      ["Which element represents the main content of a page?", ["<aside>", "<main>", "<footer>", "<small>"], 1, "The main element identifies the dominant page content."],
      ["Which attribute provides alternative text for an image?", ["title", "src", "alt", "href"], 2, "Alt text communicates image meaning to assistive technology."],
      ["Which element is most appropriate for a navigation section?", ["<nav>", "<span>", "<b>", "<canvas>"], 0, "The nav element marks a major navigation block."]
    ],
    "CSS": [
      ["Which layout system is designed for arranging items in one dimension?", ["Grid", "Flexbox", "Float only", "Position fixed"], 1, "Flexbox is primarily a one-dimensional layout system."],
      ["Which selector targets an element with id='panel'?", [".panel", "#panel", "panel*", "@panel"], 1, "The # prefix selects an ID."],
      ["What does box-sizing: border-box do?", ["Adds another border", "Includes padding and border in declared width", "Hides overflow", "Makes an element fixed"], 1, "Border-box includes content, padding and border in the set dimensions."]
    ],
    "JavaScript": [
      ["What does [1,2,3].map(n => n * 2) return?", ["[1,2,3]", "[2,4,6]", "[1,4,9]", "6"], 1, "map returns a new array with each item transformed."],
      ["Which keyword declares a block-scoped variable that can be reassigned?", ["const", "let", "static", "define"], 1, "let is block-scoped and can be reassigned."],
      ["What does await do inside an async function?", ["Stops the browser permanently", "Waits for a promise to settle", "Converts JS to CSS", "Repeats a loop"], 1, "await pauses that async function until the promise settles."]
    ],
    "React": [
      ["What is the purpose of useState?", ["Manage component state", "Create a database", "Style a server", "Navigate folders"], 0, "useState adds local state to a function component."],
      ["Why should list items have stable keys?", ["To change font size", "To help React identify items between renders", "To encrypt the list", "To make CSS load"], 1, "Keys help React track list items as they change."],
      ["When does useEffect with an empty dependency array normally run?", ["After every keystroke", "After the component mounts", "Only when the browser closes", "Before HTML parses"], 1, "An empty dependency array schedules the effect after initial mount."]
    ],
    "Node.js": [
      ["What is Node.js primarily used for?", ["Running JavaScript outside the browser", "Designing images", "Writing SQL only", "Replacing HTML"], 0, "Node.js runs JavaScript in a server-side/runtime environment."],
      ["In Express, what does app.get('/items', handler) define?", ["A database table", "A GET route", "A CSS class", "A scheduled job"], 1, "It registers a handler for GET requests at /items."],
      ["Why should a server validate request data?", ["To make requests slower", "To reject invalid or unsafe input", "To hide all responses", "To avoid using HTTP"], 1, "Validation protects data integrity and reduces security risks."]
    ],
    "Database": [
      ["Which SQL command retrieves rows?", ["SELECT", "INSERT", "ALTER", "DROP"], 0, "SELECT reads data from tables."],
      ["What is the purpose of a primary key?", ["Store long text", "Uniquely identify each row", "Sort every query automatically", "Encrypt a table"], 1, "A primary key uniquely identifies a record."],
      ["Why use an index on a frequently searched column?", ["To improve lookup performance", "To duplicate all records", "To remove constraints", "To change data types"], 0, "Indexes can speed up reads for suitable query patterns."]
    ]
  },

  "Data Scientist": {
    "Python": [
      ["Which Python library is widely used for numerical arrays?", ["NumPy", "Flask", "BeautifulSoup", "Tkinter"], 0, "NumPy provides efficient multidimensional arrays."],
      ["What does a pandas DataFrame represent?", ["A 2D labelled tabular structure", "A network socket", "A CSS stylesheet", "A compiled binary"], 0, "A DataFrame stores labelled rows and columns."],
      ["What is a common way to handle missing numeric values?", ["Always replace with zero", "Investigate and impute or remove appropriately", "Rename the column", "Sort descending"], 1, "Missing-value treatment depends on why data is missing and the analysis."]
    ],
    "Statistics": [
      ["What is standard deviation a measure of?", ["Central location only", "Spread around the mean", "Sample size only", "Causal effect"], 1, "Standard deviation measures dispersion around the mean."],
      ["What does a confidence interval describe?", ["A range of plausible values for a population parameter", "The range of every raw observation", "A guaranteed future value", "A model's accuracy"], 0, "It gives an interval estimate with a stated confidence procedure."],
      ["Why randomize assignment in an experiment?", ["To guarantee a large effect", "To reduce systematic group differences", "To remove the need for measurement", "To increase missing data"], 1, "Random assignment helps balance confounders on average."]
    ],
    "Machine Learning": [
      ["What is overfitting?", ["A model performs well on training data but poorly on new data", "A model has no parameters", "A dataset has no labels", "A model is always too simple"], 0, "Overfit models learn training-specific noise and fail to generalize."],
      ["Why split data into training and test sets?", ["To evaluate generalization on unseen data", "To make all data identical", "To avoid choosing a metric", "To increase the number of features"], 0, "The test set estimates performance on unseen examples."],
      ["For a highly imbalanced classification problem, which metric may be more informative than accuracy?", ["F1 score", "File size", "Training time only", "Number of columns"], 0, "F1 balances precision and recall and can be useful with imbalance."]
    ],
    "SQL": [
      ["Which clause groups rows for aggregate calculations?", ["GROUP BY", "ORDER BY", "LIMIT", "DISTINCT only"], 0, "GROUP BY forms groups for aggregate functions."],
      ["Which function calculates the average of a numeric column?", ["MEAN()", "AVG()", "MID()", "AVERAGE_ROW()"], 1, "AVG returns the arithmetic mean."],
      ["What is the purpose of a window function?", ["Calculate across related rows without collapsing them", "Delete duplicate tables", "Create a new database", "Replace WHERE"], 0, "Window functions retain row-level output while calculating over a window."]
    ],
    "Data Visualization": [
      ["Which plot is useful for examining a relationship between two numeric variables?", ["Scatter plot", "Pie chart", "Stacked text", "Map legend"], 0, "Scatter plots show relationships between numeric variables."],
      ["What can a box plot help reveal?", ["Median, quartiles and potential outliers", "Exact geographic routes", "HTML structure", "Database permissions"], 0, "A box plot summarizes distribution and potential outliers."],
      ["Why should visual encodings be consistent across related charts?", ["To reduce cognitive effort and avoid confusion", "To hide the legend", "To remove variation", "To make charts identical in size"], 0, "Consistent encodings make comparisons easier to interpret."]
    ],
    "Mathematics": [
      ["What is the derivative of x²?", ["x", "2x", "x³", "2"], 1, "Using the power rule, derivative of x squared is 2x."],
      ["A vector's magnitude is commonly calculated using…", ["The Euclidean norm", "The median", "The mode", "A p-value"], 0, "The Euclidean norm is the square root of summed squared components."],
      ["What does a matrix multiplication dimension rule require?", ["The inner dimensions must match", "Both matrices must be square", "Both matrices must have identical values", "The outer dimensions must match"], 0, "For (m×n)(n×p), the inner n dimensions must match."]
    ]
  },

  "UI/UX Designer": {
    "Figma": [
      ["What is the main benefit of Auto Layout in Figma?", ["Automatically arrange and resize content", "Write application APIs", "Compress images only", "Create SQL queries"], 0, "Auto Layout manages spacing and resizing as content changes."],
      ["What does a component help a design team do?", ["Reuse consistent interface elements", "Publish a database", "Replace user testing", "Generate source data"], 0, "Components make reusable UI patterns easier to maintain."],
      ["What is a variant in a component set?", ["A related state or version of a component", "A separate user account", "A raster export", "A page transition"], 0, "Variants group related component states or properties."]
    ],
    "Wireframing": [
      ["What should a low-fidelity wireframe focus on first?", ["Structure, hierarchy and flow", "Final shadows and gradients", "Brand photography", "Animation timing"], 0, "Wireframes establish layout and content hierarchy before visual polish."],
      ["A user cannot find the primary action. What should you review first?", ["Visual hierarchy and placement", "Export resolution", "File naming", "Color profile"], 0, "Primary actions need clear prominence and predictable placement."],
      ["Why use a mobile-first wireframe?", ["To prioritize essential content in constrained space", "To avoid responsive design", "To remove navigation", "To force a single screen size"], 0, "Mobile-first work prioritizes core tasks and content constraints."]
    ],
    "Prototyping": [
      ["What is the purpose of an interactive prototype?", ["Test flows and interactions before development", "Store production customer data", "Replace accessibility reviews", "Measure server uptime"], 0, "Prototypes let people test a proposed experience before implementation."],
      ["A prototype's checkout button leads nowhere. What should be fixed?", ["The interaction flow", "The color palette only", "The logo export", "The page title"], 0, "A prototype should connect the intended user journey."],
      ["What is a useful prototype fidelity choice for early usability testing?", ["Only as much detail as needed to test the question", "Always pixel-perfect", "No interactions", "Only final animations"], 0, "Fidelity should match the research question and stage."]
    ],
    "Typography": [
      ["Which choice usually improves long-form readability?", ["Comfortable line length and line height", "All caps paragraphs", "Many decorative fonts", "Very tight letter spacing everywhere"], 0, "Readable line length and spacing reduce reading strain."],
      ["What is typographic hierarchy used for?", ["Show relative importance of information", "Encrypt text", "Align database fields", "Compress images"], 0, "Size, weight and spacing guide scanning and comprehension."],
      ["Why limit the number of typefaces in one interface?", ["To maintain consistency and reduce visual noise", "To remove headings", "To make every element identical", "To improve network speed"], 0, "A restrained type system creates coherent visual language."]
    ],
    "Color Theory": [
      ["What should be checked when choosing text and background colors?", ["Contrast and accessibility", "File extension", "Animation duration", "Component count"], 0, "Sufficient contrast supports readability and accessibility."],
      ["What is a complementary color pair?", ["Colors opposite each other on the color wheel", "Two identical colors", "Only neutral colors", "Colors with the same hex code"], 0, "Complementary hues sit opposite each other on the color wheel."],
      ["Why should color not be the only way to communicate status?", ["Some users cannot distinguish the colors", "It increases page width", "It prevents responsive layout", "It changes font loading"], 0, "Add text, icons or patterns so status is not color-dependent."]
    ],
    "User Research": [
      ["Which is an example of an open-ended interview question?", ["Tell me how you currently complete this task", "Do you like it? Yes or no", "Is the button blue?", "Would you use it?"], 0, "Open questions invite detailed accounts of behavior and needs."],
      ["What is a leading question?", ["A question that nudges the participant toward a desired answer", "A neutral prompt", "A task observation", "A consent form"], 0, "Leading wording can bias participant responses."],
      ["Why test with representative users?", ["To uncover issues in realistic contexts", "To guarantee no defects", "To avoid defining tasks", "To replace analytics entirely"], 0, "Representative participants reveal usability issues relevant to the audience."]
    ]
  },

  "Cybersecurity Analyst": {
    "Networking": [
      ["Which protocol securely encrypts web traffic?", ["HTTP", "HTTPS using TLS", "FTP", "Telnet"], 1, "HTTPS protects HTTP traffic using TLS."],
      ["What does DNS primarily do?", ["Translate domain names to IP addresses", "Encrypt hard drives", "Assign file permissions", "Scan source code"], 0, "DNS resolves domain names to records such as IP addresses."],
      ["Which port is the default for SSH?", ["21", "22", "53", "80"], 1, "SSH commonly listens on TCP port 22."]
    ],
    "Linux": [
      ["Which command lists files, including hidden files, in long format?", ["ls -la", "pwd -x", "cd -h", "cat -r"], 0, "ls -la shows detailed entries including hidden files."],
      ["What does chmod change?", ["File permissions", "IP routing", "Kernel version", "DNS records"], 0, "chmod modifies file or directory permission bits."],
      ["Which command displays the current working directory?", ["pwd", "whoami", "grep", "touch"], 0, "pwd prints the current working directory."]
    ],
    "Python": [
      ["Which Python module is commonly used for hashing algorithms?", ["hashlib", "tkinter", "turtle", "random"], 0, "hashlib provides common hash algorithms."],
      ["Why should untrusted input be validated before use in a script?", ["To reduce injection and unexpected behavior", "To make it run without memory", "To disable logging", "To hide output"], 0, "Validation reduces risk from malformed or malicious input."],
      ["Which statement safely opens a file and ensures it is closed?", ["with open(...) as f:", "open(...).neverclose()", "file.start()", "close(open)"], 0, "A with statement manages the file context and closes it afterward."]
    ],
    "Security Fundamentals": [
      ["What does the principle of least privilege mean?", ["Give users only the access needed for their tasks", "Give everyone administrator rights", "Disable authentication", "Share one account"], 0, "Least privilege limits permissions to what is necessary."],
      ["What is phishing?", ["A deceptive attempt to obtain sensitive information", "A backup strategy", "A network cable type", "A disk format"], 0, "Phishing uses deceptive messages or sites to steal information."],
      ["What should you do first after confirming a compromised account?", ["Follow incident response: contain access and notify the security team", "Delete all logs", "Ignore it", "Post credentials publicly"], 0, "Containment and escalation help limit impact and preserve evidence."]
    ],
    "Cryptography": [
      ["Which statement about hashing is correct?", ["It is designed to be one-way", "It always uses a secret key", "It is reversible encryption", "It compresses files losslessly"], 0, "Cryptographic hashes are designed to be computationally one-way."],
      ["What is the main purpose of a digital signature?", ["Verify authenticity and integrity", "Hide all network traffic", "Increase file size", "Replace access control"], 0, "Signatures help verify who signed data and whether it changed."],
      ["Why use a unique salt with password hashes?", ["To make identical passwords hash differently and resist precomputed attacks", "To make passwords reversible", "To remove the need for hashing", "To store passwords in plain text"], 0, "A unique salt defeats shared hash values and common precomputed tables."]
    ],
    "Risk Analysis": [
      ["In a basic risk model, risk is often assessed using…", ["Likelihood and impact", "Font size and color", "File type and extension", "CPU brand only"], 0, "Risk assessment commonly considers probability and consequence."],
      ["What is a vulnerability?", ["A weakness that could be exploited", "A confirmed business benefit", "A backup copy", "A security policy document"], 0, "A vulnerability is a weakness that can be exploited by a threat."],
      ["Why prioritize a critical vulnerability on an internet-facing server?", ["Exposure and potential impact may be high", "It has a shorter name", "It uses more disk space", "It is always a false positive"], 0, "Exploitability, exposure and impact guide remediation priority."]
    ]
  }
};

const state = {
  careerId: null,
  careerName: "",
  questions: [],
  answers: {},
  current: 0,
  startedAt: 0,
  remaining: 25 * 60,
  timer: null,
  submitted: false
};

function assessmentEscape(value) {
  return String(value ?? "").replace(/[&<>"']/g, c => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[c]);
}

/* Fallback question builder for skills without a specialist bank.
   These questions assess general workplace application, not specialist expertise. */
function getFallbackQuestions(skillName, careerName) {
  return [
    [
      `You are assigned a task involving ${skillName} in your role as ${careerName}. What should you do first?`,
      [
        "Clarify the objective, requirements and expected outcome",
        "Begin without understanding the requirements",
        "Skip planning and documentation",
        "Choose a solution before examining the problem"
      ],
      0,
      "Understanding the objective and requirements helps ensure the work addresses the actual problem."
    ],
    [
      `You have completed work involving ${skillName}, but the result does not meet the expected outcome. What is the best next step?`,
      [
        "Ignore the result and submit it",
        "Review the result against requirements, identify the cause and make corrections",
        "Delete all work without investigating",
        "Assume the requirements were incorrect"
      ],
      1,
      "Reviewing the result against requirements helps identify errors and guide improvements."
    ],
    [
      `A colleague asks you to explain your work involving ${skillName}. Which approach is most effective?`,
      [
        "Avoid explaining the decisions",
        "Give unrelated technical details",
        "Explain the objective, approach, evidence and outcome clearly",
        "Share an unsupported conclusion"
      ],
      2,
      "Clear communication connects the objective, the decisions made and the evidence supporting the result."
    ]
  ];
}

function getQuestionBankForCareer(careerName, skills) {
  const bank = QUESTION_BANK[careerName] || {};
  const questions = [];

  skills.forEach(skill => {
    const skillName = skill.skill_name;
    const specialistQuestions = bank[skillName];

    const skillQuestions =
      specialistQuestions && specialistQuestions.length >= 3
        ? specialistQuestions
        : getFallbackQuestions(skillName, careerName);

    skillQuestions.slice(0, 3).forEach((q, index) => {
      questions.push({
        id: `${skill.skill_id}-${index + 1}`,
        skill_id: Number(skill.skill_id),
        skill_name: skillName,
        question: q[0],
        options: q[1],
        correct: q[2],
        explanation: q[3]
      });
    });
  });

  return questions;
}

function updateQuizProgress() {
  const answered = Object.keys(state.answers).length;
  const total = state.questions.length;
  const counter = document.getElementById("quizCounter");
  const fill = document.getElementById("progressFill");

  if (counter) {
    counter.textContent =
      `Question ${state.current + 1} of ${total} · ${answered} answered`;
  }

  if (fill) {
    fill.style.width = `${(answered / total) * 100}%`;
  }

  const current = state.questions[state.current];
  const status = document.getElementById("questionStatus");

  if (status && current) {
    status.textContent =
      state.answers[current.id] === undefined
        ? "Not answered"
        : "Answer saved";
  }
}

function renderQuestion() {
  const q = state.questions[state.current];
  const list = document.getElementById("assessmentList");

  if (!q || !list) return;

  const chosen = state.answers[q.id];

  list.innerHTML = `
    <section class="qcard">
      <div class="question-meta">
        <span>SKILL · ${assessmentEscape(q.skill_name)}</span>
        <span id="questionStatus">
          ${chosen === undefined ? "Not answered" : "Answer saved"}
        </span>
      </div>

      <h2>${assessmentEscape(q.question)}</h2>

      <div class="answer-options">
        ${q.options.map((option, index) => `
          <label class="choice ${chosen === index ? "selected" : ""}">
            <input
              type="radio"
              name="answer"
              value="${index}"
              ${chosen === index ? "checked" : ""}
            >
            <span class="option-letter">${String.fromCharCode(65 + index)}</span>
            <span>${assessmentEscape(option)}</span>
          </label>
        `).join("")}
      </div>
    </section>

    <div class="question-navigation">
      <button
        class="btn btn-outline"
        id="previousQuestion"
        ${state.current === 0 ? "disabled" : ""}
      >
        ← Previous
      </button>

      <div class="question-dots">
        ${state.questions.map((item, index) => `
          <button
            type="button"
            class="question-dot
              ${index === state.current ? "current" : ""}
              ${state.answers[item.id] !== undefined ? "answered" : ""}"
            data-jump="${index}"
            aria-label="Go to question ${index + 1}"
          >
            ${index + 1}
          </button>
        `).join("")}
      </div>

      ${
        state.current === state.questions.length - 1
          ? `<button class="btn btn-primary" id="finishQuiz">Review & submit →</button>`
          : `<button class="btn btn-primary" id="nextQuestion">Next question →</button>`
      }
    </div>
  `;

  list.querySelectorAll('input[name="answer"]').forEach(input => {
    input.addEventListener("change", () => {
      state.answers[q.id] = Number(input.value);
      renderQuestion();
      updateQuizProgress();
    });
  });

  document.getElementById("previousQuestion")?.addEventListener("click", () => {
    state.current = Math.max(0, state.current - 1);
    renderQuestion();
    updateQuizProgress();
  });

  document.getElementById("nextQuestion")?.addEventListener("click", () => {
    state.current = Math.min(
      state.questions.length - 1,
      state.current + 1
    );
    renderQuestion();
    updateQuizProgress();
  });

  document.getElementById("finishQuiz")?.addEventListener("click", showReview);

  list.querySelectorAll("[data-jump]").forEach(button => {
    button.addEventListener("click", () => {
      state.current = Number(button.dataset.jump);
      renderQuestion();
      updateQuizProgress();
    });
  });

  updateQuizProgress();
}

function formatTime(seconds) {
  const mins = Math.floor(seconds / 60).toString().padStart(2, "0");
  const secs = (seconds % 60).toString().padStart(2, "0");
  return `${mins}:${secs}`;
}

function startTimer() {
  const timerNode = document.getElementById("quizTimer");

  state.timer = setInterval(() => {
    state.remaining -= 1;

    if (timerNode) {
      timerNode.textContent = formatTime(state.remaining);
      timerNode.classList.toggle("urgent", state.remaining <= 300);
    }

    if (state.remaining <= 0) {
      clearInterval(state.timer);
      submitAssessment(true);
    }
  }, 1000);
}

function showReview() {
  const unanswered =
    state.questions.length - Object.keys(state.answers).length;

  const confirmed = window.confirm(
    unanswered
      ? `You have ${unanswered} unanswered question(s). Submit anyway? Unanswered questions count as incorrect.`
      : "You have answered every question. Submit your assessment now?"
  );

  if (confirmed) {
    submitAssessment(false);
  }
}

async function submitAssessment(autoSubmitted) {
  if (state.submitted) return;

  state.submitted = true;
  clearInterval(state.timer);

  const button = document.getElementById("analyzeButton");

  if (button) {
    button.disabled = true;
    button.textContent = "Calculating your results…";
  }

  const bySkill = new Map();

  state.questions.forEach(q => {
    if (!bySkill.has(q.skill_id)) {
      bySkill.set(q.skill_id, {
        skill_id: q.skill_id,
        correct: 0,
        total: 0
      });
    }

    const item = bySkill.get(q.skill_id);
    item.total += 1;

    if (state.answers[q.id] === q.correct) {
      item.correct += 1;
    }
  });

  const results = Array.from(bySkill.values()).map(item => ({
    skill_id: item.skill_id,
    current_level: Math.round((item.correct / item.total) * 100)
  }));

  const correctTotal = state.questions.filter(
    q => state.answers[q.id] === q.correct
  ).length;

  const elapsed = 25 * 60 - state.remaining;

  try {
    await api.request("/assessments", {
      method: "POST",
      body: JSON.stringify({
        career_id: Number(state.careerId),
        results,
        test_summary: {
          question_count: state.questions.length,
          correct_answers: correctTotal,
          score_percent: Math.round(
            correctTotal / state.questions.length * 100
          ),
          time_taken_seconds: elapsed,
          auto_submitted: Boolean(autoSubmitted)
        }
      })
    });

    renderResult(correctTotal, results, autoSubmitted);
  } catch (error) {
    state.submitted = false;

    if (button) {
      button.disabled = false;
      button.textContent = "Submit & analyse →";
    }

    alert(error.message || "Unable to save your assessment. Please try again.");
  }
}

function renderResult(correctTotal, results, autoSubmitted) {
  const percent = Math.round(
    correctTotal / state.questions.length * 100
  );

  const list = document.getElementById("assessmentList");
  const actions = document.querySelector(".quiz-actions");

  if (actions) {
    actions.style.display = "none";
  }

  document.getElementById("quizCounter").textContent =
    "Assessment completed";

  document.getElementById("progressFill").style.width = "100%";

  list.innerHTML = `
    <section class="result-card">
      <div class="result-orb">${percent}%</div>
      <span class="sr-pill">ASSESSMENT COMPLETE</span>

      <h2>
        ${
          autoSubmitted
            ? "Time is up — your test was submitted"
            : "Your results are ready"
        }
      </h2>

      <p>
        You answered
        <strong>${correctTotal} of ${state.questions.length}</strong>
        questions correctly.
      </p>

      <div class="result-skill-list">
        ${results.map(result => {
          const skill = state.questions.find(
            q => q.skill_id === result.skill_id
          )?.skill_name || "Skill";

          return `
            <div class="result-skill">
              <div>
                <strong>${assessmentEscape(skill)}</strong>
                <span>${result.current_level}%</span>
              </div>
              <div class="result-track">
                <i style="width:${result.current_level}%"></i>
              </div>
            </div>
          `;
        }).join("")}
      </div>

      <p class="result-note">
        Your skill scores have been saved and will be compared with
        the target levels for ${assessmentEscape(state.careerName)}.
      </p>

      <a class="btn btn-primary" href="dashboard.html">
        View my SkillRadar dashboard →
      </a>
    </section>
  `;
}

document.addEventListener("DOMContentLoaded", async () => {
  if (!api.requireLogin()) return;

  const params = new URLSearchParams(location.search);
  const careerId =
    params.get("career") || localStorage.getItem("selectedCareerId");

  const list = document.getElementById("assessmentList");
  const button = document.getElementById("analyzeButton");

  if (!careerId) {
    location.href = "careers.html";
    return;
  }

  state.careerId = careerId;
  localStorage.setItem("selectedCareerId", careerId);

  try {
    const data = await api.request(
      `/careers/${encodeURIComponent(careerId)}`
    );

    const career = data.career || {};
    const skills = data.skills || [];

    state.careerName = career.career_name || "Selected career";

    document.getElementById("assessmentTitle").textContent =
      `${state.careerName} · Knowledge Test`;

    if (!skills.length) {
      list.innerHTML = `
        <section class="qcard">
          <h2>No skills configured for this career yet.</h2>
          <p>Please contact the project administrator.</p>
          <a class="btn btn-primary" href="careers.html">
            Back to careers
          </a>
        </section>
      `;

      button.disabled = true;
      return;
    }

    state.questions = getQuestionBankForCareer(
      state.careerName,
      skills
    );

    if (!state.questions.length) {
      list.innerHTML = `
        <section class="qcard">
          <h2>Unable to prepare this assessment.</h2>
          <p>This career does not currently have a usable skill profile.</p>
        </section>
      `;

      button.disabled = true;
      return;
    }

    // Shuffle question order while preserving answer mappings.
    for (let i = state.questions.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [state.questions[i], state.questions[j]] =
        [state.questions[j], state.questions[i]];
    }

    state.startedAt = Date.now();

    document.getElementById("quizCounter").textContent =
      `0/${state.questions.length} answered`;

    document.getElementById("quizTimer").textContent =
      formatTime(state.remaining);

    renderQuestion();
    startTimer();

    button.addEventListener("click", showReview);

  } catch (error) {
    list.textContent =
      error.message || "Unable to load the assessment.";

    button.disabled = true;
  }
});
