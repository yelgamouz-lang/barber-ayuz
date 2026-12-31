/** Tailwind : compilé en statique vers tailwind.css (npm run build dans build/) */
module.exports = {
  content:['../index.html','../rendez-vous.html'],
  theme: { extend: {
    colors: {
      brun: { 900:'#1e130c', 800:'#2a1a10', 700:'#3a2416', 500:'#5a3a24', 300:'#8a5f3d' },
      or:   { DEFAULT:'#c9a45c', light:'#e3c98f', dark:'#8c6b35' },
      neige:'#fffafa', nuit:'#0c0b0a'
    },
    fontFamily: { hand:['"Nanum Pen Script"','cursive'], title:['"Kinzel Premium"','"Permanent Marker"','cursive'] }
  } },
  corePlugins: { preflight: false }
}
