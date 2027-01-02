//

let is_MD = lib() === undefined ? false : true;

let scope;

// fixme−−−⊣	setScope ⊢−−− // <orangered>
function setScope(scope) {
  
}


// !𝄛𝄛𝄛𝄛𝄛𝄛 CHARS 𝄛𝄛𝄛𝄛𝄛𝄛 // <red>
/**
 * class for acquiring various character forms
 * @class
 */
/** class getChar {
  /**
   * @param {string} char - a single character (use escape values for controls)
   */
/**  constructor(char) {
    if (!char || [...char].length !== 1) {
      throw new Error("input must be exactly one character");
    }
    this.char = char;
    // get full unicode code point (supports emojis/surrogate pairs)
    this.codePoint = char.codePointAt(0);
  }
  /** decimal */
 /** get dec() { return this.codePoint; }

  /** hexadecimal */
/**  get hex() { return this.codePoint.toString(16).toUpperCase(); }

     // 3. HTML Named Entity (Fallback to numeric if no named representation exists)
  get htmlNamed() {
    const namedMap = {
      '"': '&quot;', '&': '&amp;', "'": '&apos;', '<': '&lt;', '>': '&gt;',
      ' ': '&nbsp;', '¢': '&cent;', '£': '&pound;', '¤': '&currency;',
      '¥': '&yen;', '¦': '&brvbar;', '§': '&sect;', '¨': '&uml;',
      '©': '&copy;', 'ª': '&ordf;', '«': '&laquo;', '¬': '&not;',
      '®': '&reg;', '¯': '&macr;', '°': '&deg;', '±': '&plusmn;',
      '²': '&sup2;', '³': '&sup3;', '´': '&acute;', 'µ': '&micro;',
      '¶': '&para;', '·': '&middot;', '¸': '&cedil;', '¹': '&sup1;',
      'º': '&ordm;', '»': '&raquo;', '¼': '&frac14;', '½': '&frac12;',
      '¾': '&frac34;', '¿': '&iquest;', '×': '&times;', '÷': '&divide;'
    };
    return namedMap[this.char] || this.htmlDec;
  }
}
/**
 * @typedef {string} CHARSkey
 */
/**
 * @typedef {Object} CHARStype
 * @property {string} esc - common escape sequence
 * @property {number} dec - decimal value. used in SHEETS and EXCEL formulas as CHAR(dec)
 * @property {string} html - 
 */
/**
 * object to hold special char forms. key on unicode name
 */
/**let Chars = {
  /** @type CHARStype */
/**  tab: { esc: "\t", dec: 9, html: { named: ["&Tab;"], dec: undefined, hex: undefined } }
}

*/
// !𝄛𝄛𝄛𝄛𝄛𝄛 VARIABLES 𝄛𝄛𝄛𝄛𝄛𝄛 // <red>
// @ts-ignore
let UD = void 0;

var TYPES = {
  /** included types: undefined, null */
  UDN: new Set(["undefined", "null"]),
  /** included types: boolean, number, string, symbol */
  PRIMITIVE: new Set(["boolean", "number", "string", "symbol"]),
  /** included types: array, scriptablelist */
  ARRAY: new Set(["array", "scriptablelist", "string_array"]),
  /** included types: string, array, scriptablelist */
  LEN: new Set(["string", "array", "scriptablelist"]),
  /** included types:  */
  NO_LEN: new Set(["boolean", "number", "symbol"]),
  /** included types: map, set */
  SIZE: new Set(["map", "set"]),

  /** included types: entry, library, jsdialog, jslistitem, jsusers, jsgeolocation, jscontact*/
  MD: new Set(["entry", "library", "jsdialog", "jslistitem", "jsusers", "jsgeolocation", "jscontact"]),
  /** included TYPES: file, image, drawing */
  MD_FILES: new Set(["file", "image", "drawing"]),
  
        
  // !𝄛𝄛𝄛𝄛𝄛𝄛 COLORS 𝄛𝄛𝄛𝄛𝄛𝄛 // <red>
  /** included types: rgb, rbg */
  RGB: new Set(["rgb", "rbg"]),
  /** included types: hsl, hls, shl, slh, lsh, lhs */
  HSL: new Set(["hsl", "hls", "shl", "slh", "lhs", "lsh"])
}

// !𝄛𝄛𝄛𝄛𝄛𝄛 ERRORLOG 𝄛𝄛𝄛𝄛𝄛𝄛 // <#04A7A4>
let ERROR = "ERROR";
let INVALID = "INVALID";
let MISSING = "MISSING";

let ACCESS = "ACCESS";
let UPDATE = "UPDATE";
let CREATE = "CREATE";
let SET = "SET";
let LINK = "LINK";
let UNLINK = "UNLINK";
let FIND = "FIND";

// !𝄛𝄛𝄛𝄛𝄛𝄛 FLAGS 𝄛𝄛𝄛𝄛𝄛𝄛 // <red>
let POSITIONAL = Symbol("pos");
let STRING = Symbol("isString");

// !𝄛𝄛𝄛𝄛𝄛𝄛 REGEX 𝄛𝄛𝄛𝄛𝄛𝄛 // <red>
let REGEX = {
  hex6: /^#([A-Fa-f0-9]{6})$/,
  /** whitespace many */
  ws: /\s+/,
  /** whitespace excluding newline*/
  ws_x_nl: /[^\S\r\n]+/,
  // *−−−⊣ REGEX.flag ⊢−−− // <#69D204>
  /** <font size=1>―――――――――――――――――――――――――――――――――――――――――――――――――――――――――<br>
   * takes an input regex and adds additional flags<br><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#5BAE98">
   * @param {RegExp} regex </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>regex</i></font> } — <i>the source regex to append flags to</i><b><font color="#5BAE98">
   * @param {string} new_flags </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>string</i></font> } — <i>the new flags to append. multiple flags can be added consecutively, e.g. "gi"</i><br><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#FFAC18">
   * @return {RegExp} </font></b>{ <font color="#FFB6D3"><i>regex</i></font> } <i>the source regex with updated flags</i></font>*/
  flag: (regex, new_flags) => new RegExp(regex.source, regex.flags + new_flags),
  // *−−−⊣ REGEX.get ⊢−−− // <#69D204>
  /**
   * takes a string input and returns the regex safe form
   * @param {string} input - the string to be transformed
   * @return {string} returns a regex formatted string with escaped characters
   */
  get: (input) => input.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'),
  // *−−−⊣ REGEX.getChar ⊢−−− // <#69D204> 
  /**
   * takes a string input and returns the regex safe form for a character class
   * @param {string} input - the string to be transformed
   * @return {string} returns a regex formatted character class with escaped characters
   */
  getChar: (input) => input.replace(/[\\\]\-^]/g, '\\$&')
};
let reg = REGEX;
let flag = REGEX.flag;

// !𝄛𝄛𝄛𝄛𝄛𝄛 COLORS 𝄛𝄛𝄛𝄛𝄛𝄛 // <red>
// note ────￫ Colors <#C678FF>
let Colors = {
  // note ────￫ Colors.names <#C678FF>
  names: {
    // 𝄙𝄙𝄙 MINE 𝄙𝄙𝄙 //
    // note ────￫ contrast <#C678FF>
    ct: {
      red: "#FFCCC2",
      orange: "#FFD580",
      yellow: "#FFFF80",
      limegreen: "#A6FF66",
      green: "#3CF67A",
      cyan: "#66FFFF",
      blue: "#A3E0FF",
      purple: "#DAD2FE",
      pink: "#FDC9E3"
    },
    // 𝄙𝄙𝄙 MEMENTO 𝄙𝄙𝄙 //
    mdmain: '#2DAFA7', // 𝄘𝄘𝄘 mdmain 𝄘𝄘𝄘 // <#2DAFA7>
    mdmainicon: '#2cb0a5', // 𝄘𝄘𝄘 mdmainicon 𝄘𝄘𝄘 // <#2cb0a5>
    mdrobin: '#34BDB6', // 𝄘𝄘𝄘 mdrobin 𝄘𝄘𝄘 // <#34BDB6>
    mdturquoise: '#29ABB8', // 𝄘𝄘𝄘 mdturquoise 𝄘𝄘𝄘 // <#29ABB8>
    mdblue: '#0099CB', // 𝄘𝄘𝄘 mdblue 𝄘𝄘𝄘 // <#0099CB>
    mdbluedark: '#224F60', // 𝄘𝄘𝄘 mdbluedark 𝄘𝄘𝄘 // <#224F60>
    mdbluedarkdark: '#394A51', // 𝄘𝄘𝄘 mdbluedarkdark 𝄘𝄘𝄘 // <#394A51>
    mdbluegreen: '#8bcdc7', // 𝄘𝄘𝄘 mdaquamarine 𝄘𝄘𝄘 // <#85EDBA>
    mdaquamarine: '#85EDBA', // 𝄘𝄘𝄘 mdaquamarine 𝄘𝄘𝄘 // <#85EDBA>
    mdgreen: '#6AAB73', // 𝄘𝄘𝄘 mdgreen 𝄘𝄘𝄘 // <#6AAB73>
    mdyellow: '#EEFF41',
    mdyelloworange: '#FCB84D', // 𝄘𝄘𝄘 mdyelloworange 𝄘𝄘𝄘 // <#FCB84D>
    mdorange: '#EB6B44', // 𝄘𝄘𝄘 mdorange 𝄘𝄘𝄘 // <#EB6B44>
    mdred: '#ED4457', // 𝄘𝄘𝄘 mdred 𝄘𝄘𝄘 // <#ED4457>
    mdgray1: '#c1c1c1', // 𝄘𝄘𝄘 mdgray1 𝄘𝄘𝄘 // <#c1c1c1>
    mdgray2: '#BDBDBD', // 𝄘𝄘𝄘 mdgray2 𝄘𝄘𝄘 // <#BDBDBD>
    mdgray3: '#626262', // 𝄘𝄘𝄘 mdgray3 𝄘𝄘𝄘 // <#626262>
    mdgray4: '#4a4a4a', // 𝄘𝄘𝄘 mdgray4 𝄘𝄘𝄘 // <#4a4a4a>
    mdgray5: '#424242', // 𝄘𝄘𝄘 mdgray5 𝄘𝄘𝄘 // <#424242>
    mdgray6: '#3a3a3a', // 𝄘𝄘𝄘 mdgray6 𝄘𝄘𝄘 // <#3a3a3a>
    mdgray7: '#363636', // 𝄘𝄘𝄘 mdgray7 𝄘𝄘𝄘 // <#363636>
    mdgray8: '#303030', // 𝄘𝄘𝄘 mdgray8 𝄘𝄘𝄘 // <#303030>
    mdgray9: '#212121', // 𝄘𝄘𝄘 mdgray9 𝄘𝄘𝄘 // <#212121>
    
    // 𝄙𝄙𝄙 ICONS 𝄙𝄙𝄙 //
    iconbluegray: '#4E5D72', // 𝄘𝄘𝄘 header4 𝄘𝄘𝄘 // <#ffffff>
    iconbluegraydark: '#465262',
    iconlightblue: '#77B3D5',
    iconlightbluedark: '#6795AD',
    iconaqua: '#77C2AE',
    iconaquadark: '#64A192',
    iconyellow: '#F5CE88',
    iconyellowdark: '#CBAC73',
    iconorange: '#E09A5F',
    iconorangedark: '#B68358',
    iconred: '#C65C5C',
    iconreddark: '#A6504F',
    iconoffwhite: '#DFE0D0',
    iconoffwhitedark: '#B9B9AD',
    icongray: '#D2D2D2',
  
    // dinosoft
    dinored: "#CE412D",
    dinoorangered: "#E56353",
    dinoorangereddark: "#E05B49",
    dinoorange: "#EA8953",
    dinodarkorange: "#D27C4B",
    dinoyellow: "#FCD462",
    dinoyellowdark: "#F6C358",
    dinoaqua: "#44C4A1",
    dinoblue: "#27A2DB",
    dinodarkblue: "#1C75A1",
    dinocerulean: "#69B0EE",
    dinowhite: "#EBF0F3",
    dinodarkwhite: "#EFEFEF",
    dinodarkwhite2: "#E1E6E9",
    dinolightgray: "#D5D6DB",
    dinolightbluegray: "#64798A",
    dinobluegray: "#3A556A",
    dinodarkbluegray: "#2F4859",
    
    
    // 𝄚𝄚𝄚 countries 𝄚𝄚𝄚 // <#32CD32>
    german: '#774700',
    
    // !𝄙𝄙𝄙 GENERAL 𝄙𝄙𝄙 //
    // 𝄘𝄘𝄘 REDS 𝄙𝄙𝄙 // <#FF0000>
  	lightcoral: '#F08080', // 𝄘𝄘𝄘 LIGHTCORAL 𝄘𝄘𝄘 // <#F08080>
  	salmon: '#FA8072',
  	darksalmon: '#E9967A',
  	crimson: '#DC143C',
  	red: '#FF0000',
  	firebrick: '#B22222',
  	darkred: '#8B0000',
  	
  	// 𝄘𝄘𝄘 PINKS 𝄘𝄘𝄘 // <#FF69B4>
  	pink: '#FFC0CB', // 𝄘𝄘𝄘 pink 𝄘𝄘𝄘 // <#FFC0CB>
  	lightpink: '#FFB6C1', // 𝄘𝄘𝄘 lightpink 𝄘𝄘𝄘 // <#FFB6C1>
  	hotpink: '#FF69B4', // 𝄘𝄘𝄘 hotpink 𝄘𝄘𝄘 // <#FF69B4>
  	deeppink: '#FF1493', // 𝄘𝄘𝄘 deeppink 𝄘𝄘𝄘 // <#FF1493>
  	mediumvioletred: '#C71585', // 𝄘𝄘𝄘 mediumvioletred 𝄘𝄘𝄘 // <#C71585>
  	palevioletred: '#DB7093', // 𝄘𝄘𝄘 palevioletred 𝄘𝄘𝄘 // <#DB7093>
  	
  	// 𝄘𝄘𝄘 ORANGES 𝄘𝄘𝄘 // <#FFA500>
  	lightsalmon: '#FFA07A',	// 𝄘𝄘𝄘 lightsalmon 𝄘𝄘𝄘 // <#FFA07A>
  	coral: '#FF7F50',	// 𝄘𝄘𝄘 coral 𝄘𝄘𝄘 // <#FF7F50>
  	tomato: '#FF6347',	// 𝄘𝄘𝄘 tomato 𝄘𝄘𝄘 // <#FF6347>
  	orangered: '#FF4500',	// 𝄘𝄘𝄘 orangered 𝄘𝄘𝄘 // <#FF4500>
  	darkorange: '#FFA500',	// 𝄘𝄘𝄘 darkorange 𝄘𝄘𝄘 // <#FFA500>
  	orange: '#FFA500',	// 𝄘𝄘𝄘 orange 𝄘𝄘𝄘 // <#FFA500>
  	
  	// 𝄘𝄘𝄘 YELLOWS 𝄘𝄘𝄘 // <#FFFF00>
  	gold: '#FFD700',	// 𝄘𝄘𝄘 gold 𝄘𝄘𝄘 // <#FFD700>
  	yellow: '#FFFF00',	// 𝄘𝄘𝄘 yellow 𝄘𝄘𝄘 // <#FFFF00>
  	lightyellow: '#FFFFE0',	// 𝄘𝄘𝄘 lightyellow 𝄘𝄘𝄘 // <#FFFFE0>
  	lemonchiffon: '#FFFACD',	// 𝄘𝄘𝄘 lemonchiffon 𝄘𝄘𝄘 // <#FFFACD>
  	lightgoldenrodyellow: '#FAFAD2',	// 𝄘𝄘𝄘 lightgoldenrodyellow 𝄘𝄘𝄘 // <#FAFAD2>
  	papayawhip: '#FFEFD5',	// 𝄘𝄘𝄘 papayawhip 𝄘𝄘𝄘 // <#FFEFD5>
  	peachpuff: '#FFDAB9',	// 𝄘𝄘𝄘 peachpuff 𝄘𝄘𝄘 // <#FFDAB9>
  	palegoldenrod: '#EEE8AA',	// 𝄘𝄘𝄘 palegoldenrod 𝄘𝄘𝄘 // <#EEE8AA>
  	khaki: '#F0E68C',	// 𝄘𝄘𝄘 khaki 𝄘𝄘𝄘 // <#F0E68C>
  	darkkhaki: '#BDB76B',	// 𝄘𝄘𝄘 darkkhaki 𝄘𝄘𝄘 // <#BDB76B>
  
  	// 𝄘𝄘𝄘 GREENS 𝄘𝄘𝄘 // <#00FF7F>
  	greenyellow: '#ADFF2F',
  	chartreuse: '#7FFF00',
  	lawngreen: '#7CFC00',
  	lime: '#00FF00',
  	limegreen: '#32CD32',
  	palegreen: '#98FB98',
  	lightgreen: '#90EE90',
  	mediumspringgreen: '#00FA9A',
  	springgreen: '#00FF7F',
  	mediumseagreen: '#3CB371',
  	seagreen: '#2E8B57',
  	forestgreen: '#228B22',
  	green: '#008000',
  	darkgreen: '#006400',
  	yellowgreen: '#9ACD32',
  	olivedrab: '#6B8E23',
  	olive: '#808000',
  	darkolivegreen: '#556B2F',
  	// 𝄘𝄘𝄘 TEALS 𝄘𝄘𝄘 // <#40E0D0>
  	mediumaquamarine: '#66CDAA',
  	darkseagreen: '#8FBC8B',
  	lightseagreen: '#20B2AA',
  	darkcyan: '#008B8B',
  	teal: '#008080',
  	aqua: '#00FFFF',
  	cyan: '#00FFFF',
  	lightcyan: '#E0FFFF',
  	paleturquoise: '#AFEEEE',
  	aquamarine: '#7FFFD4',
  	turquoise: '#40E0D0',
  	mediumturquoise: '#48D1CC',
  	darkturquoise: '#00CED1',
  	cadetblue: '#5F9EA0',
  	
  	// 𝄘𝄘𝄘 BLUES 𝄘𝄘𝄘 // <#00BFFF>
  	steelblue: '#4682B4', // 𝄘𝄘𝄘 steelblue 𝄘𝄘𝄘 // <#4682B4>
  	lightsteelblue: '#B0C4DE', // 𝄘𝄘𝄘 lightsteelblue 𝄘𝄘𝄘 // <#B0C4DE>
  	powderblue: '#B0E0E6', // 𝄘𝄘𝄘 powderblue 𝄘𝄘𝄘 // <#B0E0E6>
  	lightblue: '#ADD8E6', // 𝄘𝄘𝄘 lightblue 𝄘𝄘𝄘 // <#ADD8E6>
  	skyblue: '#87CEEB', // 𝄘𝄘𝄘 skyblue 𝄘𝄘𝄘 // <#87CEEB>
  	lightskyblue: '#87CEFA', // 𝄘𝄘𝄘 lightskyblue 𝄘𝄘𝄘 // <#87CEFA>
  	deepskyblue: '#00BFFF', // 𝄘𝄘𝄘 deepskyblue 𝄘𝄘𝄘 // <#00BFFF>
  	dodgerblue: '#1E90FF', // 𝄘𝄘𝄘 dodgerblue 𝄘𝄘𝄘 // <#1E90FF>
  	cornflowerblue: '#6495ED', // 𝄘𝄘𝄘 cornflowerblue 𝄘𝄘𝄘 // <#6495ED>
  	royalblue: '#41690', 
  	blue: '#0000FF', 
  	mediumblue: '#0000CD', 
  	darkblue: '#00008B', 
  	navy: '#000080', 
  	midnightblue: '#191970', 
  	
  	// 𝄘𝄘𝄘 PURPLES 𝄘𝄘𝄘 // <#9932CC>
  	lavender: '#E6E6FA', // 𝄘𝄘𝄘 lavender 𝄘𝄘𝄘 // <#E6E6FA>
  	thistle: '#D8BFD8',  // 𝄘𝄘𝄘 thistle 𝄘𝄘𝄘 // <#D8BFD8>
  	plum: '#DDA0DD', // 𝄘𝄘𝄘 plum 𝄘𝄘𝄘 // <#DDA0DD>
  	violet: '#EE82EE', // 𝄘𝄘𝄘 violet 𝄘𝄘𝄘 // <#EE82EE>
  	orchid: '#DA70D6', // 𝄘𝄘𝄘 orchid 𝄘𝄘𝄘 // <#DA70D6>
  	fuchsia: '#FF00FF', // 𝄘𝄘𝄘 fuchsia 𝄘𝄘𝄘 // <#FF00FF>
  	magenta: '#FF00FF', // 𝄘𝄘𝄘 lavender 𝄘𝄘𝄘 // <#FF00FF>
  	mediumorchid: '#BA55D3', // 𝄘𝄘𝄘 mediumorchid 𝄘𝄘𝄘 // <#BA55D3>
  	mediumpurple: '#9370DB', // 𝄘𝄘𝄘 mediumpurple 𝄘𝄘𝄘 // <#9370DB>
  	rebeccapurple: '#663399', // 𝄘𝄘𝄘 rebeccapurple 𝄘𝄘𝄘 // <#663399>
  	blueviolet: '#8A2BE2', // 𝄘𝄘𝄘 blueviolet 𝄘𝄘𝄘 // <#8A2BE2>
  	darkviolet: '#9400D3', // 𝄘𝄘𝄘 darkviolet 𝄘𝄘𝄘 // <#9400D3>
  	darkorchid: '#9932CC', // 𝄘𝄘𝄘 darkorchid 𝄘𝄘𝄘 // <#9932CC>
  	darkmagenta: '#8B008B', // 𝄘𝄘𝄘 darkmagenta 𝄘𝄘𝄘 // <#8B008B>
  	purple: '#800080', // 𝄘𝄘𝄘 purple 𝄘𝄘𝄘 // <#800080>
  	indigo: '#4B0082', // 𝄘𝄘𝄘 indigo 𝄘𝄘𝄘 // <#4B0082>
  	slateblue: '#6A5ACD', // 𝄘𝄘𝄘 slateblue 𝄘𝄘𝄘 // <#6A5ACD>
  	darkslateblue: '#483D8B', // 𝄘𝄘𝄘 darkslateblue 𝄘𝄘𝄘 // <#483D8B>
  	mediumslateblue: '#7B68EE', // 𝄘𝄘𝄘 mediumslateblue 𝄘𝄘𝄘 // <#7B68EE>
  	
  	// 𝄘𝄘𝄘 BROWNS 𝄘𝄘𝄘 // <#A0522D>
  	cornsilk: '#FFF8DC',
  	blanchedalmond: '#FFEBCD',
  	bisque: '#FFE4C4',
  	wheat: '#F5DEB3',
  	burlywood: '#DEB887',
  	tan: '#D2B48C',
  	rosybrown: '#BC8F8F',
  	sandybrown: '#F4A460',
  	goldenrod: '#DAA520',
  	darkgoldenrod: '#B8860B',
  	peru: '#CD853F',
  	chocolate: '#D2691E',
  	saddlebrown: '#8B4513',
  	sienna: '#A0522D',
  	brown: '#A52A2A',
  	maroon: '#800000',
  	
  	// 𝄘𝄘𝄘 WHITES 𝄘𝄘𝄘 //
  	white: '#FFFFFF',
  	snow: '#FFFAFA',
  	honeydew: '#F0FFF0',
  	mintcream: '#F5FFFA',
  	azure: '#F0FFFF',
  	aliceblue: '#F0F8FF',
  	ghostwhite: '#F8F8FF',
  	whitesmoke: '#F5F5F5',
  	seashell: '#FFF5EE',
  	beige: '#F5F5DC',
  	oldlace: '#FDF5E6',
  	floralwhite: '#FFFAF0',
  	ivory: '#FFFFF0',
  	antiquewhite: '#FAEBD7',
  	linen: '#FAF0E6',
  	lavenderblush: '#FFF0F5',
  	mistyrose: '#FFE4E1',
  	
  	// 𝄘𝄘𝄘 GRAYS 𝄘𝄘𝄘 // <#C0C0C0>
  	gainsboro: '#DCDCDC',
  	lightgray: '#D3D3D3',
  	silver: '#C0C0C0',
  	darkgray: '#A9A9A9',
  	gray: '#808080',
  	dimgray: '#696969',
  	lightslategray: '#778899',
  	slategray: '#708090',
  	darkslategray: '#2F4F4F',
  	black: '#000000'
  },
  // note ────￫ ranges <#C678FF>
  ranges: {
    reds: [355, 10],
    red_oranges: [11, 20],
    oranges: [21, 40],
    orange_yellows: [41, 50],
    yellows: [51, 60],
    yellow_greens: [61, 80],
    greens: [81, 140],
    green_cyans: [141, 169],
    cyans: [170, 200],
    cyan_blues: [201, 220],
    blues: [221, 260],
    blue_magentas: [261, 280],
    magentas: [281, 320],
    magenta_pinks: [321, 330],
    pinks: [331, 345],
    pink_reds: [346, 355]
  },
  // *−−−⊣  Colors.getHex ⊢−−− // <#69D204>
  /** <font size=1>―――――――――――――――――――――――――――――――――――――――――――――――――――――――――<br>
   * get a hex formatted color from a hex number or named color<br><b><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#5BAE98">
   * @param {string} input </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>string</i></font> } — <i>the hex or named color</i><br><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#FFAC18">
   * @return {string} </font></b>{ <font color="#FFB6D3"><i>string</i></font> } <i>hex formatted color</i></font>*/
  getHex(input) {
    let regex = /^#?([0-9A-F]{3}|[0-9A-F]{4}|[0-9A-F]{6}|[0-9A-F]{8})$/i
  
    if (regex.test(input)) {
      if (input[0] === "#") return input;
      else return`#${input}`;
    }
    else if (Object.keys(this.names).includes(input))
      return this.names[input];
    else
      return nb.err(`Input "${input}" is not a valid hex or CSS named color. Returning default color white.`, line(), { return_val:"#FFFFFF" });
  }
}
let c = Colors.names;