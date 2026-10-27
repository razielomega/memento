/**
 * @param {number} count
 * @param {[number, number, number][]} stats_list
 * @return {{count:number}} & {{[key:string]:{cost:{up:number, cum:number}, percent:number}}
 */
function init(count, stats_list)
{
  /** @type {{count:number}} & {{[key:string]:{cost:{up:number, cum:number}, percent:number}}} */
  let color = {};
  color["count"] = count;
  stats_list.forEach(([level, cost, percent]) =>  color[level.toString()] = { "cost": { up:cost }, percent });
  return color;
}

let gray = init(4, [
  [1, 0, 10],
  [2, 4, 12],
  [3, 5, 15],
  [4, 7, 18],
  [5, 10, 22],
  [6, 13, 27],
  [7, 18, 33],
  [8, 24, 40],
  [9, 33, 49],
  [10, 44, 60]
]);
let green = init(4, [
  [1, 0, 20],
  [2, 6, 23],
  [3, 8, 27],
  [4, 10, 32],
  [5, 13, 37],
  [6, 16, 44],
  [7, 21, 51],
  [8, 26, 60],
  [9, 34, 70],
  [10, 43, 82],
  [11, 55, 96],
  [12, 71, 112],
  [13, 91, 132],
  [14, 116, 154],
  [15, 149, 180]
]);
let blue = init(3, [
  [1, 0, 40],
  [2, 9, 46],
  [3, 11, 53],
  [4, 14, 61],
  [5, 18, 70],
  [6, 22, 80],
  [7, 27, 93],
  [8, 34, 106],
  [9, 43, 122],
  [10, 54, 141],
  [11, 67, 162],
  [12, 84, 186],
  [13, 105, 214],
  [14, 131, 246],
  [15, 164, 283],
  [16, 205, 325],
  [17, 256, 374],
  [18, 320, 430],
  [19, 400, 495],
  [20, 500, 569]
]);
let purple = init(1, [
  [1, 0, 80],
  [2, 14, 90],
  [3, 17, 100],
  [4, 20, 112],
  [5, 25, 126],
  [6, 30, 141],
  [7, 36, 158],
  [8, 44, 177],
  [9, 53, 198],
  [10, 64, 222],
  [11, 78, 248],
  [12, 94, 278],
  [13, 114, 312],
  [14, 138, 349],
  [15, 167, 391],
  [16, 202, 438],
  [17, 244, 490],
  [18, 296, 549],
  [19, 358, 615],
  [20, 433, 689],
  [21, 524, 772]
]);
let purple1 = init(1, [
  [1, 0, 160],
  [2, 20, 179],
  [3, 24, 201],
  [4, 29, 225],
  [5, 35, 252],
  [6, 41, 282],
  [7, 50, 316],
  [8, 60, 354],
  [9, 72, 396],
  [10, 86, 444],
  [11, 103, 497],
  [12, 124, 557],
  [13, 149, 623],
  [14, 178, 698],
  [15, 214, 782],
  [16, 257, 876],
  [17, 308, 981],
  [18, 370, 1099],
  [19, 444, 1230],
  [20, 532, 1378]
]);
let colors = { gray, green, blue, purple, purple1 };

// calculations
Object.values(colors).forEach((color) => {
  Object.keys(color)
    .filter((c) => c !== "count")
    .forEach(lvl => {
      let next_lvl = (+lvl + 1).toString();
      let prev_lvl = (+lvl - 1).toString();
      let len = Object.keys(color).length;
      
      // set delta
      let delta = 0;
      if (+lvl < len - 1) delta = color[lvl].cost.up / (color[next_lvl].percent - color[lvl].percent);
      
      // set cumulatives
      let cum_c = 0;
      if (+lvl > 1 && +lvl <= len - 1) cum_c = color[prev_lvl].cost.cum + color[prev_lvl].cost.up;
      
      // set props
      color[lvl]["delta"] = delta;
      color[lvl].cost.cum = cum_c;
    })
});
/** @type {{1:string[], 2:string[], 3:string[], 4:string[]}}*/
let pools = { 1: [], 2: [], 3: [], 4: [] };

// get possible pool for each slot based on count for each color
for (let i = 1; i <= 4; i++) {
  Object.entries(colors).forEach(([key, color]) => {
    if (i <= color.count) pools[i].push(key);
  });
}

let manual1 = pools[1].filter(c => c !== "purple1");
pools[1] = manual1;
let manual2 = pools[2];
manual2.push("purple1");
pools[2] = manual2;

/** @type {[string, string, string, string][]}*/
let variations = [];
let budget = 2727;
let max_p = 0;
let max = {};

// get all possible variations
pools[1].forEach(pool1 => {
  pools[2].forEach(pool2 => {
    pools[3].forEach(pool3 => {
      pools[4].forEach(pool4 => variations.push([pool1, pool2, pool3, pool4]));
    });
  });
});

// loop thru variations
variations.forEach((variation) => {
  // init
  let curr_lvls = [0, 0, 0, 0];

  /** @param {number} v_index */
  let nextStep = (v_index) => {
    let curr_color = colors[variation[v_index]];
    
    Object.keys(curr_color).filter((c) => c !== "count").forEach(lvl => {
      curr_lvls[v_index] = +lvl;

      if (v_index >= 3) {
        let curr_cost = 0;
        let curr_percent = 0;
        
        variation.forEach((slot, index) => {
          let current = colors[slot][curr_lvls[index]];
          curr_cost += current.cost.cum;
          curr_percent += current.percent;
        });
        
        if (curr_cost > budget) return;
        
        if (curr_percent > max_p) {
          variation.forEach((slot, index) => max[index+1] = [slot, curr_lvls[index]]);
          max_p = curr_percent;
        }
      }
      else nextStep(v_index + 1);
    });
  };
  
  nextStep(0);
});

console.log(JSON.stringify(max,null,4));