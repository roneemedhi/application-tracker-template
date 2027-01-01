import assert from "node:assert";
function lum(hex){const c=hex.replace('#','').match(/../g).map(v=>{v=parseInt(v,16)/255;return v<=0.03928?v/12.92:Math.pow((v+0.055)/1.055,2.4)});return 0.2126*c[0]+0.7152*c[1]+0.0722*c[2]}
function ratio(a,b){const x=lum(a),y=lum(b);return (Math.max(x,y)+0.05)/(Math.min(x,y)+0.05)}
// Semantic token pairs from styles.css audit layer, light then dark.
const pairs=[
 ["#1d2340","#fff7ea"],["#1d2340","#ffffff"],["#454d6e","#ffffff"],["#454d6e","#fff7ea"],
 ["#454d6e","#fdf1dc"],["#ffffff","#2f3fb8"],["#2f3fb8","#ffffff"],["#2f3fb8","#fff7ea"],
 ["#ffffff","#b92e12"],["#7a3b00","#fff4e5"],["#3730a3","#e0e7ff"],["#05603a","#d3f8df"],
 ["#912018","#fee4e2"],["#93370d","#ffffff"],["#912018","#ffffff"],["#05603a","#ffffff"],
 ["#f4f1ff","#14172b"],["#f4f1ff","#1e2242"],["#c6cbf0","#1e2242"],["#c6cbf0","#14172b"],
 ["#c6cbf0","#262b52"],["#14172b","#aab6ff"],["#aab6ff","#1e2242"],["#aab6ff","#14172b"],
 ["#3a1408","#ff8a70"],["#ffd08a","#2b1f08"],["#c7d2fe","#26264d"],["#6ce9a6","#06351f"],
 ["#fda29b","#4a1612"],["#fec84b","#1e2242"],["#fda29b","#1e2242"],["#6ce9a6","#1e2242"]];
for (const [fg,bg] of pairs) assert.ok(ratio(fg,bg)>=4.5,`${fg} on ${bg} = ${ratio(fg,bg).toFixed(2)}`);
console.log("application-tracker-template theme contrast tests passed");
