// keep me to fix broken comments

let _initWidget = true;

// 𝄛𝄛𝄛𝄛𝄛𝄛 GLOBAL FUNCTIONS 𝄛𝄛𝄛𝄛𝄛𝄛 // <#04A7A4>

// 𝄚𝄚𝄚𝄚𝄚 LIBRARY 𝄚𝄚𝄚𝄚𝄚 // <#1E90FF>

// fixme−−−⊣	lib ⊢−−− // <orangered>
/** <font size=1>―――――――――――――――――――――――――――――――――――――――――――――――――――――――――<br>
 * Get the Library object of the current event.<br><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#FFAC18">
 * @return {Library} </font></b>{ <font color="#FFB6D3"><i>Library</i></font> } <i>the current library</i></font>*/
function lib() { return lib() }

// fixme−−−⊣	libByName ⊢−−− // <orangered>
/** <font size=1>―――――――――――――――――――――――――――――――――――――――――――――――――――――――――<br>
 * Find a library by its name. Requires appropriate security permissions to access the library.<br><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#5BAE98">
 * @param {string} name </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>string</i></font> } — <i>The name of the library to find</i><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#FFAC18">
 * @return {?Library} </font></b>{ <font color="#FFB6D3"><i>?Library</i></font> } <i>the library with the specified name if found. null if library not found or permissions are insufficient.</i></font>*/
function libByName(name) { return libByName(name) };

// fixme−−−⊣	libById ⊢−−− // <orangered>
/** <font size=1>―――――――――――――――――――――――――――――――――――――――――――――――――――――――――<br>
 * Find a library by its ID. Requires appropriate security permissions to access the library. More reliable than libByName() as IDs don’t change when libraries are renamed.<br><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#5BAE98">
 * @param {string} id </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>string</i></font> } — <i>The ID of the library to find</i><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#FFAC18">
 * @return {?Library} </font></b>{ <font color="#FFB6D3"><i>?Library</i></font> } <i>the library with the specified ID if found. null if library not found or permissions are insufficient.</i></font>*/
function libById(id) { return libById(id) };

/** <font size=1>―――――――――――――――――――――――――――――――――――――――――――――――――――――――――<br>
 * write message to log<br><b><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#5BAE98">
 * @param {string} msg </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>string</i></font> } — <i>message to log</i><br><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#FFAC18">
 * @return {void} </font></b>{ <font color="#c1b6ff"><i>void</i></font> }</font>*/
function log(msg) { msg; }

/** <font size=1>―――――――――――――――――――――――――――――――――――――――――――――――――――――――――<br>
 * print message notification<br><b><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#5BAE98">
 * @param {string} msg </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>string</i></font> } — <i>message to print</i><br><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#FFAC18">
 * @return {void} </font></b>{ <font color="#c1b6ff"><i>void</i></font> }</font>*/
function message(msg) { msg; }


/** @return {Entry} */
function entry() { return entry() }

/** <font size=1>―――――――――――――――――――――――――――――――――――――――――――――――――――――――――<br>
 * Bulk Context: Use to access selected entries<br><b><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#FFAC18">
 * @return {Entry[]} </font></b>{ <font color="#FFB6D3"><i>Entry[]</i></font> } <i>returns array of selected entries</i></font>*/
function selectedEntries() { return selectedEntries() }

/** @class */
class FileMD {
  /**
   * @param {string} name - Read-only file name or path used to open the file. For downloaded files, this is the full temporary path. Updated after rename().
   * @param {boolean} exists - true if the file exists, false otherwise
   * @param {number} length - Size of the file in bytes. Returns 0 if file doesn’t exist
   */
  constructor(name, exists, length) {
    /** @type {string} Read-only file name or path used to open the file. For downloaded files, this is the full temporary path. Updated after rename(). */
    this.name = name;
    /** @type {boolean} true if the file exists, false otherwise  */
    this.exists = exists;
    /** @param {number} Size of the file in bytes. Returns 0 if file doesn’t exist */
    this.length = length;
  }
 /** 
  * Physically renames the file within its current directory and updates its name property.<br> → This method also supports files in the folder selected through the Android script permission dialog.<br> → Renaming requires file write permission.<br> → Open text streams are closed and pending writes are saved before the rename.<br> → An existing destination file is never overwritten.<br> → If renaming fails, an error is thrown and name retains its previous value.<br> → Renaming to the current name leaves the file unchanged.<br> → For a file returned by Http.download(url, headers), rename changes the temporary file itself. A later call to entry.set creates a separate copy in the library’s file storage.
  * @param {string} newName - The new filename, including its extension, such as report.pdf. Must not be empty, . or .., or contain directory separators or a null character.
  * @return {FileMD} The same File object, allowing method chaining or direct use in Entry.set(name, value).
  * @example
  * ``` js
  *  var result = http().download("https://example.com/report.pdf");
  *  if (result.code >= 200 && result.code < 300) {
  *    var document = result.file.rename("report.pdf");
  *    log("Renamed file: " + document.name);
  *      entry().set("Document", document);
  *  }
  *  ```
  */
  rename(newName) { return this.rename(newName) }
  /** <font size=1>―――――――――――――――――――――――――――――――――――――――――――――――――――――――――<br>
   * Closes the file and saves any written content. The file must be closed after writing operations.</font>*/
  close() {}
  /** <font size=1>―――――――――――――――――――――――――――――――――――――――――――――――――――――――――<br>
   * Reads all lines from the file and automatically closes it.<br><b><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#FFAC18">
   * @return {*[]} </font></b>{ <font color="#FFB6D3"><i>*[]</i></font> } <i>Returns an array containing all lines from the file.</i></font>*/
  readAll() { return this.readAll() }
  /**
   * Reads the next line from the file stream.
   * @return {string} Returns a string containing the next line.
   */
  readLine() { return this.readLine() }
}

 /** 
  * Closes the file and saves any written content. The file must be closed after writing operations.
  * @callback CloseFn
  */

/**
 * @param {string} path 
 * @returns {FileMD} 
 */
function file(path) {return file(path)}

// 𝄛𝄛𝄛𝄛𝄛𝄛 OBJECTS 𝄛𝄛𝄛𝄛𝄛𝄛 // <#04A7A4>

// note ────￫ Library <#C678FF>
/** A pseudo class type Library object to mimic memento database's for the purpose of autocompletion etc<br><br>
 * The Library object provides access to library entries and operations. It can be obtained through lib(), libByName(), or libById().
 * @class
 */
class Library {
  // note ────￫ Library.properties <#C678FF>
  /**
   * keep this or jsdoc will complain
   * @param {string} name 
   * @param {string} title 
   * @param {string} id 
   * @param {string} notes 
   */
  constructor(name, title, id, notes) {
    /** <font size=1>the library name
     * @type {string}</font> */
    this.name = name;
    /** <font size=1>the library name (alias for title)
     * @type {string}</font> */
    this.title = title;
    /** <font size=1>unique library identifier
     * @type {string}</font> */
    this.id = id;
    /** <font size=1>library notes (as specified in the library structure)
     * @type {string}</font> */
    this.notes = notes;
  }

  // *−−−⊣ Library.create ⊢−−− // <#69D204>
  /** <font size=1>―――――――――――――――――――――――――――――――――――――――――――――――――――――――――<br>
   * Create a new entry in the library with specified field values.
   * @param {object} values key-value pairs corresponding to new fieldname-field value pairs
   * @return {Entry} returns the newly created entry</font>*/
  create(values) { return lib().create(values) }
  // *−−−⊣ Library.entries ⊢−−− // <#69D204>
  /** <font size=1>―――――――――――――――――――――――――――――――――――――――――――――――――――――――――<br>
   * Get all entries in the library.
   * @return {Entry[]} returns an array of all library entries sorted by creation time (newest first)</font>*/
  entries() { return lib().entries() }
  // *−−−⊣ Library.lastEntry ⊢−−− // <#69D204>
  /** <font size=1>―――――――――――――――――――――――――――――――――――――――――――――――――――――――――<br>
   * Get the most recently created entry.
   * @return {?Entry} returns the newest entry or null if library is empty</font>*/
  lastEntry() { return lib().lastEntry() }
  // *−−−⊣ Library.firstEntry ⊢−−− // <#69D204>
  /** <font size=1>―――――――――――――――――――――――――――――――――――――――――――――――――――――――――<br>
   * Get the oldest entry in the library.
   * @return {?Entry} returns the oldest entry or null if library is empty</font>*/
  firstEntry() { return lib().firstEntry() }
  // *−−−⊣ Library.fields ⊢−−− // <#69D204>
  /** <font size=1>―――――――――――――――――――――――――――――――――――――――――――――――――――――――――<br>
   * Get field names defined in the library.
   * @return {string[]} returns an array of field names in definition order</i></font>*/
  fields() { return lib().fields() }
  // *−−−⊣ Library.find ⊢−−− // <#69D204>
  /** <font size=1>―――――――――――――――――――――――――――――――――――――――――――――――――――――――――<br>
   * Search for entries matching the given query. Performs a search similar to the Memento user interface search. Returns entries sorted by creation time, from newest to oldest.<br><b><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#5BAE98">
   * @param {string} query </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>string</i></font> } — <i>The search query string</i><br><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#FFAC18">
   * @return {Entry[]} </font></b>{ <font color="#FFB6D3"><i>Entry[]</i></font> } <i>Array of Entry objects - entries matching the search criteria</i></font>*/
  find(query) { return lib().find(query) }
  // *−−−⊣ Library.findById ⊢−−− // <#69D204>
  /** <font size=1>―――――――――――――――――――――――――――――――――――――――――――――――――――――――――<br>
   * Find an entry by its unique ID.<br><br>Searches for an entry using its unique identifier. This is the most reliable way to find a specific entry.<br><b><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#5BAE98">
   * @param {string} id </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>string</i></font> } — <i>The unique identifier of the entry</i><br><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#FFAC18">
   * @return {?Entry} </font></b>{ <font color="#FFB6D3"><i>?Entry</i></font> } <i>the entry with the specified ID if found</i></font>*/
  findById(id) { return lib().findById(id) }
  // *−−−⊣ Library.findByKey ⊢−−− // <#69D204>
  /** <font size=1>―――――――――――――――――――――――――――――――――――――――――――――――――――――――――<br>
   * Find an entry by its name field value.<br><br>Searches for an entry using the entry name. The library must be configured to use unique entry names for this method to work reliably.<br><b><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#5BAE98">
   * @param {string} name </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>string</i></font> } — <i>The value of the Entry name field</i><br><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#FFAC18">
   * @return {?Entry} </font></b>{ <font color="#FFB6D3"><i>?Entry</i></font> } <i>the entry with the specified name if found</i></font>*/
  findByKey(name) { return this.findByKey(name) }
  // *−−−⊣ Library.linksTo ⊢−−− // <#69D204>
  /** <font size=1>―――――――――――――――――――――――――――――――――――――――――――――――――――――――――<br>
   * Find entries that contain links to the specified entry.<br>Searches for entries that have a link to the specified entry in any of their Link to Entry fields.<br><b><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#5BAE98">
   * @param {Entry} entry </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>Entry</i></font> } — <i>The entry to search for links to</i><b><font color="#5BAE98"><br><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#FFAC18">
   * @return {Entry[]} </font></b>{ <font color="#FFB6D3"><i>Entry[]</i></font> } <i>entries that link to the specified entry</i></font>*/
  linksTo(entry) { return this.linksTo(entry) }
}

// note ────￫ Entry <#C678FF>
/** A pseudo class type Entry object to mimick memento database's for the purpose of autocompletion etc
 * @class
 */
class Entry {
    /** <font size=1>keep this or jsdoc will complain
   * @param {string} author - ID of the user who created the entry
   * @param {string} creationTime - Date and time when the entry was created
   * @param {boolean} deleted - True if the entry is in the Recycle Bin
   * @param {string} description - Entry description
   * @param {boolean} favorites - True if the entry is in Favorites
   * @param {string} id - Unique entry identifier
   * @param {string} lastModifiedTime - Date and time of last modification
   * @param {string} name - Entry name
   * @param {string} title - Entry name (alias for name)
   * </font> */
  constructor(author, creationTime, deleted, description, favorites, id, lastModifiedTime, name, title) {
    /** ID of the user who created the entry
     * @type {string} */
    this.author = author;
    /** Date and time when the entry was created
     * @type {string}*/
    this.creationTime = creationTime;
    /** True if the entry is in the Recycle Bin
     * @type {boolean} */
    this.deleted = deleted;
    /** Entry description
     * @type {string}*/
    this.description = description;
    /** True if the entry is in Favorites
     * @type {boolean}*/
    this.favorites = favorites;
    /** Unique entry identifier
     * @type {string} */
    this.id = id;
    /** <font size=1>Date and time of last modification
     * @type {object}</font> */
    this.lastModifiedTime = lastModifiedTime;
    /** <font size=1>Entry name
     * @type {string}</font> */
    this.name = name;
    /** <font size=1>Entry name (alias for name)
     * @type {string}</font> */
    this.title = title;
  }
  // 𐄑𐄒𐄗𐄗𐄗 METHODS 𐄗𐄗𐄗𐄒𐄑
  // *−−−⊣ Entry.field ⊢−−− // <#69D204>
  /** <font size=1>―――――――――――――――――――――――――――――――――――――――――――――――――――――――――<br>
   * Get the value of a specified field.<br><b><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#5BAE98">
   * @param {string} name </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>string</i></font> } — <i>Name of the field to retrieve</i><br><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#FFAC18">
   * @return {*} </font></b>{ <font color="#FFB6D3"><i>*</i></font> } <i>The field value in its appropriate type</i></font>*/
  field(name) { return this.field(name) }
  // *−−−⊣ Entry.set ⊢−−− // <#69D204>
  /** <font size=1>―――――――――――――――――――――――――――――――――――――――――――――――――――――――――<br>
   * Set the value of a specified field.<br><b><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#5BAE98">
   * @param {string} name </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>string</i></font> } — <i>Name of the field to update</i><b><font color="#5BAE98">
   * @param {*} value </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>*</i></font> } — <i>Value to set (type must match field type)</i><br><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#FFAC18">
   * @return {void} </font></b>{ <font color="#c1b6ff"><i>void</i></font> }</font>*/
  set(name, value) { this.set(name, value)}
}


/** <font size=1>―――――――――――――――――――――――――――――――――――――――――――――――――――――――――<br>
 * Global function that returns an Http object for making HTTP requests.<br><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#FFAC18">
 * @return {Http} </font></b>{ <font color="#FFB6D3"><i>Http</i></font> } <i>http object</i></font>*/
function http() { return http() }

/**
 * The Http object provides methods for making HTTP requests and managing request headers. It is obtained through the global http() function.
 * @class
 */
class Http {
  constructor(){}
  /**
   * Executes an HTTP GET request to the specified URL.
   * @param url {string} - The complete URL starting with http:// or https://
   * @return {HttpResult} Object containing the response from the HTTP request
   */
  get(url) { return http().get(url); }
  /**
   * Executes an HTTP POST request to the specified URL with the given body content. 
   * @param {string} url - The complete URL starting with http:// or https://
   * @param {string} body - The content to send in the POST request body
   * @return {HttpResult} Object containing the response from the HTTP request
   */
  post(url, body) { return http().post(url, body) }
  /**
   * Executes an HTTP PATCH request to the specified URL with the given body content. 
   * @param {string} url - The complete URL starting with http:// or https://
   * @param {string} body - The content to send in the PATCH request body
   * @return {HttpResult} Object containing the response from the HTTP request
   */
  patch(url, body) { return http().patch(url, body ) }
  /**
   * Executes an HTTP PUT request to the specified URL with the given body content. 
   * @param {string} url - The complete URL starting with http:// or https://
   * @param {string} body - The content to send in the PUT request body
   * @return {HttpResult} Object containing the response from the HTTP request
   */
  put(url, body) { return http().put(url, body) }
  
}

/**
 * Retrieves a specific header from the response.
 * @class
 */
class HttpResult {
  /**
   * @param {string} body 
   * @param {number} code 
   */
  constructor(body, code) {
    /** The response body as text
     * @type string */
    this.body = body;
    /** The HTTP status code of the response (e.g., 200 for success)
     * @type number */
    this.code = code;
  }
  /** <font size=1>―――――――――――――――――――――――――――――――――――――――――――――――――――――――――<br>
   * Retrieves a specific header from the response.<br><b><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><br><b><font color="#5BAE98">
   * @param {string} tag </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>string</i></font> } — <i>The name of the header to retrieve</i><br><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#FFAC18">
   * @return {string} </font></b>{ <font color="#FFB6D3"><i>string</i></font> } <i>The value of the specified header</i></font>*/
  header(tag) { return this.header(tag) }
}


// 𝄚𝄚𝄚𝄚𝄚 ⟢ LINK EVENT 𝄚𝄚𝄚𝄚𝄚 // <#1E90FF>

// 𝄙𝄙𝄙𝄙 ─⟢ after save 𝄙𝄙𝄙𝄙 // <#9370DB>

// fixme−−−⊣	masterLib ⊢−−− // <orangered>
/** <font size=1>―――――――――――――――――――――――――――――――――――――――――――――――――――――――――<br>
 * Returns the library from which the current record was referenced.<br><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#FFAC18">
 * @return {Library} </font></b>{ <font color="#FFB6D3"><i>Library</i></font> } <i>the library from which the current record was referenced.</i></font>*/
function masterLib() { return masterLib() }

// fixme−−−⊣	masterEntry ⊢−−− // <orangered>
/** <font size=1>―――――――――――――――――――――――――――――――――――――――――――――――――――――――――<br>
 * Returns the entry from which the current record was referenced.<br><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#FFAC18">
 * @return {Entry} </font></b>{ <font color="#FFB6D3"><i>Entry</i></font> } <i>the entry from which the current record was referenced.</i></font>*/
function masterEntry() { return masterEntry() }

/** <font size=1>―――――――――――――――――――――――――――――――――――――――――――――――――――――――――<br>
 * Get the value of the attribute for the current reference.<br><b><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#5BAE98">
 * @param {string} name </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>string</i></font> } — <i>attribute name</i><br><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#FFAC18">
 * @return {*} </font></b>{ <font color="#FFB6D3"><i>*</i></font> } <i>the link attribute value</i></font>*/
Entry.prototype.attr = function(name) {
  return this.attr(name);
}

/** <font size=1>―――――――――――――――――――――――――――――――――――――――――――――――――――――――――<br>
 * Set the value of the attribute for the current reference.<br><b><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#5BAE98">
 * @param {string} name </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>string</i></font> } — <i>the attribute name</i><b><font color="#5BAE98">
 * @param {*} value </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>*</i></font> } — <i>the value to set</i><br><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#FFAC18">
 * @return {void} </font></b>{ <font color="#c1b6ff"><i>void</i></font> }</font>*/
Entry.prototype.setAttr = function(name, value) {
  return this.setAttr(name, value);
}

 // 𝄛𝄛𝄛𝄛𝄛𝄛 UI 𝄛𝄛𝄛𝄛𝄛𝄛 // <#04A7A4>
 
// fixme−−−⊣	ui ⊢−−− // <orangered>
/** The ui() method is a JavaScript API provided by Memento Database that grants access to a framework of methods and objects for creating user interfaces (UIs) within Memento widget scripts or dialog boxes in other scripts.<br><br>SAVE STATE: Widgets can be rebuilt after updating libraries, syncing with the cloud, rotating the device, and other events. If you want your view to not reset to its default state (e.g. a text editor), you can set a unique tag for the view.
 * @return {elemUI} */
function ui() { return ui() }

/** @class */
class baseUI {
  constructor() {}
 /** Sets the width of the UI element in pixels.
  * @param {number} pixels */
  width(pixels) { return this.width(pixels) }
  /** Sets the height of the UI element in pixels.
  * @param {number} pixels */
  height(pixels) { return this.height(pixels) }
  /** Sets the width of the UI element to match the parent container’s width.
  * @param {number} pixels */
  width_match_parent(pixels) { return this.width_match_parent(pixels) }
  /** Sets the height of the UI element to match the parent container’s height.
  * @param {number} pixels*/
  height_match_parent(pixels) { return this.height_match_parent(pixels) }
  /** Sets the width of the UI element to wrap the content.
  * @param {number} pixels */
  width_wrap_content(pixels) { return this.width_wrap_content(pixels) }
  /** Sets the height of the UI element to wrap the content.
  * @param {number} pixels */
  height_wrap_content(pixels) { return this.height_wrap_content(pixels) }
  /** Sets the weight of the UI element in a layout.
  * @param {number} pixels */
  weight(pixels) { return this.weight(pixels) }
  /** Sets the tag for the UI element. This tag can be used to find and manipulate the element later during events such as button clicks.
  * @param {string} text */
  tag(text) { return this.tag(text) }
}

/** @extends {baseUI} */
class elemUI {
   /** The layout object is used to group multiple UI objects together within a single view.
   * @param {...layoutUI|pagesUI|textUI|editUI|choiceBoxUI|checkBoxUI|buttonUI|imageUI} children An array of UI objects to be arranged either horizontally in a single row or vertically in a single column.
   * @return {layoutUI} */
  layout(...children) { return this.layout(...children) }
   /** The pages object is used to create a series of pages within the app that display UI elements.
   * @param {...layoutUI|pagesUI|textUI|editUI|choiceBoxUI|checkBoxUI|buttonUI|imageUI} children An array of UI objects to be displayed on separate pages.
   * @return {pagesUI} */
  pages(...children) { return this.pages(...children) }
  
  /** The text object is used to create a text label
   * @param {string?} text The text to be displayed in the label.
   * @return (textUI) */
  text(text) { return this.text(text) }
  /** The editor object is used to create a text editor.
   * @param {string?} [text=""] The initial text to be displayed in the editor.
   * @return {editUI} */
  edit(text) { return this.edit(text) }
  /** The choiceBox object is used to create a choice box UI element within the app.
   * @param {number} selected The index of the item that should be selected by default.
   * @param {string[]} items An array of string values representing the items in the choice box.
   * @return {choiceBoxUI} */
  choiceBox(selected, items) { return this.choiceBox(selected, items) }
  /** The checkbox object is used to create a checkbox UI element.
   * @param {string} title The title or label to be displayed next to the checkbox.
   * @param {boolean} value The initial value of the checkbox (true for checked, false for unchecked).
   * @return {checkBoxUI} */
  checkBox(title, value) { return this.checkBox(title, value) }
  /** The image object is used to create an image UI element.
   * @param {string} url The URL or file path of the image to be displayed. Can also be a link to a memento image field
   * @return {imageUI}
   * @example 
	 * ``` js
   * ui().image(lib().entries()[0].field('Photo')[0]).height(200)
	 * ``` */
  image(url) { return this.image(url) }
}

/** @extends {baseUI} */
class layoutUI extends baseUI {
  /** However, it is possible to display the children horizontally by calling the horizontal() method.
   * @return {layoutUI} */
  horizontal() { return this }
}

/** @extends {baseUI} */
class pagesUI extends baseUI {}

/** @extends {baseUI} */
class textUI extends baseUI {
  /** @param {{color:string|null|undefined, size:number|null|undefined, style:string|null|undefined}} font_settings An object containing font settings.
   * @return {textUI} */
  font({ color, size, style }) { return this.font({color, size, style}) }
}

/** @extends {baseUI} */
class editUI extends baseUI {
  /** The editor object has two properties for retrieving and modifying the text in the editor, respectively.
 * @type {?string?} */
  text="";
  /** @param {{color:string|null|undefined, size:number|null|undefined, style:string|null|undefined}} font_settings An object containing font settings.
   * @return {editUI} */
  font({ color, size, style }) { return this.font({ color, size, style }) }
}

/** @extends {baseUI} */
class choiceBoxUI extends baseUI {
  /** The choiceBox object has one property for retrieving and modifying the selected item.
   * @type {number} */
  selected = 0;
  /** The onChange() method can be used to add a change listener to the choiceBox object. This listener will be called whenever the selected item is changed by the user.
   * @param {(position:number) => choiceBoxUI} onChangeFunc */
  onChange(onChangeFunc) { return this.onChange(onChangeFunc) }
}

/** @extends {baseUI} */
class checkBoxUI extends baseUI {
  /** The checkbox object has one property for retrieving and modifying the value of the checkbox.
   * @type {boolean} */
  checked = false;
  /** The onChange() method can be used to add a change listener to the checkbox object. This listener will be called whenever the value of the checkbox is changed by the user.
   * @param {(value:boolean) => checkBoxUI} onChangeFunc
   * @return {checkBoxUI} */
  onChange(onChangeFunc) { return this.onChange(onChangeFunc)  }
}

/** @extends {baseUI} */
class buttonUI extends baseUI {
  /** The button object is used to create a button within the app.
   * @type {string} title The text to be displayed on the button. */
  title = "";
  /** The action() method can be used to set a callback function for the button. This function will be called when the button is clicked.<br><br>If you want to refresh the libraries list or widgets UI after the button’s action, you can simply return true in the action function.
   * @param {function(): buttonUI} onClick */
  action(onClick) { return this.action(onClick) }
  /** The icon() method can be used to set an icon for the button. If no title is set for the button, a small button with an icon will be displayed.
   * @param {string} name the icon name (accessed through memento's + option in scripts)
   * @return {buttonUI} */
  icon(name) { return this.icon(name) }
}

/** @extends {baseUI} */
class imageUI extends baseUI {}

//! 𝄛𝄛𝄛𝄛𝄛𝄛 dialog 𝄛𝄛𝄛𝄛𝄛𝄛 // <#04A7A4>

/** Creates a dialog builder for constructing and displaying modal dialogs.
 * @return {dialogUI} Returns a Dialog object that can be used to configure and display the dialog. */
function dialog() { return dialog() }

/** @class A builder object for creating and customizing dialog windows. */
class dialogUI {
  constructor(){}
  /** Sets the title of the dialog.
   * @param {string} text The title text to display
   * @return {dialogUI} */
  title(text) { return this.title(text)}
  /** Use either this OR view, not both.<br><br>Sets the main content text of the dialog.
   * @param {string} text The main message text
   * @return {dialogUI} */
  text(text) { return this.text(text)}
  /** Adds a positive action button to the dialog.
   * @param {layoutUI} uiObject A custom UI object to display in the dialog
   * @return {dialogUI} */
  view(uiObject) { return this.view(uiObject)}
  /** Adds a positive action button to the dialog. (far right)
   * @param {string} text The button text
   * @param {function(): void|boolean} callback Function to execute when button is clicked
   * @return {dialogUI} */
  positiveButton(text, callback) { return this.positiveButton(text, callback) }
  /** Adds a negative action button to the dialog. (right middle)
   * @param {string} text The button text
   * @param {function(): void|boolean} callback Function to execute when button is clicked
   * @return {dialogUI} */
  negativeButton(text, callback) { return this.positiveButton(text, callback) }
  /** Adds a neutral action button to the dialog. (left)
   * @param {string} text The button text
   * @param {function(): void|boolean} callback Function to execute when button is clicked
   * @return {dialogUI} */
  neutralButton(text, callback) { return this.positiveButton(text, callback) }
  /** Controls whether the dialog automatically closes after button click.
   * @param {boolean} boolean If false, dialog only closes when callback returns true
   * @return {dialogUI} */
  autoDismiss(boolean) { return this.autoDismiss(boolean) }
  /** Displays the configured dialog.
   * @return {dialogUI} */
  show() { return this }
}