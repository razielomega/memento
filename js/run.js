/*jslint maxerr: 50000, white: true, browser: true */
/*jshint laxbreak:true */


// @ts-ignore
print("v2.523")

// note ────￫ run <#C678FF>
let run = {
  // *−−−⊣  run.checks ⊢−−− // <#69D204>
  checks(override=false)  {
    // compare current time to last edit time
    let edit_time = f.get("edit_time_control", control);
    let compare = dt.compare(dt.format(edit_time));
print(compare);
    // if its been more than an hour, run checks
    if (dt.toHrs(compare) > 1 || override) {
      // @ts-ignore
      print(`Running checks...`);
      Type.md.check(); // types check
      
      // set new edit time
      Ent.set("edit_time_control", now(), control);
    }
  }
}

run.checks();