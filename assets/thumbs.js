(async function(){
  var cs = document.currentScript;
  var base = cs ? cs.src.replace(/[^/]*$/, '') : 'assets/';
  async function loadSeq(prefix, count) {
    var out = [];
    for (var i = 1; i <= count; i++) {
      var id = ('00' + i).slice(-3);
      var r = await fetch(base + 'tv/' + prefix + '-' + id + '.txt', {cache: 'no-store'});
      if (!r.ok) throw new Error(prefix + ' part ' + id);
      out.push((await r.text()).trim());
    }
    return out.join('');
  }
  try {
    var T = {
      t1: await loadSeq('t1', 18),
      t2: await loadSeq('t2', 18),
      t3: await loadSeq('t3', 13)
    };
    window.__thumbs = T;
    var v = document.getElementById('clip-vid-1');
    if (v && T.t1) v.poster = 'data:image/jpeg;base64,' + T.t1;
    var i2 = document.getElementById('thumb-img-2'); if (i2) i2.src = 'data:image/jpeg;base64,' + T.t2;
    var i3 = document.getElementById('thumb-img-3'); if (i3) i3.src = 'data:image/jpeg;base64,' + T.t3;
  } catch (e) { console.warn('thumbnail gagal dimuat:', e && e.message); }
})();