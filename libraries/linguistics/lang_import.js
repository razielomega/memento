//let file_name = "sil_iso-639-3_lang_name_index.txt"
//let file_index = fl.open(file_name);
let langs = {};
//let update_count = 0;
//let create_count = 0;

file_index = fl.open(file_name);
if (!file_index || !file_index.exists) nb.err(`error opening file ${file_name}`, line());
else {
  // loop thru file lines
  for (let i = 0; i < 8375; i++) {
    let line_in = fl.readLine(file_index);
    if (!line_in || line_in.length === 0 || line_in[0] === "#") continue;
  
    let cells = line_in.split(";");
    if (!val(cells)) continue;
  
    if (langs.hasOwnProperty(cells[1])) nb.err(`Import error: duplicate of ${cells[1]} exists`, line());
    langs[cells[1]] = { alpha: cells[0], invert: cells[2] };
  }

  // loop thru file lines
  for (let i = 0; i < 8375; i++) {
    let line_in = fl.readLine(file_index);
    if (!line_in || line_in.length === 0 || line_in[0] === "#") continue;
  
    let cells = line_in.split(";");
    if (!val(cells)) continue;

    let alpha = cells[0];
    let name = cells[1];
    let invert = cells[2];

    // 1. collect all related names from entries and file with same alpha
    let alternates = [];
    
    // add invert if not same as name
    if (name !== invert) alternates.push(invert);

    // 1a. get matching alphas from entries
    let match_alpha_lib = Lib.find(alpha, { field_name:"iso_639-3" }) ?? [];    

    // collect all names from matching entry alphas
    if (match_alpha_lib.length > 0) match_alpha_lib.forEach(ma => {
      alternates.push(f.get("name", ma));

      // get alts from alpha matches
      let alpha_alts = f.get("alternate_names", ma);
      if (val(alpha_alts)) alpha_alts.forEach(aa => alternates.push(aa.name));
    });

    // 1b. get matching alphas from file
    Object.keys(langs).forEach(key => {
      if (langs[key].alpha === alpha) alternates.push(langs[key].alpha);
    });

    // get unique alternates
    alternates = Arr.getUnique(alternates.filter(Boolean));

    // 2. add new alts to matching existing alpha entries
    if (match_alpha_lib.length > 0) match_alpha_lib.forEach(ma => {
      let alpha_alts = f.get("alternate_names", ma) ?? [];
      // merge existing alts with collected alts
      let merged_alts = Arr.merge(alpha_alts, alternates);
      // filter entries for self and set
      Ent.set("alternate_names", merged_alts.filter(merged_alt => merged_alt.id !== ma.id) , ma);
      update_count++;
    });

    // 3. check if name exists in entries
    let match_name_lib = Lib.find(name, { field_name:"name" }) ?? [];
    // if name doens't exist, create it
    if (match_name_lib.length === 0) { 
      libr.create({
        name: name,
        "iso_639-3": alpha,
        alternate_names: Array.from(alternates)
      });
      create_count++;
      // @ts-ignore
      print(`created entry ${name}`);
    }
    
    // 4. check if invert exists in entries
    if (name !== invert) {
      let match_inv_lib = Lib.find(name, { field_name:"name" }) ?? [];
      // if name doens't exist, create it
      if (match_inv_lib.length === 0) { 
        libr.create({
          name: invert,
          "iso_639-3": alpha,
          alternate_names: Array.from(alternates)
        });
        create_count++;
        // @ts-ignore
        print(`created entry ${name}`);
      }
    }
  }
  fl.close(file_index);
  // @ts-ignore
  print(`Updated ${update_count} entries and created ${create_count} entries`)
}