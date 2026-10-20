/* global lib */

// !𝄛𝄛𝄛𝄛𝄛𝄛 MEMENTO 𝄛𝄛𝄛𝄛𝄛𝄛 // <red>



/** @type Library */
let libr = lib();
/** @type Entry */
let ent = entry();
let uie = ui();

// note ────￫ Ui <#C678FF>
/*let  Ui = {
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
    let { named, unnamed } = pua(args, defaults);
    
    let dlg = dialog().title(named.title);
    
    dlg = (val(named.txt)) && dlg.text(named.text);
    dlg = (val(named.view)) && dlg.view(named.view);
    dlg = dlg
      .positiveButton(named.pos_txt, named.pos)
      .negativeButton(named.neg_txt, named.neg);
    
    return dlg.show();
  },
  // *−−−⊣  layout ⊢−−− // <#69D204>
  layout(...args) {
    let { named, unnamed } = pua(args, {h: false});
    let output = uie.layout([unnamed]);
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
};*/

// note ────￫ Lib <#C678FF>
let Lib = {
  // *−−−⊣ Lib.get ⊢−−− // <#69D204>
  /** <font size=1>―――――――――――――――――――――――――――――――――――――――――――――――――――――――――
   * get a library by name or id<br><b><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#5BAE98">
   * @param {object[]} args </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>object[]</i></font> } — <i>enter either id or name</i><b><font color="#D5BAEE">
   * @param {?string} [args[].name=null] </font></b><font color="#EDDEAA">✧</font> — { <font color="#FFB6D3"><i>?string</i></font> } [&nbsp;<font color="#75F4FF">null</font>&nbsp;] — <i>name of library</i><b><font color="#D5BAEE">
   * @param {?string} [args[].id=null] </font></b><font color="#EDDEAA">✧</font> — { <font color="#FFB6D3"><i>?string</i></font> } [&nbsp;<font color="#75F4FF">null</font>&nbsp;] — <i>id of library</i><font color="#696C75" size=1><br>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#FFAC18">
   * @return {?Library} </font></b>{ <font color="#FFB6D3"><i>Library|null</i></font> } <i>returns library if found</i></font>*/
  get(...args) {
    /** default values
     * @type {{name?:?string, id?:?string}} */
    let defaults = { name: null, id: null };
    /** @type {{name?:?string, id?:?string}} */
    let { name, id } = pna(args, defaults);

    if (name) {
      try { return libByName(name); }
      catch (error) { return nb.err(`error accessing library ${name}`, line(), { return_val:null, error:error} ); }
    }
    else if (id) {
      try { return libById(id); }
      catch (error) { return nb.err(`error accessing library ${id}`, line(), { return_val:null, error:error }); }
    }
    else return nb.err(`no valid input given for Lib.get`, line(), { return_val:null })
  },
  // *−−−⊣ Lib.entries ⊢−−− // <#69D204>
  /** <font size=1>―――――――――――――――――――――――――――――――――――――――――――――――――――――――――
   * get an array of entry objects in a library<br><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#5BAE98">
   * @param {Library} [library=libr] </font></b><font color="#EDDEAA">✧</font> — { <font color="#FFB6D3"><i>Library</i></font> } [&nbsp;<font color="#75F4FF">libr</font>&nbsp;] ― <i>the library to get all entries from</i><b><font color="#5BAE98"></b></font><font color="#696C75" size=1><br>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#FFAC18">
   * @return {Entry[]} </font></b>{ <font color="#FFB6D3"><i>Entry[]</i></font> } <i> ― array of entries</i></font>*/
  entries(library=libr) {    
    try { return library.entries(); }
    catch (error) { return nb.err(`Cannot access library "${library}" entries.`, line(), { return_val:[], error:error }); }
  },
  // *−−−⊣ Lib.lastEntry ⊢−−− // <#69D204>
  /** <font size=1>―――――――――――――――――――――――――――――――――――――――――――――――――――――――――
   * gets the most recently created entry from a specified library<br><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#5BAE98">
   * @param {Library} library=libr </font></b><font color="#EDDEAA">✧</font> — { <font color="#FFB6D3"><i>Library</i></font> } [&nbsp;<font color="#75F4FF">libr</font>&nbsp;] — <i>the library to access</i><font color="#696C75" size=1><br>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#FFAC18">
   * @return {?Entry} </font></b>{ <font color="#FFB6D3"><i>?Entry</i></font> } <i>returns the most recently created entry</i></font>*/
  lastEntry(library=libr) {
    try { return library.lastEntry(); }
    catch (error) { return nb.err(`Cannot access library "${library.name}" lastEntry.`, line(), { return_val:null, error:error }); }
  },
  // *−−−⊣ Lib.fields ⊢−−− // <#69D204>
  /** <font size=1>―――――――――――――――――――――――――――――――――――――――――――――――――――――――――
   * get all fields in a library<br><b><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#5BAE98">
   * @param {Library} [library=libr] </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>Library</i></font> } [&nbsp;<font color="#75F4FF">libr</font>&nbsp;] — <i>the library to access</i><br><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#FFAC18">
   * @return {string[]} </font></b>{ <font color="#FFB6D3"><i>string[]</i></font> } <i>returns an array of field mames, or an empty array if there are none</i></font>*/
  fields(library=libr) {    
    try { return library.fields(); }
    catch (error) { return nb.err(`Cannot access library "${library.name}" fields.`, line(), { return_val:[], error:error }); }
  },
  // *−−−⊣ Lib.getEntry ⊢−−− // <#69D204>
  /** <font size=1>―――――――――――――――――――――――――――――――――――――――――――――――――――――――――
   * get a library entry<br><b><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#5BAE98">
   * @param {Object[]} args </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>Object[]</i></font> } — <i>optional parameters</i><b><font color="#D5BAEE">
   * @param {?string} [args[].id=null] </font></b><font color="#EDDEAA">✧</font> — { <font color="#FFB6D3"><i>?string</i></font> } [&nbsp;<font color="#75F4FF">null</font>&nbsp;] — <i>entry id</i><b><font color="#D5BAEE">
   * @param {?string} [args[].name=null] </font></b><font color="#EDDEAA">✧</font> — { <font color="#FFB6D3"><i>?string</i></font> } [&nbsp;<font color="#75F4FF">null</font>&nbsp;] — <i>entry name</i><b><font color="#D5BAEE">
   * @param {Library} [args[].library=libr] </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>Library</i></font> } [&nbsp;<font color="#75F4FF">libr</font>&nbsp;] — <i>library to access</i><font color="#696C75" size=1><br>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#FFAC18">
   * @return {?Entry} </font></b>{ <font color="#FFB6D3"><i>?Entry</i></font> } <i>returns entry if found, else null</i></font>*/
  getEntry(...args) {
    /** @type {{id?:?string, name?:?string, library:Library}} */
    let defaults = { id: null, name: null, library: libr }
    /** @type {{id?:?string, name?:?string, library:Library}} */    
    let { id, name, library } = pna(args, defaults);

    if (id) {
      try { return library.findById(id); }
      catch (error) { return nb.err(`Error getting entry id ${id} from library "${library.name}"`, line(), { error:error }); }
    }
    else if (name) {
      try { return library.findByKey(name); }
      catch (error) { return nb.err(`Error getting entry name ${name} from library "${library.name}"`, line(), { error:error }); }
    }
    else { return nb.err("No parameters entered.", line()) }
  },
  // *−−−⊣ Lib.find ⊢−−− // <#69D204>
  /** <font size=1>search a Library for a string term
   * ⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯<b><font color="#6BC6FF">
   * @param {string} query </font></b><font color="#EDDEAA">✦</font> — <i>term to search for</i><b><font color="#6BC6FF">
   * @param {Object[]} args </font></b><font color="#EDDEAA">✧</font> — { <font color="#FFB6D3"><i>Object[]</i></font> } — <i>optional parameters</i><b><font color="#D5BAEE">
   * @param {?string} [args[].exclude_id=null] </font></b><font color="#EDDEAA">✧</font> — { <font color="#FFB6D3"><i>?string</i></font> } [&nbsp;<font color="#75F4FF">null</font>&nbsp;] — <i>an id to exclude feom the search</i><b><font color="#D5BAEE">
   * @param {Library} [args[].library=libr] </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>Library</i></font> } [&nbsp;<font color="#75F4FF">libr</font>&nbsp;] — <i>the library to access</i><font color="#696C75"><br>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#FFAC18">
   * @return {Entry[]} </font></b><i>array of entries that contain the search query</i></font>*/
  find(query, ...args) {
    let defaults = { exclude_id: null, library: libr };
    let { exclude_id, library } = pna(args, defaults);
    
    try {
      /** @type Entry[] */
      let q = library.find(query).filter(Boolean);
      
      if (exclude_id) return q.filter(match => match.id !== exclude_id); 
      else return q;
    }
    catch (error) { return nb.err(`Error querying library "${library.name}" for "${query}".`, line(), { return_val:[], error:error }); }
  },
  // *−−−⊣  Lib.getFullTree ⊢−−− // <#69D204>
  /**
   * @param {string} tree_field_name 
   * @param {Library} [library=libr] 
   */
  getFullTree(tree_field_name, library=libr) {   
    let es = this.entries(library);
    let tree_arrays = [];

    // loop thru entries
    es.forEach(e => {
      let trees = f.get(tree_field_name, e);
      /** @type string[] */
      let ts = [];

      if (trees.includes(" ")) ts = trees.split(" ");
      
      ts.forEach(t => tree_arrays.push(t.split("/")));
    });
    return Arr.getTrie(tree_arrays.filter(Boolean));
  }
}

let ents = Lib.entries();
let last = Lib.lastEntry();
/** @type string[] */
let field_names = Lib.fields();

// note ────￫ TypeMD <#C678FF>
let TypeMD = {
  // *−−−⊣ TypeMD.get ⊢−−− // <#69D204>
  /** <font size=1>
   *  ⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯
   * @param {any} value <i>field value to type</i>
   * @param {string} field_name<i>field name of input value</i>
   * @return {string} <i>type of input value as a string<br> —≻ string: color, link, password, email, phone<br>—≻ number: rating<br>—≻ array: file, tag, hierarchy, entry, string, embedded object, list</i></font>
   */
  get(value, field_name) {
    if (!val(field_name)) return nb.err(`invalid field name ${field_name}`, line(), {return_val:undefined});
    
    let type = Type.get(value);

    // return based on value type
    if (Type.isPrimitive(type)) {
      if (type === "string") {
        if (field_name.includes("color") && REGEX.hex6.test(value)) { return "color"; }
        else if (field_name.includes("link") && (value.startsWith("http:") || value.startsWith("www."))) { return "link"; }
        else if (field_name.includes("password")) { return "password"; }
        else if (field_name.includes("email") && value.includes("@")) { return "email"; }
        else if (field_name.includes("phone")) { return "phone"; }
        else return type;
      }
      else if (type === "number") {
        if (field_name.includes("rating") || field_name.includes("scale")) return "rating";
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
        default: return nb.err(`update TypeMD.field for type ${subtype}`, line(), { return_val:subtype });
      }  
    }
    else if (type === "jsusers") return "user";
    else if (type === "jsgeolocation") return "location";
    else if (type === "jscontact") return "contact";
    else return type;
  },
  // *−−−⊣ TypeMD.getSub ⊢−−− // <#69D204>
  /** <font size=1>   * ⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯
   * @param {*} value any field value
   * @param {string} field_name optional field name, recommended for more accurate typing
   * @returns {string|null} type of the input field value's subvalue, if it exists </font>*/
  getSub(value, field_name) {
    // get type of first item in the list that is valid
    if (Type.isArray(value)) {
      let subval = value.find((sv) => val(sv) );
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
      else return nb.err(`update TypeMD.field for type ${subtype}`, line(), { return_val:subtype });
    }
    else return null;
  },
  // *−−−⊣ TypeMD.field ⊢−−− // <#69D204>
  /** <font size=1>―――――――――――――――――――――――――――――――――――――――――――――――――――――――――
   * get the type of a library field (disregards empty values)
   * <font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#5BAE98">
   * @param {string} field_name </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>string</i></font> } — <i>the name of the field to get type from</i><b><font color="#5BAE98">
   * @param {Library} [library=libr] </font></b><font color="#EDDEAA">✧</font> — { <font color="#FFB6D3"><i>Library</i></font> } [&nbsp;<font color="#75F4FF">libr</font>&nbsp;] — <i>the library that contains the field with name specified previously</i><font color="#696C75" size=1><br>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#FFAC18">
   * @return {string} </font></b>{ <font color="#FFB6D3"><i>string</i></font> } <i>the type of the library field</i></font>*/
  field(field_name, library=libr) {
    // get first entry with a valid value for the input field
    let e = Lib.entries(library).find(entry => 
      val(f.get(field_name, entry)));
    let fld = f.get(field_name, e);
    return this.get(fld, field_name);
  },
  // *−−−⊣  TypeMD.check ⊢−−− // <#69D204>
  check() {
    let cfo = {};
    let old_fields = f.get("fields_types_control", control);
    //let changelog = f.get("changelog", control);
    let field_updates = []
    //let changelog_updates = "";

    // parse current existing fields
    field_names.filter(fn => !fn.includes("header") && !fn.includes("control") && fn !== "changelog")
      .forEach(fn => {
        let fld = f.get(fn, control);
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
    old_fields.forEach(
      /** @param {object} old_field */
      old_field => {
        let n = old_field.name;
        let eofs = [ "type", "type_md", "sub", "value" ];
     
        if (Object.hasOwn(cfo, n)) {
          eofs.forEach(eof => {
            if (old_field[eof] !== cfo[n][eof]) {
              (eof !== "value") && nb.err(`mfer updated ${eof} of field ${n} from ${old_field[eof]} to ${cfo[n][eof]}, good luck!`, line());
              old_field[eof] = cfo[n][eof];
            }
          });
          val(old_field) && field_updates.push(old_field);
        }
        else nb.err(`mfer updated types and field ${n} no longer exists`, line());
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

    val(field_updates) && Ent.set("fields_types_control", field_updates, control);
  }
}

// note ────￫ Ent <#C678FF>
let Ent = {
  // *−−−⊣ Ent.field ⊢−−− // <#69D204>
  /** Entry functions that work with a specific field(s) */
  field: {
    // *−−−⊣ Ent.field.get ⊢−−− // <#69D204>
    /** <font size=1>―――――――――――――――――――――――――――――――――――――――――――――――――――――――――
     * gets an entry field with a given input fieldname<br>→ if the field is a scriptablelist, returns a real array
     * <font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#5BAE98">
     * @param {string} field_name </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>string</i></font> } — <i>the field name to access</i><b><font color="#5BAE98">
     * @param {Entry} entry </font></b><font color="#EDDEAA">✧</font> — { <font color="#FFB6D3"><i>Entry</i></font> } [&nbsp;<font color="#75F4FF">ent</font>&nbsp;] — <i>the entry to access</i><br><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#FFAC18">
     * @return {any} </font></b>{ <font color="#FFB6D3"><i>any</i></font> } <i>the field value</i></font>*/
    get(field_name, entry=ent) {      
      try {
        let fld = entry.field(field_name);
  
        if (Type.get(fld) === "scriptablelist") {
          //if (Type.get(fld[0]) === "entry") return fld;
          //else 
          return Array.from(fld);
        }
        else return fld;
      }
      catch (error) { return nb.err(`Error accessing entry "${entry}" field "${field_name}".`, line(), { return_val:[], error:error }); }
    },
    // *−−−⊣ Ent.field.join ⊢−−− // <#69D204>
    /** <font size=1>―――――――――――――――――――――――――――――――――――――――――――――――――――――――――
     * concat a field of any type into a single string value. entries concat by name.<br><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#5BAE98">
     * @param {string} fn </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>string</i></font> } — <i>the input field</i><b><font color="#5BAE98">
     * @param {string} delim </font></b><font color="#EDDEAA">✧</font> — { <font color="#FFB6D3"><i>string</i></font> } [&nbsp;<font color="#75F4FF">" | "</font>&nbsp;] — <i>the delimiter to use when joining elements</i><br><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#FFAC18">
     * @return {string} </font></b>{ <font color="#FFB6D3"><i>string</i></font> } <i>the joined string</i></font>*/
    join(fn, delim=" ⎪ ", entry=ent) {
      if (!val(fn)) { return nb.err(`invalid field ${fn}`,line()); }
      
      let full = [];
      /** @type Entry[] */
      let fld = f.get(fn, entry);
      let type = TypeMD.get(fld, fn);

      if (type === "string")
        full = [fld];
      else if (type === "linked_entries")
        fld.forEach(fd => full.push(fd.name));
      else if (Type.isArray(type))
        fld.forEach(fd => full.push(fd));
      else
        nb.err(`update Ent.field.join for type ${type}`, line());

      return (val(full)) 
        ? full.filter(Boolean).join(delim)
        : nb.err(`invalid full`,line());
    },
    // *−−−⊣  Ent.field.subJoin ⊢−−− // <#69D204>
    /** <font size=1>―――――――――――――――――――――――――――――――――――――――――――――――――――――――――
     * description<br><b><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#5BAE98">
     * @param {string} main </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>*</i></font> } — <i>description</i><b><font color="#5BAE98">
     * @param {string} sub </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>string</i></font> } — <i>description</i><br><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#FFAC18">
     * @return {string} </font></b>{ <font color="#FFB6D3"><i>string</i></font> } <i>description</i></font>*/
    subJoin(main, sub) {
      let n;
      
      if (val(main)) {
        main = f.join(main);
      
        if (val(main)) {
          if (val(sub)) {
            sub = f.join(sub);
            
            if (val(sub)) n = `${main} (${sub})`;
            else n = nb.err("Error joining sub.", line(), { return_val:"" });
          }
          else n = nb.trace("Invalid sub.", line(), { return_val:main });
        }
        else n = nb.err("Error joining main.", line(), { return_val:"" });
      }
      else n = nb.err("Invalid main.", line(), { return_val:"" });
     
      if (val(n)) return n
      else return "";
    },
    // *−−−⊣  Ent.field.clear ⊢−−− // <#69D204>
   /* clear() {
      let choice_box = Ui.choice(0, field_names );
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
    },*/
    // *−−−⊣ Ent.field.valIsUnique ⊢−−− // <#69D204>
    /** <font size=1>―――――――――――――――――――――――――――――――――――――――――――――――――――――――――
     * description<br><b><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#5BAE98">
     * @param {*} value </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>*</i></font> } — <i>description</i><b><font color="#5BAE98">
     * @param {string} [field_name] </font></b><font color="#EDDEAA">✧</font> — { <font color="#FFB6D3"><i>string</i></font> } — <i>description</i><b><font color="#5BAE98">
     * @param {Entry} [entry=ent] </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>Entry</i></font> } [&nbsp;<font color="#75F4FF">ent</font>&nbsp;] — <i>the entry to access</i><b><font color="#5BAE98">
     * @param {Library} [library=libr] </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>Library</i></font> } [&nbsp;<font color="#75F4FF">libr</font>&nbsp;] — <i>the library to access</i><br><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#FFAC18">
     * @return {boolean} </font></b>{ <font color="#FFB6D3"><i>boolean</i></font> } <i>description</i></font>*/
    valIsUnique(value, field_name="name", entry=ent, library=libr) {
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
    // *−−−⊣ Ent.link.to ⊢−−− // <#69D204>
    to(library=libr, entry=ent) {
      try {
        return library.linksTo(entry);
      }
      catch(error) {
        return nb.err(`error finding entries in library that link to input entry`,line(), { return_val:[], error:error });
      }
    },
    // *−−−⊣ Ent.link.names ⊢−−− // <#69D204>
    /** <font size=1>―――――――――――――――――――――――――――――――――――――――――――――――――――――――――
     * description<br><b><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#5BAE98">
     * @param {Entry[]} link_field </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>Entry[]</i></font> } — <i>description</i><br><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#FFAC18">
     * @return {string[]} </font></b>{ <font color="#FFB6D3"><i>string[]</i></font> } <i>description</i></font>*/
    names(link_field) {
      if (!val(link_field)) { return nb.err(`invalid link_field ${link_field}`, line(), { return_val:[] }) };
      return link_field.map(link => link.name);
    },
    // *−−−⊣ Ent.link.sub ⊢−−− // <#69D204>
    /** get a linked entry list's subfield
     * @param {string} link_fn the name of the linked field that contains a subfield
     * @param {string} sub_fn 
     * @param {Entry} [entry=ent] 
     */
    sub(link_fn, sub_fn, entry=ent) {
      /** @type Entry[] */
      let link_field = f.get(link_fn, entry);
    
      if (val(link_field))
        return link_field.map(link => f.get(sub_fn, link));
      else
        return nb.err(`invalid linked field ${link_fn}`, line());
    },
    // *−−−⊣ Ent.link.getAttr ⊢−−− // <#69D204>
    // get attrs of a linked entry
    /**
     * @param {string} attr_name 
     * @param {Entry} linked_ent 
     */
    getAttr(attr_name, linked_ent) {
      try { return linked_ent.attr(attr_name); }
      catch (error) { nb.err(`Error extracting attrs from entry ${linked_ent.name}`, line(), { error:error }); }
    },     
    // *−−−⊣ Ent.link.sync ⊢−−− // <#69D204>
    /** <font size=1>―――――――――――――――――――――――――――――――――――――――――――――――――――――――――
     * syncs a specified field in a given entry with entries in a specified linked entries field<br><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#5BAE98">
     * @param {string} linked_fn </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>string</i></font> } — <i>name of the linked entries field</i><b><font color="#5BAE98">
     * @param {string} sync_fn </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>string</i></font> } — <i>name of the field tonsync</i><b><font color="#5BAE98">
     * @param {"JOIN" | "RIGHT" | "LEFT"} sync_type </font></b><font color="#EDDEAA">✧</font> — { <font color="#FFB6D3"><i>enum</i></font> } 《&nbsp;[&nbsp;<font color="#75F4FF">"JOIN"</font>&nbsp;] | <font color="#FEC85B">"RIGHT"</font> | <font color="#FEC85B">LEFT</font>&nbsp;》— <i>the join method</i><b><font color="#5BAE98">
     * @param {Object[]} args </font></b><font color="#EDDEAA">✧</font> — { <font color="#FFB6D3"><i>Object[]</i></font> } — <i>optional parameters</i><b><font color="#D5BAEE">
     * @param {string} [args[].str] </font></b><font color="#EDDEAA">✧</font> — { <font color="#FFB6D3"><i>string</i></font> } [&nbsp;<font color="#75F4FF">","</font>&nbsp;] — <i>the delimiter</i><b><font color="#D5BAEE">
     * @param {Entry} [args[].entry=ent] </font></b><font color="#EDDEAA">✧</font> — { <font color="#FFB6D3"><i>Entry</i></font> } [&nbsp;<font color="#75F4FF">ent</font>&nbsp;] — <i>entry to access</i><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#FFAC18">
     * @return {void} </font></b>{ <font color="#c1b6ff"><i>void</i></font> }</font>*/
   /* sync(linked_fn, sync_fn, sync_type="JOIN", ...args) {
      let defaults = { str_delim: ",",  entry: ent };
      let { str_delim, entry } = pna(args, defaults);
      
      let type_sync_fld = TypeMD.field(sync_fn);
      /** @type Entry[] */
     /* let linked_es = f.get(linked_fn, entry);
      let main_sync_val = f.get(sync_fn, entry);

      linked_es.forEach(linked_e => {
        let linked_sync_val = f.get(sync_fn, linked_e);
        let sync;
        
        switch (sync_type) {
          case "JOIN": 
            if (Type.isArray(type_sync_fld)) {
              sync = [...main_sync_val, ...linked_sync_val]
            }
            else if (type_sync_fld === "string") {
              sync = main_sync_val + str_delim + linked_sync_val;
            }
           // else if (type_sync_fld === )
          case "LEFT": 
            sync = main_sync_val; 
            // update changelog
            break;
          case "RIGHT": 
            sync = linked_sync_val;
            // update changelog
            break;
          default: nb.err(`unknown sync_type ${sync_type}`, line(), {return_val:new Set ([])});
        }
      });
    }*/
  },
  // *−−−⊣ Ent.set ⊢−−− // <#69D204>
  /** <font size=1>―――――――――――――――――――――――――――――――――――――――――――――――――――――――――
   * set an entry field to a specified value<br><b><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#5BAE98">
   * @param {string} field_name </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>string</i></font> } — <i>the name of the field to set</i><b><font color="#5BAE98">
   * @param {*} value </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>*</i></font> } — <i>the value to set the field to</i><b><font color="#5BAE98">
   * @param {Entry} [entry=ent] </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>Entry</i></font> } [&nbsp;<font color="#75F4FF">ent</font>&nbsp;] — <i>the entry to access</i><br><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#FFAC18">
   * @return {void} </font></b>{ <font color="#c1b6ff"><i>void</i></font> }</font>*/
  set(field_name, value, entry=ent) {    
    try { entry.set(field_name, value); }
    catch (error) { nb.err(`Failed to set entry field ${field_name} to ${value}`, line(), { error:error }); }
  },
  // *−−−⊣  Ent.differentiateNames ⊢−−− // <#69D204>
/** <font size=1>―――――――――――――――――――――――――――――――――――――――――――――――――――――――――
 * (re)names an entry based on uniqueness and related values<br>→ include desired spacing in delims<br>→ called on a specific entry
  <br><b><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#5BAE98">
 * @param {string} main_fn </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>string</i></font> } — <i>the name of the main entry field to base name update on</i><b><font color="#5BAE98">
 * @param {string} diff_fn </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>string</i></font> } — <i>field to use when adding to main name to differentiate between identical values</i><b><font color="#5BAE98">
 * @param {string} name_fn </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>string</i></font> } — <i>the name of the field to use when setting the updated name</i><b><font color="#5BAE98">
 * @param {Object[]} args </font></b><font color="#EDDEAA">✧</font> — { <font color="#FFB6D3"><i>Object[]</i></font> } — <i>optional parameters</i><b><font color="#D5BAEE">
 * @param {Entry} [args[].entry=ent] </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>Entry</i></font> } [&nbsp;<font color="#75F4FF">ent</font>&nbsp;] — <i>entry to access</i><b><font color="#D5BAEE">
 * @param {string} [args[].main_delim] </font></b><font color="#EDDEAA">✧</font> — { <font color="#FFB6D3"><i>string</i></font> } [&nbsp;<font color="#75F4FF">" | "</font>&nbsp;] — <i>the delimiter to use when joining the main field items</i><b><font color="#D5BAEE">
 * @param {string[]} [args[].diff_delims] </font></b><font color="#EDDEAA">✧</font> — { <font color="#FFB6D3"><i>string[]</i></font> } [&nbsp;<font color="#75F4FF">[" (", ")"]</font>&nbsp;] — <i>the two delimiters to place on either end of the differentiation field<br>→ include spacing between main and diff here</i><b><font color="#D5BAEE">
 * @param {string[]} [args[].diff_only_delims] </font></b><font color="#EDDEAA">✧</font> — { <font color="#FFB6D3"><i>string[]</i></font> } [&nbsp;<font color="#75F4FF">["",""]</font>&nbsp;] — <i>the delimiters to use when main does not exist and only diff is displayed</i><b><font color="#D5BAEE">
 * @param {string} [args[].generic_name] </font></b><font color="#EDDEAA">✧</font> — { <font color="#FFB6D3"><i>string</i></font> } [&nbsp;<font color="#75F4FF">"generic"</font>&nbsp;] — <i>the term to add when either main or diff is missing</i><br><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#FFAC18">
 * @return {void} </font></b>{ <font color="#c1b6ff"><i>void</i></font> }</font>*/
  differentiateNames(main_fn, diff_fn, name_fn, ...args) {
    let defaults = {
      entry: ent,
      main_delim: " | ",
      diff_delims: [" (", ")"],
      diff_only_delims: ["", ""],
      generic_name: "generic"
    };
    /** @type {{entry:Entry, library:Library, main_delim:string, diff_delims:string[], diff_only_delims:string[], generic_name:string }}*/
    let { entry, main_delim, diff_delims, diff_only_delims, generic_name } = pna(args, defaults);   
    
    let main = f.get(main_fn, entry);
    let diff = f.get(diff_fn, entry);
    let old_n = f.get(name_fn, entry);
    let n = main;
    //let type = TypeMD.get(main, main_fn);
  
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
          Ent.set(name_fn, old_ps, old_duplicates[0]);
      }
      else nb.trace(`Name ${main} is unique`, line(), {toggle:0})
  
      // find current duplicates
      let matches = Lib
        .find(n, {exclude_id: entry.id})
        .filter(match => match.name === n);
    
      // update current duplicate name && main name
      if (matches.length === 1) {
        // update duplicate
        let dup_diff = f.join(f.get(diff_fn, matches[0]), " | ");      
        let dup_n = (val(dup_diff))
          ? Arr.join([main, dd0, dup_diff, dd1])
          : nb.err("Invalid duplicate diff name", line(), { return_val:"" });
    
        Ent.set(name_fn, dup_n, matches[0]);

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
        nb.err("Error finding duplicates.", line());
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
let f = Ent.field;

let Control = {
  /** @return {Library} */
  get lib() {
    let cl = Lib.get({id: "Tk1TVUIwLTsqKU5KVDtnYVpwKWs"});
    if (cl) return cl;
    else return nb.err("error accessing control library", line(), { return_val:null });
  },
  /** @return {Entry} */
  get entry() { 
    let ce = Lib.getEntry({id:"TWRTbHZPSzs8Km91Y3JzViV3ISg", library:this.lib});
    if (ce) return ce;
    else return nb.err("error accessing control entry", line(), { return_val:null });
  }
};
let control = Control.entry;

// note ────￫ changelog <#C678FF>
/* let changelog = {
  update(entry=ent) {
    let old_chl = f.get("changelog", entry);
    let time = `<font style=${Colors.getHex("iconaquadark")}>${now()}</font>`;
  }
};*/