let tax = f.get("taxonomy");

// split input taxonomy list
let tax_split = tax.split("\n");

// get current hierarchies
let h_fields = {
  f0: "H0_industry",
  f1: "H1_family",
  f2: "H2_category",
  f3: "H3_class"
};
let current_hiers = {};

h_fields.forEach((hf, index) => current_hiers[`cf${index}`] = f.get(hf))

let track = {
  t0: false, t1: false, t2: false, t3: false
};

// loop thru taxonomy lines
tax_split.forEach(nt =>
{  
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
      current_hiers[`cf${index}`] = ch;
    }
  });
});

track.forEach((tr, index) => {
  (tr) && Ent.set(h_fields[`f${index}`], current_hiers[`cf${index}`]);
  // changelog 
});