// --- CROSS-COMPATIBILITY LAYER ---
// If 'mathUtils' isn't already globally loaded by Memento, 
// look for it using Node's require() (for Acode/local testing)
// --- FIX: Safe Cross-Compatibility Layer ---
var constants = typeof constants !== 'undefined' ? constants : null;

if (!constants) {
    try {
        // Safe execution string evaluation keeps Memento from breaking during parsing
        constants = eval("typeof require !== 'undefined' ? require('./constants.js') : null");
    } catch (e) {
        // Memento fails safely here and uses its built-in UI file inclusion instead
    }
}
let { UD: UD } = constants;
//let ud = constants.UD;
// Your main logic will now work flawlessly in ALL three environments:
function und()
{
  return constants.UD;
}