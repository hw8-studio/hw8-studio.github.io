function checkDemo(){
 if(Date.now()>=Date.parse('2027-02-01T00:00:00+01:00')){
  document.body.innerHTML='<p style="position:fixed;inset:0;display:grid;place-items:center;background:#103f3b;color:white">Demo wygasło. HW8 studio</p>'
  return false
 }
 return true
}
setInterval(checkDemo,30000)
addEventListener('pageshow',checkDemo)
