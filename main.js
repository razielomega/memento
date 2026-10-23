function calc() {
  if(f.get("is base")) return false;
  
  let attack = f.get("attack");
  if (!val(attack)) return nb.err(`missing attack for ${f.get("name")}`, line(), { return_val:false });

  let cat = f.get("category")

  let creature = f.get("creature", attack[0]);

  let cd = {
    min: f.get("cd_min", attack[0]),
    max: f.get("cd_max", attack[0]),
    avg: f.get("cd_avg", attack[0])
  };

  // if has a base effect check parameters
  let base_eff = f.get("base_effect");
  let pss = getParams(ent);
  let params;

  if (val(base_eff)) {
    let pbs = getParams(base_eff[0]);
    
    Object.keys(pss).forEach(p => {
      if(ps[p] !== pbs[p])
      if (!base_eff[0].attr("override parameters"))
    });
  }
  
  let factor_out;
  switch(cat) {
    case "damage":
      factor_out = 
  }

  function getParams(entr) {    
    return {
      count: {
        min: f.get("count_min", entr),
        max: f.get("count_max", entr),
        avg: f.get("count_avg", entr)
      },
      factor: f.get("factor", entr),
      chance: f.get("chance", entr)
    };
  }
}