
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
  ARRAY: new Set(["array", "scriptablelist"]),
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
/*jslint maxerr: 50000, white: true, browser: true */
// @ts-check



// !𝄛𝄛𝄛𝄛𝄛𝄛 DEBUG 𝄛𝄛𝄛𝄛𝄛𝄛 // <red>
// note ────￫ nb <#C678FF>
/** NOTA BENE - collector for logs */
let nb = {
  /** default is false, set true for debug */
  tracing: false,
  // *−−−⊣ nb.err ⊢−−− // <#69D204>
  /** <font size=1>―――――――――――――――――――――――――――――――――――――――――――――――――――――――――<br>
   * logs an error<br><b><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#5BAE98">
   * @param {string} msg </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>string</i></font> } — <i>the error message</i><b><font color="#5BAE98">
   * @param {string} lineno </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>string</i></font> } — <i>the line number</i><b><font color="#5BAE98">
   * @param {Object[]} args </font></b><font color="#EDDEAA">✧</font> — { <font color="#FFB6D3"><i>Object[]</i></font> } — <i>optional parameters</i><b><font color="#D5BAEE">
   * @param {?*} [args[].return_val] </font></b><font color="#EDDEAA">✧</font> — { <font color="#FFB6D3"><i>?*</i></font> } — <i>the value to return, if specified</i><b><font color="#D5BAEE">
   * @param {string|unknown} [args[].error=""] </font></b><font color="#EDDEAA">✧</font> — { <font color="#FFB6D3"><i>string</i></font> } — <i>the thrown error if called from a try catch</i><b><font color="#D5BAEE">
   * @param {0 | 1} [args[].toggle=1] </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>enum</i></font> }《&nbsp;<font color="#FEC85B">0</font> | [&nbsp;<font color="#75F4FF">1</font>&nbsp;]&nbsp;》— <i>toggle whether the error logs</i></font><br><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font size=1><font color="#FFAC18">
   * @return {*} </font></b>{ <font color="#FFB6D3"><i>*</i></font> } <i>returns a value if specified</i></font>*/
  err(msg, lineno, ...args) {
    /** @type {{return_val?:?*, error:string, toggle:number}} */
    let defaults = { return_val: undefined, error: "", toggle: 1 };
    let { return_val, error, toggle } = pna(args, defaults);
   
    return this.parse(msg, lineno, return_val, error, toggle);
  },
  // *−−−⊣ nb.trace ⊢−−− // <#69D204>
  /** <font size=1>―――――――――――――――――――――――――――――――――――――――――――――――――――――――――<br>
   * only prints when tracing set to true<br><b><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#5BAE98">
   * @param {string} msg </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>string</i></font> } — <i>the message to prijt</i><b><font color="#5BAE98">
   * @param {string} lineno </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>string</i></font> } — <i>the line number of the error</i><b><font color="#5BAE98">
   * @param {Object[]} args </font></b><font color="#EDDEAA">✧</font> — { <font color="#FFB6D3"><i>Object[]</i></font> } — <i>optional parameters</i><b><font color="#D5BAEE">
   * @param {*} [args[].return_val] </font></b><font color="#EDDEAA">✧</font> — { <font color="#FFB6D3"><i>*</i></font> } — <i>optional return value</i><b><font color="#D5BAEE">
   * @param {string} [args[].error] </font></b><font color="#EDDEAA">✧</font> — { <font color="#FFB6D3"><i>string</i></font> } — <i>try catch error</i><b><font color="#D5BAEE">
   * @param {0 | 1} [args[].toggle] </font></b><font color="#EDDEAA">✧</font> — { <font color="#FFB6D3"><i>0 | 1</i></font> } 《&nbsp;[&nbsp;<font color="#75F4FF">0</font>&nbsp;] | <font color="#FEC85B">1</font>&nbsp;》— <i>toggle for whether to log this error:<br>→ 0 = no displayed<br>→ 1 = display</i><br><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#FFAC18">
   * @return {*} </font></b>{ <font color="#FFB6D3"><i>*</i></font> } <i>optional return value if specified</i></font>*/
  trace(msg, lineno, ...args) {
    let defaults = { return_val: undefined, error: "", toggle: 0 };
    let { return_val, error, toggle } = pna(args, defaults);
  
    if (this.tracing && toggle === 1)
      return this.parse(msg, lineno, return_val, error, toggle);
    else
      return return_val;
  },
  /**
   * @param {string} lineno 
   * @param {*} return_val 
   * @return void
   */
  // *−−−⊣ nb.wtf ⊢−−− // <#69D204>
  wtf(lineno, return_val) {
    this.err(`IDK how you got here but something went wrong`, lineno, return_val);
  },
  // *−−−⊣ nb.update ⊢−−− // <#69D204>
  /**
   * @param {Entry} entry 
   * @param {string} type 
   *
   */
  /*update(entry, type) {
    let f_date = `<font color=${c.ct.blue}>${now()}</font>`;
    let types = {
      ERROR: { color: c.ct.red, msg: `General error: `},
      ACCESS: { color: c.ct.red, msg: `Error accessing {fld} "{value}"`},
      INVALID: { color: c.ct.orange, msg: `Invalid `},
      MISSING: { color: c.ct.yellow, msg: "Could not find"},
      UPDATED: { color: c.ct.limegreen, msg: ""},
      ADDED: { color: c.ct.limegreen, msg: ""},
      LINKED: { color: c.ct.green, msg: ""},
      DELETED: { color: c.ct.pink, msg: ""},
      UNLINKED: { color: c.ct.pink, msg: ""}
    }
  },*/
  // *−−−⊣ nb.printFull ⊢−−− // <#69D204>
  /**
   * @param {string} [msg=""]
   * @param {string} [lineno=""]
   * @param {string} [error=""]
   */
  printFull(msg="", lineno, error="") {
    if (msg !== "") msg = `⸨${msg}⸩`;
    if (error !== "") error = `⟦${error}⟧`;

    // @ts-ignore
    print([msg, lineno.log, error]
      .filter(Boolean)
      .join(" ✦ "));
  },
  // *−−−⊣ nb.parse ⊢−−− // <#69D204>
  /**
   * @param {string} msg 
   * @param {string} lineno 
   * @param {*} return_val 
   * @param {string} error 
   * @param {number} toggle 
   * @return {*}
   */
  parse(msg, lineno, return_val, error, toggle) {
    if(toggle === 1) 
      this.printFull(msg, lineno, error);
    return return_val;
  }
}

// fixme−−−⊣	zeroCheck ⊢−−− // <orangered>
/** <font size=1>―――――――――――――――――――――――――――――――――――――――――――――――――――――――――<br>
 * a function that tests if the input is zero, undefined, null, or empty<br><b><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#5BAE98">
 * @param {*} input </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>*</i></font> } — <i>the input to test</i><br><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#FFAC18">
 * @return {boolean} </font></b>{ <font color="#FFB6D3"><i>boolean</i></font> } <i>whether the input passes or not</i></font>*/
function zeroCheck(input) {
  if (input === 0) return nb.trace("error: input is zero", line(), { return_val:false });
  else if (!val(input)) return nb.trace("error: invalid input", line(), {return_val:false });
  else return true;
}   

let nnb = {
  /** 
  */
  info: {  },
  warn: {},
  error: {},
  crit: {
  /** <font size=1>―――――――――――――――――――――――――――――――――――――――――――――――――――――――――<br>
   * crit fail<br><b><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#5BAE98">
   * @param {ACCESS|SET|CREATE|LINK|UNLINK|FIND} type </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>string</i></font> } — <i>"failed to TYPE variable name..."</i><b><font color="#5BAE98">
   * @param {string} lineno </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>string</i></font> } — <i>the line number, call as line()</i><b><font color="#5BAE98">
   * @param {Record<string, any>} vars </font></b><font color="#EDDEAA">✧</font> — { <font color="#FFB6D3"><i>Record<string, any></i></font> } — <i>option variables</i><b><font color="#5BAE98">
   * @param {Entry} [entry=ent] </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>Entry</i></font> } [&nbsp;<font color="#75F4FF">ent</font>&nbsp;] — <i>the entry to access</i><b><font color="#5BAE98">
   * @param {Library} [library=libr] </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>Library</i></font> } [&nbsp;<font color="#75F4FF">libr</font>&nbsp;] — <i>the library to access</i><br><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#FFAC18">
   * @return {void} </font></b>{ <font color="#FFB6D3"><i>void</i></font> } <i>void</i></font>*/
    fail(type, lineno, error, entry=ent, library=libr) {
      let message = `Failed to ${type.toLowerCase()}`
    }
  },
  parse: {
    /**
   * Logs one or more variables' names and values as an error, with an optional custom message.
   * @param {Record<string, any>} vars - An object of variables wrapped in curly braces (e.g., `{ userScore, userProfile }`).
   * @param {string} [customMessage] - Optional context or error description to display first.
   * @returns {void}
   */
    format(lineno, vars) {
      for (let [var_name, var_val] of Object.entries(vars)) {
        const formattedValue =
          typeof var_val === "object" && var_val !== null
            ? JSON.stringify(var_val)
            : var_val;
      }
    }
  }
}

// note ────￫ math <#C678FF>
let m = {
  // *−−−⊣  math.round ⊢−−− // <#69D204>
  /** 
   * @param {number} input
   * @param {number} places
   * @return {number}
   */
  round: (input, places) => Math.round(input * Math.pow(10, places)) / Math.pow(10, places),
  // adds a sequence of numbers
  /** <font size=1>―――――――――――――――――――――――――――――――――――――――――――――――――――――――――<br>
   * sums the values in a sequence<br><b><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#5BAE98">
   * @param {number} start </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>number</i></font> } — <i>the first value in the sorted sequence</i><b><font color="#5BAE98">
   * @param {number} end </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>number</i></font> } — <i>the last value in the sorted sequence</i><b><font color="#5BAE98">
   * @param {number} [step=1] </font></b><font color="#EDDEAA">✧</font> — { <font color="#FFB6D3"><i>number</i></font> } [&nbsp;<font color="#75F4FF">1</font>&nbsp;] — <i>optional step size between each value in the range</i><b><font color="#5BAE98">
   * @param {number} [multiplier=1] </font></b><font color="#EDDEAA">✧</font> — { <font color="#FFB6D3"><i>number</i></font> } [&nbsp;<font color="#75F4FF">1</font>&nbsp;] — <i>optional multiplier</i><br><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#FFAC18">
   * @return {number} </font></b>{ <font color="#FFB6D3"><i>number</i></font> } <i>the sequence sum</i></font>*/
  sumSequence(start, end, step=1, multiplier=1, fix=false) {
    // check step size
    let count = Math.floor((end - start) / step) + 1;
    
    if (end / step !== count) {
      if (fix) {
        nb.trace(`step ${step} does not match input range ${start} - ${end}, recalculating.`, line());
        end = start + (count - 1) * step;
      }
      else return nb.err(`step ${step} does not match input range ${start} - ${end}.`, line());
    }
    // generalized arithmetic series formula
    let sum = (count * (start + end)) / 2;
  
    return sum * multiplier;
  }
};

// note ────￫ Sort <#C678FF>
let Sort = {
  // *−−−⊣ Sort.num_asc ⊢−−− // <#69D204>
  /** <font size=1>―――――――――――――――――――――――――――――――――――――――――――――――――――――――――<br>
   * sorts an array numerically in ascending order<br><b><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#5BAE98">
   * @param {number[]} array </font></b> { <font color="#FFB6D3"><i>number[]</i></font> } — <i>an array of numbers to sort</i><b><font color="#5BAE98">
   * @param {boolean} asc </font></b> { <font color="#FFB6D3"><i>boolean</i></font> } — <i>if true, sort ascending, else sort descending</i>
   * </b></font><br><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#FFAC18">
   * @return {number[]} </font></b>{ <font color="#FFB6D3"><i>number[]</i></font> } <i>a sorted array of numbers </i></font>*/
  num(array, asc=true) {
    if (asc) return array.sort((a,b) => a - b);
    else return array.sort((a,b) => b - a);
  },
  // *−−−⊣ Sort.lastModTime ⊢−−− // <#69D204>
  /** <font size=1>―――――――――――――――――――――――――――――――――――――――――――――――――――――――――<br>
   * sorts an entry array by last modified time in ascending or descending order<br><b><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#5BAE98">
   * @param {Entry[]} array </font></b> { <font color="#FFB6D3"><i>Entry[]</i></font> } — <i>the entry array to sort</i><b><font color="#5BAE98">
   * @param {boolean} asc=true </font></b> { <font color="#FFB6D3"><i>boolean</i></font> } — <i>if true, sort newest entry first. else sort oldest entry first</i><br><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#FFAC18">
   * @return {Entry[]} </font></b>{ <font color="#FFB6D3"><i>Entry[]</i></font> } <i>returns a sorted entry array /i></font>*/
  lastModTime(array, asc=true) {
    return array.sort((a,b) => {
      let time_a = a.lastModifiedTime ? a.lastModifiedTime.getTime() : 0;
      let time_b = b.lastModifiedTime ? b.lastModifiedTime.getTime() : 0;
      if (asc) return time_b - time_a; // Newest first
      else return time_a - time_b
    })
  }
};

// note ────￫ Func <#C678FF>
let Func = {
  true: () => true,
  false: () => false
};

// note ────￫ Params <#C678FF>
let Params = {
  // *−−−⊣  parseNamedArgs ⊢−−− // <#69D204>
  // ?────￫ pna <#4695E4>
  /** <font size=1>―――――――――――――――――――――――――――――――――――――――――――――――――――――――――<br>
   * parses functions with args parameters that are known akd named<br><b><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#5BAE98">
   * @param {any[]} args_arr </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>any[]</i></font> } — <i>args array</i><b><font color="#5BAE98">
   * @param {object} def_obj </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>object</i></font> } — <i>defaults object</i><br><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#FFAC18">
   * @return {object} </font></b>{ <font color="#FFB6D3"><i>object</i></font> } <i>an object containing all parameters, with defaults or user values</i></font>*/
  parseNamedArgs(args_arr, def_obj) {
    let results = {};
    let last_arg = args_arr[args_arr.length - 1];
    
    // check if args contains an options object at the end
    let has_obj = last_arg && typeof last_arg === 'object' && last_arg.constructor === Object;

    // remove options object from the positional remains
    let args_obj = (has_obj) ? args_arr.pop() : {};
    let def_keys = Object.keys(def_obj); 
    let pos_set = def_obj[POSITIONAL] || new Set();

    for (let i = 0; i < def_keys.length; i++) {
      let key = def_keys[i];

      // parse first params that arent in the obj
      if (i < args_arr.length) 
        results[key] = args_arr[i];
      // parse defaults for any remaining params not entered by user
      else if (pos_set.has(key) || (!pos_set.has(key) && !args_obj.hasOwnProperty(key)))
        results[key] = def_obj[key];
      else
        results[key] = args_obj[key];
    }
    return results;
  },
  // ?────￫ pua <#4695E4>
  /** <font size=1>―――――――――――――――――――――――――――――――――――――――――――――――――――――――――<br>
   * parses an unspecified number of unnamed and optional named arguments<br><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#5BAE98">
   * @param {any[]} args </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>any[]</i></font> } — <i>array of input arguments</i><b><font color="#5BAE98">
   * @param {Object} defaults </font></b><font color="#EDDEAA">✧</font> — { <font color="#FFB6D3"><i>Object</i></font> } [&nbsp;<font color="#75F4FF">{}</font>&nbsp;]— <i>optional sets of default values</i><font color="#696C75" size=1><br>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#FFAC18">
   * @return {{named: Object, unnamed: any[]}} </font></b>{ <font color="#FFB6D3"><i>object</i></font> } <i>returns an object with keys named and unnamed</i></font><br><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><font color="#6BC6FF" size=1>
   * @example 
   * ``` js
   * function join(...args) {
   *   let defaults = { delim: ", " };
   *   let { named, unnamed } = pua(args, defaults);
   *   let delim = named.delim;
   * }
   * join("a", "b"); // a, b
   * join({ delim: "|" }, "a", "b"); // a|b
   * ```
   * </font>
   */
  parseUnnamedArgs(args, defaults = {}) {
    let remains = [...args];
    let defined = {};

    // helper function
    /**
     * @param {any} value
     * @return {boolean}
     */
    let isObj = (value) => value && typeof value === 'object' && value.constructor === Object;
    
    // get defaults from end or start & remove from remains
    if (remains.length > 0 && isObj(remains[remains.length - 1]))
      defined = remains.pop();
    else if (remains.length > 0 && isObj(remains[0]))
      defined = remains.shift();
    
    return {
      named: { ...defaults, ...defined }, // merge defaults with user options (user options take priority)
      unnamed: remains
    };
  },
  // *−−−⊣ Params.getDefaultParameter ⊢−−− // <#69D204>
  // ?────￫ dp <#4695E4>
  /**
   * @param {*} v
   * @param {*} dv
   * @return {*}
   */
  getDefaultParameter: (v, dv) => (v === UD) ? dv : v
};
let pna = Params.parseNamedArgs;
let pua = Params.parseUnnamedArgs;
let dp = Params.getDefaultParameter;

/**
 * Collection of print functions
 *
 */
// note ────￫ Print <#C678FF>
let Print = {
  // *−−−⊣ Print.message ⊢−−− // <#69D204>
  /**
   * @param {string} input
   * @return void
   */
  message: (input) => message(input),
  // *−−−⊣ Print.log ⊢−−− // <#69D204>
  /**
   * @param {string} input
   * @return void
   */
  log: (input) => log(input),
  // *−−−⊣ Print.both ⊢−−− // <#69D204>
  /**
   * @param {string} input
   * @return void
   */
  both(input) {
    this.message(input);
    this.log(input);
  },
  // *−−−⊣  Print.vars ⊢−−− // <#69D204>
  /**
   * @param {any[]} args
   * @return void
   */
  vars(...args) {
    // set defaults
    let defaults = { delim: ", " };
    /** @type {{named: {delim: string}, unnamed:any[]}} */
    let { named, unnamed } = pua(args, defaults);
    let delim = named.delim;

    if (unnamed && unnamed.length > 0)
      // @ts-ignore
      print(unnamed.join(delim));
  },
  // *−−−⊣  Print.json ⊢−−− // <#69D204>
  /**
   * @param {string} input
   * @param {number} indent
   @return void
   */
  // @ts-ignore
  json: (input, indent) => print(Str.json(input, indent))
}
// @ts-ignore
let print = Print.both;
let pj = Print.json;
let pr = {};
pr.m = Print.message;
pr.l = Print.log;
pr.v = Print.vars;

// fixme−−−⊣ getLineNumber ⊢−−− // <orangered>
// ?────￫ line // <#4695E4>
function getLineNumber() {
  let obj = {};
  let full = [];
  
  if (Error.captureStackTrace)
    Error.captureStackTrace(obj, getLineNumber);
  else
    obj.stack = ( new Error() ).stack;
  
  if (obj.stack) {
    let stck = obj.stack.split("\n");

    stck.forEach(s => {
      let line = s.replace("at ", "")
        .replace(".js", "")
        .replace("(", "⟝")
        .replace(")", "⟞")
        .replace("https://raw.githubusercontent.com/razielomega/memento/main/","GIT//")
        .trim();
      
      if (s !== "") full.push(`[${line}]`);
    });

    full = full.reverse();
    
    let output = full.join(" → ");
    output  = `⟣ ${output} ⟢`;
    
    return output;
  }
  else
    return nb.err(`Invalid stack.`, line());
}
let line = getLineNumber; 

// note ────￫ Type <#C678FF>

let Type = {
  // *−−−⊣ Type.get ⊢−−− // <#69D204>
  /**
   * @param {*} input
   * @return {string}
   */
  get(input) {
    return {}.toString
      .call(input)
      .split(' ')[1]
      .split("]")[0]
      .toLowerCase();
  },
  // *−−−⊣  Type.getSub ⊢−−− // <#69D204>
  /**
   * @param {*} main_value any input
   */
  getSub(main_value) {
    let type = this.get(main_value);
    let subs = [];
    // get subtype based on main type
    if (this.isArray(type)) {
      // get type of each item 
      for (let i = 0; i < main_value.length; i++) {
        subs.push(this.get(main_value[i]));
      }
      return new Set([...subs]);
    }
    else if (this.isUDN(type) || this.isPrimitive(type)) return null;
    else return nb.err(`update Type.getSub for type ${type}`, line(), { return_val:null });
  },
  // *−−−⊣ Type.isPrimitive ⊢−−− // <#69D204>
  /** @param {*} type */
  isPrimitive: (type) => TYPES.PRIMITIVE.has(type),
  // *−−−⊣ Type.isUDN ⊢−−− // <#69D204>
  /** @param {*} type */
  isUDN: (type) => TYPES.UDN.has(type),  
  // *−−−⊣ Type.isArray ⊢−−− // <#69D204>
  /** @param {*} type */
  isArray: (type) => TYPES.ARRAY.has(type),
  // note ────￫ md <#C678FF>
  md: {
    // *−−−⊣ Type.md.get ⊢−−− // <#69D204>
    /** <font size=1>―――――――――――――――――――――――――――――――――――――――――――――――――――――――――<br>
     * use for a FIELD, get the md type of an input value<br><b><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#5BAE98">
     * @param {string} fn </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>string</i></font> } — <i>the field name</i><b><font color="#5BAE98">
     * @param {Library} [library=libr] </font></b><font color="#EDDEAA">✧</font> — { <font color="#FFB6D3"><i>Library</i></font> } [&nbsp;<font color="#75F4FF">libr</font>&nbsp;] — <i>the library to access</i><br><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#FFAC18">
     * @return {{main:string, sub:?string, gen:?string}} </font></b>{ <font color="#FFB6D3"><i>string</i></font> } <i>the md type</i></font>*/
    get(fn, library=libr) {
      let output = {};

      output[STRING] = new Set([""])
      // find the first valid entry in a library field
      let e = Lib.entries(library).find(entr => val(f.get(fn, entr)));

      if (!val(e)) return nb.err(`invalid field ${fn}`, line(), { return_val:"" });
      
      let f_val = f.get(fn, e);
      let type = Type.get(f_val);
      let main_type = type;
      let sub_type = null;
      let gen = null;

      // return based on value type
      if (Type.isPrimitive(type)) {
        if (type === "string") {
          gen = type;
          if (fn.includes("color") && REGEX.hex6.test(f_val)) main_type = "color";
          else if (fn.includes("link") && (f_val.startsWith("http:") || f_val.startsWith("www."))) main_type = "link";
          else if (fn.includes("password")) main_type = "password";
          else if (fn.includes("email") && f_val.includes("@")) main_type = "email";
          else if (fn.includes("phone")) main_type = "phone"; 
        }
        else if (type === "number") {
          gen = type;
          if (fn.includes("rating") || fn.includes("scale")) main_type = "rating";
          else main_type = type;
        }
      }
      else if (Type.isArray(type)) {
        let subval = f_val.find(
          /** @param {*} sv*/
          (sv) => val(sv)
        );
        let st = Type.get(subval);
      
        if (st === "string") {
          gen = "string array";
          if (subval.includes("file:///") || subval.includes("http://memento")) sub_type = "file";
          else if (fn.includes("tag")) sub_type = "tag";
          else if (fn.includes("tree") || fn.includes("path")) sub_type = "hierarchy";
          else sub_type = st;
        }
        else if (st === "object") {
          sub_type = "embedded_object";
          gen = "object array";
        }
        else if (st === "jslistitem") {
          sub_type = "list_item";
          gen = "list array";
        }
        else if (st === "entry") {
          sub_type = st;
          gen = "entry array";
        }
        else if (Type.isUDN(st)) {
          sub_type = st;
          gen = st;
        }
        else sub_type = nb.err(`update TypeMD.get for type ${st}`, line(), { return_val:st });
        
        switch (sub_type) {
          case "file": main_type = "files"; break;
          case "tag": main_type = "tags"; break;
          case "hierarchy": main_type = "hierarchies"; break;
          case "string": main_type = "string_array"; break;
          case "entry": main_type = "linked_entries"; break;
          case "embedded_object": main_type = "embedded_objects"; break;
          case "list_item": main_type = "list"; break;
          default: main_type = nb.err(`update TypeMD.field for sub-type ${st}`, line(), { return_val:st });
        }  
      }
      else if (type === "jsusers") {
        main_type = "user";
        gen = "md object";
      }
      else if (type === "jsgeolocation") {
        main_type = "location";
        gen = "md object";
      }
      else if (type === "jscontact") {
        main_type = "contact";
        gen = "md object";
      }
      else if (type === "date") {
        main_type = "date";
        gen = "date";
      }
      else nb.err(`update Type.md.get for type ${type}`, line());
      return { main: main_type, sub: sub_type, gen: gen };
    },
    // *−−−⊣ Type.md.check ⊢−−− // <#69D204>
    check() {
      /** current field object 
       * @type {{name?:string, type?:string, type_md?:string, sub?:string, value?:string, json_val?:string}} */
      let cfo = {};
      /** @type {{name:string, type:string, type_md:string, sub:string, value:string, json_val:string}[]} */
      let old_fields = f.get("fields_types_control", control);
      //let changelog = f.get("changelog", control);
      let fields = Lib.fields(Control.lib);
      let field_updates = [];
      let count_change = 0;
      let count_del = 0;
      let count_new = 0;
      //let changelog_updates = "";
    
      // parse current existing fields
      fields.filter(fn => !fn.includes("header") && !fn.includes("control") && fn !== "changelog")
        .forEach(fn => {
          let f_val = control.field(fn);
          let sub = this.get(fn, Control.lib).sub;
          sub = (sub === null) ? "" : sub;
          
          if (val(f_val)) {
            cfo[fn] = {
              type: Type.get(f_val),
              type_md: this.get(fn, Control.lib).main,
              sub: sub,
              value: f_val,
              json_val: Str.json(f_val)
            };
          }
        });
    
      // loop thru all old field eos and check if the field still exists and the type is the same
      old_fields.forEach(
        old_field => {
          let n = old_field.name;
          let eofs = [ "type", "type_md", "sub", "value", "json_val" ];

          // if new fields obj has old name, check if types are the same
          if (Object.hasOwn(cfo, n)) {
            eofs.forEach(eof => {
              if (old_field[eof] !== cfo[n][eof]) {
                (eof !== "value") && nb.err(`mfer updated ${eof} of field ${n} from ${old_field[eof]} to ${cfo[n][eof]}, good luck!`, line());
                old_field[eof] = cfo[n][eof];
                count_change++;
              }
            });
            val(old_field) && field_updates.push(old_field);
          }
          else {
            nb.err(`mfer updated types and field ${n} no longer exists`, line());
            count_del++;
          }
      });

      // get array of old names
      let old_names = old_fields.map(of => of.name);
    
      // check if all current fields exist in old
      Object.keys(cfo).forEach(cfo_name => {
          if (!val(old_names.find(old_name => old_name === cfo_name))) {
            field_updates.push({
            name: cfo_name,
            type: cfo[cfo_name].type,
            type_md: cfo[cfo_name].type_md,
            sub: cfo[cfo_name].sub,
            value: cfo[cfo_name].value,
            json_val: cfo[cfo_name].json_val
          });
          nb.err(`mfer updated types with new field ${cfo_name}`, line());
          count_new++;
        }
      });
    
      val(field_updates) && Ent.set("fields_types_control", field_updates, control);
      // @ts-ignore
      print(`Checks complete:\n→ updated: ${count_change}\n→ deleted: ${count_del}\n→ new: ${count_new}`)
    }
  }
};

// fixme−−−⊣ validate ⊢−−− // <orangered>
// ?────￫ val <#4695E4>
/** <font size=1>―――――――――――――――――――――――――――――――――――――――――――――――――――――――――<br>
 * validate an input (exists and has length)
 * <font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#5BAE98">
 * @param {any} variable</font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>any</i></font> } <i>any input to test for validity</i><b><font color="#5BAE98">
 * @param {Array<({req_len?: number,allow_udn: boolean})>} args</font></b><font color="#EDDEAA">✧</font> — { <font color="#FFB6D3"><i>any[]</i></font> } <i>optional parameters</i><br>└≻ <b><font color="#D5BAEE">req_len — </font></b><font color="#EDDEAA">✧</font> — { <font color="#FFB6D3"><i>number</i></font> } [&nbsp;<font color="#75F4FF">0</font>&nbsp;] — <i>value the length of the input must be greater than to pass</i><br>└≻ <b><font color="#D5BAEE">allow_udn — </font></b><font color="#EDDEAA">✧</font> — { <font color="#FFB6D3"><i>boolean</i></font> } [&nbsp;<font color="#75F4FF">false</font>&nbsp;] — <i>if true, null and undefined values will pass</i><br><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#FFAC18">
 * @return {boolean} </font></b><i>whether the input passes or not</i></font>*/
function validate(variable, ...args) {
  // set default args
  let defaults = {
    req_len: 0,
    allow_udn: false
  };

  let { req_len, allow_udn } = pna(args, defaults);
  
  let type = Type.get(variable);

  if (variable) {
    /**
     * @param {number} test
     *
     */
    let compare = (test) => {
      if (test > req_len) return true 
      else return nb.trace(`variable "${variable}" exists but doesnt pass required length`, line(), { return_val:false });
    }
    
    switch (true) {
      case TYPES.NO_LEN.has(type): return true;
      case TYPES.MD.has(type): return true;
      case TYPES.LEN.has(type): return compare(variable.length);
      case TYPES.SIZE.has(type): return compare(variable.size);
      case type === "object": return compare(Object.keys(variable).length);
      case type === "regex": return compare(variable.source.length);
      case type === "date": return true;
      default: return nb.err(`Unknown type "${type}."`, line(), { return_val:false });
    }
  }
  else if (allow_udn && Type.isUDN(type)) return true;
  else return nb.trace(`Variable ${variable} does not exist`, line(), { return_val:false });
}
var val = validate;

// note ────￫ Str <#C678FF>
let Str = {
  case: {
    // *−−−⊣ Str.case.capitalize ⊢−−− // <#69D204>
    /** capitalizes the first character of a word and lowercases the rest
     * @param {string} word
     * @returns {string} */
    capitalize: (word) => word ? word.charAt(0).toUpperCase() + word.slice(1).toLowerCase() : "",
    // *−−−⊣ Str.case.upper ⊢−−− // <#69D204>
    // ?────￫ upper <#4695E4>
    /** capitalizes a string
     * @param {string} str
     * @returns {string} */
    upper: (str) => str ? str.toUpperCase() : "",
    // *−−−⊣ Str.case.lower ⊢−−− // <#69D204>
    // ?────￫ lower <#4695E4>
    /** lowercases a string
     * @param {string} str
     * @returns {string} */
    lower: (str) => str ? str.toLowerCase() : "",
    // *−−−⊣ Str.case.sentence ⊢−−− // <#69D204>
    /** hello world -> Hello world
     * @param {string} str
     * @param {string | RegExp} [delim]
     * @return {string} */
    sentence(str, delim) {
      let words = Str.getWords(str, delim);
      if (words.length === 0) return "";
      return [Str.case.capitalize(words[0]), ...words.slice(1).map((word) => word.toLowerCase())].join(" ");
    },
    // *−−−⊣ Str.case.title ⊢−−− // <#69D204>
    /** hello world -> Hello World
     * @param {string} str
     * @param {string | RegExp} [delim] 
     * @return {string} */
    title(str, delim) { return Str.getWords(str, delim).map(word => this.capitalize(word)).join(" "); },
    // *−−−⊣ Str.case.pascal ⊢−−− // <#69D204>
    /** hello world -> HelloWorld
     * @param {string} str
     * @param {string | RegExp} [delim] 
     * @return {string} */
    pascal(str, delim) { return Str.getWords(str, delim).map(word => this.capitalize(word)).join(""); },
    // *−−−⊣ Str.case.camel ⊢−−− // <#69D204>
    /** hello world -> helloWorld
     * @param {string} str
     * @param {string | RegExp} [delim] 
     * @return {string} */
    camel(str, delim) {
      let pascal = this.pascal(str, delim);
      return pascal ? pascal.charAt(0).toLowerCase() + pascal.slice(1) : "";
    },
    /** hello world -> hello-world
     * @param {string} str
     * @param {string | RegExp} [delim]
     * @returns {string}
     */
    kebab(str, delim) { return Str.getWords(str, delim).map((word) => word.toLowerCase()).join("-"); },    
    /**
     * hello world -> hello_world
     * @param {string} str
     * @param {string | RegExp} [delim]
     * @returns {string}
     */
    snake(str, delim) { return Str.getWords(str, delim).map((word) => word.toLowerCase()).join("_"); }
  },
  // *−−−⊣ Str.getWords ⊢−−− // <#69D204>
  /**
   * splits a string into clean words using an input delimiter or automatic word-boundary detection.
   * @param {string} str
   * @param {string | RegExp} [delim] optional delimiter (e.g. "-", " ", /[,|]/)
   * @returns {string[]}
   */
  getWords(str, delim) {
    if (!str) return nb.trace("empty input string", line(), { return_val:[] });
    
    if (delim && delim !== undefined) return str.split(delim).filter(Boolean);
    else {
      // auto-detect spaces, symbols, and camelCase/PascalCase boundaries
      let auto = str.match(/[A-Z]{2,}(?=[A-Z][a-z]+[0-9]*|\b)|[A-Z]?[a-z]+[0-9]*|[A-Z]|[0-9]+/g) ?? [];
      return nb.trace("invalid delimiter, falling back to auto", line(), { return_val:auto });
    }
  },
  // *−−−⊣ Str.json ⊢−−− // <#69D204>
  /** 
   * @param {*} input 
   * @param {number} [indent=2] 
   * @return {string}
   */
  json(input, indent=2) {
    try {
      if (input instanceof Set) 
        return JSON.stringify([...input], null, indent);
      else
        return JSON.stringify(input, null, indent);
    }
    catch (error) { return nb.err("JSON error", line(), { return_val:"", error:error }); }
  },
  // *−−−⊣  Str.getStrBetween ⊢−−− // <#69D204>
  /**
   * @param {string} input 
   * @param {string} start_str 
   * @param {string} end_str 
   */
  getStrBetween(input, start_str, end_str) {
    let start_index = input.indexOf(start_str);
  
    if (start_index === -1) return ""; // start string not found
  
    // change start position to after start_str
    let start_pos = start_index + start_str.length;  
    let end_index = input.indexOf(end_str, start_pos);
  
    if (end_index === -1) return ""; // end string not found
  
    return input.substring(start_pos, end_index);
  }
}
let upper = Str.case.upper;
let lower = Str.case.lower;


// note ────￫ Arr <#C678FF>
let Arr = {
  // *−−−⊣  Arr.getRange ⊢−−− // <#69D204>
  /**
   * @param {number} start
   * @param {number} end
   *
   */
  getRange: (start, end) => Array.from({ length: end - start + 1 }, (_, i) => start + i),
  // *−−−⊣  Arr.rangeToString ⊢−−− // <#69D204>
  /**
   * @param {number[]} range 
   *
   */
  rangeToString(range) {
    if (!val(range)) return "";
  
    let sorted = [...range].sort((a, b) => a - b);
    let output = [];
    
    let start = sorted[0];
    let current = sorted[0];
  
    for (let i = 1; i <= sorted.length; i++) {
      // if next number is consecutive, update the current pointer
      if (i < sorted.length && sorted[i] === current + 1) {
        current = sorted[i];
      } 
      else {
        // if range is broken or reached the end: push the group to output
        if (start === current) output.push(start);
        else output.push(`${start}-${current}`);
        
        // reset pointers for the next sub-range
        if (i < sorted.length) {
          start = sorted[i];
          current = sorted[i];
        }
      }
    }
  
    return output.join(",");
  },
  // *−−−⊣  Arr.join ⊢−−− // <#69D204>
  /**
   * @param {string[]} array 
   * @param {string} [delim=""] 
   * @param {boolean} [clean=true] 
   */
  join(array, delim="", clean=true) {
    if (clean) return array.filter(Boolean).join(delim);
    else return array.join(delim);
  },
  // *−−−⊣  Arr.getTrie ⊢−−− // <#69D204>
  /** <font size=1>―――――――――――――――――――――――――――――――――――――――――――――――――――――――――<br>
   * for use with Obj.getTrie
   * <font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#5BAE98">
   * @param {any[]} arrays </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>any[]</i></font> } — <i>an array(s) to be converted into a trie object</i><font color="#696C75" size=1><br>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#FFAC18">
   * @return {Object} </font></b>{ <font color="#FFB6D3"><i>Object</i></font> } <i>trie object</i></font>*/
  getTrie(arrays) {
    let root = {};
  
    for (let arr of arrays) {
      let current = root;
  
      for (let i = 0; i < arr.length; i++) {
        let element = arr[i];
        let is_last = i === arr.length - 1;
  
        // initialize nested object if it doesnt exist
        if (!current[element]) current[element] = {};
  
        // move to next level
        current = current[element];
  
        // if last element, mark it as item
        if (is_last) current.is_item = true;
      }
    }
    return root;
  },
  // *−−−⊣  Arr.getUnique ⊢−−− // <#69D204>
  // takes an input array and returns a set of unique values
  /**
   * @param {*[]} input
   *
   */
  getUnique(input) { 
    if (input && input.length > 0) return [...new Set(input)];
    else return [];
  },
  // *−−−⊣ Arr.merge ⊢−−− // <#69D204>
  /** <font size=1>―――――――――――――――――――――――――――――――――――――――――――――――――――――――――<br>
   * merges 2 arrays into 1<br><b><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#5BAE98">
   * @param {*[]} arr1 </font></b> { <font color="#FFB6D3"><i>*[]</i></font> } — <i>the first array to merge</i><b><font color="#5BAE98">
   * @param {*[]} arr2 </font></b> { <font color="#FFB6D3"><i>*[]</i></font> } — <i>the second array to merge</i><b><font color="#5BAE98">
   * @param {boolean} [unique=true] </font></b> { <font color="#FFB6D3"><i>boolean</i></font> } — <i>toggle for uniqueness, if true remove duplicate values from the output array, if false keep all values</i><br><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#FFAC18">
   * @return {*[]} </font></b>{ <font color="#FFB6D3"><i>*[]</i></font> } <i>merged array </i></font>*/
  merge(arr1, arr2, unique=true) {
    let output = [...arr1, ...arr2].filter(Boolean);
    if (unique) return this.getUnique(output);
    else return output;
  }
};

// note ────￫ Obj <#C678FF>
let Obj = {
  /** <font size=1>―――――――――――――――――――――――――――――――――――――――――――――――――――――――――<br>
   * merge two objects with nested values<br><b><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#5BAE98">
   * @param {Object} base </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>Object</i></font> } — <i>the base object to be added to</i><b><font color="#5BAE98">
   * @param {Object} insert </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>Object</i></font> } — <i>the object to insert into the base, takes overwrite priority</i><br><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#FFAC18">
   * @return {Object} </font></b>{ <font color="#FFB6D3"><i>Object</i></font> } <i>the merged object</i></font>*/
  // *−−−⊣ Obj.mergeNested ⊢−−− // <#69D204>
  mergeNested(base, insert) {
    let output = { ...base };
    
    for (let key in insert) {
      if (insert.hasOwnProperty(key)) {
        if (insert[key] && typeof insert[key] === 'object' && !Array.isArray(insert[key]))
          output[key] = this.mergeNested(base[key] || {}, insert[key]);
        else output[key] = insert[key];
      }
    }
    return output;
  },
  // *−−−⊣  Obj.filterOutNestedKey ⊢−−− // <#69D204>
  /**
   * @param {*} obj 
   * @param {string} key_to_filter 
   */
  filterOutNestedKey(obj, key_to_filter) {
    // handle arrays: map over each item recursively
    if (Array.isArray(obj))
      return obj.map(item => this.filterOutNestedKey(item, key_to_filter));
    
    // handle objects: filter keys and recurse into values
    if (obj !== null && typeof obj === 'object') {
      return Object.fromEntries(
        Object.entries(obj)
          .filter(([key]) => key !== key_to_filter) // remove target key
          .map(([key, value]) => [key, this.filterOutNestedKey(value, key_to_filter)]) // recurse
      );
    }
    
    // return primitive values as is
    return obj;
  },
  // note ────￫ trie <#C678FF>
  /** collection of trie functions */
  trie: {
    // *−−−⊣  Obj.trie.getHierarchy ⊢−−− // <#69D204>
    /**
     * @param {string[]} trie 
     * @param {boolean} duplicate 
     */
    getHierarchy(trie, duplicate) {
      return this.parse(trie, duplicate).h_lines;
    },
    // *−−−⊣  Obj.trie.getIndexes ⊢−−− // <#69D204>
    /**
     * @param {string[]} trie 
     * @param {boolean} duplicate 
     */
    getIndexes(trie, duplicate) {
      return this.parse(trie, duplicate).h_index_lines;
    },
    // *−−−⊣  Obj.trie.getTree ⊢−−− // <#69D204>
    /**
     * @param {string[]} trie 
     * @param {boolean} duplicate 
     */
    getTree(trie, duplicate) {
      return this.parse(trie, duplicate).tree_lines;
    },
    // *−−−⊣  Obj.trie.parse ⊢−−− // <#69D204>
    /** <font size=1>―――――――――――――――――――――――――――――――――――――――――――――――――――――――――<br>
     * input trie must be formatted as a nested object using is_item<br>→use Arr.getTrie to properly format input arrays
     * <font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#5BAE98">
     * @param {string[]} trie </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>string</i></font> } — <i>inout formatted trie</i><b><font color="#5BAE98">
     * @param {boolean} duplicate </font></b><font color="#EDDEAA">✧</font> — { <font color="#FFB6D3"><i>boolean</i></font> } — <i>toggle for whether to include items that are also folders as seperate items</i><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#FFAC18">
     
     </i></font>*/
    parse(trie, duplicate) {    
      let tree_lines = [];
      let h_lines = [];
      let h_index_lines = [];
      
      traverse(trie, duplicate);
      return { tree_lines, h_lines, h_index_lines };

      /**
       * @param {string[]} current_trie 
       * @param {boolean} [duplicate=false] 
       * @param {string} [h_line=""] 
       * @param {number[]} [h_index_line=[]] 
       * @param {string} [prefix_t=""] 
       */
      function traverse(current_trie, duplicate=false, h_line="", h_index_line=[], prefix_t="") {        
        let keys = Object.keys(current_trie);
    
        keys.forEach((key, index) => {
          let value = current_trie[key]; 
          let child_keys = Object.keys(value).filter(k => k !== 'is_item');
          
          let is_item = (value.is_item === undefined) ? false : true;
          let has_child = (child_keys.length > 0) ? true: false;
          let is_last = (index === keys.length - 1 || (index === keys.length - 2 && keys[index+1] === "is_item")) ? true : false;
    
          // update current h_line and add to main h_line array
          if (key !== "is_item") h_lines.push(`${h_line}/${key}`);

          let cxn = (is_last) ? "└ " : "├ ";
          let suffix = (duplicate && is_item && !has_child) ? `[${key}]` : key;

          // copy current h_index_line and add current index;
          let hil = [...h_index_line];
          hil.push(index+1);
          h_index_lines.push(hil); // add to main index array

          if (key !== "is_item") {
            if (duplicate && has_child && is_item) {
              h_lines.push(`${h_line}/${key}`);
              h_index_lines.push(hil);
              tree_lines.push(`${prefix_t}├ [${key}]`)
            }
  
            tree_lines.push(prefix_t + cxn + suffix);
          }

          let child_prefix_h = (is_last && !has_child && key !== "is_item") ? h_line : `${h_line}/${key}`;
          let child_prefix_t = is_last ? `${prefix_t}    ` : `${prefix_t} |   `;

          if (has_child)             
            traverse(value, duplicate, child_prefix_h, hil, child_prefix_t);
        });
      }
    }
  }
};

// note ────￫ Sync <#C678FF>
let Sync = {
  // *−−−⊣ Sync.array ⊢−−− // <#69D204>
  /**
   * @param {*} arr1 
   * @param {*} arr2
   * @param {string} [sync_type="JOIN"] 
   */
  array(arr1, arr2, sync_type="JOIN") {
    let synced = [];
    
    if (sync_type === "LEFT") synced = arr1;
    else if (sync_type === "RIGHT") synced = arr2;
    else if (sync_type === "JOIN") synced = [...new Set([...arr1, ...arr2])];
  
    return synced;
  }
};

// note ────￫ Date_Time <#C678FF>
let Date_Time = {
  // *−−−⊣ format ⊢−−− // <#69D204>
  /** 
   * @param {*} date 
   */
  format(date) {
    let year = date.getFullYear();               
    let month = String(date.getMonth() + 1).padStart(2, '0');  // january is 0
    let day = String(date.getDate()).padStart(2, '0');
    
    let hours = String(date.getHours()).padStart(2, '0');
    let minutes = String(date.getMinutes()).padStart(2, '0');
    let seconds = String(date.getSeconds()).padStart(2, '0');
    
    return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
  },
  // *−−−⊣  Date_Time.toMins ⊢−−− // <#69D204>
  /** @param {number} time
   * @return {number} milliseconds to minutes */
  toMins: (time) => time / (1000 * 60),
  // *−−−⊣  Date_Time.toHrs ⊢−−− // <#69D204>
  /** @param {number} time
   * @return {number} milliseconds to hours */
  toHrs: (time) => time / (1000 * 60 * 60),
  // *−−−⊣  compare ⊢−−− // <#69D204>
  /** @param {any} start
  * @param {any} end
  * @return {number} */
  compare(start, end=new Date()) {
    return Math.abs(start - end);
  }
};
/** Date_Time */
let dt = Date_Time;

// fixme−−−⊣	getCombinations ⊢−−− // <orangered>
/** <font size=1>―――――――――――――――――――――――――――――――――――――――――――――――――――――――――<br>
 * get all variations to fill an input number of slots from a pool of items with varying counts. Order does not matter.<br><b><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#5BAE98">
 * @param {Object<string, number>} pool </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>Object<string, number></i></font> } — <i>the pool of itwms and their respective counts</i><b><font color="#5BAE98">
 * @param {number} slots </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>number</i></font> } — <i>the number 9f slots to fill</i><br><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#FFAC18">
 
 </i></font>*/
function getCombinations(pool, slots) {
  let results = [];
  let items = Object.entries(pool);

  /** <font size=1>―――――――――――――――――――――――――――――――――――――――――――――――――――――――――<br>
   * description<br><b><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#5BAE98">
   * @param {number} start_index </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>number</i></font> } — <i>description</i><b><font color="#5BAE98">
   * @param {*[]} current </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>*[]</i></font> } — <i>description</i><b><font color="#5BAE98">
   * @param {Object} current_counts </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>number[]</i></font> } — <i>description</i><br><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#FFAC18">
   
   </i></font>*/
  function backtrack(start_index, current, current_counts) {
    // init - all slots filled
    if (current.length === slots) {
      results.push([...current]);
      return;
    }

    // loop thru pool items from current index (ignore order)
    for (let i = start_index; i < items.length; i++) {
      let [item, max_count] = items[i];
      let used_count = current_counts[item] || 0;

      // if not over item count, add it to current
      if (used_count < max_count) {
        current.push(item);
        current_counts[item] = used_count + 1;

        // recursive call - pass i as start_index so item can be reused if under max count
        backtrack(i, current, current_counts);

        // 
        current.pop();
        current_counts[item] = used_count;
      }
    }
  }

  backtrack(0, [], {});
  return results;
}
/// <reference path="./js/variables.js" />
/// <reference path="./js/debug.js" />
/// <reference path="./js/utils.js" />
/// <reference path="./js/memento.js" />
/*jslint maxerr: 50000, white: true, browser: true */
/*jshint laxbreak:true */

// @ts-nocheck


let Color = {
  // note ────￫ Color.cv <#C678FF>
  cv: {
    // *−−−⊣  Color.cv.hexToHSL ⊢−−− // <#69D204>
    hexToHSL(hex) {
      let { r, g, b } = this.hexToRGB(hex);
      return this.RGBtoHSL(r, g, b);
    },
    // *−−−⊣  Color.cv.hexToRGB ⊢−−− // <#69D204>
    // Source - https://stackoverflow.com/a/5624139
    hexToRGB(hex) {
      // Expand shorthand form (e.g. "03F") to full form (e.g. "0033FF")
      var shorthandRegex = /^#?([a-f\d])([a-f\d])([a-f\d])$/i;
      if (hex) hex = hex.replace(shorthandRegex, function(m, r, g, b) {
        return r + r + g + g + b + b;
      });
    
      var result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
      return result ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16)
      } : null;
    },
    // *−−−⊣ Color.cv.hexToLum ⊢−−− // <#69D204>
    hexToLum(hex) {
      let { r, g, b } = this.hexToRGB(hex);
      return this.RGBtoLum(r, g, b);
    },
    // *−−−⊣  Color.cv.HSLtoRGB ⊢−−− // <#69D204>
    HSLtoRGB(h, s, l) {
      s /= 100;
      l /= 100;
    
      let k = n => (n + h / 30) % 12;
      let a = s * Math.min(l, 1 - l);
      let f = n => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
    
      return {
        r: Math.round(255 * f(0)),
        g: Math.round(255 * f(8)),
        b: Math.round(255 * f(4))
      };
    },
    // *−−−⊣  Colors.convert.HSLtoHex ⊢−−− // <#69D204>
    HSLtoHex(h, s, l) {
      let { r, g, b } = this.HSLtoRGB(h, s, l);
      return this.RGBtoHex(r, g, b);
    },
    // *−−−⊣  Color.cv.RGBtoHex ⊢−−− // <#69D204>
    RGBtoHex(r, g, b) {
      let toHex = (component) => {
        let hex = Math.max(0, Math.min(255, component)).toString(16);
        return hex.length === 1 ? "0" + hex : hex;
      };
      return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
    },
    // *−−−⊣  Color.cv.RGBtoHSL ⊢−−− // <#69D204>
    RGBtoHSL(r, g, b) {
      r /= 255;
      g /= 255;
      b /= 255;
    
      let max = Math.max(r, g, b);
      let min = Math.min(r, g, b);
      let h, s, l = (max + min) / 2;
    
      if (max === min) 
        h = s = 0; // achromatic (gray)
      else {
        const d = max - min;
        s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    
        switch (max) {
          case r: h = (g - b) / d + (g < b ? 6 : 0); break;
          case g: h = (b - r) / d + 2; break;
          case b: h = (r - g) / d + 4; break;
        }
        h /= 6;
      }
    
      return {
        h: Math.round(h * 360),
        s: Math.round(s * 100),
        l: Math.round(l * 100)
      }
    },
    // *−−−⊣  Color.cv.RGBtoLum ⊢−−− // <#69D204>
    RGBtoLum(r, g, b) {
      let a = [r, g, b].map(val => {
        val /= 255;
        return val <= 0.03928 ? val / 12.92 : Math.pow((val + 0.055) / 1.055, 2.4);
      });
      return a[0] * 0.2126 + a[1] * 0.7152 + a[2] * 0.0722;
    },
    // *−−−⊣  Color.cv.CRtoLumLight ⊢−−− // <#69D204>
    CRtoLumLight: (cr=7, lum_dark=0) => (cr * (lum_dark + 0.05)) - 0.05,
    // *−−−⊣  Color.cv.CRtoLumDark ⊢−−− // <#69D204>
    CRtoLumDark: (cr=7, lum_light=1) => ((lum_light + 0.05) / cr) - 0.05,
    // *−−−⊣  Color.cv.lumToCR ⊢−−− // <#69D204>
    lumToCR(l1, l2) {
      let lighter = Math.max(l1, l2);
      let darker = Math.min(l1, l2);
      return (lighter + 0.05) / (darker + 0.05);
    }
  },
  // note ────￫ loop <#C678FF>
  loop: {
    // *−−−⊣  Color.loop.hsl ⊢−−− // <#69D204>
    hsl(order, func, output_array, ...args)
    {
      if (!HSL_TYPES.has(order)) return nb.err(`Incorrect order ${order}`, line());
      
      let x_max_def = (order[0] === "h") ? 360 : 100;
      let y_max_def = (order[1] === "h") ? 360 : 100;
      let z_max_def = (order[2] === "h") ? 360 : 100;

      let defaults = {
        x_step: 1, y_step: 1, z_step: 1,
        x_min: 0, y_min: 0, z_min: 0,
        x_max: x_max_def, y_max: y_max_def, z_max: z_max_def
      }

      let { x_step, y_step, z_step,
            x_min, y_min, z_min,
            x_max, y_max, z_max } = pna(args, defaults);

      for (let x = x_min; x <= x_max; x += x_step) {
        for (let y = y_min; y <= y_max; y += y_step) {
          for (let z = z_min; z <= z_max; z += z_step) {
            output_array = func(x, y, z, output_array);
          }
        }
      }
      return output_array;
    }
  }
};

// *−−−⊣  getContrasting ⊢−−− // <#69D204>
/**
 * Takes an input of a contrast ratio plus any number of colors, and returns all the colors that match at least that contrast ratio
 
function getContrasting(ratio, ...colors)
{
  ratio = dp(ratio, 7);
  
  let set_lums = [];
  let contrast_colors = [];

  // loop thru input colors and get the luminance for each
  colors.forEach(color => {
    color = Colors.getHex(color);
    
    let { r, g, b } = Color.cv.hexToRGB(color);
    set_lums.push(Color.cv.RGBtoLum(r, g, b));
  });

  // get the min and max input luminance
  let lum_max = Math.max(...set_lums);
  let lum_min = Math.min(...set_lums);
  
  // loop thru all hsl values and compare each to lum mon/max
  contrast_colors = Color.loop.hsl("hsl", compare, contrast_colors)

  return new Set([...contrast_colors])
  //return(output.join("\n"));
  
  function compare(...params) {
    let [ h, s, l, hsl ] = params;
    let { r, g, b } = Color.cv.HSLtoRGB(h, s, l);
    let lum = Color.cv.RGBtoLum(r, g, b);
    let pass_base = false;

    let cr_max = Color.cv.lumToCR(lum_max, lum);
    let cr_min = Color.cv.lumToCR(lum_min, lum);
    
    /*if (lum > lum_max) {
      //console.log(ratio + " "+ Color.cv.CRtoLumLight(ratio, lum))
      if (ratio >= cr_max) pass_base = true;
    }
    else if (lum < lum_min) {
      if (ratio >= cr_min) pass_base = true;
    }
    else if (lum < lum_max && lum > lum_min) {
      if (ratio >= cr_max && ratio >= cr_min) pass_base = true;
    }
    
    if (cr_max >= ratio && cr_min >= ratio) {
      if (hsl.length === 0) hsl.push([Color.cv.RGBtoHex(r, g, b), cr_max, cr_min]);
      else {        
        /*for (let i = 0; i < hsl.length; i++) {
          let hex = hsl[i];
          let lum_test = Color.cv.hexToLum(hex);
          let cr_test = Color.cv.lumToCR(lum, lum_test);
          
          if (cr_test < 1.1) return hsl;
        }
        let new_hex = Color.cv.RGBtoHex(r, g, b);
        hsl.push([new_hex, h, s, l]);
      }
    }
    return hsl;
  }
}

function getMidContrast(cr=4.5, light="#FFFFFF", dark="#000000") {
  // declare maps for each hsl config
  let hsl = new Map();
  let hls = new Map();
  let lhs = new Map();
  let lsh = new Map();
  let slh = new Map();
  let shl = new Map();

  // get min and max lums for the input colors
  let { r:rl, g:gl, b:bl } = Color.cv.hexToRGB(light);
  let { r:rd, g:gd, b:bd } = Color.cv.hexToRGB(dark);
  
  let lum_light = Color.cv.RGBtoLum(rl, gl, bl);
  let lum_dark = Color.cv.RGBtoLum(rd, gd, bd);

  let lum_max = (lum_light - 0.175) / cr;
  let lum_min = cr * lum_dark + 0.175;
  console.log(lum_max);
  console.log(lum_min);
  
  for (let h = 0; h <= 10; h++) {
    for (let s = 0; s <= 100; s++) {
      for (let l = 0; l <= 100; l++) {
        // get rgbs
        let { r, g, b } = Color.cv.HSLtoRGB(h, s, l);
        let lum = Color.cv.RGBtoLum(r, g, b);
        
        if (lum < lum_min || lum > lum_max) continue;
        else {
          let cr_light = Color.cv.lumToCR(lum, lum_light);
          let cr_dark = Color.cv.lumToCR(lum, lum_dark);

          shl = toMap(s, h, l, shl);
        }
      }
    }
  }
  for (let [key, value] of shl) {
    for (let [k, val] of value) {
      let new_val = Arr.rangeToString(val);
      value.set(k, new_val);
      shl.set(key, value);
    }
  }
  return shl;
  
  // helper function: if a is not in map, add with current bd
  function toMap(a, b, d, abc) {
    let am;
    if (!abc || abc === undefined) abc = new Map([ [a, new Map( [ [b, [d]] ] )]])
    else if (!abc.has(a)) am = new Map( [ [b, [d]] ] );
    else {
      am = abc.get(a); // get current a map
      
      // if a map doesnt have current b, add with d
      if (!am.has(b)) am.set(b, [d]);
      else {
        let bm = am.get(b); // get current b map
        
        bm.push(d); // add Color
        am.set(b, bm);
      }
    }
    abc.set(a, am);
    return abc;
  }
}
*/

// !𝄛𝄛𝄛𝄛𝄛𝄛 MEMENTO 𝄛𝄛𝄛𝄛𝄛𝄛 // <red>

let libr = lib();
// @ts-ignore
if (Type.isUDN(libr)) print("CRITICAL: failed to access lib(). Check permissions.")

let ent = entry();
// @ts-ignore
if (Type.isUDN(ent)) print("CRITICAL: failed to access entry(). Library may have zero entries, or check permissions.")

let uie = ui();

/** @typedef fontUI
 * @property {string|null|undefined} color
 * @property {number|null|undefined} size
 * @property {string|null|undefined} style
 */
// note ────￫ Ui <#C678FF>
let  UI = {
  // *−−−⊣  Ui.text ⊢−−− // <#69D204>
  /** <font size=1>―――――――――――――――――――――――――――――――――――――――――――――――――――――――――<br>
   * memento UI text box<br><b><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#5BAE98">
   * @param {Object[]} options </font></b> { <font color="#FFB6D3"><i>Object[]</i></font> } — <i>optional parameters</i><b><font color="#D5BAEE">
   * @param {string|null|undefined} [options[].color] </font></b> { <font color="#FFB6D3"><i>color</i></font> } — <i>the font color</i><b><font color="#D5BAEE">
   * @param {number|null|undefined} [options[].size] </font></b> { <font color="#FFB6D3"><i>size</i></font> } — <i>the font size</i><b><font color="#D5BAEE">
   * @param {string|null|undefined} [options[].style] </font></b> { <font color="#FFB6D3"><i>style</i></font> } — <i>the font style</i><b><font color="#D5BAEE">
   * @param {"upper"|"lower"|"cap"} [options[].to_case] </font></b> { <font color="#FFB6D3"><i>to_case</i></font> } — <i>the font case </i><br><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#FFAC18">
   * @return {textUI} </font></b>{ <font color="#FFB6D3"><i>textUI</i></font> } <i>a textUI object </i></font>*/
  text(text="", ...options) {
    let defaults = { color:c.white, size:16, style:"", to_case:"lower" };
    let { color, size, style, to_case } = pna(options, defaults);
    
    if (to_case === "lower") text = lower(text);
    else if (to_case === "upper") text = upper(text);
    else if (to_case === "cap") text = Str.case.title(text);
    else nb.err("missing case", line());
    
    return uie.text(text).font({color, style, size})
  },
  // *−−−⊣  Ui.edit ⊢−−− // <#69D204>
    /** <font size=1>―――――――――――――――――――――――――――――――――――――――――――――――――――――――――<br>
   * memento UI edit box<br><b><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#5BAE98">
   * @param {Object[]} options </font></b> { <font color="#FFB6D3"><i>Object[]</i></font> } — <i>optional parameters</i><b><font color="#D5BAEE">
   * @param {string|null|undefined} [options[].color] </font></b> { <font color="#FFB6D3"><i>color</i></font> } — <i>the font color</i><b><font color="#D5BAEE">
   * @param {number|null|undefined} [options[].size] </font></b> { <font color="#FFB6D3"><i>size</i></font> } — <i>the font size</i><b><font color="#D5BAEE">
   * @param {string|null|undefined} [options[].style] </font></b> { <font color="#FFB6D3"><i>style</i></font> } — <i>the font style</i><b><font color="#D5BAEE">
   * @param {string|null|undefined} [options[].tag] </font></b> { <font color="#FFB6D3"><i>tag</i></font> } — <i>a tag to access later</i><br><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#FFAC18">
   * @return {editUI} </font></b>{ <font color="#FFB6D3"><i>textUI</i></font> } <i>a editUI object </i></font>*/
  edit(text="", ...options) {
    let defaults = { color:c.white, size:16, style:"", tag:null };
    let { color, size, style, tag } = pna(options, defaults);
    let output = uie.edit(text).font({color, style, size});
    return (tag) ? output.tag(tag) : output;
  },
  // *−−−⊣  Ui.choice ⊢−−− // <#69D204>
  choice(i=0, choices=[], change=null) {
    let output = uie.choiceBox(i, choices);
    //return (change) ? output.onChange(change) : output;
  },
  elements: {
    /**
     * preformatted UI element header 1
     * @param {string} text 
     * @param {Object[]} options 
     * @param {string|null|undefined} [options[].color] 
     * @param {number|null|undefined} [options[].size] 
     * @param {string|null|undefined} [options[].style]
     * @param {"upper"|"lower"|"cap"} [options[].to_case]
     * @return {textUI}
     */
    head1(text, ...options) { return UI.text(text, pna(options, { color:c.mdmain, size:24, style:"bold", to_case:"upper" })); },
    head2(text, ...options) { return UI.text(text, pna(options, { color:c.mdbluegreen, size:20, style:"bold", to_case:"upper" })); },
    desc(text, ...options) { return UI.text(text, pna(options, { color:c.mdmain, size:16, style:"bold" })); },
    edit(text, ...options) { return UI.edit(text, pna(options, { color:c.white, size:16, style:"", tag:text })); }
  },
  fixed: {
    
  },
  line: {
    textEdit(description, edit_text, ...args) {
      let defaults = {
        desc_color:c.mdmain, desc_size:16, desc_style: "bold" , desc_width:88,
        edit_color:c.white, edit_size:16, edit_style: "", edit_width:500
      };
      let { desc_color, desc_size, desc_style, desc_width, edit_color, edit_size, edit_style, edit_width } = pna(args, defaults);
      let txt = UI.text(description, desc_color, desc_size, desc_style)
        .width(desc_width);
      let edt = UI.edit(edit_text, edit_color, edit_size, edit_style)
        .tag(description)
        .width(edit_width);
      return UI.layout(txt, edt, {horiz:true});
    },
    txtEditButton() {
      
    }
  },
  /** <font size=1>―――――――――――――――――――――――――――――――――――――――――――――――――――――――――<br>
   * a container is<br>-> a part of a line that has a fixed width<br>-> contains one or more elements of varying individual width<br><b><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#5BAE98">
   
   * <br><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#FFAC18">
   
   </i></font>*/
  container(width, ...args) {
    /** @type {{named, unnamed:pagesUI|textUI|editUI|choiceBoxUI|checkBoxUI|buttonUI|imageUI}} */
    let { named, unnamed } = pua(args);
    if (width < 1) return nb.err(`width (${width}) must be greater than 0`, line());
    if (!val(unnamed)) return nb.err("At least one element is required for container", line());
    
    return uie.layout(unnamed).width(width).horizontal();
  },
  // *−−−⊣  layout ⊢−−− // <#69D204>
  layout(...args) {
    let defaults = { horiz: false };
    let { named, unnamed } = pua(args, defaults);
    let horiz = named.horiz;
    let output = uie.layout(unnamed);
    return (horiz) ? output.horizontal() : output;
  }
};
let UIe = UI.elements;

// note ────￫ Lib <#C678FF>
let Lib = {
  // *−−−⊣ Lib.get ⊢−−− // <#69D204>
  /** <font size=1>――――――――――――――――――――――――――――――――――――――――――――――――――――――――<br>
   * get a library by name or id. only input one - id takes precedence <br><b><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#5BAE98">
   * @param {object[]} args </font></b> { <font color="#FFB6D3"><i>object[]</i></font> } — <i>enter either id or name</i><b><font color="#D5BAEE">
   * @param {?string} [args[].name=null] </font></b> { <font color="#FFB6D3"><i>?string</i></font> } [&nbsp;<font color="#75F4FF">null</font>&nbsp;] — <i>name of library</i><b><font color="#D5BAEE">
   * @param {?string} [args[].id=null] </font></b> { <font color="#FFB6D3"><i>?string</i></font> } [&nbsp;<font color="#75F4FF">null</font>&nbsp;] — <i>id of library</i><font color="#696C75" size=1><br>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#FFAC18">
   * @return {?Library} </font></b>{ <font color="#FFB6D3"><i>Library|null</i></font> } <i>returns requestedlibrary if found</i></font>*/
  get(...args) {
    /** default values
     * @type {{name?:?string, id?:?string}} */
    let defaults = { name: null, id: null };
    /** @type {{name?:?string, id?:?string}} */
    let { name, id } = pna(args, defaults);

    if (id) {
      try { return libById(id); }
      catch (error) { return nb.err(`error accessing library ${id}`, line(), { return_val:null, error:error }); }
    }
    else if (name) {
      try { return libByName(name); }
      catch (error) { return nb.err(`error accessing library ${name}`, line(), { return_val:null, error:error} ); }
    }
    else return nb.err(`no valid input given for Lib.get`, line(), { return_val:null })
  },
  // *−−−⊣ Lib.getFullField ⊢−−− // <#69D204>
  /** <font size=1>―――――――――――――――――――――――――――――――――――――――――――――――――――――――――<br>
   * get all field values from the full entry list, from the input field name and library<br><b><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#5BAE98">
   * @param {string} field_name </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>string</i></font> } — <i>the field to access</i><b><font color="#5BAE98">
   * @param {Object[]} args </font></b> { <font color="#FFB6D3"><i>Object[]</i></font> } — <i>optional parameters</i><b><font color="#D5BAEE">
   * @param {boolean} [args[].unique=true] </font></b> { <font color="#FFB6D3"><i>boolean</i></font> } [&nbsp;<font color="#75F4FF">true</font>&nbsp;] — <i>toggle whether to filter the output array for duplicates</i><b><font color="#D5BAEE">
   * @param {Library} [args[].library=libr] </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>Library</i></font> } [&nbsp;<font color="#75F4FF">libr</font>&nbsp;] — <i>library to access</i><br><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#FFAC18">
   * @return {*[]} </font></b>{ <font color="#FFB6D3"><i>*[]</i></font> } <i>returns an array of field values</i></font>*/
  getFullField(field_name, ...args) {
    /** default values
     * @type {{unique:boolean, library:libr }} */
    let defaults = { unique: true, library: libr };
    /** @type {{unique:boolean, library:libr }} */
    let { unique, library } = pna(args, defaults);
    let entrs = Lib.entries(library);

    if (entrs.length < 1) return nb.err(`Warning: library ${library.name} has no entries`, line(), { return_val:[] });
    else if (unique) return Arr.getUnique(entrs.map(e => f.get(field_name, e)).filter(Boolean));
    else return entrs.map(e => f.get(field_name, e)).filter(Boolean);
  },
  // *−−−⊣ Lib.entries ⊢−−− // <#69D204>
  /** <font size=1>―――――――――――――――――――――――――――――――――――――――――――――――――――――――――<br>
   * get an array of entry objects in a library<br><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#5BAE98">
   * @param {Library} library=libr </font></b> { <font color="#FFB6D3"><i>Library</i></font> } [&nbsp;<font color="#75F4FF">libr</font>&nbsp;] ― <i>the library to get all entries from</i><b><font color="#5BAE98"></b></font><font color="#696C75" size=1><br>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#FFAC18">
   * @return {Entry[]} </font></b>{ <font color="#FFB6D3"><i>Entry[]</i></font> } <i> ― array of entries</i></font>*/
  entries(library=libr) {    
    try { return library.entries(); }
    catch (error) { return nb.err(`Cannot access library "${library}" entries.`, line(), { return_val:[], error:error }); }
  },
  // *−−−⊣ groupEntries ⊢−−− // <#69D204>
  /** <font size=1>―――――――――――――――――――――――――――――――――――――――――――――――――――――――――<br>
   * groups entries in a library by an input field in an object<br>currently only works on STRING group fields<br><b><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#5BAE98">
   * @param {string} group_fn </font></b> { <font color="#FFB6D3"><i>string</i></font> } — <i>the name of the field to group by</i><b><font color="#5BAE98">
   * @param {Library} [library=libr] </font></b> { <font color="#FFB6D3"><i>Library</i></font> } [&nbsp;<font color="#75F4FF">libr</font>&nbsp;] — <i>the library to access</i><br><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#FFAC18">
   * @return {Object.<string,Entry[]>} </font></b>{ <font color="#FFB6D3"><i>Object.<string,Entry[]></i></font> } <i>returns an object keyed on the input group field with arrays of matching entries    </i></font>*/
  groupEntries(group_fn, library=libr) {
    let type = Type.md.get(group_fn, library).gen;
    if (!Type.isPrimitive(type)) return nb.err(`Update Lib.groupEntries for gen type ${type}`, line(), { return_val:{} });

    /** @type {Object.<string,Entry[]>} */
    let grouped = {};
    
    Lib.entries(library).forEach(e => {
      let group = f.get(group_fn, e);
      let curr_group = grouped[group] ?? [];
      
      curr_group.push(e);
      grouped[group] = Array.from(curr_group);
    });
    return grouped;
  },
  // *−−−⊣ Lib.lastEntry ⊢−−− // <#69D204>
  /** <font size=1>―――――――――――――――――――――――――――――――――――――――――――――――――――――――――<br>
   * gets the most recently created entry from a specified library<br><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#5BAE98">
   * @param {Library} library=libr </font></b> { <font color="#FFB6D3"><i>Library</i></font> } [&nbsp;<font color="#75F4FF">libr</font>&nbsp;] — <i>the library to access</i><font color="#696C75" size=1><br>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#FFAC18">
   * @return {?Entry} </font></b>{ <font color="#FFB6D3"><i>?Entry</i></font> } <i>returns the most recently created entry</i></font>*/
  lastEntry(library=libr) {
    try { return library.lastEntry(); }
    catch (error) { return nb.err(`Cannot access library "${library.name}" lastEntry.`, line(), { return_val:null, error:error }); }
  },
  // *−−−⊣ Lib.fields ⊢−−− // <#69D204>
  /** <font size=1>―――――――――――――――――――――――――――――――――――――――――――――――――――――――――<br>
   * get all fields in a library<br><b><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#5BAE98">
   * @param {Library} [library=libr] </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>Library</i></font> } [&nbsp;<font color="#75F4FF">libr</font>&nbsp;] — <i>the library to access</i><br><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#FFAC18">
   * @return {string[]} </font></b>{ <font color="#FFB6D3"><i>string[]</i></font> } <i>returns an array of field mames, or an empty array if there are none</i></font>*/
  fields(library=libr) {    
    try { return library.fields(); }
    catch (error) { return nb.err(`Cannot access library "${library.name}" fields.`, line(), { return_val:[], error:error }); }
  },
  toCase: {
    /** <font size=1>―――――――――――――――――――――――――――――――――――――――――――――――――――――――――<br>
     * updates a field in a library to lowercase<br><b><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#5BAE98">
     * @param {string} field_name </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>string</i></font> } — <i>the field to uodatw</i><b><font color="#5BAE98">
     * @param {Library} [library=libr] </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>Library</i></font> } [&nbsp;<font color="#75F4FF">libr</font>&nbsp;] — <i>the library to access</i><b><font color="#5BAE98">
     * @param {string?} [new_path=null] </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>string</i></font> } [&nbsp;<font color="#75F4FF">null</font>&nbsp;] — <i>if modifying a tree field, a new seperate field must be created to copy updated values into, because memento doesnt differentiate case when comparing item values in existing tree list of items.. The old field can then be deleted.</i><br><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#FFAC18">
     * @return {void} </font></b>{ <font color="#FFB6D3"><i>void</i></font> } <i>no return</i></font>*/
    lower(field_name, library=libr, new_path=null) {
      let count = 0;
      let entrs = Lib.entries(library);
      
      entrs && entrs.forEach(e => {
        let fld = f.get(field_name, e);
        let type = Type.get(fld);

        if (type === "string") {
          Ent.set(field_name, fld.toLowerCase(), e);
          return;
        }
        else if (Type.isArray(fld)) {
          let mdtype = Type.md.get(field_name, library);
          let output = [];
          
          if (mdtype.gen === "string array") {
            output = fld.map(
              /** @param {string} f */
              f => f.toLowerCase()
            );
            if (mdtype.main === "hierarchy" || new_path) {
              if (new_path) Ent.set(new_path, output.join(), e);
              else nb.err("missing new path for hierarchy", line());
              return;
            }
          }
          else if (mdtype.gen === "list array") {
            output = fld.map(
              /** @param {{value:string, checked:boolean}} f */
              f => {
                return { value: f.value.toLowerCase(), checked: f.checked }
              });
          }
          Ent.set(field_name, output.join(), e);
        }
        count++;
      });
      // @ts-ignore
      print(`updated ${count} entries to lower case`);
    }
  },
  // *−−−⊣ Lib.getEntry ⊢−−− // <#69D204>
  /** <font size=1>―――――――――――――――――――――――――――――――――――――――――――――――――――――――――<br>
   * get a library entry<br><b><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#5BAE98">
   * @param {Object[]} args </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>Object[]</i></font> } — <i>optional parameters</i><b><font color="#D5BAEE">
   * @param {?string} [args[].id=null] </font></b> { <font color="#FFB6D3"><i>?string</i></font> } [&nbsp;<font color="#75F4FF">null</font>&nbsp;] — <i>entry id</i><b><font color="#D5BAEE">
   * @param {?string} [args[].name=null] </font></b> { <font color="#FFB6D3"><i>?string</i></font> } [&nbsp;<font color="#75F4FF">null</font>&nbsp;] — <i>entry name</i><b><font color="#D5BAEE">
   * @param {Library} [args[].library=libr] </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>Library</i></font> } [&nbsp;<font color="#75F4FF">libr</font>&nbsp;] — <i>library to access</i><font color="#696C75" size=1><br>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#FFAC18">
   * @return {?Entry} </font></b>{ <font color="#FFB6D3"><i>?Entry</i></font> } <i>returns entry if found, else null</i></font>*/
  getEntry(...args) {
    /** @type {{id?:?string, name?:?string, library:Library}} */
    let defaults = { id: null, name: null, library: libr }
    /** @type {{id?:?string, name?:?string, library:Library}} */    
    let { id, name, library } = pna(args, defaults);

    if (id) {
      try { return library.findById(id); }
      catch (error) { return nb.err(`Error getting entry id ${id} from library "${library.name}"`, line(), { error:error }); }
    }
    else if (name) {
      try { return library.findByKey(name); }
      catch (error) { return nb.err(`Error getting entry name ${name} from library "${library.name}"`, line(), { error:error }); }
    }
    else { return nb.err("No parameters entered.", line()) }
  },
  // *−−−⊣ Lib.find ⊢−−− // <#69D204>
  /** <font size=1>search a Library for a string term
   * ⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯<b><font color="#6BC6FF">
   * @param {string} query </font></b><font color="#EDDEAA">✦</font> — <i>term to search for</i><b><font color="#6BC6FF">
   * @param {Object[]} args </font></b> { <font color="#FFB6D3"><i>Object[]</i></font> } — <i>optional parameters</i><b><font color="#D5BAEE">
   * @param {string} [args[].exclude_id=null] </font></b> { <font color="#FFB6D3"><i>?string</i></font> } [&nbsp;<font color="#75F4FF">null</font>&nbsp;] — <i>an id to exclude from the search</i><b><font color="#D5BAEE">
   * @param {string} [args[].field_name=null] </font></b> { <font color="#FFB6D3"><i>?string</i></font> } [&nbsp;<font color="#75F4FF">null</font>&nbsp;] — <i>a specific field in the library to search</i><b><font color="#D5BAEE">
   * @param {Library} [args[].library=libr] </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>Library</i></font> } [&nbsp;<font color="#75F4FF">libr</font>&nbsp;] — <i>the library to access</i><font color="#696C75"><br>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#FFAC18">
   * @return {Entry[]} </font></b><i>array of entries that contain the search query</i></font>*/
  find(query, ...args) {
    let defaults = { exclude_id: null, field_name: null, library: libr };
    /** @type {{exclude_id?:string, field_name?:string, library:Library}} */
    let { exclude_id, field_name, library } = pna(args, defaults);
    let q = [];
    
    if (field_name) {
      ents.forEach(e => { 
        if (f.get(field_name, e) === query) q.push(e);
      });
    }
    else {
      try { q = library.find(query).filter(Boolean); }
      catch (error) { nb.err(`Error querying library "${library.name}" for "${query}".`, line(), { error:error }); }
    }
    
    if (exclude_id) return q.filter(match => match.id !== exclude_id); 
    else return q;
  },
  /**
   * syncs fields between entries
   * types:
   *   one master, fills all matches -- check for mismatches
   *   no master
   *     pool values -> fill all matches
   *     one value -> fill all matches -- check for mismatch
   */
  syncFields(...args) {
    let defaults = { 
      match_fn:"", match_fn_src:"", match_fn_tgt:"",
      sync_fn:"", sync_fn_src:"", sync_fn_tgt:"",
      lib_src:libr, lib_tgt:libr
    };
    let { match_fn, match_fn_src, match_fn_tgt, sync_fn, sync_fn_src, sync_fn_tgt, lib_src, lib_tgt } = pna(args, defaults);

    if (match_fn !== "") {
      match_fn_src = match_fn;
      match_fn_tgt = match_fn;
    }
    if (sync_fn !== "") {
      sync_fn_src = sync_fn;
      sync_fn_tgt = sync_fn;
    }
    if (match_fn_src === "") return nb.err("Missing match source field name", line());
    if (match_fn_tgt === "") return nb.err("Missing match target field name", line());
    if (sync_fn_src === "") return nb.err("Missing sync source field name", line());
    if (sync_fn_tgt === "") return nb.err("Missing sync target field name", line());
    let in_lib = (lib_src.id === lib_tgt.id) ? true : false;

    // create matching entries dictionaries
    let group_src = Lib.groupEntries(match_fn_src, lib_src);
    let group_tgt = (in_lib) && Lib.groupEntries(match_fn_tgt, lib_tgt);

    // currently working for a single string expected sync value - check for mismatch, no master entry
    Object.keys(group_src).forEach(key => {
      let src_matches = group_src[key];
      if (!val(src_matches)) return;
      
      let sync = "";

      // get sync value for group
      // more than one group match
      if (src_matches.length > 1) {
        // source and target library are the same
        if (in_lib) {
          // loop thru matches
          src_matches.forEach(match => {
            let sync_val = f.get(sync_fn_src, match);
            if (!val(sync_val)) return;

            // expecting one sync value
            if (sync === "") sync = sync_val;
            else if (sync !== sync_val) nb.err(`Mismatched sync_vals ${sync} and ${sync_val} for entry ${match.name}`, line());
            else return;
          });
          
          // update entry sync fields to sync value
          src_matches.forEach(match => Ent.set(sync_fn_tgt, sync, match));
        }
        else nb.err("time to update Lib.syncFields for different libraries", line());
      }
    });
  },
  /** <font size=1>―――――――――――――――――――――――――――――――――――――――――――――――――――――――――<br>
   * clears a field in every entry in a library<br><b><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#5BAE98">
   * @param {string} field_name </font></b> { <font color="#FFB6D3"><i>string</i></font> } — <i>the field to clear</i><b><font color="#5BAE98">
   * @param {Library} [library=libr] </font></b> { <font color="#FFB6D3"><i>Library</i></font> } [&nbsp;<font color="#75F4FF">libr</font>&nbsp;] — <i>the library to access</i></font>*/
  clearField(field_name, library=libr) {
    let type = Type.md.get(field_name, library).gen;
    if (!type || type === undefined) return;
    
    if (Type.isPrimitive(type)) ents.forEach(e => Ent.set(field_name, "", e));
    else if (type.includes("array")) ents.forEach(e => Ent.set(field_name, [], e));
    else nb.err(`Update Lib.clearField for type ${type}`, line());
  },
  linkRoots() {
    
  },
  // *−−−⊣  Lib.getFullTree ⊢−−− // <#69D204>
  /**
   * @param {string} tree_field_name 
   * @param {Library} [library=libr] 
   */
  getFullTree(tree_field_name, library=libr) {   
    let es = this.entries(library);
    let tree_arrays = [];

    // loop thru entries
    es.forEach(e => {
      let trees = f.get(tree_field_name, e);
      /** @type string[] */
      let ts = [];

      if (trees.includes(" ")) ts = trees.split(" ");
      
      ts.forEach(t => tree_arrays.push(t.split("/")));
    });
    return Arr.getTrie(tree_arrays.filter(Boolean));
  }
}

let ents = Lib.entries();
let last = Lib.lastEntry();
/** @type string[] */
let field_names = Lib.fields();

let libs = {
  games: { 
    coc: {
      creatures: Lib.get({ id:"RzIqd0NOIVBYY08oMiVsRmJKeHQ" }),
      skills: Lib.get({ id:"WGJza2JAamtHQSo2TVhibEsrYzk" })
    }
  },
  amz: {
    cat_ids: Lib.get({ id:"QFpDQzcxbFshJkwzeSFPQjJjQGU" }),
    h0: Lib.get({ id:"RVgqUSlTa0NScipYWm5PSUhFZ1M" }),
    h1: Lib.get({ id:"WU5HaEM3LXlUeFBhOUFrQ2ZxbyM" })
  }
};

// note ────￫ Ent <#C678FF>
let Ent = {
  // *−−−⊣ Ent.lastMod ⊢−−− // <#69D204>
  // ?────￫ lm <#4695E4>
  lastModified(entry=ent) {
    try {
      let last_mod = entry.lastModifiedTime;
      
      if (last_mod) return last_mod.getTime();
      else return nb.err("Failed to access lastModifiedTime", line());
    }
    catch(error) {
      return nb.err("Failed to access lastModifiedTime", line(), { error:error });
    }
  },
  // *−−−⊣ Ent.field ⊢−−− // <#69D204>
  /** Entry functions that work with a specific field(s) */
  field: {
    // *−−−⊣ Ent.field.get ⊢−−− // <#69D204>
    // ?────￫ f.get <#4695E4>
    /** <font size=1>―――――――――――――――――――――――――――――――――――――――――――――――――――――――――<br>
     * gets an entry field with a given input fieldname<br>→ if the field is a scriptablelist, returns a real array<br><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#5BAE98">
     * @param {string} field_name </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>string</i></font> } — <i>the field name to access</i><b><font color="#5BAE98">
     * @param {Entry} [entry=ent] </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>Entry</i></font> } [&nbsp;<font color="#75F4FF">ent</font>&nbsp;] — <i>the entry to access</i><b><font color="#5BAE98">
     * @param {boolean} [fix=true] </font></b> { <font color="#FFB6D3"><i>boolean</i></font> } [&nbsp;<font color="#75F4FF">true</font>&nbsp;] — <i>toggle to manually turn off array scriptablelist fixing</i><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#FFAC18">
     * @return {any} </font></b>{ <font color="#FFB6D3"><i>any</i></font> } <i>the field value</i></font>*/
    get(field_name, entry=ent, fix=true) {      
      try {
        let fld = entry.field(field_name);
  
        if (Type.get(fld) === "scriptablelist" && fix === true) {
          // @ts-ignore
          if (Type.get(fld[0]) === "entry") return fld;//print("Caution: converting a scriptablelist of entries to a true array. Certain actions may not work.")
          
          return Array.from(fld);
        }
        else return fld;
      }
      catch (error) { return nb.err(`Error accessing entry "${entry}" field "${field_name}".`, line(), { return_val:[], error:error }); }
    },
    // *−−−⊣ Ent.field.join ⊢−−− // <#69D204>
    /** <font size=1>―――――――――――――――――――――――――――――――――――――――――――――――――――――――――<br>
     * concat a field of any type into a single string value. entries concat by name.<br><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#5BAE98">
     * @param {string} fn </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>string</i></font> } — <i>the input field</i><b><font color="#5BAE98">
     * @param {string} delim </font></b> { <font color="#FFB6D3"><i>string</i></font> } [&nbsp;<font color="#75F4FF">" | "</font>&nbsp;] — <i>the delimiter to use when joining elements</i><br><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#FFAC18">
     * @return {string} </font></b>{ <font color="#FFB6D3"><i>string</i></font> } <i>the joined string</i></font>*/
    join(fn, delim=" ⎪ ", entry=ent) {
      if (!val(fn)) { return nb.err(`invalid field ${fn}`,line()); }
      
      let full = [];
      /** @type Entry[] */
      let fld = f.get(fn, entry);
      let type = Type.md.get(fn).main;

      if (type === "string")
        full = [fld];
      else if (type === "linked_entries")
        fld.forEach(fd => full.push(fd.name));
      else if (Type.isArray(type))
        fld.forEach(fd => full.push(fd));
      else
        nb.err(`update Ent.field.join for type ${type}`, line());

      return (val(full)) 
        ? full.filter(Boolean).join(delim)
        : nb.err(`invalid full`,line());
    },
    // *−−−⊣  Ent.field.subJoin ⊢−−− // <#69D204>
    /** <font size=1>―――――――――――――――――――――――――――――――――――――――――――――――――――――――――<br>
     * description<br><b><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#5BAE98">
     * @param {string} main </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>*</i></font> } — <i>description</i><b><font color="#5BAE98">
     * @param {string} sub </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>string</i></font> } — <i>description</i><br><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#FFAC18">
     * @return {string} </font></b>{ <font color="#FFB6D3"><i>string</i></font> } <i>description</i></font>*/
    subJoin(main, sub) {
      let n;
      
      if (val(main)) {
        main = f.join(main);
      
        if (val(main)) {
          if (val(sub)) {
            sub = f.join(sub);
            
            if (val(sub)) n = `${main} (${sub})`;
            else n = nb.err("Error joining sub.", line(), { return_val:"" });
          }
          else n = nb.trace("Invalid sub.", line(), { return_val:main });
        }
        else n = nb.err("Error joining main.", line(), { return_val:"" });
      }
      else n = nb.err("Invalid main.", line(), { return_val:"" });
     
      if (val(n)) return n
      else return "";
    },
    // *−−−⊣  Ent.field.clear ⊢−−− // <#69D204>
   /* clear() {
      let choice_box = Ui.choice(0, field_names );
      let selected_field;
      
      showMainDialog();
      
      function showMainDialog() {
        let dlg = dialog()
          .title("confirm")
          .view(layout)
          .positiveButton("confirm", () => {
            // get choice box selection
            let selected_fieldname = field_names[choice_box.selected];
    
            // get the field corresponding to the selection
            selected_field = f.get(selected_fieldname);
    
            // confirmation
            showNestedDialog(selected_field);
            return true;
          })
          .negativeButton("cancel", () => { return true; })
          .show();
      }
      
      function showNestedDialog(selected_field) {
        // get selected field type
        let type = Type.get(selected_field);
        let new_val;
        
        if (TYPES.UDN.has(type)) new_val = null;
        //else if (type === scriptablelist)
        
        let nested_dialog = dialog()
          .title("confirm clear field")
          .view()
          .positiveButton("confirm", () => {
            return true;
          })
          .negativeButton("cancel", () => { showMainDialog() })
          .show();
      }
    },*/
    // *−−−⊣ Ent.field.valIsUnique ⊢−−− // <#69D204>
    /** <font size=1>―――――――――――――――――――――――――――――――――――――――――――――――――――――――――<br>
     * description<br><b><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#5BAE98">
     * @param {*} value </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>*</i></font> } — <i>description</i><b><font color="#5BAE98">
     * @param {string} [field_name] </font></b> { <font color="#FFB6D3"><i>string</i></font> } — <i>description</i><b><font color="#5BAE98">
     * @param {Entry} [entry=ent] </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>Entry</i></font> } [&nbsp;<font color="#75F4FF">ent</font>&nbsp;] — <i>the entry to access</i><b><font color="#5BAE98">
     * @param {Library} [library=libr] </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>Library</i></font> } [&nbsp;<font color="#75F4FF">libr</font>&nbsp;] — <i>the library to access</i><br><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#FFAC18">
     * @return {boolean} </font></b>{ <font color="#FFB6D3"><i>boolean</i></font> } <i>description</i></font>*/
    valIsUnique(value, field_name="name", entry=ent, library=libr) {
      // search library for entries with matching term
      // filter out query entry by id
      // filter in only the entry where the desired field value is identical
      let match = val(value) && library.find(value).filter(m => 
        m.id !== entry.id && f.get(field_name, m) === value);
    
      return val(match) ? true : false;
    }
  },
  // *−−−⊣ Ent.link ⊢−−− // <#69D204>
  /** Entry functions for working with linked entry fields */
  link: {
    // *−−−⊣ Ent.link.to ⊢−−− // <#69D204>
    to(entry=ent, library=libr) {
      try {
        return library.linksTo(entry);
      }
      catch(error) {
        return nb.err(`error finding entries in library that link to input entry`,line(), { return_val:[], error:error });
      }
    },
    // *−−−⊣ Ent.link.names ⊢−−− // <#69D204>
    /** <font size=1>―――――――――――――――――――――――――――――――――――――――――――――――――――――――――<br>
     * description<br><b><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#5BAE98">
     * @param {Entry[]} link_field </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>Entry[]</i></font> } — <i>description</i><br><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#FFAC18">
     * @return {string[]} </font></b>{ <font color="#FFB6D3"><i>string[]</i></font> } <i>description</i></font>*/
    names(link_field) {
      if (!val(link_field)) { return nb.err(`invalid link_field ${link_field}`, line(), { return_val:[] }) };
      return link_field.map(link => link.name);
    },
    // *−−−⊣ Ent.link.sub ⊢−−− // <#69D204>
    /** get a linked entry list's subfield
     * @param {string} link_fn the name of the linked field that contains a subfield
     * @param {string} sub_fn 
     * @param {Entry} [entry=ent] 
     */
    sub(link_fn, sub_fn, entry=ent) {
      /** @type Entry[] */
      let link_field = f.get(link_fn, entry);
    
      if (val(link_field))
        return link_field.map(link => f.get(sub_fn, link));
      else
        return nb.err(`invalid linked field ${link_fn}`, line());
    },
    // *−−−⊣ Ent.link.getAttr ⊢−−− // <#69D204>
    /**
     * @param {string} attr_name 
     * @param {Entry} linked_ent 
     */
    getAttr(attr_name, linked_ent) {
      try { return linked_ent.attr(attr_name); }
      catch (error) { nb.err(`Error extracting attrs from entry ${linked_ent.name}`, line(), { error:error }); }
    }
  },
  // *−−−⊣ Ent.set ⊢−−− // <#69D204>
  /** <font size=1>―――――――――――――――――――――――――――――――――――――――――――――――――――――――――<br>
   * set an entry field to a specified value<br><b><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#5BAE98">
   * @param {string} field_name </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>string</i></font> } — <i>the name of the field to set</i><b><font color="#5BAE98">
   * @param {*} value </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>*</i></font> } — <i>the value to set the field to</i><b><font color="#5BAE98">
   * @param {Entry} [entry=ent] </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>Entry</i></font> } [&nbsp;<font color="#75F4FF">ent</font>&nbsp;] — <i>the entry to access</i><br><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#FFAC18">
   * @return {void} </font></b>{ <font color="#c1b6ff"><i>void</i></font> }</font>*/
  set(field_name, value, entry=ent) {    
    try { entry.set(field_name, value); }
    catch (error) { nb.err(`Failed to set entry field ${field_name} to ${value}`, line(), { error:error }); }
  },
  // *−−−⊣  Ent.differentiateNames ⊢−−− // <#69D204>
/** <font size=1>―――――――――――――――――――――――――――――――――――――――――――――――――――――――――<br>
 * (re)names an entry based on uniqueness and related values<br>→ include desired spacing in delims<br>→ called on a specific entry
  <br><b><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#5BAE98">
 * @param {string} main_fn </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>string</i></font> } — <i>the name of the main entry field to base name update on</i><b><font color="#5BAE98">
 * @param {string} diff_fn </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>string</i></font> } — <i>field to use when adding to main name to differentiate between identical values</i><b><font color="#5BAE98">
 * @param {string} name_fn </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>string</i></font> } — <i>the name of the field to use when setting the updated name</i><b><font color="#5BAE98">
 * @param {Object[]} args </font></b> { <font color="#FFB6D3"><i>Object[]</i></font> } — <i>optional parameters</i><b><font color="#D5BAEE">
 * @param {Entry} [args[].entry=ent] </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>Entry</i></font> } [&nbsp;<font color="#75F4FF">ent</font>&nbsp;] — <i>entry to access</i><b><font color="#D5BAEE">
 * @param {string} [args[].main_delim] </font></b> { <font color="#FFB6D3"><i>string</i></font> } [&nbsp;<font color="#75F4FF">" | "</font>&nbsp;] — <i>the delimiter to use when joining the main field items</i><b><font color="#D5BAEE">
 * @param {string[]} [args[].diff_delims] </font></b> { <font color="#FFB6D3"><i>string[]</i></font> } [&nbsp;<font color="#75F4FF">[" (", ")"]</font>&nbsp;] — <i>the two delimiters to place on either end of the differentiation field<br>→ include spacing between main and diff here</i><b><font color="#D5BAEE">
 * @param {string[]} [args[].diff_only_delims] </font></b> { <font color="#FFB6D3"><i>string[]</i></font> } [&nbsp;<font color="#75F4FF">["",""]</font>&nbsp;] — <i>the delimiters to use when main does not exist and only diff is displayed</i><b><font color="#D5BAEE">
 * @param {string} [args[].generic_name] </font></b> { <font color="#FFB6D3"><i>string</i></font> } [&nbsp;<font color="#75F4FF">"generic"</font>&nbsp;] — <i>the term to add when either main or diff is missing</i><br><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#FFAC18">
 * @return {void} </font></b>{ <font color="#c1b6ff"><i>void</i></font> }</font>*/
  differentiateNames(main_fn, diff_fn, name_fn, ...args) {
    let defaults = {
      entry: ent,
      main_delim: " | ",
      diff_delims: [" (", ")"],
      diff_only_delims: ["", ""],
      generic_name: "generic"
    };
    /** @type {{entry:Entry, library:Library, main_delim:string, diff_delims:string[], diff_only_delims:string[], generic_name:string }}*/
    let { entry, main_delim, diff_delims, diff_only_delims, generic_name } = pna(args, defaults);   
    
    let main = f.get(main_fn, entry);
    let diff = f.get(diff_fn, entry);
    let old_n = f.get(name_fn, entry);
    let n = main;
    //let type = TypeMD.get(main, main_fn);
  
    main = f.join(main, main_delim);
    diff = f.join(diff, main_delim);
  
    let dd0 = diff_delims[0];
    let dd1 = diff_delims[1];
    
    if (val(main)) {
      // if new name doesn't match old, 
      if (main !== old_n) {
        // find names with old parameters 
        let old_ps = old_n.split(dd0)[0];
        let old_matches = Lib.find(old_ps, {exclude_id: entry.id});
        
        // if exactly one match, rename it
        let old_duplicates = old_matches
          .filter(match => match.name.split(dd0)[0] === old_ps);
      
        if (val(old_duplicates) && old_duplicates.length === 1)
          Ent.set(name_fn, old_ps, old_duplicates[0]);
      }
      else nb.trace(`Name ${main} is unique`, line(), {toggle:0})
  
      // find current duplicates
      let matches = Lib
        .find(n, {exclude_id: entry.id})
        .filter(match => match.name === n);
    
      // update current duplicate name && main name
      if (matches.length === 1) {
        // update duplicate
        let dup_diff = f.join(f.get(diff_fn, matches[0]), " | ");      
        let dup_n = (val(dup_diff))
          ? Arr.join([main, dd0, dup_diff, dd1])
          : nb.err("Invalid duplicate diff name", line(), { return_val:"" });
    
        Ent.set(name_fn, dup_n, matches[0]);

        // update main name
        if (val(diff)) 
          n = Arr.join([main, dd0, diff, dd1]);
        else
          nb.err(`Entry name ${main} is a duplicate but diff value "${diff} is invalid.`, line());
      }
      else if (matches.length === 0)
        n = nb.trace("No duplicates found.", line(), {return_val:main, toggle:0});
      else if (matches.length > 1)
        nb.err("Error: multiple duplicates found.", line());
      else
        nb.err("Error finding duplicates.", line());
    }
    else {
      if (val(diff))
        n = [generic_name, diff_only_delims[0], diff, diff_only_delims[1]].filter(Boolean).join("");
      else
        nb.err(`Both main and diff are invalid.`, line());
    }
    // set new name
    if (val(n)) Ent.set("name", n);
  }
};
let f = Ent.field;
let lm = Ent.lastModified;

let Control = {
  /** @return {Library} */
  get lib() {
    let cl = Lib.get({id: "Tk1TVUIwLTsqKU5KVDtnYVpwKWs"});
    if (cl) return cl;
    else return nb.err("error accessing control library", line(), { return_val:null });
  },
  /** @return {Entry} */
  get entry() { 
    let ce = Lib.getEntry({id:"TWRTbHZPSzs8Km91Y3JzViV3ISg", library:this.lib});
    if (ce) return ce;
    else return nb.err("error accessing control entry", line(), { return_val:null });
  }
};
let control = Control.entry;

let fl = {
  /** <font size=1>―――――――――――――――――――――――――――――――――――――――――――――――――――――――――<br>
   * opens a file<br><b><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#5BAE98">
   * @param {string} file_name </font></b><font color="#EDDEAA">✦</font> — { <font color="#FFB6D3"><i>string</i></font> } — <i>the file name</i><b><font color="#5BAE98"><br><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#FFAC18">
   * @return {FileMD?} </font></b>{ <font color="#FFB6D3"><i>FileMD?</i></font> } <i>the opened file</i></font>*/
  open(file_name) {
    try { return file(file_name); }
    catch(error) { return nb.err(`Failed to access file ${file_name}`, line(), { error:error, return_val:null }) }
  },
  /** @param {*} file */
  close(file) {
    try { file.close() }
    catch(error) { nb.err(`Failed to close file ${file_name}`, line(), { error:error }) }
  },
  /**  @param {*} file
  * @return {*[]} */
  readAll(file, delim="\n") {
    if (file) {
      try { return file.readAll().split(delim) }
      catch(error) { return nb.err(`Failed to read file ${file}`, line(), { error:error, return_val:[] }) }
    }
    else return nb.err("Failed to read file, file is null", line(), { return_val:[] });
  },
  /**  @param {*} file
  * @return {string} */
  readLine(file) {
    if (file) {
      try { return file.readLine() }
      catch(error) { return nb.err(`Failed to read file ${file} line`, line(), { error:error, return_val:"" }) }
    }
    else return nb.err("Failed to read file line, file is null", line(), { return_val:"" });
  },
  /** <font size=1>―――――――――――――――――――――――――――――――――――――――――――――――――――――――――<br>
   * reads in a file and returns an array of lines as strings<br><b><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#5BAE98">
   * @param {FileMD} file </font></b> { <font color="#FFB6D3"><i>FileMD</i></font> } — <i>the input file</i><b><font color="#5BAE98">
   * @param {number} file_length </font></b> { <font color="#FFB6D3"><i>number</i></font> } — <i>the line count of the file</i><b><font color="#5BAE98">
   * @param {string} [comment=""] </font></b> { <font color="#FFB6D3"><i>string</i></font> } — <i>the character used to denote a comment</i><br><font color="#696C75" size=1>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</font><b><font color="#FFAC18">
   * @return {string[]} </font></b>{ <font color="#FFB6D3"><i>string[]</i></font> } <i>an array of lines as strings </i></font>*/
  readFile(file, file_length, comment="") {
    let output = [];
    for (let i = 0; i < file_length; i++) {
      let line_in = fl.readLine(file);
      if (!line_in || line_in.length === 0 || line_in[0] === comment) continue;
      output.push(line_in);
    }
    return output;
  },
  /**
   * @param {string} file_name the file name
   * @return {number} the line count of the file
   */
  getLineCount(file_name, delim="\n") {
    let file = this.open(file_name);
    
    if (!file || !file.exists) return nb.err(`Failed to access file ${file_name}`, line(), { return_val:0 });
    
    let f_lines = this.readAll(file, delim);
    return f_lines.length;
  },
  
  fileToDict(file_name, file_length, delim=",", comment="", headers=[], main="", by_line=false) {
    // check input variables
    if (!val(file_name)) return nb.err("Missing file_name", line());
    if (file_length < 1) return nb.err("Length of file must be at least 1", line());
    if (!val(headers)) return nb.err("At least one header required", line());

    // open file
    let file = this.open(file_name);
    if (!file || !file.exists) return nb.err(`error opening file "${file_name}"`, line());

    // read lines into array
    let file_lines = this.readFile(file, file_length, comment);

    // check method of parsing (using unique values or line numbers)
    let main_index;

    // if not using line numbers, check that indicated unique value main is actually unique
    if (by_line === false) {
      // validate inputs
      if (main === "" && headers.length === 1) main = headers[0];
      else return nb.err(`Please specify main header for [${headers}]`, line());
  
      if (!headers.includes(main)) return nb.err(`Headers [${headers}] must contain main "${main}"`, line());

      // get index in headers array of main
      main_index = headers.indexOf(main);

      // check if main values are unique
      //if (this.keyIsUnique())
    }

    let output = {};
    
    // read file into dictionary
    for (let i = 0; i < file_length; i++) {
      let line_in = fl.readLine(file_index);
      if (!line_in || line_in.length === 0 || line_in[0] === comment) continue;
    
      let cells = line_in.split(delim);
      if (!val(cells)) continue;

      //output[cells[main_index]]
      
      headers.forEach((header, index) => {
        output[cells[main_index]]
      });
    }
    fl.close(file_index);
  },
  keyIsUnique(file_name, key_index=0, file_length=0, delim=",", comment="#") {
    // check input variables
    if (!val(file_name)) return nb.err("Missing file_name", line());
    if (file_length === 0) file_length = this.getLineCount(file_name);

    // open file
    let file = this.open(file_name);
    if (!file || !file.exists) return nb.err(`error opening file "${file_name}"`, line());

    // read lines into array
    let file_lines = this.readFile(file, file_length, comment);
    
    // check if main values are unique
    let uniques = new Set;
    let is_unique = file_lines.every(f_line => {
      let cells = f_line.split(delim);
      if (!val(cells)) return true;
      
      if (uniques.has(cells[key_index])) return false;
      else {
        uniques.add(cells[key_index])
        return true;
      }
    });
    return is_unique;
  }
}
/*jslint maxerr: 50000, white: true, browser: true */
/*jshint laxbreak:true */


// @ts-ignore
print("v2.71")

// note ────￫ run <#C678FF>
let run = {
  // *−−−⊣  run.checks ⊢−−− // <#69D204>
  checks(override=false)  {
    // compare current time to last edit time
    let edit_time = f.get("edit_time_control", control);
    let compare = dt.compare(edit_time);

    // if its been more than an hour, run checks
    if (dt.toHrs(compare) > 1 || override) {
      // @ts-ignore
      print(`Running checks...`);
      Type.md.check(); // types check
      
      // set new edit time
      Ent.set("edit_time_control", new Date(), control);
    }
  }
}

run.checks();