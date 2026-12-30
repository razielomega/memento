// most recent
let recent_list = library.entries({
  sort: [ { field: "lastModifiedTime" }]
}).map(e => e.field("name"));

// most popular
let matching = Arr.getUnique(library.entries({
  where: { FIELD_NAME: { $exists: true } }
}).map(e => e.field("FIELD_NAME")));
let count_list;

matching.forEach(match => {
  let count = library.count( { FIELD_NAME:match } );
  count_list.push((match, count));
});

let popular_list = count_list.toSorted((a, b) => a[0].localeCompare(b[0]) || a[1] - b[1]);
