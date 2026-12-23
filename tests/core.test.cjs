const {test}=require('node:test');
const assert=require('node:assert/strict');
const html=require('node:fs').readFileSync(__dirname+'/../index.html','utf8');
const core=html.split('<script id="core">')[1].split('</script>')[0];
const {cents,validate,status,group,totals,shift,dateOK}=Function(core+';return {cents,validate,status,group,totals,shift,dateOK}')();
const day='2026-12-31';
const d={name:'Test',id:'a',amount:1010,note:'',due:day,side:'in',currency:'TRY',payments:[]};
const book=(...rows)=>({format:'lifeatlas-1',rows});
test('decimal separators and integer minor units',()=>{
  assert.equal(cents('0,10')+cents('0.20'),30);
  assert.equal(cents('9999999999.99'),999999999999);
});
test('reject unsafe amounts',()=>{
  for(const s of ['0','-1','1e3','1.001','','10000000000'])assert.throws(()=>cents(s));
});
test('calendar boundaries',()=>{
  assert.equal(shift(day,1),'2027-01-01');
  assert.ok(dateOK('2024-02-29'));assert.ok(!dateOK('2025-02-29'));
});
test('local due window',()=>{
  for(const [n,s] of [[-1,'late'],[0,'soon'],[7,'soon'],[8,'open']])
    assert.equal(status({...d,due:shift(day,n)},day),s);
});
test('partial payment and settlement',()=>{
  const part={...d,payments:[{amount:10,day}]};
  assert.deepEqual(totals([part],day),[1000,0,1000]);
  part.payments.push({amount:1000,day});
  assert.equal(status(part,shift(day,1)),'paid');
});
test('separate directions and currencies',()=>{
  const list=[d,{...d,side:'out'},{...d,currency:'USD'}];
  assert.deepEqual(totals(group(list,'TRY','in'),shift(day,1)),[1010,1010,0]);
});
test('backup roundtrip',()=>assert.deepEqual(validate(JSON.parse(JSON.stringify(book(d)))),[d]));
test('invalid imports rejected',()=>{
  for(const bad of [book(d,d),{},book({...d,id:'"'}),book({...d,amount:0.1}),book({...d,currency:'??'}),book({...d,due:'2025-02-30'}),book({...d,payments:[{day,amount:1000},{day,amount:11}]})])
    assert.throws(()=>validate(bad));
});
