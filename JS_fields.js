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

// !𝄛𝄛𝄛𝄛𝄛𝄛 BLANK MISSING LINKED ENTRY NAMES 𝄛𝄛𝄛𝄛𝄛𝄛 // <red>
{
let p = field("parameter");
let v = field("value");
let u = field("units");

p = p
  ? p.length > 0 
    ? p[0].field("name")
    : ""
  : "";

let n = (v && v.length > 0)
  ? (t && t.length > 0)
    ? [v,u," ",t].filter(Boolean).join("")
    : [v,u," ",p].filter(Boolean).join("")
  : ["generic ",t,p].filter(Boolean).join("");

n;
}