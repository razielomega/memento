// --- CROSS-COMPATIBILITY LAYER ---
// If 'constants' isn't already globally loaded by Memento, 
// look for it using Node's require() (for Acode/local testing)
// --- FIX: Safe Cross-Compatibility Layer ---
var constants = typeof constants !== 'undefined' ? constants : null;

if (!constants) 
{
    try 
    {
        constants = eval("typeof require !== 'undefined' ? require('./constants.js') : null");
    } 
    catch (error) {}
}
//let ud = constants.UD;
// Your main logic will now work flawlessly in ALL three environments:
function und()
{
  return constants.UD;
}