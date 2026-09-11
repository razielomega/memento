/// <reference path="./js/variables.js" />
/// <reference path="./js/debug.js" />
/// <reference path="./js/utils.js" />
/// <reference path="./js/memento.js" />
/// <reference path="./js/color.js" />
/// <reference path="./js/run.js" />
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