// note ────￫ math <#C678FF>
let m = {
  // *−−−⊣  math.round ⊢−−− // <#69D204>
  /** 
   * @param {number} input
   * @param {number} places
   * @return {number}
   */
  round: (input, places) => Math.round(input * Math.pow(10, places)) / Math.pow(10, places),
  // adds a sequence of numbers
  /** <font size=1>―――――――――――――――――――――――――――――――――――――――――――――――――――――――――<br>
   * sums the values in a sequence<br><b><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#5BAE98">
   * @param {number} start </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>number</i></font> } — <i>the first value in the sorted sequence</i><b><font color="#5BAE98">
   * @param {number} end </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>number</i></font> } — <i>the last value in the sorted sequence</i><b><font color="#5BAE98">
   * @param {number} [step=1] </font></b><font color="#EDDEAA">✧</font> — { <font color="#FFB6D3"><i>number</i></font> } [&nbsp;<font color="#75F4FF">1</font>&nbsp;] — <i>optional step size between each value in the range</i><b><font color="#5BAE98">
   * @param {number} [multiplier=1] </font></b><font color="#EDDEAA">✧</font> — { <font color="#FFB6D3"><i>number</i></font> } [&nbsp;<font color="#75F4FF">1</font>&nbsp;] — <i>optional multiplier</i><br><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#FFAC18">
   * @return {number} </font></b>{ <font color="#FFB6D3"><i>number</i></font> } <i>the sequence sum</i></font>*/
  sumSequence(start, end, step=1, multiplier=1, fix=false) {
    // check step size
    let count = Math.floor((end - start) / step) + 1;
    
    if (end / step !== count) {
      if (fix) {
        nb.trace(`step ${step} does not match input range ${start} - ${end}, recalculating.`, line());
        end = start + (count - 1) * step;
      }
      else return nb.err(`step ${step} does not match input range ${start} - ${end}.`, line());
    }
    // generalized arithmetic series formula
    let sum = (count * (start + end)) / 2;
  
    return sum * multiplier;
  }
};

// note ────￫ Sort <#C678FF>
let Sort = {
  // *−−−⊣ Sort.num_asc ⊢−−− // <#69D204>
  /** <font size=1>―――――――――――――――――――――――――――――――――――――――――――――――――――――――――<br>
   * sorts an array numerically in ascending order<br><b><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#5BAE98">
   * @param {number[]} array </font></b> { <font color="#FFB6D3"><i>number[]</i></font> } — <i>an array of numbers to sort</i><b><font color="#5BAE98">
   * @param {boolean} asc </font></b> { <font color="#FFB6D3"><i>boolean</i></font> } — <i>if true, sort ascending, else sort descending</i>
   * </b></font><br><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#FFAC18">
   * @return {number[]} </font></b>{ <font color="#FFB6D3"><i>number[]</i></font> } <i>a sorted array of numbers </i></font>*/
  num(array, asc=true) {
    if (asc) return array.sort((a,b) => a - b);
    else return array.sort((a,b) => b - a);
  },
  // *−−−⊣ Sort.lastModTime ⊢−−− // <#69D204>
  /** <font size=1>―――――――――――――――――――――――――――――――――――――――――――――――――――――――――<br>
   * sorts an entry array by last modified time in ascending or descending order<br><b><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#5BAE98">
   * @param {Entry[]} array </font></b> { <font color="#FFB6D3"><i>Entry[]</i></font> } — <i>the entry array to sort</i><b><font color="#5BAE98">
   * @param {boolean} asc=true </font></b> { <font color="#FFB6D3"><i>boolean</i></font> } — <i>if true, sort newest entry first. else sort oldest entry first</i><br><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#FFAC18">
   * @return {Entry[]} </font></b>{ <font color="#FFB6D3"><i>Entry[]</i></font> } <i>returns a sorted entry array /i></font>*/
  lastModTime(array, asc=true) {
    return array.sort((a,b) => {
      let time_a = a.lastModifiedTime ? a.lastModifiedTime.getTime() : 0;
      let time_b = b.lastModifiedTime ? b.lastModifiedTime.getTime() : 0;
      if (asc) return time_b - time_a; // Newest first
      else return time_a - time_b
    })
  }
};

// note ────￫ Func <#C678FF>
let Func = {
  true: () => true,
  false: () => false
};

// note ────￫ Params <#C678FF>
let Params = {
  // *−−−⊣  parseNamedArgs ⊢−−− // <#69D204>
  // ?────￫ pna <#4695E4>
  /** <font size=1>―――――――――――――――――――――――――――――――――――――――――――――――――――――――――<br>
   * parses functions with args parameters that are known akd named<br><b><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#5BAE98">
   * @param {any[]} args_arr </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>any[]</i></font> } — <i>args array</i><b><font color="#5BAE98">
   * @param {object} def_obj </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>object</i></font> } — <i>defaults object</i><br><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#FFAC18">
   * @return {object} </font></b>{ <font color="#FFB6D3"><i>object</i></font> } <i>an object containing all parameters, with defaults or user values</i></font>*/
  parseNamedArgs(args_arr, def_obj) {
    let results = {};
    let last_arg = args_arr[args_arr.length - 1];
    
    // check if args contains an options object at the end
    let has_obj = last_arg && typeof last_arg === 'object' && last_arg.constructor === Object;

    // remove options object from the positional remains
    let args_obj = (has_obj) ? args_arr.pop() : {};
    let def_keys = Object.keys(def_obj); 
    let pos_set = def_obj[POSITIONAL] || new Set();

    for (let i = 0; i < def_keys.length; i++) {
      let key = def_keys[i];

      // parse first params that arent in the obj
      if (i < args_arr.length) 
        results[key] = args_arr[i];
      // parse defaults for any remaining params not entered by user
      else if (pos_set.has(key) || (!pos_set.has(key) && !args_obj.hasOwnProperty(key)))
        results[key] = def_obj[key];
      else
        results[key] = args_obj[key];
    }
    return results;
  },
  // ?────￫ pua <#4695E4>
  /** <font size=1>―――――――――――――――――――――――――――――――――――――――――――――――――――――――――<br>
   * parses an unspecified number of unnamed and optional named arguments<br><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#5BAE98">
   * @param {any[]} args </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>any[]</i></font> } — <i>array of input arguments</i><b><font color="#5BAE98">
   * @param {Object} defaults </font></b><font color="#EDDEAA">✧</font> — { <font color="#FFB6D3"><i>Object</i></font> } [&nbsp;<font color="#75F4FF">{}</font>&nbsp;]— <i>optional sets of default values</i><font color="#696C75" size=1><br>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#FFAC18">
   * @return {{named: Object, unnamed: any[]}} </font></b>{ <font color="#FFB6D3"><i>object</i></font> } <i>returns an object with keys named and unnamed</i></font><br><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><font color="#6BC6FF" size=1>
   * @example 
   * ``` js
   * function join(...args) {
   *   let defaults = { delim: ", " };
   *   let { named, unnamed } = pua(args, defaults);
   *   let delim = named.delim;
   * }
   * join("a", "b"); // a, b
   * join({ delim: "|" }, "a", "b"); // a|b
   * ```
   * </font>
   */
  parseUnnamedArgs(args, defaults = {}) {
    let remains = [...args];
    let defined = {};

    // helper function
    /**
     * @param {any} value
     * @return {boolean}
     */
    let isObj = (value) => value && typeof value === 'object' && value.constructor === Object;
    
    // get defaults from end or start & remove from remains
    if (remains.length > 0 && isObj(remains[remains.length - 1]))
      defined = remains.pop();
    else if (remains.length > 0 && isObj(remains[0]))
      defined = remains.shift();
    
    return {
      named: { ...defaults, ...defined }, // merge defaults with user options (user options take priority)
      unnamed: remains
    };
  },
  // *−−−⊣ Params.getDefaultParameter ⊢−−− // <#69D204>
  // ?────￫ dp <#4695E4>
  /**
   * @param {*} v
   * @param {*} dv
   * @return {*}
   */
  getDefaultParameter: (v, dv) => (v === UD) ? dv : v
};
let pna = Params.parseNamedArgs;
let pua = Params.parseUnnamedArgs;
let dp = Params.getDefaultParameter;

/**
 * Collection of print functions
 *
 */
// note ────￫ Print <#C678FF>
let Print = {
  // *−−−⊣ Print.message ⊢−−− // <#69D204>
  /**
   * @param {string} input
   * @return void
   */
  message: (input) => message(input),
  // *−−−⊣ Print.log ⊢−−− // <#69D204>
  /**
   * @param {string} input
   * @return void
   */
  log: (input) => log(input),
  // *−−−⊣ Print.both ⊢−−− // <#69D204>
  /**
   * @param {string} input
   * @return void
   */
  both(input) {
    this.message(input);
    this.log(input);
  },
  // *−−−⊣  Print.vars ⊢−−− // <#69D204>
  /**
   * @param {any[]} args
   * @return void
   */
  vars(...args) {
    // set defaults
    let defaults = { delim: ", " };
    /** @type {{named: {delim: string}, unnamed:any[]}} */
    let { named, unnamed } = pua(args, defaults);
    let delim = named.delim;

    if (unnamed && unnamed.length > 0)
      // @ts-ignore
      print(unnamed.join(delim));
  },
  // *−−−⊣  Print.json ⊢−−− // <#69D204>
  /**
   * @param {string} input
   * @param {number} indent
   @return void
   */
  // @ts-ignore
  json: (input, indent) => print(Str.json(input, indent))
}
// @ts-ignore
let print = Print.both;
let pj = Print.json;
let pr = {};
pr.m = Print.message;
pr.l = Print.log;
pr.v = Print.vars;

// fixme−−−⊣ getLineNumber ⊢−−− // <orangered>
// ?────￫ line // <#4695E4>
function getLineNumber() {
  let obj = {};
  let full = [];
  
  if (Error.captureStackTrace)
    Error.captureStackTrace(obj, getLineNumber);
  else
    obj.stack = ( new Error() ).stack;
  
  if (obj.stack) {
    let stck = obj.stack.split("\n");

    stck.forEach(s => {
      let line = s.replace("at ", "")
        .replace(".js", "")
        .replace("(", "⟝")
        .replace(")", "⟞")
        .replace("https://raw.githubusercontent.com/razielomega/memento/main/","GIT//")
        .trim();
      
      if (s !== "") full.push(`[${line}]`);
    });

    full = full.reverse();
    
    let output = full.join(" → ");
    output  = `⟣ ${output} ⟢`;
    
    return output;
  }
  else
    return nb.err(`Invalid stack.`, line());
}
let line = getLineNumber; 

// note ────￫ Type <#C678FF>

let Type = {
  // *−−−⊣ Type.get ⊢−−− // <#69D204>
  /**
   * @param {*} input
   * @return {string}
   */
  get(input) {
    return {}.toString
      .call(input)
      .split(' ')[1]
      .split("]")[0]
      .toLowerCase();
  },
  // *−−−⊣  Type.getSub ⊢−−− // <#69D204>
  /**
   * @param {*} main_value any input
   */
  getSub(main_value) {
    let type = this.get(main_value);
    let subs = [];
    // get subtype based on main type
    if (this.isArray(type)) {
      // get type of each item 
      for (let i = 0; i < main_value.length; i++) {
        subs.push(this.get(main_value[i]));
      }
      return new Set([...subs]);
    }
    else if (this.isUDN(type) || this.isPrimitive(type)) return null;
    else return nb.err(`update Type.getSub for type ${type}`, line(), { return_val:null });
  },
  // *−−−⊣ Type.isPrimitive ⊢−−− // <#69D204>
  /** @param {*} type */
  isPrimitive: (type) => TYPES.PRIMITIVE.has(type),
  // *−−−⊣ Type.isUDN ⊢−−− // <#69D204>
  /** @param {*} type */
  isUDN: (type) => TYPES.UDN.has(type),  
  // *−−−⊣ Type.isArray ⊢−−− // <#69D204>
  /** @param {*} type */
  isArray: (type) => TYPES.ARRAY.has(type),
  // note ────￫ md <#C678FF>
  md: {
    // *−−−⊣ Type.md.get ⊢−−− // <#69D204>
    /** <font size=1>―――――――――――――――――――――――――――――――――――――――――――――――――――――――――<br>
     * use for a FIELD, get the md type of an input value<br><b><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#5BAE98">
     * @param {string} fn </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>string</i></font> } — <i>the field name</i><b><font color="#5BAE98">
     * @param {Library} [library=libr] </font></b><font color="#EDDEAA">✧</font> — { <font color="#FFB6D3"><i>Library</i></font> } [&nbsp;<font color="#75F4FF">libr</font>&nbsp;] — <i>the library to access</i><br><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#FFAC18">
     * @return {{main:string, sub:?string, gen:?string}} </font></b>{ <font color="#FFB6D3"><i>string</i></font> } <i>the md type</i></font>*/
    get(fn, library=libr) {
      let output = {};

      output[STRING] = new Set([""])
      // find the first valid entry in a library field
      let e = Lib.entries(library).find(entr => val(f.get(fn, entr)));

      if (!val(e)) return nb.err(`invalid field ${fn}`, line(), { return_val:"" });
      
      let f_val = f.get(fn, e);
      let type = Type.get(f_val);
      let main_type = type;
      let sub_type = null;
      let gen = null;

      // return based on value type
      if (Type.isPrimitive(type)) {
        if (type === "string") {
          gen = type;
          if (fn.includes("color") && REGEX.hex6.test(f_val)) main_type = "color";
          else if (fn.includes("link") && (f_val.startsWith("http:") || f_val.startsWith("www."))) main_type = "link";
          else if (fn.includes("password")) main_type = "password";
          else if (fn.includes("email") && f_val.includes("@")) main_type = "email";
          else if (fn.includes("phone")) main_type = "phone"; 
        }
        else if (type === "number") {
          gen = type;
          if (fn.includes("rating") || fn.includes("scale")) main_type = "rating";
          else main_type = type;
        }
      }
      else if (Type.isArray(type)) {
        let subval = f_val.find(
          /** @param {*} sv*/
          (sv) => val(sv)
        );
        let st = Type.get(subval);
      
        if (st === "string") {
          gen = "string array";
          if (subval.includes("file:///") || subval.includes("http://memento")) sub_type = "file";
          else if (fn.includes("tag")) sub_type = "tag";
          else if (fn.includes("tree") || fn.includes("path")) sub_type = "hierarchy";
          else sub_type = st;
        }
        else if (st === "object") {
          sub_type = "embedded_object";
          gen = "object array";
        }
        else if (st === "jslistitem") {
          sub_type = "list_item";
          gen = "list array";
        }
        else if (st === "entry") {
          sub_type = st;
          gen = "entry array";
        }
        else if (Type.isUDN(st)) {
          sub_type = st;
          gen = st;
        }
        else sub_type = nb.err(`update TypeMD.get for type ${st}`, line(), { return_val:st });
        
        switch (sub_type) {
          case "file": main_type = "files"; break;
          case "tag": main_type = "tags"; break;
          case "hierarchy": main_type = "hierarchies"; break;
          case "string": main_type = "string_array"; break;
          case "entry": main_type = "linked_entries"; break;
          case "embedded_object": main_type = "embedded_objects"; break;
          case "list_item": main_type = "list"; break;
          default: main_type = nb.err(`update TypeMD.field for sub-type ${st}`, line(), { return_val:st });
        }  
      }
      else if (type === "jsusers") {
        main_type = "user";
        gen = "md object";
      }
      else if (type === "jsgeolocation") {
        main_type = "location";
        gen = "md object";
      }
      else if (type === "jscontact") {
        main_type = "contact";
        gen = "md object";
      }
      else if (type === "date") {
        main_type = "date";
        gen = "date";
      }
      else nb.err(`update Type.md.get for type ${type}`, line());
      return { main: main_type, sub: sub_type, gen: gen };
    },
    // *−−−⊣ Type.md.check ⊢−−− // <#69D204>
    check() {
      /** current field object 
       * @type {{name?:string, type?:string, type_md?:string, sub?:string, value?:string, json_val?:string}} */
      let cfo = {};
      /** @type {{name:string, type:string, type_md:string, sub:string, value:string, json_val:string}[]} */
      let old_fields = f.get("fields_types_control", control);
      //let changelog = f.get("changelog", control);
      let fields = Lib.fields(Control.lib);
      let field_updates = [];
      let count_change = 0;
      let count_del = 0;
      let count_new = 0;
      //let changelog_updates = "";
    
      // parse current existing fields
      fields.filter(fn => !fn.includes("header") && !fn.includes("control") && fn !== "changelog")
        .forEach(fn => {
          let f_val = control.field(fn);
          let sub = this.get(fn, Control.lib).sub;
          sub = (sub === null) ? "" : sub;
          
          if (val(f_val)) {
            cfo[fn] = {
              type: Type.get(f_val),
              type_md: this.get(fn, Control.lib).main,
              sub: sub,
              value: f_val,
              json_val: Str.json(f_val)
            };
          }
        });
    
      // loop thru all old field eos and check if the field still exists and the type is the same
      old_fields.forEach(
        old_field => {
          let n = old_field.name;
          let eofs = [ "type", "type_md", "sub", "value", "json_val" ];

          // if new fields obj has old name, check if types are the same
          if (Object.hasOwn(cfo, n)) {
            eofs.forEach(eof => {
              if (old_field[eof] !== cfo[n][eof]) {
                (eof !== "value") && nb.err(`mfer updated ${eof} of field ${n} from ${old_field[eof]} to ${cfo[n][eof]}, good luck!`, line());
                old_field[eof] = cfo[n][eof];
                count_change++;
              }
            });
            val(old_field) && field_updates.push(old_field);
          }
          else {
            nb.err(`mfer updated types and field ${n} no longer exists`, line());
            count_del++;
          }
      });

      // get array of old names
      let old_names = old_fields.map(of => of.name);
    
      // check if all current fields exist in old
      Object.keys(cfo).forEach(cfo_name => {
          if (!val(old_names.find(old_name => old_name === cfo_name))) {
            field_updates.push({
            name: cfo_name,
            type: cfo[cfo_name].type,
            type_md: cfo[cfo_name].type_md,
            sub: cfo[cfo_name].sub,
            value: cfo[cfo_name].value,
            json_val: cfo[cfo_name].json_val
          });
          nb.err(`mfer updated types with new field ${cfo_name}`, line());
          count_new++;
        }
      });
    
      val(field_updates) && Ent.set("fields_types_control", field_updates, control);
      // @ts-ignore
      print(`Checks complete:\n→ updated: ${count_change}\n→ deleted: ${count_del}\n→ new: ${count_new}`)
    }
  }
};

// fixme−−−⊣ validate ⊢−−− // <orangered>
// ?────￫ val <#4695E4>
/** <font size=1>―――――――――――――――――――――――――――――――――――――――――――――――――――――――――<br>
 * validate an input (exists and has length)
 * <font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#5BAE98">
 * @param {any} variable</font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>any</i></font> } <i>any input to test for validity</i><b><font color="#5BAE98">
 * @param {Array<({req_len?: number,allow_udn: boolean})>} args</font></b><font color="#EDDEAA">✧</font> — { <font color="#FFB6D3"><i>any[]</i></font> } <i>optional parameters</i><br>└≻ <b><font color="#D5BAEE">req_len — </font></b><font color="#EDDEAA">✧</font> — { <font color="#FFB6D3"><i>number</i></font> } [&nbsp;<font color="#75F4FF">0</font>&nbsp;] — <i>value the length of the input must be greater than to pass</i><br>└≻ <b><font color="#D5BAEE">allow_udn — </font></b><font color="#EDDEAA">✧</font> — { <font color="#FFB6D3"><i>boolean</i></font> } [&nbsp;<font color="#75F4FF">false</font>&nbsp;] — <i>if true, null and undefined values will pass</i><br><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#FFAC18">
 * @return {boolean} </font></b><i>whether the input passes or not</i></font>*/
function validate(variable, ...args) {
  // set default args
  let defaults = {
    req_len: 0,
    allow_udn: false
  };

  let { req_len, allow_udn } = pna(args, defaults);
  
  let type = Type.get(variable);

  if (variable) {
    /**
     * @param {number} test
     *
     */
    let compare = (test) => {
      if (test > req_len) return true 
      else return nb.trace(`variable "${variable}" exists but doesnt pass required length`, line(), { return_val:false });
    }
    
    switch (true) {
      case TYPES.NO_LEN.has(type): return true;
      case TYPES.MD.has(type): return true;
      case TYPES.LEN.has(type): return compare(variable.length);
      case TYPES.SIZE.has(type): return compare(variable.size);
      case type === "object": return compare(Object.keys(variable).length);
      case type === "regex": return compare(variable.source.length);
      case type === "date": return true;
      default: return nb.err(`Unknown type "${type}."`, line(), { return_val:false });
    }
  }
  else if (allow_udn && Type.isUDN(type)) return true;
  else return nb.trace(`Variable ${variable} does not exist`, line(), { return_val:false });
}
var val = validate;

// note ────￫ Str <#C678FF>
let Str = {
  case: {
    // *−−−⊣ Str.case.capitalize ⊢−−− // <#69D204>
    /** capitalizes the first character of a word and lowercases the rest
     * @param {string} word
     * @returns {string} */
    capitalize: (word) => word ? word.charAt(0).toUpperCase() + word.slice(1).toLowerCase() : "",
    // *−−−⊣ Str.case.upper ⊢−−− // <#69D204>
    // ?────￫ upper <#4695E4>
    /** capitalizes a string
     * @param {string} str
     * @returns {string} */
    upper: (str) => str ? str.toUpperCase() : "",
    // *−−−⊣ Str.case.lower ⊢−−− // <#69D204>
    // ?────￫ lower <#4695E4>
    /** lowercases a string
     * @param {string} str
     * @returns {string} */
    lower: (str) => str ? str.toLowerCase() : "",
    // *−−−⊣ Str.case.sentence ⊢−−− // <#69D204>
    /** hello world -> Hello world
     * @param {string} str
     * @param {string | RegExp} [delim]
     * @return {string} */
    sentence(str, delim) {
      let words = Str.getWords(str, delim);
      if (words.length === 0) return "";
      return [Str.case.capitalize(words[0]), ...words.slice(1).map((word) => word.toLowerCase())].join(" ");
    },
    // *−−−⊣ Str.case.title ⊢−−− // <#69D204>
    /** hello world -> Hello World
     * @param {string} str
     * @param {string | RegExp} [delim] 
     * @return {string} */
    title(str, delim) { return Str.getWords(str, delim).map(word => this.capitalize(word)).join(" "); },
    // *−−−⊣ Str.case.pascal ⊢−−− // <#69D204>
    /** hello world -> HelloWorld
     * @param {string} str
     * @param {string | RegExp} [delim] 
     * @return {string} */
    pascal(str, delim) { return Str.getWords(str, delim).map(word => this.capitalize(word)).join(""); },
    // *−−−⊣ Str.case.camel ⊢−−− // <#69D204>
    /** hello world -> helloWorld
     * @param {string} str
     * @param {string | RegExp} [delim] 
     * @return {string} */
    camel(str, delim) {
      let pascal = this.pascal(str, delim);
      return pascal ? pascal.charAt(0).toLowerCase() + pascal.slice(1) : "";
    },
    /** hello world -> hello-world
     * @param {string} str
     * @param {string | RegExp} [delim]
     * @returns {string}
     */
    kebab(str, delim) { return Str.getWords(str, delim).map((word) => word.toLowerCase()).join("-"); },    
    /**
     * hello world -> hello_world
     * @param {string} str
     * @param {string | RegExp} [delim]
     * @returns {string}
     */
    snake(str, delim) { return Str.getWords(str, delim).map((word) => word.toLowerCase()).join("_"); }
  },
  // *−−−⊣ Str.getWords ⊢−−− // <#69D204>
  /**
   * splits a string into clean words using an input delimiter or automatic word-boundary detection.
   * @param {string} str
   * @param {string | RegExp} [delim] optional delimiter (e.g. "-", " ", /[,|]/)
   * @returns {string[]}
   */
  getWords(str, delim) {
    if (!str) return nb.trace("empty input string", line(), { return_val:[] });
    
    if (delim && delim !== undefined) return str.split(delim).filter(Boolean);
    else {
      // auto-detect spaces, symbols, and camelCase/PascalCase boundaries
      let auto = str.match(/[A-Z]{2,}(?=[A-Z][a-z]+[0-9]*|\b)|[A-Z]?[a-z]+[0-9]*|[A-Z]|[0-9]+/g) ?? [];
      return nb.trace("invalid delimiter, falling back to auto", line(), { return_val:auto });
    }
  },
  // *−−−⊣ Str.json ⊢−−− // <#69D204>
  /** 
   * @param {*} input 
   * @param {number} [indent=2] 
   * @return {string}
   */
  json(input, indent=2) {
    try {
      if (input instanceof Set) 
        return JSON.stringify([...input], null, indent);
      else
        return JSON.stringify(input, null, indent);
    }
    catch (error) { return nb.err("JSON error", line(), { return_val:"", error:error }); }
  },
  // *−−−⊣  Str.getStrBetween ⊢−−− // <#69D204>
  /**
   * @param {string} input 
   * @param {string} start_str 
   * @param {string} end_str 
   */
  getStrBetween(input, start_str, end_str) {
    let start_index = input.indexOf(start_str);
  
    if (start_index === -1) return ""; // start string not found
  
    // change start position to after start_str
    let start_pos = start_index + start_str.length;  
    let end_index = input.indexOf(end_str, start_pos);
  
    if (end_index === -1) return ""; // end string not found
  
    return input.substring(start_pos, end_index);
  },
  // *−−−⊣ Str.countChar ⊢−−− // <#69D204>
  /** counts number of times an input character appears in a string
   * @param {string} string the string to search
   * @param {string} test single character to search for
   * @return {number} the char count
   */
  countChar(string, test) {
    let count = 0;
    for (let char of string) {
      if (char === test) count++;
    }
    return count;
  }
}
let upper = Str.case.upper;
let lower = Str.case.lower;


// note ────￫ Arr <#C678FF>
let Arr = {
  // *−−−⊣  Arr.getRange ⊢−−− // <#69D204>
  /**
   * @param {number} start
   * @param {number} end
   *
   */
  getRange: (start, end) => Array.from({ length: end - start + 1 }, (_, i) => start + i),
  // *−−−⊣  Arr.rangeToString ⊢−−− // <#69D204>
  /**
   * @param {number[]} range 
   *
   */
  rangeToString(range) {
    if (!val(range)) return "";
  
    let sorted = [...range].sort((a, b) => a - b);
    let output = [];
    
    let start = sorted[0];
    let current = sorted[0];
  
    for (let i = 1; i <= sorted.length; i++) {
      // if next number is consecutive, update the current pointer
      if (i < sorted.length && sorted[i] === current + 1) {
        current = sorted[i];
      } 
      else {
        // if range is broken or reached the end: push the group to output
        if (start === current) output.push(start);
        else output.push(`${start}-${current}`);
        
        // reset pointers for the next sub-range
        if (i < sorted.length) {
          start = sorted[i];
          current = sorted[i];
        }
      }
    }
  
    return output.join(",");
  },
  // *−−−⊣  Arr.join ⊢−−− // <#69D204>
  /**
   * @param {string[]} array 
   * @param {string} [delim=""] 
   * @param {boolean} [clean=true] 
   */
  join(array, delim="", clean=true) {
    if (clean) return array.filter(Boolean).join(delim);
    else return array.join(delim);
  },
  joinParenthesis(array) {
    if (!val(array)) return nb.err("invalid array", line());

    if (array.length === 1) return array[0];
    else {
      let output = `${array[0]} (${array[1]}`
      for (let i = 2; i < array.length; i++) {
        output += `) (${array[i]}`;
      }
      return `${output})`;
    }
  },
  // *−−−⊣  Arr.getTrie ⊢−−− // <#69D204>
  /** <font size=1>―――――――――――――――――――――――――――――――――――――――――――――――――――――――――<br>
   * for use with Obj.getTrie
   * <font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#5BAE98">
   * @param {any[]} arrays </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>any[]</i></font> } — <i>an array(s) to be converted into a trie object</i><font color="#696C75" size=1><br>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#FFAC18">
   * @return {Object} </font></b>{ <font color="#FFB6D3"><i>Object</i></font> } <i>trie object</i></font>*/
  getTrie(arrays) {
    let root = {};
  
    for (let arr of arrays) {
      let current = root;
  
      for (let i = 0; i < arr.length; i++) {
        let element = arr[i];
        let is_last = i === arr.length - 1;
  
        // initialize nested object if it doesnt exist
        if (!current[element]) current[element] = {};
  
        // move to next level
        current = current[element];
  
        // if last element, mark it as item
        if (is_last) current.is_item = true;
      }
    }
    return root;
  },
  // *−−−⊣  Arr.getUnique ⊢−−− // <#69D204>
  /** takes an input array and returns a set of unique values
   * @param {*[]} input
   * @return [*[]]   */
  getUnique(input) { 
    if (input && input.length > 0) return [...new Set(input)];
    else return [];
  },
  // *−−−⊣ getAlpha ⊢−−− // <#69D204>
  /** gets the first letter of each item in an array, and returns an array of unique first characters
   * @param {string[]} array 
   * @return {string[]} */
  getAlpha(array) {
    let first = (val(array)) ? array.map(a => a[0]) : [];
    return (val(first)) ? this.getUnique(first) : [];
  },
  // *−−−⊣ Arr.merge ⊢−−− // <#69D204>
  /** <font size=1>―――――――――――――――――――――――――――――――――――――――――――――――――――――――――<br>
   * merges 2 arrays into 1<br><b><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#5BAE98">
   * @param {*[]} arr1 </font></b> { <font color="#FFB6D3"><i>*[]</i></font> } — <i>the first array to merge</i><b><font color="#5BAE98">
   * @param {*[]} arr2 </font></b> { <font color="#FFB6D3"><i>*[]</i></font> } — <i>the second array to merge</i><b><font color="#5BAE98">
   * @param {boolean} [unique=true] </font></b> { <font color="#FFB6D3"><i>boolean</i></font> } — <i>toggle for uniqueness, if true remove duplicate values from the output array, if false keep all values</i><br><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#FFAC18">
   * @return {*[]} </font></b>{ <font color="#FFB6D3"><i>*[]</i></font> } <i>merged array </i></font>*/
  merge(arr1, arr2, unique=true) {
    let output = [...arr1, ...arr2].filter(Boolean);
    if (unique) return this.getUnique(output);
    else return output;
  }
};

// note ────￫ Obj <#C678FF>
let Obj = {
  /** <font size=1>―――――――――――――――――――――――――――――――――――――――――――――――――――――――――<br>
   * merge two objects with nested values<br><b><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#5BAE98">
   * @param {Object} base </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>Object</i></font> } — <i>the base object to be added to</i><b><font color="#5BAE98">
   * @param {Object} insert </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>Object</i></font> } — <i>the object to insert into the base, takes overwrite priority</i><br><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#FFAC18">
   * @return {Object} </font></b>{ <font color="#FFB6D3"><i>Object</i></font> } <i>the merged object</i></font>*/
  // *−−−⊣ Obj.mergeNested ⊢−−− // <#69D204>
  mergeNested(base, insert) {
    let output = { ...base };
    
    for (let key in insert) {
      if (insert.hasOwnProperty(key)) {
        if (insert[key] && typeof insert[key] === 'object' && !Array.isArray(insert[key]))
          output[key] = this.mergeNested(base[key] || {}, insert[key]);
        else output[key] = insert[key];
      }
    }
    return output;
  },
  // *−−−⊣  Obj.filterOutNestedKey ⊢−−− // <#69D204>
  /**
   * @param {*} obj 
   * @param {string} key_to_filter 
   */
  filterOutNestedKey(obj, key_to_filter) {
    // handle arrays: map over each item recursively
    if (Array.isArray(obj))
      return obj.map(item => this.filterOutNestedKey(item, key_to_filter));
    
    // handle objects: filter keys and recurse into values
    if (obj !== null && typeof obj === 'object') {
      return Object.fromEntries(
        Object.entries(obj)
          .filter(([key]) => key !== key_to_filter) // remove target key
          .map(([key, value]) => [key, this.filterOutNestedKey(value, key_to_filter)]) // recurse
      );
    }
    
    // return primitive values as is
    return obj;
  },
  // note ────￫ trie <#C678FF>
  /** collection of trie functions */
  trie: {
    // *−−−⊣  Obj.trie.getHierarchy ⊢−−− // <#69D204>
    /**
     * @param {string[]} trie 
     * @param {boolean} duplicate 
     */
    getHierarchy(trie, duplicate) {
      return this.parse(trie, duplicate).h_lines;
    },
    // *−−−⊣  Obj.trie.getIndexes ⊢−−− // <#69D204>
    /**
     * @param {string[]} trie 
     * @param {boolean} duplicate 
     */
    getIndexes(trie, duplicate) {
      return this.parse(trie, duplicate).h_index_lines;
    },
    // *−−−⊣  Obj.trie.getTree ⊢−−− // <#69D204>
    /**
     * @param {string[]} trie 
     * @param {boolean} duplicate 
     */
    getTree(trie, duplicate) {
      return this.parse(trie, duplicate).tree_lines;
    },
    // *−−−⊣  Obj.trie.parse ⊢−−− // <#69D204>
    /** <font size=1>―――――――――――――――――――――――――――――――――――――――――――――――――――――――――<br>
     * input trie must be formatted as a nested object using is_item<br>→use Arr.getTrie to properly format input arrays
     * <font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#5BAE98">
     * @param {string[]} trie </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>string</i></font> } — <i>inout formatted trie</i><b><font color="#5BAE98">
     * @param {boolean} duplicate </font></b><font color="#EDDEAA">✧</font> — { <font color="#FFB6D3"><i>boolean</i></font> } — <i>toggle for whether to include items that are also folders as seperate items</i><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#FFAC18">
     
     </i></font>*/
    parse(trie, duplicate) {    
      let tree_lines = [];
      let h_lines = [];
      let h_index_lines = [];
      
      traverse(trie, duplicate);
      return { tree_lines, h_lines, h_index_lines };

      /**
       * @param {string[]} current_trie 
       * @param {boolean} [duplicate=false] 
       * @param {string} [h_line=""] 
       * @param {number[]} [h_index_line=[]] 
       * @param {string} [prefix_t=""] 
       */
      function traverse(current_trie, duplicate=false, h_line="", h_index_line=[], prefix_t="") {        
        let keys = Object.keys(current_trie);
    
        keys.forEach((key, index) => {
          let value = current_trie[key]; 
          let child_keys = Object.keys(value).filter(k => k !== 'is_item');
          
          let is_item = (value.is_item === undefined) ? false : true;
          let has_child = (child_keys.length > 0) ? true: false;
          let is_last = (index === keys.length - 1 || (index === keys.length - 2 && keys[index+1] === "is_item")) ? true : false;
    
          // update current h_line and add to main h_line array
          if (key !== "is_item") h_lines.push(`${h_line}/${key}`);

          let cxn = (is_last) ? "└ " : "├ ";
          let suffix = (duplicate && is_item && !has_child) ? `[${key}]` : key;

          // copy current h_index_line and add current index;
          let hil = [...h_index_line];
          hil.push(index+1);
          h_index_lines.push(hil); // add to main index array

          if (key !== "is_item") {
            if (duplicate && has_child && is_item) {
              h_lines.push(`${h_line}/${key}`);
              h_index_lines.push(hil);
              tree_lines.push(`${prefix_t}├ [${key}]`)
            }
  
            tree_lines.push(prefix_t + cxn + suffix);
          }

          let child_prefix_h = (is_last && !has_child && key !== "is_item") ? h_line : `${h_line}/${key}`;
          let child_prefix_t = is_last ? `${prefix_t}    ` : `${prefix_t} |   `;

          if (has_child)             
            traverse(value, duplicate, child_prefix_h, hil, child_prefix_t);
        });
      }
    }
  }
};

// note ────￫ Sync <#C678FF>
let Sync = {
  // *−−−⊣ Sync.array ⊢−−− // <#69D204>
  /**
   * @param {*} arr1 
   * @param {*} arr2
   * @param {string} [sync_type="JOIN"] 
   */
  array(arr1, arr2, sync_type="JOIN") {
    let synced = [];
    
    if (sync_type === "LEFT") synced = arr1;
    else if (sync_type === "RIGHT") synced = arr2;
    else if (sync_type === "JOIN") synced = [...new Set([...arr1, ...arr2])];
  
    return synced;
  }
};

// note ────￫ Date_Time <#C678FF>
let Date_Time = {
  // *−−−⊣ format ⊢−−− // <#69D204>
  /** 
   * @param {*} date 
   */
  format(date) {
    let year = date.getFullYear();               
    let month = String(date.getMonth() + 1).padStart(2, '0');  // january is 0
    let day = String(date.getDate()).padStart(2, '0');
    
    let hours = String(date.getHours()).padStart(2, '0');
    let minutes = String(date.getMinutes()).padStart(2, '0');
    let seconds = String(date.getSeconds()).padStart(2, '0');
    
    return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
  },
  // *−−−⊣  Date_Time.toMins ⊢−−− // <#69D204>
  /** @param {number} time
   * @return {number} milliseconds to minutes */
  toMins: (time) => time / (1000 * 60),
  // *−−−⊣  Date_Time.toHrs ⊢−−− // <#69D204>
  /** @param {number} time
   * @return {number} milliseconds to hours */
  toHrs: (time) => time / (1000 * 60 * 60),
  // *−−−⊣  compare ⊢−−− // <#69D204>
  /** @param {any} start
  * @param {any} end
  * @return {number} */
  compare(start, end=new Date()) {
    return Math.abs(start - end);
  }
};
/** Date_Time */
let dt = Date_Time;

// fixme−−−⊣	getCombinations ⊢−−− // <orangered>
/** <font size=1>―――――――――――――――――――――――――――――――――――――――――――――――――――――――――<br>
 * get all variations to fill an input number of slots from a pool of items with varying counts. Order does not matter.<br><b><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#5BAE98">
 * @param {Object<string, number>} pool </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>Object<string, number></i></font> } — <i>the pool of itwms and their respective counts</i><b><font color="#5BAE98">
 * @param {number} slots </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>number</i></font> } — <i>the number 9f slots to fill</i><br><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#FFAC18">
 
 </i></font>*/
function getCombinations(pool, slots) {
  let results = [];
  let items = Object.entries(pool);

  /** <font size=1>―――――――――――――――――――――――――――――――――――――――――――――――――――――――――<br>
   * description<br><b><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#5BAE98">
   * @param {number} start_index </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>number</i></font> } — <i>description</i><b><font color="#5BAE98">
   * @param {*[]} current </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>*[]</i></font> } — <i>description</i><b><font color="#5BAE98">
   * @param {Object} current_counts </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>number[]</i></font> } — <i>description</i><br><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#FFAC18">
   
   </i></font>*/
  function backtrack(start_index, current, current_counts) {
    // init - all slots filled
    if (current.length === slots) {
      results.push([...current]);
      return;
    }

    // loop thru pool items from current index (ignore order)
    for (let i = start_index; i < items.length; i++) {
      let [item, max_count] = items[i];
      let used_count = current_counts[item] || 0;

      // if not over item count, add it to current
      if (used_count < max_count) {
        current.push(item);
        current_counts[item] = used_count + 1;

        // recursive call - pass i as start_index so item can be reused if under max count
        backtrack(i, current, current_counts);

        // 
        current.pop();
        current_counts[item] = used_count;
      }
    }
  }

  backtrack(0, [], {});
  return results;
}