/// <reference path="./js/variables.js" />
/// <reference path="./js/debug.js" />
/// <reference path="./js/utils.js" />
/// <reference path="./js/memento.js" />
/// <reference path="./js/color.js" />
/*jslint maxerr: 50000, white: true, browser: true */
/*jshint laxbreak:true */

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
      TypeMD.check(); // types check

    // set new edit time
    Ent.set("edit_time_control", now(), f_control);
  }
}

run.checks();

/** <font size=1><style>.jsdoc { width: 105%; border-collapse: collapse; }.jsdoc tr { border-bottom: 1px solid #ffffff11; }.jsdoc tr:last-child td { padding-top: 6px; padding-bottom: 6px;}.jsdoc tr:nth-last-child(2) td { padding-bottom: 4px }.jsdoc td { padding: 2px 6px; }.jsdoc td:first-child { border-top: hidden; padding: 0px 0px; }
 * .jsdoc td:nth-child(2) { width: 22%; color: #E4A7AE; font-weight: bold; }
 * .jsdoc td:nth-child(3) { width: 26%; }
 * .jsdoc td:nth-child(4) { width: 8% ; color: #75F4FF; }</style>
 * <table class="jsdoc">

  * <tr><td>|--optional?--,*,|</td><td>/*field name*/</td><td>{|--choose type--,<font color="#F69879">null</font>,<font color="#F9A76C">undefined</font>,<font color="#F9C36C">symbol</font>,<font color="#FFDE70">string</font>,<font color="#FFFF66">bool</font>,<font color="#BBFF33">number</font>,<font color="#8BEB47">[]</font>,<font color="#6ADF53">set</font>,<font color="#5CD666">map</font>,<font color="#40E27E">object</font>,<font color="#2BEEA3">function</font>,<font color="#00FFD5">|--optional?--,*,|</font>,<font color="#92ACF6">any</font>|}</td><td></td><td>any field value</td></tr>