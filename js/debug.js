/* global pna, pua, da, dp, pr, dialog, ui, message, log, entry, lib, libByName, libById, findByKey, findById, file, entryDefault*/
/*jslint maxerr: 50000, white: true, browser: true */
/*jshint laxbreak:true */
// @ts-nocheck



// !𝄛𝄛𝄛𝄛𝄛𝄛 DEBUG 𝄛𝄛𝄛𝄛𝄛𝄛 // <red>

// note ────￫ nb <#C678FF>
let nb = {
  tracing: false,
  // always prints error message
  // *−−−⊣ nb.err ⊢−−− // <#69D204>
  err(msg, lineno, ...args)
  {
    let params = pna(args, ["return_val", "error", "toggle"]);
    let return_val = da(params, "return_val", undefined);
    let error = da(params, "error", "");
    let toggle = da(params, "toggle", 1);
    
    return this.parse(msg, lineno, return_val, error, toggle);
  },
  // *−−−⊣ nb.trace ⊢−−− // <#69D204>
  // only prints when tracing set to true
  trace(msg, lineno, ...args)
  {
    let params = pna(args, ["return_val", "error", "toggle"]);
    let return_val = da(params, "return_val", undefined);
    let error = da(params, "error", "");
    let toggle = da(params, "toggle", 0);
    
    if (this.tracing && toggle === 1)
      return this.parse(msg, lineno, return_val, error);
    else
      return return_val;
  },
  // *−−−⊣ nb.wtf ⊢−−− // <#69D204>
  wtf(lineno, return_val)
  {
    this.err(`IDK how you got here but something went wrong`, lineno, return_val);
  },
  // *−−−⊣ nb.printFull ⊢−−− // <#69D204>
  printFull(msg, lineno, error)
  {
    msg = dp(msg, "");
    lineno = dp(lineno, "");
    error = dp(error, "");

    if (msg !== "") msg = `𖭰${msg}𖭱`;
    if (error !== "") error = `𖭰⟦${error}⟧𖭱`;
    
    print([msg, lineno, error]
      .filter(Boolean)
      .join(""));
  },
  // *−−−⊣ nb.parse ⊢−−− // <#69D204>
  parse(msg, lineno, return_val, error, toggle)
  {
    if(toggle === 1) 
      this.printFull(msg, lineno, error);
    return return_val;
  }
}