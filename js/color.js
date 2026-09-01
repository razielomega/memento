/* global Arr, nb, line, dialog, ui, message, log, entry, lib, libByName, libById, findByKey, findById, file, entryDefault*/
/*jslint maxerr: 50000, white: true, browser: true */
/*jshint laxbreak:true */

// @ts-nocheck

let Color = {
  // note ────￫ Colors.convert <#C678FF>
  cv: {
    // *−−−⊣  Colors.convert.hexToHSL ⊢−−− // <#69D204>
    hexToHSL(hex) {
      let { r, g, b } = this.hexToRGB(hex);
      return this.RGBtoHSL(r, g, b);
    },
    // *−−−⊣  Colors.convert.hexToRGB ⊢−−− // <#69D204>
    // Source - https://stackoverflow.com/a/5624139
    hexToRGB(hex) {
      // Expand shorthand form (e.g. "03F") to full form (e.g. "0033FF")
      var shorthandRegex = /^#?([a-f\d])([a-f\d])([a-f\d])$/i;
      hex = hex.replace(shorthandRegex, function(m, r, g, b) {
        return r + r + g + g + b + b;
      });
    
      var result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
      return result ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16)
      } : null;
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
  contrast:  {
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

function getMidContrast(light="#FFFFFF", dark="#000000") {
  // declare maps for each hsl config
  let hsl = new Map();
  let hls = new Map();
  let lhs = new Map();
  let lsh = new Map();
  let slh = new Map();
  let shl = new Map();

  let count_l = 0;
  let count_d = 0;

  for (let h = 0; h <= 10; h++) {
    for (let s = 0; s <= 100; s++) {
      for (let l = 0; l <= 100; l++) {
        // get rgbs
        let { r, g, b } = Color.cv.HSLtoRGB(h, s, l);
        let { r:rl, g:gl, b:bl } = Color.cv.hexToRGB(light);
        
        // get luminanace and first contrast ratio
        let lum = Color.contrast.getLuminance(r, g, b);

        if (lum < 0.179 || lum > 0.183) continue;
        else {
          let lum_light = Color.contrast.getLuminance(rl, gl, bl);
          let cr_light = Color.contrast.getContrastRatio(lum, lum_light);
          
          // if first contrast ratio passes, get second
          if (cr_light < 0.179 || cr_light > 0.183) continue;
          else {
            count_l++;
            let { r:rd, g:gd, b:bd } = Color.cv.hexToRGB(dark);
            let lum_dark = Color.contrast.getLuminance(rd, gd, bd);
            let cr_dark = Color.contrast.getContrastRatio(lum, lum_dark);
            if (cr_dark < 0.179 || cr_dark > 0.183) continue;
            else {
              count_d++
              hsl = toMap(h, s, l, hsl);
            }
        }
      }
    }
  }
  if (hsl) {
    for (let [key, value] of hsl) {
      for (let [k, val] of value) {
        val = Arr.rangeToString(val);
        value.set(k, val);
        hsl.set(key, value);
      }
    }
  }
  console.log(count_l + " " + count_d);
  return hsl;
  
  // helper function: if a is not in map, add with current bc
  function toMap(a, b, d, abc) {
    let am;
    if (!abc || abc === undefined) abc = new Map([ [a, new Map( [ [b, [d]] ] )]])
    else if (!abc.has(a)) am = new Map( [ [b, [d]] ] );
    else {
      am = abc.get(a); // get current a map
      
      // if a map doesnt have current b, add with Color
      if (!am.has(b)) am.set(b, [d]);
      else {
        let bm = am.get(b); // get current b map
        
        bm.push(d); // add Color
        am.set(b, bm);
      }
    }
    abc.set(a, am);
  }
}