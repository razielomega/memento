/*jslint maxerr: 50000, white: true, browser: true */
/*jshint laxbreak:true */
// @ts-nocheck



// !𝄛𝄛𝄛𝄛𝄛𝄛 DEBUG 𝄛𝄛𝄛𝄛𝄛𝄛 // <red>
// note ────￫ nb <#C678FF>
/** NOTA BENE - collector for logs */
var nb = {
  /** default is false, set true for debug */
  tracing: false,
  // *−−−⊣ nb.err ⊢−−− // <#69D204>
  /** <font size=1>
  * <font color="#E4A7AE"><b>h</b></font> \{${2:type} <font color="#FFDB29">[</font><font color="#DAFF8F">default</font><font color="#FFDB29">]</font>
  @param \{type} h — <i>default</i>
  * <font color="#E4A7AE"><b>msg</b></font> &nbsp;&nbsp;&nbsp;&nbsp;{string}&nbsp;   <i>input message</i><br>
  * <font color="#E4A7AE"><b>lineno</b></font> &nbsp;{string}&nbsp;   <i>call as </i><font color="#9ED2FF"><b>line()</b></font><br>
  * <font color="#c8767f">[</font><font color="#E4A7AE"><b>args</b></font><font color="#c8767f">]</font> &nbsp;{any[]}&nbsp;&nbsp;    <i>optional additional parameters, call as </i><b><font color="#9ED2FF">{ param:val }</font></b><br>
  * @param  {string}   msg       —    <i>input message</i>
  * @param  {string}   lineno    —    <i>call as </i><font color="#9ED2FF"><b>line()</b></font>
  * @param  {any[]}    [args]    —    <i>optional additional parameters, call as </i><b><font color="#9ED2FF">{ param:val }</font></b>
  * <br>&emsp;- <font color="#E4A7AE"><b>return_val</b></font> {string}<font color=\"#E4A7AE\"><b>name<\/b><\/font> \{} <font color=\"#FFDB29\">[<\/font><font color=\"#DAFF8F\">default<\/font><font color=\"#FFDB29\">]<\/font>
  @param \{${${2:type}}} name — <i>default</i> <font color="#FFDB29">[</font><font color="#75F4FF"><b>undefined</b></font>]
  </font> */
  err(msg, lineno, ...args) {
    let defaults = { return_val: undefined, error: "", toggle: 1 };
    let { return_val, error, toggle } = pna(args, defaults);
   
    return this.parse(msg, lineno, return_val, error, toggle);
  },
  // *−−−⊣ nb.trace ⊢−−− // <#69D204>
  // only prints when tracing set to true
  /**
   * param {string} msg message
   *
   */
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
  /**
   * @param {entry} [entry=ent] 
   * @param {"CHANGE"|"DELETE"} [type=CHANGE] 
   */
  change(entry=ent, type=CHANGE) {
  },
  // *−−−⊣ nb.update ⊢−−− // <#69D204>
  update(entry, type) {
    let f_date = `<font color=${c.ct.blue}>${now()}</font>`;
    let types = {
      ERROR: { color: c.ct.red, msg: `General error: `},
      ACCESS: { color: c.ct.red, msg: `Error accessing ${fld} "${value}"`},
      INVALID: { color: c.ct.orange, msg: `Invalid `},
      MISSING: { color: c.ct.yellow, msg: "Could not find"},
      UPDATED: { color: c.ct.limegreen, msg: ""},
      ADDED: { color: c.ct.limegreen, msg: ""},
      LINKED: { color: c.ct.green, msg: ""},
      DELETED: { color: c.ct.pink, msg: ""},
      UNLINKED: { color: c.ct.pink, msg: ""}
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