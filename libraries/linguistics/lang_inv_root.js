let file_name = "sil_iso-639-3_lang_name_index.txt"
let file_index = fl.open(file_name);

file_index = fl.open(file_name);
if (!file_index || !file_index.exists) nb.err(`error opening file ${file_name}`, line());
else {
  // loop thru file lines
  for (let i = 0; i < 8375; i++) {
    let line_in = fl.readLine(file_index);
    if (!line_in || line_in.length === 0 || line_in[0] === "#") continue;
  
    let cells = line_in.split(";");
    if (!val(cells)) continue;

    let name = cells[1];
    let invert = cells[2];
    
    // 4. check if invert exists in entries
    if (name !== invert) {
      let match_inv_lib = Lib.find(invert, { field_name:"name" }) ?? [];
      // if invert doens't exist, create it
      if (match_inv_lib.length === 1) Ent.set("root", "Yes", match_inv_lib[0])
    }
  }
  fl.close(file_index);
}