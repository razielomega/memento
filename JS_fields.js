/* global field */
/*jshint laxbreak:true */



// !𝄛𝄛𝄛𝄛𝄛𝄛 NAME JOIN : MAIN (SUB)𝄛𝄛𝄛𝄛𝄛𝄛 // <red>
{
  let m = field("main");
  let s = field("sub");
  
  let n = (m && m.length > 0)
    ? (m && m.length > 0)
      ? `${m} (${s})`
      : m
    : "";
  n;
}

// !𝄛𝄛𝄛𝄛𝄛𝄛 NAME JOIN : SUB (MAIN)𝄛𝄛𝄛𝄛𝄛𝄛 // <red>
{
  let m = field("main");
  let s = field("sub");
  
  let n = (s && s.length > 0)
    ? (m && m.length > 0)
      ? `${s} (${m})`
      : "Error: missing main"
    : m;
  
  n;
}