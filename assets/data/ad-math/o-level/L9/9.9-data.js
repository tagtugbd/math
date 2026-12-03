/**
 * 9.9-data.js
 * Data structure for Exercise 9.9 (Proving Trigonometric Identities)
 * 
 * Note: String values are formatted with LaTeX syntax.
 */

const exercise99Solutions = {
  title: "9.9: Proving Trigonometric Identities",
  subtitle: "Advanced proofs using reciprocal, quotient, and Pythagorean identities",
  description: "Master the art of proving complex trigonometric identities. This lesson covers algebraic techniques such as finding common denominators, factoring, multiplying by conjugates, and converting all terms to sine and cosine to simplify and verify equations.",

  sections: [
    {
      sectionNumber: 1,
      instruction: "Prove each of these identities.",
      problems: [
        {
          id: "1a",
          question: "tan x + cot x = sec x cosec x",
          steps: [
            "\\text{LHS} = \\frac{\\sin x}{\\cos x} + \\frac{\\cos x}{\\sin x}",
            "= \\frac{\\sin^2 x + \\cos^2 x}{\\sin x \\cos x}",
            "= \\frac{1}{\\sin x \\cos x}",
            "= \\frac{1}{\\cos x} \\times \\frac{1}{\\sin x}",
            "= \\sec x \\cosec x = \\text{RHS}"
          ]
        },
        {
          id: "1b",
          question: "sin x + cos x cot x = cosec x",
          steps: [
            "\\text{LHS} = \\sin x + \\cos x \\left(\\frac{\\cos x}{\\sin x}\\right)",
            "= \\sin x + \\frac{\\cos^2 x}{\\sin x}",
            "= \\frac{\\sin^2 x + \\cos^2 x}{\\sin x}",
            "= \\frac{1}{\\sin x}",
            "= \\cosec x = \\text{RHS}"
          ]
        },
        {
          id: "1c",
          question: "cosec x - sin x = cos x cot x",
          steps: [
            "\\text{LHS} = \\frac{1}{\\sin x} - \\sin x",
            "= \\frac{1 - \\sin^2 x}{\\sin x}",
            "= \\frac{\\cos^2 x}{\\sin x}",
            "= \\cos x \\left(\\frac{\\cos x}{\\sin x}\\right)",
            "= \\cos x \\cot x = \\text{RHS}"
          ]
        },
        {
          id: "1d",
          question: "sec x cosec x - cot x = tan x",
          steps: [
            "\\text{LHS} = \\frac{1}{\\cos x \\sin x} - \\frac{\\cos x}{\\sin x}",
            "= \\frac{1 - \\cos^2 x}{\\cos x \\sin x}",
            "= \\frac{\\sin^2 x}{\\cos x \\sin x}",
            "= \\frac{\\sin x}{\\cos x}",
            "= \\tan x = \\text{RHS}"
          ]
        }
      ]
    },
    {
      sectionNumber: 2,
      instruction: "Prove each of these identities.",
      problems: [
        {
          id: "2a",
          question: "(1 + sec x)(cosec x - cot x) = tan x",
          steps: [
            "\\text{LHS} = \\left(1 + \\frac{1}{\\cos x}\\right)\\left(\\frac{1}{\\sin x} - \\frac{\\cos x}{\\sin x}\\right)",
            "= \\left(\\frac{\\cos x + 1}{\\cos x}\\right)\\left(\\frac{1 - \\cos x}{\\sin x}\\right)",
            "= \\frac{(1 + \\cos x)(1 - \\cos x)}{\\cos x \\sin x}",
            "= \\frac{1 - \\cos^2 x}{\\cos x \\sin x}",
            "= \\frac{\\sin^2 x}{\\cos x \\sin x}",
            "= \\frac{\\sin x}{\\cos x}",
            "= \\tan x = \\text{RHS}"
          ]
        },
        {
          id: "2b",
          question: "(1 + sec x)(1 - cos x) = sin x tan x",
          steps: [
            "\\text{LHS} = \\left(1 + \\frac{1}{\\cos x}\\right)(1 - \\cos x)",
            "= \\left(\\frac{\\cos x + 1}{\\cos x}\\right)(1 - \\cos x)",
            "= \\frac{(1 + \\cos x)(1 - \\cos x)}{\\cos x}",
            "= \\frac{1 - \\cos^2 x}{\\cos x}",
            "= \\frac{\\sin^2 x}{\\cos x}",
            "= \\sin x \\left(\\frac{\\sin x}{\\cos x}\\right)",
            "= \\sin x \\tan x = \\text{RHS}"
          ]
        },
        {
          id: "2c",
          question: "\\tan^2 x - \\sec^2 x + 2 = \\cosec^2 x - \\cot^2 x",
          steps: [
            "\\text{LHS} = (\\sec^2 x - 1) - \\sec^2 x + 2",
            "= -1 + 2",
            "= 1",
            "\\text{RHS} = \\cosec^2 x - \\cot^2 x",
            "= \\cosec^2 x - (\\cosec^2 x - 1)",
            "= 1",
            "\\text{LHS} = \\text{RHS}"
          ]
        },
        {
          id: "2d",
          question: "(\\cot x + \\tan x)(\\cot x - \\tan x) = \\cosec^2 x - \\sec^2 x",
          steps: [
            "\\text{LHS} = \\cot^2 x - \\tan^2 x",
            "= (\\cosec^2 x - 1) - (\\sec^2 x - 1)",
            "= \\cosec^2 x - 1 - \\sec^2 x + 1",
            "= \\cosec^2 x - \\sec^2 x = \\text{RHS}"
          ]
        }
      ]
    },
    {
      sectionNumber: 3,
      instruction: "Prove each of these identities.",
      problems: [
        {
          id: "3a",
          question: "\\frac{1}{\\tan x + \\cot x} = \\sin x \\cos x",
          steps: [
            "\\text{LHS} = \\frac{1}{\\frac{\\sin x}{\\cos x} + \\frac{\\cos x}{\\sin x}}",
            "= \\frac{1}{\\frac{\\sin^2 x + \\cos^2 x}{\\sin x \\cos x}}",
            "= \\frac{1}{\\frac{1}{\\sin x \\cos x}}",
            "= \\sin x \\cos x = \\text{RHS}"
          ]
        },
        {
          id: "3b",
          question: "\\frac{\\sin^2 x + \\cos^2 x}{\\cos^2 x} = \\sec^2 x",
          steps: [
            "\\text{LHS} = \\frac{1}{\\cos^2 x} \\quad (\\text{since } \\sin^2 x + \\cos^2 x = 1)",
            "= \\sec^2 x = \\text{RHS}"
          ]
        },
        {
          id: "3c",
          question: "\\frac{\\sin^2 x \\cos x + \\cos^3 x}{\\sin x} = \\cot x",
          steps: [
            "\\text{LHS} = \\frac{\\cos x (\\sin^2 x + \\cos^2 x)}{\\sin x}",
            "= \\frac{\\cos x (1)}{\\sin x}",
            "= \\frac{\\cos x}{\\sin x}",
            "= \\cot x = \\text{RHS}"
          ]
        },
        {
          id: "3d",
          question: "\\frac{1 - \\cos^2 x}{\\sec^2 x - 1} = 1 - \\sin^2 x",
          steps: [
            "\\text{LHS} = \\frac{\\sin^2 x}{\\tan^2 x}",
            "= \\frac{\\sin^2 x}{\\frac{\\sin^2 x}{\\cos^2 x}}",
            "= \\sin^2 x \\times \\frac{\\cos^2 x}{\\sin^2 x}",
            "= \\cos^2 x",
            "\\text{RHS} = 1 - \\sin^2 x = \\cos^2 x",
            "\\text{LHS} = \\text{RHS}"
          ]
        },
        {
          id: "3e",
          question: "\\frac{1 + \\tan^2 x}{\\tan x} = \\sec x \\cosec x",
          steps: [
            "\\text{LHS} = \\frac{\\sec^2 x}{\\tan x}",
            "= \\frac{\\frac{1}{\\cos^2 x}}{\\frac{\\sin x}{\\cos x}}",
            "= \\frac{1}{\\cos^2 x} \\times \\frac{\\cos x}{\\sin x}",
            "= \\frac{1}{\\cos x \\sin x}",
            "= \\frac{1}{\\cos x} \\times \\frac{1}{\\sin x}",
            "= \\sec x \\cosec x = \\text{RHS}"
          ]
        },
        {
          id: "3f",
          question: "\\frac{\\sin x}{1 - \\cos^2 x} = \\cosec x",
          steps: [
            "\\text{LHS} = \\frac{\\sin x}{\\sin^2 x}",
            "= \\frac{1}{\\sin x}",
            "= \\cosec x = \\text{RHS}"
          ]
        },
        {
          id: "3g",
          question: "\\frac{\\sin x \\tan^2 x}{1 + \\tan^2 x} = \\sin^3 x",
          steps: [
            "\\text{LHS} = \\frac{\\sin x \\tan^2 x}{\\sec^2 x}",
            "= \\frac{\\sin x \\left(\\frac{\\sin^2 x}{\\cos^2 x}\\right)}{\\frac{1}{\\cos^2 x}}",
            "= \\sin x \\left(\\frac{\\sin^2 x}{\\cos^2 x}\\right) \\times \\cos^2 x",
            "= \\sin x \\times \\sin^2 x",
            "= \\sin^3 x = \\text{RHS}"
          ]
        },
        {
          id: "3h",
          question: "\\frac{1 - \\sec^2 x}{1 - \\cosec^2 x} = \\tan^4 x",
          steps: [
            "\\text{LHS} = \\frac{-\\tan^2 x}{-\\cot^2 x}",
            "= \\frac{\\tan^2 x}{\\frac{1}{\\tan^2 x}}",
            "= \\tan^2 x \\times \\tan^2 x",
            "= \\tan^4 x = \\text{RHS}"
          ]
        },
        {
          id: "3i",
          question: "\\frac{1 + \\sin x}{1 - \\sin x} = (\\tan x + \\sec x)^2",
          steps: [
            "\\text{RHS} = \\left(\\frac{\\sin x}{\\cos x} + \\frac{1}{\\cos x}\\right)^2",
            "= \\left(\\frac{\\sin x + 1}{\\cos x}\\right)^2",
            "= \\frac{(1 + \\sin x)^2}{\\cos^2 x}",
            "= \\frac{(1 + \\sin x)^2}{1 - \\sin^2 x}",
            "= \\frac{(1 + \\sin x)(1 + \\sin x)}{(1 - \\sin x)(1 + \\sin x)}",
            "= \\frac{1 + \\sin x}{1 - \\sin x} = \\text{LHS}"
          ]
        },
        {
          id: "3j",
          question: "\\frac{\\cos x \\cot x}{\\cos x + \\cot x} = \\sec x - \\tan x",
          steps: [
            "\\text{LHS} = \\frac{\\cos x \\left(\\frac{\\cos x}{\\sin x}\\right)}{\\cos x + \\frac{\\cos x}{\\sin x}}",
            "= \\frac{\\frac{\\cos^2 x}{\\sin x}}{\\frac{\\cos x \\sin x + \\cos x}{\\sin x}}",
            "= \\frac{\\cos^2 x}{\\cos x(\\sin x + 1)}",
            "= \\frac{\\cos x}{1 + \\sin x}",
            "\\text{Multiply numerator and denominator by } (1 - \\sin x):",
            "= \\frac{\\cos x(1 - \\sin x)}{(1 + \\sin x)(1 - \\sin x)}",
            "= \\frac{\\cos x(1 - \\sin x)}{1 - \\sin^2 x}",
            "= \\frac{\\cos x(1 - \\sin x)}{\\cos^2 x}",
            "= \\frac{1 - \\sin x}{\\cos x}",
            "= \\frac{1}{\\cos x} - \\frac{\\sin x}{\\cos x}",
            "= \\sec x - \\tan x = \\text{RHS}"
          ]
        }
      ]
    },
    {
      sectionNumber: 4,
      instruction: "Prove each of these identities.",
      problems: [
        {
          id: "4a",
          question: "\\frac{\\sin x}{\\cos x} + \\frac{\\cos x}{\\sin x} = \\sec x \\cosec x",
          steps: [
            "\\text{LHS} = \\frac{\\sin^2 x + \\cos^2 x}{\\sin x \\cos x}",
            "= \\frac{1}{\\sin x \\cos x}",
            "= \\frac{1}{\\cos x} \\times \\frac{1}{\\sin x}",
            "= \\sec x \\cosec x = \\text{RHS}"
          ]
        },
        {
          id: "4b",
          question: "\\frac{1}{1 - \\sin x} - \\frac{1}{1 + \\sin x} = 2\\tan x \\sec x",
          steps: [
            "\\text{LHS} = \\frac{(1 + \\sin x) - (1 - \\sin x)}{(1 - \\sin x)(1 + \\sin x)}",
            "= \\frac{2\\sin x}{1 - \\sin^2 x}",
            "= \\frac{2\\sin x}{\\cos^2 x}",
            "= 2 \\left(\\frac{\\sin x}{\\cos x}\\right) \\left(\\frac{1}{\\cos x}\\right)",
            "= 2\\tan x \\sec x = \\text{RHS}"
          ]
        },
        {
          id: "4c",
          question: "\\frac{1}{1 + \\cos x} + \\frac{1}{1 - \\cos x} = 2\\cosec^2 x",
          steps: [
            "\\text{LHS} = \\frac{(1 - \\cos x) + (1 + \\cos x)}{(1 + \\cos x)(1 - \\cos x)}",
            "= \\frac{2}{1 - \\cos^2 x}",
            "= \\frac{2}{\\sin^2 x}",
            "= 2\\cosec^2 x = \\text{RHS}"
          ]
        },
        {
          id: "4d",
          question: "\\frac{\\cos x}{1 - \\tan x} + \\frac{\\sin x}{1 - \\cot x} = \\sin x + \\cos x",
          steps: [
            "\\text{LHS} = \\frac{\\cos x}{1 - \\frac{\\sin x}{\\cos x}} + \\frac{\\sin x}{1 - \\frac{\\cos x}{\\sin x}}",
            "= \\frac{\\cos x}{\\frac{\\cos x - \\sin x}{\\cos x}} + \\frac{\\sin x}{\\frac{\\sin x - \\cos x}{\\sin x}}",
            "= \\frac{\\cos^2 x}{\\cos x - \\sin x} + \\frac{\\sin^2 x}{\\sin x - \\cos x}",
            "= \\frac{\\cos^2 x}{\\cos x - \\sin x} - \\frac{\\sin^2 x}{\\cos x - \\sin x}",
            "= \\frac{\\cos^2 x - \\sin^2 x}{\\cos x - \\sin x}",
            "= \\frac{(\\cos x - \\sin x)(\\cos x + \\sin x)}{\\cos x - \\sin x}",
            "= \\cos x + \\sin x = \\text{RHS}"
          ]
        },
        {
          id: "4e",
          question: "\\frac{\\cos x}{1 + \\sin x} + \\frac{\\cos x}{1 - \\sin x} = 2\\sec x",
          steps: [
            "\\text{LHS} = \\frac{\\cos x(1 - \\sin x) + \\cos x(1 + \\sin x)}{(1 + \\sin x)(1 - \\sin x)}",
            "= \\frac{\\cos x - \\cos x \\sin x + \\cos x + \\cos x \\sin x}{1 - \\sin^2 x}",
            "= \\frac{2\\cos x}{\\cos^2 x}",
            "= \\frac{2}{\\cos x}",
            "= 2\\sec x = \\text{RHS}"
          ]
        },
        {
          id: "4f",
          question: "\\frac{\\cos x}{\\cosec x + 1} + \\frac{\\cos x}{\\cosec x - 1} = 2\\tan x",
          steps: [
            "\\text{LHS} = \\frac{\\cos x(\\cosec x - 1) + \\cos x(\\cosec x + 1)}{(\\cosec x + 1)(\\cosec x - 1)}",
            "= \\frac{2\\cos x \\cosec x}{\\cosec^2 x - 1}",
            "= \\frac{2\\cos x \\left(\\frac{1}{\\sin x}\\right)}{\\cot^2 x}",
            "= \\frac{2\\cot x}{\\cot^2 x}",
            "= \\frac{2}{\\cot x}",
            "= 2\\tan x = \\text{RHS}"
          ]
        }
      ]
    },
    {
      sectionNumber: 5,
      instruction: "Show that (3 + 2 sin x)² + (3 - 2 sin x)² + 8 cos² x has a constant value for all x and state this value.",
      problems: [
        {
          id: "5",
          question: "\\text{Simplify the expression}",
          steps: [
            "\\text{Expand the squares:}",
            "(9 + 12\\sin x + 4\\sin^2 x) + (9 - 12\\sin x + 4\\sin^2 x) + 8\\cos^2 x",
            "\\text{Combine like terms:}",
            "= 18 + 8\\sin^2 x + 8\\cos^2 x",
            "= 18 + 8(\\sin^2 x + \\cos^2 x)",
            "\\text{Using } \\sin^2 x + \\cos^2 x = 1:",
            "= 18 + 8(1)",
            "= 26",
            "\\text{The constant value is 26.}"
          ]
        }
      ]
    },
    {
      sectionNumber: 6,
      instruction: "a) Express 5 sin² x - 2 cos² x in the form a + b sin² x. b) State the range of the function f(x) = 5 sin² x - 2 cos² x for 0 ≤ x ≤ 2π.",
      problems: [
        {
          id: "6a",
          question: "\\text{Express in the form } a + b\\sin^2 x",
          steps: [
            "\\text{Use } \\cos^2 x = 1 - \\sin^2 x:",
            "5\\sin^2 x - 2(1 - \\sin^2 x)",
            "= 5\\sin^2 x - 2 + 2\\sin^2 x",
            "= 7\\sin^2 x - 2"
          ]
        },
        {
          id: "6b",
          question: "\\text{State the range of } f(x) = 7\\sin^2 x - 2",
          steps: [
            "\\text{For } 0 \\le x \\le 2\\pi\\text{, the range of } \\sin x \\text{ is } [-1, 1].",
            "\\text{Therefore, the range of } \\sin^2 x \\text{ is } [0, 1].",
            "\\text{Minimum value occurs when } \\sin^2 x = 0:",
            "f_{min} = 7(0) - 2 = -2",
            "\\text{Maximum value occurs when } \\sin^2 x = 1:",
            "f_{max} = 7(1) - 2 = 5",
            "\\text{Range: } -2 \\le f(x) \\le 5"
          ]
        }
      ]
    }
  ]
};

export default exercise99Solutions;