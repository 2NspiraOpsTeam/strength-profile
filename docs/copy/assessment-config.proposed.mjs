export const SCALE_OPTIONS = [
  {
    "value": 1,
    "label": "1",
    "shortLabel": "Rarely me",
    "description": "This rarely describes how I work."
  },
  {
    "value": 2,
    "label": "2",
    "shortLabel": "Sometimes",
    "description": "This describes how I work on some occasions."
  },
  {
    "value": 3,
    "label": "3",
    "shortLabel": "Often",
    "description": "This often describes how I work."
  },
  {
    "value": 4,
    "label": "4",
    "shortLabel": "Usually",
    "description": "This usually describes how I work."
  },
  {
    "value": 5,
    "label": "5",
    "shortLabel": "Strongly me",
    "description": "This strongly describes how I work."
  }
];

export const DIMENSIONS = [
  {
    "id": "strategicInsight",
    "title": "Strategic Insight",
    "shortTitle": "Insight"
  },
  {
    "id": "creativeExpression",
    "title": "Creative Expression",
    "shortTitle": "Creative"
  },
  {
    "id": "executionDrive",
    "title": "Execution Drive",
    "shortTitle": "Execution"
  },
  {
    "id": "operationalReliability",
    "title": "Operational Reliability",
    "shortTitle": "Reliability"
  },
  {
    "id": "relationalInfluence",
    "title": "Relational Influence",
    "shortTitle": "Relational"
  },
  {
    "id": "advisoryJudgment",
    "title": "Advisory Judgment",
    "shortTitle": "Advisory"
  },
  {
    "id": "adaptiveProblemSolving",
    "title": "Adaptive Problem Solving",
    "shortTitle": "Adaptive"
  },
  {
    "id": "systemsImprovement",
    "title": "Systems Improvement",
    "shortTitle": "Systems"
  }
];

export const ASSESSMENT_SECTIONS = [
  {
    "id": "howYouThink",
    "title": "How You Think",
    "description": "Think about how you make sense of information, see patterns and weigh decisions.",
    "questions": [
      {
        "id": "q1",
        "dimension": "strategicInsight",
        "prompt": "I spot patterns, themes or implications that others miss."
      },
      {
        "id": "q2",
        "dimension": "advisoryJudgment",
        "prompt": "People often ask for my perspective before an important decision."
      },
      {
        "id": "q3",
        "dimension": "strategicInsight",
        "prompt": "I enjoy stepping back to see the bigger picture before acting."
      },
      {
        "id": "q4",
        "dimension": "advisoryJudgment",
        "prompt": "I often ask questions that help others think more clearly."
      },
      {
        "id": "q5",
        "dimension": "adaptiveProblemSolving",
        "prompt": "I stay mentally engaged when a situation changes or feels unclear."
      },
      {
        "id": "q6",
        "dimension": "systemsImprovement",
        "prompt": "I quickly notice friction in processes, handoffs or decisions."
      }
    ]
  },
  {
    "id": "howYouCreate",
    "title": "How You Create",
    "description": "Think about how you shape ideas and improve the way work gets done.",
    "questions": [
      {
        "id": "q7",
        "dimension": "creativeExpression",
        "prompt": "I enjoy turning rough ideas into clear, compelling or original concepts."
      },
      {
        "id": "q8",
        "dimension": "systemsImprovement",
        "prompt": "I think about ways to make work smoother, simpler or more effective."
      },
      {
        "id": "q9",
        "dimension": "creativeExpression",
        "prompt": "I bring fresh language, framing or originality to projects."
      },
      {
        "id": "q10",
        "dimension": "strategicInsight",
        "prompt": "I often connect unrelated ideas in useful ways."
      },
      {
        "id": "q11",
        "dimension": "systemsImprovement",
        "prompt": "Improving existing systems gives me energy."
      },
      {
        "id": "q12",
        "dimension": "creativeExpression",
        "prompt": "I do my best work when I can shape ideas into something people can understand or use."
      }
    ]
  },
  {
    "id": "howYouExecute",
    "title": "How You Execute",
    "description": "Think about how you move work forward and follow through on commitments.",
    "questions": [
      {
        "id": "q13",
        "dimension": "executionDrive",
        "prompt": "I create momentum and help work move forward."
      },
      {
        "id": "q14",
        "dimension": "operationalReliability",
        "prompt": "People trust me to bring order, structure or consistency to work."
      },
      {
        "id": "q15",
        "dimension": "executionDrive",
        "prompt": "Turning plans into visible progress gives me energy."
      },
      {
        "id": "q16",
        "dimension": "operationalReliability",
        "prompt": "I am dependable when a project needs steady follow-through."
      },
      {
        "id": "q17",
        "dimension": "executionDrive",
        "prompt": "I prefer making progress to spending too long in analysis."
      },
      {
        "id": "q18",
        "dimension": "operationalReliability",
        "prompt": "I help teams feel less chaotic and more grounded."
      }
    ]
  },
  {
    "id": "howYouWorkWithPeople",
    "title": "How You Work With People",
    "description": "Think about how you connect with people and respond when situations change.",
    "questions": [
      {
        "id": "q19",
        "dimension": "relationalInfluence",
        "prompt": "I build trust and connection with others."
      },
      {
        "id": "q20",
        "dimension": "advisoryJudgment",
        "prompt": "People often open up to me because I help them think and feel heard."
      },
      {
        "id": "q21",
        "dimension": "relationalInfluence",
        "prompt": "I can often help people align or move forward through relationships."
      },
      {
        "id": "q22",
        "dimension": "adaptiveProblemSolving",
        "prompt": "I stay useful when people or situations become tense, unclear or fast-moving."
      },
      {
        "id": "q23",
        "dimension": "relationalInfluence",
        "prompt": "I quickly notice interpersonal dynamics and usually know how to respond."
      },
      {
        "id": "q24",
        "dimension": "adaptiveProblemSolving",
        "prompt": "I adjust quickly when plans change or new constraints appear."
      }
    ]
  }
];
