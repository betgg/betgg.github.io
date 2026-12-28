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
  function fetchParts(folder, prefix, count, batch){
    var parts = new Array(count);
    function batchRun(start){
      var jobs = [];
      for (var i = start; i < start + batch && i <= count; i++) {
        (function(idx){
          jobs.push(fetch(folder + '/' + prefix + ('00' + idx).slice(-3) + '.txt').then(function(r){
            if (!r.ok) throw new Error('part ' + idx);
            return r.text().then(function(t){ parts[idx - 1] = expandPart(t); });
          }));
        })(i);
      }
      return Promise.all(jobs);
    }
    var p = Promise.resolve();
    for (var s = 1; s <= count; s += batch) {
      (function(start){ p = p.then(function(){ return batchRun(start); }); })(s);
    }
    return p.then(function(){ return parts.join(''); });
  }

  try {
    var T = {
      t1: await fetchParts(base + 'tv', 't1-', 18, 18),
      t2: await fetchParts(base + 'tv', 't2-', 18, 18),
      t3: await fetchParts(base + 'tv', 't3-', 13, 13)
    };
    window.__thumbs = T;
    var v = document.getElementById('clip-vid-1');
    if (v && T.t1) v.poster = 'data:image/jpeg;base64,' + T.t1;
    var i2 = document.getElementById('thumb-img-2'); if (i2) i2.src = 'data:image/jpeg;base64,' + T.t2;
    var i3 = document.getElementById('thumb-img-3'); if (i3) i3.src = 'data:image/jpeg;base64,' + T.t3;
  } catch (e) { console.warn('thumbnail gagal dimuat:', e && e.message); }
})();