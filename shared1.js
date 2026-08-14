/* global message, log, entry, lib, libByName, libById, findByKey, findById */
/*jslint maxerr: 50000, white: true, browser: true */

// version 1

// Wrap everything in a self-executing function
(function (global) {
    
    // Write your functions safely inside an object
    var mathUtils = {
        add: function(a, b) {
            return a + b;
        },
        multiply: function(a, b) {
            return a * b;
        }
    };



  let shared = {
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
        let params = parseArgs(args, ["return_val", "error", "toggle"]);
        let return_val = da(params, "return_val", UD);
        let error = da(params, "error", "");
        let toggle = da(params, "toggle", 1);
        
        return this.parse(msg, lineno, return_val, error, toggle);
      },
      // ?−−−⊣ nb.trace ⊢−−− // <#4695E4>
      // only prints when tracing set to true
      trace(msg, lineno, ...args)
      {
        let params = parseArgs(args, ["return_val", "error", "toggle"]);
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
        toggle === 1 && this.printFull(msg, lineno, error);
        return return_val;
      }
    }
    
    // note ────￫ Params <#C678FF>
    let Params = {
      // ?−−−⊣ parseArgs ⊢−−− // <#4695E4>
      /**
       * call:  function n(param, ...args) 
                let params = parseArgs(args, ['b', 'c']);
                let b = params.b !== undefined ? params.b : 1;
                let c = params.c !== undefined ? params.c : 2;
       */
      parseArgs(args_array, param_names) 
      {
        let result = {};
        let last_arg = args_array[args_array.length - 1];
        
        // check for a plain options object
        let has_options_obj = last_arg && typeof last_arg === 'object' && last_arg.constructor === Object;
      
        // remove options object from the positional pool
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
    // *────￫ parseArgs, da, dp <#69D204>
    let { parseArgs: parseArgs, 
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
      let params = parseArgs(args, ["req_len", "allow_udn"]);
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
      // ?−−−⊣ isPrimitive ⊢−−− // <#4695E4>
      isPrimitive(type)
      {
        return PRIMITIVE_TYPES.has(type);
      },
      // ?−−−⊣ isUDN ⊢−−− // <#4695E4>
      isUDN(type)
      {
        return UDN_TYPES.has(type);
      },  
      // ?−−−⊣ isArray ⊢−−− // <#4695E4>
      isArray(type)
      {
      	return ARRAY_TYPES.has(type);
      }
    };
    
    // !𝄛𝄛𝄛𝄛𝄛𝄛 MEMENTO 𝄛𝄛𝄛𝄛𝄛𝄛 //
    
    let libr = lib();
    
    // note ────￫ Lib <#C678FF>
    let Lib = {
      // ?−−−⊣ Lib.get ⊢−−− // <#4695E4>
      get(...args)
      {
        let params = parseArgs(args, ["library_name","library_id"]);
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
      // ?−−−⊣ Lib.ents ⊢−−− // <#4695E4>
      ents(library) 
      {
        try
        {
          return lib().entries();
        }
        catch(error)
        {
          return nb.err(`Cannot access library "${library}" entries.`, line(), [], error);
        }
      }
    }
    
    let {ents: ents} = Lib;
    let ent = entry();
    
    // note ────￫ TypeMD <#C678FF>
    let TypeMD = {
      // ?−−−⊣ TypeMD.value ⊢−−− // <#4695E4>
      value(input)
      {
        let type = validate(input) && Type.get(input);
    
        if (type === "scriptablelist") return this.sub(input);
        else return type;
      },
      // ?−−−⊣ TypeMD.field ⊢−−− // <#4695E4>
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
      // ?−−−⊣ TypeMD.sub ⊢−−− // <#4695E4>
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
      // ?−−−⊣ Ent.field ⊢−−− // <#4695E4>
      field: {
        // ?−−−⊣ Ent.field.get ⊢−−− // <#4695E4>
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
              else
                return Array.from(fld);
            else 
              return fld;
          }
          catch(error)
          {
            return nb.err(`Error accessing entry "${entry}" field "${field_name}".`, line(), [], error);
          }
        },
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
        // ?−−−⊣ Ent.link.sub ⊢−−− // <#4695E4>
        // get a linked entry list's subfield
        sub(lf_name, sf_name, entry)
        {
          entry = dp(entry, ent);
          
          let lf = this.field.get(lf_name, entry);
        
          if (validate(lf))
            return lf.map(sub => this.field.get(sf_name, sub));
          else
            return nb.err();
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
      }
    };
    let {f: f} = Ent;
    
    // ?−−−⊣ mapLibraryField ⊢−−− // <#4695E4>
    /**
     * @param {boolean} group - if the field is an array, this toggles whether to treat the array as one item when evaluating uniques
     */
    function mapLibraryField(field_name, ...args)
    {
      // get defaults
      let params = parseArgs(args, ["library", "unique", "group", "linked_field_name", "exclude"]);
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
              array.forEach(a => 
                validate(a) && full.push(a));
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
                  linked_val.forEach(val => 
                    validate(val) && full.push(val));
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
        nb.err(`update mapLibF for type ${type}`, line());
    
      if (unique)
        return [...new Set(full.filter(fl => !Type.isUDN(fl)))];
      else
        return full;
    }
    // *────￫ mapLibF <#69D204>
    let mapLibF = mapLibraryField;
    
    
    // ?−−−⊣ setEntry ⊢−−− // <#4695E4>
    /**
     * @requires log
     */
    function setEntry(field_name, value, entry)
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
    }
    
    // ?−−−⊣ differentiateNames ⊢−−− // <#4695E4>
    // include desired spacing in delims
    // called on a specific entry
    function differentiateNames(main_field, diff_field, name_field, ...args)
    {
      let params = parseArgs(args, ["entry", "main_delim", "delims"]);
      let entry = da(params, "entry", ent);
      let delims = da(params, "delims", [" (", ")"]);
    
      if (delims.length !== 2)
        if (delims.length === 1)
          delims.push("");
        else
          delims = nb.err("invalid delims", line(), ["", ""]);
      
      let main = f.get(main_field, entry);
      let diff = f.get(diff_field, entry);
      let old_name = f.get(name_field, entry);
      let n;
    
      // get new name based on main type
      if (validate(main))
      {
        let type = TypeMD.value(main);
        let parseMain = () =>
        {
          if (isUnique(main)) return main;
          else
            return [main, delims[0], diff, delims[1]].filter();
        };
        
        if (Type.isPrimitive(type))
        {
          let diff_type = TypeMD.value(diff);
    
          if (Type.isPrimitive(diff_type))
          {
            if (isUnique(main))
              n = main;
            else
              n = `${main}${delims[0]}${diff}${delims[1]}`;
          }
          else if (diff_type === "linked entries")
          {
            if (isUnique(main))
              n = main;
            else
            {
              if (diff.length === 1)
                n = `${main}${delims[0]}${diff}${delims[1]}`;
             // else if (diff.length > 1)
            }    
          }
          else
             nb.err(`update differentiateNames for diff_type "${diff_type}"`, line());
        }
        else
          nb.err(`update differentiateNames for type "${type}"`, line());
      }
      else
        nb.err(`invalid main field "${main}"`, line());
    }
    
    // ?−−−⊣ upsertField ⊢−−− // <#4695E4>
    /**
     * @requires getDefaultParam
     * @requires setEntry
     */
    function upsertField(entry, field_name, value, overwrite)
    {
      overwrite = dp(overwrite, false);
        
      entry.field(field_name) === "" || overwrite
        ? setEntry(entry, field_name, value)
        : overwrite; 
    }
    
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

  // --- CROSS-COMPATIBILITY LAYER ---
  if (typeof module !== 'undefined' && module.exports) 
  {
    // Works in Acode/Node environments that use require()
    module.exports = mathUtils;
  } 
  else 
  {
    // Works in Memento (attaches directly to Memento's global scope)
    global.mathUtils = mathUtils;
  }
})(this);
