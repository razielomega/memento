/* 
allows you to add a new taxonomy item before creating an entry
→ new item is saved to control entry
→ empty folders will not save
*/

let tax = f.get("taxonomy");
let current = [];
let ctrl = "";

// sync taxonomies between library and control
for (e in ents) {
  let taxs = f.get("taxonomy", e);

  for (tax in taxs) {
    if (!val(tax)) continue;

    let tax_line = tax.split(" ");
    
    let tax_arr = tax.split("/");

    val(tax_arr) && current.push(tax_arr.filter(Boolean));
  })
})

let current_trie = Arr.getTrie(current);
let trieF = Obj.trie.getTree(current_trie, true);
let trieH = Obj.trie.getHierarchy(current_trie);

let choice;
let choice_box = uie.choiceBox(0, trieF)
  .onChange((position) =>
  {
    choice = trieH[position];
    choice = choice[0] === "/" ? choice.slice(1) : choice;
    edit.text = choice;
    return true;
  });
let edit = uie.edit("")
  .tag("new_folder");

let layout = uie.layout([
  choice_box,
  edit
]);

let new_folder;


showMainDialog();

function showMainDialog()
{
  let dlg = dialog()
    .title("add taxonomy folder")
    .view(layout)
    .positiveButton("add", () => 
    { 
      new_folder = edit.text;
      showNestedDialog(new_folder);
      return true;
    })
    .negativeButton("cancel", () => { return true; })  
    .show();
}

function showNestedDialog(new_folder)
{
  let nested_dialog = dialog()
    .title("confirm")
    .view(
      uie.layout([
        uie.text(tax.join("\n")),
        uie.text("NEW")
          .font({size:18,color:Colors.getHex("mdturquoise")}),
        uie.text(new_folder)
          .font({style:"bold"})
    ]))
    .positiveButton("confirm", () => 
    {
      tax.push(new_folder);
      updateHierarchy(tax);
      Ent.set("taxonomy", tax);
      return true;
    })
    .negativeButton("cancel", () => { showMainDialog() })  
    .show();
}

// update hierarchy fields
function updateHierarchy(new_tax)
{
  // split input taxonomy list
  let new_tax_split = new_tax.split("\n");

  // get current hierarchies
  let current_hiers = {
    cf0: f.get("H0_industry"),
    cf1: f.get("H1_family"),
    cf2: f.get("H2_category"),
    cf3: f.get("H3_class")
  };

  // loop thru taxonomy lines
  new_tax_split.forEach(nt =>
  {
    let track = {
      t0: false, t1: false, t2: false, t3: false
    };
  
    // split current taxonomy line
    let new_hiers = nt.split("/");

    // add each new hierarchy to the appropriate field
    new_hiers.forEach((new_hier, index) =>
    {
      let ch = current_hiers[`cf${index}`];

      if (val(new_hier))
      {
        if (val(ch)) {
          if (!ch.includes(new_hier)) {
            ch.push(new_hier);
            track[`t${index}`] = true;
          }
        }
        else {
          ch = [new_hier];
          track[`t${index}`] = true;
        }
        if (track[`t${index}`]) {
          current_hiers[`cf${index}`] = ch;
          // changelog
        }
      }
    });
  });
}