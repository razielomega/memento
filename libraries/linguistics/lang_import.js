let file_name = "sil_iso-639-3_lang_name_index.tab"
let file_index = fl.open(file_name);

if (!file_index || !file_index.exists) nb.err(`error opening file ${file_name}`, line());
else {
  let len = fl.getLineCount(file_name);
  
  // loop thru file lines
  for (let i = 0; i < len; i++) {
    let line_in = fl.readLine(file_index);
    if (!line_in || line_in.length === 0 || line_in[0] === "#") continue;
  
    let cells = line_in.split("\t");
    if (!val(cells)) continue;

    let alpha = cells[0];
    let name = cells[1];
    let invert = cells[2];
    let alt = (name !== invert) ? true : false;

    // check if name and invert exist already
    // if name and invert are not the same, link each other
    let checkNames = (main, alternate) => {
      let match_name = Lib.find(main, { field_name:"name" }) ?? [];
      let match_alpha = Lib.find(alpha, { field_name:"iso_639-3" }) ?? [];
      let creation = {};
      
      if (match_name.length === 0) {
        creation.name = main;
        creation["iso_639-3"] = alpha;

        // alternate names
        let alternates = [];
        // add invert if not same as name
        if (alt) alternates.push(alternate);
        // if existing entries have same alpha, add their names to alternates
        if (match_alpha.length > 0) match_alpha.forEach(ma => alternates.push(f.get("iso_639-3", ma)));

        let clean_alts = Arr.getUnique(alternates.filter(Boolean));
      
        creation.alternate_names = Array.from(alternates);
        
        libr.create(creation);
      }
      else {
        if (alt) {
          let current_alts = f.get("alternate_names", match_name[0]);
          current_alts.push(alternate);
          
          let updated_alts = Arr.getUnique(current_alts);
          updated_alts && Ent.set("alternate_names", updated_alts, match_name[0]);
        }
      }
    };   

    checkNames(name, invert);
    checkNames(invert, name);
  }
  fl.close(file_index);
}