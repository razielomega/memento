/// <reference path="./js/variables.js" />
/// <reference path="./js/debug.js" />
/// <reference path="./js/utils.js" />
/// <reference path="./js/memento.js" />
/// <reference path="./js/color.js" />
/*jslint maxerr: 50000, white: true, browser: true */
/*jshint laxbreak:true */

print("v1.383")

// note ────￫ run <#C678FF>
let run = {
  // *−−−⊣  run.checkType ⊢−−− // <#69D204>
  checks()  {
    // compare current time to last edit time
    let edit_time = f.get("edit_time_control", control);
    let compare = dt.compare(edit_time);

    // if its been more than an hour, run checks
    if (dt.toHrs(compare) > 1)
      print(`Running checks...`)
      TypeMD.check(); // types check

    // set new edit time
    Ent.set("edit_time_control", now(), control);
  }
}

run.checks();