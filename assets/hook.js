(async function(){
  var cs = document.currentScript;
  var base = cs ? cs.src.replace(/[^/]*$/, '') : 'assets/';
  function expandPart(raw){
    var t = (raw || '').replace(/^\s+|\s+$/g, '');
    if (t.charAt(0) !== '~') return t;
    try {
      var arr = JSON.parse(t.substring(1));
      var out = '';
      for (var i = 0; i < arr.length; i++) {
        var seg = arr[i][0], n = arr[i][1];
        if (typeof seg.repeat === 'function') { out += seg.repeat(n); }
        else { for (var j = 0; j < n; j++) out += seg; }
      }
      return out;
    } catch (e) { return ''; }
  }

  try {
    var out = [];
    for (var i = 1; i <= 141; i++) {
      var id = ('00' + i).slice(-3);
      var r = await fetch(base + 'hv/' + id + '.txt', {cache: 'no-store'});
      if (!r.ok) throw new Error('part ' + id);
      out.push(expandPart(await r.text()));
    }
    window.__hookVid = out.join('');
    var v = document.getElementById('clip-vid-1');
    if (v) v.src = 'data:video/mp4;base64,' + window.__hookVid;
  } catch (e) { console.warn('hook video gagal dimuat:', e && e.message); }
})();