let backup;

if (_initWidget) {
  backup = [];
  ents.forEach(e => 
    backup.push([f.get("rank", e), e.name]));
}

let highlight_green;
let highlight_orange;
let highlight_yellow;

let tasks = [];

// initialize master task array
ents.forEach(e => {
  let rank = f.get("rank", e);
  tasks.push([rank, e.name]);
  tasks.sort((a, b) => a[0] - b[0]);
});

let lines = [];

// TASKS
tasks.forEach((task, index) => {
  let rank = task[0];

  let color_t = c.mdgray2;
  let color_e = c.mdbluegreen;
  let style = "normal";
  let r_up;
  let r_down;
  
  if (index < ents.length-1)
    r_down = tasks[index+1][0];
  if (index > 0)
    r_up = tasks[index-1][0];
  
  let setColor = (color, style) => {
    color_t = color;
    color_e = color;
    style = "bold";
  }

  if ((val(r_down) && r_down !== rank+1) ||
    (val(r_up) && r_up !== rank-1))
    color_e = c.mdred;
  else if (index === highlight_green)
    setColor(c.mdgreen);
  else if (index === highlight_orange)
    setColor(c.mdorange);
  else if (index === highlight_yellow) 
    setColor(c.mdyellow);
  else {
    let color_t = c.mdgray2;
    let color_e = c.mdbluegreen;
    let style = "normal";
  }

  // TEXT BOX
  let text = uie.text(task[1])
    .font({ size: 15, color: color_t, style: style});

  // EDIT BOX
  let edit = uie.edit(rank)
    /** @type editUI */
    .width(80)
    .font({ size: 15, color: color_e, style: style});

  // BUFFER
  let buffer = uie.text("").width(10);

  // BUTTONS
  let getButton = (delta, img, bound) => { 
    return uie.button()
      .icon(`nova:data-${img}.png`)
      .action(function() {
        if (index === bound) return;

        let old = Lib.getEntry({name:tasks[index + delta][1]});
        let current = Lib.getEntry({name:task[1]});

        if (old) Ent.set("rank", rank, old);
        if (current) Ent.set("rank", rank + delta, current);

        highlight_yellow = index + delta;
        if (delta < 0) {
          highlight_orange = index;
          highlight_green = null;
        }
        else if (delta > 0) {
          highlight_orange = null;
          highlight_green = index;
        }

        return true;
      })
      .width(80)

  };

  // UP
  let b_up = getButton(-1, "upload-5", 0);

  // DOWN
  let b_down = getButton(1, "download-5", ents.length-1);

  // LINE
  let line = uie.layout([
      b_up,
      b_down,
      buffer,
      edit,
      text
    ])
    .horizontal();
  lines.push(line);
});

// RESET

// RESET BUTTON
let reset_button = uie.button()
  .icon('field_general_flat:reload.png')
  .height(90)
  .action(function() {
    backup.forEach((b, index) => {
      let e = Lib.getEntry({name:b[1]});
      if (e) Ent.set("rank", b[0], e);
    });
    highlight_green = null;
    highlight_orange = null;
    highlight_yellow = null;
    return true;
  });
// RESET TEXT
let reset_buffer = uie.text("").width(10);
let reset_text = uie.text("RESET")
  .font({size:18, color:c.mdmain, style: "bold"});

// RESET LINE
let reset = uie.layout([reset_button, reset_buffer, reset_text])
  .horizontal();

lines.push(reset);

// REFACTOR

// REFACTOR BUTTON
let refactor_button = uie.button()
  .height(90)
  .icon('field_general_flat:refresh.png')
  .action(function() {
    tasks.forEach((task, index) => {
      let e = Lib.getEntry({name:task[1]});
      Ent.set("rank", index, e);
    });
    highlight_green = null;
    highlight_orange = null;
    highlight_yellow = null;
    return true;
  });
// REFACTOR TEXT
let refactor_buffer = uie.text("").width(10);
let refactor_text = uie.text("REFACTOR RANKS")
  .font({size:18, color:c.mdmain, style: "bold"});

// REFACTOR LINE
let refactor = uie.layout([refactor_button, refactor_buffer, refactor_text])
  .horizontal();

lines.push(refactor);

// LAYOUT
uie.layout(lines);