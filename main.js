/**
 * @param {number} count
 * @param {[number, number, number][]} stats_list
 */
function init(count, stats_list)
{
  /** @type {{count:number, stats:{level:number, cost:number, percent:number}}}*/
  let color = {};
  color.count = count;
  stats_list.forEach(([level, cost, percent]) => color.stats = { level, cost, percent });
  return color;
}

let gray = init(3, 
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
gray.
// call gray.get(1).cost
let green = init(3, 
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
let blue = init(2,
  [1, 9, 40],
  [2, 11, 46],
  [3, 14, 53],
  [4, 18, 61],
  [5, 22, 70],
  [6, 27, 80],
  [7, 34, 93],
  [8, 43, 106],
  [9, 54, 122],
  [10, 67, 141],
  [11, 84, 162],
  [12, 105, 186],
  [13, 131, 214],
  [14, 164, 246],
  [15, 205, 283],
  [16, 256, 325],
  [17, 320, 374],
  [18, 400, 430],
  [19, 500, 495],
  [20, 0, 569]
)

let budget = 2000;

let count = {
  gray: 3,
  green: 3,
  blue: 2
};

