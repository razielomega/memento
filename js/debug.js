/*jslint maxerr: 50000, white: true, browser: true */
/*jshint laxbreak:true */



// !𝄛𝄛𝄛𝄛𝄛𝄛 DEBUG 𝄛𝄛𝄛𝄛𝄛𝄛 // <red>
// note ────￫ nb <#C678FF>
/** NOTA BENE - collector for logs */
var nb = {
  /** default is false, set true for debug */
  tracing: false,
  // *−−−⊣ nb.err ⊢−−− // <#69D204>
  /** <font size=1>
  * <font color="#E4A7AE"><b>msg</b></font> &nbsp;&nbsp;&nbsp;&nbsp;
      {<font color="#FFDE70">string</font>}&nbsp;   
      <i>input message</i><br>
  * <font color="#E4A7AE"><b>lineno</b></font> &nbsp;
      {<font color="#FFDE70">string</font>}&nbsp;   
      <i>call as </i><font color="#9ED2FF"><b>line()</b></font><br>
  * <font color="#c8767f">[</font><font color="#E4A7AE"><b>args</b></font><font color="#c8767f">]</font> &nbsp;
      {<font color="#F9A76C">any</font><font color="#8BEB47">[]</font>}&nbsp;&nbsp;    
      <i>optional additional parameters, call as </i><b><font color="#9ED2FF">{ param:val }</font></b><br>
  * &emsp;- <font color="#E4A7AE"><b>return_val</b></font> {string}<font color="#00cadb">[</font><font color="#75F4FF"><b>undefined</b></font>]
  * @param  {string}   msg       —    <i>input message</i>
  * @param  {string}   lineno    —    <i>call as </i><font color="#9ED2FF"><b>line()</b></font>
  * @param  {any[]}    args    —    <i>optional additional parameters, call as </i><b><font color="#9ED2FF">{ param:val }</font></b>
  </font> */
  /** <font size=1>―――――――――――――――――――――――――――――――――――――――――――――――――――――――――
   * logs an error<br><b><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#5BAE98">
   * @param {string} msg </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>string</i></font> } — <i>the error message</i><b><font color="#5BAE98">
   * @param {string} lineno </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>string</i></font> } — <i>the line number</i><b><font color="#5BAE98">
   * @param {Object[]} args </font></b><font color="#EDDEAA">✧</font> — { <font color="#FFB6D3"><i>Object[]</i></font> } — <i>optional parameters</i><b><font color="#D5BAEE">
   * @param {?*} args[].return_val </font></b><font color="#EDDEAA">✧</font> — { <font color="#FFB6D3"><i>?*</i></font> } — <i>the value to return, if specified</i><b><font color="#D5BAEE">
   * @param {string} args[].error </font></b><font color="#EDDEAA">✧</font> — { <font color="#FFB6D3"><i>string</i></font> } — <i>the thrown error if called from a try catch</i><b><font color="#D5BAEE">
   * @param {0 | 1} args[].toggle </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>enum</i></font> } &nbsp;<font color="#FF99CC">0</font> |  | [&nbsp;<font color="#75F4FF">1</font>&nbsp;]&nbsp;》— <i>toggle whether the error logs</i></font><br><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#FFAC18">
   
   */
  err(msg, lineno, ...args) {
    let defaults = { return_val: undefined, error: "", toggle: 1 };
    let { return_val, error, toggle } = pna(args, defaults);
   
    return this.parse(msg, lineno, return_val, error, toggle);
  },
  // *−−−⊣ nb.trace ⊢−−− // <#69D204>
  // only prints when tracing set to true
  /**
   * @param {string} msg message
   * @param {string} lineno 
   * @param {...*} args 
   */
  trace(msg, lineno, ...args) {
    let defaults = { return_val: undefined, error: "", toggle: 0 };
    let { return_val, error, toggle } = pna(args, defaults);
  
    if (this.tracing && toggle === 1)
      return this.parse(msg, lineno, return_val, error, toggle);
    else
      return return_val;
  },
  /**
   * @param {string} lineno 
   * @param {*} return_val 
   * @return void
   */
  // *−−−⊣ nb.wtf ⊢−−− // <#69D204>
  wtf(lineno, return_val) {
    this.err(`IDK how you got here but something went wrong`, lineno, return_val);
  },
  // *−−−⊣ nb.update ⊢−−− // <#69D204>
  /**
   * @param {Entry} entry 
   * @param {string} type 
   *
   */
  /*update(entry, type) {
    let f_date = `<font color=${c.ct.blue}>${now()}</font>`;
    let types = {
      ERROR: { color: c.ct.red, msg: `General error: `},
      ACCESS: { color: c.ct.red, msg: `Error accessing {fld} "{value}"`},
      INVALID: { color: c.ct.orange, msg: `Invalid `},
      MISSING: { color: c.ct.yellow, msg: "Could not find"},
      UPDATED: { color: c.ct.limegreen, msg: ""},
      ADDED: { color: c.ct.limegreen, msg: ""},
      LINKED: { color: c.ct.green, msg: ""},
      DELETED: { color: c.ct.pink, msg: ""},
      UNLINKED: { color: c.ct.pink, msg: ""}
    }
  },*/
  // *−−−⊣ nb.printFull ⊢−−− // <#69D204>
  /**
   * @param {string} msg 
   * @param {string} lineno 
   * @param {string} error 
   */
  printFull(msg, lineno, error) {
    msg = dp(msg, "");
    lineno = dp(lineno, "");
    error = dp(error, "");

    if (msg !== "") msg = `⸨${msg}⸩`;
    if (error !== "") error = `⟦${error}⟧`;

    // @ts-ignore
    print([msg, lineno, error]
      .filter(Boolean)
      .join("\n"));
  },
  // *−−−⊣ nb.parse ⊢−−− // <#69D204>
  /**
   * @param {string} msg 
   * @param {string} lineno 
   * @param {*} return_val 
   * @param {string} error 
   * @param {number} toggle 
   */
  parse(msg, lineno, return_val, error, toggle) {
    if(toggle === 1) 
      this.printFull(msg, lineno, error);
    return return_val;
  }
}   