/* Jazz Icons v1.0.0 — original geometric stroke icons for Jazz UI Kit.
   MIT License. Drawn from scratch for this kit; no third-party icon
   paths are copied. 24x24 viewBox, 1.75 stroke, currentColor.
   Usage:
     <script src="icons.js"></script>
     el.innerHTML = JazzIcons.render("home", { size: 20 });
     JazzIcons.names();            // ["home", "menu", ...]
     JazzIcons.search("chat");     // matching icon objects
     JazzIcons.mount();            // replaces [data-jazz-icon] elements
*/
(function (global) {
  "use strict";
  var ICONS = [
    {
      "name": "home",
      "tags": [
        "house",
        "main",
        "start"
      ],
      "svg": "<path d=\"M4 11 12 4l8 7\"/><path d=\"M6 9.5V20h12V9.5\"/><path d=\"M10 20v-5h4v5\"/>"
    },
    {
      "name": "menu",
      "tags": [
        "hamburger",
        "nav",
        "bars"
      ],
      "svg": "<path d=\"M4 7h16M4 12h16M4 17h16\"/>"
    },
    {
      "name": "close",
      "tags": [
        "x",
        "cancel",
        "dismiss"
      ],
      "svg": "<path d=\"M6 6l12 12M18 6L6 18\"/>"
    },
    {
      "name": "check",
      "tags": [
        "tick",
        "done",
        "ok"
      ],
      "svg": "<path d=\"M4.5 12.5 9.5 17.5 19.5 6.5\"/>"
    },
    {
      "name": "plus",
      "tags": [
        "add",
        "new",
        "create"
      ],
      "svg": "<path d=\"M12 5v14M5 12h14\"/>"
    },
    {
      "name": "minus",
      "tags": [
        "remove",
        "subtract"
      ],
      "svg": "<path d=\"M5 12h14\"/>"
    },
    {
      "name": "arrow-up",
      "tags": [
        "north",
        "up"
      ],
      "svg": "<path d=\"M12 19V5M6 11l6-6 6 6\"/>"
    },
    {
      "name": "arrow-down",
      "tags": [
        "south",
        "down"
      ],
      "svg": "<path d=\"M12 5v14M6 13l6 6 6-6\"/>"
    },
    {
      "name": "arrow-left",
      "tags": [
        "back",
        "west",
        "previous"
      ],
      "svg": "<path d=\"M19 12H5M11 6l-6 6 6 6\"/>"
    },
    {
      "name": "arrow-right",
      "tags": [
        "forward",
        "east",
        "next"
      ],
      "svg": "<path d=\"M5 12h14M13 6l6 6-6 6\"/>"
    },
    {
      "name": "chevron-up",
      "tags": [
        "expand",
        "up"
      ],
      "svg": "<path d=\"M5 15l7-7 7 7\"/>"
    },
    {
      "name": "chevron-down",
      "tags": [
        "collapse",
        "down",
        "dropdown"
      ],
      "svg": "<path d=\"M5 9l7 7 7-7\"/>"
    },
    {
      "name": "chevron-left",
      "tags": [
        "back",
        "previous"
      ],
      "svg": "<path d=\"M15 5l-7 7 7 7\"/>"
    },
    {
      "name": "chevron-right",
      "tags": [
        "forward",
        "next"
      ],
      "svg": "<path d=\"M9 5l7 7-7 7\"/>"
    },
    {
      "name": "search",
      "tags": [
        "find",
        "magnifier",
        "lookup"
      ],
      "svg": "<circle cx=\"11\" cy=\"11\" r=\"6.5\"/><path d=\"m16 16 4.5 4.5\"/>"
    },
    {
      "name": "settings",
      "tags": [
        "gear",
        "preferences",
        "config"
      ],
      "svg": "<circle cx=\"12\" cy=\"12\" r=\"3.2\"/><path d=\"M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1\"/>"
    },
    {
      "name": "filter",
      "tags": [
        "funnel",
        "sort",
        "refine"
      ],
      "svg": "<path d=\"M4 5h16l-6.2 7.2V19l-3.6 2v-8.8L4 5Z\"/>"
    },
    {
      "name": "more-horizontal",
      "tags": [
        "dots",
        "ellipsis",
        "options"
      ],
      "svg": "<circle cx=\"5\" cy=\"12\" r=\"1.4\"/><circle cx=\"12\" cy=\"12\" r=\"1.4\"/><circle cx=\"19\" cy=\"12\" r=\"1.4\"/>"
    },
    {
      "name": "more-vertical",
      "tags": [
        "dots",
        "ellipsis",
        "options"
      ],
      "svg": "<circle cx=\"12\" cy=\"5\" r=\"1.4\"/><circle cx=\"12\" cy=\"12\" r=\"1.4\"/><circle cx=\"12\" cy=\"19\" r=\"1.4\"/>"
    },
    {
      "name": "grid",
      "tags": [
        "apps",
        "tiles",
        "dashboard"
      ],
      "svg": "<rect x=\"4\" y=\"4\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"13\" y=\"4\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"4\" y=\"13\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"13\" y=\"13\" width=\"7\" height=\"7\" rx=\"1.5\"/>"
    },
    {
      "name": "list",
      "tags": [
        "rows",
        "menu",
        "items"
      ],
      "svg": "<path d=\"M9 6h11M9 12h11M9 18h11\"/><circle cx=\"4.8\" cy=\"6\" r=\"1.1\"/><circle cx=\"4.8\" cy=\"12\" r=\"1.1\"/><circle cx=\"4.8\" cy=\"18\" r=\"1.1\"/>"
    },
    {
      "name": "layout",
      "tags": [
        "columns",
        "panels",
        "dashboard"
      ],
      "svg": "<rect x=\"4\" y=\"4\" width=\"16\" height=\"16\" rx=\"2\"/><path d=\"M4 10h16M10 10v10\"/>"
    },
    {
      "name": "sidebar",
      "tags": [
        "panel",
        "drawer",
        "nav"
      ],
      "svg": "<rect x=\"4\" y=\"4\" width=\"16\" height=\"16\" rx=\"2\"/><path d=\"M9.5 4v16\"/>"
    },
    {
      "name": "external",
      "tags": [
        "open",
        "new-tab",
        "link"
      ],
      "svg": "<path d=\"M14 4h6v6\"/><path d=\"M20 4 11 13\"/><path d=\"M19 14v5a1.5 1.5 0 0 1-1.5 1.5h-12A1.5 1.5 0 0 1 4 19V7A1.5 1.5 0 0 1 5.5 5.5H10\"/>"
    },
    {
      "name": "link",
      "tags": [
        "chain",
        "url",
        "attach"
      ],
      "svg": "<path d=\"M10 14a4 4 0 0 0 6 0l3-3a4 4 0 1 0-5.7-5.7L12 6.6\"/><path d=\"M14 10a4 4 0 0 0-6 0l-3 3a4 4 0 1 0 5.7 5.7L12 17.4\"/>"
    },
    {
      "name": "share",
      "tags": [
        "send",
        "export",
        "nodes"
      ],
      "svg": "<circle cx=\"6\" cy=\"12\" r=\"2.6\"/><circle cx=\"17.5\" cy=\"5.5\" r=\"2.6\"/><circle cx=\"17.5\" cy=\"18.5\" r=\"2.6\"/><path d=\"m8.3 10.8 6.9-4M8.3 13.2l6.9 4\"/>"
    },
    {
      "name": "copy",
      "tags": [
        "duplicate",
        "clipboard"
      ],
      "svg": "<rect x=\"9\" y=\"9\" width=\"11\" height=\"11\" rx=\"2\"/><path d=\"M5 15H4.5A1.5 1.5 0 0 1 3 13.5v-9A1.5 1.5 0 0 1 4.5 3h9A1.5 1.5 0 0 1 15 4.5V6\"/>"
    },
    {
      "name": "download",
      "tags": [
        "save",
        "import",
        "arrow-down"
      ],
      "svg": "<path d=\"M12 4v11M7 11l5 5 5-5\"/><path d=\"M4 20h16\"/>"
    },
    {
      "name": "upload",
      "tags": [
        "export",
        "arrow-up"
      ],
      "svg": "<path d=\"M12 15V4M7 8l5-5 5 5\"/><path d=\"M4 20h16\"/>"
    },
    {
      "name": "refresh",
      "tags": [
        "reload",
        "sync",
        "rotate"
      ],
      "svg": "<path d=\"M20 12a8 8 0 1 1-2.3-5.6\"/><path d=\"M20 3.5V8h-4.5\"/>"
    },
    {
      "name": "eye",
      "tags": [
        "view",
        "show",
        "visible"
      ],
      "svg": "<path d=\"M2.8 12S6 5.8 12 5.8 21.2 12 21.2 12 18 18.2 12 18.2 2.8 12 2.8 12Z\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/>"
    },
    {
      "name": "eye-off",
      "tags": [
        "hide",
        "hidden",
        "invisible"
      ],
      "svg": "<path d=\"M4 4l16 16\"/><path d=\"M10.6 6.1A9.6 9.6 0 0 1 12 6c6 0 9.2 6 9.2 6a17.6 17.6 0 0 1-3.4 3.9M6.6 7.4A16.9 16.9 0 0 0 2.8 12S6 18 12 18c1.2 0 2.3-.2 3.3-.6\"/><path d=\"M9.9 9.9a3 3 0 0 0 4.2 4.2\"/>"
    },
    {
      "name": "lock",
      "tags": [
        "secure",
        "password",
        "private"
      ],
      "svg": "<rect x=\"5\" y=\"11\" width=\"14\" height=\"9.5\" rx=\"2\"/><path d=\"M8 11V8a4 4 0 0 1 8 0v3\"/><circle cx=\"12\" cy=\"15.8\" r=\"1.3\"/>"
    },
    {
      "name": "unlock",
      "tags": [
        "open",
        "unlocked"
      ],
      "svg": "<rect x=\"5\" y=\"11\" width=\"14\" height=\"9.5\" rx=\"2\"/><path d=\"M8 11V8a4 4 0 0 1 7.8-1.2\"/><circle cx=\"12\" cy=\"15.8\" r=\"1.3\"/>"
    },
    {
      "name": "bell",
      "tags": [
        "notification",
        "alert",
        "ring"
      ],
      "svg": "<path d=\"M6 16v-5a6 6 0 0 1 12 0v5l1.6 3.2H4.4L6 16Z\"/><path d=\"M10 21a2.2 2.2 0 0 0 4 0\"/>"
    },
    {
      "name": "star",
      "tags": [
        "favourite",
        "rating",
        "bookmark"
      ],
      "svg": "<path d=\"m12 3.8 2.5 5.2 5.7.7-4.2 4 1.1 5.6L12 16.5l-5.1 2.8L8 13.7 3.8 9.7l5.7-.7L12 3.8Z\"/>"
    },
    {
      "name": "heart",
      "tags": [
        "like",
        "love",
        "favourite"
      ],
      "svg": "<path d=\"M12 20.3S4 15.4 4 9.6A4.4 4.4 0 0 1 12 7a4.4 4.4 0 0 1 8 2.6c0 5.8-8 10.7-8 10.7Z\"/>"
    },
    {
      "name": "bookmark",
      "tags": [
        "save",
        "tag",
        "ribbon"
      ],
      "svg": "<path d=\"M6.5 4h11v16l-5.5-4-5.5 4V4Z\"/>"
    },
    {
      "name": "flag",
      "tags": [
        "report",
        "marker",
        "goal"
      ],
      "svg": "<path d=\"M5.5 21V4\"/><path d=\"M5.5 4.8c3.5-2 6.5 2 10 0v8c-3.5 2-6.5-2-10 0\"/>"
    },
    {
      "name": "tag",
      "tags": [
        "label",
        "price",
        "category"
      ],
      "svg": "<path d=\"M4 4h7.2L20 12.8a2 2 0 0 1 0 2.8l-4.4 4.4a2 2 0 0 1-2.8 0L4 11.2V4Z\"/><circle cx=\"8\" cy=\"8\" r=\"1.4\"/>"
    },
    {
      "name": "user",
      "tags": [
        "person",
        "profile",
        "account"
      ],
      "svg": "<circle cx=\"12\" cy=\"8\" r=\"3.8\"/><path d=\"M4.8 20.2a7.4 7.4 0 0 1 14.4 0\"/>"
    },
    {
      "name": "users",
      "tags": [
        "people",
        "team",
        "group"
      ],
      "svg": "<circle cx=\"9\" cy=\"8.5\" r=\"3.4\"/><path d=\"M3 20a6.2 6.2 0 0 1 12 0\"/><path d=\"M15.5 5.4a3.4 3.4 0 0 1 0 6.2M17.8 14.2A6.2 6.2 0 0 1 21 20\"/>"
    },
    {
      "name": "mail",
      "tags": [
        "email",
        "envelope",
        "message"
      ],
      "svg": "<rect x=\"3.5\" y=\"5.5\" width=\"17\" height=\"13\" rx=\"2\"/><path d=\"m4 7 8 6 8-6\"/>"
    },
    {
      "name": "message",
      "tags": [
        "chat",
        "comment",
        "bubble"
      ],
      "svg": "<path d=\"M4 5.5h16v11H9.5L4 20.5v-15Z\"/><path d=\"M8 10h8M8 13.2h5\"/>"
    },
    {
      "name": "phone",
      "tags": [
        "call",
        "contact",
        "telephone"
      ],
      "svg": "<path d=\"M6.8 3.8h3l1.4 4.4-2 1.8a12.6 12.6 0 0 0 4.8 4.8l1.8-2 4.4 1.4v3a2 2 0 0 1-2.1 2A16.8 16.8 0 0 1 4.8 5.9a2 2 0 0 1 2-2.1Z\"/>"
    },
    {
      "name": "calendar",
      "tags": [
        "date",
        "schedule",
        "event"
      ],
      "svg": "<rect x=\"4\" y=\"5.5\" width=\"16\" height=\"15\" rx=\"2\"/><path d=\"M4 10h16M8.5 3.5v4M15.5 3.5v4\"/>"
    },
    {
      "name": "clock",
      "tags": [
        "time",
        "watch",
        "schedule"
      ],
      "svg": "<circle cx=\"12\" cy=\"12\" r=\"8.5\"/><path d=\"M12 7.5V12l3.2 2\"/>"
    },
    {
      "name": "map-pin",
      "tags": [
        "location",
        "place",
        "marker"
      ],
      "svg": "<path d=\"M12 21S5.5 15.6 5.5 10a6.5 6.5 0 0 1 13 0C18.5 15.6 12 21 12 21Z\"/><circle cx=\"12\" cy=\"10\" r=\"2.4\"/>"
    },
    {
      "name": "globe",
      "tags": [
        "world",
        "web",
        "language"
      ],
      "svg": "<circle cx=\"12\" cy=\"12\" r=\"8.5\"/><path d=\"M3.5 12h17M12 3.5c2.4 2.4 3.6 5.2 3.6 8.5s-1.2 6.1-3.6 8.5c-2.4-2.4-3.6-5.2-3.6-8.5S9.6 5.9 12 3.5Z\"/>"
    },
    {
      "name": "send",
      "tags": [
        "paper-plane",
        "message",
        "submit"
      ],
      "svg": "<path d=\"M20.5 3.5 10.8 13.2\"/><path d=\"M20.5 3.5 14 20.5l-3.2-7.3L3.5 10 20.5 3.5Z\"/>"
    },
    {
      "name": "play",
      "tags": [
        "video",
        "start",
        "triangle"
      ],
      "svg": "<path d=\"M7 4.8v14.4L19 12 7 4.8Z\"/>"
    },
    {
      "name": "pause",
      "tags": [
        "stop",
        "hold",
        "video"
      ],
      "svg": "<path d=\"M8 5v14M16 5v14\"/>"
    },
    {
      "name": "camera",
      "tags": [
        "photo",
        "picture"
      ],
      "svg": "<path d=\"M4 8.5h3l2-3h6l2 3h3v10.5H4V8.5Z\"/><circle cx=\"12\" cy=\"13.5\" r=\"3.4\"/>"
    },
    {
      "name": "image",
      "tags": [
        "photo",
        "picture",
        "gallery"
      ],
      "svg": "<rect x=\"4\" y=\"4.5\" width=\"16\" height=\"15\" rx=\"2\"/><circle cx=\"9\" cy=\"9.5\" r=\"1.7\"/><path d=\"m4.5 17.5 5-5 3.5 3.5 2.5-2.5 4 4\"/>"
    },
    {
      "name": "video",
      "tags": [
        "film",
        "camera",
        "record"
      ],
      "svg": "<rect x=\"3.5\" y=\"6.5\" width=\"12.5\" height=\"11\" rx=\"2\"/><path d=\"m16 10.5 4.5-2.8v8.6L16 13.5\"/>"
    },
    {
      "name": "music",
      "tags": [
        "song",
        "audio",
        "note"
      ],
      "svg": "<path d=\"M9.5 18.5V6l10-2v12.5\"/><circle cx=\"6.8\" cy=\"18.5\" r=\"2.7\"/><circle cx=\"16.8\" cy=\"16.5\" r=\"2.7\"/>"
    },
    {
      "name": "mic",
      "tags": [
        "microphone",
        "voice",
        "record"
      ],
      "svg": "<rect x=\"9\" y=\"3.5\" width=\"6\" height=\"11\" rx=\"3\"/><path d=\"M5.8 11.5a6.2 6.2 0 0 0 12.4 0M12 17.7V21M8.5 21h7\"/>"
    },
    {
      "name": "volume",
      "tags": [
        "sound",
        "speaker",
        "audio"
      ],
      "svg": "<path d=\"M4 10v4h3.5L13 18.5v-13L7.5 10H4Z\"/><path d=\"M16 9.5a4 4 0 0 1 0 5M18.3 7a7.4 7.4 0 0 1 0 10\"/>"
    },
    {
      "name": "volume-x",
      "tags": [
        "mute",
        "silent",
        "sound-off"
      ],
      "svg": "<path d=\"M4 10v4h3.5L13 18.5v-13L7.5 10H4Z\"/><path d=\"m16.5 9.8 4.5 4.4M21 9.8l-4.5 4.4\"/>"
    },
    {
      "name": "headphones",
      "tags": [
        "audio",
        "listen",
        "music"
      ],
      "svg": "<path d=\"M4.5 15v-2.5a7.5 7.5 0 0 1 15 0V15\"/><rect x=\"3.5\" y=\"14\" width=\"4\" height=\"6.5\" rx=\"1.6\"/><rect x=\"16.5\" y=\"14\" width=\"4\" height=\"6.5\" rx=\"1.6\"/>"
    },
    {
      "name": "file",
      "tags": [
        "document",
        "page",
        "doc"
      ],
      "svg": "<path d=\"M7 3.5h7l4 4v13H7v-17Z\"/><path d=\"M14 3.5v4h4M9.8 12.5h4.4M9.8 16h4.4\"/>"
    },
    {
      "name": "folder",
      "tags": [
        "directory",
        "files"
      ],
      "svg": "<path d=\"M3.5 6.5A1.5 1.5 0 0 1 5 5h4.5l2 2.5H19a1.5 1.5 0 0 1 1.5 1.5v9A1.5 1.5 0 0 1 19 19.5H5A1.5 1.5 0 0 1 3.5 18V6.5Z\"/>"
    },
    {
      "name": "archive",
      "tags": [
        "box",
        "storage",
        "store"
      ],
      "svg": "<rect x=\"3.5\" y=\"4.5\" width=\"17\" height=\"4.5\" rx=\"1\"/><path d=\"M5.5 9v10h13V9M10 13h4\"/>"
    },
    {
      "name": "trash",
      "tags": [
        "delete",
        "remove",
        "bin"
      ],
      "svg": "<path d=\"M4.5 6.5h15M9.5 6V4h5v2M6.5 6.5l1 13.5h9l1-13.5M10 10.5v6M14 10.5v6\"/>"
    },
    {
      "name": "pencil",
      "tags": [
        "edit",
        "write",
        "draw"
      ],
      "svg": "<path d=\"m14.5 5.5 4 4L8 20H4v-4L14.5 5.5Z\"/><path d=\"m12.8 7.2 4 4\"/>"
    },
    {
      "name": "save",
      "tags": [
        "floppy",
        "store",
        "disk"
      ],
      "svg": "<path d=\"M5.5 3.5h10L20 8v12.5H5.5v-17Z\"/><path d=\"M8.5 3.5v5h7v-5M8.5 20.5v-6.5h7v6.5\"/>"
    },
    {
      "name": "printer",
      "tags": [
        "print",
        "paper"
      ],
      "svg": "<path d=\"M7 8V3.5h10V8\"/><rect x=\"4\" y=\"8\" width=\"16\" height=\"8\" rx=\"1.8\"/><path d=\"M7 13.5h10v7H7v-7Z\"/>"
    },
    {
      "name": "clipboard",
      "tags": [
        "paste",
        "list",
        "tasks"
      ],
      "svg": "<rect x=\"6\" y=\"4.5\" width=\"12\" height=\"16.5\" rx=\"2\"/><path d=\"M9.5 4.5a2.5 2.5 0 0 1 5 0M9.5 11h5M9.5 15h5\"/>"
    },
    {
      "name": "scissors",
      "tags": [
        "cut",
        "crop"
      ],
      "svg": "<circle cx=\"6.5\" cy=\"7\" r=\"2.7\"/><circle cx=\"6.5\" cy=\"17\" r=\"2.7\"/><path d=\"m8.8 8.8 10.7 9.7M8.8 15.2 19.5 5.5\"/>"
    },
    {
      "name": "code",
      "tags": [
        "developer",
        "brackets",
        "programming"
      ],
      "svg": "<path d=\"m8.5 7-5 5 5 5M15.5 7l5 5-5 5\"/>"
    },
    {
      "name": "terminal",
      "tags": [
        "console",
        "shell",
        "command"
      ],
      "svg": "<rect x=\"3.5\" y=\"4.5\" width=\"17\" height=\"15\" rx=\"2\"/><path d=\"m7 9.5 3.5 3L7 15.5M13 16h4.5\"/>"
    },
    {
      "name": "database",
      "tags": [
        "storage",
        "data",
        "db"
      ],
      "svg": "<ellipse cx=\"12\" cy=\"5.8\" rx=\"7.5\" ry=\"2.8\"/><path d=\"M4.5 5.8v12.4c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8V5.8\"/><path d=\"M4.5 12c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8\"/>"
    },
    {
      "name": "server",
      "tags": [
        "host",
        "rack",
        "backend"
      ],
      "svg": "<rect x=\"4.5\" y=\"4\" width=\"15\" height=\"7\" rx=\"1.8\"/><rect x=\"4.5\" y=\"13\" width=\"15\" height=\"7\" rx=\"1.8\"/><circle cx=\"8\" cy=\"7.5\" r=\"1.1\"/><circle cx=\"8\" cy=\"16.5\" r=\"1.1\"/>"
    },
    {
      "name": "cpu",
      "tags": [
        "chip",
        "processor",
        "compute"
      ],
      "svg": "<rect x=\"7\" y=\"7\" width=\"10\" height=\"10\" rx=\"1.8\"/><rect x=\"10.2\" y=\"10.2\" width=\"3.6\" height=\"3.6\" rx=\"0.8\"/><path d=\"M10 4v3M14 4v3M10 17v3M14 17v3M4 10h3M4 14h3M17 10h3M17 14h3\"/>"
    },
    {
      "name": "git-branch",
      "tags": [
        "version",
        "branch",
        "fork"
      ],
      "svg": "<circle cx=\"6.5\" cy=\"5.5\" r=\"2.4\"/><circle cx=\"6.5\" cy=\"18.5\" r=\"2.4\"/><circle cx=\"17.5\" cy=\"7.5\" r=\"2.4\"/><path d=\"M6.5 7.9v8.2M17.5 9.9c0 4.5-6 3.4-9 5.4\"/>"
    },
    {
      "name": "bug",
      "tags": [
        "error",
        "insect",
        "debug"
      ],
      "svg": "<ellipse cx=\"12\" cy=\"13.5\" rx=\"5\" ry=\"6\"/><path d=\"M12 7.5V19M7.5 10 4 7.8M16.5 10 20 7.8M7.2 15.5 3.8 17M16.8 15.5l3.4 1.5M9.5 6.2 7.8 3.8M14.5 6.2l1.7-2.4\"/>"
    },
    {
      "name": "shield",
      "tags": [
        "security",
        "protect",
        "safe"
      ],
      "svg": "<path d=\"M12 3.5 5 6v6c0 4.4 3 7.3 7 8.8 4-1.5 7-4.4 7-8.8V6l-7-2.5Z\"/><path d=\"m9 11.8 2.2 2.2L15.4 9.8\"/>"
    },
    {
      "name": "zap",
      "tags": [
        "bolt",
        "energy",
        "fast",
        "power"
      ],
      "svg": "<path d=\"M13 2.8 5 13.5h5.5L9.8 21.2l8-10.7h-5.5L13 2.8Z\"/>"
    },
    {
      "name": "chart-bar",
      "tags": [
        "graph",
        "stats",
        "analytics"
      ],
      "svg": "<path d=\"M4 20.5h16.5\"/><path d=\"M7.5 20.5v-6M12 20.5V8M16.5 20.5v-9.5\"/>"
    },
    {
      "name": "chart-line",
      "tags": [
        "graph",
        "trend",
        "analytics"
      ],
      "svg": "<path d=\"M4 4v16.5h16.5\"/><path d=\"m6.5 15.5 4-4.5 3.2 2.8 4.8-6.3\"/>"
    },
    {
      "name": "activity",
      "tags": [
        "pulse",
        "health",
        "heartbeat"
      ],
      "svg": "<path d=\"M3.5 12h4l2.5-6.5 4 12 2.8-5.5h3.7\"/>"
    },
    {
      "name": "layers",
      "tags": [
        "stack",
        "levels",
        "copy"
      ],
      "svg": "<path d=\"m12 3.8 8.5 4.4L12 12.6 3.5 8.2 12 3.8Z\"/><path d=\"m4.5 12.8 7.5 3.9 7.5-3.9M4.5 16.8l7.5 3.9 7.5-3.9\"/>"
    },
    {
      "name": "box",
      "tags": [
        "package",
        "cube",
        "product"
      ],
      "svg": "<path d=\"m12 3.5 8 4.3v8.4l-8 4.3-8-4.3V7.8l8-4.3Z\"/><path d=\"m4 7.8 8 4.3 8-4.3M12 12.1v8.4\"/>"
    },
    {
      "name": "cloud",
      "tags": [
        "sky",
        "storage",
        "upload"
      ],
      "svg": "<path d=\"M7.5 18.5a4.3 4.3 0 0 1-.6-8.6A6 6 0 0 1 18.4 11a3.8 3.8 0 0 1-1 7.5H7.5Z\"/>"
    },
    {
      "name": "wifi",
      "tags": [
        "wireless",
        "internet",
        "signal"
      ],
      "svg": "<path d=\"M3 9.5a13.5 13.5 0 0 1 18 0M6 13a8.8 8.8 0 0 1 12 0M8.8 16.3a4.4 4.4 0 0 1 6.4 0\"/><circle cx=\"12\" cy=\"19.4\" r=\"1.2\"/>"
    },
    {
      "name": "battery",
      "tags": [
        "power",
        "charge",
        "energy"
      ],
      "svg": "<rect x=\"3\" y=\"8\" width=\"16\" height=\"8.5\" rx=\"2\"/><path d=\"M21.5 11v2.5M6.5 11v2.5M10 11v2.5\"/>"
    },
    {
      "name": "sun",
      "tags": [
        "day",
        "light",
        "bright"
      ],
      "svg": "<circle cx=\"12\" cy=\"12\" r=\"4\"/><path d=\"M12 3v2.2M12 18.8V21M3 12h2.2M18.8 12H21M5.6 5.6l1.6 1.6M16.8 16.8l1.6 1.6M18.4 5.6l-1.6 1.6M7.2 16.8l-1.6 1.6\"/>"
    },
    {
      "name": "moon",
      "tags": [
        "night",
        "dark",
        "sleep"
      ],
      "svg": "<path d=\"M20 14.8A8.3 8.3 0 0 1 9.2 4a8.5 8.5 0 1 0 10.8 10.8Z\"/>"
    },
    {
      "name": "droplet",
      "tags": [
        "water",
        "drop",
        "liquid"
      ],
      "svg": "<path d=\"M12 3.5s6 6.8 6 11a6 6 0 0 1-12 0c0-4.2 6-11 6-11Z\"/>"
    },
    {
      "name": "leaf",
      "tags": [
        "nature",
        "eco",
        "green"
      ],
      "svg": "<path d=\"M5 19C5 11 10.5 5.5 19.5 5 19 14 14 19 6.5 19H5Z\"/><path d=\"M5 19c2.5-5.5 6-9.5 10.5-12\"/>"
    },
    {
      "name": "coffee",
      "tags": [
        "cup",
        "drink",
        "cafe"
      ],
      "svg": "<path d=\"M4.5 9.5h12V15a4.5 4.5 0 0 1-4.5 4.5h-3A4.5 4.5 0 0 1 4.5 15V9.5Z\"/><path d=\"M16.5 11h1.6a2.9 2.9 0 0 1 0 5.8h-1.6M7.5 3.8c0 1.2-1 1.5-1 2.7M11.5 3.8c0 1.2-1 1.5-1 2.7\"/>"
    },
    {
      "name": "gift",
      "tags": [
        "present",
        "reward",
        "box"
      ],
      "svg": "<rect x=\"4\" y=\"10\" width=\"16\" height=\"4\"/><path d=\"M6 14v6.5h12V14M12 10v10.5\"/><path d=\"M12 10a2.6 2.6 0 1 1 2.6-2.6C14.6 9 12 10 12 10ZM12 10a2.6 2.6 0 1 0-2.6-2.6C9.4 9 12 10 12 10Z\"/>"
    },
    {
      "name": "credit-card",
      "tags": [
        "payment",
        "card",
        "bank"
      ],
      "svg": "<rect x=\"3.5\" y=\"5.5\" width=\"17\" height=\"13\" rx=\"2\"/><path d=\"M3.5 10h17M7 15h4\"/>"
    },
    {
      "name": "wallet",
      "tags": [
        "money",
        "payment",
        "purse"
      ],
      "svg": "<path d=\"M4.5 6.5A1.8 1.8 0 0 1 6.3 4.7h11.2v3\"/><path d=\"M4.5 6.5v11.7a1.8 1.8 0 0 0 1.8 1.8h13.2a1.5 1.5 0 0 0 1.5-1.5V9.2a1.5 1.5 0 0 0-1.5-1.5H6.3\"/><circle cx=\"16.8\" cy=\"13.8\" r=\"1.2\"/>"
    },
    {
      "name": "cart",
      "tags": [
        "shopping",
        "basket",
        "buy"
      ],
      "svg": "<path d=\"M3.5 4.5h2.2l2.3 11h9.8l2-8H7\"/><circle cx=\"9.5\" cy=\"20\" r=\"1.5\"/><circle cx=\"17\" cy=\"20\" r=\"1.5\"/>"
    },
    {
      "name": "briefcase",
      "tags": [
        "work",
        "job",
        "bag"
      ],
      "svg": "<rect x=\"3.5\" y=\"8\" width=\"17\" height=\"11.5\" rx=\"2\"/><path d=\"M9 8V6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3.5 13.5h17\"/>"
    },
    {
      "name": "award",
      "tags": [
        "medal",
        "prize",
        "badge"
      ],
      "svg": "<circle cx=\"12\" cy=\"9.5\" r=\"5.5\"/><path d=\"m8.8 14.2-2 6.8 5.2-2.8 5.2 2.8-2-6.8\"/>"
    },
    {
      "name": "book",
      "tags": [
        "read",
        "learn",
        "pages"
      ],
      "svg": "<path d=\"M5.5 4.5A1.8 1.8 0 0 1 7.3 2.8H19v16H7.3a1.8 1.8 0 0 0-1.8 1.7v-16Z\"/><path d=\"M5.5 18.8A1.8 1.8 0 0 1 7.3 17H19v4.2H7.3a1.8 1.8 0 0 1-1.8-1.7v-.7Z\"/>"
    },
    {
      "name": "compass",
      "tags": [
        "direction",
        "explore",
        "navigate"
      ],
      "svg": "<circle cx=\"12\" cy=\"12\" r=\"8.5\"/><path d=\"m15.5 8.5-2 5-5 2 2-5 5-2Z\"/>"
    },
    {
      "name": "info",
      "tags": [
        "about",
        "help",
        "detail"
      ],
      "svg": "<circle cx=\"12\" cy=\"12\" r=\"8.5\"/><path d=\"M12 11v5.5\"/><circle cx=\"12\" cy=\"7.8\" r=\"1.15\"/>"
    },
    {
      "name": "alert",
      "tags": [
        "warning",
        "triangle",
        "caution"
      ],
      "svg": "<path d=\"M12 4 21 19.5H3L12 4Z\"/><path d=\"M12 10v4.2\"/><circle cx=\"12\" cy=\"17\" r=\"1.1\"/>"
    },
    {
      "name": "help",
      "tags": [
        "question",
        "support",
        "faq"
      ],
      "svg": "<circle cx=\"12\" cy=\"12\" r=\"8.5\"/><path d=\"M9.6 9.4A2.6 2.6 0 1 1 12 12.4v1.4\"/><circle cx=\"12\" cy=\"17.2\" r=\"1.1\"/>"
    },
    {
      "name": "check-circle",
      "tags": [
        "success",
        "done",
        "verified"
      ],
      "svg": "<circle cx=\"12\" cy=\"12\" r=\"8.5\"/><path d=\"m8.3 12.4 2.6 2.6 5-5.6\"/>"
    },
    {
      "name": "x-circle",
      "tags": [
        "error",
        "fail",
        "cancel"
      ],
      "svg": "<circle cx=\"12\" cy=\"12\" r=\"8.5\"/><path d=\"m9.3 9.3 5.4 5.4M14.7 9.3l-5.4 5.4\"/>"
    },
    {
      "name": "sparkles",
      "tags": [
        "ai",
        "magic",
        "shine"
      ],
      "svg": "<path d=\"M11 4.5 12.4 9 17 10.4 12.4 11.8 11 16.3 9.6 11.8 5 10.4 9.6 9 11 4.5Z\"/><path d=\"M18.5 14.8l.8 2.4 2.4.8-2.4.8-.8 2.4-.8-2.4-2.4-.8 2.4-.8.8-2.4Z\"/>"
    },
    {
      "name": "gem",
      "tags": [
        "diamond",
        "jewel",
        "premium"
      ],
      "svg": "<path d=\"M7 4.5h10l3.5 5L12 20 3.5 9.5 7 4.5Z\"/><path d=\"M3.5 9.5h17M8.8 9.5 12 20l3.2-10.5M8.8 9.5 12 4.5l3.2 5\"/>"
    },
    {
      "name": "palette",
      "tags": [
        "color",
        "paint",
        "theme"
      ],
      "svg": "<path d=\"M12 4a8 8 0 1 0 0 16c1.4 0 2-1 2-2.1 0-.8.6-1.4 1.4-1.4H17a4 4 0 0 0 4-4c0-4.7-4-8.5-9-8.5Z\"/><circle cx=\"7.8\" cy=\"10.5\" r=\"1.2\"/><circle cx=\"11\" cy=\"7.5\" r=\"1.2\"/><circle cx=\"15.2\" cy=\"9.3\" r=\"1.2\"/>"
    },
    {
      "name": "plane",
      "tags": [
        "flight",
        "travel",
        "airport"
      ],
      "svg": "<path d=\"M3.5 12.5 20.5 4l-4.8 16.5-4.2-6.3-8-1.7Z\"/><path d=\"M11.5 14.2 20.5 4\"/>"
    },
    {
      "name": "graduation",
      "tags": [
        "education",
        "degree",
        "study"
      ],
      "svg": "<path d=\"m12 5 9.5 4L12 13 2.5 9 12 5Z\"/><path d=\"M6.5 11.2V16c0 1.5 2.5 2.8 5.5 2.8s5.5-1.3 5.5-2.8v-4.8M21.5 9v5.5\"/>"
    },
    {
      "name": "key",
      "tags": [
        "access",
        "password",
        "unlock"
      ],
      "svg": "<circle cx=\"8\" cy=\"15.5\" r=\"4.5\"/><path d=\"m11.2 12.3 8-8M16.5 7l3 3M13.8 9.7l2.4 2.4\"/>"
    },
    {
      "name": "sliders",
      "tags": [
        "controls",
        "adjust",
        "tune"
      ],
      "svg": "<path d=\"M5 7h9M18 7h1.5M5 12h3M12 12h7.5M5 17h11M20 17h-.5\"/><circle cx=\"16\" cy=\"7\" r=\"2\"/><circle cx=\"10\" cy=\"12\" r=\"2\"/><circle cx=\"18\" cy=\"17\" r=\"2\"/>"
    },
    {
      "name": "calendar-days",
      "tags": [
        "date",
        "schedule",
        "month"
      ],
      "svg": "<rect x=\"4\" y=\"5\" width=\"16\" height=\"15\" rx=\"2\"/><path d=\"M4 10h16M8 3v4M16 3v4\"/><circle cx=\"8.5\" cy=\"14\" r=\"1\"/><circle cx=\"12\" cy=\"14\" r=\"1\"/><circle cx=\"15.5\" cy=\"14\" r=\"1\"/><circle cx=\"8.5\" cy=\"17.5\" r=\"1\"/><circle cx=\"12\" cy=\"17.5\" r=\"1\"/>"
    },
    {
      "name": "folder-open",
      "tags": [
        "directory",
        "files",
        "browse"
      ],
      "svg": "<path d=\"M3 9V6a2 2 0 0 1 2-2h4l2 3h8a2 2 0 0 1 2 2v1\"/><path d=\"M3 10h18l-2 9a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1L3 10Z\"/>"
    },
    {
      "name": "file-text",
      "tags": [
        "document",
        "page",
        "doc"
      ],
      "svg": "<path d=\"M6 3h8l4 4v14H6V3Z\"/><path d=\"M14 3v4h4M9.5 12h5M9.5 16h5\"/>"
    },
    {
      "name": "file-image",
      "tags": [
        "photo",
        "picture",
        "document"
      ],
      "svg": "<path d=\"M6 3h8l4 4v14H6V3Z\"/><path d=\"M14 3v4h4\"/><circle cx=\"10\" cy=\"12\" r=\"1.4\"/><path d=\"m8 19 3-3 2 2 1.8-1.8L17 19\"/>"
    },
    {
      "name": "file-video",
      "tags": [
        "movie",
        "clip",
        "document"
      ],
      "svg": "<path d=\"M6 3h8l4 4v14H6V3Z\"/><path d=\"M14 3v4h4M10.5 11.5 15 14l-4.5 2.5v-5Z\"/>"
    },
    {
      "name": "file-audio",
      "tags": [
        "music",
        "sound",
        "document"
      ],
      "svg": "<path d=\"M6 3h8l4 4v14H6V3Z\"/><path d=\"M14 3v4h4M11 17V9.5l5-1.5v7\"/><circle cx=\"9.3\" cy=\"17\" r=\"1.7\"/><circle cx=\"14.3\" cy=\"15\" r=\"1.7\"/>"
    },
    {
      "name": "file-code",
      "tags": [
        "source",
        "script",
        "document"
      ],
      "svg": "<path d=\"M6 3h8l4 4v14H6V3Z\"/><path d=\"M14 3v4h4M10 12l-2 2 2 2M14 12l2 2-2 2\"/>"
    },
    {
      "name": "file-archive",
      "tags": [
        "zip",
        "compressed",
        "document"
      ],
      "svg": "<path d=\"M6 3h8l4 4v14H6V3Z\"/><path d=\"M14 3v4h4M12 3v2M10.8 8h2.4M10.8 11h2.4\"/><rect x=\"10.2\" y=\"14.5\" width=\"3.6\" height=\"3.5\" rx=\".6\"/>"
    },
    {
      "name": "message-circle",
      "tags": [
        "chat",
        "comment",
        "talk"
      ],
      "svg": "<circle cx=\"12\" cy=\"11\" r=\"8\"/><path d=\"m7.5 17.5-2 3.5 5.5-1.8\"/><circle cx=\"8.5\" cy=\"11\" r=\".6\"/><circle cx=\"12\" cy=\"11\" r=\".6\"/><circle cx=\"15.5\" cy=\"11\" r=\".6\"/>"
    },
    {
      "name": "mic-off",
      "tags": [
        "mute",
        "microphone",
        "silent"
      ],
      "svg": "<rect x=\"9\" y=\"3\" width=\"6\" height=\"11\" rx=\"3\"/><path d=\"M6 11a6 6 0 0 0 12 0M12 17v4M8.5 21h7M4 4l16 16\"/>"
    },
    {
      "name": "video-off",
      "tags": [
        "camera",
        "mute",
        "call"
      ],
      "svg": "<rect x=\"3\" y=\"7\" width=\"12\" height=\"10\" rx=\"2\"/><path d=\"m15 10.5 6-3v9l-6-3M4 4l16 16\"/>"
    },
    {
      "name": "play-circle",
      "tags": [
        "start",
        "video",
        "media"
      ],
      "svg": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M10 8.5 16 12l-6 3.5v-7Z\"/>"
    },
    {
      "name": "pause-circle",
      "tags": [
        "stop",
        "hold",
        "media"
      ],
      "svg": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M9.5 8.5v7M14.5 8.5v7\"/>"
    },
    {
      "name": "skip-forward",
      "tags": [
        "next",
        "track",
        "media"
      ],
      "svg": "<path d=\"M5 6v12l8-6-8-6Z\"/><path d=\"M18 6v12\"/>"
    },
    {
      "name": "skip-back",
      "tags": [
        "previous",
        "track",
        "media"
      ],
      "svg": "<path d=\"M19 6v12l-8-6 8-6Z\"/><path d=\"M6 6v12\"/>"
    },
    {
      "name": "map",
      "tags": [
        "location",
        "directions",
        "travel"
      ],
      "svg": "<path d=\"M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2Z\"/><path d=\"M9 4v14M15 6v14\"/>"
    },
    {
      "name": "git-merge",
      "tags": [
        "branch",
        "version",
        "combine"
      ],
      "svg": "<circle cx=\"6\" cy=\"6\" r=\"2.5\"/><circle cx=\"6\" cy=\"18\" r=\"2.5\"/><circle cx=\"18\" cy=\"8\" r=\"2.5\"/><path d=\"M6 8.5v7M18 10.5c0 4-6 3-9.5 5\"/>"
    },
    {
      "name": "git-pull-request",
      "tags": [
        "branch",
        "review",
        "version"
      ],
      "svg": "<circle cx=\"6\" cy=\"6\" r=\"2.5\"/><circle cx=\"6\" cy=\"18\" r=\"2.5\"/><circle cx=\"18\" cy=\"18\" r=\"2.5\"/><path d=\"M6 8.5v7M18 15.5V6M15 9l3-3 3 3\"/>"
    },
    {
      "name": "cloud-upload",
      "tags": [
        "sync",
        "backup",
        "send"
      ],
      "svg": "<path d=\"M7 18h10a4 4 0 0 0 .8-7.9A6 6 0 0 0 6.2 8.6 4.5 4.5 0 0 0 7 18Z\"/><path d=\"M12 15V9M9.5 11.5 12 9l2.5 2.5\"/>"
    },
    {
      "name": "cloud-download",
      "tags": [
        "sync",
        "save",
        "receive"
      ],
      "svg": "<path d=\"M7 18h10a4 4 0 0 0 .8-7.9A6 6 0 0 0 6.2 8.6 4.5 4.5 0 0 0 7 18Z\"/><path d=\"M12 9v6M9.5 12.5 12 15l2.5-2.5\"/>"
    },
    {
      "name": "wifi-off",
      "tags": [
        "offline",
        "network",
        "disconnect"
      ],
      "svg": "<path d=\"M4 10a12 12 0 0 1 6-3.4M14.5 6.2A12 12 0 0 1 20 10M7 13.5a8 8 0 0 1 3.2-1.9M14.8 12a8 8 0 0 1 2.2 1.5\"/><circle cx=\"12\" cy=\"17.5\" r=\"1\"/><path d=\"M4 4l16 16\"/>"
    },
    {
      "name": "bluetooth",
      "tags": [
        "wireless",
        "pair",
        "device"
      ],
      "svg": "<path d=\"m7 8 10 8-5 4V4l5 4L7 16\"/>"
    },
    {
      "name": "hard-drive",
      "tags": [
        "storage",
        "disk",
        "device"
      ],
      "svg": "<rect x=\"3\" y=\"7\" width=\"18\" height=\"10\" rx=\"2\"/><path d=\"M3 13h18\"/><circle cx=\"7\" cy=\"15.8\" r=\".8\"/><path d=\"M17.5 15.8h.01\"/>"
    },
    {
      "name": "smartphone",
      "tags": [
        "phone",
        "mobile",
        "device"
      ],
      "svg": "<rect x=\"7\" y=\"3\" width=\"10\" height=\"18\" rx=\"2\"/><path d=\"M10.5 18h3\"/>"
    },
    {
      "name": "tablet",
      "tags": [
        "device",
        "screen",
        "ipad"
      ],
      "svg": "<rect x=\"5\" y=\"3\" width=\"14\" height=\"18\" rx=\"2\"/><circle cx=\"12\" cy=\"17.8\" r=\".8\"/>"
    },
    {
      "name": "monitor",
      "tags": [
        "screen",
        "desktop",
        "display"
      ],
      "svg": "<rect x=\"3\" y=\"4\" width=\"18\" height=\"12\" rx=\"2\"/><path d=\"M9 20h6M12 16v4\"/>"
    },
    {
      "name": "keyboard",
      "tags": [
        "typing",
        "input",
        "device"
      ],
      "svg": "<rect x=\"3\" y=\"7\" width=\"18\" height=\"10\" rx=\"2\"/><path d=\"M6.5 10.5h.01M10 10.5h.01M13.5 10.5h.01M17 10.5h.01M7 14h10\"/>"
    },
    {
      "name": "mouse",
      "tags": [
        "cursor",
        "input",
        "device"
      ],
      "svg": "<rect x=\"8\" y=\"3\" width=\"8\" height=\"18\" rx=\"4\"/><path d=\"M12 7v3\"/>"
    },
    {
      "name": "scan",
      "tags": [
        "barcode",
        "camera",
        "detect"
      ],
      "svg": "<path d=\"M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3M4 12h16\"/>"
    },
    {
      "name": "qr-code",
      "tags": [
        "scan",
        "code",
        "link"
      ],
      "svg": "<rect x=\"4\" y=\"4\" width=\"6\" height=\"6\" rx=\"1\"/><rect x=\"14\" y=\"4\" width=\"6\" height=\"6\" rx=\"1\"/><rect x=\"4\" y=\"14\" width=\"6\" height=\"6\" rx=\"1\"/><path d=\"M14 14h3v3h-3zM20 14v.01M14 20h.01M17.5 20H20v-3\"/>"
    },
    {
      "name": "barcode",
      "tags": [
        "scan",
        "product",
        "price"
      ],
      "svg": "<path d=\"M4 6v12M7.5 6v12M10 6v12M13.5 6v12M16 6v12M20 6v12\"/>"
    },
    {
      "name": "receipt",
      "tags": [
        "bill",
        "invoice",
        "payment"
      ],
      "svg": "<path d=\"M6 3h12v18l-2-1.6L14 21l-2-1.6L10 21l-2-1.6L6 21V3Z\"/><path d=\"M9 8h6M9 12h6M9 16h3.5\"/>"
    },
    {
      "name": "shopping-bag",
      "tags": [
        "shop",
        "buy",
        "store"
      ],
      "svg": "<path d=\"M5 8h14l-1.2 12H6.2L5 8Z\"/><path d=\"M9 10V6a3 3 0 0 1 6 0v4\"/>"
    },
    {
      "name": "truck",
      "tags": [
        "delivery",
        "shipping",
        "vehicle"
      ],
      "svg": "<path d=\"M3 7h11v10H3zM14 10h4l3 3v4h-7\"/><circle cx=\"7\" cy=\"17.5\" r=\"1.8\"/><circle cx=\"17\" cy=\"17.5\" r=\"1.8\"/><path d=\"M8.8 17.5h6.4\"/>"
    },
    {
      "name": "package",
      "tags": [
        "box",
        "parcel",
        "delivery"
      ],
      "svg": "<path d=\"m12 3 8 4v10l-8 4-8-4V7l8-4Z\"/><path d=\"m4 7 8 4 8-4M12 11v10\"/>"
    },
    {
      "name": "volume-low",
      "tags": [
        "sound",
        "speaker",
        "quiet"
      ],
      "svg": "<path d=\"M4 10v4h3.5L12 18V6L7.5 10H4Z\"/><path d=\"M15.5 9.5a4 4 0 0 1 0 5\"/>"
    },
    {
      "name": "repeat",
      "tags": [
        "loop",
        "again",
        "media"
      ],
      "svg": "<path d=\"m17 3 3 3-3 3\"/><path d=\"M20 6H9a5 5 0 0 0-5 5M7 21l-3-3 3-3\"/><path d=\"M4 18h11a5 5 0 0 0 5-5\"/>"
    },
    {
      "name": "shuffle",
      "tags": [
        "random",
        "mix",
        "media"
      ],
      "svg": "<path d=\"M4 6h4l8 12h4M4 18h4l2.5-3.8M13.5 9.8 16 6h4\"/><path d=\"m17.5 3.5 2.5 2.5-2.5 2.5M17.5 15.5 20 18l-2.5 2.5\"/>"
    },
    {
      "name": "stop-circle",
      "tags": [
        "end",
        "halt",
        "media"
      ],
      "svg": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><rect x=\"9\" y=\"9\" width=\"6\" height=\"6\" rx=\"1\"/>"
    },
    {
      "name": "folder-plus",
      "tags": [
        "directory",
        "new",
        "create"
      ],
      "svg": "<path d=\"M3 19V6a2 2 0 0 1 2-2h4l2 3h8a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z\"/><path d=\"M12 11v6M9 14h6\"/>"
    },
    {
      "name": "file-plus",
      "tags": [
        "document",
        "new",
        "create"
      ],
      "svg": "<path d=\"M6 3h8l4 4v14H6V3Z\"/><path d=\"M14 3v4h4M12 11v6M9 14h6\"/>"
    },
    {
      "name": "user-plus",
      "tags": [
        "person",
        "add",
        "invite"
      ],
      "svg": "<circle cx=\"10\" cy=\"8\" r=\"3.5\"/><path d=\"M4 20c.6-3.4 3-5 6-5 1.5 0 2.8.4 3.8 1.2M18 14v6M15 17h6\"/>"
    },
    {
      "name": "bell-off",
      "tags": [
        "mute",
        "notification",
        "silent"
      ],
      "svg": "<path d=\"M6 16v-5a6 6 0 0 1 12 0v5l1.5 3h-15L6 16Z\"/><path d=\"M10 21a2.2 2.2 0 0 0 4 0M4 4l16 16\"/>"
    },
    {
      "name": "timer",
      "tags": [
        "stopwatch",
        "countdown",
        "time"
      ],
      "svg": "<circle cx=\"12\" cy=\"13.5\" r=\"7.5\"/><path d=\"M9.5 3h5M12 6V3M12 10v3.5l2.5 1.5\"/>"
    },
    {
      "name": "thumbs-up",
      "tags": [
        "like",
        "approve",
        "good"
      ],
      "svg": "<path d=\"M7 11v9H4v-9h3Zm0 0 4-7c1.8 0 2.8 1.2 2.5 3l-.5 3h6.2a2 2 0 0 1 2 2.4l-1.2 6A2 2 0 0 1 18 20H7\"/>"
    },
    {
      "name": "paperclip",
      "tags": [
        "attach",
        "file",
        "clip"
      ],
      "svg": "<path d=\"m19 12.5-8.2 8.2a5 5 0 0 1-7-7L12 5.5a3.3 3.3 0 0 1 4.7 4.7l-8 8a1.7 1.7 0 0 1-2.4-2.4l7.2-7.2\"/>"
    },
    {
      "name": "at-sign",
      "tags": [
        "email",
        "mention",
        "handle"
      ],
      "svg": "<circle cx=\"12\" cy=\"12\" r=\"3.5\"/><path d=\"M15.5 9v3a2.5 2.5 0 0 0 5 0V12a8.5 8.5 0 1 0-3.4 6.9\"/>"
    },
    {
      "name": "hash",
      "tags": [
        "number",
        "tag",
        "channel"
      ],
      "svg": "<path d=\"M9.5 4 7.5 20M16.5 4l-2 16M4.5 9h16M3.5 15h16\"/>"
    },
    {
      "name": "trending-up",
      "tags": [
        "growth",
        "chart",
        "increase"
      ],
      "svg": "<path d=\"m4 17 5.5-5.5 3.5 3.5L19.5 8\"/><path d=\"M14.5 8h5v5\"/>"
    }
];
  var byName = {};
  ICONS.forEach(function (i) { byName[i.name] = i; });

  function render(name, opts) {
    opts = opts || {};
    var icon = byName[name];
    if (!icon) return "";
    var size = Math.min(512, Math.max(1, Number(opts.size) || 24));
    var sw = Math.min(4, Math.max(0.5, Number(opts.strokeWidth) || 1.75));
    var esc = function (v) { return String(v).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
    var cls = opts.className ? ' class="' + esc(opts.className) + '"' : "";
    var label = opts.label
      ? ' role="img" aria-label="' + esc(opts.label) + '"'
      : ' aria-hidden="true" focusable="false"';
    return '<svg xmlns="http://www.w3.org/2000/svg" width="' + size +
      '" height="' + size + '" viewBox="0 0 24 24" fill="none" ' +
      'stroke="currentColor" stroke-width="' + sw + '" ' +
      'stroke-linecap="round" stroke-linejoin="round"' + cls + label +
      ">" + icon.svg + "</svg>";
  }

  function search(query) {
    var q = String(query || "").trim().toLowerCase();
    if (!q) return ICONS.slice();
    return ICONS.filter(function (i) {
      return i.name.indexOf(q) !== -1 ||
        i.tags.some(function (t) { return t.indexOf(q) !== -1; });
    });
  }

  function mount(root) {
    (root || document).querySelectorAll("[data-jazz-icon]").forEach(function (el) {
      el.innerHTML = render(el.getAttribute("data-jazz-icon"), {
        size: Number(el.getAttribute("data-size")) || 20
      });
    });
  }

  global.JazzIcons = {
    version: "1.0.0",
    icons: ICONS,
    byName: byName,
    render: render,
    search: search,
    mount: mount,
    names: function () { return ICONS.map(function (i) { return i.name; }); }
  };
})(typeof window !== "undefined" ? window : this);
