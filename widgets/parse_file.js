let getLine = (text, edit) => {
  /** @type textUI */
  let txt = UI.text(text, { color:c.mdmain, size:16, style:"bold" }).width(88);
  /** @type editUI */
  let edt = UI.edit(edit, { color:c.white,size:16 })
    .tag(text)
    .width(500);
  return UI.layout(txt, edt, {horiz:true});
};

let lay1 = getLine("file name","");
let lay2 = getLine("key index", "0");
let lay3 = getLine("file length","0");
let lay4 = getLine("delimiter",",");
let lay5 = getLine("comment","#");

let layout = UI.layout(lay1, lay2, lay3, lay4, lay5);
layout;