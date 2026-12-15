(function(){if(window.claude&&window.claude.use)return;
var C=window.Capacitor,nat=C&&C.isNativePlatform&&C.isNativePlatform(),P=(C&&C.Plugins)||{};
var b64=function(b){return new Promise(function(r){var f=new FileReader();f.onload=function(){r(String(f.result).split(',')[1])};f.readAsDataURL(b)})};
window.claude={use:async function(n){if(n!=='downloads')return null;return{save:async function(o){
if(nat&&P.Filesystem&&P.Share){var w=await P.Filesystem.writeFile({path:o.filename,data:await b64(o.data),directory:'CACHE'});await P.Share.share({title:o.filename,url:w.uri});return}
var u=URL.createObjectURL(o.data),a=document.createElement('a');a.href=u;a.download=o.filename;document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(u)},4000)}}}}})();
