let client = http();
client.headers({
  "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36"
});


let url = "https://cozygrove.fandom.com/wiki/Witch_Table_(Camp_Spirit)";
let result = client.get(url);

if (result.code == 200) {
  let html = result.body;
  
  // get table body
  let table_match = html.match(/<table[^>]*class="[^"]*fandom-table[^"]*"[^>]*>([\s\S]*?)<\/table>/i);
  
  if (table_match && table_match[1]) {
    // split table into individual <tr> rows
    let rows = table_match[1].split(/<tr[^>]*>/i);
    let parsed_output = [];
    
    // start at i = 1 (skip text before first <tr>)
    // if rows[1] is the <th> header row, <td> check below automatically skips
    for (let i = 1; i < rows.length; i++) {
      let cells = rows[i].split(/<td[^>]*>/i);
      
      // skip header or incomplete rows
      if (cells.length < 3) continue; 
      
      // get cell 1
      let rarity = cells[1].replace(/<[^>]+>/g, "").trim();
      let row_items = [rarity];
      
      // loop from cell 2 up to cells.length - 2 (ignore last cell)
      for (let j = 2; j < cells.length - 1; j++) {
        var cell_html = cells[j];

        // extract and clean alt attribute
        var alt_match = cell_html.match(/alt="([^"]+)"/i);
        var item_name = alt_match ? alt_match[1].replace(/(&nbsp;|&#160;)/gi, " ").replace(/\s+/g, " ").trim() : "";
        
        // strip HTML tags, convert &#160; and &nbsp; to normal spaces, and clean whitespace
        var val = cell_html
          .replace(/<[^>]+>/g, "")
          .replace(/(&nbsp;|&#160;)/gi, " ")
          .replace(/\s+/g, " ")
          .trim();
        
        // 3. Optional: If the cell text repeats the item name (e.g. "5 Charred Fishbone"), remove the duplicate name so only "5" remains
        if (item_name && val.indexOf(item_name) !== -1) {
          val = val.replace(item_name, "").trim();
        }
        
        if (item_name || val) {
          row_items.push(val ? (item_name + ": " + val) : item_name);
        }
      }
      
      parsed_output.push(row_items.join(" | "));
    }
    
    // Save the clean text output to a field in your Memento entry
    entry().set("Parsed Table", parsed_output.join("\n"));
    message("Parsed " + parsed_output.length + " rows!");
  } else {
    message("Table not found.");
  }
}
