/**
 * 7.2-data.js
 * Data structure for Exercise 7.2 (Intersections of Lines and Circles)
 * 
 * Note: String values are formatted with LaTeX syntax.
 */

const exercise72Solutions = {
  title: "7.2: Intersections, Tangents, and Chords",
  subtitle: "Solving simultaneous equations and analysing circle properties",
  description: "Learn how to find the intersection points between a line and a circle, determine if two circles intersect or touch using radii and distance between centres, and find the equations of tangents, common chords, and perpendicular bisectors.",

  sections: [
    {
      sectionNumber: 1,
      instruction: "Find the points of intersection of the line and the circle:",
      problems: [
        {
          id: "1a",
          question: "y = 4 \\text{ and } x^2 + y^2 - 4x - 6y + 8 = 0",
          steps: [
            "\\text{Substitute } y = 4 \\text{ into the circle equation:}",
            "x^2 + (4)^2 - 4x - 6(4) + 8 = 0",
            "x^2 + 16 - 4x - 24 + 8 = 0",
            "x^2 - 4x = 0 \\implies x(x - 4) = 0",
            "x = 0 \\text{ or } x = 4",
            "\\text{Points of intersection: } (0, 4) \\text{ and } (4, 4)"
          ]
        },
        {
          id: "1b",
          question: "y = x - 1 \\text{ and } x^2 + y^2 + 5x - y - 6 = 0",
          steps: [
            "\\text{Substitute } y = x - 1:",
            "x^2 + (x - 1)^2 + 5x - (x - 1) - 6 = 0",
            "x^2 + (x^2 - 2x + 1) + 5x - x + 1 - 6 = 0",
            "2x^2 + 2x - 4 = 0 \\implies x^2 + x - 2 = 0",
            "(x + 2)(x - 1) = 0 \\implies x = -2 \\text{ or } x = 1",
            "\\text{When } x = -2, y = -3. \\text{ When } x = 1, y = 0.",
            "\\text{Points: } (-2, -3) \\text{ and } (1, 0)"
          ]
        },
        {
          id: "1c",
          question: "y = 2x + 3 \\text{ and } x^2 + y^2 - 4x + 6y - 12 = 0",
          steps: [
            "\\text{Substitute } y = 2x + 3:",
            "x^2 + (2x + 3)^2 - 4x + 6(2x + 3) - 12 = 0",
            "x^2 + (4x^2 + 12x + 9) - 4x + 12x + 18 - 12 = 0",
            "5x^2 + 20x + 15 = 0 \\implies x^2 + 4x + 3 = 0",
            "(x + 1)(x + 3) = 0 \\implies x = -1 \\text{ or } x = -3",
            "\\text{When } x = -1, y = 1. \\text{ When } x = -3, y = -3.",
            "\\text{Points: } (-1, 1) \\text{ and } (-3, -3)"
          ]
        },
        {
          id: "1d",
          question: "y = 2x + 1 \\text{ and } x^2 + y^2 + 5x - 3y - 12 = 0",
          steps: [
            "\\text{Substitute } y = 2x + 1:",
            "x^2 + (2x + 1)^2 + 5x - 3(2x + 1) - 12 = 0",
            "x^2 + (4x^2 + 4x + 1) + 5x - 6x - 3 - 12 = 0",
            "5x^2 + 3x - 14 = 0",
            "\\text{Using quadratic formula: } x = \\frac{-3 \\pm \\sqrt{9 - 4(5)(-14)}}{10} = \\frac{-3 \\pm 17}{10}",
            "x = \\frac{14}{10} = \\frac{7}{5} \\text{ or } x = -2",
            "\\text{When } x = -2, y = -3. \\text{ When } x = \\frac{7}{5}, y = \\frac{19}{5}.",
            "\\text{Points: } (-2, -3) \\text{ and } \\left(\\frac{7}{5}, \\frac{19}{5}\\right)"
          ]
        }
      ]
    },
    {
      sectionNumber: 2,
      instruction: "By considering the radii of each circle and the distance between their centres, determine whether each pair of circles intersects, touch or do not intersect.",
      problems: [
        {
          id: "2a",
          question: "x^2 + y^2 = 25 \\text{ and } x^2 + y^2 - 15x + 8y - 75 = 0",
          steps: [
            "C_1 = (0,0), \\; r_1 = 5",
            "C_2 = \\left(\\frac{15}{2}, -4\\right), \\; r_2 = \\sqrt{\\left(\\frac{15}{2}\\right)^2 + (-4)^2 - (-75)} = \\sqrt{\\frac{225}{4} + 16 + 75} = \\sqrt{147.25} \\approx 12.13",
            "\\text{Distance } d = \\sqrt{(7.5 - 0)^2 + (-4 - 0)^2} = \\sqrt{56.25 + 16} = \\sqrt{72.25} = 8.5",
            "r_1 + r_2 = 17.13, \\; |r_1 - r_2| = 7.13",
            "\\text{Since } |r_1 - r_2| < d < r_1 + r_2, \\text{ the circles intersect at two points.}"
          ]
        },
        {
          id: "2b",
          question: "x^2 + y^2 = 16 \\text{ and } x^2 + y^2 + 3x - 5y - 6 = 0",
          steps: [
            "C_1 = (0,0), \\; r_1 = 4",
            "C_2 = \\left(-\\frac{3}{2}, \\frac{5}{2}\\right), \\; r_2 = \\sqrt{\\left(-\\frac{3}{2}\\right)^2 + \\left(\\frac{5}{2}\\right)^2 - (-6)} = \\sqrt{\\frac{34}{4} + 6} = \\sqrt{14.5} \\approx 3.81",
            "d = \\sqrt{(-1.5)^2 + 2.5^2} = \\sqrt{2.25 + 6.25} = \\sqrt{8.5} \\approx 2.92",
            "r_1 + r_2 = 7.81, \\; |r_1 - r_2| = 0.19",
            "\\text{Since } |r_1 - r_2| < d < r_1 + r_2, \\text{ the circles intersect at two points.}"
          ]
        },
        {
          id: "2c",
          question: "x^2 + y^2 = 25 \\text{ and } x^2 + y^2 - 24x - 18y + 125 = 0",
          steps: [
            "C_1 = (0,0), \\; r_1 = 5",
            "C_2 = (12, 9), \\; r_2 = \\sqrt{12^2 + 9^2 - 125} = \\sqrt{144 + 81 - 125} = \\sqrt{100} = 10",
            "d = \\sqrt{(12 - 0)^2 + (9 - 0)^2} = \\sqrt{144 + 81} = \\sqrt{225} = 15",
            "r_1 + r_2 = 5 + 10 = 15",
            "\\text{Since } d = r_1 + r_2, \\text{ the circles touch externally.}"
          ]
        },
        {
          id: "2d",
          question: "(x - 8)^2 + y^2 = 4 \\text{ and } (x - 2)^2 + (y + 5)^2 = 1",
          steps: [
            "C_1 = (8,0), \\; r_1 = 2",
            "C_2 = (2,-5), \\; r_2 = 1",
            "d = \\sqrt{(8 - 2)^2 + (0 - (-5))^2} = \\sqrt{36 + 25} = \\sqrt{61} \\approx 7.81",
            "r_1 + r_2 = 3",
            "\\text{Since } d > r_1 + r_2, \\text{ the circles do not intersect.}"
          ]
        },
        {
          id: "2e",
          question: "x^2 + (y - 3)^2 = 9 \\text{ and } (x - 8)^2 + (y - 5)^2 = 144",
          steps: [
            "C_1 = (0,3), \\; r_1 = 3",
            "C_2 = (8,5), \\; r_2 = 12",
            "d = \\sqrt{(8 - 0)^2 + (5 - 3)^2} = \\sqrt{64 + 4} = \\sqrt{68} \\approx 8.25",
            "|r_1 - r_2| = |3 - 12| = 9",
            "\\text{Since } d < |r_1 - r_2|, \\text{ one circle is inside the other and they do not intersect.}"
          ]
        }
      ]
    },
    {
      sectionNumber: 3,
      instruction: "The line y = x - 3 intersects the circle (x - 3)² + (y + 2)² = 20 at two points P and Q. Find the length of PQ.",
      problems: [
        {
          id: "3",
          question: "\\text{Length of chord PQ}",
          steps: [
            "\\text{Substitute } y = x - 3:",
            "(x - 3)^2 + (x - 3 + 2)^2 = 20 \\implies (x - 3)^2 + (x - 1)^2 = 20",
            "x^2 - 6x + 9 + x^2 - 2x + 1 = 20",
            "2x^2 - 8x - 10 = 0 \\implies x^2 - 4x - 5 = 0",
            "(x - 5)(x + 1) = 0 \\implies x = 5 \\text{ or } x = -1",
            "\\text{When } x = 5, y = 2 \\text{ (Point P)}. \\text{ When } x = -1, y = -4 \\text{ (Point Q)}.",
            "PQ = \\sqrt{(5 - (-1))^2 + (2 - (-4))^2} = \\sqrt{6^2 + 6^2} = \\sqrt{72} = 6\\sqrt{2}"
          ]
        }
      ]
    },
    {
      sectionNumber: 4,
      instruction: "Explain why the line 4y = x + 26 is a tangent to the circle x² + y² + 10x - 2y + 9 = 0 and find the coordinates of the point where the line touches the curve.",
      problems: [
        {
          id: "4",
          question: "\\text{Show tangency and find point}",
          steps: [
            "\\text{From } 4y = x + 26, \\text{ we have } x = 4y - 26.",
            "\\text{Substitute into the circle: } (4y - 26)^2 + y^2 + 10(4y - 26) - 2y + 9 = 0",
            "16y^2 - 208y + 676 + y^2 + 40y - 260 - 2y + 9 = 0",
            "17y^2 - 170y + 425 = 0 \\implies y^2 - 10y + 25 = 0",
            "(y - 5)^2 = 0 \\implies y = 5 \\text{ (repeated root)}",
            "\\text{Since there is exactly one solution, the line is a tangent.}",
            "\\text{When } y = 5, x = 4(5) - 26 = -6.",
            "\\text{Point of contact: } (-6, 5)"
          ]
        }
      ]
    },
    {
      sectionNumber: 5,
      instruction: "Explain why the circles (x + 7)² + (y + 2)² = 4 and (x + 7)² + (y - 4)² = 16 touch at one point. Determine whether they touch internally or externally and find the coordinates of the point at which they touch.",
      problems: [
        {
          id: "5",
          question: "\\text{Show tangency and find point}",
          steps: [
            "C_1 = (-7, -2), \\; r_1 = 2",
            "C_2 = (-7, 4), \\; r_2 = 4",
            "\\text{Distance between centres } d = \\sqrt{(-7 - (-7))^2 + (4 - (-2))^2} = \\sqrt{0 + 6^2} = 6",
            "r_1 + r_2 = 2 + 4 = 6",
            "\\text{Since } d = r_1 + r_2, \\text{ the circles touch externally.}",
            "\\text{The point of contact lies on the line segment joining } C_1 \\text{ and } C_2.",
            "\\text{It is 2 units from } C_1 \\text{ towards } C_2.",
            "y\\text{-coordinate} = -2 + 2 = 0. \\text{ x-coordinate remains } -7.",
            "\\text{Point of contact: } (-7, 0)"
          ]
        }
      ]
    },
    {
      sectionNumber: 6,
      instruction: "The circles (x - 10)² + (y - 5)² = 25 and (x - 20)² + (y - 10)² = 100 intersect at the points P and Q.",
      problems: [
        {
          id: "6a",
          question: "\\text{Find the length of the line PQ}",
          steps: [
            "C_1 = (10, 5), \\; r_1 = 5",
            "C_2 = (20, 10), \\; r_2 = 10",
            "d = \\sqrt{(20 - 10)^2 + (10 - 5)^2} = \\sqrt{100 + 25} = \\sqrt{125} = 5\\sqrt{5}",
            "\\text{Common chord equation: } (x^2 - 20x + 100) + (y^2 - 10y + 25) - 25 = (x^2 - 40x + 400) + (y^2 - 20y + 100) - 100",
            "20x + 10y - 300 = 0 \\implies 2x + y = 30",
            "\\text{Distance from } C_1 \\text{ to chord} = \\frac{|2(10) + 5 - 30|}{\\sqrt{2^2 + 1^2}} = \\frac{5}{\\sqrt{5}} = \\sqrt{5}",
            "PQ = 2\\sqrt{r_1^2 - d_1^2} = 2\\sqrt{25 - 5} = 2\\sqrt{20} = 4\\sqrt{5}"
          ]
        },
        {
          id: "6b",
          question: "\\text{Find the equation of the common chord PQ}",
          steps: [
            "\\text{From the calculation in part (a), the common chord equation is:}",
            "2x + y = 30"
          ]
        }
      ]
    },
    {
      sectionNumber: 7,
      instruction: "Show that the line y = 2x - 1 and the circle x² + y² + 15x - 11y + 9 = 0 do not intersect.",
      problems: [
        {
          id: "7",
          question: "\\text{Show no intersection}",
          steps: [
            "\\text{Substitute } y = 2x - 1:",
            "x^2 + (2x - 1)^2 + 15x - 11(2x - 1) + 9 = 0",
            "x^2 + 4x^2 - 4x + 1 + 15x - 22x + 11 + 9 = 0",
            "5x^2 - 11x + 21 = 0",
            "\\text{Check discriminant: } \\Delta = b^2 - 4ac = (-11)^2 - 4(5)(21) = 121 - 420 = -299",
            "\\text{Since } \\Delta < 0, \\text{ there are no real solutions.}",
            "\\text{Therefore, the line and the circle do not intersect.}"
          ]
        }
      ]
    },
    {
      sectionNumber: 8,
      instruction: "The equation of a circle is x² + y² - 6x - 8y = 0.",
      problems: [
        {
          id: "8a",
          question: "\\text{Show that the point P(7, 7) lies on this circle}",
          steps: [
            "\\text{Substitute } x = 7, y = 7 \\text{ into the equation:}",
            "(7)^2 + (7)^2 - 6(7) - 8(7) = 49 + 49 - 42 - 56",
            "= 98 - 98 = 0",
            "\\text{Since LHS = RHS, the point P(7, 7) lies on the circle.}"
          ]
        },
        {
          id: "8b",
          question: "\\text{Find the equation of the tangent to the circle at point P}",
          steps: [
            "\\text{Find the centre: } (x - 3)^2 + (y - 4)^2 = 25 \\implies C(3, 4)",
            "\\text{Gradient } CP = \\frac{7 - 4}{7 - 3} = \\frac{3}{4}",
            "\\text{Gradient of tangent} = -\\frac{4}{3}",
            "\\text{Equation: } y - 7 = -\\frac{4}{3}(x - 7)",
            "3y - 21 = -4x + 28 \\implies 4x + 3y = 49"
          ]
        }
      ]
    },
    {
      sectionNumber: 9,
      instruction: "The line 2x + y = 6 intersects the circle x² + y² - 12x - 8y + 27 = 0 at the points A and B.",
      problems: [
        {
          id: "9a",
          question: "\\text{Find the coordinates of the points A and B}",
          steps: [
            "y = 6 - 2x. \\text{ Substitute:}",
            "x^2 + (6 - 2x)^2 - 12x - 8(6 - 2x) + 27 = 0",
            "x^2 + 36 - 24x + 4x^2 - 12x - 48 + 16x + 27 = 0",
            "5x^2 - 20x + 15 = 0 \\implies x^2 - 4x + 3 = 0",
            "(x - 1)(x - 3) = 0 \\implies x = 1 \\text{ or } x = 3",
            "\\text{When } x = 1, y = 4. \\text{ When } x = 3, y = 0.",
            "A(1, 4) \\text{ and } B(3, 0)"
          ]
        },
        {
          id: "9b",
          question: "\\text{Find the equation of the perpendicular bisector of AB}",
          steps: [
            "\\text{Midpoint of AB} = \\left(\\frac{1+3}{2}, \\frac{4+0}{2}\\right) = (2, 2)",
            "\\text{Gradient of AB} = \\frac{0-4}{3-1} = -2",
            "\\text{Gradient of perpendicular bisector} = \\frac{1}{2}",
            "\\text{Equation: } y - 2 = \\frac{1}{2}(x - 2) \\implies y = \\frac{1}{2}x + 1"
          ]
        },
        {
          id: "9c",
          question: "\\text{Find the exact coordinates of P and Q}",
          steps: [
            "\\text{The perpendicular bisector passes through the circle's centre } C(6, 4).",
            "\\text{Intersect } y = \\frac{1}{2}x + 1 \\text{ with } (x - 6)^2 + (y - 4)^2 = 25:",
            "(x - 6)^2 + \\left(\\frac{1}{2}x - 3\\right)^2 = 25",
            "x^2 - 12x + 36 + \\frac{1}{4}x^2 - 3x + 9 = 25",
            "\\frac{5}{4}x^2 - 15x + 20 = 0 \\implies 5x^2 - 60x + 80 = 0 \\implies x^2 - 12x + 16 = 0",
            "x = \\frac{12 \\pm \\sqrt{144 - 64}}{2} = 6 \\pm 2\\sqrt{5}",
            "P(6 + 2\\sqrt{5}, 4 + \\sqrt{5}) \\text{ and } Q(6 - 2\\sqrt{5}, 4 - \\sqrt{5})"
          ]
        },
        {
          id: "9d",
          question: "\\text{Find the exact area of quadrilateral APBQ}",
          steps: [
            "\\text{The diagonals AB and PQ are perpendicular.}",
            "\\text{Area} = \\frac{1}{2} \\times AB \\times PQ",
            "AB = \\sqrt{(3-1)^2 + (0-4)^2} = \\sqrt{4+16} = \\sqrt{20} = 2\\sqrt{5}",
            "PQ = \\sqrt{(4\\sqrt{5})^2 + (2\\sqrt{5})^2} = \\sqrt{80 + 20} = \\sqrt{100} = 10",
            "\\text{Area} = \\frac{1}{2}(2\\sqrt{5})(10) = 10\\sqrt{5}"
          ]
        }
      ]
    },
    {
      sectionNumber: 10,
      instruction: "Show that these pairs of circles touch each other and find the coordinates of the point where they touch. In each case, sketch the circles to show how they touch.",
      problems: [
        {
          id: "10a",
          question: "x^2 + y^2 - 8x - 4y + 19 = 0 \\text{ and } (x - 5)^2 + (y - 2)^2 = 4",
          steps: [
            "C_2 = (5, 2), \\; r_2 = 2",
            "C_1: (x - 4)^2 + (y - 2)^2 = 1 \\implies C_1 = (4, 2), \\; r_1 = 1",
            "d = \\sqrt{(5 - 4)^2 + (2 - 2)^2} = 1",
            "|r_2 - r_1| = |2 - 1| = 1",
            "\\text{Since } d = |r_2 - r_1|, \\text{ they touch internally.}",
            "\\text{Point of contact is 1 unit left of } C_1: (3, 2)"
          ]
        },
        {
          id: "10b",
          question: "x^2 + y^2 + 6x - 4y + 3 = 0 \\text{ and } x^2 + y^2 - 12x + 2y - 3 = 0",
          steps: [
            "C_1: (x + 3)^2 + (y - 2)^2 = 10 \\implies C_1(-3, 2), \\; r_1 = \\sqrt{10}",
            "C_2: (x - 6)^2 + (y + 1)^2 = 40 \\implies C_2(6, -1), \\; r_2 = 2\\sqrt{10}",
            "d = \\sqrt{(6 - (-3))^2 + (-1 - 2)^2} = \\sqrt{81 + 9} = \\sqrt{90} = 3\\sqrt{10}",
            "r_1 + r_2 = \\sqrt{10} + 2\\sqrt{10} = 3\\sqrt{10}",
            "\\text{Since } d = r_1 + r_2, \\text{ they touch externally.}",
            "\\text{Point divides } C_1C_2 \\text{ in ratio } 1:2.",
            "x = \\frac{1(6) + 2(-3)}{3} = 0, \\; y = \\frac{1(-1) + 2(2)}{3} = 1",
            "\\text{Point of contact: } (0, 1)"
          ]
        }
      ]
    }
  ]
};

export default exercise72Solutions;