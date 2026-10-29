// COSTUMES

let gray = initCostume([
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
let green = initCostume([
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
let blue = initCostume([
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
let purple = initCostume([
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
let purple1 = initCostume([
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
let purple2 = initCostume([
  [1, 0, 256],
  [2, 23, 287],
  [3, 27, 321],
  [4, 32, 360],
  [5, 38, 403],
  [6, 45, 451],
  [7, 53, 505],
  [8, 62, 566],
  [9, 73, 634],
  [10, 86, 710],
  [11, 102, 795],
  [12, 120, 891],
  [13, 142, 997],
  [14, 168, 1117],
  [15, 198, 1251],
  [16, 233, 1401],
  [17, 275, 1569],
  [18, 325, 1758],
  [19, 383, 1969],
  [20, 452, 2205]
]);

let colors = { gray, green, blue, purple, purple1, purple2 };
let color_pool = {
  gray: 4,
  green: 4,
  blue: 3,
  purple: 1,
  purple1: 1,
  purple2: 1
}

let vars = getCombinations(color_pool, 4);
let variations = vars.filter(v => v.includes("green"));
let best_rate = 100000000;
let max = {};
let totals = {};

let budget = 2678;
let costume = 1144;
let current_boost = 8;

// loop thru variations
variations.forEach((variation) => {
  for (let boost_level = current_boost; boost_level < 20; boost_level++) {
    getSlot(0, boost_level, variation);
  }
});

console.log(JSON.stringify(max,null,4));

function parseName(variation, boost_level) {
  let name = ""
  variation.forEach(str => {
    switch(str) {
      case "gray": name += "Gy"; break;
      case "green": name += "Gn"; break;
      case "blue": name += "B"; break;
      case "purple": name += "P"; break;
      case "purple1": name += "P1"; break;
      case "purple2": name += "P2"; break;
    }
  });
  return name += boost_level.toString();
}
/**
 * @param {[number, number, number][]} stats_list
 * @return {{[key:string]:{cost:number, percent:number}}}*/
function initCostume(stats_list) {
  /** @type {{[key:string]:{cost:number, percent:number}}}*/
  let color = {};
  let prev_cum = 0;
  stats_list.forEach(([level, cost, percent]) => {
    let new_cost = prev_cum + cost;
    color[level.toString()] = { cost: new_cost, percent };
    prev_cum = new_cost;
  });
  return color;
}

// fixme−−−⊣	getCombinations ⊢−−− // <orangered>
/** <font size=1>―――――――――――――――――――――――――――――――――――――――――――――――――――――――――
 * get all variations to fill an input number of slots from a pool of items with varying counts. Order does not matter.<br><b><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#5BAE98">
 * @param {Object<string, number>} pool </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>Object<string, number></i></font> } — <i>the pool of itwms and their respective counts</i><b><font color="#5BAE98">
 * @param {number} slots </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>number</i></font> } — <i>the number 9f slots to fill</i><br><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#FFAC18">
 * @return {string[][] | void} </font></b>{ <font color="#FFB6D3"><i>string[][] | void</i></font> } <i>an array of variations</i></font>*/
function getCombinations(pool, slots) {
  let results = [];
  let items = Object.entries(pool);
  
  function backtrack(start_index, current, current_counts) {
    // init - all slots filled
    if (current.length === slots) {
      results.push([...current]);
      return;
    }

    // loop thru pool items from current index (ignore order)
    for (let i = start_index; i < items.length; i++) {
      let [item, max_count] = items[i];
      let used_count = current_counts[item] || 0;

      // if not over item count, add it to current
      if (used_count < max_count) {
        current.push(item);
        current_counts[item] = used_count + 1;

        // recursive call - pass i as start_index so item can be reused if under max count
        backtrack(i, current, current_counts);

        // 
        current.pop();
        current_counts[item] = used_count;
      }
    }
  }

  backtrack(0, [], {});
  return results;
}

/** @param {number} v_index */
function getSlot (v_index, boost_level, variation, curr_lvls=[0,0,0,0]) {
  let curr_color = colors[variation[v_index]];

  // get boost level calcs
  if (boost_level && curr_color) {    
    Object.keys(curr_color).forEach(lvl => {
      // increment current slot level
      curr_lvls[v_index] = +lvl;

      // final slot
      if (v_index >= 3) {
        let curr_cost = 0;
        let curr_percent = 0;
        let name = parseName(variation, boost_level);
        
        variation.forEach((slot, index) => {
          let current = colors[slot][curr_lvls[index]];
          curr_cost += current.cost;
          curr_percent += current.percent;
        });

        let boost_cost = 0;
        let boost = 2.0;
        boost_cost = sumSequence(0, 40*(boost_level-1), 40, 1, true) - sumSequence(0, 40*(current_boost-1), 40, 1, true);
        boost = 2.0 + 0.2 * boost_level;

        curr_cost += boost_cost;
        let total_percent = 2 * boost * (1 + costume + curr_percent);
        
        //if (curr_cost > budget) return;
//console.log(total_percent)
        let rate = curr_cost / total_percent;
        
        totals[name] = { 
          cost: curr_cost, 
          percent: curr_percent, 
          rate: curr_cost/curr_percent 
        };
        
        if (best_rate > rate && rate !== 0 && curr_cost > budget - 5 && curr_cost < budget + 1) {
          variation.forEach((slot, index) => max[index+1] = [slot, curr_lvls[index], curr_cost, curr_percent]);
          max.boost = boost_level;
          best_rate = rate;
        }
      }
      else { getSlot(v_index + 1, boost_level, variation, curr_lvls); }
    });
  }
}

function sumSequence(start, end, step=1, multiplier=1, fix=false) {
  // check step size
  let count = Math.floor((end - start) / step) + 1;
  
  if (end / step !== count) {
   // if (fix) {
      //nb.trace(`step ${step} does not match input range ${start} - ${end}, recalculating.`, line());
      end = start + (count - 1) * step;
  //  }
   // else return;// nb.err(`step ${step} does not match input range ${start} - ${end}.`, line());
  }
  // generalized arithmetic series formula
  let sum = (count * (start + end)) / 2;

  return sum * multiplier;
}

