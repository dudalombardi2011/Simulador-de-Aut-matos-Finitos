const fs=require('fs'),vm=require('vm'),assert=require('assert');
const html=fs.readFileSync(__dirname+'/index.html','utf8');
const script=html.split('<script>')[1].split('</script>')[0];
const context=vm.createContext({document:{getElementById:()=>null}});
vm.runInContext(script.split("$('build').onclick=")[0],context);
vm.runInContext(`
function simulate(m,w){validate(m);let a=[m.inicial];for(let s of w){if(!m.alf.includes(s))throw Error('Símbolo inválido');a=advance(m,a,s)}return decision(m,a).length>0;}
`,context);
for(const tipo of ['AFD','AFN']){
 context.m=JSON.parse(fs.readFileSync(__dirname+'/'+tipo+'.json','utf8'));
 for(let n=0;n<=8;n++)for(let i=0;i<2**n;i++){context.w=n?i.toString(2).padStart(n,'0'):'';assert.equal(vm.runInContext('simulate(m,w)',context),context.w.endsWith('01'));}
 assert.throws(()=>vm.runInContext("simulate(m,'102')",context));
 assert.equal(vm.runInContext("simulate({...m,finais:['q0']},'')",context),true);
}
assert.equal(vm.runInContext("JSON.stringify(advance(example('AFN'),['q0'],'0'))",context),'["q0","q1"]');
assert.equal(vm.runInContext("let a=example('AFD');a.trans[1][1]=['q0'];simulate(a,'101')",context),false);
console.log('Testes aprovados: 1.022 palavras binárias, palavra vazia com inicial final, símbolo inválido, ramificação e alteração de transição.');
