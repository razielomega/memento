/* global message, log, entry, lib, libByName, libById, findByKey, findById, file*/
/*jslint maxerr: 50000, white: true, browser: true */

// version 1


// !𝄛𝄛𝄛𝄛𝄛𝄛 CONSTANTS 𝄛𝄛𝄛𝄛𝄛𝄛 //

let UD = void 0;

let ARRAY_TYPES = new Set(["array", "string array", "scriptablelist"]);
let PRIMITIVE_TYPES = new Set(["boolean", "number", "string"]);
let MD_TYPES = new Set(["entry", "library"]);

let NO_LEN_TYPES = new Set(["boolean", "number"]);
let LEN_TYPES = new Set(["string", "array", "scriptablelist"]);
let SIZE_TYPES = new Set(["map", "set"]);

let UDN_TYPES = new Set(["null", "undefined"]);

// !𝄛𝄛𝄛𝄛𝄛𝄛 DEBUG 𝄛𝄛𝄛𝄛𝄛𝄛 //

// note ────￫ nb <#C678FF>
let nb = {
  tracing: false,
  // always prints error message
  // ?−−−⊣ nb.err ⊢−−− // <#4695E4>
  err(msg, lineno, ...args)
  {
    let params = pna(args, ["return_val", "error", "toggle"]);
    let return_val = da(params, "return_val", UD);
    let error = da(params, "error", "");
    let toggle = da(params, "toggle", 1);
    
    return this.parse(msg, lineno, return_val, error, toggle);
  },
  // ?−−−⊣ nb.trace ⊢−−− // <#4695E4>
  // only prints when tracing set to true
  trace(msg, lineno, ...args)
  {
    let params = pna(args, ["return_val", "error", "toggle"]);
    let return_val = da(params, "return_val", UD);
    let error = da(params, "error", "");
    let toggle = da(params, "toggle", 0);
    
    if (this.tracing && toggle === 1)
      return this.parse(msg, lineno, return_val, error);
    else
      return return_val;
  },
  // ?−−−⊣ nb.wtf ⊢−−− // <#4695E4>
  wtf(lineno, return_val)
  {
    this.err(`IDK how you got here but something went wrong`, lineno, return_val);
  },
  // ?−−−⊣ nb.printFull ⊢−−− // <#4695E4>
  printFull(msg, lineno, error)
  {
    msg = dp(msg, "");
    lineno = dp(lineno, "");
    error = dp(error, "");

    if (msg !== "")
      msg = `𖭰˻${msg}˺𖭱`;
    if (error !== "")
      error = `𖭰⟦${error}⟧𖭱`;
    
    print([msg, lineno, error]
      .filter(Boolean)
      .join(""));
  },
  // ?−−−⊣ nb.parse ⊢−−− // <#4695E4>
  parse(msg, lineno, return_val, error, toggle)
  {
    if(toggle === 1) 
      this.printFull(msg, lineno, error);
    return return_val;
  }
}

// note ────￫ Params <#C678FF>
let Params = {
  // ?−−−⊣ parseNamedArgs ⊢−−− // <#4695E4>
  /**
   * call:  function n(param, ...args) 
            let params = pna(args, ['b', 'c']);
            let b = params.b !== undefined ? params.b : 1;
            let c = params.c !== undefined ? params.c : 2;
   */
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
      else if (has_options_obj && last_arg[name] !== UD) 
        result[name] = last_arg[name];
      else
        result[name] = UD;
    }
    return result;
  },
  // ?−−−⊣ parseUnnamedArgs ⊢−−− // <#4695E4>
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
  // ?−−−⊣ getDefaultArg ⊢−−− // <#4695E4>
  getDefaultArg(params, param, default_val) 
  {
  	if (params[param] !== UD) return params[param];
    else return default_val;
  },
  // ?−−−⊣ getDefaultParameter ⊢−−− // <#4695E4>
  getDefaultParameter(variable, default_val) // <#69D204>
  {
    if (variable === UD) return default_val; 
    else return variable;
  } 
}
// *────￫ pna, pua, da, dp <#69D204>
let { parseNamedArgs: pna,
      parseUnnamedArgs: pua,
      getDefaultArg: da, 
      getDefaultParameter: dp } = Params;

// ?−−−⊣ print ⊢−−− // <#4695E4>
function print(input) 
{
  message(input);
  log(input);
}

// ?−−−⊣ getVariableName ⊢−−− // <#4695E4>
// must be called getVariableName({variable})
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
// *────￫ varname // <#69D204>
let varname = getVariableName;

// ?−−−⊣ getLineNumber ⊢−−− // <#4695E4>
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

    stck.forEach(s => 
    {
      let line = s.replace("at ", "")
                  .replace(".js", "")
                  .replace("(", "«")
                  .replace(")", "»")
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
// *────￫ line // <#69D204>
let line = getLineNumber; 

// ?−−−⊣ validate ⊢−−− // <#4695E4>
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
      else return nb.trace(`variable "${variable}" exists but doesnt pass requir3d length`);
    }
    
    switch (true) 
    {
      case NO_LEN_TYPES.has(type):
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
  else if (allow_udn && (type === UD || type === null))
    return true;
  else 
    return nb.trace(`Variable ${variable} does not exist`, line(), false);
}

// ?−−−⊣ json ⊢−−− // <#4695E4>
function json(input)
{
  try
  {
    if (input instanceof Set) 
      return JSON.stringify([...input]);
    else
      return JSON.stringify(input);
  }
  catch (error)
  {
    return nb.err("JSON error", line(), "", error);
  }
}

// note ────￫ Str <#C678FF>
let Str = {
  
  // ?−−−⊣ ᚐ᚜ Str.join ⊢−−− // <#4695E4>
  join(delim)
  {
    let args = Array.prototype.slice.call(arguments, 1); 
    return args.join(delim);
  },
  // ?−−−⊣ ᚐ᚜ Str.isEmpty ⊢−−− // <#4695E4>
  isEmpty(input)
  {
    if (validate(input) && typeof input === "string")
      return !(/\S/.test(input))
    else 
      return nb.err(`invalid input ${input}`, line(), false);
  },
  // ?−−−⊣ ᚐ᚜ Str.stripHTML ⊢−−− // <#4695E4>
  stripHTML(content)
  {
    return content.replace(/<[^>]*>?/gm, '').trim();
  }
}

// note ────￫ Type <#C678FF>
let Type = {
  // ?−−−⊣ Type.get ⊢−−− // <#4695E4>
  // Source : https://stackoverflow.com/a/28475765
  get(input)
  {
    return {}.toString
      .call(input)
      .split(' ')[1]
      .split("]")[0]//.slice(0, 1)
      .toLowerCase();
  },
  // ?−−−⊣ ᚐ᚜ Type.isPrimitive ⊢−−− // <#4695E4>
  isPrimitive(type)
  {
    return PRIMITIVE_TYPES.has(type);
  },
  // ?−−−⊣ ᚐ᚜ Type.isUDN ⊢−−− // <#4695E4>
  isUDN(type)
  {
    return UDN_TYPES.has(type);
  },  
  // ?−−−⊣ ᚐ᚜ Type.isArray ⊢−−− // <#4695E4>
  isArray(type)
  {
  	return ARRAY_TYPES.has(type);
  }
};

// !𝄛𝄛𝄛𝄛𝄛𝄛 MEMENTO 𝄛𝄛𝄛𝄛𝄛𝄛 // <red>

let libr = lib();
let ent = entry();

// note ────￫ Lib <#C678FF>
let Lib = {
  // ?−−−⊣ ᚐ᚜ Lib.get ⊢−−− // <#4695E4>
  get(...args)
  {
    let params = pna(args, ["library_name","library_id"]);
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
  // ?−−−⊣ ᚐ᚜ Lib.ents ⊢−−− // <#4695E4>
  entries(library) 
  {
    try
    {
      return library.entries();
    }
    catch(error)
    {
      return nb.err(`Cannot access library "${library}" entries.`, line(), [], error);
    }
  },
  // ?−−−⊣ ᚐ᚜ mapField ⊢−−− // <#4695E4>
  /**
   * @param {boolean} group - if the field is an array, this toggles whether to treat the array as one item when evaluating uniques
   */
  mapField(field_name, ...args)
  {
    // get defaults
    let params = pna(args, ["library", "unique", "group", "linked_field_name", "exclude"]);
    let library = da(params, "library", libr);
    let unique = da(params, "unique", false);
    let group = da(params, "group", false);
    let linked_field_name = da(params, "linked_field_name", "name");
    let exclude = da(params, "exclude", "");
    
    let es = Lib.ents(library);
    let type = TypeMD.field(field_name, library);
    let fes = [];
    let full = [];
  
    // exclude an entry from the entries array
    if (exclude !== "")
      fes = es.filter(e => e.id !== exclude);
    else
      fes = es;
  
    // map entries based on field type
    // primitive
    if (Type.isPrimitive(type))
      full = fes.map(fe => f.get(field_name, fe));
    // arrays
    else if (Type.isArray(type))
    {
      if (group)
        full = fes.map(fe => json(fe => f.get(field_name, fe)));
      else
      {
        fes.forEach(fe =>
        {
          // get desired array field value
          let array = f.get(field_name, fe);
  
          // push each individual value to full
          if (validate(array))
            array.forEach(a => validate(a) && full.push(a));
        });
      } 
    }
    else if (type === "linked entries")
    {
      fes.forEach(fe => 
      {
        let linked = f.get(field_name, fe);
  
        linked.forEach(link =>
        {
          let linked_val = f.get(linked_field_name, link);
          
          if (validate(linked_val))
          {
            let linked_type = Type.get(linked_val);
          
            if (group)
              full.push(json(linked_val));
            else
            {
              if (Type.isPrimitive(linked_type))
                full.push(linked_val);
              else if (Type.isArray(linked_type))
                linked_val.forEach(val => validate(val) && full.push(val));
              else
                nb.err(`Update linked entry field mapping for type ${linked_type}`, line());
            }
          }
          else
            nb.trace(`couldnt validate linked entry field ${linked_field_name} for entry ${link.title}`, line(), {toggle:0});
        });
      });
    }
    else
      nb.err(`update Lib.mapField for type ${type}`, line());
  
    if (unique)
      return [...new Set(full.filter(fl => !Type.isUDN(fl)))];
    else
      return full;
  }
}

let ents = Lib.entries(libr);

// note ────￫ TypeMD <#C678FF>
let TypeMD = {
  // ?−−−⊣ ᚐ᚜ TypeMD.value ⊢−−− // <#4695E4>
  value(input)
  {
    let type = validate(input) && Type.get(input);

    if (type === "scriptablelist") return this.sub(input);
    else return type;
  },
  // ?−−−⊣ ᚐ᚜ TypeMD.field ⊢−−− // <#4695E4>
  field(field_name, library)
  {
    library = dp(library, libr);
  
    let types = [];
    let es = libr.ents(library);
  
    // loop thru entries
    es.forEach(e => 
    {
      let v = f.get(field_name, e);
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
      return UD;
    else
      return nb.err(`uhoh TypeMD.field length of "${unique_types}" (${unique_types.length})`, line());
  },
  // ?−−−⊣ ᚐ᚜ TypeMD.sub ⊢−−− // <#4695E4>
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
  // ?−−−⊣ ᚐ᚜ Ent.field ⊢−−− // <#4695E4>
  field: {
    // ?−−−⊣ ᚑ᚜ Ent.field.get ⊢−−− // <#4695E4>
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
    // ?−−−⊣ ᚑ᚜ Ent.field.join ⊢−−− // <#4695E4>
    join(fld, delim)
    {
      delim = dp(delim, " | ");

      let full = [];

      if (validate(fld))
      {
        let type = TypeMD.value(fld);
  
        if (type === "string")
          full.push(fld)
        else if (type === "linked entries")
          fld.forEach(fd => full.push(fd.name))
        else if (Type.isArray(type))
          fld.forEach(fd => full.push(fd));
        else
          nb.err(`update Ent.field.join for type ${type}`, line());
      }
      
      return validate(full) && full.join(delim);
    },
    // ?−−−⊣ Ent.field.valIsUnique ⊢−−− // <#4695E4>
    valIsUnique(value, field_name, entry, library)
    {
      field_name = dp(field_name, "name");
      entry = dp(entry, ent);
      library = dp(library, libr);
    
      // search library for entries with matching term
      // filter out query entry by id
      // filter in only the entry where the desired field value is identical
      let match = library.find(value).filter(m => 
        m.id !== entry.id && this.field.get(field_name, m) === value);
    
      return validate(match) ? true : false;
    }
  },
  // ?−−−⊣ Ent.link ⊢−−− // <#4695E4>
  link: {
    // ?−−−⊣ Ent.link.names ⊢−−− // <#4695E4>
    names(lf)
    {
      return validate(lf) && lf.map(l => l.name);
    },
    // ?−−−⊣ Ent.link.sub ⊢−−− // <#4695E4>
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
    // ?−−−⊣ Ent.link.attr ⊢−−− // <#4695E4>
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
  // ?−−−⊣ Ent.set ⊢−−− // <#4695E4>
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
  // ?−−−⊣ differentiateNames ⊢−−− // <#4695E4>
  // include desired spacing in delims
  // called on a specific entry
  differentiateNames(main_field, diff_field, name_field, ...args)
  {
    let params = pna(args, ["entry", "main_delim", "diff_delims"]);
    let entry = da(params, "entry", ent);
    let main_delim = da(params, "main_delim", " | ");
    let diff_delims = da(params, "diff_delims", [" (", ")"]);
  
    if (diff_delims.length !== 2)
      if (diff_delims.length === 1)
        diff_delims.push("");
      else
        diff_delims = nb.err("invalid delims", line(), ["", ""]);
    
    let main = this.field.get(main_field, entry);
    let diff = this.field.get(diff_field, entry);
    let old_name = this.field.get(name_field, entry);
    let n;
  
    // get new name based on main type
    if (validate(main))
    {
      let type = TypeMD.value(main);
      let parseMain = (main, diff, delims) =>
      {
        if (this.field.valIsUnique(main)) return main;
        else return [main, diff_delims[0], diff, diff_delims[1]].filter(Boolean).join("");
      };

      // process main
      if (type === "linked entries")
        main = f.join(Ent.link.names(main), main_delim);
      else if (Type.isArray(type))
        main = main.join(main_delim);
      else if (!Type.isPrimitive(type))
        nb.err(`update differentiateNames for type "${type}"`, line());

      if (this.field.valIsUnique(main))
        n = main;
      else
      {
        let diff_type = TypeMD.value(diff);

      }


        
      {
  
        if (Type.isPrimitive(diff_type))
          parseMain(main, diff, diff_delims);
        else if (diff_type === "linked entries")
          parseMain(main, f.join(Ent.link.names(diff)), diff_delims)

        }
        else
           nb.err(`update differentiateNames for diff_type "${diff_type}"`, line());
      }
      else
    }
    else
      nb.err(`invalid main field "${main}"`, line());
  }
};
let {f: f} = Ent;

// ?−−−⊣ readFile ⊢−−− // <#4695E4>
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