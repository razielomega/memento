/* global Arr, nb, line, dialog, ui, message, log, entry, lib, libByName, libById, findByKey, findById, file, entryDefault*/
/*jslint maxerr: 50000, white: true, browser: true */
/*jshint laxbreak:true */

// @ts-nocheck

// !𝄛𝄛𝄛𝄛𝄛𝄛 COLORS 𝄛𝄛𝄛𝄛𝄛𝄛 //

// note ────￫ Colors <#C678FF>
let c = {
  // note ────￫ Colors.names <#C678FF>
  names: {
    // 𝄙𝄙𝄙 MEMENTO 𝄙𝄙𝄙 //
    mdmain: '#2DAFA7', // 𝄘𝄘𝄘 mdmain 𝄘𝄘𝄘 // <#2DAFA7>
    mdmainicon: '#2cb0a5', // 𝄘𝄘𝄘 mdmainicon 𝄘𝄘𝄘 // <#2cb0a5>
    mdrobin: '#34BDB6', // 𝄘𝄘𝄘 mdrobin 𝄘𝄘𝄘 // <#34BDB6>
    mdturquoise: '#29ABB8', // 𝄘𝄘𝄘 mdturquoise 𝄘𝄘𝄘 // <#29ABB8>
    mdblue: '#0099CB', // 𝄘𝄘𝄘 mdblue 𝄘𝄘𝄘 // <#0099CB>
    mdbluedark: '#224F60', // 𝄘𝄘𝄘 mdbluedark 𝄘𝄘𝄘 // <#224F60>
    mdbluedarkdark: '#394A51', // 𝄘𝄘𝄘 mdbluedarkdark 𝄘𝄘𝄘 // <#394A51>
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
  	lightsalmon: '#FFA07A',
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
  	mediumslateblue: '#7B68EE', 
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
  // *−−−⊣  Colors.getHex ⊢−−− // <#69D204>
  getHex(input) {
    let regex = /^#?([0-9A-F]{3}|[0-9A-F]{4}|[0-9A-F]{6}|[0-9A-F]{8})$/i
  
    if (regex.test(input)) {
      if (input[0] === "#") return input;
      else return`#${input}`;
    }
    else if (Object.keys(this.names).includes(input))
      return this.names[input];
    else
      return nb.err(`Input "${input}" is not a valid hex or CSS named color. Returning default color white.`, line(), "#FFFFFF");
  },
  // note ────￫ Colors.convert <#C678FF>
  cv: {
    // *−−−⊣  Colors.convert.hexToHSL ⊢−−− // <#69D204>
    hexToHSL(hex) {
      let { r, g, b } = this.hexToRGB(hex);
      return this.RGBtoHSL(r, g, b);
    },
    // *−−−⊣  Colors.convert.hexToRGB ⊢−−− // <#69D204>
    hexToRGB(hex) {
      // remove hash if it exists
      hex = hex.replace(/^#/, "");
    
      // handle shorthand
      //if (hex.length === 3)
        //hex = hex.split("".map(char => char + char).join(""));
    
      let num = parseInt(hex, 16);
      
      return {
        r: (num >> 16) & 255,
        g: (num >> 8) & 255,
        b: num & 255
      };
    },
    // *−−−⊣  Colors.convert.HSLtoRGB ⊢−−− // <#69D204>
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
    // *−−−⊣  Colors.convert.RGBtoHex ⊢−−− // <#69D204>
    RGBtoHex(r, g, b) {
      let toHex = (component) => {
        let hex = Math.max(0, Math.min(255, component)).toString(16);
        return hex.length === 1 ? "0" + hex : hex;
      };
      return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
    },
    // *−−−⊣  Colors.convert.RGBtoHSL ⊢−−− // <#69D204>
    RGBtoHSL(r, g, b) {
      r /= 255;
      g /= 255;
      b /= 255;
    
      let max = Math.max(r, g, b);
      let min = Math.min(r, g, b);
      let h, s, l = (max + min) / 2;
    
      if (max === min) 
        h = s = 0; // Achromatic (gray)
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
    }
  },
  // note ────￫ contrast <#C678FF>
  cntr:  {
    getLuminance(r, g, b) {
      let a = [r, g, b].map(val => {
        val /= 255;
        return val <= 0.03928 ? val / 12.92 : Math.pow((val + 0.055) / 1.055, 2.4);
      });
      return a[0] * 0.2126 + a[1] * 0.7152 + a[2] * 0.0722;
    },
    getContrastRatio(l1, l2) {
      let lighter = Math.max(l1, l2);
      let darker = Math.min(l1, l2);
      return (lighter + 0.05) / (darker + 0.05);
    }
  }
};
c.get = c.getHex;

function getMidContrast(light="#FFFFFF", dark="#000000") {
  let hs = Arr.getRange(0, 360);
  let ss = Arr.getRange(0, 100);
  let ls = Arr.getRange(0, 100);
  let hsl = new Map();

  for (let h = 0; h <= hs.length; h++) {
    for (let s = 0; s <= ss.length; s++) {
      for (let l = 0; l <= ls.length; l++) {
        let { r, g, b } = c.cv.HSLtoRGB(h, s, l);
        let { rl, gl, bl } = c.cv.hexToRGB(light);
        let { rd, gd, bd } = c.cv.hexToRGB(dark);
        
        let lum = c.cntr.getLuminance(r, g, b);
        let lum_light = c.cntr.getLuminance(rl, gl, bl);
        let cr_light = c.cntr.getContrastRatio(lum, lum_light);

        if (cr_light < 4.5) break;
        else {
          let lum_dark = c.cntr.getLuminance(rd, gd, bd);
          let cr_dark = c.cntr.getContrastRatio(lum, lum_light);

          if (cr_dark < 4.5) break;
          else {
            let to_map = (a, b, c) => {
              let am;
              if (!hsl.has(a)) {
                let am = new Map( [ [b, [c]] ] );
              }
              else {
                let hm = hsl.get(h); // get current h map
                
                // if h map doesnt have current s, add with l
                if (!hm.has(s)) 
                {
                  hm.set(s, [l]);
                  hsl.set(h, hm);
                }
                else {
                  let sm = hm.get(s); // get current s map
                  
                  sm.push(l); // add l
                  hm.set(s, sm);
                  hsl.set(h, hm);
                }
              }
              hsl.set(a, am);
            }
            
            // if h is not in map, add with current sl
            if (!hsl.has(h)) {
              let hm = new Map( [ [s, [l]] ] );
              hsl.set(h, hm);
            }
            else {
              let hm = hsl.get(h); // get current h map
              
              // if h map doesnt have current s, add with l
              if (!hm.has(s)) 
              {
                hm.set(s, [l]);
                hsl.set(h, hm);
              }
              else {
                let sm = hm.get(s); // get current s map
                
                sm.push(l); // add l
                hm.set(s, sm);
                hsl.set(h, hm);
              }
            }
          }
        }
      }
    }
  }
  return hsl;
}