/**
 * 7.1-data.js
 * Data structure for Exercise 7.1 (Coordinate Geometry of Circles)
 * 
 * Note: String values are formatted with LaTeX syntax.
 */

const exercise71Solutions = {
  title: "7.1: Coordinate Geometry of Circles",
  subtitle: "Equations, centres, radii, and tangents",
  description: "Master the coordinate geometry of circles. This lesson covers finding the centre and radius from standard and general equations, determining the equation of a circle given specific geometric conditions, and finding equations of tangents using perpendicular gradients.",

  sections: [
    {
      sectionNumber: 1,
      instruction: "Find the centre and the radius of each of the following circles.",
      problems: [
        {
          id: "1a",
          question: "x^2 + y^2 = 25",
          steps: [
            "\\text{Standard form: } (x - h)^2 + (y - k)^2 = r^2",
            "\\text{Comparing forms: } (x - 0)^2 + (y - 0)^2 = 5^2",
            "\\text{Centre } = (0, 0), \\text{ Radius } = 5"
          ]
        },
        {
          id: "1b",
          question: "x^2 + y^2 = 81",
          steps: [
            "x^2 + y^2 = 9^2",
            "\\text{Centre } = (0, 0), \\text{ Radius } = 9"
          ]
        },
        {
          id: "1c",
          question: "x^2 + y^2 = 48",
          steps: [
            "x^2 + y^2 = (\\sqrt{48})^2 = (4\\sqrt{3})^2",
            "\\text{Centre } = (0, 0), \\text{ Radius } = 4\\sqrt{3}"
          ]
        },
        {
          id: "1d",
          question: "2x^2 + 2y^2 = 64",
          steps: [
            "\\text{Divide the entire equation by 2:}",
            "x^2 + y^2 = 32",
            "x^2 + y^2 = (\\sqrt{32})^2 = (4\\sqrt{2})^2",
            "\\text{Centre } = (0, 0), \\text{ Radius } = 4\\sqrt{2}"
          ]
        },
        {
          id: "1e",
          question: "x^2 + (y - 3)^2 = 1",
          steps: [
            "(x - 0)^2 + (y - 3)^2 = 1^2",
            "\\text{Centre } = (0, 3), \\text{ Radius } = 1"
          ]
        },
        {
          id: "1f",
          question: "(x - 5)^2 + y^2 = 9",
          steps: [
            "(x - 5)^2 + (y - 0)^2 = 3^2",
            "\\text{Centre } = (5, 0), \\text{ Radius } = 3"
          ]
        },
        {
          id: "1g",
          question: "(x + 7)^2 + y^2 = 18",
          steps: [
            "(x - (-7))^2 + (y - 0)^2 = (\\sqrt{18})^2 = (3\\sqrt{2})^2",
            "\\text{Centre } = (-7, 0), \\text{ Radius } = 3\\sqrt{2}"
          ]
        },
        {
          id: "1h",
          question: "(x + 1)^2 + (y - 2)^2 = 100",
          steps: [
            "(x - (-1))^2 + (y - 2)^2 = 10^2",
            "\\text{Centre } = (-1, 2), \\text{ Radius } = 10"
          ]
        },
        {
          id: "1i",
          question: "(x - 2)^2 + (y + 4)^2 = 9",
          steps: [
            "(x - 2)^2 + (y - (-4))^2 = 3^2",
            "\\text{Centre } = (2, -4), \\text{ Radius } = 3"
          ]
        },
        {
          id: "1j",
          question: "(x + 3)^2 + (y + 4)^2 = 27",
          steps: [
            "(x - (-3))^2 + (y - (-4))^2 = (\\sqrt{27})^2 = (3\\sqrt{3})^2",
            "\\text{Centre } = (-3, -4), \\text{ Radius } = 3\\sqrt{3}"
          ]
        }
      ]
    },
    {
      sectionNumber: 2,
      instruction: "Find the equation of each of the following circles.",
      problems: [
        {
          id: "2a",
          question: "\\text{centre } (0, 0), \\text{ radius } 4",
          steps: [
            "\\text{Equation: } (x - h)^2 + (y - k)^2 = r^2",
            "(x - 0)^2 + (y - 0)^2 = 4^2",
            "x^2 + y^2 = 16"
          ]
        },
        {
          id: "2b",
          question: "\\text{centre } (3, -1), \\text{ radius } 6",
          steps: [
            "(x - 3)^2 + (y - (-1))^2 = 6^2",
            "(x - 3)^2 + (y + 1)^2 = 36"
          ]
        },
        {
          id: "2c",
          question: "\\text{centre } (2, -5), \\text{ radius } 2\\sqrt{5}",
          steps: [
            "(x - 2)^2 + (y - (-5))^2 = (2\\sqrt{5})^2",
            "(x - 2)^2 + (y + 5)^2 = 4 \\times 5",
            "(x - 2)^2 + (y + 5)^2 = 20"
          ]
        },
        {
          id: "2d",
          question: "\\text{centre } \\left(-\\frac{1}{2}, -\\frac{3}{2}\\right), \\text{ radius } 4",
          steps: [
            "\\left(x - \\left(-\\frac{1}{2}\\right)\\right)^2 + \\left(y - \\left(-\\frac{3}{2}\\right)\\right)^2 = 4^2",
            "\\left(x + \\frac{1}{2}\\right)^2 + \\left(y + \\frac{3}{2}\\right)^2 = 16"
          ]
        }
      ]
    },
    {
      sectionNumber: 3,
      instruction: "Find the centre and the radius of each of the following circles.",
      problems: [
        {
          id: "3a",
          question: "x^2 + y^2 - 4x + 10y + 25 = 0",
          steps: [
            "\\text{Group terms: } (x^2 - 4x) + (y^2 + 10y) = -25",
            "\\text{Complete the square: } (x^2 - 4x + 4) + (y^2 + 10y + 25) = -25 + 4 + 25",
            "(x - 2)^2 + (y + 5)^2 = 4",
            "\\text{Centre } = (2, -5), \\text{ Radius } = 2"
          ]
        },
        {
          id: "3b",
          question: "x^2 + y^2 + 14x - 8y + 40 = 0",
          steps: [
            "(x^2 + 14x) + (y^2 - 8y) = -40",
            "(x^2 + 14x + 49) + (y^2 - 8y + 16) = -40 + 49 + 16",
            "(x + 7)^2 + (y - 4)^2 = 25",
            "\\text{Centre } = (-7, 4), \\text{ Radius } = 5"
          ]
        },
        {
          id: "3c",
          question: "x^2 + y^2 + 4x + 12y + 4 = 0",
          steps: [
            "(x^2 + 4x) + (y^2 + 12y) = -4",
            "(x^2 + 4x + 4) + (y^2 + 12y + 36) = -4 + 4 + 36",
            "(x + 2)^2 + (y + 6)^2 = 36",
            "\\text{Centre } = (-2, -6), \\text{ Radius } = 6"
          ]
        },
        {
          id: "3d",
          question: "x^2 + y^2 - 2x - 16y + 33 = 0",
          steps: [
            "(x^2 - 2x) + (y^2 - 16y) = -33",
            "(x^2 - 2x + 1) + (y^2 - 16y + 64) = -33 + 1 + 64",
            "(x - 1)^2 + (y - 8)^2 = 32",
            "\\text{Centre } = (1, 8), \\text{ Radius } = \\sqrt{32} = 4\\sqrt{2}"
          ]
        },
        {
          id: "3e",
          question: "4x^2 + 4y^2 - 4x - 16y + 1 = 0",
          steps: [
            "\\text{Divide by 4: } x^2 + y^2 - x - 4y + \\frac{1}{4} = 0",
            "(x^2 - x) + (y^2 - 4y) = -\\frac{1}{4}",
            "(x^2 - x + \\frac{1}{4}) + (y^2 - 4y + 4) = -\\frac{1}{4} + \\frac{1}{4} + 4",
            "(x - \\frac{1}{2})^2 + (y - 2)^2 = 4",
            "\\text{Centre } = (\\frac{1}{2}, 2), \\text{ Radius } = 2"
          ]
        },
        {
          id: "3f",
          question: "4x^2 + 4y^2 + 24x - 12y + 13 = 0",
          steps: [
            "\\text{Divide by 4: } x^2 + y^2 + 6x - 3y + \\frac{13}{4} = 0",
            "(x^2 + 6x) + (y^2 - 3y) = -\\frac{13}{4}",
            "(x^2 + 6x + 9) + (y^2 - 3y + \\frac{9}{4}) = -\\frac{13}{4} + 9 + \\frac{9}{4}",
            "(x + 3)^2 + (y - \\frac{3}{2})^2 = 8",
            "\\text{Centre } = (-3, \\frac{3}{2}), \\text{ Radius } = \\sqrt{8} = 2\\sqrt{2}"
          ]
        }
      ]
    },
    {
      sectionNumber: 4,
      instruction: "Find the equation of the circle with centre (3, 2) passing through the point (7, 5).",
      problems: [
        {
          id: "4",
          question: "\\text{Centre } (3,2), \\text{ point } (7,5)",
          steps: [
            "\\text{Radius } r = \\sqrt{(7 - 3)^2 + (5 - 2)^2}",
            "r = \\sqrt{4^2 + 3^2} = \\sqrt{16 + 9} = \\sqrt{25} = 5",
            "\\text{Equation: } (x - 3)^2 + (y - 2)^2 = 25"
          ]
        }
      ]
    },
    {
      sectionNumber: 5,
      instruction: "A diameter of a circle has its end points at A(5, -3) and B(15, 5). Find the equation of the circle.",
      problems: [
        {
          id: "5",
          question: "\\text{Diameter AB}",
          steps: [
            "\\text{Centre } C = \\text{midpoint of } AB = \\left(\\frac{5+15}{2}, \\frac{-3+5}{2}\\right) = (10, 1)",
            "\\text{Radius } r = \\text{distance from } C \\text{ to } A = \\sqrt{(10-5)^2 + (1 - (-3))^2}",
            "r = \\sqrt{5^2 + 4^2} = \\sqrt{25 + 16} = \\sqrt{41}",
            "\\text{Equation: } (x - 10)^2 + (y - 1)^2 = 41"
          ]
        }
      ]
    },
    {
      sectionNumber: 6,
      instruction: "Sketch the circle (x - 4)² + (y - 5)² = 16.",
      problems: [
        {
          id: "6",
          question: "\\text{Sketch the circle}",
          steps: [
            "\\text{Centre } = (4, 5)",
            "\\text{Radius } = 4",
            "\\text{The circle touches the x-axis at } (4, 1) \\text{ since } 5 - 4 = 1.",
            "\\text{The highest point is } (4, 9).",
            "\\text{The leftmost point is } (0, 5) \\text{ (touches y-axis since } 4 - 4 = 0).",
            "\\text{The rightmost point is } (8, 5)."
          ]
        }
      ]
    },
    {
      sectionNumber: 7,
      instruction: "Find the equation of the circle that touches the y-axis and whose centre is (-3, 2).",
      problems: [
        {
          id: "7",
          question: "\\text{Centre } (-3, 2), \\text{ tangent to y-axis}",
          steps: [
            "\\text{Since the circle touches the y-axis, the radius is the absolute x-coordinate of the centre.}",
            "r = |-3| = 3",
            "\\text{Equation: } (x - (-3))^2 + (y - 2)^2 = 3^2",
            "(x + 3)^2 + (y - 2)^2 = 9"
          ]
        }
      ]
    },
    {
      sectionNumber: 8,
      instruction: "Show that x² + y² + 8x - 14y = 10 can be written in the form (x - a)² + (y - b)² = r² where a, b and r are constants to be found. Hence, write down the coordinates of the centre of the circle and also the radius of the circle.",
      problems: [
        {
          id: "8",
          question: "x^2 + y^2 + 8x - 14y = 10",
          steps: [
            "(x^2 + 8x) + (y^2 - 14y) = 10",
            "\\text{Complete the square: } (x^2 + 8x + 16) + (y^2 - 14y + 49) = 10 + 16 + 49",
            "(x + 4)^2 + (y - 7)^2 = 75",
            "\\text{This is in the form } (x - a)^2 + (y - b)^2 = r^2 \\text{ with } a = -4, b = 7, r = \\sqrt{75} = 5\\sqrt{3}.",
            "\\text{Centre } = (-4, 7), \\text{ Radius } = 5\\sqrt{3}"
          ]
        }
      ]
    },
    {
      sectionNumber: 9,
      instruction: "The points A(-9, -1) and B(3, -5) lie on the circumference of a circle. Show that the centre of the circle lies on the line y = 3x + 6.",
      problems: [
        {
          id: "9",
          question: "\\text{Perpendicular bisector of AB}",
          steps: [
            "\\text{The centre lies on the perpendicular bisector of chord AB.}",
            "\\text{Midpoint of AB} = \\left(\\frac{-9+3}{2}, \\frac{-1-5}{2}\\right) = (-3, -3)",
            "\\text{Gradient of AB} = \\frac{-5 - (-1)}{3 - (-9)} = \\frac{-4}{12} = -\\frac{1}{3}",
            "\\text{Gradient of perpendicular bisector} = 3",
            "\\text{Equation: } y - (-3) = 3(x - (-3))",
            "y + 3 = 3x + 9",
            "y = 3x + 6 \\quad \\text{(Shown)}"
          ]
        }
      ]
    },
    {
      sectionNumber: 10,
      instruction: "Find the equation of the circle that passes through the point (5, -2) and has the same centre as the circle x² + y² - 4x + 8y - 40 = 0.",
      problems: [
        {
          id: "10",
          question: "\\text{New circle through } (5, -2)",
          steps: [
            "\\text{Find centre of given circle: } (x^2 - 4x) + (y^2 + 8y) = 40",
            "(x - 2)^2 - 4 + (y + 4)^2 - 16 = 40 \\implies (x - 2)^2 + (y + 4)^2 = 60",
            "\\text{Centre } = (2, -4)",
            "\\text{New radius } r = \\sqrt{(5 - 2)^2 + (-2 - (-4))^2} = \\sqrt{3^2 + 2^2} = \\sqrt{13}",
            "\\text{Equation: } (x - 2)^2 + (y + 4)^2 = 13"
          ]
        }
      ]
    },
    {
      sectionNumber: 11,
      instruction: "A circle passes through the points P(-2, 0), Q(3, 5) and R(6, 2). Show that PR is a diameter of the circle and find the equation of this circle.",
      problems: [
        {
          id: "11",
          question: "\\text{Show PR is diameter}",
          steps: [
            "\\text{Gradient } PQ = \\frac{5 - 0}{3 - (-2)} = \\frac{5}{5} = 1",
            "\\text{Gradient } QR = \\frac{2 - 5}{6 - 3} = \\frac{-3}{3} = -1",
            "\\text{Since } m_{PQ} \\times m_{QR} = 1 \\times (-1) = -1, \\text{ angle PQR is } 90^\\circ.",
            "\\text{Therefore, PR is a diameter (angle in a semicircle).}",
            "\\text{Centre} = \\text{midpoint of PR} = \\left(\\frac{-2+6}{2}, \\frac{0+2}{2}\\right) = (2, 1)",
            "\\text{Radius } r = \\sqrt{(2 - (-2))^2 + (1 - 0)^2} = \\sqrt{16 + 1} = \\sqrt{17}",
            "\\text{Equation: } (x - 2)^2 + (y - 1)^2 = 17"
          ]
        }
      ]
    },
    {
      sectionNumber: 12,
      instruction: "A circle passes through the points (-1, -4) and (3, 2) and has radius √26. Find the two possible equations for this circle.",
      problems: [
        {
          id: "12",
          question: "\\text{Two possible equations}",
          steps: [
            "\\text{Let centre be } (h, k). \\text{ Distance to both points is } \\sqrt{26}.",
            "(h + 1)^2 + (k + 4)^2 = 26 \\quad \\text{--- (1)}",
            "(h - 3)^2 + (k - 2)^2 = 26 \\quad \\text{--- (2)}",
            "\\text{Subtract (2) from (1):}",
            "[(h+1)^2 - (h-3)^2] + [(k+4)^2 - (k-2)^2] = 0",
            "(8h - 8) + (12k + 12) = 0 \\implies 8h + 12k + 4 = 0 \\implies 2h + 3k + 1 = 0",
            "h = \\frac{-3k - 1}{2}",
            "\\text{Substitute into (1): } \\left(\\frac{-3k - 1}{2} + 1\\right)^2 + (k + 4)^2 = 26",
            "\\left(\\frac{1 - 3k}{2}\\right)^2 + (k + 4)^2 = 26 \\implies \\frac{1 - 6k + 9k^2}{4} + k^2 + 8k + 16 = 26",
            "1 - 6k + 9k^2 + 4k^2 + 32k + 64 = 104",
            "13k^2 + 26k - 39 = 0 \\implies k^2 + 2k - 3 = 0 \\implies (k+3)(k-1) = 0",
            "\\text{If } k = 1, h = \\frac{-3(1) - 1}{2} = -2. \\text{ Centre } (-2, 1). \\text{ Eq: } (x+2)^2 + (y-1)^2 = 26",
            "\\text{If } k = -3, h = \\frac{-3(-3) - 1}{2} = 4. \\text{ Centre } (4, -3). \\text{ Eq: } (x-4)^2 + (y+3)^2 = 26"
          ]
        }
      ]
    },
    {
      sectionNumber: 13,
      instruction: "A circle has radius 5 units and passes through the point (2, -6). The y-axis is a tangent to the circle. Find the possible equations of the circle.",
      problems: [
        {
          id: "13",
          question: "\\text{Tangent to y-axis}",
          steps: [
            "\\text{Tangent to y-axis implies the radius } r = |h| \\text{ where } (h,k) \\text{ is the centre.}",
            "\\text{Since } r = 5, \\text{ the centre must have x-coordinate } h = 5 \\text{ or } h = -5.",
            "\\text{Case 1: } h = 5. \\text{ Centre } (5, k). \\text{ Passes through } (2, -6):",
            "(2 - 5)^2 + (-6 - k)^2 = 25 \\implies 9 + (k+6)^2 = 25 \\implies (k+6)^2 = 16",
            "k + 6 = \\pm 4 \\implies k = -2 \\text{ or } k = -10",
            "\\text{Equations: } (x - 5)^2 + (y + 2)^2 = 25 \\text{ and } (x - 5)^2 + (y + 10)^2 = 25",
            "\\text{Case 2: } h = -5. \\text{ Centre } (-5, k).",
            "(2 - (-5))^2 + (-6 - k)^2 = 25 \\implies 49 + (k+6)^2 = 25 \\implies (k+6)^2 = -24 \\text{ (No real solution)}",
            "\\text{The two equations are } (x - 5)^2 + (y + 2)^2 = 25 \\text{ and } (x - 5)^2 + (y + 10)^2 = 25."
          ]
        }
      ]
    },
    {
      sectionNumber: 14,
      instruction: "The equation of a circle is (x - 4)² + (y + 3)² = 41. Show that the point P(8, 2) lies on the circle and find the equation of the tangent to the circle at the point P.",
      problems: [
        {
          id: "14",
          question: "\\text{Show P lies on circle, find tangent}",
          steps: [
            "\\text{Substitute } P(8, 2): (8 - 4)^2 + (2 + 3)^2 = 4^2 + 5^2 = 16 + 25 = 41. \\text{ (Shown)}",
            "\\text{Centre } C = (4, -3). \\text{ Gradient } CP = \\frac{2 - (-3)}{8 - 4} = \\frac{5}{4}",
            "\\text{Gradient of tangent} = -\\frac{4}{5}",
            "\\text{Equation: } y - 2 = -\\frac{4}{5}(x - 8)",
            "5y - 10 = -4x + 32",
            "4x + 5y = 42"
          ]
        }
      ]
    },
    {
      sectionNumber: 15,
      instruction: "Find the equation of the circle which passes through the points (7, 4) and (0, 5) and has its centre lying on the line x + 2y = 5.",
      problems: [
        {
          id: "15",
          question: "\\text{Centre on } x + 2y = 5",
          steps: [
            "\\text{Let centre be } (h, k). \\text{ Since it lies on } x + 2y = 5, h = 5 - 2k.",
            "\\text{Equidistant from } (7, 4) \\text{ and } (0, 5):",
            "(h - 7)^2 + (k - 4)^2 = (h - 0)^2 + (k - 5)^2",
            "h^2 - 14h + 49 + k^2 - 8k + 16 = h^2 + k^2 - 10k + 25",
            "-14h - 8k + 65 = -10k + 25",
            "-14h + 2k + 40 = 0 \\implies 7h - k = 20",
            "\\text{Substitute } h = 5 - 2k: 7(5 - 2k) - k = 20 \\implies 35 - 14k - k = 20 \\implies 15k = 15 \\implies k = 1",
            "h = 5 - 2(1) = 3. \\text{ Centre } = (3, 1)",
            "\\text{Radius}^2 = (3 - 0)^2 + (1 - 5)^2 = 9 + 16 = 25",
            "\\text{Equation: } (x - 3)^2 + (y - 1)^2 = 25"
          ]
        }
      ]
    },
    {
      sectionNumber: 16,
      instruction: "The points A(-1, -4), B(10, 7) and C(13, 4) are joined to form a triangle. a) Show that angle ABC is a right angle. b) Find the equation of the circle that passes through the points A, B and C.",
      problems: [
        {
          id: "16a",
          question: "\\text{Show } \\angle ABC = 90^\\circ",
          steps: [
            "\\text{Gradient } AB = \\frac{7 - (-4)}{10 - (-1)} = \\frac{11}{11} = 1",
            "\\text{Gradient } BC = \\frac{4 - 7}{13 - 10} = \\frac{-3}{3} = -1",
            "m_{AB} \\times m_{BC} = 1 \\times (-1) = -1",
            "\\text{Therefore, } \\angle ABC = 90^\\circ."
          ]
        },
        {
          id: "16b",
          question: "\\text{Equation of circle through A, B, C}",
          steps: [
            "\\text{Since } \\angle ABC = 90^\\circ, AC \\text{ is the diameter.}",
            "\\text{Centre } = \\text{midpoint of } AC = \\left(\\frac{-1+13}{2}, \\frac{-4+4}{2}\\right) = (6, 0)",
            "\\text{Radius } r = \\sqrt{(6 - (-1))^2 + (0 - (-4))^2} = \\sqrt{7^2 + 4^2} = \\sqrt{49 + 16} = \\sqrt{65}",
            "\\text{Equation: } (x - 6)^2 + y^2 = 65"
          ]
        }
      ]
    },
    {
      sectionNumber: 17,
      instruction: "For each set of three points, find the equation of the circle that passes through them:",
      problems: [
        {
          id: "17a",
          question: "(4, 3), (4, 7), (6, 9)",
          steps: [
            "\\text{Let eq be } x^2 + y^2 + Dx + Ey + F = 0.",
            "\\text{Sub (4,3): } 16+9+4D+3E+F=0 \\implies 4D+3E+F=-25 \\;\\text{(1)}",
            "\\text{Sub (4,7): } 16+49+4D+7E+F=0 \\implies 4D+7E+F=-65 \\;\\text{(2)}",
            "\\text{Sub (6,9): } 36+81+6D+9E+F=0 \\implies 6D+9E+F=-117 \\;\\text{(3)}",
            "\\text{(2)-(1): } 4E = -40 \\implies E = -10",
            "\\text{(3)-(2): } 2D+2E = -52 \\implies D+E = -26 \\implies D-10=-26 \\implies D=-16",
            "\\text{From (1): } 4(-16)+3(-10)+F=-25 \\implies -64-30+F=-25 \\implies F=69",
            "\\text{Equation: } x^2 + y^2 - 16x - 10y + 69 = 0"
          ]
        },
        {
          id: "17b",
          question: "(0, 5), (5, 0), (0, -7)",
          steps: [
            "\\text{Sub (0,5): } 25+5E+F=0 \\implies 5E+F=-25 \\;\\text{(1)}",
            "\\text{Sub (5,0): } 25+5D+F=0 \\implies 5D+F=-25 \\;\\text{(2)}",
            "\\text{Sub (0,-7): } 49-7E+F=0 \\implies -7E+F=-49 \\;\\text{(3)}",
            "\\text{From (1) and (2): } 5E = 5D \\implies E = D",
            "\\text{(1)-(3): } 12E = 24 \\implies E = 2, D = 2",
            "\\text{From (1): } 5(2)+F=-25 \\implies F=-35",
            "\\text{Equation: } x^2 + y^2 + 2x + 2y - 35 = 0"
          ]
        },
        {
          id: "17c",
          question: "(0, 0), (4, 2), (4, 8)",
          steps: [
            "\\text{Sub (0,0): } F=0",
            "\\text{Sub (4,2): } 16+4+4D+2E=0 \\implies 2D+E=-10 \\;\\text{(1)}",
            "\\text{Sub (4,8): } 16+64+4D+8E=0 \\implies D+2E=-20 \\;\\text{(2)}",
            "\\text{From (1): } E=-10-2D. \\text{ Sub into (2):}",
            "D + 2(-10-2D) = -20 \\implies -3D = 0 \\implies D=0",
            "E = -10",
            "\\text{Equation: } x^2 + y^2 - 10y = 0"
          ]
        },
        {
          id: "17d",
          question: "(3, 4), (1, -2), (6, 3)",
          steps: [
            "\\text{Sub (3,4): } 9+16+3D+4E+F=0 \\implies 3D+4E+F=-25 \\;\\text{(1)}",
            "\\text{Sub (1,-2): } 1+4+D-2E+F=0 \\implies D-2E+F=-5 \\;\\text{(2)}",
            "\\text{Sub (6,3): } 36+9+6D+3E+F=0 \\implies 6D+3E+F=-45 \\;\\text{(3)}",
            "\\text{(1)-(2): } 2D+6E=-20 \\implies D+3E=-10 \\;\\text{(4)}",
            "\\text{(1)-(3): } -3D+E=20 \\implies E = 3D+20 \\;\\text{(5)}",
            "\\text{Sub (5) into (4): } D + 3(3D+20) = -10 \\implies 10D = -70 \\implies D=-7",
            "E = 3(-7)+20 = -1",
            "\\text{From (2): } -7 - 2(-1) + F = -5 \\implies F = 0",
            "\\text{Equation: } x^2 + y^2 - 7x - y = 0"
          ]
        },
        {
          id: "17e",
          question: "(-6, 5), (-7, -2), (-3, 6)",
          steps: [
            "\\text{Sub (-6,5): } 36+25-6D+5E+F=0 \\implies -6D+5E+F=-61 \\;\\text{(1)}",
            "\\text{Sub (-7,-2): } 49+4-7D-2E+F=0 \\implies -7D-2E+F=-53 \\;\\text{(2)}",
            "\\text{Sub (-3,6): } 9+36-3D+6E+F=0 \\implies -3D+6E+F=-45 \\;\\text{(3)}",
            "\\text{(1)-(2): } D+7E=-8 \\implies D = -8-7E \\;\\text{(4)}",
            "\\text{(1)-(3): } -3D-E=-16 \\implies 3D+E=16 \\;\\text{(5)}",
            "\\text{Sub (4) into (5): } 3(-8-7E)+E=16 \\implies -24-20E=16 \\implies E=-2",
            "D = -8-7(-2) = 6",
            "\\text{From (1): } -6(6)+5(-2)+F=-61 \\implies F=-15",
            "\\text{Equation: } x^2 + y^2 + 6x - 2y - 15 = 0"
          ]
        }
      ]
    },
    {
      sectionNumber: 18,
      instruction: "Use graphing software to draw the Olympic rings.",
      problems: [
        {
          id: "18",
          question: "\\text{Olympic rings sketch}",
          steps: [
            "\\text{The Olympic rings consist of 5 intersecting circles.}",
            "\\text{Top row (3 circles): Centre coordinates could be } (-4, 0), (0, 0), (4, 0) \\text{ with radius } 2.",
            "\\text{Bottom row (2 circles): Centre coordinates could be } (-2, -2), (2, -2) \\text{ with radius } 2.",
            "\\text{Equations: } (x+4)^2+y^2=4, \\; x^2+y^2=4, \\; (x-4)^2+y^2=4, \\; (x+2)^2+(y+2)^2=4, \\; (x-2)^2+(y+2)^2=4."
          ]
        }
      ]
    },
    {
      sectionNumber: 19,
      instruction: "The design is made from four red circles and one blue circle. The radius of each red circle is 1 unit. a) Find the radius of the blue circle. b) Use graphing software to draw the design.",
      problems: [
        {
          id: "19a",
          question: "\\text{Radius of blue circle}",
          steps: [
            "\\text{The centres of the four red circles form a square of side length } 2 \\text{ (since each has radius 1 and they touch).}",
            "\\text{The diagonal of this square is } \\sqrt{2^2 + 2^2} = \\sqrt{8} = 2\\sqrt{2}.",
            "\\text{The centre of the blue circle is the centre of the square.}",
            "\\text{Distance from the centre to the centre of a red circle is half the diagonal: } \\frac{2\\sqrt{2}}{2} = \\sqrt{2}.",
            "\\text{The blue circle encloses the red circles, so its radius extends to the outer edge of a red circle.}",
            "\\text{Radius of blue circle} = \\text{distance to red centre} + \\text{radius of red circle}",
            "R = \\sqrt{2} + 1 \\approx 2.41 \\text{ units}"
          ]
        },
        {
          id: "19b",
          question: "\\text{Sketch the design}",
          steps: [
            "\\text{Centre of blue circle at origin } (0,0). \\text{ Equation: } x^2 + y^2 = (\\sqrt{2}+1)^2 \\approx 5.83.",
            "\\text{Centres of red circles at } (1,1), (-1,1), (-1,-1), (1,-1).",
            "\\text{Equations: } (x-1)^2+(y-1)^2=1, \\; (x+1)^2+(y-1)^2=1, \\; (x+1)^2+(y+1)^2=1, \\; (x-1)^2+(y+1)^2=1."
          ]
        }
      ]
    }
  ]
};

export default exercise71Solutions;