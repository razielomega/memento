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

// self-executing function
(function (global) {
    let file_name = {
    }    // CROSS-COMPATIBILITY
    if (typeof module !== 'undefined' && module.exports)
      module.exports = file_name; // for acode
    else
      global.file_name = file_name; // for memento
})(this);