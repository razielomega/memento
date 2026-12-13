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

    // check if name exists already
    
  }
  fl.close(file_index);
}