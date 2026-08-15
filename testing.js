  // *−−−⊣ differentiateNames ⊢−−− // <#69D204>
  // include desired spacing in delims
  // called on a specific entry
  function differentiateNames(main_field, diff_field, name_field, ...args)
  {
    let params = pna(args, ["entry", "main_delim", "diff_delims", "generic_name"]);
    let entry = da(params, "entry", ent);
    let main_delim = da(params, "main_delim", " | ");
    let diff_delims = da(params, "diff_delims", [" (", ")"]);
    let diff_only_delims = da(params, "diff_only_delims", )
    let generic_name = da(params, "generic_name", "generic");

    // parse diff_delims
    if (diff_delims.length !== 2)
      if (diff_delims.length === 1)
        diff_delims.push("");
      else
        diff_delims = nb.err("invalid delims", line(), ["", ""]);
    
    let main = this.field.get(main_field, entry);
    let diff = this.field.get(diff_field, entry);
    let old_name = this.field.get(name_field, entry);
    let n;

    main = f.join(main, main_delim);
    diff = f.join(diff, main_delim);
    
    // check if main already exists as a name
    if (validate(main))
    {
      if (this.field.valIsUnique(main))
        n = main;
      else
      {
        if (validate(diff))
          n = main + diff_delims[0] + diff + diff_delims[1];          
      }
    }
   /* else
    {
      if (validate(diff))
        n = 
      else nb.err(`Invalid main and diff`, line());
    }*/
  }