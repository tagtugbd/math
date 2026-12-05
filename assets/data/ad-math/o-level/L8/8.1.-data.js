/**
 * 8.1-data.js
 * Data structure for Exercise 8.1 (Radians)
 * 
 * Note: String values are formatted with LaTeX syntax.
 */

const exercise81Solutions = {
  title: "8.1: Radian Measure",
  subtitle: "Converting between degrees and radians",
  description: "Learn the relationship between degrees and radians. This lesson covers converting angles from degrees to radians (in terms of pi and as decimals), converting from radians back to degrees, and finding exact trigonometric values for common radian angles.",

  sections: [
    {
      sectionNumber: 1,
      instruction: "Convert these angles to radians, in terms of \\(\\pi\\).",
      problems: [
        {
          id: "1a",
          question: "10^\\circ",
          steps: [
            "\\text{Multiply by } \\frac{\\pi}{180^\\circ}:",
            "10 \\times \\frac{\\pi}{180} = \\frac{10\\pi}{180}",
            "= \\frac{\\pi}{18}"
          ]
        },
        {
          id: "1b",
          question: "20^\\circ",
          steps: [
            "20 \\times \\frac{\\pi}{180} = \\frac{20\\pi}{180}",
            "= \\frac{\\pi}{9}"
          ]
        },
        {
          id: "1c",
          question: "40^\\circ",
          steps: [
            "40 \\times \\frac{\\pi}{180} = \\frac{40\\pi}{180}",
            "= \\frac{2\\pi}{9}"
          ]
        },
        {
          id: "1d",
          question: "50^\\circ",
          steps: [
            "50 \\times \\frac{\\pi}{180} = \\frac{50\\pi}{180}",
            "= \\frac{5\\pi}{18}"
          ]
        },
        {
          id: "1e",
          question: "15^\\circ",
          steps: [
            "15 \\times \\frac{\\pi}{180} = \\frac{15\\pi}{180}",
            "= \\frac{\\pi}{12}"
          ]
        },
        {
          id: "1f",
          question: "120^\\circ",
          steps: [
            "120 \\times \\frac{\\pi}{180} = \\frac{120\\pi}{180}",
            "= \\frac{2\\pi}{3}"
          ]
        },
        {
          id: "1g",
          question: "135^\\circ",
          steps: [
            "135 \\times \\frac{\\pi}{180} = \\frac{135\\pi}{180}",
            "= \\frac{3\\pi}{4}"
          ]
        },
        {
          id: "1h",
          question: "225^\\circ",
          steps: [
            "225 \\times \\frac{\\pi}{180} = \\frac{225\\pi}{180}",
            "= \\frac{5\\pi}{4}"
          ]
        },
        {
          id: "1i",
          question: "360^\\circ",
          steps: [
            "360 \\times \\frac{\\pi}{180} = 2\\pi"
          ]
        },
        {
          id: "1j",
          question: "720^\\circ",
          steps: [
            "720 \\times \\frac{\\pi}{180} = 4\\pi"
          ]
        },
        {
          id: "1k",
          question: "80^\\circ",
          steps: [
            "80 \\times \\frac{\\pi}{180} = \\frac{80\\pi}{180}",
            "= \\frac{4\\pi}{9}"
          ]
        },
        {
          id: "1l",
          question: "300^\\circ",
          steps: [
            "300 \\times \\frac{\\pi}{180} = \\frac{300\\pi}{180}",
            "= \\frac{5\\pi}{3}"
          ]
        },
        {
          id: "1m",
          question: "9^\\circ",
          steps: [
            "9 \\times \\frac{\\pi}{180} = \\frac{9\\pi}{180}",
            "= \\frac{\\pi}{20}"
          ]
        },
        {
          id: "1n",
          question: "75^\\circ",
          steps: [
            "75 \\times \\frac{\\pi}{180} = \\frac{75\\pi}{180}",
            "= \\frac{5\\pi}{12}"
          ]
        },
        {
          id: "1o",
          question: "210^\\circ",
          steps: [
            "210 \\times \\frac{\\pi}{180} = \\frac{210\\pi}{180}",
            "= \\frac{7\\pi}{6}"
          ]
        }
      ]
    },
    {
      sectionNumber: 2,
      instruction: "Convert these angles to degrees.",
      problems: [
        {
          id: "2a",
          question: "\\frac{\\pi}{2}",
          steps: [
            "\\text{Multiply by } \\frac{180^\\circ}{\\pi}:",
            "\\frac{\\pi}{2} \\times \\frac{180}{\\pi} = 90^\\circ"
          ]
        },
        {
          id: "2b",
          question: "\\frac{\\pi}{6}",
          steps: [
            "\\frac{\\pi}{6} \\times \\frac{180}{\\pi} = 30^\\circ"
          ]
        },
        {
          id: "2c",
          question: "\\frac{\\pi}{12}",
          steps: [
            "\\frac{\\pi}{12} \\times \\frac{180}{\\pi} = 15^\\circ"
          ]
        },
        {
          id: "2d",
          question: "\\frac{\\pi}{9}",
          steps: [
            "\\frac{\\pi}{9} \\times \\frac{180}{\\pi} = 20^\\circ"
          ]
        },
        {
          id: "2e",
          question: "\\frac{2\\pi}{3}",
          steps: [
            "\\frac{2\\pi}{3} \\times \\frac{180}{\\pi} = 120^\\circ"
          ]
        },
        {
          id: "2f",
          question: "\\frac{4\\pi}{5}",
          steps: [
            "\\frac{4\\pi}{5} \\times \\frac{180}{\\pi} = 144^\\circ"
          ]
        },
        {
          id: "2g",
          question: "\\frac{7\\pi}{10}",
          steps: [
            "\\frac{7\\pi}{10} \\times \\frac{180}{\\pi} = 126^\\circ"
          ]
        },
        {
          id: "2h",
          question: "\\frac{5\\pi}{12}",
          steps: [
            "\\frac{5\\pi}{12} \\times \\frac{180}{\\pi} = 75^\\circ"
          ]
        },
        {
          id: "2i",
          question: "\\frac{3\\pi}{20}",
          steps: [
            "\\frac{3\\pi}{20} \\times \\frac{180}{\\pi} = 27^\\circ"
          ]
        },
        {
          id: "2j",
          question: "\\frac{9\\pi}{10}",
          steps: [
            "\\frac{9\\pi}{10} \\times \\frac{180}{\\pi} = 162^\\circ"
          ]
        },
        {
          id: "2k",
          question: "\\frac{6\\pi}{5}",
          steps: [
            "\\frac{6\\pi}{5} \\times \\frac{180}{\\pi} = 216^\\circ"
          ]
        },
        {
          id: "2l",
          question: "3\\pi",
          steps: [
            "3\\pi \\times \\frac{180}{\\pi} = 540^\\circ"
          ]
        },
        {
          id: "2m",
          question: "\\frac{7\\pi}{4}",
          steps: [
            "\\frac{7\\pi}{4} \\times \\frac{180}{\\pi} = 315^\\circ"
          ]
        },
        {
          id: "2n",
          question: "\\frac{8\\pi}{3}",
          steps: [
            "\\frac{8\\pi}{3} \\times \\frac{180}{\\pi} = 480^\\circ"
          ]
        },
        {
          id: "2o",
          question: "\\frac{9\\pi}{2}",
          steps: [
            "\\frac{9\\pi}{2} \\times \\frac{180}{\\pi} = 810^\\circ"
          ]
        }
      ]
    },
    {
      sectionNumber: 3,
      instruction: "Write each of these angles in radians, correct to 3 s.f.",
      problems: [
        {
          id: "3a",
          question: "32^\\circ",
          steps: [
            "32 \\times \\frac{\\pi}{180} \\approx 0.5585...",
            "= 0.559 \\text{ rad}"
          ]
        },
        {
          id: "3b",
          question: "55^\\circ",
          steps: [
            "55 \\times \\frac{\\pi}{180} \\approx 0.9599...",
            "= 0.960 \\text{ rad}"
          ]
        },
        {
          id: "3c",
          question: "84^\\circ",
          steps: [
            "84 \\times \\frac{\\pi}{180} \\approx 1.466...",
            "= 1.47 \\text{ rad}"
          ]
        },
        {
          id: "3d",
          question: "123^\\circ",
          steps: [
            "123 \\times \\frac{\\pi}{180} \\approx 2.1467...",
            "= 2.15 \\text{ rad}"
          ]
        },
        {
          id: "3e",
          question: "247^\\circ",
          steps: [
            "247 \\times \\frac{\\pi}{180} \\approx 4.3109...",
            "= 4.31 \\text{ rad}"
          ]
        }
      ]
    },
    {
      sectionNumber: 4,
      instruction: "Write each of these angles in degrees correct to 1 decimal place.",
      problems: [
        {
          id: "4a",
          question: "1.3 \\text{ rad}",
          steps: [
            "1.3 \\times \\frac{180}{\\pi} \\approx 74.484...",
            "= 74.5^\\circ"
          ]
        },
        {
          id: "4b",
          question: "2.5 \\text{ rad}",
          steps: [
            "2.5 \\times \\frac{180}{\\pi} \\approx 143.239...",
            "= 143.2^\\circ"
          ]
        },
        {
          id: "4c",
          question: "1.02 \\text{ rad}",
          steps: [
            "1.02 \\times \\frac{180}{\\pi} \\approx 58.441...",
            "= 58.4^\\circ"
          ]
        },
        {
          id: "4d",
          question: "1.83 \\text{ rad}",
          steps: [
            "1.83 \\times \\frac{180}{\\pi} \\approx 104.851...",
            "= 104.9^\\circ"
          ]
        },
        {
          id: "4e",
          question: "0.58 \\text{ rad}",
          steps: [
            "0.58 \\times \\frac{180}{\\pi} \\approx 33.231...",
            "= 33.2^\\circ"
          ]
        }
      ]
    },
    {
      sectionNumber: 5,
      instruction: "Copy and complete the tables, giving your answers in terms of \\(\\pi\\).",
      problems: [
        {
          id: "5a",
          question: "\\text{Table A (0 to 360 degrees)}",
          steps: [
            "\\text{Degrees: } 0, 45, 90, 135, 180, 225, 270, 315, 360",
            "\\text{Radians: } 0, \\frac{\\pi}{4}, \\frac{\\pi}{2}, \\frac{3\\pi}{4}, \\pi, \\frac{5\\pi}{4}, \\frac{3\\pi}{2}, \\frac{7\\pi}{4}, 2\\pi"
          ]
        },
        {
          id: "5b",
          question: "\\text{Table B (0 to 360 degrees in 30 degree steps)}",
          steps: [
            "\\text{Degrees: } 0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330, 360",
            "\\text{Radians: } 0, \\frac{\\pi}{6}, \\frac{\\pi}{3}, \\frac{\\pi}{2}, \\frac{2\\pi}{3}, \\frac{5\\pi}{6}, \\pi, \\frac{7\\pi}{6}, \\frac{4\\pi}{3}, \\frac{3\\pi}{2}, \\frac{5\\pi}{3}, \\frac{11\\pi}{6}, 2\\pi"
          ]
        }
      ]
    },
    {
      sectionNumber: 6,
      instruction: "Use your calculator to find:",
      problems: [
        {
          id: "6a",
          question: "\\sin 1.3 \\text{ rad}",
          steps: [
            "\\text{Ensure calculator is in radian (RAD) mode.}",
            "\\sin(1.3) \\approx 0.9636"
          ]
        },
        {
          id: "6b",
          question: "\\tan 0.8 \\text{ rad}",
          steps: [
            "\\text{Ensure calculator is in radian (RAD) mode.}",
            "\\tan(0.8) \\approx 1.0296"
          ]
        },
        {
          id: "6c",
          question: "\\sin 1.2 \\text{ rad}",
          steps: [
            "\\text{Ensure calculator is in radian (RAD) mode.}",
            "\\sin(1.2) \\approx 0.9320"
          ]
        },
        {
          id: "6d",
          question: "\\sin\\left(\\frac{\\pi}{2}\\right)",
          steps: [
            "\\text{Ensure calculator is in radian (RAD) mode.}",
            "\\sin\\left(\\frac{\\pi}{2}\\right) = 1"
          ]
        },
        {
          id: "6e",
          question: "\\cos\\left(\\frac{\\pi}{3}\\right)",
          steps: [
            "\\text{Ensure calculator is in radian (RAD) mode.}",
            "\\cos\\left(\\frac{\\pi}{3}\\right) = 0.5"
          ]
        },
        {
          id: "6f",
          question: "\\tan\\left(\\frac{\\pi}{4}\\right)",
          steps: [
            "\\text{Ensure calculator is in radian (RAD) mode.}",
            "\\tan\\left(\\frac{\\pi}{4}\\right) = 1"
          ]
        }
      ]
    }
  ]
};

export default exercise81Solutions;