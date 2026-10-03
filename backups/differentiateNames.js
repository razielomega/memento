differentiateNames(main_fieldname, diff_fieldname, name_fieldname, ...args) {
    let defaults = {
      entry: ent,
      library: libr,
      main_delim: " | ",
      diff_delims: [" (", ")"],
      diff_only_delims: ["", ""],
      generic_name: "generic"
    };
    let { entry, library, main_delim, diff_delims, diff_only_delims, generic_name } = pna(args, defaults);   
    
    let main = f.get(main_fieldname, entry);
    let diff = f.get(diff_fieldname, entry);
    let old_n = f.get(name_fieldname, entry);
    let n = main;
    let type = TypeMD.get(main);
  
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
          Ent.set(name_fieldname, old_ps, old_duplicates[0]);
      }
      else nb.trace(`Name ${main} is unique`, line(), {toggle:0})
  
      // find current duplicates
      let matches = Lib
        .find(n, {exclude_id: entry.id})
        .filter(match => match.name === n);
    
      // update current duplicate name && main name
      if (matches.length === 1) {
        // update duplicate
        let dup_diff = f.join(f.get(diff_fieldname, matches[0]), " | ");      
        let dup_n = (val(dup_diff))
          ? Arr.join([main, dd0, dup_diff, dd1])
          : nb.err("Invalid duplicate diff name", line(), "");
    
        Ent.set(name_fieldname, dup_n, matches[0]);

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
