/// <reference path="./debug.js" />
/* global f_control, f, dt, TypeMd, ARRAY_TYPES, LEN_TYPES, UDN_TYPES, Type, json, Func, Arr, pua, pna, da, val, nb, line, dp, dialog, ui, message, log, entry, lib, libByName, libById, findByKey, findById, file, entryDefault*/
/*jslint maxerr: 50000, white: true, browser: true */
/*jshint laxbreak:true */
// @ts-nocheck
nb.err()

// note ────￫ run <#C678FF>
let run = {
  // *−−−⊣  run.checkType ⊢−−− // <#69D204>
  checks()  {
    let edit_time = f.get("edit_time", f_control);
    let compare = dt.compare(edit_time);
        
    if (dt.toHrs(compare) > 1)
      TypeMd.check();
  }
}
