const quizData = {
  css: [
    {
      id: 1,
      question: "What does CSS stand for?",
      options: [
        "Creative Style Sheets",
        "Cascading Style Sheets",
        "Computer Style Sheets",
        "Colorful Style Sheets"
      ],
      correctAnswer: 1,
      explanation: "CSS stands for Cascading Style Sheets."
    },
    {
      id: 2,
      question: "Which property is used to change the text color of an element?",
      options: [
        "text-color",
        "font-color",
        "color",
        "text-style"
      ],
      correctAnswer: 2,
      explanation: "The 'color' property is used to change text color."
    },
    {
      id: 3,
      question: "How do you make a font bold in CSS?",
      options: [
        "font-weight: bold;",
        "font: bold;",
        "text-weight: bold;",
        "style: bold;"
      ],
      correctAnswer: 0,
      explanation: "Use 'font-weight: bold;' to make text bold."
    },
    // {
    //   id: 4,
    //   question: "Which CSS property controls the space between elements?",
    //   options: [
    //     "spacing",
    //     "margin",
    //     "padding",
    //     "border"
    //   ],
    //   correctAnswer: 1,
    //   explanation: "Margin controls space between elements."
    // },
    // {
    //   id: 5,
    //   question: "What does the 'box-sizing: border-box;' property do?",
    //   options: [
    //     "Includes padding and border in element's total width/height",
    //     "Adds a box shadow",
    //     "Creates a border box",
    //     "Sets box dimensions"
    //   ],
    //   correctAnswer: 0,
    //   explanation: "It includes padding and border in element's total width/height."
    // },
    // {
    //   id: 6,
    //   question: "How do you center a div horizontally?",
    //   options: [
    //     "margin: auto;",
    //     "align: center;",
    //     "text-align: center;",
    //     "center: true;"
    //   ],
    //   correctAnswer: 0,
    //   explanation: "Use 'margin: auto;' to center a div horizontally."
    // },
    // {
    //   id: 7,
    //   question: "Which selector has the highest specificity?",
    //   options: [
    //     "Class selector",
    //     "ID selector",
    //     "Element selector",
    //     "Universal selector"
    //   ],
    //   correctAnswer: 1,
    //   explanation: "ID selector has the highest specificity."
    // },
    // {
    //   id: 8,
    //   question: "What is the default value of the position property?",
    //   options: [
    //     "relative",
    //     "absolute",
    //     "fixed",
    //     "static"
    //   ],
    //   correctAnswer: 3,
    //   explanation: "The default value of position is 'static'."
    // },
    // {
    //   id: 9,
    //   question: "How do you make a list display horizontally?",
    //   options: [
    //     "display: inline;",
    //     "display: horizontal;",
    //     "list-style: horizontal;",
    //     "flex-direction: row;"
    //   ],
    //   correctAnswer: 0,
    //   explanation: "Use 'display: inline;' or 'display: inline-block;' for horizontal lists."
    // },
    // {
    //   id: 10,
    //   question: "Which property is used to create rounded corners?",
    //   options: [
    //     "border-radius",
    //     "corner-radius",
    //     "rounded-corners",
    //     "border-round"
    //   ],
    //   correctAnswer: 0,
    //   explanation: "Use 'border-radius' to create rounded corners."
    // }
  ],
  
  html: [
    {
      id: 1,
      question: "What does HTML stand for?",
      options: [
        "Hyper Text Markup Language",
        "High Tech Modern Language",
        "Hyper Tool Markup Language",
        "Home Tool Markup Language"
      ],
      correctAnswer: 0,
      explanation: "HTML stands for Hyper Text Markup Language."
    },
    {
      id: 2,
      question: "Which tag is used to create a hyperlink?",
      options: [
        "<link>",
        "<a>",
        "<href>",
        "<hyperlink>"
      ],
      correctAnswer: 1,
      explanation: "The <a> tag is used to create hyperlinks."
    },
    {
      id: 3,
      question: "What is the correct HTML element for the largest heading?",
      options: [
        "<h6>",
        "<heading>",
        "<h1>",
        "<head>"
      ],
      correctAnswer: 2,
      explanation: "<h1> is the largest heading element."
    },
    {
      id: 4,
      question: "Which tag is used to create an unordered list?",
      options: [
        "<ul>",
        "<ol>",
        "<li>",
        "<list>"
      ],
      correctAnswer: 0,
      explanation: "<ul> creates an unordered list."
    },
    {
      id: 5,
      question: "What is the correct HTML for adding a background color?",
      options: [
        "<body bg='yellow'>",
        "<body style='background-color:yellow;'>",
        "<background>yellow</background>",
        "<body color='yellow'>"
      ],
      correctAnswer: 1,
      explanation: "Use inline style: style='background-color:yellow;'"
    },
    {
      id: 6,
      question: "Which tag is used to define a table row?",
      options: [
        "<td>",
        "<tr>",
        "<th>",
        "<table-row>"
      ],
      correctAnswer: 1,
      explanation: "<tr> defines a table row."
    },
    {
      id: 7,
      question: "What does the <br> tag do?",
      options: [
        "Creates a bold text",
        "Inserts a line break",
        "Creates a horizontal rule",
        "Breaks the page"
      ],
      correctAnswer: 1,
      explanation: "<br> inserts a line break."
    },
    {
      id: 8,
      question: "Which attribute is used to specify an alternate text for an image?",
      options: [
        "title",
        "src",
        "alt",
        "href"
      ],
      correctAnswer: 2,
      explanation: "The alt attribute provides alternate text for images."
    },
    {
      id: 9,
      question: "What is the correct HTML for creating a checkbox?",
      options: [
        "<input type='check'>",
        "<checkbox>",
        "<input type='checkbox'>",
        "<check>"
      ],
      correctAnswer: 2,
      explanation: "<input type='checkbox'> creates a checkbox."
    },
    {
      id: 10,
      question: "Which tag is used to embed JavaScript in HTML?",
      options: [
        "<javascript>",
        "<js>",
        "<script>",
        "<code>"
      ],
      correctAnswer: 2,
      explanation: "<script> tag is used to embed JavaScript."
    }
  ],
  
  javascript: [
    {
      id: 1,
      question: "Which keyword is used to declare a variable in JavaScript?",
      options: [
        "var",
        "let",
        "const",
        "All of the above"
      ],
      correctAnswer: 3,
      explanation: "All three (var, let, const) are used to declare variables."
    },
    {
      id: 2,
      question: "What will 'console.log(typeof null)' output?",
      options: [
        "null",
        "object",
        "undefined",
        "string"
      ],
      correctAnswer: 1,
      explanation: "typeof null returns 'object' (historical JavaScript quirk)."
    },
    {
      id: 3,
      question: "Which method removes the last element from an array?",
      options: [
        "pop()",
        "push()",
        "shift()",
        "slice()"
      ],
      correctAnswer: 0,
      explanation: "pop() removes the last element from an array."
    },
    {
      id: 4,
      question: "What is the result of '2' + 2 in JavaScript?",
      options: [
        "4",
        "22",
        "Error",
        "NaN"
      ],
      correctAnswer: 1,
      explanation: "String concatenation occurs, resulting in '22'."
    },
    {
      id: 5,
      question: "Which operator is used for strict equality comparison?",
      options: [
        "==",
        "===",
        "=",
        "!="
      ],
      correctAnswer: 1,
      explanation: "=== is used for strict equality comparison."
    },
    {
      id: 6,
      question: "What does JSON stand for?",
      options: [
        "JavaScript Object Notation",
        "JavaScript Online Network",
        "Java Source Open Network",
        "JavaScript Oriented Notation"
      ],
      correctAnswer: 0,
      explanation: "JSON stands for JavaScript Object Notation."
    },
    {
      id: 7,
      question: "Which function is used to parse a JSON string?",
      options: [
        "JSON.parse()",
        "JSON.stringify()",
        "JSON.convert()",
        "JSON.decode()"
      ],
      correctAnswer: 0,
      explanation: "JSON.parse() parses a JSON string."
    },
    {
      id: 8,
      question: "What is the purpose of the 'this' keyword in JavaScript?",
      options: [
        "Refers to the current function",
        "Refers to the previous object",
        "Refers to the current object",
        "Refers to the parent object"
      ],
      correctAnswer: 2,
      explanation: "'this' refers to the current object."
    },
    {
      id: 9,
      question: "Which method creates a new array with the results of calling a function on every element?",
      options: [
        "forEach()",
        "map()",
        "filter()",
        "reduce()"
      ],
      correctAnswer: 1,
      explanation: "map() creates a new array with transformed elements."
    },
    {
      id: 10,
      question: "What does the 'DOM' stand for?",
      options: [
        "Document Object Model",
        "Data Object Model",
        "Digital Output Model",
        "Display Object Management"
      ],
      correctAnswer: 0,
      explanation: "DOM stands for Document Object Model."
    }
  ],
  
  accessibility: [
    {
      id: 1,
      question: "What is the purpose of ARIA attributes?",
      options: [
        "To make websites more beautiful",
        "To improve SEO",
        "To enhance accessibility for screen readers",
        "To increase website speed"
      ],
      correctAnswer: 2,
      explanation: "ARIA attributes enhance accessibility for assistive technologies."
    },
    {
      id: 2,
      question: "Which HTML element is most semantic for a navigation menu?",
      options: [
        "<div>",
        "<nav>",
        "<menu>",
        "<ul>"
      ],
      correctAnswer: 1,
      explanation: "<nav> is the semantic element for navigation menus."
    },
    {
      id: 3,
      question: "What is the minimum recommended contrast ratio for normal text?",
      options: [
        "2:1",
        "3:1",
        "4.5:1",
        "7:1"
      ],
      correctAnswer: 2,
      explanation: "WCAG recommends at least 4.5:1 contrast ratio for normal text."
    },
    {
      id: 4,
      question: "Which attribute should always be provided for images?",
      options: [
        "title",
        "src",
        "alt",
        "width"
      ],
      correctAnswer: 2,
      explanation: "The alt attribute should always be provided for accessibility."
    },
    {
      id: 5,
      question: "What does WCAG stand for?",
      options: [
        "Web Content Accessibility Guidelines",
        "Website Compatibility Accessibility Guide",
        "Web Component Accessibility Group",
        "Worldwide Computer Access Guidelines"
      ],
      correctAnswer: 0,
      explanation: "WCAG stands for Web Content Accessibility Guidelines."
    },
    {
      id: 6,
      question: "Which is NOT a principle of WCAG?",
      options: [
        "Perceivable",
        "Operable",
        "Understandable",
        "Beautiful"
      ],
      correctAnswer: 3,
      explanation: "The four principles are Perceivable, Operable, Understandable, and Robust."
    },
    {
      id: 7,
      question: "What is the purpose of skip links?",
      options: [
        "Skip advertisements",
        "Skip to main content",
        "Skip images",
        "Skip navigation"
      ],
      correctAnswer: 1,
      explanation: "Skip links allow users to skip to main content."
    },
    {
      id: 8,
      question: "Which color combination is generally problematic for colorblind users?",
      options: [
        "Black and white",
        "Red and green",
        "Blue and yellow",
        "Purple and orange"
      ],
      correctAnswer: 1,
      explanation: "Red and green are problematic for many colorblind users."
    },
    {
      id: 9,
      question: "What should be the focus order on a webpage?",
      options: [
        "Random order",
        "Visual order",
        "Logical reading order",
        "Alphabetical order"
      ],
      correctAnswer: 2,
      explanation: "Focus should follow logical reading order."
    },
    {
      id: 10,
      question: "Which HTML element is used for important announcements to screen readers?",
      options: [
        "<div role='alert'>",
        "<important>",
        "<announce>",
        "<screenreader>"
      ],
      correctAnswer: 0,
      explanation: "<div role='alert'> or aria-live regions are used for announcements."
    }
  ]
};

export default quizData;