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
                  params = parseArgs(args, ['b', 'c']);
                  b = params.b !== undefined ? params.b : 1;
                  c = params.c !== undefined ? params.c : 2;
         */
        parseArgs(args_array, param_names) 
        {
          result = {},
           last_arg = args_array[args_array.length - 1];
          
          // check for a plain options object
          has_options_obj = last_arg && typeof last_arg === 'object' && last_arg.constructor === Object;
        
          // remove options object from the positional pool
          if (has_options_obj) 
            args_array.pop(); 
          
          // map parameters based on position or object key fallback
          for (i = 0; i < param_names.length; i++) 
          {
            name = param_names[i];
            
            if (i < args_array.length)
              result[name] = args_array[i];
            else if (has_options_obj && last_arg[name] !== UD) 
              result[name] = last_arg[name];
            else
              result[name] = UD;
          }
          return result;
        },
        // ?−−−⊣ getDefaultArg ⊢−−− // <#4695E4>
        getDefaultArg(params, param, default_val) 
        {
        	if (params[param] !== UD) return params[param];
          else return default_val;
        },
        // ?−−−⊣ getDefaultParameter ⊢−−− // <#4695E4>
        getDefaultParameter(variable, default_val) // <#69D204>
        {
          if (variable === UD) return default_val; 
          else return variable;
        } 
      },
      // ?−−−⊣ print ⊢−−− // <#4695E4>
      print(input) 
      {
        message(input);
        log(input);
      },    
    }    
  
    // CROSS-COMPATIBILITY
    if (typeof module !== 'undefined' && module.exports)
      module.exports = utils; // for acode
    else
      global.utils = utils; // for memento
  }
)(this);