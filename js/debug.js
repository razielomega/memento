/* global pna, pua, da, dp, pr, dialog, ui, message, log, entry, lib, libByName, libById, findByKey, findById, file, entryDefault*/
/*jslint maxerr: 50000, white: true, browser: true */
/*jshint laxbreak:true */
// @ts-nocheck

// !𝄛𝄛𝄛𝄛𝄛𝄛 DEBUG 𝄛𝄛𝄛𝄛𝄛𝄛 // <red>
/** NOTA BENE - collector for logs */
// note ────￫ nb <#C678FF>
var nb = {
  /** default is false, set true for debug */
  tracing: false,
  /**
   * @param lineno - call as line()
   * @param args - optional parameters, call {param:val}
   * @param [return_val=undefined] - , 
   */
  // *−−−⊣ nb.err ⊢−−− // <#69D204>
  err(msg, lineno, ...args) {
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
    let f_date = `<font color=${c.contrastblue}>${now()}</font>`;
    let types = {
      ERROR: { color: c.contrastred, msg: `General error: `},
      ACCESS: { color: c.contrastred, msg: `Error accessing ${fld} "${value}"`},
      INVALID: { color: c.contrastorange, msg: `Invalid `},
      MISSING: { color: c.contrastyellow, msg: "Could not find"},
      UPDATED: { color: c.contrastlimegreen, msg: ""},
      ADDED: { color: c.contrastlimegreen, msg: ""},
      LINKED: { color: c.contrastgreen, msg: ""},
      DELETED: { color: c.contrastpink, msg: ""},
      UNLINKED: { color: c.contrastpink, msg: ""}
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