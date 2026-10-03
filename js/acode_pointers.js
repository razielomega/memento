/** @return {string} */
function file(file_name) { return file(file_name)}

/** @class */
// @ts-ignore
class File {
  constructor() {
    
  }
}

/** <font size=1>―――――――――――――――――――――――――――――――――――――――――――――――――――――――――
 * description
 * <b><font color="#696C75">⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#5BAE98">
 * @param {string} msg </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>string</i></font> } — <i></i><b><font color="#5BAE98">
 * </b></font><br><font color="#696C75">⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#FFAC18"></i></font>*/
function log(msg) {}

/** <font size=1>―――――――――――――――――――――――――――――――――――――――――――――――――――――――――
 * description
 * <b><font color="#696C75">⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#5BAE98">
 * @param {string} msg </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>string</i></font> } — <i></i><b><font color="#5BAE98">
 * </b></font><br><font color="#696C75">⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#FFAC18"></i></font>*/
function message(msg) {}

/** <font size=1>―――――――――――――――――――――――――――――――――――――――――――――――――――――――――
 * Get the Library object of the current event.
 * <font color="#696C75">⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#FFAC18">
 * @return {Library} </font></b>{ <font color="#FFB6D3"><i>Library</i></font> } <i>the current library</i></font>*/
function lib() { return lib() }

/** <font size=1>―――――――――――――――――――――――――――――――――――――――――――――――――――――――――
 * Find a library by its name. Requires appropriate security permissions to access the library.
 * <font color="#696C75">⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#5BAE98">
 * @param {string} name </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>string</i></font> } — <i>The name of the library to find</i><font color="#696C75">⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#FFAC18">
 * @return {Library|null} </font></b>{ <font color="#FFB6D3"><i>Library|null</i></font> } <i>the library with the specified name if found. null if library not found or permissions are insufficient.</i></font>*/
function libByName(name) { return libByName(name) };

/** <font size=1>―――――――――――――――――――――――――――――――――――――――――――――――――――――――――
 * Find a library by its ID. Requires appropriate security permissions to access the library. More reliable than libByName() as IDs don’t change when libraries are renamed.
 * <font color="#696C75">⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#5BAE98">
 * @param {string} id </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>string</i></font> } — <i>The ID of the library to find</i><font color="#696C75">⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#FFAC18">
 * @return {Library} </font></b>{ <font color="#FFB6D3"><i>Library</i></font> } <i>the library with the specified ID if found. null if library not found or permissions are insufficient.</i></font>*/
function libById(id) { return libById(id) };

/**
 * A pseudo class type Library object to mimick memento database's for the purpose of autocompletion etc
 * @class
 */
class Library {
  /** <font size=1>
   * @param {string} name - name of the library
   * @param {string} title - name of the library (alias for name)
   * @param {string} id - unique identifier; 
   * @param {string} notes - library notes (as specified in the library structure)</font>
   */
  constructor(name, title, id, notes) {
    /** <font size=1><table style="font-size: 10px; width:100%;">
     * <tr><td style="width:20%; color:#47B9FF; font-size:12px; font-weight: bold; ">name</td><td style="width:28%"; ">{<font color="#FFDE70">string</font>}</td><td>the library name</td></table><i>
     * @type {string}</i></font> */
    this.name = name;
    /** <font size=1><table style="font-size: 10px; width:100%;">
     * <tr><td style="width:20%; color:#47B9FF; font-size:12px; font-weight: bold; ">title</td><td style="width:28%"; ">{<font color="#FFDE70">string</font>}</td><td>the library name (alias for title)</td></table><i>
     * @type {string}</i></font> */
    this.title = title;
    /** <font size=1><table style="font-size: 10px; width:100%; ">
     * <tr><td style="width:20%; color:#47B9FF; font-size:12px; font-weight: bold; ">id</td><td style="width:28%"; ">{<font color="#FFDE70">string</font>}</td><td>unique library identifier</td></table><i>
     * @type {string}</i></font> */
    this.id = id;
    /** <font size=1><table style="font-size: 10px; width:100%; ">
     * <tr><td style="width:20%; color:#47B9FF; font-size:12px; font-weight: bold; ">notes</td><td style="width:28%"; ">{<font color="#FFDE70">string</font>}</td><td>library notes (as specified in the library structure)</td></table><i>
     * @type {string}</i></font> */
    this.notes = notes;
  }

  /** <font size=1><style>.jsdoc { width: 105%; border-collapse: collapse; }.jsdoc tr { border-bottom: 1px dotted #ffffff11; }.jsdoc tr:last-child td { padding-top: 6px; padding-bottom: 6px;}.jsdoc tr:nth-last-child(2) td { padding-bottom: 4px }.jsdoc td { padding: 4px 6px; }.jsdoc td:first-child { border-top: hidden; padding: 0px 0px; }
   * .jsdoc td:first-child { width: 3% ; }
   * .jsdoc td:nth-child(2) { width: 15% ; }
   * .jsdoc td:nth-child(3) { width: 25% ; }
   * .jsdoc td:nth-child(4) { width: 25% ; }</style>
   * <table class="jsdoc">
   * <tr><td></td><td rowspan=2 style="width: 20%; color: #47B9FF; font-weight: bold;">values</td><td>{<font color="#40E27E">object</font>}</td><td><font color="#75F4FF"></font></td><td></td></tr>
   * <tr><td></td><td colspan=3>key-value pairs corresponding to new fieldname-field value pairs</td></tr>
   * <tr style="background-color:#00FFD511; border-bottom: hidden; border-top: hidden; "><td></td><td rowspan=2 style="color: #E2A8FF">return ≻</font></td><td>{{<font color="#00C7B0">entry</font>}}</td><td></td><td></td></tr>
   * <tr style="background-color:#00FFD511; border-bottom: hidden; border-top: hidden; "><td></td><td colspan=3>returns the newly created entry</td></tr>
   * </table>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯<i>
   * @param {object} values key-value pairs corresponding to new fieldname-field value pairs
   * @return {Entry} returns the newly created entry </i></font>*/
  create(values) { return lib().create(values) }
  /** <font size=1>Gets all the entries in a Library
   * ⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯
   * <style>.jsdoc { width: 105%; border-collapse: collapse; }.jsdoc tr { border-bottom: 1px solid #ffffff11; }.jsdoc tr:last-child td { padding-top: 6px; padding-bottom: 6px;}.jsdoc tr:nth-last-child(2) td { padding-bottom: 4px }.jsdoc td { padding: 4px 6px; }.jsdoc td:first-child { border-top: hidden; padding: 0px 0px; }
   * .jsdoc td:nth-child(4) { width: 8% ; color: #75F4FF; }</style>
   * <table class="jsdoc">
   * <tr style="background-color: #00FFD511; border-bottom: hidden; border-top: hidden; "><td></td><td rowspan=2 style="color: #E2A8FF; width:20%;">return ≻</font></td><td>{<font color="#00C7B0">Entry</font><font color="#8BEB47">[]</font>}</td><td></td></tr>
   * <tr style="background-color: #00FFD511; border-bottom: hidden; border-top: hidden; "><td></td><td colspan=2>returns an array of all library entries sorted by creation time (newest first)</td></tr>
   * </table>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯<i>
   * @return {Entry[]} returns an array of all library entries sorted by creation time (newest first)</i></font>*/
  entries() { return lib().entries() }
  /** <font size=1>Gets the most recently created entry
   * ⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯
   * <style>.jsdoc { width: 105%; border-collapse: collapse; }.jsdoc tr { border-bottom: 1px solid #ffffff11; }.jsdoc tr:last-child td { padding-top: 6px; padding-bottom: 6px;}.jsdoc tr:nth-last-child(2) td { padding-bottom: 4px }.jsdoc td { padding: 4px 6px; }.jsdoc td:first-child { border-top: hidden; padding: 0px 0px; }
   * .jsdoc td:nth-child(4) { width: 8% ; color: #75F4FF; }</style>
   * <table class="jsdoc">
   * <tr style="background-color: #00FFD511; border-bottom: hidden; border-top: hidden; "><td></td><td rowspan=2 style="color: #E2A8FF; width:20%;">return ≻</font></td><td>{<font color="#00C7B0">Entry</font> | <font color="#F69879">null</font>}</td><td></td></tr>
   * <tr style="background-color: #00FFD511; border-bottom: hidden; border-top: hidden; "><td></td><td colspan=2> returns the newest entry or null if library is empty</td></tr>
   * </table>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯<i>
   * @return {Entry|null} returns the newest entry or null if library is empty</i></font>*/
  lastEntry() { return lib().lastEntry() }
  /** <font size=1>Gets the oldest entry in the library.
   * ⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯
   * <style>.jsdoc { width: 100%; border-collapse: collapse; }.jsdoc td { padding: 4px 6px; }</style>
   * <table class="jsdoc">
   * <tr style="background-color: #00FFD511; border-bottom: hidden; border-top: hidden; "><td></td><td rowspan=2 style="color: #E2A8FF; width:20%;">return ≻</font></td><td>{ <font color="#00C7B0">Entry</font> | <font color="#F69879">null</font> }</td><td></td></tr>
   * <tr style="background-color: #00FFD511; border-bottom: hidden; border-top: hidden; "><td></td><td colspan=2> returns the oldest entry or null if library is empty</td></tr>
   * </table>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯<i>
   * @return {Entry|null} returns the oldest entry or null if library is empty</i></font>*/
  firstEntry() { return lib().firstEntry() }
  /** <font size=1>Get field names defined in the library.
   * ⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯<style>.jsdoc { width: 105%; border-collapse: collapse; }.jsdoc td { padding: 4px 6px; }</style>
   * <table class="jsdoc">
   * <tr style="background-color: #FFDE7011; border-bottom: hidden; border-top: hidden; "><td></td><td rowspan=2 style="color: #E2A8FF; width:20%;">return ≻</font></td><td>{ <font color="#FFDE70">string</font><font color="#8BEB47">[]</font> }</td><td>[]</td></tr>
   * <tr style="background-color: #FFDE7011; border-bottom: hidden; border-top: hidden; "><td></td><td colspan=2>returns an array of field names in definition order</td></tr>
   * </table>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯<i>
   * @return {string[]} returns an array of field names in definition order</i></font>*/
  fields() { return lib().fields() }
}

/**
 * A pseudo class type Entry object to mimick memento database's for the purpose of autocompletion etc
 * @class
 */
class Entry {
  /** <font size=1>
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
    /** <font size=1><table style="font-size: 10px; width:100%;">
     * <tr><td style="width:20%; color:#47B9FF; font-size:12px; font-weight: bold; ">author</td><td style="width:28%"; ">{ string }</td><td></td><td>ID of the user who created the entry</td></table><i>
     * @type {string}</i></font> */
    this.author = author;
    /** <font size=1><table style="font-size: 10px; width:100%;">
     * <tr><td style="width:20%; color:#47B9FF; font-size:12px; font-weight: bold; ">creationTime</td><td style="width:28%"; ">{ string }</td><td></td><td>Date and time when the entry was created</td></table><i>
     * @type {string}</i></font> */
    this.creationTime = creationTime;
    /** <font size=1><table style="font-size: 10px; width:100%;">
     * <tr><td style="width:30%; color:#47B9FF; font-size:12px; font-weight: bold; ">deleted</td><td style="width:28%"; ">{ boolean }</td><td></td><td>True if the entry is in the Recycle Bin</td></table><i>
     * @type {boolean}</i></font> */
    this.deleted = deleted;
    /** <font size=1><table style="font-size: 10px; width:100%;">
     * <tr><td style="width:35%; color:#47B9FF; font-size:12px; font-weight: bold; ">description</td><td style="width:28%"; ">{ string }</td><td></td><td>Entry description</td></table><i>
     * @type {string}</i></font> */
    this.description = description;
    /** <font size=1><table style="font-size: 10px; width:100%;">
     * <tr><td style="width:35%; color:#47B9FF; font-size:12px; font-weight: bold; ">favorites</td><td style="width:28%"; ">{ boolean }</td><td></td><td>True if the entry is in Favorites</td></table><i>
     * @type {boolean}</i></font> */
    this.favorites = favorites;
    /** <font size=1><table style="font-size: 10px; width:100%;">
     * <tr><td style="width:20%; color:#47B9FF; font-size:12px; font-weight: bold; ">id</td><td style="width:28%"; ">{ string }</td><td></td><td>Unique entry identifier</td></table><i>
     * @type {string}</i></font> */
    this.id = id;
    /** <font size=1><table style="font-size: 10px; width:100%;">
     * <tr><td style="width:39%; color:#47B9FF; font-size:12px; font-weight: bold; ">lastModifiedTime</td><td style="width:28%"; ">{ string }</td><td></td><td>Date and time of last modification</td></table><i>
     * @type {string}</i></font> */
    this.lastModifiedTime = lastModifiedTime;
    /** <font size=1><table style="font-size: 10px; width:100%;">
     * <tr><td style="width:20%; color:#47B9FF; font-size:12px; font-weight: bold; ">name</td><td style="width:28%"; ">{ string }</td><td></td><td>Entry name</td></table><i>
     * @type {string}</i></font> */
    this.name = name;
    /** <font size=1><table style="font-size: 10px; width:100%;">
     * <tr><td style="width:20%; color:#47B9FF; font-size:12px; font-weight: bold; ">title</td><td style="width:28%"; ">{ string }</td><td></td><td>Entry name (alias for name)</td></table><i>
     * @type {string}</i></font> */
    this.title = title;
  }
// 𐄑𐄒𐄗𐄗𐄗 METHODS 𐄗𐄗𐄗𐄒𐄑
}

/** <font size=1>―――――――――――――――――――――――――――――――――――――――――――――――――――――――――<br>
 * Global function that returns an Http object for making HTTP requests.
 * <font color="#696C75">⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#FFAC18">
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
  /** <font size=1>―――――――――――――――――――――――――――――――――――――――――――――――――――――――――
   * Retrieves a specific header from the response.<br><b><font color="#696C75">⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><br><b><font color="#5BAE98">
   * @param {string} tag </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>string</i></font> } — <i>The name of the header to retrieve</i><br><font color="#696C75">⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#FFAC18">
   * @return {string} </font></b>{ <font color="#FFB6D3"><i>string</i></font> } <i>The value of the specified header</i></font>*/
  header(tag) { return this.header(tag) }
}