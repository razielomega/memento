/* global message, log, entry, lib, libByName, libById, findByKey, findById */
/*jslint maxerr: 50000, white: true, browser: true */

// version 1

// Wrap everything in a self-executing function
(function (global) 
{
  let constants = {    
    UD: void 0,
    ARRAY_TYPES: new Set(["array", "string array", "scriptablelist"]),
    PRIMITIVE_TYPES: new Set(["boolean", "number", "string"]),
    MD_TYPES: new Set(["entry", "library"]),
    NO_LEN_TYPES: new Set(["boolean", "number"]),
    LEN_TYPES: new Set(["string", "array", "scriptablelist"]),
    SIZE_TYPES: new Set(["map", "set"]),
    UDN_TYPES: new Set(["null", "undefined"])
  }
  // --- CROSS-COMPATIBILITY LAYER ---
  if (typeof module !== 'undefined' && module.exports) 
  {
    // Works in Acode/Node environments that use require()
    module.exports = mathUtils;
  } 
  else 
  {
    // Works in Memento (attaches directly to Memento's global scope)
    global.mathUtils = mathUtils;
  }
})(this);
