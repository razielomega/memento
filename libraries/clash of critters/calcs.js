ent = last;
calc();

function calc() {
  if (f.get("is base")) return false;
  
  let attack = f.get("attack");
  if (!val(attack)) return nb.err(`missing attack for ${f.get("name")}`, line(), { return_val:false });

  let cat = f.get("category");
  let creature = f.get("creature", attack[0]);
  let cd = {
    min: f.get("cd_min", attack[0]),
    max: f.get("cd_max", attack[0]),
    avg: f.get("cd_avg", attack[0])
  };

  // if has a base effect check parameters
  /** @type Entry */
  let base_eff = f.get("base_effect");
  /** @type {{count:{min:number, max:number, avg:number}, factor:number, chance:number}} */
  let p;

  if (val(base_eff)) {
    let pss = getParams(ent);
    let pbs = getParams(base_eff[0]);
    
    p = (base_eff[0].attr("override base parameters"))
      ? Obj.mergeNested(pbs, pss)
      : Obj.mergeNested(pss, pbs)
  }
  else p = getParams(ent);

  // calculate based on category
  let final_factor = {};
  
  switch(cat) {
    case "damage":
      if (zeroCheck(cd.min) && zeroCheck(cd.max) && zeroCheck(cd.avg)) {
        if (f.get("all or none")) {
          final_factor.min = (p.factor * p.count.min) / cd.max;
          final_factor.max = (p.factor * p.count.max) / cd.min;
          final_factor.avg = (p.factor * p.chance * p.count.max) / cd.avg;
        }
        else {
          final_factor.min = (p.factor * p.chance * p.count.min) / cd.max;
          final_factor.max = (p.factor * p.chance * p.count.max) / cd.min;
          final_factor.avg = (p.factor * p.chance * p.count.avg) / cd.avg;
        }
      }
      else nb.err("error: missing cooldown", line());

      if (val(final_factor)) {
        Ent.set("dmg_factor_min", final_factor.min);
        Ent.set("dmg_factor_max", final_factor.max);
        Ent.set("dmg_factor_avg", final_factor.avg);
      }
      else nb.err("invalid final factor", line());
      break;
  }

  /** <font size=1>―――――――――――――――――――――――――――――――――――――――――――――――――――――――――
   * get parameters from an entry<br><b><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#5BAE98">
   * @param {Entry} entr </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>Entry</i></font> } — <i>the entry to access</i><br><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#FFAC18">
   * @return {{count:{min:number, max:number, avg:number}, factor:number, chance:number}} </font></b>{ <font color="#FFB6D3"><i>Object</i></font> } <i>description</i></font>*/
  function getParams(entr) {    
    return {
      count: {
        min: f.get("count_min", entr),
        max: f.get("count_max", entr),
        avg: f.get("count_avg", entr)
      },
      factor: f.get("factor", entr)/100,
      chance: f.get("chance", entr)/100
    };
  }
}