(async function(){
  var cs = document.currentScript;
  var base = cs ? cs.src.replace(/[^/]*$/, '') : 'assets/';
  try {
    var out = [];
    for (var i = 1; i <= 141; i++) {
      var id = ('00' + i).slice(-3);
      var r = await fetch(base + 'hv/' + id + '.txt', {cache: 'no-store'});
      if (!r.ok) throw new Error('part ' + id);
      out.push((await r.text()).trim());
    }
    window.__hookVid = out.join('');
    var v = document.getElementById('clip-vid-1');
    if (v) v.src = 'data:video/mp4;base64,' + window.__hookVid;
  } catch (e) { console.warn('hook video gagal dimuat:', e && e.message); }
})();