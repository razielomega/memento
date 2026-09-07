/* global pna, pua, da, dp, pr, dialog, ui, message, log, entry, lib, libByName, libById, findByKey, findById, file, entryDefault*/
/*jslint maxerr: 50000, white: true, browser: true */
/*jshint laxbreak:true */
/// <reference path="./variablesjs" />
//import {testing} from "./variables.js"
/** @type {import('./variables.js').testing} */
testing()

// !𝄛𝄛𝄛𝄛𝄛𝄛 DEBUG 𝄛𝄛𝄛𝄛𝄛𝄛 // <red>
// note ────￫ nb <#C678FF>
/** NOTA BENE - collector for logs */
var nb = {
  /** default is false, set true for debug */
  tracing: false,
  /**
   * @param lineno - call as line()
   * @param args - optional parameters, call {param:val}
   * @param [return_val=undefined] - , 
   */
  // *−−−⊣ nb.err ⊢−−− // <#69D204>
  err: {
    invalid()
  },
  // *−−−⊣ nb.errold ⊢−−− // <#69D204>
  errold(msg, lineno, ...args) {
    let defaults = { return_val: undefined, error: "", toggle: 1 };
    let { return_val, error, toggle } = pna(args, defaults);
   
    return this.parse(msg, lineno, return_val, error, toggle);
  },
  // *−−−⊣ nb.trace ⊢−−− // <#69D204>
  // only prints when tracing set to true
  trace(msg, lineno, ...args) {
    let defaults = { return_val: undefined, error: "", toggle: 0 };
    let { return_val, error, toggle } = pna(args, defaults);
  
    if (this.tracing && toggle === 1)
      return this.parse(msg, lineno, return_val, error);
    else
      return return_val;
  },
  // *−−−⊣ nb.wtf ⊢−−− // <#69D204>
  wtf(lineno, return_val) {
    this.err(`IDK how you got here but something went wrong`, lineno, return_val);
  },
  // *−−−⊣ nb.change ⊢−−− // <#69D204>
  change(entry=ent, type=CHANGE) {
  },
  // *−−−⊣ nb.update ⊢−−− // <#69D204>
  update(entry, type) {
    let f_date = `<font color=${c.contrast.blue}>${now()}</font>`;
    let types = {
      ERROR: { color: c.contrast.red, msg: `General error: `},
      ACCESS: { color: c.contrast.red, msg: `Error accessing ${fld} "${value}"`},
      INVALID: { color: c.contrast.orange, msg: `Invalid `},
      MISSING: { color: c.contrast.yellow, msg: "Could not find"},
      UPDATED: { color: c.contrast.limegreen, msg: ""},
      ADDED: { color: c.contrast.limegreen, msg: ""},
      LINKED: { color: c.contrast.green, msg: ""},
      DELETED: { color: c.contrast.pink, msg: ""},
      UNLINKED: { color: c.contrast.pink, msg: ""}
    }
  },
  // *−−−⊣ nb.printFull ⊢−−− // <#69D204>
  printFull(msg, lineno, error) {
    msg = dp(msg, "");
    lineno = dp(lineno, "");
    error = dp(error, "");

    if (msg !== "") msg = `𖭰${msg}𖭱`;
    if (error !== "") error = `⟦${error}⟧`;
    
    print([msg, lineno, error]
      .filter(Boolean)
      .join(""));
  },
  // *−−−⊣ nb.parse ⊢−−− // <#69D204>
  parse(msg, lineno, return_val, error, toggle) {
    if(toggle === 1) 
      this.printFull(msg, lineno, error);
    return return_val;
  }
}   

export {nb};