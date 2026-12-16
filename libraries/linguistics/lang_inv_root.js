//let file_name = "sil_iso-639-3_lang_name_index.txt"
//let file_index = fl.open(file_name);
//let update_count = 0;

file_index = fl.open(file_name);
if (!file_index || !file_index.exists) nb.err(`error opening file ${file_name}`, line());
else {
  // read library into dictionary
  let group_name = Lib.groupEntries("name");
  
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
      let match = group_name[name];
      Ent.set("root", "root", match[0]);
      update_count++;
    }
  }
  fl.close(file_index);
  // @ts-ignore
  print(`updated ${update_count} entries`);
}