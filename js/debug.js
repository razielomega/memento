/*jslint maxerr: 50000, white: true, browser: true */
// @ts-check



// !𝄛𝄛𝄛𝄛𝄛𝄛 DEBUG 𝄛𝄛𝄛𝄛𝄛𝄛 // <red>
// note ────￫ nb <#C678FF>
/** NOTA BENE - collector for logs */
let nb = {
  /** default is false, set true for debug */
  tracing: false,
  // *−−−⊣ nb.err ⊢−−− // <#69D204>
  /** <font size=1>―――――――――――――――――――――――――――――――――――――――――――――――――――――――――
   * logs an error<br><b><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#5BAE98">
   * @param {string} msg </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>string</i></font> } — <i>the error message</i><b><font color="#5BAE98">
   * @param {string} lineno </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>string</i></font> } — <i>the line number</i><b><font color="#5BAE98">
   * @param {Object[]} args </font></b><font color="#EDDEAA">✧</font> — { <font color="#FFB6D3"><i>Object[]</i></font> } — <i>optional parameters</i><b><font color="#D5BAEE">
   * @param {?*} [args[].return_val] </font></b><font color="#EDDEAA">✧</font> — { <font color="#FFB6D3"><i>?*</i></font> } — <i>the value to return, if specified</i><b><font color="#D5BAEE">
   * @param {string|unknown} [args[].error=""] </font></b><font color="#EDDEAA">✧</font> — { <font color="#FFB6D3"><i>string</i></font> } — <i>the thrown error if called from a try catch</i><b><font color="#D5BAEE">
   * @param {0 | 1} [args[].toggle=1] </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>enum</i></font> }《&nbsp;<font color="#FEC85B">0</font> | [&nbsp;<font color="#75F4FF">1</font>&nbsp;]&nbsp;》— <i>toggle whether the error logs</i></font><br><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font size=1><font color="#FFAC18">
   * @return {*} </font></b>{ <font color="#FFB6D3"><i>*</i></font> } <i>returns a value if specified</i></font>*/
  err(msg, lineno, ...args) {
    /** @type {{return_val?:?*, error:string, toggle:number}} */
    let defaults = { return_val: undefined, error: "", toggle: 1 };
    let { return_val, error, toggle } = pna(args, defaults);
   
    return this.parse(msg, lineno, return_val, error, toggle);
  },
  // *−−−⊣ nb.trace ⊢−−− // <#69D204>
  /** <font size=1>―――――――――――――――――――――――――――――――――――――――――――――――――――――――――
   * only prints when tracing set to true<br><b><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#5BAE98">
   * @param {string} msg </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>string</i></font> } — <i>the message to prijt</i><b><font color="#5BAE98">
   * @param {string} lineno </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>string</i></font> } — <i>the line number of the error</i><b><font color="#5BAE98">
   * @param {Object[]} args </font></b><font color="#EDDEAA">✧</font> — { <font color="#FFB6D3"><i>Object[]</i></font> } — <i>optional parameters</i><b><font color="#D5BAEE">
   * @param {*} [args[].return_val] </font></b><font color="#EDDEAA">✧</font> — { <font color="#FFB6D3"><i>*</i></font> } — <i>optional return value</i><b><font color="#D5BAEE">
   * @param {string} [args[].error] </font></b><font color="#EDDEAA">✧</font> — { <font color="#FFB6D3"><i>string</i></font> } — <i>try catch error</i><b><font color="#D5BAEE">
   * @param {0 | 1} [args[].toggle] </font></b><font color="#EDDEAA">✧</font> — { <font color="#FFB6D3"><i>0 | 1</i></font> } 《&nbsp;[&nbsp;<font color="#75F4FF">0</font>&nbsp;] | <font color="#FEC85B">1</font>&nbsp;》— <i>toggle for whether to log this error:<br>→ 0 = no displayed<br>→ 1 = display</i><br><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#FFAC18">
   * @return {*} </font></b>{ <font color="#FFB6D3"><i>*</i></font> } <i>optional return value if specified</i></font>*/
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
   * @param {string} [msg=""]
   * @param {string} [lineno=""]
   * @param {string} [error=""]
   */
  printFull(msg="", lineno, error="") {
    if (msg !== "") msg = `⸨${msg}⸩`;
    if (error !== "") error = `⟦${error}⟧`;

    // @ts-ignore
    print([msg, lineno.log, error]
      .filter(Boolean)
      .join(" ✦ "));
  },
  // *−−−⊣ nb.parse ⊢−−− // <#69D204>
  /**
   * @param {string} msg 
   * @param {string} lineno 
   * @param {*} return_val 
   * @param {string} error 
   * @param {number} toggle 
   * @return {*}
   */
  parse(msg, lineno, return_val, error, toggle) {
    if(toggle === 1) 
      this.printFull(msg, lineno, error);
    return return_val;
  }
}

// fixme−−−⊣	zeroCheck ⊢−−− // <orangered>
/** <font size=1>―――――――――――――――――――――――――――――――――――――――――――――――――――――――――
 * a function that tests if the input is zero, undefined, null, or empty<br><b><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#5BAE98">
 * @param {*} input </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>*</i></font> } — <i>the input to test</i><br><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#FFAC18">
 * @return {boolean} </font></b>{ <font color="#FFB6D3"><i>boolean</i></font> } <i>whether the input passes or not</i></font>*/
function zeroCheck(input) {
  if (input === 0) return nb.trace("error: input is zero", line(), { return_val:false });
  else if (!val(input)) return nb.trace("error: invalid input", line(), {return_val:false });
  else return true;
}   

let nnb = {
  /** 
  */
  info: {  },
  warn: {},
  error: {},
  crit: {
  /** <font size=1>―――――――――――――――――――――――――――――――――――――――――――――――――――――――――
   * crit fail<br><b><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#5BAE98">
   * @param {ACCESS|SET|CREATE|LINK|UNLINK|FIND} type </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>string</i></font> } — <i>"failed to TYPE variable name..."</i><b><font color="#5BAE98">
   * @param {string} lineno </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>string</i></font> } — <i>the line number, call as line()</i><b><font color="#5BAE98">
   * @param {Record<string, any>} vars </font></b><font color="#EDDEAA">✧</font> — { <font color="#FFB6D3"><i>Record<string, any></i></font> } — <i>option variables</i><b><font color="#5BAE98">
   * @param {Entry} [entry=ent] </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>Entry</i></font> } [&nbsp;<font color="#75F4FF">ent</font>&nbsp;] — <i>the entry to access</i><b><font color="#5BAE98">
   * @param {Library} [library=libr] </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>Library</i></font> } [&nbsp;<font color="#75F4FF">libr</font>&nbsp;] — <i>the library to access</i><br><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#FFAC18">
   * @return {void} </font></b>{ <font color="#FFB6D3"><i>void</i></font> } <i>void</i></font>*/
    fail(type, lineno, error, entry=ent, library=libr) {
      let message = `Failed to ${type.toLowerCase()}`
    }
  },
  parse: {
    /**
   * Logs one or more variables' names and values as an error, with an optional custom message.
   * @param {Record<string, any>} vars - An object of variables wrapped in curly braces (e.g., `{ userScore, userProfile }`).
   * @param {string} [customMessage] - Optional context or error description to display first.
   * @returns {void}
   */
    format(lineno, vars) {
      for (let [var_name, var_val] of Object.entries(vars)) {
        const formattedValue =
          typeof var_val === "object" && var_val !== null
            ? JSON.stringify(var_val)
            : var_val;
      }
  }
}
}
nnb.crit.fail("a", 0)