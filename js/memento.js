
// !𝄛𝄛𝄛𝄛𝄛𝄛 MEMENTO 𝄛𝄛𝄛𝄛𝄛𝄛 // <red>

let libr = lib();
// @ts-ignore
if (Type.isUDN(libr)) print("CRITICAL: failed to access lib(). Check permissions.")

let ent = entry();
// @ts-ignore
if (Type.isUDN(ent)) print("CRITICAL: failed to access entry(). Library may have zero entries, or check permissions.")

let uie = ui();

/** @typedef fontUI
 * @property {string|null|undefined} color
 * @property {number|null|undefined} size
 * @property {string|null|undefined} style
 */
// note ────￫ Ui <#C678FF>
let  UI = {
  // *−−−⊣  Ui.text ⊢−−− // <#69D204>
  /** <font size=1>―――――――――――――――――――――――――――――――――――――――――――――――――――――――――<br>
   * memento UI text box<br><b><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#5BAE98">
   * @param {Object[]} options </font></b> { <font color="#FFB6D3"><i>Object[]</i></font> } — <i>optional parameters</i><b><font color="#D5BAEE">
   * @param {string|null|undefined} [options[].color] </font></b> { <font color="#FFB6D3"><i>color</i></font> } — <i>the font color</i><b><font color="#D5BAEE">
   * @param {number|null|undefined} [options[].size] </font></b> { <font color="#FFB6D3"><i>size</i></font> } — <i>the font size</i><b><font color="#D5BAEE">
   * @param {string|null|undefined} [options[].style] </font></b> { <font color="#FFB6D3"><i>style</i></font> } — <i>the font style</i><b><font color="#D5BAEE">
   * @param {"upper"|"lower"|"cap"} [options[].to_case] </font></b> { <font color="#FFB6D3"><i>to_case</i></font> } — <i>the font case </i><br><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#FFAC18">
   * @return {textUI} </font></b>{ <font color="#FFB6D3"><i>textUI</i></font> } <i>a textUI object </i></font>*/
  text(text="", ...options) {
    let defaults = { color:c.white, size:16, style:"", to_case:"lower" };
    let { color, size, style, to_case } = pna(options, defaults);
    
    if (to_case === "lower") text = lower(text);
    else if (to_case === "upper") text = upper(text);
    else if (to_case === "cap") text = Str.case.title(text);
    else nb.err("missing case", line());
    
    return uie.text(text).font({color, style, size})
  },
  // *−−−⊣  Ui.edit ⊢−−− // <#69D204>
    /** <font size=1>―――――――――――――――――――――――――――――――――――――――――――――――――――――――――<br>
   * memento UI edit box<br><b><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#5BAE98">
   * @param {Object[]} options </font></b> { <font color="#FFB6D3"><i>Object[]</i></font> } — <i>optional parameters</i><b><font color="#D5BAEE">
   * @param {string|null|undefined} [options[].color] </font></b> { <font color="#FFB6D3"><i>color</i></font> } — <i>the font color</i><b><font color="#D5BAEE">
   * @param {number|null|undefined} [options[].size] </font></b> { <font color="#FFB6D3"><i>size</i></font> } — <i>the font size</i><b><font color="#D5BAEE">
   * @param {string|null|undefined} [options[].style] </font></b> { <font color="#FFB6D3"><i>style</i></font> } — <i>the font style</i><b><font color="#D5BAEE">
   * @param {string|null|undefined} [options[].tag] </font></b> { <font color="#FFB6D3"><i>tag</i></font> } — <i>a tag to access later</i><br><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#FFAC18">
   * @return {editUI} </font></b>{ <font color="#FFB6D3"><i>textUI</i></font> } <i>a editUI object </i></font>*/
  edit(text="", ...options) {
    let defaults = { color:c.white, size:16, style:"", tag:null };
    let { color, size, style, tag } = pna(options, defaults);
    let output = uie.edit(text).font({color, style, size});
    return (tag) ? output.tag(tag) : output;
  },
  // *−−−⊣  Ui.choice ⊢−−− // <#69D204>
  choice(i=0, choices=[], change=null) {
    let output = uie.choiceBox(i, choices);
    //return (change) ? output.onChange(change) : output;
  },
  elements: {
    /**
     * preformatted UI element header 1
     * @param {string} text 
     * @param {Object[]} options 
     * @param {string|null|undefined} [options[].color] 
     * @param {number|null|undefined} [options[].size] 
     * @param {string|null|undefined} [options[].style]
     * @param {"upper"|"lower"|"cap"} [options[].to_case]
     * @return {textUI}
     */
    head1(text, ...options) { return UI.text(text, pna(options, { color:c.mdmain, size:24, style:"bold", to_case:"upper" })); },
    head2(text, ...options) { return UI.text(text, pna(options, { color:c.mdbluegreen, size:20, style:"bold", to_case:"upper" })); },
    desc(text, ...options) { return UI.text(text, pna(options, { color:c.mdmain, size:16, style:"bold" })); },
    edit(text, ...options) { return UI.edit(text, pna(options, { color:c.white, size:16, style:"", tag:text })); }
  },
  fixed: {
    
  },
  line: {
    textEdit(description, edit_text, ...args) {
      let defaults = {
        desc_color:c.mdmain, desc_size:16, desc_style: "bold" , desc_width:88,
        edit_color:c.white, edit_size:16, edit_style: "", edit_width:500
      };
      let { desc_color, desc_size, desc_style, desc_width, edit_color, edit_size, edit_style, edit_width } = pna(args, defaults);
      let txt = UI.text(description, desc_color, desc_size, desc_style)
        .width(desc_width);
      let edt = UI.edit(edit_text, edit_color, edit_size, edit_style)
        .tag(description)
        .width(edit_width);
      return UI.layout(txt, edt, {horiz:true});
    },
    txtEditButton() {
      
    }
  },
  /** <font size=1>―――――――――――――――――――――――――――――――――――――――――――――――――――――――――<br>
   * a container is<br>-> a part of a line that has a fixed width<br>-> contains one or more elements of varying individual width<br><b><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#5BAE98">
   
   * <br><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#FFAC18">
   
   </i></font>*/
  container(width, ...args) {
    /** @type {{named, unnamed:pagesUI|textUI|editUI|choiceBoxUI|checkBoxUI|buttonUI|imageUI}} */
    let { named, unnamed } = pua(args);
    if (width < 1) return nb.err(`width (${width}) must be greater than 0`, line());
    if (!val(unnamed)) return nb.err("At least one element is required for container", line());
    
    return uie.layout(unnamed).width(width).horizontal();
  },
  // *−−−⊣  layout ⊢−−− // <#69D204>
  layout(...args) {
    let defaults = { horiz: false };
    let { named, unnamed } = pua(args, defaults);
    let horiz = named.horiz;
    let output = uie.layout(unnamed);
    return (horiz) ? output.horizontal() : output;
  }
};
let UIe = UI.elements;

// note ────￫ Lib <#C678FF>
let Lib = {
  // *−−−⊣ Lib.get ⊢−−− // <#69D204>
  /** <font size=1>――――――――――――――――――――――――――――――――――――――――――――――――――――――――<br>
   * get a library by name or id. only input one - id takes precedence <br><b><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#5BAE98">
   * @param {object[]} args </font></b> { <font color="#FFB6D3"><i>object[]</i></font> } — <i>enter either id or name</i><b><font color="#D5BAEE">
   * @param {?string} [args[].name=null] </font></b> { <font color="#FFB6D3"><i>?string</i></font> } [&nbsp;<font color="#75F4FF">null</font>&nbsp;] — <i>name of library</i><b><font color="#D5BAEE">
   * @param {?string} [args[].id=null] </font></b> { <font color="#FFB6D3"><i>?string</i></font> } [&nbsp;<font color="#75F4FF">null</font>&nbsp;] — <i>id of library</i><font color="#696C75" size=1><br>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#FFAC18">
   * @return {?Library} </font></b>{ <font color="#FFB6D3"><i>Library|null</i></font> } <i>returns requestedlibrary if found</i></font>*/
  get(...args) {
    /** default values
     * @type {{name?:?string, id?:?string}} */
    let defaults = { name: null, id: null };
    /** @type {{name?:?string, id?:?string}} */
    let { name, id } = pna(args, defaults);

    if (id) {
      try { return libById(id); }
      catch (error) { return nb.err(`error accessing library ${id}`, line(), { return_val:null, error:error }); }
    }
    else if (name) {
      try { return libByName(name); }
      catch (error) { return nb.err(`error accessing library ${name}`, line(), { return_val:null, error:error} ); }
    }
    else return nb.err(`no valid input given for Lib.get`, line(), { return_val:null })
  },
  // *−−−⊣ Lib.getFullField ⊢−−− // <#69D204>
  /** <font size=1>―――――――――――――――――――――――――――――――――――――――――――――――――――――――――<br>
   * get all field values from the full entry list, from the input field name and library<br><b><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#5BAE98">
   * @param {string} field_name </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>string</i></font> } — <i>the field to access</i><b><font color="#5BAE98">
   * @param {Object[]} args </font></b> { <font color="#FFB6D3"><i>Object[]</i></font> } — <i>optional parameters</i><b><font color="#D5BAEE">
   * @param {boolean} [args[].unique=true] </font></b> { <font color="#FFB6D3"><i>boolean</i></font> } [&nbsp;<font color="#75F4FF">true</font>&nbsp;] — <i>toggle whether to filter the output array for duplicates</i><b><font color="#D5BAEE">
   * @param {Library} [args[].library=libr] </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>Library</i></font> } [&nbsp;<font color="#75F4FF">libr</font>&nbsp;] — <i>library to access</i><br><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#FFAC18">
   * @return {*[]} </font></b>{ <font color="#FFB6D3"><i>*[]</i></font> } <i>returns an array of field values</i></font>*/
  getFullField(field_name, ...args) {
    /** default values
     * @type {{unique:boolean, library:libr }} */
    let defaults = { unique: true, library: libr };
    /** @type {{unique:boolean, library:libr }} */
    let { unique, library } = pna(args, defaults);
    let entrs = Lib.entries(library);

    if (entrs.length < 1) return nb.err(`Warning: library ${library.name} has no entries`, line(), { return_val:[] });
    else if (unique) return Arr.getUnique(entrs.map(e => f.get(field_name, e)).filter(Boolean));
    else return entrs.map(e => f.get(field_name, e)).filter(Boolean);
  },
  // *−−−⊣ Lib.entries ⊢−−− // <#69D204>
  /** <font size=1>―――――――――――――――――――――――――――――――――――――――――――――――――――――――――<br>
   * get an array of entry objects in a library<br><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#5BAE98">
   * @param {Library} library=libr </font></b> { <font color="#FFB6D3"><i>Library</i></font> } [&nbsp;<font color="#75F4FF">libr</font>&nbsp;] ― <i>the library to get all entries from</i><b><font color="#5BAE98"></b></font><font color="#696C75" size=1><br>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#FFAC18">
   * @return {Entry[]} </font></b>{ <font color="#FFB6D3"><i>Entry[]</i></font> } <i> ― array of entries</i></font>*/
  entries(library=libr) {    
    try { return library.entries(); }
    catch (error) { return nb.err(`Cannot access library "${library}" entries.`, line(), { return_val:[], error:error }); }
  },
  // *−−−⊣ groupEntries ⊢−−− // <#69D204>
  /** <font size=1>―――――――――――――――――――――――――――――――――――――――――――――――――――――――――<br>
   * groups entries in a library by an input field in an object<br>currently only works on STRING group fields<br><b><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#5BAE98">
   * @param {string} group_fn </font></b> { <font color="#FFB6D3"><i>string</i></font> } — <i>the name of the field to group by</i><b><font color="#5BAE98">
   * @param {Library} [library=libr] </font></b> { <font color="#FFB6D3"><i>Library</i></font> } [&nbsp;<font color="#75F4FF">libr</font>&nbsp;] — <i>the library to access</i><br><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#FFAC18">
   * @return {Object.<string,Entry[]>} </font></b>{ <font color="#FFB6D3"><i>Object.<string,Entry[]></i></font> } <i>returns an object keyed on the input group field with arrays of matching entries    </i></font>*/
  groupEntries(group_fn, library=libr) {
    let type = Type.md.get(group_fn, library).gen;
    if (!Type.isPrimitive(type)) return nb.err(`Update Lib.groupEntries for gen type ${type}`, line(), { return_val:{} });

    /** @type {Object.<string,Entry[]>} */
    let grouped = {};
    
    Lib.entries(library).forEach(e => {
      let group = f.get(group_fn, e);
      let curr_group = grouped[group] ?? [];
      
      curr_group.push(e);
      grouped[group] = Array.from(curr_group);
    });
    return grouped;
  },
  // *−−−⊣ Lib.lastEntry ⊢−−− // <#69D204>
  /** <font size=1>―――――――――――――――――――――――――――――――――――――――――――――――――――――――――<br>
   * gets the most recently created entry from a specified library<br><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#5BAE98">
   * @param {Library} library=libr </font></b> { <font color="#FFB6D3"><i>Library</i></font> } [&nbsp;<font color="#75F4FF">libr</font>&nbsp;] — <i>the library to access</i><font color="#696C75" size=1><br>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#FFAC18">
   * @return {?Entry} </font></b>{ <font color="#FFB6D3"><i>?Entry</i></font> } <i>returns the most recently created entry</i></font>*/
  lastEntry(library=libr) {
    try { return library.lastEntry(); }
    catch (error) { return nb.err(`Cannot access library "${library.name}" lastEntry.`, line(), { return_val:null, error:error }); }
  },
  // *−−−⊣ Lib.fields ⊢−−− // <#69D204>
  /** <font size=1>―――――――――――――――――――――――――――――――――――――――――――――――――――――――――<br>
   * get all fields in a library<br><b><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#5BAE98">
   * @param {Library} [library=libr] </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>Library</i></font> } [&nbsp;<font color="#75F4FF">libr</font>&nbsp;] — <i>the library to access</i><br><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#FFAC18">
   * @return {string[]} </font></b>{ <font color="#FFB6D3"><i>string[]</i></font> } <i>returns an array of field mames, or an empty array if there are none</i></font>*/
  fields(library=libr) {    
    try { return library.fields(); }
    catch (error) { return nb.err(`Cannot access library "${library.name}" fields.`, line(), { return_val:[], error:error }); }
  },
  toCase: {
    /** <font size=1>―――――――――――――――――――――――――――――――――――――――――――――――――――――――――<br>
     * updates a field in a library to lowercase<br><b><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#5BAE98">
     * @param {string} field_name </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>string</i></font> } — <i>the field to uodatw</i><b><font color="#5BAE98">
     * @param {Library} [library=libr] </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>Library</i></font> } [&nbsp;<font color="#75F4FF">libr</font>&nbsp;] — <i>the library to access</i><b><font color="#5BAE98">
     * @param {string?} [new_path=null] </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>string</i></font> } [&nbsp;<font color="#75F4FF">null</font>&nbsp;] — <i>if modifying a tree field, a new seperate field must be created to copy updated values into, because memento doesnt differentiate case when comparing item values in existing tree list of items.. The old field can then be deleted.</i><br><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#FFAC18">
     * @return {void} </font></b>{ <font color="#FFB6D3"><i>void</i></font> } <i>no return</i></font>*/
    lower(field_name, library=libr, new_path=null) {
      let count = 0;
      let entrs = Lib.entries(library);
      
      entrs && entrs.forEach(e => {
        let fld = f.get(field_name, e);
        let type = Type.get(fld);

        if (type === "string") {
          Ent.set(field_name, fld.toLowerCase(), e);
          return;
        }
        else if (Type.isArray(fld)) {
          let mdtype = Type.md.get(field_name, library);
          let output = [];
          
          if (mdtype.gen === "string array") {
            output = fld.map(
              /** @param {string} f */
              f => f.toLowerCase()
            );
            if (mdtype.main === "hierarchy" || new_path) {
              if (new_path) Ent.set(new_path, output.join(), e);
              else nb.err("missing new path for hierarchy", line());
              return;
            }
          }
          else if (mdtype.gen === "list array") {
            output = fld.map(
              /** @param {{value:string, checked:boolean}} f */
              f => {
                return { value: f.value.toLowerCase(), checked: f.checked }
              });
          }
          Ent.set(field_name, output.join(), e);
        }
        count++;
      });
      // @ts-ignore
      print(`updated ${count} entries to lower case`);
    }
  },
  // *−−−⊣ Lib.getEntry ⊢−−− // <#69D204>
  /** <font size=1>―――――――――――――――――――――――――――――――――――――――――――――――――――――――――<br>
   * get a library entry<br><b><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#5BAE98">
   * @param {Object[]} args </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>Object[]</i></font> } — <i>optional parameters</i><b><font color="#D5BAEE">
   * @param {?string} [args[].id=null] </font></b> { <font color="#FFB6D3"><i>?string</i></font> } [&nbsp;<font color="#75F4FF">null</font>&nbsp;] — <i>entry id</i><b><font color="#D5BAEE">
   * @param {?string} [args[].name=null] </font></b> { <font color="#FFB6D3"><i>?string</i></font> } [&nbsp;<font color="#75F4FF">null</font>&nbsp;] — <i>entry name</i><b><font color="#D5BAEE">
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
   * @param {Object[]} args </font></b> { <font color="#FFB6D3"><i>Object[]</i></font> } — <i>optional parameters</i><b><font color="#D5BAEE">
   * @param {string} [args[].exclude_id=null] </font></b> { <font color="#FFB6D3"><i>?string</i></font> } [&nbsp;<font color="#75F4FF">null</font>&nbsp;] — <i>an id to exclude from the search</i><b><font color="#D5BAEE">
   * @param {string} [args[].field_name=null] </font></b> { <font color="#FFB6D3"><i>?string</i></font> } [&nbsp;<font color="#75F4FF">null</font>&nbsp;] — <i>a specific field in the library to search</i><b><font color="#D5BAEE">
   * @param {Library} [args[].library=libr] </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>Library</i></font> } [&nbsp;<font color="#75F4FF">libr</font>&nbsp;] — <i>the library to access</i><font color="#696C75"><br>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#FFAC18">
   * @return {Entry[]} </font></b><i>array of entries that contain the search query</i></font>*/
  find(query, ...args) {
    let defaults = { exclude_id: null, field_name: null, library: libr };
    /** @type {{exclude_id?:string, field_name?:string, library:Library}} */
    let { exclude_id, field_name, library } = pna(args, defaults);
    let q = [];
    
    if (field_name) {
      ents.forEach(e => { 
        if (f.get(field_name, e) === query) q.push(e);
      });
    }
    else {
      try { q = library.find(query).filter(Boolean); }
      catch (error) { nb.err(`Error querying library "${library.name}" for "${query}".`, line(), { error:error }); }
    }
    
    if (exclude_id) return q.filter(match => match.id !== exclude_id); 
    else return q;
  },
  /**
   * syncs fields between entries
   * types:
   *   one master, fills all matches -- check for mismatches
   *   no master
   *     pool values -> fill all matches
   *     one value -> fill all matches -- check for mismatch
   */
  syncFields(...args) {
    let defaults = { 
      match_fn:"", match_fn_src:"", match_fn_tgt:"",
      sync_fn:"", sync_fn_src:"", sync_fn_tgt:"",
      lib_src:libr, lib_tgt:libr
    };
    let { match_fn, match_fn_src, match_fn_tgt, sync_fn, sync_fn_src, sync_fn_tgt, lib_src, lib_tgt } = pna(args, defaults);

    if (match_fn !== "") {
      match_fn_src = match_fn;
      match_fn_tgt = match_fn;
    }
    if (sync_fn !== "") {
      sync_fn_src = sync_fn;
      sync_fn_tgt = sync_fn;
    }
    if (match_fn_src === "") return nb.err("Missing match source field name", line());
    if (match_fn_tgt === "") return nb.err("Missing match target field name", line());
    if (sync_fn_src === "") return nb.err("Missing sync source field name", line());
    if (sync_fn_tgt === "") return nb.err("Missing sync target field name", line());
    let in_lib = (lib_src.id === lib_tgt.id) ? true : false;

    // create matching entries dictionaries
    let group_src = Lib.groupEntries(match_fn_src, lib_src);
    let group_tgt = (in_lib) && Lib.groupEntries(match_fn_tgt, lib_tgt);

    // currently working for a single string expected sync value - check for mismatch, no master entry
    Object.keys(group_src).forEach(key => {
      let src_matches = group_src[key];
      if (!val(src_matches)) return;
      
      let sync = "";

      // get sync value for group
      // more than one group match
      if (src_matches.length > 1) {
        // source and target library are the same
        if (in_lib) {
          // loop thru matches
          src_matches.forEach(match => {
            let sync_val = f.get(sync_fn_src, match);
            if (!val(sync_val)) return;

            // expecting one sync value
            if (sync === "") sync = sync_val;
            else if (sync !== sync_val) nb.err(`Mismatched sync_vals ${sync} and ${sync_val} for entry ${match.name}`, line());
            else return;
          });
          
          // update entry sync fields to sync value
          src_matches.forEach(match => Ent.set(sync_fn_tgt, sync, match));
        }
        else nb.err("time to update Lib.syncFields for different libraries", line());
      }
    });
  },
  /** <font size=1>―――――――――――――――――――――――――――――――――――――――――――――――――――――――――<br>
   * clears a field in every entry in a library<br><b><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#5BAE98">
   * @param {string} field_name </font></b> { <font color="#FFB6D3"><i>string</i></font> } — <i>the field to clear</i><b><font color="#5BAE98">
   * @param {Library} [library=libr] </font></b> { <font color="#FFB6D3"><i>Library</i></font> } [&nbsp;<font color="#75F4FF">libr</font>&nbsp;] — <i>the library to access</i></font>*/
  clearField(field_name, library=libr) {
    let type = Type.md.get(field_name, library).gen;
    if (!type || type === undefined) return;
    
    if (Type.isPrimitive(type)) ents.forEach(e => Ent.set(field_name, "", e));
    else if (type.includes("array")) ents.forEach(e => Ent.set(field_name, [], e));
    else nb.err(`Update Lib.clearField for type ${type}`, line());
  },
  linkRoots() {
    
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

let libs = {
  games: { 
    coc: {
      creatures: Lib.get({ id:"RzIqd0NOIVBYY08oMiVsRmJKeHQ" }),
      skills: Lib.get({ id:"WGJza2JAamtHQSo2TVhibEsrYzk" })
    }
  },
  amz: {
    cat_ids: Lib.get({ id:"QFpDQzcxbFshJkwzeSFPQjJjQGU" }),
    h0: Lib.get({ id:"RVgqUSlTa0NScipYWm5PSUhFZ1M" }),
    h1: Lib.get({ id:"WU5HaEM3LXlUeFBhOUFrQ2ZxbyM" })
  }
};

// note ────￫ Ent <#C678FF>
let Ent = {
  // *−−−⊣ Ent.lastMod ⊢−−− // <#69D204>
  // ?────￫ lm <#4695E4>
  lastModified(entry=ent) {
    try {
      let last_mod = entry.lastModifiedTime;
      
      if (last_mod) return last_mod.getTime();
      else return nb.err("Failed to access lastModifiedTime", line());
    }
    catch(error) {
      return nb.err("Failed to access lastModifiedTime", line(), { error:error });
    }
  },
  // *−−−⊣ Ent.field ⊢−−− // <#69D204>
  /** Entry functions that work with a specific field(s) */
  field: {
    // *−−−⊣ Ent.field.get ⊢−−− // <#69D204>
    // ?────￫ f.get <#4695E4>
    /** <font size=1>―――――――――――――――――――――――――――――――――――――――――――――――――――――――――<br>
     * gets an entry field with a given input fieldname<br>→ if the field is a scriptablelist, returns a real array<br><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#5BAE98">
     * @param {string} field_name </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>string</i></font> } — <i>the field name to access</i><b><font color="#5BAE98">
     * @param {Entry} [entry=ent] </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>Entry</i></font> } [&nbsp;<font color="#75F4FF">ent</font>&nbsp;] — <i>the entry to access</i><b><font color="#5BAE98">
     * @param {boolean} [fix=true] </font></b> { <font color="#FFB6D3"><i>boolean</i></font> } [&nbsp;<font color="#75F4FF">true</font>&nbsp;] — <i>toggle to manually turn off array scriptablelist fixing</i><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#FFAC18">
     * @return {any} </font></b>{ <font color="#FFB6D3"><i>any</i></font> } <i>the field value</i></font>*/
    get(field_name, entry=ent, fix=true) {      
      try {
        let fld = entry.field(field_name);
  
        if (Type.get(fld) === "scriptablelist" && fix === true) {
          // @ts-ignore
          if (Type.get(fld[0]) === "entry") return fld;//print("Caution: converting a scriptablelist of entries to a true array. Certain actions may not work.")
          
          return Array.from(fld);
        }
        else return fld;
      }
      catch (error) { return nb.err(`Error accessing entry "${entry}" field "${field_name}".`, line(), { return_val:[], error:error }); }
    },
    // *−−−⊣ Ent.field.join ⊢−−− // <#69D204>
    /** <font size=1>―――――――――――――――――――――――――――――――――――――――――――――――――――――――――<br>
     * concat a field of any type into a single string value. entries concat by name.<br><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#5BAE98">
     * @param {string} fn </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>string</i></font> } — <i>the input field</i><b><font color="#5BAE98">
     * @param {string} delim </font></b> { <font color="#FFB6D3"><i>string</i></font> } [&nbsp;<font color="#75F4FF">" | "</font>&nbsp;] — <i>the delimiter to use when joining elements</i><br><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#FFAC18">
     * @return {string} </font></b>{ <font color="#FFB6D3"><i>string</i></font> } <i>the joined string</i></font>*/
    join(fn, delim=" ⎪ ", entry=ent) {
      if (!val(fn)) { return nb.err(`invalid field ${fn}`,line()); }
      
      let full = [];
      /** @type Entry[] */
      let fld = f.get(fn, entry);
      let type = Type.md.get(fn).main;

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
    /** <font size=1>―――――――――――――――――――――――――――――――――――――――――――――――――――――――――<br>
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
    /** <font size=1>―――――――――――――――――――――――――――――――――――――――――――――――――――――――――<br>
     * description<br><b><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#5BAE98">
     * @param {*} value </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>*</i></font> } — <i>description</i><b><font color="#5BAE98">
     * @param {string} [field_name] </font></b> { <font color="#FFB6D3"><i>string</i></font> } — <i>description</i><b><font color="#5BAE98">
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
    to(entry=ent, library=libr) {
      try {
        return library.linksTo(entry);
      }
      catch(error) {
        return nb.err(`error finding entries in library that link to input entry`,line(), { return_val:[], error:error });
      }
    },
    // *−−−⊣ Ent.link.names ⊢−−− // <#69D204>
    /** <font size=1>―――――――――――――――――――――――――――――――――――――――――――――――――――――――――<br>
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
    /**
     * @param {string} attr_name 
     * @param {Entry} linked_ent 
     */
    getAttr(attr_name, linked_ent) {
      try { return linked_ent.attr(attr_name); }
      catch (error) { nb.err(`Error extracting attrs from entry ${linked_ent.name}`, line(), { error:error }); }
    }
  },
  // *−−−⊣ Ent.set ⊢−−− // <#69D204>
  /** <font size=1>―――――――――――――――――――――――――――――――――――――――――――――――――――――――――<br>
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
/** <font size=1>―――――――――――――――――――――――――――――――――――――――――――――――――――――――――<br>
 * (re)names an entry based on uniqueness and related values<br>→ include desired spacing in delims<br>→ called on a specific entry
  <br><b><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#5BAE98">
 * @param {string} main_fn </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>string</i></font> } — <i>the name of the main entry field to base name update on</i><b><font color="#5BAE98">
 * @param {string} diff_fn </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>string</i></font> } — <i>field to use when adding to main name to differentiate between identical values</i><b><font color="#5BAE98">
 * @param {string} name_fn </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>string</i></font> } — <i>the name of the field to use when setting the updated name</i><b><font color="#5BAE98">
 * @param {Object[]} args </font></b> { <font color="#FFB6D3"><i>Object[]</i></font> } — <i>optional parameters</i><b><font color="#D5BAEE">
 * @param {Entry} [args[].entry=ent] </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>Entry</i></font> } [&nbsp;<font color="#75F4FF">ent</font>&nbsp;] — <i>entry to access</i><b><font color="#D5BAEE">
 * @param {string} [args[].main_delim] </font></b> { <font color="#FFB6D3"><i>string</i></font> } [&nbsp;<font color="#75F4FF">" | "</font>&nbsp;] — <i>the delimiter to use when joining the main field items</i><b><font color="#D5BAEE">
 * @param {string[]} [args[].diff_delims] </font></b> { <font color="#FFB6D3"><i>string[]</i></font> } [&nbsp;<font color="#75F4FF">[" (", ")"]</font>&nbsp;] — <i>the two delimiters to place on either end of the differentiation field<br>→ include spacing between main and diff here</i><b><font color="#D5BAEE">
 * @param {string[]} [args[].diff_only_delims] </font></b> { <font color="#FFB6D3"><i>string[]</i></font> } [&nbsp;<font color="#75F4FF">["",""]</font>&nbsp;] — <i>the delimiters to use when main does not exist and only diff is displayed</i><b><font color="#D5BAEE">
 * @param {string} [args[].generic_name] </font></b> { <font color="#FFB6D3"><i>string</i></font> } [&nbsp;<font color="#75F4FF">"generic"</font>&nbsp;] — <i>the term to add when either main or diff is missing</i><br><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#FFAC18">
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
let lm = Ent.lastModified;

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

let fl = {
  /** <font size=1>―――――――――――――――――――――――――――――――――――――――――――――――――――――――――<br>
   * opens a file<br><b><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#5BAE98">
   * @param {string} file_name </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>string</i></font> } — <i>the file name</i><b><font color="#5BAE98"><br><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#FFAC18">
   * @return {FileMD?} </font></b>{ <font color="#FFB6D3"><i>FileMD?</i></font> } <i>the opened file</i></font>*/
  open(file_name) {
    try { return file(file_name); }
    catch(error) { return nb.err(`Failed to access file ${file_name}`, line(), { error:error, return_val:null }) }
  },
  /** @param {*} file */
  close(file) {
    try { file.close() }
    catch(error) { nb.err(`Failed to close file ${file_name}`, line(), { error:error }) }
  },
  /**  @param {*} file
  * @return {*[]} */
  readAll(file, delim="\n") {
    if (file) {
      try { return file.readAll().split(delim) }
      catch(error) { return nb.err(`Failed to read file ${file}`, line(), { error:error, return_val:[] }) }
    }
    else return nb.err("Failed to read file, file is null", line(), { return_val:[] });
  },
  /**  @param {*} file
  * @return {string} */
  readLine(file) {
    if (file) {
      try { return file.readLine() }
      catch(error) { return nb.err(`Failed to read file ${file} line`, line(), { error:error, return_val:"" }) }
    }
    else return nb.err("Failed to read file line, file is null", line(), { return_val:"" });
  },
  /** <font size=1>―――――――――――――――――――――――――――――――――――――――――――――――――――――――――<br>
   * reads in a file and returns an array of lines as strings<br><b><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#5BAE98">
   * @param {FileMD} file </font></b> { <font color="#FFB6D3"><i>FileMD</i></font> } — <i>the input file</i><b><font color="#5BAE98">
   * @param {number} file_length </font></b> { <font color="#FFB6D3"><i>number</i></font> } — <i>the line count of the file</i><b><font color="#5BAE98">
   * @param {string} [comment=""] </font></b> { <font color="#FFB6D3"><i>string</i></font> } — <i>the character used to denote a comment</i><br><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#FFAC18">
   * @return {string[]} </font></b>{ <font color="#FFB6D3"><i>string[]</i></font> } <i>an array of lines as strings </i></font>*/
  readFile(file, file_length, comment="") {
    let output = [];
    for (let i = 0; i < file_length; i++) {
      let line_in = fl.readLine(file);
      if (!line_in || line_in.length === 0 || line_in[0] === comment) continue;
      output.push(line_in);
    }
    return output;
  },
  /**
   * @param {string} file_name the file name
   * @return {number} the line count of the file
   */
  getLineCount(file_name, delim="\n") {
    let file = this.open(file_name);
    
    if (!file || !file.exists) return nb.err(`Failed to access file ${file_name}`, line(), { return_val:0 });
    
    let f_lines = this.readAll(file, delim);
    return f_lines.length;
  },
  
  fileToDict(file_name, file_length, delim=",", comment="", headers=[], main="", by_line=false) {
    // check input variables
    if (!val(file_name)) return nb.err("Missing file_name", line());
    if (file_length < 1) return nb.err("Length of file must be at least 1", line());
    if (!val(headers)) return nb.err("At least one header required", line());

    // open file
    let file = this.open(file_name);
    if (!file || !file.exists) return nb.err(`error opening file "${file_name}"`, line());

    // read lines into array
    let file_lines = this.readFile(file, file_length, comment);

    // check method of parsing (using unique values or line numbers)
    let main_index;

    // if not using line numbers, check that indicated unique value main is actually unique
    if (by_line === false) {
      // validate inputs
      if (main === "" && headers.length === 1) main = headers[0];
      else return nb.err(`Please specify main header for [${headers}]`, line());
  
      if (!headers.includes(main)) return nb.err(`Headers [${headers}] must contain main "${main}"`, line());

      // get index in headers array of main
      main_index = headers.indexOf(main);

      // check if main values are unique
      //if (this.keyIsUnique())
    }

    let output = {};
    
    // read file into dictionary
    for (let i = 0; i < file_length; i++) {
      let line_in = fl.readLine(file_index);
      if (!line_in || line_in.length === 0 || line_in[0] === comment) continue;
    
      let cells = line_in.split(delim);
      if (!val(cells)) continue;

      //output[cells[main_index]]
      
      headers.forEach((header, index) => {
        output[cells[main_index]]
      });
    }
    fl.close(file_index);
  },
  keyIsUnique(file_name, key_index=0, file_length=0, delim=",", comment="#") {
    // check input variables
    if (!val(file_name)) return nb.err("Missing file_name", line());
    if (file_length === 0) file_length = this.getLineCount(file_name);

    // open file
    let file = this.open(file_name);
    if (!file || !file.exists) return nb.err(`error opening file "${file_name}"`, line());

    // read lines into array
    let file_lines = this.readFile(file, file_length, comment);
    
    // check if main values are unique
    let uniques = new Set;
    let is_unique = file_lines.every(f_line => {
      let cells = f_line.split(delim);
      if (!val(cells)) return true;
      
      if (uniques.has(cells[key_index])) return false;
      else {
        uniques.add(cells[key_index])
        return true;
      }
    });
    return is_unique;
  }
}