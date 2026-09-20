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

<style>.jsdoc { width:105%; border-collapse: collapse; }.jsdoc tr { border-bottom: 1px solid #ffffff11; }.jsdoc tr:last-child td { padding-top: 2px; padding-bottom: 2px;}.jsdoc tr:nth-last-child(2) td { padding-bottom: 2px }.jsdoc td { padding: 3px 4px; }.jsdoc td:first-child { border-top: hidden; padding: 0px 0px; width: 20px}
     * .jsdoc td:nth-child(2) { width: 360px; }
     * .jsdoc td:nth-child(3) { width:360px; font-style:italic; }
     * .jsdoc td:nth-child(4) { width:360px; }</style>
     * <table class="jsdoc">
     * <tr><td rowspan=2 style="padding-top: 5px; font-size: 20px"></td><td rowspan=2 style="color: #6BC6FF; font-weight: bold; font-size:12px">equiv_<wbr>fld_<wbr>name</td><td>{ <font color="#FFDE70">string</font> }</td><td></td></tr>
     * <tr><td colspan=3 style="width:500px border-top: 1px solid #ffffff11">name of field that contains link to equivalent entry to sync with<br>→ should be a self-linking library</td></tr>
     * <tr><td rowspan=2 style="padding-top: 5px; font-size: 20px"></td><td rowspan=2 style="color: #6BC6FF; font-weight: bold; font-size:12px">flds_<wbr>to_<wbr>sync</td><td>{ <font color="#FFDE70">string</font><font color="#8BEB47">[]</font> }</td><td>[ <font color="#75FAFF">[]</font> ]</td></tr>
     * <tr><td colspan=3 style="border-top: 1px solid #ffffff11">list of field names to keep synced between equivalent entries</td></tr>
     * <tr><td rowspan=3 style="padding-top: 5px; font-size: 20px"></td><td rowspan=3 style="color: #6BC6FF; font-weight: bold; font-size:12px">sync_<wbr>type</td><td>{ <font color="#FFDE70">string</font> }</td><td>[ <font color="#75F4FF">"JOIN"</font> ]</td></tr>
     * <tr><td colspan=3 style="border-top: 1px solid #ffffff11">| <font color="#FF99CC">"JOIN"</font> | <font color="#FF99CC">"LEFT"</font> | <font color="#FF99CC">"RIGHT"</font> |</td></tr>
     * <tr><td colspan=3 style="border-top: 1px solid #ffffff11">The method of syncing to use</td></tr>
     * <tr><td rowspan=2 style="padding-top: 5px; font-size: 20px">ᛃ</td><td rowspan=2 style=" color: #6BC6FF; font-weight: bold; font-size:12px">args</td><td>{ <font color="#92ACF6">any</font><font color="#8BEB47">[]</font> }</td><td><font color="#75F4FF"></font></td></tr>
     * <tr><td colspan=3 style="border-top: 1px solid #ffffff11">optional parameters</td></tr>
     * <tr><td></td><td rowspan=2 style=" font-weight: bold; font-size:12px">└≻ <font color="#6BC6FF">str_delim</font></td><td>{ <font color="#92ACF6">string</font> }</td><td><font color="#75F4FF">","</font></td></tr>
     * <tr><td></td><td colspan=3>optional parameters</td></tr>
     * <tr style="background-color: #F6987911; border-top: hidden; "><td></td><td rowspan=2 style="color: #E2A8FF; font-weight: bold; font-size:12px; ">return ≻</font></td><td>{ <font color="#F69879">null</font> }</td><td></td></tr>
     * <tr style="background-color: #F6987911; border-bottom: hidden; "><td></td><td colspan=3>no return</td></tr></table>
