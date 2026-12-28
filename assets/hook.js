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
    window.__hookVid = await fetchParts(base + 'hv', '', 141, 24);
    var v = document.getElementById('clip-vid-1');
    if (v) v.src = 'data:video/mp4;base64,' + window.__hookVid;
  } catch (e) { console.warn('hook video gagal dimuat:', e && e.message); }
})();