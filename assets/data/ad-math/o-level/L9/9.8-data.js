/**
 * 9.8-data.js
 * Data structure for Exercise 9.8 (Reciprocal and Quadratic Trigonometric Equations)
 * 
 * Note: String values are formatted with LaTeX syntax.
 */

const exercise98Solutions = {
  title: "9.8: Reciprocal and Quadratic Trigonometric Equations",
  subtitle: "Solving equations involving sec, cosec, cot and quadratic forms",
  description: "Master solving equations with reciprocal trigonometric functions and those that reduce to quadratic equations. This lesson covers converting to primary ratios, handling compound angles, and using Pythagorean identities (sec²x = 1 + tan²x, cosec²x = 1 + cot²x) to factorise equations.",

  sections: [
    {
      sectionNumber: 1,
      instruction: "Solve each of these equations for 0° ≤ x ≤ 360°.",
      problems: [
        {
          id: "1a",
          question: "cot x = 0.3",
          steps: [
            "\\tan x = \\frac{1}{0.3} = \\frac{10}{3} \\approx 3.333",
            "x = \\tan^{-1}(3.333) \\approx 73.3^\\circ",
            "\\text{Tangent is positive in Q1 and Q3.}",
            "x_1 \\approx 73.3^\\circ",
            "x_2 = 180^\\circ + 73.3^\\circ = 253.3^\\circ"
          ]
        },
        {
          id: "1b",
          question: "sec x = 4",
          steps: [
            "\\cos x = \\frac{1}{4} = 0.25",
            "x = \\cos^{-1}(0.25) \\approx 75.5^\\circ",
            "\\text{Cosine is positive in Q1 and Q4.}",
            "x_1 \\approx 75.5^\\circ",
            "x_2 = 360^\\circ - 75.5^\\circ = 284.5^\\circ"
          ]
        },
        {
          id: "1c",
          question: "cosec x = -2",
          steps: [
            "\\sin x = -\\frac{1}{2}",
            "\\text{Reference angle is } 30^\\circ. \\text{ Sine is negative in Q3 and Q4.}",
            "x_1 = 180^\\circ + 30^\\circ = 210^\\circ",
            "x_2 = 360^\\circ - 30^\\circ = 330^\\circ"
          ]
        },
        {
          id: "1d",
          question: "3sec x - 5 = 0",
          steps: [
            "3\\sec x = 5 \\implies \\sec x = \\frac{5}{3}",
            "\\cos x = \\frac{3}{5} = 0.6",
            "x = \\cos^{-1}(0.6) \\approx 53.13^\\circ",
            "\\text{Cosine is positive in Q1 and Q4.}",
            "x_1 \\approx 53.13^\\circ",
            "x_2 = 360^\\circ - 53.13^\\circ = 306.87^\\circ"
          ]
        }
      ]
    },
    {
      sectionNumber: 2,
      instruction: "Solve each of these equations for 0 ≤ x ≤ 2π.",
      problems: [
        {
          id: "2a",
          question: "cosec x = 5",
          steps: [
            "\\sin x = \\frac{1}{5} = 0.2",
            "x = \\sin^{-1}(0.2) \\approx 0.201 \\text{ rad}",
            "\\text{Sine is positive in Q1 and Q2.}",
            "x_1 \\approx 0.201",
            "x_2 = \\pi - 0.201 \\approx 2.940"
          ]
        },
        {
          id: "2b",
          question: "cot x = 0.8",
          steps: [
            "\\tan x = \\frac{1}{0.8} = 1.25",
            "x = \\tan^{-1}(1.25) \\approx 0.896 \\text{ rad}",
            "\\text{Tangent is positive in Q1 and Q3.}",
            "x_1 \\approx 0.896",
            "x_2 = \\pi + 0.896 \\approx 4.038"
          ]
        },
        {
          id: "2c",
          question: "sec x = -4",
          steps: [
            "\\cos x = -\\frac{1}{4} = -0.25",
            "x = \\cos^{-1}(-0.25) \\approx 1.823 \\text{ rad}",
            "\\text{Cosine is negative in Q2 and Q3.}",
            "x_1 \\approx 1.823",
            "x_2 = 2\\pi - 1.823 \\approx 4.460"
          ]
        },
        {
          id: "2d",
          question: "2cot x + 3 = 0",
          steps: [
            "\\cot x = -1.5 \\implies \\tan x = -\\frac{1}{1.5} = -\\frac{2}{3}",
            "\\text{Principal value: } \\tan^{-1}(-2/3) \\approx -0.588 \\text{ rad}",
            "\\text{Tangent is negative in Q2 and Q4.}",
            "x_1 = \\pi - 0.588 \\approx 2.554",
            "x_2 = 2\\pi - 0.588 \\approx 5.695"
          ]
        }
      ]
    },
    {
      sectionNumber: 3,
      instruction: "Solve each of these equations for 0° ≤ x ≤ 180°.",
      problems: [
        {
          id: "3a",
          question: "sec 2x = 1.6",
          steps: [
            "\\cos 2x = \\frac{1}{1.6} = 0.625",
            "\\text{Domain for } 2x \\text{ is } 0^\\circ \\le 2x \\le 360^\\circ.",
            "2x = \\cos^{-1}(0.625) \\approx 51.32^\\circ",
            "\\text{Cosine is positive in Q1 and Q4.}",
            "2x_1 \\approx 51.32^\\circ \\implies x_1 \\approx 25.66^\\circ",
            "2x_2 = 360^\\circ - 51.32^\\circ = 308.68^\\circ \\implies x_2 \\approx 154.34^\\circ"
          ]
        },
        {
          id: "3b",
          question: "cosec 2x = 5",
          steps: [
            "\\sin 2x = 0.2",
            "\\text{Domain for } 2x \\text{ is } 0^\\circ \\le 2x \\le 360^\\circ.",
            "2x = \\sin^{-1}(0.2) \\approx 11.54^\\circ",
            "\\text{Sine is positive in Q1 and Q2.}",
            "2x_1 \\approx 11.54^\\circ \\implies x_1 \\approx 5.77^\\circ",
            "2x_2 = 180^\\circ - 11.54^\\circ = 168.46^\\circ \\implies x_2 \\approx 84.23^\\circ"
          ]
        },
        {
          id: "3c",
          question: "cot 2x = -1",
          steps: [
            "\\tan 2x = -1",
            "\\text{Domain for } 2x \\text{ is } 0^\\circ \\le 2x \\le 360^\\circ.",
            "\\text{Reference angle is } 45^\\circ. \\text{ Tangent is negative in Q2 and Q4.}",
            "2x_1 = 180^\\circ - 45^\\circ = 135^\\circ \\implies x_1 = 67.5^\\circ",
            "2x_2 = 360^\\circ - 45^\\circ = 315^\\circ \\implies x_2 = 157.5^\\circ"
          ]
        },
        {
          id: "3d",
          question: "5cosec 2x = -7",
          steps: [
            "\\cosec 2x = -\\frac{7}{5} \\implies \\sin 2x = -\\frac{5}{7}",
            "\\text{Principal value: } \\sin^{-1}(-5/7) \\approx -45.58^\\circ",
            "\\text{Domain for } 2x \\text{ is } 0^\\circ \\le 2x \\le 360^\\circ. \\text{ Sine is negative in Q3 and Q4.}",
            "2x_1 = 180^\\circ - (-45.58^\\circ) = 225.58^\\circ \\implies x_1 \\approx 112.79^\\circ",
            "2x_2 = 360^\\circ - 45.58^\\circ = 314.42^\\circ \\implies x_2 \\approx 157.21^\\circ"
          ]
        }
      ]
    },
    {
      sectionNumber: 4,
      instruction: "Solve each of these equations for the given domains.",
      problems: [
        {
          id: "4a",
          question: "\\sec(x - 30^\\circ) = 3 \\text{ for } 0^\\circ \\le x \\le 360^\\circ",
          steps: [
            "\\cos(x - 30^\\circ) = \\frac{1}{3}",
            "\\text{Let } u = x - 30^\\circ. \\text{ Domain for } u \\text{ is } -30^\\circ \\le u \\le 330^\\circ.",
            "u = \\cos^{-1}(1/3) \\approx 70.53^\\circ, 289.47^\\circ",
            "x_1 - 30^\\circ = 70.53^\\circ \\implies x_1 \\approx 100.53^\\circ",
            "x_2 - 30^\\circ = 289.47^\\circ \\implies x_2 \\approx 319.47^\\circ"
          ]
        },
        {
          id: "4b",
          question: "\\cosec(2x + 45^\\circ) = -5 \\text{ for } 0^\\circ \\le x \\le 180^\\circ",
          steps: [
            "\\sin(2x + 45^\\circ) = -0.2",
            "\\text{Let } u = 2x + 45^\\circ. \\text{ For } 0^\\circ \\le x \\le 180^\\circ, \\text{ domain for } u \\text{ is } 45^\\circ \\le u \\le 405^\\circ.",
            "\\text{Principal value: } \\sin^{-1}(-0.2) \\approx -11.54^\\circ",
            "\\text{Valid values in domain: } u_1 = 180 - (-11.54) = 191.54^\\circ, u_2 = 360 - 11.54 = 348.46^\\circ",
            "2x_1 + 45^\\circ = 191.54^\\circ \\implies 2x_1 = 146.54^\\circ \\implies x_1 \\approx 73.27^\\circ",
            "2x_2 + 45^\\circ = 348.46^\\circ \\implies 2x_2 = 303.46^\\circ \\implies x_2 \\approx 151.73^\\circ"
          ]
        },
        {
          id: "4c",
          question: "\\cot\\left(x + \\frac{\\pi}{3}\\right) = 2 \\text{ for } 0 < x < 2\\pi",
          steps: [
            "\\tan\\left(x + \\frac{\\pi}{3}\\right) = 0.5",
            "\\text{Let } u = x + \\frac{\\pi}{3}. \\text{ Domain for } u \\text{ is } \\frac{\\pi}{3} < u < \\frac{7\\pi}{3}.",
            "u = \\tan^{-1}(0.5) \\approx 0.4636 \\text{ rad}",
            "\\text{Valid values in domain: } u_1 = \\pi + 0.4636 \\approx 3.605, \\quad u_2 = 2\\pi + 0.4636 \\approx 6.747",
            "x_1 + \\frac{\\pi}{3} = 3.605 \\implies x_1 \\approx 3.605 - 1.047 \\approx 2.558 \\text{ rad}",
            "x_2 + \\frac{\\pi}{3} = 6.747 \\implies x_2 \\approx 6.747 - 1.047 \\approx 5.700 \\text{ rad}"
          ]
        },
        {
          id: "4d",
          question: "3\\sec(2x + 3) = 4 \\text{ for } 0 < x < \\pi",
          steps: [
            "\\sec(2x + 3) = \\frac{4}{3} \\implies \\cos(2x + 3) = 0.75",
            "\\text{Let } u = 2x + 3. \\text{ For } 0 < x < \\pi, \\text{ domain for } u \\text{ is } 3 < u < 2\\pi + 3 \\approx 9.283.",
            "u = \\cos^{-1}(0.75) \\approx 0.7227 \\text{ rad}",
            "\\text{Valid values in domain: } u_1 = 2\\pi - 0.7227 \\approx 5.560, \\quad u_2 = 2\\pi + 0.7227 \\approx 7.006",
            "2x_1 + 3 = 5.560 \\implies 2x_1 = 2.560 \\implies x_1 \\approx 1.28 \\text{ rad}",
            "2x_2 + 3 = 7.006 \\implies 2x_2 = 4.006 \\implies x_2 \\approx 2.00 \\text{ rad}"
          ]
        }
      ]
    },
    {
      sectionNumber: 5,
      instruction: "Solve each of these equations for 0° ≤ x ≤ 360°.",
      problems: [
        {
          id: "5a",
          question: "\\sec^2 x = 4",
          steps: [
            "\\sec x = \\pm 2 \\implies \\cos x = \\pm \\frac{1}{2}",
            "\\text{For } \\cos x = 0.5 \\text{ (Q1, Q4): } x = 60^\\circ, 300^\\circ",
            "\\text{For } \\cos x = -0.5 \\text{ (Q2, Q3): } x = 120^\\circ, 240^\\circ",
            "x = 60^\\circ, 120^\\circ, 240^\\circ, 300^\\circ"
          ]
        },
        {
          id: "5b",
          question: "9\\cot^2 x = 4",
          steps: [
            "\\cot^2 x = \\frac{4}{9} \\implies \\tan^2 x = \\frac{9}{4}",
            "\\tan x = \\pm \\frac{3}{2} = \\pm 1.5",
            "\\text{For } \\tan x = 1.5 \\text{ (Q1, Q3): } x \\approx 56.31^\\circ, 236.31^\\circ",
            "\\text{For } \\tan x = -1.5 \\text{ (Q2, Q4): } x \\approx 123.69^\\circ, 303.69^\\circ"
          ]
        },
        {
          id: "5c",
          question: "16\\cot^2\\left(\\frac{1}{2}x\\right) = 9",
          steps: [
            "\\cot^2\\left(\\frac{x}{2}\\right) = \\frac{9}{16} \\implies \\tan^2\\left(\\frac{x}{2}\\right) = \\frac{16}{9}",
            "\\tan\\left(\\frac{x}{2}\\right) = \\pm \\frac{4}{3}",
            "\\text{Domain for } x \\text{ is } 0^\\circ \\le x \\le 360^\\circ, \\text{ so for } \\frac{x}{2} \\text{ it is } 0^\\circ \\le \\frac{x}{2} \\le 180^\\circ.",
            "\\text{For } \\tan\\left(\\frac{x}{2}\\right) = 1.333 \\text{ (Q1): } \\frac{x}{2} \\approx 53.13^\\circ \\implies x \\approx 106.26^\\circ",
            "\\text{For } \\tan\\left(\\frac{x}{2}\\right) = -1.333 \\text{ (Q2): } \\frac{x}{2} \\approx 126.87^\\circ \\implies x \\approx 253.74^\\circ"
          ]
        }
      ]
    },
    {
      sectionNumber: 6,
      instruction: "Solve each of these equations for 0° ≤ x ≤ 360°.",
      problems: [
        {
          id: "6a",
          question: "3\\tan^2 x - sec x - 1 = 0",
          steps: [
            "\\text{Use } \\tan^2 x = \\sec^2 x - 1:",
            "3(\\sec^2 x - 1) - \\sec x - 1 = 0 \\implies 3\\sec^2 x - \\sec x - 4 = 0",
            "\\text{Factorise:  (3sec x - 4)(sec x + 1) = 0}",
            "\\text{Case 1: } \\sec x = 4/3 \\implies \\cos x = 0.75 \\implies x \\approx 41.41^\\circ, 318.59^\\circ",
            "\\text{Case 2: } \\sec x = -1 \\implies \\cos x = -1 \\implies x = 180^\\circ"
          ]
        },
        {
          id: "6b",
          question: "4\\tan^2 x + 8\\sec x = 1",
          steps: [
            "\\text{Use } \\tan^2 x = \\sec^2 x - 1:",
            "4(\\sec^2 x - 1) + 8\\sec x = 1 \\implies 4\\sec^2 x + 8\\sec x - 5 = 0",
            "\\text{Factorise: (2sec x + 5)(2sec x - 1) = 0}",
            "\\text{Case 1: } \\sec x = -5/2 \\implies \\cos x = -0.4 \\implies x \\approx 113.58^\\circ, 246.42^\\circ",
            "\\text{Case 2: } \\sec x = 1/2 \\implies \\cos x = 2 \\text{ (Reject, no solution)}"
          ]
        },
        {
          id: "6c",
          question: "2\\sec^2 x = 5\\tan x + 5",
          steps: [
            "\\text{Use } \\sec^2 x = 1 + \\tan^2 x:",
            "2(1 + \\tan^2 x) = 5\\tan x + 5 \\implies 2\\tan^2 x - 5\\tan x - 3 = 0",
            "\\text{Factorise: (2tan x + 1)(tan x - 3) = 0}",
            "\\text{Case 1: } \\tan x = -0.5 \\implies x \\approx 153.43^\\circ, 333.43^\\circ",
            "\\text{Case 2: } \\tan x = 3 \\implies x \\approx 71.57^\\circ, 251.57^\\circ"
          ]
        },
        {
          id: "6d",
          question: "2\\cot^2 x - 5\\cosec x - 1 = 0",
          steps: [
            "\\text{Use } \\cot^2 x = \\cosec^2 x - 1:",
            "2(\\cosec^2 x - 1) - 5\\cosec x - 1 = 0 \\implies 2\\cosec^2 x - 5\\cosec x - 3 = 0",
            "\\text{Factorise:  (2cosec x + 1)(cosec x - 3) = 0}",
            "\\text{Case 1: } \\cosec x = -1/2 \\implies \\sin x = -2 \\text{ (Reject, no solution)}",
            "\\text{Case 2: } \\cosec x = 3 \\implies \\sin x = 1/3 \\implies x \\approx 19.47^\\circ, 160.53^\\circ"
          ]
        },
        {
          id: "6e",
          question: "6cos x + 6sec x = 13",
          steps: [
            "6\\cos x + \\frac{6}{\\cos x} = 13",
            "\\text{Multiply by } \\cos x: \\quad 6\\cos^2 x - 13\\cos x + 6 = 0",
            "\\text{Factorise: (2cos x - 3)(3cos x - 2) = 0}",
            "\\text{Case 1: } \\cos x = 3/2 \\text{ (Reject)}",
            "\\text{Case 2: } \\cos x = 2/3 \\implies x \\approx 48.19^\\circ, 311.81^\\circ"
          ]
        },
        {
          id: "6f",
          question: "cot x + 6sin x - 2cos x = 3",
          steps: [
            "\\frac{\\cos x}{\\sin x} - 2\\cos x + 6\\sin x - 3 = 0",
            "\\text{Factorise by grouping:}",
            "\\cos x \\left(\\frac{1}{\\sin x} - 2\\right) + 3(2\\sin x - 1) = 0",
            "\\cos x \\left(\\frac{1 - 2\\sin x}{\\sin x}\\right) - 3(1 - 2\\sin x) = 0",
            "(1 - 2\\sin x) \\left(\\frac{\\cos x}{\\sin x} - 3\\right) = 0",
            "\\text{Case 1: } 1 - 2\\sin x = 0 \\implies \\sin x = 0.5 \\implies x = 30^\\circ, 150^\\circ",
            "\\text{Case 2: } \\cot x = 3 \\implies \\tan x = 1/3 \\implies x \\approx 18.43^\\circ, 198.43^\\circ"
          ]
        },
        {
          id: "6g",
          question: "3cot x = 2sin x",
          steps: [
            "3\\frac{\\cos x}{\\sin x} = 2\\sin x \\implies 3\\cos x = 2\\sin^2 x",
            "\\text{Use } \\sin^2 x = 1 - \\cos^2 x:",
            "3\\cos x = 2(1 - \\cos^2 x) \\implies 2\\cos^2 x + 3\\cos x - 2 = 0",
            "\\text{Factorise: (2cos x - 1)(cos x + 2) = 0}",
            "\\text{Case 1: } \\cos x = 0.5 \\implies x = 60^\\circ, 300^\\circ",
            "\\text{Case 2: } \\cos x = -2 \\text{ (Reject)}"
          ]
        },
        {
          id: "6h",
          question: "12sec x - 10cos x - 9tan x = 0",
          steps: [
            "\\frac{12}{\\cos x} - 10\\cos x - \\frac{9\\sin x}{\\cos x} = 0",
            "\\text{Multiply by } \\cos x: \\quad 12 - 10\\cos^2 x - 9\\sin x = 0",
            "\\text{Use } \\cos^2 x = 1 - \\sin^2 x:",
            "12 - 10(1 - \\sin^2 x) - 9\\sin x = 0 \\implies 10\\sin^2 x - 9\\sin x + 2 = 0",
            "\\text{Factorise: (5sin x - 2)(2sin x - 1) = 0}",
            "\\text{Case 1: } \\sin x = 0.4 \\implies x \\approx 23.58^\\circ, 156.42^\\circ",
            "\\text{Case 2: } \\sin x = 0.5 \\implies x = 30^\\circ, 150^\\circ"
          ]
        }
      ]
    }
  ]
};

export default exercise98Solutions;