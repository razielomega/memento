// COMPATIBILITY
// if file isn't already globally loaded by memento, look for it in acode
var constants = typeof constants !== 'undefined' ? constants : null;

if (!constants) 
{
  try 
  {
    constants = eval("typeof require !== 'undefined' ? require('./constants.js') : null");
  } 
  catch (error) {}
}

// self-executing function
(function (global) 
  {
    let utils = {
      // note ────￫ Params <#C678FF>
      Params: {
        // ?−−−⊣ parseArgs ⊢−−− // <#4695E4>
        /**
         * call:  function n(param, ...args) 
                  let params = parseArgs(args, ['b', 'c']);
                  let b = params.b !== undefined ? params.b : 1;
                  let c = params.c !== undefined ? params.c : 2;
         */
        parseArgs(args_array, param_names) 
        {
          let result = {};
          let last_arg = args_array[args_array.length - 1];
          
          // check for a plain options object
          let has_options_obj = last_arg && typeof last_arg === 'object' && last_arg.constructor === Object;
        
          // remove options object from the positional pool
          if (has_options_obj) 
            args_array.pop(); 
          
          // map parameters based on position or object key fallback
          for (let i = 0; i < param_names.length; i++) 
          {
            let name = param_names[i];
            
            if (i < args_array.length)
              result[name] = args_array[i];
            else if (has_options_obj && last_arg[name] !== undefined) 
              result[name] = last_arg[name];
            else
              result[name] = undefined;
          }
          return result;
        },
        // ?−−−⊣ getDefaultArg ⊢−−− // <#4695E4>
        getDefaultArg(params, param, default_val) 
        {
        	if (params[param] !== undefined) return params[param];
          else return default_val;
        },
        // ?−−−⊣ getDefaultParameter ⊢−−− // <#4695E4>
        getDefaultParameter(variable, default_val) // <#69D204>
        {
          if (variable === undefined) return default_val; 
          else return variable;
        } 
      }
    }    
  
    // CROSS-COMPATIBILITY
    if (typeof module !== 'undefined' && module.exports)
      module.exports = utils; // for acode
    else
      global.utils = utils; // for memento
  }
)(this);