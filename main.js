/**
 * @param {...[number, number, number]} entries - Tuple of [level, cost, percent]
 * @returns {Map<number, {cost: number, percent: number}>}
 */
let initMap = (...entries) => 
  new Map(entries.map(([level, cost, percent]) => [level, { cost, percent }]));

let gray = initMap(
  [1, 4, 10],
  [2, 5, 12],
  [3, 7, 15],
  [4, 10, 18],
  [5, 13, 22],
  [6, 18, 27],
  [7, 24, 33],
  [8, 33, 40],
  [9, 44, 49],
  [10, 0, 60]
);

let green = initMap(
  [1, 6, 20],
  [2, 8, 23],
  [3, 10, 27],
  [4, 13, 32],
  [5, 16, 37],
  [6, 21, 44],
  [7, 26, 51],
  [8, 34, 60],
  [9, 43, 70],
  [10, 55, 82],
  [11, 71, 96],
  [12, 91, 112],
  [13, 116, 132],
  [14, 149, 154],
  [15, 0, 180]
);

let blue = initMap(
  [1, 9, 40],
  [2, 11, 46],
  [3, 14, 53],
  [4, 18, 61],
  []
)