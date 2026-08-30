/* global dialog, ui, message, log, entry, lib, libByName, libById, findByKey, findById, file, entryDefault*/
/*jslint maxerr: 50000, white: true, browser: true */
/*jshint laxbreak:true */
// @ts-nocheck

// !𝄛𝄛𝄛𝄛𝄛𝄛 VARIABLES 𝄛𝄛𝄛𝄛𝄛𝄛 // <red>

let SL = "scriptablelist";

let UD = void 0;
let UDN_TYPES = new Set(["undefined", "null"]);

let ARRAY_TYPES = new Set(["array", "string array", "scriptablelist"]);
let PRIMITIVE_TYPES = new Set(["boolean", "number", "string"]);
let MD_TYPES = new Set(["entry", "library", "jsdialog"]);

let NO_LEN_TYPES = new Set(["boolean", "number"]);
let LEN_TYPES = new Set(["string", "array", "scriptablelist"]);
let SIZE_TYPES = new Set(["map", "set"]);