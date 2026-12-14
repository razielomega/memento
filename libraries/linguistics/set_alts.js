ents.forEach(e => {
  let alpha = f.get("iso_639-3", e);
  let alts = f.get("alternative_names", e);

  // search ents for matching alpha
  let match_alpha = Lib.find(alpha, { exclude_id:e.id, field_name:"iso_639-3" });
});