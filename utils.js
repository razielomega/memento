// --- CROSS-COMPATIBILITY LAYER ---
// If 'mathUtils' isn't already globally loaded by Memento, 
// look for it using Node's require() (for Acode/local testing)
var constants = typeof constants !== 'undefined' ? constants : require('./constants.js');

let ud = constants.UD;
// Your main logic will now work flawlessly in ALL three environments:
function und()
{
  return ud;
}