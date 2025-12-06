import { Course, Question } from './types';

export const COURSES: Course[] = [
  { id: "DS3850", name: "Business App Development" },
  { id: "DS3860", name: "Business Database Management" },
  { id: "ECON3810", name: "Intermediate Microeconomics" },
  { id: "ECON4120", name: "Natural Resource Economics" }
];

export const INITIAL_QUESTIONS: Question[] = [
  // --- DS3850: Business App Development ---
  { 
    id: 'ds3850-1', 
    courseId: "DS3850", 
    text: "What does GUI stand for?", 
    options: { A: "General User Input", B: "Graphical User Interface", C: "Graphical User Interaction", D: "General User Interface" }, 
    correctAnswer: "B" 
  },
  { 
    id: 'ds3850-2', 
    courseId: "DS3850", 
    text: "Which library is used for the GUI in this app?", 
    options: { A: "Tkinter", B: "PyQt", C: "Kivy", D: "wxPython" }, 
    correctAnswer: "A" 
  },
  { 
    id: 'ds3850-3', 
    courseId: "DS3850", 
    text: "What type of database is SQLite?", 
    options: { A: "NoSQL", B: "Graph", C: "Relational", D: "Document" }, 
    correctAnswer: "C" 
  },
  { 
    id: 'ds3850-4', 
    courseId: "DS3850", 
    text: "In Python, what keyword is used to define a function?", 
    options: { A: "function", B: "fun", C: "def", D: "define" }, 
    correctAnswer: "C" 
  },
  { 
    id: 'ds3850-5', 
    courseId: "DS3850", 
    text: "What is the file extension for a Python script?", 
    options: { A: ".py", B: ".java", C: ".html", D: ".css" }, 
    correctAnswer: "A" 
  },
  { 
    id: 'ds3850-6', 
    courseId: "DS3850", 
    text: "Which of the following is NOT a Python data type?", 
    options: { A: "String", B: "Integer", C: "List", D: "Character" }, 
    correctAnswer: "D" 
  },
  { 
    id: 'ds3850-7', 
    courseId: "DS3850", 
    text: "What does CRUD stand for in database operations?", 
    options: { A: "Create, Run, Undo, Drop", B: "Create, Read, Update, Delete", C: "Connect, Read, Use, Disconnect", D: "Copy, Run, Update, Discard" }, 
    correctAnswer: "B" 
  },
  { 
    id: 'ds3850-8', 
    courseId: "DS3850", 
    text: "What is the main loop function in Tkinter?", 
    options: { A: "mainloop()", B: "run()", C: "start()", D: "execute()" }, 
    correctAnswer: "A" 
  },
  { 
    id: 'ds3850-9', 
    courseId: "DS3850", 
    text: "How do you comment a single line in Python?", 
    options: { A: "#", B: "//", C: "/* */", D: "comment:" }, 
    correctAnswer: "A" 
  },
  { 
    id: 'ds3850-10', 
    courseId: "DS3850", 
    text: "What is 'pip' used for in Python?", 
    options: { A: "Running scripts", B: "Debugging", C: "Package management", D: "Creating files" }, 
    correctAnswer: "C" 
  },

  // --- DS3860: Business Database Management ---
  { 
    id: 'ds3860-1', 
    courseId: "DS3860", 
    text: "What is a primary key?", 
    options: { A: "The first column in a table", B: "A foreign key", C: "A unique identifier for a record", D: "An index" }, 
    correctAnswer: "C" 
  },
  { 
    id: 'ds3860-2', 
    courseId: "DS3860", 
    text: "What SQL statement is used to query data?", 
    options: { A: "QUERY", B: "GET", C: "FETCH", D: "SELECT" }, 
    correctAnswer: "D" 
  },
  { 
    id: 'ds3860-3', 
    courseId: "DS3860", 
    text: "Which keyword is used to combine rows from two or more tables?", 
    options: { A: "JOIN", B: "COMBINE", C: "MERGE", D: "LINK" }, 
    correctAnswer: "A" 
  },
  { 
    id: 'ds3860-4', 
    courseId: "DS3860", 
    text: "What does DDL stand for?", 
    options: { A: "Data Manipulation Language", B: "Data Definition Language", C: "Data Distribution Language", D: "Data Deletion Language" }, 
    correctAnswer: "B" 
  },
  { 
    id: 'ds3860-5', 
    courseId: "DS3860", 
    text: "Which of these is a DML command?", 
    options: { A: "INSERT", B: "CREATE", C: "DROP", D: "ALTER" }, 
    correctAnswer: "A" 
  },
  { 
    id: 'ds3860-6', 
    courseId: "DS3860", 
    text: "What is Normalization?", 
    options: { A: "Increasing data redundancy", B: "Indexing a table", C: "Reducing data redundancy", D: "Deleting a table" }, 
    correctAnswer: "C" 
  },
  { 
    id: 'ds3860-7', 
    courseId: "DS3860", 
    text: "What is a foreign key?", 
    options: { A: "The main key of a table", B: "A non-unique key", C: "A backup key", D: "A key used to link two tables" }, 
    correctAnswer: "D" 
  },
  { 
    id: 'ds3860-8', 
    courseId: "DS3860", 
    text: "Which clause is used to filter results in a SELECT statement?", 
    options: { A: "WHERE", B: "FILTER", C: "HAVING", D: "ORDER BY" }, 
    correctAnswer: "A" 
  },
  { 
    id: 'ds3860-9', 
    courseId: "DS3860", 
    text: "The `*` in `SELECT *` means what?", 
    options: { A: "All columns", B: "First column", C: "Last column", D: "No columns" }, 
    correctAnswer: "A" 
  },
  { 
    id: 'ds3860-10', 
    courseId: "DS3860", 
    text: "What is an ERD?", 
    options: { A: "Essential Record Document", B: "Entity-Relationship Diagram", C: "Electronic Resource Database", D: "Easy Retrieval Data" }, 
    correctAnswer: "B" 
  },

  // --- ECON3810: Intermediate Microeconomics ---
  { 
    id: 'econ3810-1', 
    courseId: "ECON3810", 
    text: "What is opportunity cost?", 
    options: { A: "The total cost of production", B: "The price of a good", C: "The profit margin", D: "The value of the next-best alternative" }, 
    correctAnswer: "D" 
  },
  { 
    id: 'econ3810-2', 
    courseId: "ECON3810", 
    text: "What does 'ceteris paribus' mean?", 
    options: { A: "The buyer is responsible", B: "All other things being equal", C: "For the public good", D: "Supply equals demand" }, 
    correctAnswer: "B" 
  },
  { 
    id: 'econ3810-3', 
    courseId: "ECON3810", 
    text: "A demand curve typically has a ____ slope.", 
    options: { A: "Positive", B: "Zero", C: "Negative", D: "Infinite" }, 
    correctAnswer: "C" 
  },
  { 
    id: 'econ3810-4', 
    courseId: "ECON3810", 
    text: "What is elasticity?", 
    options: { A: "A measure of price", B: "A measure of quantity", C: "A measure of cost", D: "A measure of responsiveness" }, 
    correctAnswer: "D" 
  },
  { 
    id: 'econ3810-5', 
    courseId: "ECON3810", 
    text: "What is a monopoly?", 
    options: { A: "A market with many sellers", B: "A market with a single seller", C: "A market with two sellers", D: "A market with no sellers" }, 
    correctAnswer: "B" 
  },
  { 
    id: 'econ3810-6', 
    courseId: "ECON3810", 
    text: "The law of supply states that as price increases, quantity supplied...", 
    options: { A: "Decreases", B: "Stays the same", C: "Becomes zero", D: "Increases" }, 
    correctAnswer: "D" 
  },
  { 
    id: 'econ3810-7', 
    courseId: "ECON3810", 
    text: "What are inferior goods?", 
    options: { A: "Low-quality goods", B: "Imported goods", C: "Goods for which demand rises as income rises", D: "Goods for which demand falls as income rises" }, 
    correctAnswer: "D" 
  },
  { 
    id: 'econ3810-8', 
    courseId: "ECON3810", 
    text: "What is consumer surplus?", 
    options: { A: "The total amount consumers pay", B: "The profit of the seller", C: "The difference between what consumers are willing to pay and what they actually pay", D: "The tax on a good" }, 
    correctAnswer: "C" 
  },
  { 
    id: 'econ3810-9', 
    courseId: "ECON3810", 
    text: "What is a budget constraint?", 
    options: { A: "A government spending limit", B: "The limit on consumption bundles a consumer can afford", C: "A firm's production limit", D: "A tax on income" }, 
    correctAnswer: "B" 
  },
  { 
    id: 'econ3810-10', 
    courseId: "ECON3810", 
    text: "What does 'utility' measure in economics?", 
    options: { A: "Satisfaction or happiness", B: "Usefulness", C: "Price", D: "Cost" }, 
    correctAnswer: "A" 
  },

  // --- ECON4120: Natural Resource Economics ---
  { 
    id: 'econ4120-1', 
    courseId: "ECON4120", 
    text: "What is an externality?", 
    options: { A: "A tax on imported goods", B: "A government subsidy", C: "A cost or benefit affecting a third party", D: "A natural resource" }, 
    correctAnswer: "C" 
  },
  { 
    id: 'econ4120-2', 
    courseId: "ECON4120", 
    text: "The 'Tragedy of the Commons' relates to which type of resource?", 
    options: { A: "Private goods", B: "Common-pool resources", C: "Public goods", D: "Club goods" }, 
    correctAnswer: "B" 
  },
  { 
    id: 'econ4120-3', 
    courseId: "ECON4120", 
    text: "What is a Pigouvian tax?", 
    options: { A: "A tax on income", B: "A tax on property", C: "A tax on negative externalities", D: "A tax on sales" }, 
    correctAnswer: "C" 
  },
  { 
    id: 'econ4120-4', 
    courseId: "ECON4120", 
    text: "What is sustainable development?", 
    options: { A: "Rapid economic growth", B: "Development focused on industry", C: "Zero economic growth", D: "Development that meets the needs of the present without compromising the future" }, 
    correctAnswer: "D" 
  },
  { 
    id: 'econ4120-5', 
    courseId: "ECON4120", 
    text: "Which of these is a non-renewable resource?", 
    options: { A: "Timber", B: "Coal", C: "Solar energy", D: "Wind energy" }, 
    correctAnswer: "B" 
  },
  { 
    id: 'econ4120-6', 
    courseId: "ECON4120", 
    text: "What does the Coase Theorem suggest?", 
    options: { A: "Private parties can solve externalities if transaction costs are low", B: "Government intervention is always needed", C: "All resources should be public", D: "Taxes are the only solution" }, 
    correctAnswer: "A" 
  },
  { 
    id: 'econ4120-7', 
    courseId: "ECON4120", 
    text: "What is a carbon tax?", 
    options: { A: "A tax on coal production", B: "A tax on gasoline", C: "A tax on greenhouse gas emissions", D: "A tax on cars" }, 
    correctAnswer: "C" 
  },
  { 
    id: 'econ4120-8', 
    courseId: "ECON4120", 
    text: "What is 'discounting' in environmental economics?", 
    options: { A: "Valuing future costs and benefits less than present ones", B: "Selling goods at a lower price", C: "Ignoring future impacts", D: "A government subsidy" }, 
    correctAnswer: "A" 
  },
  { 
    id: 'econ4120-9', 
    courseId: "ECON4120", 
    text: "Which of the following is a 'flow' resource?", 
    options: { A: "Solar radiation", B: "Petroleum", C: "Natural gas", D: "Iron ore" }, 
    correctAnswer: "A" 
  },
  { 
    id: 'econ4120-10', 
    courseId: "ECON4120", 
    text: "What is contingent valuation used for?", 
    options: { A: "Calculating company profits", B: "Setting tax rates", C: "Predicting stock prices", D: "Estimating value of non-market resources" }, 
    correctAnswer: "D" 
  }
];