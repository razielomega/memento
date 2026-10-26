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

let gray = init(3, [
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
let green = init(3, [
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
let blue = init(2, [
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
let colors = { gray, green, blue };
let budget = 2000;
let max_p = 0;
let max = {};

// calculations
Object.values(colors).forEach((color) => {
  Object.keys(color)
    .filter(c => c !== "count")
    .forEach(lvl => {
      // set delta
      let delta = 0;
      let len = Object.keys(color).length;
      if (+lvl < len - 1) {
        let next_lvl = +lvl + 1;
        let next_p = color[next_lvl.toString()].percent;
        delta = color[lvl].cost.up / (next_p - color[lvl].percent);
      }

      // set cumulatives
      let cum_c = 0;
      
      if (+lvl > 1 && +lvl <= len - 1) {
        
      }

      color[lvl]["delta"] = delta;
    })
});
/** @type {{1:string[], 2:string[], 3:string[]}}*/
let pools = {
  1: [],
  2: [],
  3: []
};

for (let i = 1; i <= 3; i++) {
  Object.entries(colors).forEach(([key, color]) => {
    if (i <= color.count) pools[i].push(key);
  })
}

/** @type {[string, string, string][]}*/
let variations = [];

pools[1].forEach(pool1 => {
  pools[2].forEach(pool2 => {
    pools[3].forEach(pool3 => variations.push([pool1, pool2, pool3]));
  });
});


variations.forEach((variation) => {
  // init
  let [c1, c2, c3] = variation;
  let curr_lvls = [0, 0, 0];
  let curr_cost = 0;
  let curr_percent = colors[c1][1].percent + colors[c2][1].percent + colors[c3][1].percent;

  let nextStep = (v_index, cost) => {
    let curr_color = colors[variation[v_index]];
    
    Object.keys(curr_color).filter(c => c !== "count").forEach(lvl => {
      curr_lvls[v_index] = lvl;
      
      if (v_index >= 2) {
        curr_cost = colors[c1][lvl1].cost + colors[c2][lvl2].cost + colors[c3][lvl3].cost;
        curr_percent = colors[c1][lvl1].percent + colors[c2][lvl2].percent + colors[c3][lvl3].percent;
      }
      else nextStep(v_index++, cost + colors[variation[v_index]]);
    });
  };
  
  Object.keys(c1).filter(c => c !== "count").forEach(lvl1 => {
    Object.keys(c2).filter(c => c !== "count").forEach(lvl2 => {
      Object.keys(c3).filter(c => c !== "count").forEach(lvl3 => {
        curr_lvls = [+lvl1, +lvl2, +lvl3];
        curr_cost = colors[c1][lvl1].cost + colors[c2][lvl2].cost + colors[c3][lvl3].cost;
        curr_percent = colors[c1][lvl1].percent + colors[c2][lvl2].percent + colors[c3][lvl3].percent;
  
      });
    });
  });
  nextStep(0, 0);
  
  
  
  if (curr_percent > max_p) {
    max_p = curr_percent;
    max[1] = { c1: curr_lvls[1] };
    max[2] = { c2: curr_lvls[2] };
    max[3] = { c1: curr_lvls[3] };
  }

});