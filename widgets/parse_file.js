let getLine = (text, edit) => 
  let desc = UIe.desc(text).width(88);
  let edt = UIe.edit(edit)
    .tag(text)
    .width(500);
  return UI.layout(desc, edt, {horiz:true});
};

let lay1 = getLine("file name","");
let lay2 = getLine("key index", "0");
let lay3 = getLine("file length","0");
let lay4 = getLine("delimiter",",");
let lay5 = getLine("comment","#");

let layout = UI.layout(lay1, lay2, lay3, lay4, lay5);
layout;