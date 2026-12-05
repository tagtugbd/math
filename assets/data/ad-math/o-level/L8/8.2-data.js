/**
 * 8.2-data.js
 * Data structure for Exercise 8.2 (Arc Length and Perimeter)
 * 
 * Note: String values are formatted with LaTeX syntax.
 */

const exercise82Solutions = {
  title: "8.2: Arc Length and Perimeter",
  subtitle: "Calculating arc lengths and sector perimeters using radians",
  description: "Learn how to calculate the length of an arc and the perimeter of circular sectors and segments. This lesson covers applying the formula s = rθ, finding missing angles or radii given the arc length, and solving geometric problems involving sectors within other shapes.",

  sections: [
    {
      sectionNumber: 1,
      instruction: "Find, in terms of \\(\\pi\\), the arc length of a circular sector of",
      problems: [
        {
          id: "1a",
          question: "\\text{radius } 6\\text{cm and angle } \\frac{\\pi}{4}",
          steps: [
            "\\text{Formula: } s = r\\theta",
            "s = 6 \\times \\frac{\\pi}{4}",
            "s = \\frac{6\\pi}{4} = \\frac{3\\pi}{2} \\text{ cm}"
          ]
        },
        {
          id: "1b",
          question: "\\text{radius } 5\\text{cm and angle } \\frac{2\\pi}{5}",
          steps: [
            "s = 5 \\times \\frac{2\\pi}{5}",
            "s = 2\\pi \\text{ cm}"
          ]
        },
        {
          id: "1c",
          question: "\\text{radius } 10\\text{cm and angle } \\frac{3\\pi}{8}",
          steps: [
            "s = 10 \\times \\frac{3\\pi}{8}",
            "s = \\frac{30\\pi}{8} = \\frac{15\\pi}{4} \\text{ cm}"
          ]
        },
        {
          id: "1d",
          question: "\\text{radius } 18\\text{cm and angle } \\frac{5\\pi}{6}",
          steps: [
            "s = 18 \\times \\frac{5\\pi}{6}",
            "s = 3 \\times 5\\pi = 15\\pi \\text{ cm}"
          ]
        }
      ]
    },
    {
      sectionNumber: 2,
      instruction: "Find the arc length of a circular sector of",
      problems: [
        {
          id: "2a",
          question: "\\text{radius } 8\\text{cm and angle } 1.2 \\text{ radians}",
          steps: [
            "s = r\\theta",
            "s = 8 \\times 1.2",
            "s = 9.6 \\text{ cm}"
          ]
        },
        {
          id: "2b",
          question: "\\text{radius } 2.5\\text{cm and angle } 0.8 \\text{ radians}",
          steps: [
            "s = 2.5 \\times 0.8",
            "s = 2.0 \\text{ cm}"
          ]
        }
      ]
    },
    {
      sectionNumber: 3,
      instruction: "Find, in radians, the angle of a circular sector of",
      problems: [
        {
          id: "3a",
          question: "\\text{radius } 4\\text{cm and arc length } 5\\text{cm}",
          steps: [
            "\\text{Formula: } \\theta = \\frac{s}{r}",
            "\\theta = \\frac{5}{4}",
            "\\theta = 1.25 \\text{ radians}"
          ]
        },
        {
          id: "3b",
          question: "\\text{radius } 9\\text{cm and arc length } 13.5\\text{cm}",
          steps: [
            "\\theta = \\frac{13.5}{9}",
            "\\theta = 1.5 \\text{ radians}"
          ]
        }
      ]
    },
    {
      sectionNumber: 4,
      instruction: "Find the perimeter of each of these circular sectors.",
      problems: [
        {
          id: "4a",
          question: "\\text{Radius } 4\\text{ cm, angle } 1.1 \\text{ rad}",
          steps: [
            "\\text{Perimeter} = 2r + s = 2r + r\\theta",
            "P = 2(4) + 4(1.1)",
            "P = 8 + 4.4 = 12.4 \\text{ cm}"
          ]
        },
        {
          id: "4b",
          question: "\\text{Radius } 8\\text{ cm, angle } 2 \\text{ rad}",
          steps: [
            "P = 2(8) + 8(2)",
            "P = 16 + 16 = 32 \\text{ cm}"
          ]
        },
        {
          id: "4c",
          question: "\\text{Radius } 5\\text{ cm, angle } 4.2 \\text{ rad}",
          steps: [
            "P = 2(5) + 5(4.2)",
            "P = 10 + 21 = 31 \\text{ cm}"
          ]
        }
      ]
    },
    {
      sectionNumber: 5,
      instruction: "ABCD is a rectangle with AB = 6 cm and BC = 16 cm. O is the midpoint of BC. OAED is a sector of a circle, centre O. Find:",
      problems: [
        {
          id: "5a",
          question: "\\text{Length } AO",
          steps: [
            "\\text{Since O is the midpoint of BC, } BO = \\frac{16}{2} = 8 \\text{ cm.}",
            "\\text{In right-angled triangle } ABO:",
            "AO^2 = AB^2 + BO^2",
            "AO^2 = 6^2 + 8^2 = 36 + 64 = 100",
            "AO = 10 \\text{ cm}"
          ]
        },
        {
          id: "5b",
          question: "\\text{Angle } AOD, \\text{ in radians}",
          steps: [
            "\\text{In } \\triangle ABO, \\text{ let } \\angle AOB = \\alpha.",
            "\\tan \\alpha = \\frac{6}{8} = 0.75 \\implies \\alpha \\approx 0.6435 \\text{ rad}",
            "\\text{By symmetry, } \\angle DOC = \\alpha.",
            "\\angle AOD = \\pi - 2\\alpha \\quad (\\text{angles on a straight line})",
            "\\angle AOD = \\pi - 2(0.6435) \\approx 3.1416 - 1.2870 = 1.8546 \\text{ rad}",
            "\\approx 1.85 \\text{ rad (3 s.f.)}"
          ]
        },
        {
          id: "5c",
          question: "\\text{Perimeter of the shaded region}",
          steps: [
            "\\text{The perimeter consists of } AB, BC, CD \\text{ and arc } AD.",
            "AB = 6 \\text{ cm}, BC = 16 \\text{ cm}, CD = 6 \\text{ cm}",
            "\\text{Arc } AD = r\\theta = 10 \\times 1.8546 = 18.546 \\text{ cm}",
            "\\text{Perimeter} = 6 + 16 + 6 + 18.546",
            "= 46.546 \\approx 46.5 \\text{ cm (3 s.f.)}"
          ]
        }
      ]
    },
    {
      sectionNumber: 6,
      instruction: "Find:",
      problems: [
        {
          id: "6a",
          question: "\\text{The length of arc } AB",
          steps: [
            "\\text{Radius } r = 10 \\text{ cm, angle } \\theta = 2.3 \\text{ rad}",
            "s = r\\theta",
            "s = 10 \\times 2.3 = 23 \\text{ cm}"
          ]
        },
        {
          id: "6b",
          question: "\\text{The length of chord } AB",
          steps: [
            "\\text{Drop a perpendicular from } O \\text{ to } AB \\text{ to bisect it.}",
            "\\text{Half-angle} = \\frac{2.3}{2} = 1.15 \\text{ rad}",
            "\\text{Half-chord} = 10\\sin(1.15)",
            "\\text{Chord } AB = 2 \\times 10\\sin(1.15) = 20\\sin(1.15)",
            "= 20 \\times 0.91276 \\approx 18.255 \\text{ cm}",
            "\\approx 18.3 \\text{ cm (3 s.f.)}"
          ]
        },
        {
          id: "6c",
          question: "\\text{The perimeter of the shaded segment}",
          steps: [
            "\\text{Perimeter} = \\text{Arc } AB + \\text{Chord } AB",
            "P = 23 + 18.255",
            "P = 41.255 \\approx 41.3 \\text{ cm (3 s.f.)}"
          ]
        }
      ]
    },
    {
      sectionNumber: 7,
      instruction: "Triangle EFG is isosceles with EG = FG = 16cm. GH is an arc of a circle, centre F, with angle HFG = 0.85 radians. Find:",
      problems: [
        {
          id: "7a",
          question: "\\text{The length of arc } GH",
          steps: [
            "\\text{Arc } GH \\text{ is part of a circle with centre } F \\text{ and radius } FG = 16.",
            "s = r\\theta",
            "s = 16 \\times 0.85 = 13.6 \\text{ cm}"
          ]
        },
        {
          id: "7b",
          question: "\\text{The length of } EF",
          steps: [
            "\\text{Drop a perpendicular from } G \\text{ to } EF \\text{ to meet at } M.",
            "\\text{In right } \\triangle GMF, \\cos(0.85) = \\frac{FM}{FG}",
            "FM = 16\\cos(0.85) \\approx 16 \\times 0.65998 = 10.5597 \\text{ cm}",
            "\\text{Since } \\triangle EFG \\text{ is isosceles, } EF = 2 \\times FM",
            "EF = 2 \\times 10.5597 = 21.1194 \\approx 21.1 \\text{ cm (3 s.f.)}"
          ]
        },
        {
          id: "7c",
          question: "\\text{The perimeter of the shaded region}",
          steps: [
            "\\text{The shaded region is bounded by } EH, \\text{ arc } GH, \\text{ and } EG.",
            "HF = FG = 16 \\text{ cm (radii of the sector)}",
            "EH = EF - HF = 21.1194 - 16 = 5.1194 \\text{ cm}",
            "\\text{Arc } GH = 13.6 \\text{ cm}",
            "EG = 16 \\text{ cm}",
            "\\text{Perimeter} = 5.1194 + 13.6 + 16 = 34.7194",
            "\\approx 34.7 \\text{ cm (3 s.f.)}"
          ]
        }
      ]
    }
  ]
};

export default exercise82Solutions;