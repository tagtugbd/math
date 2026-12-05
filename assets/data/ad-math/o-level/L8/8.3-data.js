/**
 * 8.3-data.js
 * Data structure for Exercise 8.3 (Area of a Sector)
 * 
 * Note: String values are formatted with LaTeX syntax.
 */

const exercise83Solutions = {
  title: "8.3: Area of a Sector",
  subtitle: "Calculating sector areas and solving complex geometric problems",
  description: "Learn how to calculate the area of a circular sector using the formula A = 1/2 r²θ. This lesson covers basic area calculations, finding missing angles or radii given the area, and solving complex multi-step problems involving shaded regions bounded by sectors and triangles.",

  sections: [
    {
      sectionNumber: 1,
      instruction: "Find, in terms of \\(\\pi\\), the area of a circular sector of",
      problems: [
        {
          id: "1a",
          question: "\\text{radius } 6\\text{cm and angle } \\frac{\\pi}{3}",
          steps: [
            "\\text{Formula: } A = \\frac{1}{2}r^2\\theta",
            "A = \\frac{1}{2}(6)^2\\left(\\frac{\\pi}{3}\\right)",
            "A = \\frac{1}{2}(36)\\left(\\frac{\\pi}{3}\\right) = 18\\left(\\frac{\\pi}{3}\\right)",
            "A = 6\\pi \\text{ cm}^2"
          ]
        },
        {
          id: "1b",
          question: "\\text{radius } 15\\text{cm and angle } \\frac{3\\pi}{5}",
          steps: [
            "A = \\frac{1}{2}(15)^2\\left(\\frac{3\\pi}{5}\\right)",
            "A = \\frac{1}{2}(225)\\left(\\frac{3\\pi}{5}\\right) = \\frac{675\\pi}{10}",
            "A = \\frac{135\\pi}{2} \\text{ cm}^2 \\text{ (or } 67.5\\pi \\text{ cm}^2)"
          ]
        },
        {
          id: "1c",
          question: "\\text{radius } 10\\text{cm and angle } \\frac{7\\pi}{10}",
          steps: [
            "A = \\frac{1}{2}(10)^2\\left(\\frac{7\\pi}{10}\\right)",
            "A = \\frac{1}{2}(100)\\left(\\frac{7\\pi}{10}\\right) = 50\\left(\\frac{7\\pi}{10}\\right)",
            "A = 35\\pi \\text{ cm}^2"
          ]
        },
        {
          id: "1d",
          question: "\\text{radius } 9\\text{cm and angle } \\frac{5\\pi}{6}",
          steps: [
            "A = \\frac{1}{2}(9)^2\\left(\\frac{5\\pi}{6}\\right)",
            "A = \\frac{1}{2}(81)\\left(\\frac{5\\pi}{6}\\right) = \\frac{405\\pi}{12}",
            "A = \\frac{135\\pi}{4} \\text{ cm}^2"
          ]
        }
      ]
    },
    {
      sectionNumber: 2,
      instruction: "Find the area of a circular sector of",
      problems: [
        {
          id: "2a",
          question: "\\text{radius } 4\\text{cm and angle } 1.3 \\text{ radians}",
          steps: [
            "A = \\frac{1}{2}r^2\\theta",
            "A = \\frac{1}{2}(4)^2(1.3)",
            "A = \\frac{1}{2}(16)(1.3) = 8 \\times 1.3",
            "A = 10.4 \\text{ cm}^2"
          ]
        },
        {
          id: "2b",
          question: "\\text{radius } 3.8\\text{cm and angle } 0.6 \\text{ radians}",
          steps: [
            "A = \\frac{1}{2}(3.8)^2(0.6)",
            "A = 0.5 \\times 14.44 \\times 0.6",
            "A = 4.332 \\text{ cm}^2"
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
          question: "\\text{radius } 3\\text{cm and area } 5\\text{cm}^2",
          steps: [
            "A = \\frac{1}{2}r^2\\theta \\implies 5 = \\frac{1}{2}(3)^2\\theta",
            "5 = 4.5\\theta",
            "\\theta = \\frac{5}{4.5} = \\frac{10}{9} \\approx 1.11 \\text{ radians}"
          ]
        },
        {
          id: "3b",
          question: "\\text{radius } 7\\text{cm and area } 30\\text{cm}^2",
          steps: [
            "30 = \\frac{1}{2}(7)^2\\theta",
            "30 = 24.5\\theta",
            "\\theta = \\frac{30}{24.5} = \\frac{60}{49} \\approx 1.22 \\text{ radians}"
          ]
        }
      ]
    },
    {
      sectionNumber: 4,
      instruction: "POQ is the sector of a circle, centre O, radius 10 cm. The length of arc PQ is 8 cm. Find:",
      problems: [
        {
          id: "4a",
          question: "\\text{angle } POQ, \\text{ in radians}",
          steps: [
            "\\text{Use the arc length formula: } s = r\\theta",
            "8 = 10\\theta",
            "\\theta = \\frac{8}{10} = 0.8 \\text{ radians}"
          ]
        },
        {
          id: "4b",
          question: "\\text{the area of the sector } POQ",
          steps: [
            "A = \\frac{1}{2}r^2\\theta",
            "A = \\frac{1}{2}(10)^2(0.8)",
            "A = \\frac{1}{2}(100)(0.8) = 50 \\times 0.8",
            "A = 40 \\text{ cm}^2"
          ]
        }
      ]
    },
    {
      sectionNumber: 5,
      instruction: "A sector of a circle, radius r cm, has a perimeter of 150 cm. Find an expression, in terms of r, for the area of the sector.",
      problems: [
        {
          id: "5",
          question: "\\text{Express Area in terms of } r",
          steps: [
            "\\text{Perimeter of sector} = 2r + s = 2r + r\\theta",
            "2r + r\\theta = 150 \\implies r\\theta = 150 - 2r \\implies \\theta = \\frac{150 - 2r}{r}",
            "\\text{Area} = \\frac{1}{2}r^2\\theta",
            "A = \\frac{1}{2}r^2\\left(\\frac{150 - 2r}{r}\\right)",
            "A = \\frac{1}{2}r(150 - 2r)",
            "A = 75r - r^2 \\text{ cm}^2"
          ]
        }
      ]
    },
    {
      sectionNumber: 6,
      instruction: "ABCD is a rectangle with AB = 9 cm and BC = 18 cm. O is the midpoint of BC. OAED is a sector of a circle, centre O. Find:",
      problems: [
        {
          id: "6a",
          question: "AO",
          steps: [
            "\\text{Since O is the midpoint of BC, } BO = \\frac{18}{2} = 9 \\text{ cm.}",
            "\\text{In right-angled } \\triangle ABO:",
            "AO^2 = AB^2 + BO^2",
            "AO^2 = 9^2 + 9^2 = 81 + 81 = 162",
            "AO = \\sqrt{162} = 9\\sqrt{2} \\approx 12.73 \\text{ cm}"
          ]
        },
        {
          id: "6b",
          question: "\\text{angle } AOD, \\text{ in radians}",
          steps: [
            "\\tan(\\angle AOB) = \\frac{AB}{BO} = \\frac{9}{9} = 1 \\implies \\angle AOB = \\frac{\\pi}{4}",
            "\\text{By symmetry, } \\angle DOC = \\frac{\\pi}{4}",
            "\\angle AOD = \\pi - \\angle AOB - \\angle DOC = \\pi - \\frac{\\pi}{4} - \\frac{\\pi}{4}",
            "\\angle AOD = \\frac{\\pi}{2} \\text{ radians}"
          ]
        },
        {
          id: "6c",
          question: "\\text{the area of the shaded region}",
          steps: [
            "\\text{Shaded region} = \\text{Area of sector } OAED - \\text{Area of } \\triangle OAD",
            "\\text{Area of sector} = \\frac{1}{2}r^2\\theta = \\frac{1}{2}(162)\\left(\\frac{\\pi}{2}\\right) = \\frac{81\\pi}{2}",
            "\\text{Area of } \\triangle OAD = \\frac{1}{2}(OA)(OD)\\sin(\\angle AOD) = \\frac{1}{2}(162)\\sin\\left(\\frac{\\pi}{2}\\right) = 81(1) = 81",
            "\\text{Area} = \\frac{81\\pi}{2} - 81 = 81\\left(\\frac{\\pi}{2} - 1\\right) \\approx 46.2 \\text{ cm}^2"
          ]
        }
      ]
    },
    {
      sectionNumber: 7,
      instruction: "The circle has radius 12 cm and centre O. PQ is a tangent to the circle at the point P. QRO is a straight line. Find:",
      problems: [
        {
          id: "7a",
          question: "\\text{angle } POQ, \\text{ in radians}",
          steps: [
            "\\text{Since PQ is a tangent at P, } \\angle OPQ = 90^\\circ.",
            "\\text{In right } \\triangle OPQ: \\tan(\\angle POQ) = \\frac{PQ}{OP} = \\frac{35}{12}",
            "\\angle POQ = \\tan^{-1}\\left(\\frac{35}{12}\\right) \\approx 1.241 \\text{ radians}"
          ]
        },
        {
          id: "7b",
          question: "\\text{the area of sector } POR",
          steps: [
            "A = \\frac{1}{2}r^2\\theta",
            "A = \\frac{1}{2}(12)^2(1.241)",
            "A = 72 \\times 1.241 \\approx 89.35 \\text{ cm}^2"
          ]
        },
        {
          id: "7c",
          question: "\\text{the area of the shaded region}",
          steps: [
            "\\text{Shaded Area} = \\text{Area of } \\triangle OPQ - \\text{Area of sector } POR",
            "\\text{Area of } \\triangle OPQ = \\frac{1}{2} \\times 12 \\times 35 = 210",
            "\\text{Shaded Area} = 210 - 89.35 = 120.65 \\approx 121 \\text{ cm}^2"
          ]
        }
      ]
    },
    {
      sectionNumber: 8,
      instruction: "AOB is the sector of a circle, centre O, radius 8 cm. AC is a tangent to the circle at the point A. CBO is a straight line and the area of sector AOB is 32 cm². Find:",
      problems: [
        {
          id: "8a",
          question: "\\text{angle } AOB, \\text{ in radians}",
          steps: [
            "\\text{Area of sector} = \\frac{1}{2}r^2\\theta",
            "32 = \\frac{1}{2}(8)^2\\theta = 32\\theta",
            "\\theta = 1 \\text{ radian}"
          ]
        },
        {
          id: "8b",
          question: "\\text{the area of } \\triangle AOC",
          steps: [
            "\\text{Since AC is tangent at A, } \\angle OAC = 90^\\circ.",
            "\\text{In right } \\triangle OAC: \\tan(\\angle AOC) = \\frac{AC}{OA} \\implies \\tan(1) = \\frac{AC}{8} \\implies AC = 8\\tan(1)",
            "\\text{Area} = \\frac{1}{2} \\times OA \\times AC = \\frac{1}{2}(8)(8\\tan(1))",
            "= 32\\tan(1) \\approx 49.8 \\text{ cm}^2"
          ]
        },
        {
          id: "8c",
          question: "\\text{the area of the shaded region}",
          steps: [
            "\\text{Shaded Area} = \\text{Area of } \\triangle AOC - \\text{Area of sector } AOB",
            "\\text{Shaded Area} = 32\\tan(1) - 32",
            "\\approx 49.8 - 32 = 17.8 \\text{ cm}^2"
          ]
        }
      ]
    },
    {
      sectionNumber: 9,
      instruction: "Triangle EFG is isosceles with EG = FG = 9 cm. GH is an arc of a circle, centre F, with angle HFG = 0.6 radians. Find:",
      problems: [
        {
          id: "9a",
          question: "\\text{the area of sector } HFG",
          steps: [
            "A = \\frac{1}{2}r^2\\theta",
            "A = \\frac{1}{2}(9)^2(0.6)",
            "A = \\frac{1}{2}(81)(0.6) = 24.3 \\text{ cm}^2"
          ]
        },
        {
          id: "9b",
          question: "\\text{the area of } \\triangle EFG",
          steps: [
            "\\text{Drop a perpendicular from G to EF to meet at M.}",
            "\\text{In right } \\triangle GMF: FM = 9\\cos(0.6) \\text{ and } GM = 9\\sin(0.6)",
            "\\text{Since } \\triangle EFG \\text{ is isosceles, } EF = 2 \\times FM = 18\\cos(0.6)",
            "\\text{Area} = \\frac{1}{2} \\times EF \\times GM = \\frac{1}{2}(18\\cos(0.6))(9\\sin(0.6))",
            "= 81\\cos(0.6)\\sin(0.6) \\approx 37.75 \\text{ cm}^2"
          ]
        },
        {
          id: "9c",
          question: "\\text{the area of the shaded region}",
          steps: [
            "\\text{Shaded Area} = \\text{Area of } \\triangle EFG - \\text{Area of sector } HFG",
            "\\text{Shaded Area} = 37.75 - 24.3",
            "= 13.45 \\approx 13.5 \\text{ cm}^2"
          ]
        }
      ]
    },
    {
      sectionNumber: 10,
      instruction: "The diagram shows a circle, centre O, radius 12 cm. Angle AOB = θ radians. Arc AB = 9π cm.",
      problems: [
        {
          id: "10a",
          question: "\\text{Show that } \\theta = \\frac{3\\pi}{4}",
          steps: [
            "\\text{Arc length } s = r\\theta",
            "9\\pi = 12\\theta",
            "\\theta = \\frac{9\\pi}{12} = \\frac{3\\pi}{4} \\text{ (Shown)}"
          ]
        },
        {
          id: "10b",
          question: "\\text{Find the area of the shaded region}",
          steps: [
            "\\text{Shaded Area} = \\text{Area of sector } AOB - \\text{Area of } \\triangle AOB",
            "\\text{Area of sector} = \\frac{1}{2}(12)^2\\left(\\frac{3\\pi}{4}\\right) = 72 \\times \\frac{3\\pi}{4} = 54\\pi",
            "\\text{Area of } \\triangle AOB = \\frac{1}{2}(12)^2\\sin\\left(\\frac{3\\pi}{4}\\right) = 72 \\times \\frac{\\sqrt{2}}{2} = 36\\sqrt{2}",
            "\\text{Shaded Area} = 54\\pi - 36\\sqrt{2} \\approx 118.7 \\text{ cm}^2"
          ]
        }
      ]
    },
    {
      sectionNumber: 11,
      instruction: "AOD is a sector of a circle, centre O, radius 4 cm. BOC is a sector of a circle, centre O, radius 10 cm. The shaded region has a perimeter of 18 cm. Find:",
      problems: [
        {
          id: "11a",
          question: "\\text{angle } AOD, \\text{ in radians}",
          steps: [
            "\\text{Let } \\angle AOD = \\theta.",
            "\\text{Perimeter} = AB + \\text{arc } BC + CD + \\text{arc } AD",
            "AB = OB - OA = 10 - 4 = 6 \\text{ cm}",
            "CD = OD - OC = 10 - 4 = 6 \\text{ cm}",
            "\\text{arc } BC = 10\\theta",
            "\\text{arc } AD = 4\\theta",
            "6 + 10\\theta + 6 + 4\\theta = 18 \\implies 14\\theta = 6",
            "\\theta = \\frac{6}{14} = \\frac{3}{7} \\text{ radians}"
          ]
        },
        {
          id: "11b",
          question: "\\text{the area of the shaded region}",
          steps: [
            "\\text{Shaded Area} = \\text{Area of sector } BOC - \\text{Area of sector } AOD",
            "A = \\frac{1}{2}(10)^2\\left(\\frac{3}{7}\\right) - \\frac{1}{2}(4)^2\\left(\\frac{3}{7}\\right)",
            "A = \\frac{1}{2}\\left(\\frac{3}{7}\\right)(100 - 16)",
            "A = \\frac{3}{14}(84) = 3 \\times 6",
            "A = 18 \\text{ cm}^2"
          ]
        }
      ]
    },
    {
      sectionNumber: 12,
      instruction: "AOB is a sector of a circle, centre O, with radius 9 cm. Angle COD = 0.5 radians and angle ODC is a right angle. OC = 5 cm. Find:",
      problems: [
        {
          id: "12a",
          question: "OD",
          steps: [
            "\\text{In right } \\triangle ODC:",
            "\\cos(0.5) = \\frac{OD}{OC}",
            "OD = 5\\cos(0.5) \\approx 4.39 \\text{ cm}"
          ]
        },
        {
          id: "12b",
          question: "CD",
          steps: [
            "\\text{In right } \\triangle ODC:",
            "\\sin(0.5) = \\frac{CD}{OC}",
            "CD = 5\\sin(0.5) \\approx 2.40 \\text{ cm}"
          ]
        },
        {
          id: "12c",
          question: "\\text{the perimeter of the shaded region}",
          steps: [
            "\\text{Perimeter} = \\text{arc } AB + BD + \\text{arc } CD + CA",
            "CA = OA - OC = 9 - 5 = 4 \\text{ cm}",
            "BD = OB - OD = 9 - 5\\cos(0.5)",
            "\\text{arc } AB = 9(0.5) = 4.5 \\text{ cm}",
            "\\text{arc } CD = 5(0.5) = 2.5 \\text{ cm}",
            "\\text{Perimeter} = 4.5 + (9 - 5\\cos(0.5)) + 2.5 + 4",
            "= 20 - 5\\cos(0.5) \\approx 20 - 4.388 = 15.612 \\text{ cm}"
          ]
        },
        {
          id: "12d",
          question: "\\text{the area of the shaded region}",
          steps: [
            "\\text{Shaded Area} = \\text{Area of sector } AOB - \\text{Area of sector } COD",
            "A = \\frac{1}{2}(9)^2(0.5) - \\frac{1}{2}(5)^2(0.5)",
            "A = 0.25(81) - 0.25(25) = 0.25(56)",
            "A = 14 \\text{ cm}^2"
          ]
        }
      ]
    },
    {
      sectionNumber: 13,
      instruction: "FOG is a sector of a circle, centre O, with angle FOG = 1.2 radians. EOH is a sector of a circle, centre O, with radius 5 cm. The shaded region has an area of 71.4 cm². Find the perimeter of the shaded region.",
      problems: [
        {
          id: "13",
          question: "\\text{Find the perimeter}",
          steps: [
            "\\text{Let } R \\text{ be the radius of the large sector.}",
            "\\text{Shaded Area} = \\text{Area of sector } FOG - \\text{Area of sector } EOH",
            "71.4 = \\frac{1}{2}(R)^2(1.2) - \\frac{1}{2}(5)^2(1.2)",
            "71.4 = 0.6R^2 - 15",
            "0.6R^2 = 86.4 \\implies R^2 = 144 \\implies R = 12 \\text{ cm}",
            "\\text{Perimeter} = \\text{arc } FG + GH + \\text{arc } EH + EF",
            "GH = 12 - 5 = 7 \\text{ cm}",
            "EF = 12 - 5 = 7 \\text{ cm}",
            "\\text{arc } FG = 12 \\times 1.2 = 14.4 \\text{ cm}",
            "\\text{arc } EH = 5 \\times 1.2 = 6 \\text{ cm}",
            "\\text{Perimeter} = 14.4 + 7 + 6 + 7 = 34.4 \\text{ cm}"
          ]
        }
      ]
    }
  ]
};

export default exercise83Solutions;