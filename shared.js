/* global dialog, ui, message, log, entry, lib, libByName, libById, findByKey, findById, file, entryDefault*/
/*jslint maxerr: 50000, white: true, browser: true */
/*jshint laxbreak:true */
// @ts-nocheck


log("version 1.147");

// !𝄛𝄛𝄛𝄛𝄛𝄛 VARIABLES 𝄛𝄛𝄛𝄛𝄛𝄛 // <red>

let UD = void 0;
let UDN_TYPES = new Set(["undefined", "null"]);

let ARRAY_TYPES = new Set(["array", "string array", "scriptablelist"]);
let PRIMITIVE_TYPES = new Set(["boolean", "number", "string"]);
let MD_TYPES = new Set(["entry", "library"]);

let NO_LEN_TYPES = new Set(["boolean", "number"]);
let LEN_TYPES = new Set(["string", "array", "scriptablelist"]);
let SIZE_TYPES = new Set(["map", "set"]);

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
    
    pr.b([msg, lineno, error]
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

// note ────￫ Params <#C678FF>
let Params = {
  // *−−−⊣ Params.parseNamedArgs ⊢−−− // <#69D204>
  /**
   * call:  function n(param, ...args) 
            let params = pna(args, ['b', 'c']);
            let b = params.b !== undefined ? params.b : 1;
            let c = params.c !== undefined ? params.c : 2;
   */
  // ?────￫ pna <#4695E4>
  parseNamedArgs(args_array, param_names) 
  {
    let result = {};
    let last_arg = args_array[args_array.length - 1];
    
    // check for a plain options object
    let has_options_obj = last_arg && typeof last_arg === 'object' && last_arg.constructor === Object;
  
    // remove options object from the positional remains
    if (has_options_obj) 
      args_array.pop(); 
    
    // map parameters based on position or object key fallback
    for (let i = 0; i < param_names.length; i++) 
    {
      let name = param_names[i];
      
      if (i < args_array.length)
        result[name] = args_array[i];
      else if (has_options_obj && last_arg[name] !== undefined) 
        result[name] = last_arg[name];
      else
        result[name] = undefined;
    }
    return result;
  },
  // *−−−⊣ Params.parseUnnamedArgs ⊢−−− // <#69D204>
  // ?────￫ pua <#4695E4>
  parseUnnamedArgs(args, defaults = {})
  {
    let remains = [...args];
    let defined = {};
    
    const isObj = (val) => val && typeof val === 'object' && val.constructor === Object;
    
    // get defaults obj from end or start & remove from remains
    if (remains.length > 0 && isObj(remains[remains.length - 1]))
      defined = remains.pop();
    else if (remains.length > 0 && isObj(remains[0]))
      defined = remains.shift();
    
    return {
      unnamed: remains,
      // Merge defaults with user options (user options take priority)
      named: { ...defaults, ...defined }
    };
  },
  // *−−−⊣ Params.getDefaultArg ⊢−−− // <#69D204>
  // ?────￫ da <#4695E4>
  getDefaultArg(params, param, default_val) 
  {
  	if (params[param] !== undefined) return params[param];
    else return default_val;
  },
  // *−−−⊣ Params.getDefaultParameter ⊢−−− // <#69D204>
  // ?────￫ dp <#4695E4>
  getDefaultParameter(variable, default_val) // <#4695E4>
  {
    if (variable === undefined) return default_val; 
    else return variable;
  } 
}
let pna = Params.parseNamedArgs;
let pua = Params.parseUnnamedArgs;
let da = Params.getDefaultArg;
let dp = Params.getDefaultParameter;
/*let { parseNamedArgs: pna,
      parseUnnamedArgs: pua,
      getDefaultArg: da, 
      getDefaultParameter: dp } = Params;*/

// note ────￫ Print <#C678FF>
let Print = {
  // *−−−⊣ Print.message ⊢−−− // <#69D204>
  message(input) 
  { 
    message(input);
  },
  // *−−−⊣ Print.log ⊢−−− // <#69D204>

  log(input) 
  { 
    log(input);
  },
  // *−−−⊣ Print.both ⊢−−− // <#69D204>
  both(input)
  {
    this.message(input);
    this.log(input);
  },
  // *−−−⊣  Print.vars ⊢−−− // <#69D204>
  vars(...args)
  {
    // set defaults
    let defaults = { delim: ", " };
    let { unnamed, named } = pua(args, defaults);
    let delim = named.delim;

    if (unnamed && unnamed.length > 0)
      print(unnamed.join(delim));
  },
  // *−−−⊣  Print.json ⊢−−− // <#69D204>
  json(input, indent)
  {
    print(Str.json(input, indent));
  }
}
var print = Print.both;
let pj = Print.json;
let pr = {};
pr.m = Print.message;
pr.l = Print.log;
pr.v = Print.vars;

// fixme−−−⊣ getVariableName ⊢−−− // <orangered>
// must be called getVariableName({variable})
// ?────￫ varname // <#4695E4>
function getVariableName(variable)  
{
  try
  {
    return Object.keys(variable)[0];
  }
  catch (error)
  {
    return nb.err(`Could not retrieve variable name for ${variable}.`, line(), "", error);
  }
}
let varname = getVariableName;

// fixme−−−⊣ getLineNumber ⊢−−− // <orangered>
// ?────￫ line // <#4695E4>
function getLineNumber()  
{
  let obj = {};
  let full = [];
  
  if (Error.captureStackTrace)
    Error.captureStackTrace(obj, getLineNumber);
  else
    obj.stack = ( new Error() ).stack;
  
  if (obj.stack)
  {
    let stck = obj.stack.split("\n");

    //𖭰˻Error accessing entry "[object Entry]" field "parameter".˺𖭱𖭰[set name - update:1] → [https://raw.githubusercontent.com/razielomega/memento/main/shared1.03:633 «differentiateNames»] → [https://raw.githubusercontent.com/razielomega/memento/main/shared1.03:525 «get»]𖭱𖭰⟦ReferenceError: "UDN_TYPES" is not defined.⟧𖭱
    stck.forEach(s => 
    {
      let line = s.replace("at ", "")
                  .replace(".js", "")
                  .replace("(", "«")
                  .replace(")", "»")
                  .replace("https://raw.githubusercontent.com/razielomega/memento/main/","GITHUB - ")
                  .trim();
      if (s !== "")
        full.push(`[${line}]`);
    });

    full = full.reverse()
      .join(" → ");
    full = `𖭰${full}𖭱`;
    
    if (full)
      return full;
    else
      return nb.err(`Full "${full}" is invalid.`, line());
  }
  else
    return nb.err(`Invalid stack.`, line());
}
let line = getLineNumber; 

// note ────￫ Type <#C678FF>
let Type = {
  // *−−−⊣ Type.get ⊢−−− // <#69D204>
  get(input)
  {
    return {}.toString
      .call(input)
      .split(' ')[1]
      .split("]")[0]
      .toLowerCase();
  },
  // *−−−⊣ ᚐ᚜ Type.isPrimitive ⊢−−− // <#69D204>
  isPrimitive(type)
  {
    return PRIMITIVE_TYPES.has(type);
  },
  // *−−−⊣ ᚐ᚜ Type.isUDN ⊢−−− // <#69D204>
  isUDN(type)
  {
    return UDN_TYPES.has(type);
  },  
  // *−−−⊣ ᚐ᚜ Type.isArray ⊢−−− // <#69D204>
  isArray(type)
  {
  	return ARRAY_TYPES.has(type);
  }
};
// fixme−−−⊣ validate ⊢−−− // <orangered>
// ?────￫ val <#4695E4>
function validate(variable, ...args)
{
  // set default arguments
  let params = pna(args, ["req_len", "allow_udn"]);
  let req_len = da(params, "req_len", 0);
  let allow_udn = da(params, "allow_udn", false);
  
  let type = Type.get(variable);

  if (variable) 
  {
    let compare = (test) => 
    {
      if (test > req_len) return true 
      else return nb.trace(`variable "${variable}" exists but doesnt pass required length`);
    }
    
    switch (true) 
    {
      case NO_LEN_TYPES.has(type):
        return true;
      case type === "entry":
        return true;
      case LEN_TYPES.has(type):
        return compare(variable.length);
      case SIZE_TYPES.has(type):
        return compare(variable.size);
      case type === "object":
        return compare(variable.keys().length);
      case type === "regex":
        let source = variable.source.length;
        return compare(source);
      default:
        return nb.err(`Unknown type "${type}."`, line(), false);
    }
  }
  else if (allow_udn && (type === undefined || type === null))
    return true;
  else 
    return nb.trace(`Variable ${variable} does not exist`, line(), false);
}
let val = validate;

// note ────￫ Str <#C678FF>
let Str = {
  // *−−−⊣ Str.json ⊢−−− // <#69D204>
  json(input, indent)
  {
    indent = dp(indent, 2);
    try
    {
      if (input instanceof Set) 
        return JSON.stringify([...input], null, indent);
      else
        return JSON.stringify(input, null, indent);
    }
    catch (error)
    {
      return nb.err("JSON error", line(), "", error);
    }
  },
  // *−−−⊣ ᚐ᚜ Str.join ⊢−−− // <#69D204>
  join(delim)
  {
    let args = Array.prototype.slice.call(arguments, 1); 
    return args.join(delim);
  },
  // *−−−⊣ ᚐ᚜ Str.isEmpty ⊢−−− // <#69D204>
  isEmpty(input)
  {
    if (validate(input) && typeof input === "string")
      return !(/\S/.test(input))
    else 
      return nb.err(`invalid input ${input}`, line(), false);
  },
  // *−−−⊣ ᚐ᚜ Str.stripHTML ⊢−−− // <#69D204>
  stripHTML(content)
  {
    return content.replace(/<[^>]*>?/gm, '').trim();
  }
}


// note ────￫ Arr <#C678FF>
let Arr = {
  // *−−−⊣  Arr.flattenObject ⊢−−− // <#69D204>
  flattenObject(obj, delim, prefix)
  {    
    return Object.keys(obj).reduce((acc, k) => 
    {
      let pre = prefix ? `${prefix}${delim}` : '';
      
      // check if the value is an object, and not null or an array
      if (typeof obj[k] === 'object' && obj[k] !== null && !Array.isArray(obj[k]))
        Object.assign(acc, this.flattenObject(obj[k], delim, pre + k));
      else 
        acc[pre + k] = obj[k];
      
      return acc;
    }, {});
  },
  // *−−−⊣  Arr.join ⊢−−− // <#69D204>
  join(array, delim, clean)
  {
    delim = dp(delim, "");
    clean = dp(clean, true);
    
    if (clean)
      return array.filter(Boolean).join(delim);
    else 
      return array.join(delim);
  },
  // *−−−⊣  Arr.getTrie ⊢−−− // <#69D204>
  getTrie(arrays)
  {
    let root = {};
  
    for (let arr of arrays) 
    {
      let current = root;
  
      for (let i = 0; i < arr.length; i++) 
      {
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
  getUnique(input)
  {
    return [...new Set(input)];
  }
}

// note ────￫ Obj <#C678FF>
let Obj = {
  // *−−−⊣  Obj.filterOutNestedKey ⊢−−− // <#69D204>
  filterOutNestedKey(obj, key_to_filter)
  {
    // handle arrays: map over each item recursively
    if (Array.isArray(obj))
      return obj.map(item => this.filterOutNestedKey(item, key_to_filter));
    
    // handle objects: filter keys and recurse into values
    if (obj !== null && typeof obj === 'object') 
    {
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
  trie: {
    // *−−−⊣  Obj.trie.getHierarchy ⊢−−− // <#69D204>
    getHierarchy(obj, duplicate)
    {
      return this.parse(obj, duplicate).h_lines;
    },
    // *−−−⊣  Obj.trie.getIndexes ⊢−−− // <#69D204>
    getIndexes(obj, duplicate)
    {
      return this.parse(obj, duplicate).h_index_lines;
    },
    // *−−−⊣  Obj.trie.getTree ⊢−−− // <#69D204>
    getTree(obj, duplicate)
    {
      return this.parse(obj, duplicate).tree_lines;
    },
    // *−−−⊣  Obj.trie.format ⊢−−− // <#69D204>
    parse(obj, duplicate)
    {    
      let tree_lines = [];
      let h_lines = [];
      let h_index_lines = [];
      
      traverse(obj, duplicate);
      return { tree_lines, h_lines, h_index_lines };
    
      function traverse(current_obj, duplicate, h_line, h_index_line, prefix_t) 
      {
        duplicate = dp(duplicate, false);
        h_line = dp(h_line, "");
        h_index_line = dp(h_index_line, []);
        prefix_t = dp(prefix_t, "");
        
        let keys = Object.keys(current_obj);
    
        keys.forEach((key, index) => 
        {
         

          // copy current h_index_line and add current index;
          let hil = [...h_index_line];
          hil.push(index+1);
          h_index_lines.push(hil); // add to main index array
          
          let value = current_obj[key]; // current key value
          // get filtered child of current value
          let child_keys = Object.keys(value).filter(k => k !== 'is_item');
          
          // check if current key is an item
          print(key.is_item)
          let is_item = (value.is_item === undefined) ? false : true;
          // check if current key has a child ovject
          let has_child = (child_keys.length > 0) ? true: false;
          // check if current key is the last child object
          let is_last = (index === keys.length - 1 || (index === keys.length - 2 && keys[index+1] === "is_item")) ? true : false;
    
          let child_prefix_t = is_last ? `${prefix_t}    ` : `${prefix_t} |   `;
          // update current h_line and add to main h_line array
          let prefix_h = (is_last && !has_child) ? h_line : `${h_line}/${key}`;
          h_lines.push(`${h_line}/${key}`);
          /*/ if key is an item, push it o tree_lines with current prefix_t
          if (has_child)
          {
            if (is_item)
            {
              // extra push to repeat item
              if (duplicate)
              {
                h_index_lines.push(hil);
                tree_lines.push(`${prefix_t}├ [${key}]`);
              }
              
              if (is_last)
                tree_lines.push(`${prefix_t}└ ${key}`);
              else
                tree_lines.push(`${prefix_t}├ ${key}`);
            }
            else
            {
              if (is_last)
                tree_lines.push(`${prefix_t}└ ${key}`);
              else
                tree_lines.push(`${prefix_t}├ ${key}`);
            }
          }
          else if (is_item)
          {
            if (is_last)
              tree_lines.push(`${prefix_t}└ [${key}]`);
            else
              tree_lines.push(`${prefix_t}├ [${key}]`);        
          }*/

          if (has_child) 
          {
            if (is_last)
            {
              // extra push to repeat item
              pr.v(is_item, duplicate)
              if (is_item && duplicate)
              {
                h_lines.push(`${h_line}/${key}`);
                h_index_lines.push(hil);
                tree_lines.push(`${prefix_t}├ [${key}]`);
                print(tree_lines)
              }
              
              tree_lines.push(`${prefix_t}└ ${key}`);
            }
            else 
              tree_lines.push(`${prefix_t}├ ${key}`);           
          }
          else if (is_item)
          {
            if (is_last)
              tree_lines.push(`${prefix_t}└ [${key}]`);
            else
              tree_lines.push(`${prefix_t}├ [${key}]`);        
          }

          if (has_child)             
            traverse(value, duplicate, prefix_h, hil, child_prefix_t);
        });
      }
    }
  }
};

// !𝄛𝄛𝄛𝄛𝄛𝄛 MEMENTO 𝄛𝄛𝄛𝄛𝄛𝄛 // <red>

let libr = lib();
let ent = entry();
// let defaults = entryDefault();

// note ────￫ Lib <#C678FF>
let Lib = {
  // *−−−⊣ ᚐ᚜ Lib.get ⊢−−− // <#69D204>
  get(...args)
  {
    let params = pna(args, ["library_name", "library_id"]);
    let library_name = da(params, "library_name", null);
    let library_id = da(params, "library_id", null);

    if (validate(library_name)) 
    {
      try
      {
        return libByName(library_name);
      }
      catch (error)
      {
        return nb.err(`error accessing library ${library_name}`, line(), {error:error});
      }
    }
    else if (validate(library_id))
    {
      try
      {
        return libById(library_id);
      }
      catch (error)
      {
        return nb.err(`error accessing library ${library_id}`, line(), {error:error});
      }
    }
    else return nb.err(`no valid input given for Lib.get`, line())
  },
  // *−−−⊣ ᚐ᚜ Lib.entries ⊢−−− // <#69D204>
  entries(library) 
  {
    library = dp(library, libr);
    
    try
    {
      return library.entries();
    }
    catch(error)
    {
      return nb.err(`Cannot access library "${library}" entries.`, line(), [], error);
    }
  },
  // *−−−⊣ Lib.lastEntry ⊢−−− // <#69D204>
  lastEntry(library) 
  {
    library = dp(library, libr);
    
    try
    {
      return library.lastEntry();
    }
    catch(error)
    {
      return nb.err(`Cannot access library "${library.name}" lastEntry.`, line(), {error:error});
    }
  },
  // *−−−⊣ Lib.find ⊢−−− // <#69D204>
  find(query, ...args) 
  {
    let params = pna(args, ["exclude_id", "library"]);
    let exclude_id = da(params, "exclude_id", null);
    let library = da(params, "library", libr);
    
    try
    {
      let q = library.find(query).filter(Boolean);
      if (exclude_id)
        return q.filter(match => match.id !== exclude_id);
      else return q;
    }
    catch(error)
    {
      return nb.err(`Error querying library "${library.name}" for "${query}".`, line(), {error:error});
    }
  },
  // *−−−⊣  Lib.getFullTree ⊢−−− // <#69D204>
  getFullTree(tree_field_name, library)
  {
    library = dp(library, libr);
    
    let es = this.entries(library);
    let tree_arrays = [];

    // loop thru entries
    es.forEach(e =>
    {
      let ts = f.get(tree_field_name, e, library);

      // loop thru trees and get tree array
      ts.forEach(t => tree_arrays.push(t.split("/")));
    });
    return Arr.getTrie(tree_arrays.filter(Boolean));
  }
}

let ents = Lib.entries();
let last = Lib.lastEntry();

// note ────￫ TypeMD <#C678FF>
let TypeMD = {
  // *−−−⊣ ᚐ᚜ TypeMD.value ⊢−−− // <#69D204>
  value(input)
  {
    let type = validate(input) && Type.get(input);

    if (type === "scriptablelist") return this.sub(input);
    else return type;
  },
  // *−−−⊣ ᚐ᚜ TypeMD.field ⊢−−− // <#69D204>
  field(field_name, library)
  {
    library = dp(library, libr);
  
    let types = [];
  
    // loop thru entries
    ents.forEach(e => 
    {
      let v = e.field(field_name);
      let t = Type.get(v);

      // handle arrays 
      if (t === "scriptablelist" && validate(v))
        types.push(this.sub(v));
    });
    
    let unique_types = [... new Set(types.filter(type => !Type.isUDN(type)))];
    let ut_len = unique_types.length;
    
    if (ut_len === 1)
      return unique_types[0];
    else if (ut_len > 1)
      if (unique_types.includes("scriptablelist"))
        return unique_types.filter(ut => ut !== "scriptablelist")[0];
      else
        return nb.err(`uhoh TypeMD.field has multiple types ${json(unique_types)}`, line(), types.join());
    else if (ut_len === 0)
      return undefined;
    else
      return nb.err(`uhoh TypeMD.field length of "${unique_types}" (${unique_types.length})`, line());
  },
  // *−−−⊣ ᚐ᚜ TypeMD.sub ⊢−−− // <#69D204>
  sub(main_field)
  {
    let sub_types = [];
    
    // get type for each array value
    main_field.forEach(sub => 
      sub_types.push(Type.get(sub)));
    
    // get only unique values
    let sts = [...new Set(sub_types.filter(st => validate(st)))];

    if (sts.length === 1)
    {
      let st = sts[0];
      
      if (st === "string") return "string array";
      else if (st === "entry") return "linked entries";
      else if (st === "object") return "embedded object";
      else if (st === "jslistitem") return "list";
      else return nb.err(`update getFtype for type ${st}`, line(), st);
    }
    else if (sts.length === 0)
      return "emptyscriptablelist";
    else if (sts.length > 1)
      return nb.err(`Somehow you got multiple field subtypes ("${sts}" length "${sts.length}"`, line());
    else
      return nb.err(`Length error for subtypes ("${sts}" length "${sts.length}"`, line());
  }
};

// note ────￫ Ent <#C678FF>
let Ent = {
  // *−−−⊣ ᚐ᚜ Ent.field ⊢−−− // <#69D204>
  field: {
    // *−−−⊣ ᚑ᚜ Ent.field.get ⊢−−− // <#69D204>
    get(field_name, entry, library)
    {
      entry = dp(entry, ent);
      library = dp(library, libr);
      
      try
      {
        let fld = entry.field(field_name);
    
        if (Type.get(fld) === "scriptablelist")
          if (TypeMD.field(field_name, library) === "linked entries")
            return fld;
          else return Array.from(fld);
        else return fld;
      }
      catch(error)
      {
        return nb.err(`Error accessing entry "${entry}" field "${field_name}".`, line(), [], error);
      }
    },
    // *−−−⊣ ᚑ᚜ Ent.field.join ⊢−−− // <#69D204>
    join(fld, delim)
    {
      delim = dp(delim, " | ");

      let full = [];

      if (validate(fld))
      {
        let type = TypeMD.value(fld);
  
        if (type === "string")
          full = [fld];
        else if (type === "linked entries")
          fld.forEach(fd => full.push(fd.name))
        else if (Type.isArray(type))
          fld.forEach(fd => full.push(fd));
        else
          nb.err(`update Ent.field.join for type ${type}`, line());
      }
      
      return validate(full) && full.filter(Boolean).join(delim);
    },
    // *−−−⊣  Ent.field.subJoin ⊢−−− // <#69D204>
    subJoin(main, sub)
    {
      let n;
      
      if (val(main))
      {
        main = f.join(main);
      
        if (val(main))
        {
          if (val(sub)) 
          {
            sub = f.join(sub);
            
            if (val(sub)) n = `${main} (${sub})`;
            else n = nb.err("Error joining sub.", line(), "");
          }
          else n = nb.trace("Invalid sub.", line(), main);
        }
        else n = nb.err("Error joining main.", line(), "");
      }
      else n = nb.err("Invalid main.", line(), "");
     
      if (validate(n)) return n
      else return "";
    },
    // *−−−⊣ Ent.field.valIsUnique ⊢−−− // <#69D204>
    // 
    valIsUnique(value, field_name, entry, library, allow_udn)
    {
      field_name = dp(field_name, "name");
      entry = dp(entry, ent);
      library = dp(library, libr);
      allow_udn = dp(allow_udn, false);
      
    
      // search library for entries with matching term
      // filter out query entry by id
      // filter in only the entry where the desired field value is identical
      let match = validate(value) && library.find(value).filter(m => 
        m.id !== entry.id && this.field.get(field_name, m) === value);
    
      return validate(match) ? true : false;
    }
  },
  // *−−−⊣ Ent.link ⊢−−− // <#69D204>
  link: {
    // *−−−⊣ Ent.link.names ⊢−−− // <#69D204>
    names(lf)
    {
      return validate(lf) && lf.map(l => l.name);
    },
    // *−−−⊣ Ent.link.sub ⊢−−− // <#69D204>
    // get a linked entry list's subfield
    sub(lf_name, sf_name, entry)
    {
      entry = dp(entry, ent);
      
      let lf = this.field.get(lf_name, entry);
    
      if (validate(lf))
        return lf.map(sub => this.field.get(sf_name, sub));
      else
        return nb.err(`invalid linked field ${lf_name}`, line());
    },
    // *−−−⊣ Ent.link.attr ⊢−−− // <#69D204>
    // get attrs of a linked entry
    attr(linked_ent, attr_name)
    {
      try
      {
        return linked_ent.attr(attr_name);
      }
      catch(error)
      {
        nb.err(`Error extracting attrs from entry ${linked_ent.name}`, line(), {error:error});
      }
    }
  },
  // *−−−⊣ Ent.set ⊢−−− // <#69D204>
  set(field_name, value, entry)
  {
    entry = dp(entry, ent);
    
    try
    {
      entry.set(field_name, value);
    }
    catch (error)
    {
      nb.err(`Failed to set entry field ${field_name} to ${value}`, line(), {error:error});
    }
  },
  // *−−−⊣  Ent.differentiateNames ⊢−−− // <#69D204>
  //differentiateNames ⊢−−− // <#69D204>
  // include desired spacing in delims
  // called on a specific entry
  differentiateNames(main_field, diff_field, name_field, ...args)
  {
    let params = pna(args, ["entry", "library", "main_delim", "diff_delims", "diff_only_delims", "generic_name"]);  
    let entry = da(params, "entry", ent);
    let library = da(params, "library", libr);
    let main_delim = da(params, "main_delim", " | ");
    let diff_delims = da(params, "diff_delims", [" (", ")"]);
    let diff_only_delims = da(params, "diff_only_delims", ["", ""])
    let generic_name = da(params, "generic_name", "generic");
  
    let main = f.get(main_field, entry);
    let diff = f.get(diff_field, entry);
    let old_n = f.get(name_field, entry);
    let n = main;
  
    main = f.join(main, main_delim);
    diff = f.join(diff, main_delim);
  
    let dd0 = diff_delims[0];
    let dd1 = diff_delims[1];
    
    if (validate(main))
    {
      // if new name doesn't match old, 
      if (main !== old_n)
      {
        // find names with old parameters 
        let old_ps = old_n.split(dd0)[0];
        let old_matches = Lib.find(old_ps, {exclude_id: entry.id});
        
        // if exactly one match, rename it
        let old_duplicates = old_matches
          .filter(match => match.name.split(dd0)[0] === old_ps);
      
        if (validate(old_duplicates) && old_duplicates.length === 1)
          Ent.set(name_field, old_ps, old_duplicates[0]);
      }
      else nb.trace(`Name ${main} is unique`, line(), {toggle:0})
  
      // find current duplicates
      let matches = Lib
        .find(n, {exclude_id: entry.id})
        .filter(match => match.name === n);
    
      // update current duplicate name && main name
      if (matches.length === 1)
      {
        // update duplicate
        let dup_diff = f.join(f.get(diff_field, matches[0]), " | ");      
        let dup_n = (validate(dup_diff))
          ? Arr.join([main, dd0, dup_diff, dd1])
          : nb.err("Invalid duplicate diff name", line(), "");
    
        Ent.set(name_field, dup_n, matches[0]);

        // update main name
        if (validate(diff)) 
          n = Arr.join([main, dd0, diff, dd1]);
        else
          nb.err(`Entry name ${main} is a duplicate but diff value "${diff} is invalid.`, line());
      }
      else if (matches.length === 0)
        n = nb.trace("No duplicates found.", line(), {return_val:main, toggle:0});
      else if (matches.length > 1)
        nb.err("Error: multiple duplicates found.", line());
      else
        nb.error("Error finding duplicates.", line());
    }
    else
    {
      if (validate(diff))
        n = [generic_name, diff_only_delims[0], diff, diff_only_delims[1]].filter(Boolean).join("");
      else
        nb.err(`Both main and diff are invalid.`, line());
    }
    // set new name
    if (validate(n)) Ent.set("name", n);
  }
};
let f = Ent.field;

// *−−−⊣ readFile ⊢−−− // <#69D204>
function readFile(file_name)
{
  try 
  {
    let f = file(file_name);
    return f.readAll();
  } 
  catch (error) 
  {
    return nb.err(`error: failed to read file ${f}`, line(), "", error);
  }
}

// !𝄛𝄛𝄛𝄛𝄛𝄛 UI 𝄛𝄛𝄛𝄛𝄛𝄛 // <red>


// version 1.1

let uie = ui();
//let control = libByName("CTRL.widget").findById("Vk9pZEojMHA2O05Rd0RYaENiWjE");
//let ci = control.name;

