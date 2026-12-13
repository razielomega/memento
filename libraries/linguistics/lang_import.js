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

    // check if name and invert exist already
    // if name and invert are not the same, link each other
    let match_name = Lib.find(name, { field_name:"name" }) ?? [];
    let match_alpha = Lib.find(alpha, { field_name:"iso_639-3" }) ?? [];
    let creation = {};
    let alternates = [];

    // add invert if not same as name
    if (name !== invert) alternates.push(invert);

    if (match_alpha.length > 0) match_alpha.forEach(ma => alternates.push(f.get("iso_639-3", ma)));
    
    if (match_name.length === 0) {
      creation.name = name;
      creation["iso_639-3"] = alpha;

      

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
  fl.close(file_index);
}