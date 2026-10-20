/// <reference path="./js/variables.js" />
/// <reference path="./js/debug.js" />
/// <reference path="./js/utils.js" />
/// <reference path="./js/memento.js" />
/// <reference path="./js/color.js" />
/// <reference path="./js/run.js" />

/** <font size=1>―――――――――――――――――――――――――――――――――――――――――――――――――――――――――
 * (re)names an entry based on uniqueness and related value names. Any desired spacing should be included in the delimiter parameters.<br>pattern with main: [main, dd0, diff, dd1]<br>pattern without main: [generic_name, dod[0], diff, dod[1]]
 * <font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#5BAE98">
 * @param {string} main_fieldname </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>string</i></font> } — <i>the name of the field that contains the primary name data</i><b><font color="#5BAE98">
 * @param {string} diff_fieldname </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>string</i></font> } — <i>the name of the field that contains the secondary name data</i><b><font color="#5BAE98">
 * @param {string} name_fieldname </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>string</i></font> } — <i>the name of the field that contains the entry name</i><b><font color="#5BAE98">
 * @param {Array<({entry:Entry, library:Library, main_delim:string, diff_delims:string[], diff_only_delims:string[], generic_name:string})>} args </font></b><font color="#EDDEAA">✧</font> — <i>optional parameters</i><br>└≻ <b><font color="#D5BAEE">entry — </font></b><font color="#EDDEAA">✧</font> — { <font color="#FFB6D3"><i>Entry</i></font> } [&nbsp;<font color="#75F4FF">ent</font>&nbsp;] — <i>the main entry</i><br>└≻ <b><font color="#D5BAEE">library — </font></b><font color="#EDDEAA">✧</font> — { <font color="#FFB6D3"><i>Library</i></font> } <i>the library the main entry is in</i> <br>└≻ <b><font color="#D5BAEE">main_delim — </font></b><font color="#EDDEAA">✧</font> — { <font color="#FFB6D3"><i>string</i></font> } [&nbsp;<font color="#75F4FF">" | "</font>&nbsp;] — <i>the delimiter to use between primary name data</i> <br>└≻ <b><font color="#D5BAEE">diff_delims — </font></b><font color="#EDDEAA">✧</font> — { <font color="#FFB6D3"><i>string[]</i></font> } [&nbsp;<font color="#75F4FF">[" (",")"]</font>&nbsp;] — <i>an array containing the delimiters used to bound secondary data and separate it from primary data. Include any spaces that should appear in the final name.</i> <br>└≻ <b><font color="#D5BAEE">diff_only_delims — </font></b><font color="#EDDEAA">✧</font> — { <font color="#FFB6D3"><i>string[]</i></font> } [&nbsp;<font color="#75F4FF">["", ""]</font>&nbsp;] — <i>the delimiters to use to bound secondary data when no primary name data exists</i> <br>└≻ <b><font color="#D5BAEE">generic_name — </font></b><font color="#EDDEAA">✧</font> — { <font color="#FFB6D3"><i>string</i></font> } [&nbsp;<font color="#75F4FF">"generic"</font>&nbsp;] — <i>the prefix name to use in place of missing primary data</i><font color="#696C75" size=1><br>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#FFAC18">
 * @return {string} </font></b>{ <font color="#FFB6D3"><i>string</i></font> } <i>method return of final string name </i><b><font color="#BBFF33">
 * @modifies {entry} </font></b> — <i>modifies the input entry, as well as entries that share the old input main</i></font>*/
function differentiateNames(
  main_fieldname,
  diff_fieldname,
  name_fieldname,
  ...args
) {
  let defaults = {
    entry: ent,
    library: libr,
    main_delim: " | ",
    diff_delims: [" (", ")"],
    diff_only_delims: ["", ""],
    generic_name: "generic"
  };
  /** @type {{entry:Entry, library:Library, main_delim:string, diff_delims:string[], diff_only_delims:string[], generic_name:string}} */
  let { entry, library, main_delim,
    diff_delims,
    diff_only_delims,
    generic_name
  } = pna(args, defaults);
  
  let main_val = f.get(main_fieldname, entry);
  let diff_val = f.get(diff_fieldname, entry);
  /** @type string */
  let old_n = f.get(name_fieldname, entry);
  //let type = TypeMD.get(main_val, main_fieldname);

  let main = f.join(main_val, main_delim);
  let diff = f.join(diff_val, main_delim);

  let dd0 = diff_delims[0];
  let dd1 = diff_delims[1];
  
  // set name to main
  let n = main;
  
  // main exists
  if (val(main)) {
    // if old name isnt current main 
    if (main !== old_n) {
      // find all names in library with matching old main
      // split added params off old main name
      let old_main = old_n.split(dd0)[0];

      // if main has changed, check if any other entries also used old main and rename if necessary
      if (main !== old_main) {
        // search library for names that match old main
        let old_matches = Lib.find(old_main, { exclude_id: entry.id, library: library });
        // split off params from each name and only keep entries that have the same main
        let old_duplicates = old_matches.filter((match) => match.name.split(dd0)[0] === old_main);
  
        // if there is exactly one old match (that no longer has a duplicate), rename it
        if (val(old_duplicates) && old_duplicates.length === 1) {
          Ent.set(name_fieldname, old_main, old_duplicates[0]);
        }
      }
    } 
    else nb.trace(`Main hasn't changed, all duplicates remain valid.`, line(), { toggle: 0 });

    // find current duplicate mains
    /** entries in library that have the same initial main value as entry but not the same id */
    let matches = Lib.entries(library).filter(e => main_val === f.get(main_fieldname, e) && entry.id !== e.id)

    

    
   // let matches = Lib.find(n, { exclude_id: entry.id, library: library })
    //  .filter((match) => match.name === n);

    // update current duplicate name && main name
    if (matches.length === 1) {
      // update duplicate
      let dup_diff = f.join(f.get(diff_fieldname, matches[0]), " | ");
      let dup_n = val(dup_diff)
        ? Arr.join([main, dd0, dup_diff, dd1])
        : nb.err("Invalid duplicate diff name", line(), "");

      Ent.set(name_fieldname, dup_n, matches[0]);

      // update main name
      if (val(diff)) {
        n = Arr.join([main, dd0, diff, dd1]);
      } 
      else {
        nb.err(`Entry name ${main} is a duplicate but diff value "${diff} is invalid.`, line());
      }
    } 
    else if (matches.length === 0) {
      n = nb.trace("No duplicates found.", line(), { return_val: main, toggle: 0 });
    } 
    else if (matches.length > 1) {
      nb.err("Error: multiple duplicates found.", line());
    } 
    else nb.error("Error finding duplicates.", line());
  }
  // no main
  else {
    if (val(diff)) {
      n = [generic_name, diff_only_delims[0], diff, diff_only_delims[1]]
        .filter(Boolean)
        .join("");
    } 
    else nb.err(`Both main and diff are invalid.`, line());
  }
  // set new name
  if (val(n)) Ent.set("name", n);

  return n;
}

ents.forEach(e => 
{ 
  let stage = f.get("evol_stsge", e);
  let rarity = f.get("rarity", e)[0];
  let creature = f.get("creature", e);
  
  let type = f.get("type", creature[0]);
  let role = f.get("role", creature[0]);

  let color_s;

  if (rarity === "common") {
    if (stage === 1) color_s = "#2436e0";
    else if (stage === 2) color_s = "#8313c1";
  }
  else if (rarity === "rare") {
    switch(stage) {
      case 1: color_s = "#8313c1"; break;
      case 2: color_s = "#ffd100"; break;
      case 3: color_s = "#cb3939"; break;
      case 4: color_s = "#cdfff4"; break;
    }
  }

  Ent.set("type", type, e); 
  Ent.set("role", role, e); 
  Ent.set("color_stage", color_s, e); 
});