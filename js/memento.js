// !𝄛𝄛𝄛𝄛𝄛𝄛 MEMENTO 𝄛𝄛𝄛𝄛𝄛𝄛 // <red>



/** @type Library */
let libr = lib();
/** @type Entry */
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
  dialog(...args) {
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
  layout(...args) {
    let { n, uns } = pua(args, {h: false});
    let output = uie.layout([uns]);
    return (h) ? output.horizontal() : output;
  },
  // *−−−⊣  Ui.text ⊢−−− // <#69D204>
  text(text="", font) {
    let output = uie.text(text);
    return (val(font)) ? output.font(font) : output;
  },
  // *−−−⊣  Ui.edit ⊢−−− // <#69D204>
  edit(text="", font) {
    let output = uie.edit(text);
    return (val(font)) ? output.font(font) : output;  
  },
  // *−−−⊣  Ui.choice ⊢−−− // <#69D204>
  choice(i=0, choices=[], change=null) {
    let output = uie.choiceBox(i, choices);
    return (change) ? output.onChange(change) : output;
  }
};

// note ────￫ Lib <#C678FF>
let Lib = {
  // *−−−⊣ Lib.get ⊢−−− // <#69D204>
  /** <font size=1>get a library by name or id
   * ⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯<style>.jsdoc { width: 105%; border-collapse: collapse; }.jsdoc tr { border-bottom: 1px solid #ffffff11; }.jsdoc tr:last-child td { padding-top: 6px; padding-bottom: 6px;}.jsdoc tr:nth-last-child(2) td { padding-bottom: 4px }.jsdoc td { padding: 4px 6px; }.jsdoc td:first-child { border-top: hidden; padding: 0px 0px; }
   * .jsdoc td:first-child { width: 3% ; }.jsdoc td:nth-child(2) { width: 20% ; }.jsdoc td:nth-child(3) { width: 25% ; }.jsdoc td:nth-child(4) { width: 25% ; }</style>
   * <table class="jsdoc">
   * <tr style="background-color: #00FFD511; border-bottom: hidden; border-top: hidden; "><td></td><td rowspan=2 style="color: #E2A8FF">return ≻</font></td><td> { <font color="#00C7B0">Library</font> }</td><td><font color="#75F4FF"></font><td></td></td></td></tr>
   * <tr style="background-color: #00FFD511; border-bottom: hidden; border-top: hidden; "><td></td><td colspan=3>returns a library object</td></tr>
   * </table>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯<i>
   * @return {Library} returns a library object</i></font>*/
  get(...args) {
    let defaults = { name: null, id: null };
    let { name, id } = pna(args, defaults);

    if (val(name)) {
      try { return libByName(name); }
      catch (error) { return nb.err(`error accessing library ${name}`, line(), { error:error} ); }
    }
    else if (val(id)) {
      try { return libById(id); }
      catch (error) { return nb.err(`error accessing library ${id}`, line(), { error:error }); }
    }
    else return nb.err(`no valid input given for Lib.get`, line())
  },
  // *−−−⊣ Lib.entries ⊢−−− // <#69D204>
  entries(library=libr) {    
    try { return library.entries(); }
    catch (error) { return nb.err(`Cannot access library "${library}" entries.`, line(), [], error); }
  },
  // *−−−⊣ Lib.lastEntry ⊢−−− // <#69D204>
  lastEntry(library=libr) {
    try { return library.lastEntry(); }
    catch (error) { return nb.err(`Cannot access library "${library.name}" lastEntry.`, line(), { error:error }); }
  },
  // *−−−⊣ Lib.fields ⊢−−− // <#69D204>
  fields(library=libr) {    
    try { return library.fields(); }
    catch (error) { return nb.err(`Cannot access library "${library.name}" fields.`, line(), { error:error }); }
  },
  // *−−−⊣ Lib.getEntry ⊢−−− // <#69D204>
  getEntry(...args) {
    let defaults = { id: null, name: null, library: libr }
    let { id, name, library } = pna(args, defaults);

    if (id) {
      try { return library.findById(id); }
      catch (error) { return nb.err(`Error getting entry id ${id} from library "${library.name}"`, line(), { error:error }); }
    }
    else if (name) {
      try { return library.findByKey(name); }
      catch (error) { return nb.err(`Error getting entry name ${name} from library "${library.name}"`, line(), { error:error }); }
    }
    else return nb.err("No parameters entered.", line())
  },
  // *−−−⊣ Lib.find ⊢−−− // <#69D204>
  find(query, ...args) {
    let defaults = { exclude_id: null, library: libr };
    let { exclude_id, library } = pna(args, defaults);
    
    try {
      let q = library.find(query).filter(Boolean);
      
      if (exclude_id) return q.filter(match => match.id !== exclude_id);
      else return q;
    }
    catch (error) { return nb.err(`Error querying library "${library.name}" for "${query}".`, line(), { error:error }); }
  },
  // *−−−⊣  Lib.getFullTree ⊢−−− // <#69D204>
  getFullTree(tree_field_name, library=libr) {   
    let es = this.entries(library);
    let tree_arrays = [];

    // loop thru entries
    es.forEach(e => {
      let ts = f.get(tree_field_name, e, library);

      // loop thru trees and get tree array
      ts.forEach(t => tree_arrays.push(t.split("/")));
    });
    return Arr.getTrie(tree_arrays.filter(Boolean));
  }
}

let ents = Lib.entries();
let last = Lib.lastEntry();
let field_names = Lib.fields();
let f_control = Lib.getEntry({id:"TWRTbHZPSzs8Km91Y3JzViV3ISg", library:Lib.get({id: "Tk1TVUIwLTsqKU5KVDtnYVpwKWs"})})

// note ────￫ TypeMD <#C678FF>
let TypeMD = {
  // *−−−⊣ TypeMD.get ⊢−−− // <#69D204>
  /** <font size=1>
   * <font color="#47B9FF"><b>value</b></font>&emsp;&emsp;&emsp;&emsp;
   *   {<font color="#F9A76C">any</font>}&emsp;&emsp;&#8198;
   *   field value to type<br>
   * <font color="#cb5563">[</font><font color="#47B9FF"><b>field_name</b></font><font color="#cb5563">]</font>&#8198;
   *   {<font color="#FFDE70">string</font>}&ensp;
   *   optional field name of value value
       <br>&#8198;&nbsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;for specific typing<br>
   * <font color="#E2A8FF"><b>return ≻</b></font>&emsp;&emsp;&emsp14;&hairsp;
       {<font color="#FFDE70">string</font>}&ensp;
       optional field name of value value
       <br>&#8198;&nbsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;for specific typing<br>
   *  ⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯
   * @param {any} value <i>field value to type</i>
   * @param {any} [field_name] <i>field name of input value</i>
   * @return {string} <i>type of input value as a string</i></font>
   */
  get(value, field_name) {
    if (!val(field_name)) return nb.err(`invalid field name ${field_name}`, line(), {return_val:undefined});
    
    let type = Type.get(value);

    // return based on value type
    if (Type.isPrimitive(type)) {
      if (type === "string") {
        if (field_name.includes("color") && REGEX.hex6.test(value)) return "color";
        else if (field_name.includes("link") && (value.startsWith("http:") || value.startsWith("www."))) return "link";
        else if (field_name.includes("password")) return "password";
        else if (field_name.includes("email") && value.includes("@")) return "email";
        else if (field_name.includes("phone")) return "phone";
        else return type;
      }
      else if (type === number) {
        if (field_name.includes("rating") || field_name.includes("scale")) return rating;
        else return type;
      }
      else return type;
    }
    else if (Type.isArray(type)) {
      let subtype = this.getSub(value, field_name);

      switch (subtype) {
        case "file": return "files";
        case "tag": return "tags";
        case "hierarchy": return "hierarchies";
        case "string": return "string_array";
        case "entry": return "linked_entries";
        case "embedded_object": return "embedded_objects";
        case "list_item": return "list";
        default: return nb.err(`update TypeMD.field for type ${subtype}`, line(), subtype);
      }  
    }
    else if (type === jsusers) return "user";
    else if (type === jsgeolocation) return "location";
    else if (type === jscontact) return "contact";
    else return type;
  },
  // *−−−⊣ TypeMD.getSub ⊢−−− // <#69D204>
  /** <font size=1><style> .jsdoc { width: 105%; border-collapse: collapse; }.jsdoc tr { border-bottom: 1px solid #ffffff11; }.jsdoc tr:last-child td { padding-top: 6px; padding-bottom: 6px;}.jsdoc tr:nth-last-child(2) td { padding-bottom: 4px }.jsdoc td { padding: 2px 6px; }.jsdoc td:first-child { border-top: hidden; padding: 0px 0px; }
   * .jsdoc td:nth-child(2) { color: #47B9FF; font-weight: bold; width: 22%; }
   * .jsdoc td:nth-child(3) { width: 26%; }
   * .jsdoc td:nth-child(4) { color: #75F4FF; width: 8% }</style>
   * <table class="jsdoc">
   * <tr><td></td><td>value</td><td>{<font color="#F9A76C">any</font>}</td><td></td><td>any field value</td></tr>
   * <tr><td>*</td><td>field_name</td><td>{<font color="#FFDE70">string</font>}</td><td></td><td>optional field name, recommended for more accurate typing</td></tr>
   * <tr style="background-color: #FFDE7011; border-bottom: hidden; border-top: hidden; "><td></td><td><font color="#E2A8FF">return ≻</font></td><td>{<font color="#FFDE70">string</font>|null}</td><td></td><td>type of the input field value's subvalue, if it exists</td></tr></table>
   * ⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯
   * @param {*} value any field value
   * @param {string} field_name optional field name, recommended for more accurate typing
   * @returns {string|null} type of the input field value's subvalue, if it exists </font>*/
  getSub(value, field_name) {
    if (Type.isArray(Type.get(value))) {
      // get type of first item in the list that is valid
      let subval = value.find(sub_value => val(sub_value));
      let subtype = Type.get(subval);
  
      if (subtype === "string") {
        if (subval.includes("file:///")) return "file";
        else if (field_name.includes("tag")) return "tag";
        else if (field_name.includes("tree")) return "hierarchy";
        else return subtype;
      }
      else if (subtype === "object") return "embedded_object";
      else if (subtype === "jslistitem") return "list_item";
      else if (Type.isUDN(subtype) || subtype === "entry") return subtype;
      else return nb.err(`update TypeMD.field for type ${subtype}`, line(), subtype);
    }
    else return null;
  },
  // *−−−⊣ TypeMD.field ⊢−−− // <#69D204>
  field(field_name, library=libr) {
    // get first entry with a valid value for the input field
    let e = Lib.entries(library).find(entry => 
      val(f.get(field_name, entry)));
    let fld = f.get(field_name, e);
    return this.get(fld);
  },
  // *−−−⊣  TypeMD.check ⊢−−− // <#69D204>
  check() {
    let cfo = {};
    let old_fields = f.get("fields_types_control", f_control);
    let changelog = f.get("changelog", f_control);
    let field_updates = []
    let changelog_updates = "";

    // parse current existing fields
    field_names.filter(fn => !fn.includes("header") && !fn.includes("control") && fn !== "changelog")
      .forEach(fn => {
        let fld = f.get(fn, f_control);
        let sub = this.getSub(fld, fn);
        sub = (sub === null) ? "" : sub;
      
        if (val(fld)) {
          cfo[fn] = {
            type: Type.get(fld),
            type_md: this.get(fld, fn),
            sub: sub,
            value: fld,
            json_val: Str.json(fld)
          };
        }
      });

    // loop thru all old field eos and check if the field still exists and the type is the same
    old_fields.forEach(old_field => {
      let n = old_field.name;
      let eofs = [ "type", "type_md", "sub", "value" ];
   
      if (Object.hasOwn(cfo, n)) {
        eofs.forEach(eof => {
          if (old_field[eof] !== cfo[n][eof]) {
            (eof !== "value") && print(`mfer updated ${eof} of field ${n} from ${old_field[eof]} to ${cfo[n][eof]}, good luck!`);
            old_field[eof] = cfo[n][eof];
          }
        });
        val(old_field) && field_updates.push(old_field);
      }
      else print(`mfer updated types and field ${n} no longer exists`);
    });

    // check if all current fields exist in old
    Object.keys(cfo).forEach(cf => {
      if (!val(field_updates.find(fld => fld.name === cf))) {
        field_updates.push({
          name: cf,
          type: cfo[cf].type,
          type_md: cfo[cf].type_md,
          sub: cfo[cf].sub,
          value: cfo[cf].value,
          json_val: cfo[cf].json_val
        });
      }
    });

    val(field_updates) && Ent.set("fields_types_control", field_updates, f_control);
  }
}



// note ────￫ Ent <#C678FF>
let Ent = {
  // *−−−⊣ Ent.field ⊢−−− // <#69D204>
  /** Entry functions that work with a specific field(s) */
  field: {
    // *−−−⊣ Ent.field.get ⊢−−− // <#69D204>
    get(field_name, entry=ent) {      
      try {
        let fld = entry.field(field_name);
  
        if (Type.get(fld) === "scriptablelist")
          if (Type.get(fld[0]) === "entry")
            return fld;
          else return Array.from(fld);
        else return fld;
      }
      catch (error) { return nb.err(`Error accessing entry "${entry}" field "${field_name}".`, line(), [], error); }
    },
    // *−−−⊣ Ent.field.join ⊢−−− // <#69D204>
    join(fld, delim=" ⎪ ") {
      let full = [];

      if (val(fld)) {
        let type = TypeMD.get(fld);
  
        if (type === "string")
          full = [fld];
        else if (type === "linked_entries")
          fld.forEach(fd => full.push(fd.name))
        else if (Type.isArray(type))
          fld.forEach(fd => full.push(fd));
        else
          nb.err(`update Ent.field.join for type ${type}`, line());
      }
      
      return val(full) && full.filter(Boolean).join(delim);
    },
    // *−−−⊣  Ent.field.subJoin ⊢−−− // <#69D204>
    subJoin(main, sub) {
      let n;
      
      if (val(main)) {
        main = f.join(main);
      
        if (val(main)) {
          if (val(sub)) {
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
    clear() {
      let choice_box = Ui.choice(0, field_names, );
      let selected_field;
      
      showMainDialog();
      
      function showMainDialog() {
        let dlg = dialog()
          .title("confirm")
          .view(layout)
          .positiveButton("confirm", () => {
            // get choice box selection
            let selected_fieldname = field_names[choice_box.selected];
    
            // get the field corresponding to the selection
            selected_field = f.get(selected_fieldname);
    
            // confirmation
            showNestedDialog(selected_field);
            return true;
          })
          .negativeButton("cancel", () => { return true; })
          .show();
      }
      
      function showNestedDialog(selected_field) {
        // get selected field type
        let type = Type.get(selected_field);
        let new_val;
        
        if (TYPES.UDN.has(type)) new_val = null;
        //else if (type === scriptablelist)
        
        let nested_dialog = dialog()
          .title("confirm clear field")
          .view()
          .positiveButton("confirm", () => {
            return true;
          })
          .negativeButton("cancel", () => { showMainDialog() })
          .show();
      }
    },
    // *−−−⊣ Ent.field.valIsUnique ⊢−−− // <#69D204>
    valIsUnique(value, field_name="name", allow_udn=false, entry=ent, library=libr) {
      // search library for entries with matching term
      // filter out query entry by id
      // filter in only the entry where the desired field value is identical
      let match = val(value) && library.find(value).filter(m => 
        m.id !== entry.id && f.get(field_name, m) === value);
    
      return val(match) ? true : false;
    }
  },
  // *−−−⊣ Ent.link ⊢−−− // <#69D204>
  /** Entry functions for working with linked entry fields */
  link: {
    // *−−−⊣ Ent.link.names ⊢−−− // <#69D204>
    names: (link_field) => val(link_field) && link_field.map(link => link.name),
    // *−−−⊣ Ent.link.sub ⊢−−− // <#69D204>
    /** get a linked entry list's subfield
     * @param {string} link_field_name the name of the linked field that contains a subfield
    */
    sub(link_field_name, sub_field_name, entry=ent) {      
      let link_field = f.get(link_field_name, entry);
    
      if (val(link_field))
        return link_field.map(link => f.get(sub_field_name, link));
      else
        return nb.err(`invalid linked field ${link_field_name}`, line());
    },
    // *−−−⊣ Ent.link.getAttr ⊢−−− // <#69D204>
    // get attrs of a linked entry
    getAttr(attr_name, linked_ent) {
      try { return linked_ent.attr(attr_name); }
      catch (error) { nb.err(`Error extracting attrs from entry ${linked_ent.name}`, line(), { error:error }); }
    },     
    // *−−−⊣ Ent.link.sync ⊢−−− // <#69D204>
    /** <font size=1><style>.jsdoc { width:105%; border-collapse: collapse; }.jsdoc tr { border-bottom: 1px solid #ffffff11; }.jsdoc tr:last-child td { padding-top: 2px; padding-bottom: 2px;}.jsdoc tr:nth-last-child(2) td { padding-bottom: 2px }.jsdoc td { padding: 3px 4px; }.jsdoc td:first-child { border-top: hidden; padding: 0px 0px; width: 20px}
     * .jsdoc td:nth-child(2) { width: 360px; }
     * .jsdoc td:nth-child(3) { width:360px; font-style:italic; }
     * .jsdoc td:nth-child(4) { width:360px; }</style>
     * <table class="jsdoc">
     * <tr><td rowspan=2 style="padding-top: 5px; font-size: 20px"></td><td rowspan=2 style="color: #6BC6FF; font-weight: bold; font-size:12px">equiv_<wbr>fld_<wbr>name</td><td>{ <font color="#FFDE70">string</font> }</td><td></td></tr>
     * <tr><td colspan=3 style="width:500px border-top: 1px solid #ffffff11">name of field that contains link to equivalent entry to sync with<br>→ should be a self-linking library</td></tr>
     * <tr><td rowspan=2 style="padding-top: 5px; font-size: 20px"></td><td rowspan=2 style="color: #6BC6FF; font-weight: bold; font-size:12px">flds_<wbr>to_<wbr>sync</td><td>{ <font color="#FFDE70">string</font><font color="#8BEB47">[]</font> }</td><td>[ <font color="#75FAFF">[]</font> ]</td></tr>
     * <tr><td colspan=3 style="border-top: 1px solid #ffffff11">list of field names to keep synced between equivalent entries</td></tr>
     * <tr><td rowspan=3 style="padding-top: 5px; font-size: 20px"></td><td rowspan=3 style="color: #6BC6FF; font-weight: bold; font-size:12px">sync_<wbr>type</td><td>{ <font color="#FFDE70">string</font> }</td><td>[ <font color="#75F4FF">"JOIN"</font> ]</td></tr>
     * <tr><td colspan=3 style="border-top: 1px solid #ffffff11">| <font color="#FF99CC">"JOIN"</font> | <font color="#FF99CC">"LEFT"</font> | <font color="#FF99CC">"RIGHT"</font> |</td></tr>
     * <tr><td colspan=3 style="border-top: 1px solid #ffffff11">The method of syncing to use</td></tr>
     * <tr><td rowspan=2 style="padding-top: 5px; font-size: 20px">ᛃ</td><td rowspan=2 style=" color: #6BC6FF; font-weight: bold; font-size:12px">args</td><td>{ <font color="#92ACF6">any</font><font color="#8BEB47">[]</font> }</td><td><font color="#75F4FF"></font></td></tr>
     * <tr><td colspan=3 style="border-top: 1px solid #ffffff11">optional parameters</td></tr>
     * <tr><td></td><td rowspan=2 style=" font-weight: bold; font-size:12px">└≻ <font color="#6BC6FF">str_delim</font></td><td>{ <font color="#92ACF6">string</font> }</td><td><font color="#75F4FF">","</font></td></tr>
     * <tr><td></td><td colspan=3>optional parameters</td></tr>
     * <tr style="background-color: #F6987911; border-top: hidden; "><td></td><td rowspan=2 style="color: #E2A8FF; font-weight: bold; font-size:12px; ">return ≻</font></td><td>{ <font color="#F69879">null</font> }</td><td></td></tr>
     * <tr style="background-color: #F6987911; border-bottom: hidden; "><td></td><td colspan=3>no return</td></tr></table>
     * ⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯<b><font color="#6BC6FF">
     * @param {string} equiv_fld_name ✦</font></b><i>name of field that contains link to equivalent entry to sync with - should be a self-linking library</i>✦<b>
     * @param {string[]} flds_to_sync ✦</b><i>list of field names to keep synced between equivalent entries</i>✧ <wbr>&emsp;[&nbsp;<font color="#75F4FF">[]</font>&nbsp;]<b>
     * @param {string} sync_type ✧</b><i>the method of syncing to use</i>✧<br> —≻ [&nbsp;<font color="#75F4FF">"JOIN"</font>&nbsp;] <br> —≻《&nbsp;<font color="#FF99CC">"JOIN"</font> | <font color="#FF99CC">"LEFT"</font> | <font color="#FF99CC">"RIGHT"</font>&nbsp;》<b>
     * @param {Array<({str_delim: string, entry: Entry, unique: boolean, clean: boolean})>} args ✧</b><i>⟡ optional parameters</i>⟡<b>
     * @return {null} </b><i>no return</i></font>*/
    sync(equiv_fld_name, flds_to_sync=[], sync_type="JOIN", ...args) {
     /** let defaults = { str_delim: ",",  entry: ent, unique: true, clean: true };
      let { str_delim, entry, unique, clean } = pna(...args, defaults);
      
      /** array of equiv entries */
   /**   let equv_ents = f.get(equiv_fld_name, entry);

      flds_to_sync.forEach(sync_fld => {
        /** current fld to sync in ent */
   /**     let ent_sync_val = f.get(sync_fld, entry);
        let type_sync_fld = Type.get(ent_sync_val));

        equv_ents.forEach(equv => {
          let equv_fld_val = f.get(fld, equv);
          let sync;
          
          switch (sync_type) {
            case "JOIN": 
              if (Type.isArray(type_sync_fld)) {
                if (unique) sync = new Set([...ent_sync_val, ...equv_fld_val],filter)
              }
            case "LEFT": 
              sync = ent_sync_val; 
              // update changelog
              break;
            case "RIGHT": 
              sync = equv_fld_val;
              // update changelog
              break;
            default: nb.err(`unknown sync_type ${sync_type}`, line(), {return_val:new Set ([])});
          }
        });
      });
    }*/
  },
  // *−−−⊣ Ent.set ⊢−−− // <#69D204>
  set(field_name, value, entry=ent) {    
    try { entry.set(field_name, value); }
    catch (error) { nb.err(`Failed to set entry field ${field_name} to ${value}`, line(), { error:error }); }
  },
  // *−−−⊣  Ent.differentiateNames ⊢−−− // <#69D204>
  // include desired spacing in delims
  // called on a specific entry
  /** <font size=1> (re)names an entry based on uniqueness and related values
   * ⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯<style>.jsdoc { width: 105%; border-collapse: collapse; }.jsdoc tr { border-bottom: 1px solid #ffffff11; }.jsdoc tr:last-child td { padding-top: 6px; padding-bottom: 6px;}.jsdoc tr:nth-last-child(2) td { padding-bottom: 4px }.jsdoc td { padding: 4px 6px; }.jsdoc td:first-child { border-top: hidden; padding: 0px 0px; }
   * .jsdoc td:first-child { width: 3% ; }.jsdoc td:nth-child(2) { width: 15% ; }.jsdoc td:nth-child(3) { width: 20% ; }.jsdoc td:nth-child(4) { width: 25% ; }</style>
   * <table class="jsdoc">
   * <tr><td></td><td rowspan=2 style="width: 33%; color: #47B9FF; font-weight: bold;">main_field</td><td>{ <font color="#FFDE70">string</font> }</td><td><font color="#75F4FF">"name"</font></td><td>the name of the main entry field to base name update on</td></tr>
   * </table>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯<i>
   * @param {string} main_field the name of the main entry field to base name update on</i></font>*/
  differentiateNames(main_field, diff_field, name_field, ...args) {
    let defaults = {
      entry: ent,
      library: libr,
      main_delim: " | ",
      diff_delims: [" (", ")"],
      diff_only_delims: ["", ""],
      generic_name: "generic"
    };
    let { entry, library, main_delim, diff_delims, diff_only_delims, generic_name } = pna(args, defaults);   
    
    let main = f.get(main_field, entry);
    let diff = f.get(diff_field, entry);
    let old_n = f.get(name_field, entry);
    let n = main;
  
    main = f.join(main, main_delim);
    diff = f.join(diff, main_delim);
  
    let dd0 = diff_delims[0];
    let dd1 = diff_delims[1];
    
    if (val(main)) {
      // if new name doesn't match old, 
      if (main !== old_n) {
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
      if (matches.length === 1) {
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
    else {
      if (val(diff))
        n = [generic_name, diff_only_delims[0], diff, diff_only_delims[1]].filter(Boolean).join("");
      else
        nb.err(`Both main and diff are invalid.`, line());
    }
    // set new name
    if (val(n)) Ent.set("name", n);
  }
};
/** testing */
let f = Ent.field;

// *−−−⊣ readFile ⊢−−− // <#69D204>
function readFile(file_name) {
  try { return file(file_name).readAll(); } 
  catch (error) { return nb.err(`error: failed to read file ${f}`, line(), "", error); }
}

// note ────￫ changelog <#C678FF>
let changelog = {
  /* <div style="text-align: center;">
  <b><i><u><strike>
  <font size="6" style="color: rgb(63, 81, 181); background-color: rgb(233, 30, 99);">
  Test</font></strike></u></i></b></div> */
  update(entry=ent) {
    let old_chl = f.get("changelog", entry);
    let time = `<font style=${getHex("iconaquadark")}>${now()}</font>`;
  }
};
