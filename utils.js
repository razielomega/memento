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
(function (global) 
  {
    let utils = {
      
    }    
  
    // CROSS-COMPATIBILITY
    if (typeof module !== 'undefined' && module.exports)
      module.exports = utils; // for acode
    else
      global.utils = utils; // for memento
  }
)(this);