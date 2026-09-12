/// <reference path="./js/variables.js" />
/// <reference path="./js/debug.js" />
/// <reference path="./js/utils.js" />
/// <reference path="./js/memento.js" />
/// <reference path="./js/color.js" />
/*jslint maxerr: 50000, white: true, browser: true */
/*jshint laxbreak:true */
// @ts-nocheck

print("v1.36")

// note ────￫ run <#C678FF>
let run = {
  // *−−−⊣  run.checkType ⊢−−− // <#69D204>
  checks()  {
    // compare current time to last edit time
    let edit_time = f.get("edit_time_control", f_control);
    let compare = dt.compare(edit_time);

    // if its been more than an hour, run checks
    print(`Running checks...`)
    if (dt.toHrs(compare) > 1)
      Type.md.check(); // types check

    // set new edit time
    Ent.set("edit_time_control", now(), f_control);
  }
}

run.checks();

Type.md.get()