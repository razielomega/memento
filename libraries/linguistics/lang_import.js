let file_name = "sil_iso-639-3_lang_name_index.tab"
let file_index = fl.open(file_name);
let len = 0;
let langs = {};

if (!file_index || !file_index.exists) nb.err(`error opening file ${file_name}`, line());
else {
  let f_lines = fl.readAll(file_index);
  len = f_lines.length; 

  f_lines && f_lines.forEach(f_line => {
    if (f_line.length > 0 && f_line[0] !== "#") {
      let cells = f_line.split("\t");
      if (langs.hasOwnProperty(cells[0])) nb.err(`Import error: duplicate of ${cells[0]} exists`, line());
      langs[cells[0]] = { alpha: cells[1], invert: cells[2]};
    }
  })
}

file_index = fl.open(file_name);
if (!file_index || !file_index.exists) nb.err(`error opening file ${file_name}`, line());
else {
  
  // loop thru file lines
  for (let i = 0; i < len; i++) {
    let line_in = fl.readLine(file_index);
    if (!line_in || line_in.length === 0 || line_in[0] === "#") continue;
  
    let cells = line_in.split("\t");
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
    langs.forEach(lang => {
      if (lang.alpha === alpha) alternates.push(lang.alpha);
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
    }
  }
  fl.close(file_index);
}