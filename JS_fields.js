/* global field */
/*jshint laxbreak:true */



// !𝄛𝄛𝄛𝄛𝄛𝄛 SUB_NAME JOIN 𝄛𝄛𝄛𝄛𝄛𝄛 // <red>
{
  let m = field("main");
  let s = field("sub");
  
  let n = (m && m.length > 0)
    ? (s && s.length > 0)
      ? `${m} (${s})`
      : m
    : "";
}