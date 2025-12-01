// Letter path definitions using bezier curves - inspired by SwiftUI's Hello animation
// Each letter is defined on a 7x26 grid (similar to Swift's LayoutGuideConfig.grid)
// Grid helper: g(col, row) returns [x, y] coordinates

type GridFn = (col: number, row: number) => [number, number];
type PathGenerator = (g: GridFn) => string;

// Lowercase letters - flowing handwritten style with bezier curves
export const lowercaseLetters: Record<string, PathGenerator> = {
  'a': (g) => {
    // Circular part with stem
    const [x1, y1] = g(5.5, 12);
    const [x2, y2] = g(2, 15);
    const [x3, y3] = g(5.5, 18);
    const [x4, y4] = g(5.5, 12);
    const [x5, y5] = g(5.5, 18.5);
    return `M ${x1} ${y1} C ${x1-3} ${y1-0.5}, ${x2-0.5} ${y2-1}, ${x2} ${y2} C ${x2-0.5} ${y2+2.5}, ${x3-2} ${y3+0.5}, ${x3} ${y3} C ${x3+0.5} ${y3-1}, ${x4+0.5} ${y4+1}, ${x4} ${y4} L ${x5} ${y5}`;
  },
  'b': (g) => {
    // Stem with bump
    const [x1, y1] = g(2, 8);
    const [x2, y2] = g(2, 18);
    const [x3, y3] = g(5.5, 15);
    return `M ${x1} ${y1} C ${x1-0.3} ${y1+3}, ${x2-0.3} ${y2-3}, ${x2} ${y2} M ${x2} ${y2-5} C ${x3+1.5} ${y2-5.5}, ${x3+1.5} ${y2+0.5}, ${x2} ${y2}`;
  },
  'c': (g) => {
    // Open curve
    const [x1, y1] = g(5.5, 12.5);
    const [x2, y2] = g(2, 15);
    const [x3, y3] = g(5.5, 17.5);
    return `M ${x1} ${y1} C ${x1-1.5} ${y1-1}, ${x2-0.5} ${y2-2}, ${x2} ${y2} C ${x2-0.5} ${y2+2}, ${x3-1.5} ${y3+1}, ${x3} ${y3}`;
  },
  'd': (g) => {
    // Circular part with tall stem
    const [x1, y1] = g(5.5, 8);
    const [x2, y2] = g(5.5, 18);
    const [x3, y3] = g(2, 15);
    return `M ${x1} ${y1} C ${x1+0.3} ${y1+3}, ${x2+0.3} ${y2-3}, ${x2} ${y2} C ${x2-0.5} ${y2-1}, ${x3+1} ${y3+3}, ${x3} ${y3} C ${x3-0.5} ${y3-2.5}, ${x2-1} ${y2-5.5}, ${x2} ${y2-5}`;
  },
  'e': (g) => {
    // Curved e with crossbar
    const [cx, cy] = g(3.5, 15);
    const [x1, y1] = g(2, 15);
    const [x2, y2] = g(5.5, 12.5);
    const [x3, y3] = g(5.5, 17.5);
    return `M ${x1} ${y1} L ${x2-0.5} ${y1} C ${x2+0.5} ${y1-0.5}, ${x2+0.5} ${y2+0.5}, ${x2} ${y2} C ${x2-1} ${y2-1}, ${x1-0.5} ${y2}, ${x1} ${y1} C ${x1-0.5} ${y1+2.5}, ${x3-1.5} ${y3+1}, ${x3} ${y3}`;
  },
  'f': (g) => {
    // Curved top with crossbar
    const [x1, y1] = g(5, 9);
    const [x2, y2] = g(3.5, 8);
    const [x3, y3] = g(3.5, 18);
    const [x4, y4] = g(2, 13);
    const [x5, y5] = g(5, 13);
    return `M ${x1} ${y1} C ${x1} ${y1-1.5}, ${x2+0.5} ${y2}, ${x2} ${y2+0.5} C ${x2-0.3} ${y2+3}, ${x3-0.3} ${y3-3}, ${x3} ${y3} M ${x4} ${y4} L ${x5} ${y5}`;
  },
  'g': (g) => {
    // Circular part with descender
    const [x1, y1] = g(5.5, 12);
    const [x2, y2] = g(2, 15);
    const [x3, y3] = g(5.5, 18);
    const [x4, y4] = g(5.5, 22);
    const [x5, y5] = g(2, 22);
    return `M ${x1} ${y1} C ${x1-3} ${y1-0.5}, ${x2-0.5} ${y2-1}, ${x2} ${y2} C ${x2-0.5} ${y2+2.5}, ${x3-2} ${y3+0.5}, ${x3} ${y3} L ${x3} ${y3-6} L ${x3} ${y3} C ${x3+0.3} ${y3+2}, ${x4+0.3} ${y4-1}, ${x4} ${y4} C ${x4-1} ${y4+1.5}, ${x5+0.5} ${y5+1}, ${x5} ${y5}`;
  },
  'h': (g) => {
    // Stem with arch
    const [x1, y1] = g(2, 8);
    const [x2, y2] = g(2, 18);
    const [x3, y3] = g(2, 13);
    const [x4, y4] = g(5.5, 12);
    const [x5, y5] = g(5.5, 18);
    return `M ${x1} ${y1} C ${x1-0.3} ${y1+3}, ${x2-0.3} ${y2-3}, ${x2} ${y2} M ${x3} ${y3} C ${x3+0.5} ${y3-1.5}, ${x4-1} ${y4}, ${x4} ${y4} C ${x4+0.3} ${y4+2}, ${x5+0.3} ${y5-2}, ${x5} ${y5}`;
  },
  'i': (g) => {
    // Dot and stem
    const [x1, y1] = g(3.5, 9);
    const [x2, y2] = g(3.5, 12);
    const [x3, y3] = g(3.5, 18);
    return `M ${x1} ${y1} C ${x1+0.3} ${y1}, ${x1+0.3} ${y1+0.5}, ${x1} ${y1+0.5} M ${x2} ${y2} C ${x2-0.2} ${y2+2}, ${x3-0.2} ${y3-2}, ${x3} ${y3}`;
  },
  'j': (g) => {
    // Dot with curved descender
    const [x1, y1] = g(4, 9);
    const [x2, y2] = g(4, 12);
    const [x3, y3] = g(4, 21);
    const [x4, y4] = g(2, 22);
    return `M ${x1} ${y1} C ${x1+0.3} ${y1}, ${x1+0.3} ${y1+0.5}, ${x1} ${y1+0.5} M ${x2} ${y2} C ${x2+0.2} ${y2+3}, ${x3+0.2} ${y3-2}, ${x3} ${y3} C ${x3-0.5} ${y3+1.5}, ${x4+0.5} ${y4+0.5}, ${x4} ${y4}`;
  },
  'k': (g) => {
    // Stem with two diagonals
    const [x1, y1] = g(2, 8);
    const [x2, y2] = g(2, 18);
    const [x3, y3] = g(5.5, 12);
    const [x4, y4] = g(2, 15);
    const [x5, y5] = g(5.5, 18);
    return `M ${x1} ${y1} C ${x1-0.2} ${y1+3}, ${x2-0.2} ${y2-3}, ${x2} ${y2} M ${x3} ${y3} C ${x3-1} ${y3+1}, ${x4+1} ${y4-0.5}, ${x4} ${y4} C ${x4+1} ${y4+1}, ${x5-1} ${y5-1}, ${x5} ${y5}`;
  },
  'l': (g) => {
    // Simple curved stem
    const [x1, y1] = g(3, 8);
    const [x2, y2] = g(3, 17.5);
    const [x3, y3] = g(4.5, 18);
    return `M ${x1} ${y1} C ${x1-0.3} ${y1+3}, ${x2-0.3} ${y2-3}, ${x2} ${y2} C ${x2+0.3} ${y2+0.5}, ${x3-0.3} ${y3}, ${x3} ${y3}`;
  },
  'm': (g) => {
    // Double arch
    const [x1, y1] = g(1, 18);
    const [x2, y2] = g(1, 12);
    const [x3, y3] = g(3.5, 12);
    const [x4, y4] = g(3.5, 18);
    const [x5, y5] = g(6, 12);
    const [x6, y6] = g(6, 18);
    return `M ${x1} ${y1} C ${x1-0.2} ${y1-2}, ${x2-0.2} ${y2+2}, ${x2} ${y2} C ${x2+0.5} ${y2-1}, ${x3-0.5} ${y3-1}, ${x3} ${y3} C ${x3+0.2} ${y3+2}, ${x4+0.2} ${y4-2}, ${x4} ${y4} M ${x3} ${y3} C ${x3+0.5} ${y3-1}, ${x5-0.5} ${y5-1}, ${x5} ${y5} C ${x5+0.2} ${y5+2}, ${x6+0.2} ${y6-2}, ${x6} ${y6}`;
  },
  'n': (g) => {
    // Stem with arch
    const [x1, y1] = g(2, 18);
    const [x2, y2] = g(2, 12);
    const [x3, y3] = g(5.5, 12);
    const [x4, y4] = g(5.5, 18);
    return `M ${x1} ${y1} C ${x1-0.2} ${y1-2}, ${x2-0.2} ${y2+2}, ${x2} ${y2} C ${x2+0.5} ${y2-1}, ${x3-0.5} ${y3-1}, ${x3} ${y3} C ${x3+0.2} ${y3+2}, ${x4+0.2} ${y4-2}, ${x4} ${y4}`;
  },
  'o': (g) => {
    // Oval
    const [cx, cy] = g(3.5, 15);
    const rx = 2;
    const ry = 3;
    return `M ${cx} ${cy-ry} C ${cx+rx+1} ${cy-ry}, ${cx+rx+1} ${cy+ry}, ${cx} ${cy+ry} C ${cx-rx-1} ${cy+ry}, ${cx-rx-1} ${cy-ry}, ${cx} ${cy-ry}`;
  },
  'p': (g) => {
    // Descender with bump
    const [x1, y1] = g(2, 12);
    const [x2, y2] = g(2, 22);
    const [x3, y3] = g(5.5, 15);
    return `M ${x1} ${y1} C ${x1-0.2} ${y1+3}, ${x2-0.2} ${y2-3}, ${x2} ${y2} M ${x1} ${y1} C ${x3+1.5} ${y1-0.5}, ${x3+1.5} ${y3+3.5}, ${x1} ${y3+3}`;
  },
  'q': (g) => {
    // Circular with descender
    const [x1, y1] = g(5.5, 12);
    const [x2, y2] = g(5.5, 22);
    const [x3, y3] = g(2, 15);
    const [x4, y4] = g(6.5, 23);
    return `M ${x1} ${y1} C ${x1+0.2} ${y1+3}, ${x2+0.2} ${y2-3}, ${x2} ${y2} C ${x2+0.3} ${y2+0.5}, ${x4-0.5} ${y4}, ${x4} ${y4} M ${x1} ${y1} C ${x3-1.5} ${y1-0.5}, ${x3-1.5} ${y3+3.5}, ${x1} ${y3+3}`;
  },
  'r': (g) => {
    // Stem with curved top
    const [x1, y1] = g(2, 18);
    const [x2, y2] = g(2, 12);
    const [x3, y3] = g(5.5, 11);
    return `M ${x1} ${y1} C ${x1-0.2} ${y1-2}, ${x2-0.2} ${y2+2}, ${x2} ${y2} C ${x2+0.5} ${y2-1}, ${x3-1} ${y3+0.5}, ${x3} ${y3}`;
  },
  's': (g) => {
    // Double curve
    const [x1, y1] = g(5, 12.5);
    const [x2, y2] = g(2.5, 13);
    const [x3, y3] = g(5, 15);
    const [x4, y4] = g(2, 17.5);
    return `M ${x1} ${y1} C ${x1+0.5} ${y1-0.5}, ${x2-0.5} ${y2-1}, ${x2} ${y2} C ${x2+1} ${y2+0.5}, ${x3-0.5} ${y3-0.5}, ${x3} ${y3} C ${x3+0.5} ${y3+0.5}, ${x4-0.5} ${y4-0.5}, ${x4} ${y4} C ${x4-0.5} ${y4+0.5}, ${x4+1} ${y4+1}, ${x4+1.5} ${y4+0.5}`;
  },
  't': (g) => {
    // Stem with crossbar
    const [x1, y1] = g(3.5, 9);
    const [x2, y2] = g(3.5, 17.5);
    const [x3, y3] = g(4.5, 18);
    const [x4, y4] = g(2, 12);
    const [x5, y5] = g(5, 12);
    return `M ${x1} ${y1} C ${x1-0.2} ${y1+3}, ${x2-0.2} ${y2-3}, ${x2} ${y2} C ${x2+0.3} ${y2+0.5}, ${x3-0.3} ${y3}, ${x3} ${y3} M ${x4} ${y4} L ${x5} ${y5}`;
  },
  'u': (g) => {
    // U shape with stem
    const [x1, y1] = g(2, 12);
    const [x2, y2] = g(2, 16);
    const [x3, y3] = g(5.5, 18);
    const [x4, y4] = g(5.5, 12);
    return `M ${x1} ${y1} C ${x1-0.2} ${y1+1.5}, ${x2-0.2} ${y2-0.5}, ${x2} ${y2} C ${x2-0.3} ${y2+2.5}, ${x3-1} ${y3+0.5}, ${x3} ${y3} C ${x3+0.2} ${y3-2}, ${x4+0.2} ${y4+2}, ${x4} ${y4}`;
  },
  'v': (g) => {
    // V shape
    const [x1, y1] = g(1.5, 12);
    const [x2, y2] = g(3.5, 18);
    const [x3, y3] = g(5.5, 12);
    return `M ${x1} ${y1} C ${x1+0.5} ${y1+2}, ${x2-0.5} ${y2-1}, ${x2} ${y2} C ${x2+0.5} ${y2-1}, ${x3-0.5} ${y3+2}, ${x3} ${y3}`;
  },
  'w': (g) => {
    // Double V
    const [x1, y1] = g(0.5, 12);
    const [x2, y2] = g(2, 18);
    const [x3, y3] = g(3.5, 14);
    const [x4, y4] = g(5, 18);
    const [x5, y5] = g(6.5, 12);
    return `M ${x1} ${y1} C ${x1+0.3} ${y1+2}, ${x2-0.3} ${y2-1}, ${x2} ${y2} C ${x2+0.3} ${y2-1.5}, ${x3-0.3} ${y3+1}, ${x3} ${y3} C ${x3+0.3} ${y3+1.5}, ${x4-0.3} ${y4-1}, ${x4} ${y4} C ${x4+0.3} ${y4-1}, ${x5-0.3} ${y5+2}, ${x5} ${y5}`;
  },
  'x': (g) => {
    // Crossed diagonals
    const [x1, y1] = g(2, 12);
    const [x2, y2] = g(5.5, 18);
    const [x3, y3] = g(5.5, 12);
    const [x4, y4] = g(2, 18);
    return `M ${x1} ${y1} C ${x1+1} ${y1+2}, ${x2-1} ${y2-2}, ${x2} ${y2} M ${x3} ${y3} C ${x3-1} ${y3+2}, ${x4+1} ${y4-2}, ${x4} ${y4}`;
  },
  'y': (g) => {
    // V with descender
    const [x1, y1] = g(1.5, 12);
    const [x2, y2] = g(3.5, 17);
    const [x3, y3] = g(5.5, 12);
    const [x4, y4] = g(2, 22);
    return `M ${x1} ${y1} C ${x1+0.5} ${y1+2}, ${x2-0.5} ${y2-1}, ${x2} ${y2} M ${x3} ${y3} C ${x3-0.5} ${y3+2}, ${x2+0.5} ${y2-1}, ${x2} ${y2} C ${x2-0.5} ${y2+2}, ${x4+0.5} ${y4-1}, ${x4} ${y4}`;
  },
  'z': (g) => {
    // Zigzag
    const [x1, y1] = g(2, 12);
    const [x2, y2] = g(5.5, 12);
    const [x3, y3] = g(2, 18);
    const [x4, y4] = g(5.5, 18);
    return `M ${x1} ${y1} L ${x2} ${y2} C ${x2-0.5} ${y2+1}, ${x3+0.5} ${y3-1}, ${x3} ${y3} L ${x4} ${y4}`;
  },
};

// Uppercase letters - bolder, more structured strokes
export const uppercaseLetters: Record<string, PathGenerator> = {
  'A': (g) => {
    const [x1, y1] = g(0.5, 18);
    const [x2, y2] = g(3.5, 8);
    const [x3, y3] = g(6.5, 18);
    const [x4, y4] = g(1.5, 14);
    const [x5, y5] = g(5.5, 14);
    return `M ${x1} ${y1} C ${x1+0.5} ${y1-3}, ${x2-1} ${y2+2}, ${x2} ${y2} C ${x2+1} ${y2+2}, ${x3-0.5} ${y3-3}, ${x3} ${y3} M ${x4} ${y4} L ${x5} ${y5}`;
  },
  'B': (g) => {
    const [x1, y1] = g(1.5, 8);
    const [x2, y2] = g(1.5, 18);
    const [x3, y3] = g(5, 11);
    const [x4, y4] = g(5.5, 15);
    return `M ${x1} ${y1} L ${x2} ${y2} M ${x1} ${y1} C ${x3+1.5} ${y1}, ${x3+1.5} ${y3+2}, ${x1} ${y3+2} C ${x4+1.5} ${y3+2}, ${x4+1.5} ${y2}, ${x2} ${y2}`;
  },
  'C': (g) => {
    const [x1, y1] = g(6, 10);
    const [x2, y2] = g(2, 13);
    const [x3, y3] = g(6, 16);
    return `M ${x1} ${y1} C ${x1-1} ${y1-2}, ${x2-0.5} ${y2-3}, ${x2} ${y2} C ${x2-0.5} ${y2+3}, ${x3-1} ${y3+2}, ${x3} ${y3}`;
  },
  'D': (g) => {
    const [x1, y1] = g(1.5, 8);
    const [x2, y2] = g(1.5, 18);
    const [x3, y3] = g(5.5, 13);
    return `M ${x1} ${y1} L ${x2} ${y2} M ${x1} ${y1} C ${x3+2} ${y1}, ${x3+2} ${y2}, ${x2} ${y2}`;
  },
  'E': (g) => {
    const [x1, y1] = g(5.5, 8);
    const [x2, y2] = g(1.5, 8);
    const [x3, y3] = g(1.5, 18);
    const [x4, y4] = g(5.5, 18);
    const [x5, y5] = g(4.5, 13);
    return `M ${x1} ${y1} L ${x2} ${y2} L ${x3} ${y3} L ${x4} ${y4} M ${x2} ${g(1.5, 13)[1]} L ${x5} ${y5}`;
  },
  'F': (g) => {
    const [x1, y1] = g(5.5, 8);
    const [x2, y2] = g(1.5, 8);
    const [x3, y3] = g(1.5, 18);
    const [x4, y4] = g(4.5, 13);
    return `M ${x1} ${y1} L ${x2} ${y2} L ${x3} ${y3} M ${x2} ${g(1.5, 13)[1]} L ${x4} ${y4}`;
  },
  'G': (g) => {
    const [x1, y1] = g(6, 10);
    const [x2, y2] = g(2, 13);
    const [x3, y3] = g(6, 16);
    const [x4, y4] = g(6, 13);
    const [x5, y5] = g(4, 13);
    return `M ${x1} ${y1} C ${x1-1} ${y1-2}, ${x2-0.5} ${y2-3}, ${x2} ${y2} C ${x2-0.5} ${y2+3}, ${x3-1} ${y3+2}, ${x3} ${y3} L ${x4} ${y4} L ${x5} ${y5}`;
  },
  'H': (g) => {
    const [x1, y1] = g(1.5, 8);
    const [x2, y2] = g(1.5, 18);
    const [x3, y3] = g(5.5, 8);
    const [x4, y4] = g(5.5, 18);
    const [x5, y5] = g(1.5, 13);
    const [x6, y6] = g(5.5, 13);
    return `M ${x1} ${y1} L ${x2} ${y2} M ${x3} ${y3} L ${x4} ${y4} M ${x5} ${y5} L ${x6} ${y6}`;
  },
  'I': (g) => {
    const [x1, y1] = g(2, 8);
    const [x2, y2] = g(5, 8);
    const [x3, y3] = g(3.5, 8);
    const [x4, y4] = g(3.5, 18);
    const [x5, y5] = g(2, 18);
    const [x6, y6] = g(5, 18);
    return `M ${x1} ${y1} L ${x2} ${y2} M ${x3} ${y3} L ${x4} ${y4} M ${x5} ${y5} L ${x6} ${y6}`;
  },
  'J': (g) => {
    const [x1, y1] = g(2, 8);
    const [x2, y2] = g(5, 8);
    const [x3, y3] = g(4, 8);
    const [x4, y4] = g(4, 16);
    const [x5, y5] = g(1.5, 18);
    return `M ${x1} ${y1} L ${x2} ${y2} M ${x3} ${y3} L ${x4} ${y4} C ${x4} ${y4+2.5}, ${x5+1} ${y5+0.5}, ${x5} ${y5}`;
  },
  'K': (g) => {
    const [x1, y1] = g(1.5, 8);
    const [x2, y2] = g(1.5, 18);
    const [x3, y3] = g(5.5, 8);
    const [x4, y4] = g(1.5, 13);
    const [x5, y5] = g(5.5, 18);
    return `M ${x1} ${y1} L ${x2} ${y2} M ${x3} ${y3} C ${x3-1} ${y3+2}, ${x4+1} ${y4-1}, ${x4} ${y4} C ${x4+1} ${y4+1}, ${x5-1} ${y5-2}, ${x5} ${y5}`;
  },
  'L': (g) => {
    const [x1, y1] = g(1.5, 8);
    const [x2, y2] = g(1.5, 18);
    const [x3, y3] = g(5.5, 18);
    return `M ${x1} ${y1} L ${x2} ${y2} L ${x3} ${y3}`;
  },
  'M': (g) => {
    const [x1, y1] = g(0.5, 18);
    const [x2, y2] = g(0.5, 8);
    const [x3, y3] = g(3.5, 14);
    const [x4, y4] = g(6.5, 8);
    const [x5, y5] = g(6.5, 18);
    return `M ${x1} ${y1} L ${x2} ${y2} L ${x3} ${y3} L ${x4} ${y4} L ${x5} ${y5}`;
  },
  'N': (g) => {
    const [x1, y1] = g(1.5, 18);
    const [x2, y2] = g(1.5, 8);
    const [x3, y3] = g(5.5, 18);
    const [x4, y4] = g(5.5, 8);
    return `M ${x1} ${y1} L ${x2} ${y2} L ${x3} ${y3} L ${x4} ${y4}`;
  },
  'O': (g) => {
    const [cx, cy] = g(3.5, 13);
    return `M ${cx} ${cy-5} C ${cx+4} ${cy-5}, ${cx+4} ${cy+5}, ${cx} ${cy+5} C ${cx-4} ${cy+5}, ${cx-4} ${cy-5}, ${cx} ${cy-5}`;
  },
  'P': (g) => {
    const [x1, y1] = g(1.5, 18);
    const [x2, y2] = g(1.5, 8);
    const [x3, y3] = g(5.5, 10.5);
    return `M ${x1} ${y1} L ${x2} ${y2} C ${x3+1.5} ${y2}, ${x3+1.5} ${y3+3}, ${x2} ${y3+3}`;
  },
  'Q': (g) => {
    const [cx, cy] = g(3.5, 13);
    const [x1, y1] = g(4, 16);
    const [x2, y2] = g(6, 19);
    return `M ${cx} ${cy-5} C ${cx+4} ${cy-5}, ${cx+4} ${cy+5}, ${cx} ${cy+5} C ${cx-4} ${cy+5}, ${cx-4} ${cy-5}, ${cx} ${cy-5} M ${x1} ${y1} L ${x2} ${y2}`;
  },
  'R': (g) => {
    const [x1, y1] = g(1.5, 18);
    const [x2, y2] = g(1.5, 8);
    const [x3, y3] = g(5.5, 10.5);
    const [x4, y4] = g(5.5, 18);
    return `M ${x1} ${y1} L ${x2} ${y2} C ${x3+1.5} ${y2}, ${x3+1.5} ${y3+3}, ${x2} ${y3+3} L ${x4} ${y4}`;
  },
  'S': (g) => {
    const [x1, y1] = g(5.5, 9);
    const [x2, y2] = g(3, 8);
    const [x3, y3] = g(1.5, 10);
    const [x4, y4] = g(5.5, 16);
    const [x5, y5] = g(3.5, 18);
    const [x6, y6] = g(1.5, 17);
    return `M ${x1} ${y1} C ${x1} ${y1-1.5}, ${x2+0.5} ${y2}, ${x2} ${y2} C ${x2-1} ${y2}, ${x3-0.5} ${y3-1}, ${x3} ${y3} C ${x3-0.5} ${y3+2}, ${x4+0.5} ${y4-2}, ${x4} ${y4} C ${x4+0.5} ${y4+1}, ${x5+0.5} ${y5}, ${x5} ${y5} C ${x5-1} ${y5}, ${x6-0.5} ${y6+1.5}, ${x6} ${y6}`;
  },
  'T': (g) => {
    const [x1, y1] = g(0.5, 8);
    const [x2, y2] = g(6.5, 8);
    const [x3, y3] = g(3.5, 8);
    const [x4, y4] = g(3.5, 18);
    return `M ${x1} ${y1} L ${x2} ${y2} M ${x3} ${y3} L ${x4} ${y4}`;
  },
  'U': (g) => {
    const [x1, y1] = g(1.5, 8);
    const [x2, y2] = g(1.5, 15);
    const [x3, y3] = g(5.5, 15);
    const [x4, y4] = g(5.5, 8);
    return `M ${x1} ${y1} L ${x2} ${y2} C ${x2} ${y2+4}, ${x3} ${y3+4}, ${x3} ${y3} L ${x4} ${y4}`;
  },
  'V': (g) => {
    const [x1, y1] = g(0.5, 8);
    const [x2, y2] = g(3.5, 18);
    const [x3, y3] = g(6.5, 8);
    return `M ${x1} ${y1} C ${x1+1} ${y1+3}, ${x2-1} ${y2-2}, ${x2} ${y2} C ${x2+1} ${y2-2}, ${x3-1} ${y3+3}, ${x3} ${y3}`;
  },
  'W': (g) => {
    const [x1, y1] = g(0, 8);
    const [x2, y2] = g(1.75, 18);
    const [x3, y3] = g(3.5, 12);
    const [x4, y4] = g(5.25, 18);
    const [x5, y5] = g(7, 8);
    return `M ${x1} ${y1} L ${x2} ${y2} L ${x3} ${y3} L ${x4} ${y4} L ${x5} ${y5}`;
  },
  'X': (g) => {
    const [x1, y1] = g(1.5, 8);
    const [x2, y2] = g(5.5, 18);
    const [x3, y3] = g(5.5, 8);
    const [x4, y4] = g(1.5, 18);
    return `M ${x1} ${y1} C ${x1+1.5} ${y1+3}, ${x2-1.5} ${y2-3}, ${x2} ${y2} M ${x3} ${y3} C ${x3-1.5} ${y3+3}, ${x4+1.5} ${y4-3}, ${x4} ${y4}`;
  },
  'Y': (g) => {
    const [x1, y1] = g(0.5, 8);
    const [x2, y2] = g(3.5, 13);
    const [x3, y3] = g(6.5, 8);
    const [x4, y4] = g(3.5, 18);
    return `M ${x1} ${y1} C ${x1+1} ${y1+2}, ${x2-0.5} ${y2-1}, ${x2} ${y2} M ${x3} ${y3} C ${x3-1} ${y3+2}, ${x2+0.5} ${y2-1}, ${x2} ${y2} L ${x4} ${y4}`;
  },
  'Z': (g) => {
    const [x1, y1] = g(1.5, 8);
    const [x2, y2] = g(5.5, 8);
    const [x3, y3] = g(1.5, 18);
    const [x4, y4] = g(5.5, 18);
    return `M ${x1} ${y1} L ${x2} ${y2} L ${x3} ${y3} L ${x4} ${y4}`;
  },
};

// Numbers
export const numberPaths: Record<string, PathGenerator> = {
  '0': (g) => {
    const [cx, cy] = g(3.5, 13);
    return `M ${cx} ${cy-5} C ${cx+3.5} ${cy-5}, ${cx+3.5} ${cy+5}, ${cx} ${cy+5} C ${cx-3.5} ${cy+5}, ${cx-3.5} ${cy-5}, ${cx} ${cy-5}`;
  },
  '1': (g) => {
    const [x1, y1] = g(2, 10);
    const [x2, y2] = g(3.5, 8);
    const [x3, y3] = g(3.5, 18);
    const [x4, y4] = g(2, 18);
    const [x5, y5] = g(5, 18);
    return `M ${x1} ${y1} L ${x2} ${y2} L ${x3} ${y3} M ${x4} ${y4} L ${x5} ${y5}`;
  },
  '2': (g) => {
    const [x1, y1] = g(1.5, 10);
    const [x2, y2] = g(3.5, 8);
    const [x3, y3] = g(5.5, 10);
    const [x4, y4] = g(1.5, 18);
    const [x5, y5] = g(5.5, 18);
    return `M ${x1} ${y1} C ${x1} ${y1-2}, ${x2-1} ${y2}, ${x2} ${y2} C ${x2+1} ${y2}, ${x3} ${y3-2}, ${x3} ${y3} C ${x3} ${y3+3}, ${x4+1} ${y4-1}, ${x4} ${y4} L ${x5} ${y5}`;
  },
  '3': (g) => {
    const [x1, y1] = g(1.5, 9);
    const [x2, y2] = g(3.5, 8);
    const [x3, y3] = g(5, 10.5);
    const [x4, y4] = g(3, 13);
    const [x5, y5] = g(5, 15.5);
    const [x6, y6] = g(3.5, 18);
    const [x7, y7] = g(1.5, 17);
    return `M ${x1} ${y1} C ${x1} ${y1-1.5}, ${x2-0.5} ${y2}, ${x2} ${y2} C ${x3} ${y2}, ${x3+0.5} ${y3+1}, ${x3} ${y3+1.5} C ${x3-0.5} ${y4}, ${x4} ${y4}, ${x4} ${y4} C ${x5-0.5} ${y4}, ${x5+0.5} ${y5-1.5}, ${x5} ${y5} C ${x5} ${y5+2}, ${x6+0.5} ${y6}, ${x6} ${y6} C ${x6-1} ${y6}, ${x7} ${y7+1.5}, ${x7} ${y7}`;
  },
  '4': (g) => {
    const [x1, y1] = g(4.5, 18);
    const [x2, y2] = g(4.5, 8);
    const [x3, y3] = g(1, 14);
    const [x4, y4] = g(6, 14);
    return `M ${x1} ${y1} L ${x2} ${y2} L ${x3} ${y3} L ${x4} ${y4}`;
  },
  '5': (g) => {
    const [x1, y1] = g(5, 8);
    const [x2, y2] = g(2, 8);
    const [x3, y3] = g(2, 12);
    const [x4, y4] = g(5, 13);
    const [x5, y5] = g(5.5, 15.5);
    const [x6, y6] = g(3, 18);
    const [x7, y7] = g(1.5, 17);
    return `M ${x1} ${y1} L ${x2} ${y2} L ${x3} ${y3} C ${x3+1} ${y3-0.5}, ${x4-0.5} ${y4-1}, ${x4} ${y4} C ${x5+0.5} ${y4+1}, ${x5+0.5} ${y5+1}, ${x5} ${y5+1} C ${x5-0.5} ${y6+0.5}, ${x6+0.5} ${y6}, ${x6} ${y6} C ${x6-1} ${y6}, ${x7} ${y7+1.5}, ${x7} ${y7}`;
  },
  '6': (g) => {
    const [x1, y1] = g(5, 9);
    const [x2, y2] = g(3, 8);
    const [x3, y3] = g(1.5, 12);
    const [x4, y4] = g(3.5, 18);
    const [x5, y5] = g(5.5, 15);
    return `M ${x1} ${y1} C ${x1} ${y1-1.5}, ${x2+0.5} ${y2}, ${x2} ${y2} C ${x2-1.5} ${y2}, ${x3} ${y3-2}, ${x3} ${y3} C ${x3} ${y3+4}, ${x4-2} ${y4+0.5}, ${x4} ${y4} C ${x4+2} ${y4+0.5}, ${x5+0.5} ${y5+2}, ${x5} ${y5} C ${x5-0.5} ${y5-2}, ${x3+0.5} ${y3}, ${x3} ${y3}`;
  },
  '7': (g) => {
    const [x1, y1] = g(1.5, 8);
    const [x2, y2] = g(5.5, 8);
    const [x3, y3] = g(3, 18);
    return `M ${x1} ${y1} L ${x2} ${y2} C ${x2-0.5} ${y2+3}, ${x3+0.5} ${y3-3}, ${x3} ${y3}`;
  },
  '8': (g) => {
    const [cx, cy1] = g(3.5, 10.5);
    const [cy2] = [g(3.5, 15.5)[1]];
    return `M ${cx} ${cy1-2} C ${cx+2.5} ${cy1-2}, ${cx+2.5} ${cy1+2}, ${cx} ${cy1+2} C ${cx-2.5} ${cy1+2}, ${cx-2.5} ${cy1-2}, ${cx} ${cy1-2} M ${cx} ${cy2-2} C ${cx+3} ${cy2-2}, ${cx+3} ${cy2+2.5}, ${cx} ${cy2+2.5} C ${cx-3} ${cy2+2.5}, ${cx-3} ${cy2-2}, ${cx} ${cy2-2}`;
  },
  '9': (g) => {
    const [x1, y1] = g(2, 17);
    const [x2, y2] = g(4, 18);
    const [x3, y3] = g(5.5, 14);
    const [x4, y4] = g(3.5, 8);
    const [x5, y5] = g(1.5, 11);
    return `M ${x1} ${y1} C ${x1} ${y1+1.5}, ${x2-0.5} ${y2}, ${x2} ${y2} C ${x2+1.5} ${y2}, ${x3} ${y3+2}, ${x3} ${y3} C ${x3} ${y3-4}, ${x4+2} ${y4-0.5}, ${x4} ${y4} C ${x4-2} ${y4-0.5}, ${x5-0.5} ${y5-2}, ${x5} ${y5} C ${x5+0.5} ${y5+2}, ${x3-0.5} ${y3}, ${x3} ${y3}`;
  },
};

// Punctuation and special characters
export const punctuationPaths: Record<string, PathGenerator> = {
  '.': (g) => {
    const [x, y] = g(3.5, 17.5);
    return `M ${x} ${y} C ${x+0.4} ${y}, ${x+0.4} ${y+0.6}, ${x} ${y+0.6} C ${x-0.4} ${y+0.6}, ${x-0.4} ${y}, ${x} ${y}`;
  },
  ',': (g) => {
    const [x, y] = g(3.5, 17.5);
    return `M ${x} ${y} C ${x+0.4} ${y}, ${x+0.4} ${y+0.6}, ${x} ${y+0.6} C ${x-0.3} ${y+1.5}, ${x-0.8} ${y+2.5}, ${x-1} ${y+3}`;
  },
  '!': (g) => {
    const [x1, y1] = g(3.5, 8);
    const [x2, y2] = g(3.5, 14);
    const [x3, y3] = g(3.5, 17.5);
    return `M ${x1} ${y1} C ${x1+0.2} ${y1+2}, ${x2+0.2} ${y2-1}, ${x2} ${y2} M ${x3} ${y3} C ${x3+0.4} ${y3}, ${x3+0.4} ${y3+0.6}, ${x3} ${y3+0.6}`;
  },
  '?': (g) => {
    const [x1, y1] = g(1.5, 10);
    const [x2, y2] = g(3.5, 8);
    const [x3, y3] = g(5, 10);
    const [x4, y4] = g(3.5, 14);
    const [x5, y5] = g(3.5, 17.5);
    return `M ${x1} ${y1} C ${x1} ${y1-2.5}, ${x2-1} ${y2}, ${x2} ${y2} C ${x2+1.5} ${y2}, ${x3+0.5} ${y3-1}, ${x3} ${y3} C ${x3-0.5} ${y3+2}, ${x4+0.3} ${y4-1}, ${x4} ${y4} M ${x5} ${y5} C ${x5+0.4} ${y5}, ${x5+0.4} ${y5+0.6}, ${x5} ${y5+0.6}`;
  },
  "'": (g) => {
    const [x, y] = g(3.5, 8);
    return `M ${x} ${y} C ${x+0.2} ${y+1}, ${x-0.2} ${y+2}, ${x-0.5} ${y+2.5}`;
  },
  '"': (g) => {
    const [x1, y1] = g(2.5, 8);
    const [x2, y2] = g(4.5, 8);
    return `M ${x1} ${y1} C ${x1+0.2} ${y1+1}, ${x1-0.2} ${y1+2}, ${x1-0.5} ${y1+2.5} M ${x2} ${y2} C ${x2+0.2} ${y2+1}, ${x2-0.2} ${y2+2}, ${x2-0.5} ${y2+2.5}`;
  },
  '-': (g) => {
    const [x1, y1] = g(2, 13);
    const [x2, y2] = g(5, 13);
    return `M ${x1} ${y1} L ${x2} ${y2}`;
  },
  ':': (g) => {
    const [x, y1] = g(3.5, 11);
    const [y2] = [g(3.5, 17)[1]];
    return `M ${x} ${y1} C ${x+0.4} ${y1}, ${x+0.4} ${y1+0.6}, ${x} ${y1+0.6} M ${x} ${y2} C ${x+0.4} ${y2}, ${x+0.4} ${y2+0.6}, ${x} ${y2+0.6}`;
  },
  ';': (g) => {
    const [x, y1] = g(3.5, 11);
    const [y2] = [g(3.5, 17)[1]];
    return `M ${x} ${y1} C ${x+0.4} ${y1}, ${x+0.4} ${y1+0.6}, ${x} ${y1+0.6} M ${x} ${y2} C ${x+0.4} ${y2}, ${x+0.4} ${y2+0.6}, ${x} ${y2+0.6} C ${x-0.3} ${y2+1.5}, ${x-0.8} ${y2+2.5}, ${x-1} ${y2+3}`;
  },
  ' ': () => '', // Space - no path
};

// Combined letter lookup
export const getAllLetterPaths = (): Record<string, PathGenerator> => ({
  ...lowercaseLetters,
  ...uppercaseLetters,
  ...numberPaths,
  ...punctuationPaths,
});

// Generate SVG path for a character
export const getCharacterPath = (
  char: string,
  offsetX: number,
  charWidth: number,
  height: number
): string => {
  const allPaths = getAllLetterPaths();
  const pathFn = allPaths[char];
  
  if (!pathFn) {
    return ''; // Unknown character
  }
  
  // Create grid function for this character cell
  const g = (col: number, row: number): [number, number] => {
    const x = offsetX + (col / 7) * charWidth;
    const y = (row / 26) * height;
    return [x, y];
  };
  
  return pathFn(g);
};

// Generate complete path for a word
export const generateWordPath = (
  word: string,
  totalWidth: number,
  height: number
): string => {
  const charWidth = totalWidth / Math.max(word.length, 1);
  const paths: string[] = [];
  
  for (let i = 0; i < word.length; i++) {
    const char = word[i];
    const offsetX = i * charWidth;
    const charPath = getCharacterPath(char, offsetX, charWidth, height);
    
    if (charPath) {
      paths.push(charPath);
    }
  }
  
  return paths.join(' ');
};
