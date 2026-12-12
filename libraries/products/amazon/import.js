// name, category_id, category, parent_id, path, depth, link
let file_in = file("amz_cats.tsv");
let count_new = 0;

// @ts-ignore
if (!file_in.exists) print("error opening file");

// loop thru file lines
for (let i = 0; i < 38326; i++) {
  let line_in = file_in.readLine();
  
  if (!line_in || line_in.length === 0) continue;
  
  let cells = line_in.split("\t");
  let path = cells[4].toLowerCase();

  // match library depth
  if (cells[5] === "3" && ! path.startsWith("beauty & personal care") && !path.startsWith("computers & accessories") && !path.startsWith("health & household") && !path.startsWith("industrial & scientific") && !path.startsWith("kitchen & dining") && !path.startsWith("office products") && !path.startsWith("patio + lawn & garden") && !path.startsWith("tools & home improvement") && !path.startsWith("electronics") && !path.startsWith("appliances") && !path.startsWith("home & kitchen") && !path.startsWith("arts + crafts & sewing")) {
    // remove self from path for grouping
    let group = path.split("/");
    group.pop();
    let groups = group.join("/");

    let cat_id = cells[1];
    let category = cells[2].toLowerCase();
    let parent_id = cells[3];
    let parent;
    let error_color = null;

    // find entries in parent library that match parent_id
    let matches = Lib.entries(libs.amz.h1).filter(p => f.get("category_id", p) === parent_id);
  
    if (!val(matches)) error_color = c.darkred;
  
    if (matches.length === 1) parent = matches[0];
    // if parent cat_id has multiple links to, find the one that matches the current entries path
    else if (matches.length > 1) {
      let match_p = matches.filter(match => path.includes(f.get("group", match)[0]));
  
      if (!val(match_p)) error_color = nb.err(`${category} has no possible parent hierarchies`, line(), { return_val: c.darkorange });
      else if (match_p.length === 1) parent = match_p[0];
      else if (match_p.length > 1) nb.err(`${category} has multiple possible parent hierarchies`, line());
      else nb.err(`${category} parent hierarchies`, line());
    }


    libr.create({
      name: category,
      category_id: cat_id,
      category: category,
      parent_id: parent_id,
      path: [path],
      group: [groups],
      depth: cells[5],
      link: cells[6],
    });
    count_new++;
  }
}
file_in.close();
//@ts-ignore
print(`created ${count_new} entries`);