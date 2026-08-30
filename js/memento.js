/* global Type, json, Func, Arr, pna, da, val, nb, line, dp, dialog, ui, message, log, entry, lib, libByName, libById, findByKey, findById, file, entryDefault*/
/*jslint maxerr: 50000, white: true, browser: true */
/*jshint laxbreak:true */
// @ts-nocheck



// !𝄛𝄛𝄛𝄛𝄛𝄛 MEMENTO 𝄛𝄛𝄛𝄛𝄛𝄛 // <red>

let libr = lib();
let ent = entry();
let uie = ui();

// note ────￫ Ui <#C678FF>
let  Ui = {
  // note ────￫ Ui.font <#C678FF>
  font: {
    color: "#ffffff",
    style: "regular",
    size: 14
  },
  // *−−−⊣  Ui.dialog ⊢−−− // <#69D204>
  dialog(...args)
  {
    let defaults = {
      title: "",
      txt: null,
      view: null,
      pos_txt: "confirm",
      pos: Func.true,
      neg_txt: "cancel",
      neg: Func.true
    };
    let { n, un } = pua(args, defaults);
    
    let dlg = dialog().title(n.title);
    
    dlg = (val(n.txt)) && dlg.text(n.text);
    dlg = (val(n.view)) && dlg.view(n.view);
    dlg = dlg
      .positiveButton(n.pos_txt, n.pos)
      .negativeButton(n.neg_txt, n.neg);
    return dlg.show();
  },
  // *−−−⊣  layout ⊢−−− // <#69D204>
  layout(...args)
  {
    let { n, uns } = pua(args, {h: false});
    let output = uie.layout([uns]);
    return (h) ? output.horizontal() : output;
  },
  // *−−−⊣  Ui.text ⊢−−− // <#69D204>
  text(text="", font)
  {
    let output = uie.text(text);
    return (val(font)) ? output.font(font) : output;
  },
  // *−−−⊣  Ui.edit ⊢−−− // <#69D204>
  edit(text="", font)
  {
    let output = uie.edit(text);
    return (val(font)) ? output.font(font) : output;  
  },
  // *−−−⊣  Ui.choice ⊢−−− // <#69D204>
  choice(i=0, choices=[], change=null)
  {
    let output = uie.choiceBox(i, choices);
    return (change) ? output.onChange(change) : output;
  }
};

// note ────￫ Lib <#C678FF>
let Lib = {
  // *−−−⊣ Lib.get ⊢−−− // <#69D204>
  get(...args)
  {
    let params = pna(args, ["name", "id"]);
    let name = da(params, "name", null);
    let id = da(params, "id", null);

    if (val(name)) 
    {
      try
      {
        return libByName(name);
      }
      catch (error)
      {
        return nb.err(`error accessing library ${name}`, line(), {error:error});
      }
    }
    else if (val(id))
    {
      try
      {
        return libById(id);
      }
      catch (error)
      {
        return nb.err(`error accessing library ${id}`, line(), {error:error});
      }
    }
    else return nb.err(`no valid input given for Lib.get`, line())
  },
  // *−−−⊣ Lib.entries ⊢−−− // <#69D204>
  entries(library=libr) 
  {
    //library = dp(library, libr);
    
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
  lastEntry(library=libr) 
  {
   // library = dp(library, libr);
    
    try
    {
      return library.lastEntry();
    }
    catch(error)
    {
      return nb.err(`Cannot access library "${library.name}" lastEntry.`, line(), {error:error});
    }
  },
  // *−−−⊣  fields ⊢−−− // <#69D204>
  fields(library=libr)
  {
    //library = dp(library, libr);
    
    try
    {
      return library.fields();
    }
    catch(error)
    {
      return nb.err(`Cannot access library "${library.name}" fields.`, line(), {error:error});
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
  getFullTree(tree_field_name, library=libr)
  {
   // library = dp(library, libr);
    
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
let fields = Lib.fields();

// note ────￫ TypeMD <#C678FF>
let TypeMD = {
  // *−−−⊣ ᚐ᚜ TypeMD.value ⊢−−− // <#69D204>
  value(input)
  {
    let type = val(input) && Type.get(input);

    if (type === "scriptablelist") return this.sub(input);
    else return type;
  },
  // *−−−⊣ ᚐ᚜ TypeMD.field ⊢−−− // <#69D204>
  field(field_name, library=libr)
  {
    let types = [];
  
    /* loop thru entries
    ents.forEach(e => 
    {
      let v = e.field(field_name);
      let t = Type.get(v);

      // handle arrays 
      if (t === "scriptablelist" && val(v))
        types.push(this.sub(v));
    });*/

    Lib.entries(library).find(entry =>
    {
      f.get(field_name, entry)
    })
    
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
    let sts = [...new Set(sub_types.filter(st => val(st)))];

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
    get(field_name, entry=ent)
    {
    //  entry = dp(entry, ent);
      
      try
      {
        let fld = entry.field(field_name);
    
        if (Type.get(fld) === "scriptablelist")
          if (Type.get(fld[0]) === "entry")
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
    join(fld, delim=" ⎪ ")
    {
     // delim = dp(delim, " | ");

      let full = [];

      if (val(fld))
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
      
      return val(full) && full.filter(Boolean).join(delim);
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
     
      if (val(n)) return n
      else return "";
    },
    // *−−−⊣  Ent.field.clear ⊢−−− // <#69D204>
    clear()
    {
      let choice_box = Ui.choice(0, fields, on_change);
      let selected_field;
      
      let main_pos_func = () => 
      {
        // get choice box selection
        let selected_fieldname = fields[choice_box.selected];

        // get the field corresponding to the selection
        selected_field = f.get(selected_fieldname);

        // confirmation
        showNestedDialog(selected_field);
        return true;
      }

      let nested_pos_func = (selected_field) =>
      {
        
      }
      
      showMainDialog();
      
      function showMainDialog()
      {
        let dlg = dialog()
          .title("confirm")
          .view(layout)
          .positiveButton("confirm", main_pos_func)
          .negativeButton("cancel", () => { return true; })
          .show();
      }
      
      function showNestedDialog(selected_field)
      {
        // get field type
        
        
        let nested_dialog = dialog()
          .title("confirm clear field")
          .view(layout)
          .positiveButton("confirm", nested_pos_func)
          .negativeButton("cancel", () => { showMainDialog() })
          .show();
      }
    },
    // *−−−⊣ Ent.field.valIsUnique ⊢−−− // <#69D204>
    // 
    valIsUnique(value, field_name="name", allow_udn=false, entry=ent, library=libr)
    {
      // search library for entries with matching term
      // filter out query entry by id
      // filter in only the entry where the desired field value is identical
      let match = val(value) && library.find(value).filter(m => 
        m.id !== entry.id && this.field.get(field_name, m) === value);
    
      return val(match) ? true : false;
    }
  },
  // *−−−⊣ Ent.link ⊢−−− // <#69D204>
  link: {
    // *−−−⊣ Ent.link.names ⊢−−− // <#69D204>
    names(lf)
    {
      return val(lf) && lf.map(l => l.name);
    },
    // *−−−⊣ Ent.link.sub ⊢−−− // <#69D204>
    // get a linked entry list's subfield
    sub(lf_name, sf_name, entry=ent)
    {
      //entry = dp(entry, ent);
      
      let lf = this.field.get(lf_name, entry);
    
      if (val(lf))
        return lf.map(sub => this.field.get(sf_name, sub));
      else
        return nb.err(`invalid linked field ${lf_name}`, line());
    },
    // *−−−⊣ Ent.link.getAttr ⊢−−− // <#69D204>
    // get attrs of a linked entry
    getAttr(attr_name, linked_ent)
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
  set(field_name, value, entry=ent)
  {
    //entry = dp(entry, ent);
    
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
    
    if (val(main))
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
      
        if (val(old_duplicates) && old_duplicates.length === 1)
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
        let dup_n = (val(dup_diff))
          ? Arr.join([main, dd0, dup_diff, dd1])
          : nb.err("Invalid duplicate diff name", line(), "");
    
        Ent.set(name_field, dup_n, matches[0]);

        // update main name
        if (val(diff)) 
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
      if (val(diff))
        n = [generic_name, diff_only_delims[0], diff, diff_only_delims[1]].filter(Boolean).join("");
      else
        nb.err(`Both main and diff are invalid.`, line());
    }
    // set new name
    if (val(n)) Ent.set("name", n);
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