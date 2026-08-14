// COMPATIBILITY
// if file isn't already globally loaded by memento, look for it in acode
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