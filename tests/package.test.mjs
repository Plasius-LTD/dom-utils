import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {Document,Element,Text} from 'domhandler';
import {execFileSync} from 'node:child_process';

test('public ESM/CJS entrypoints expose maintained algorithms and legacy predicates',async()=>{
  const esm=await import('@plasius/dom-utils');
  const cjs=createRequire(import.meta.url)('@plasius/dom-utils');
  for(const adapter of [esm,cjs]){
    const document=new Document([new Element('article',{id:'entry'},[new Text('read')])]);
    const element=adapter.getElementById('entry',document);
    assert.equal(adapter.isDocument(document),true);
    assert.equal(adapter.isTag(element),true);
    assert.equal(adapter.textContent(element),'read');
    assert.equal(adapter.getChildren(document)[0],element);
  }
});

test('runtime SBOM includes the direct predicate helper and patched engine',()=>{
  assert.equal(typeof process.env.npm_execpath,'string','run this package suite through npm');
  const inventory=JSON.parse(execFileSync(process.execPath,[process.env.npm_execpath,'sbom','--sbom-format=cyclonedx','--sbom-type=library','--omit','dev'],{encoding:'utf8',timeout:15000,maxBuffer:1024*1024}));
  const components=inventory.components??[];
  assert.ok(components.some(component=>component.purl==='pkg:npm/domhandler@6.0.0'),'runtime predicate helper must remain in the dependency inventory');
  assert.ok(components.some(component=>component.purl==='pkg:npm/domutils@4.1.0'),'patched utility engine must remain separately identified');
  for(const name of ['dom-serializer','domelementtype','entities']){
    assert.ok(components.some(component=>component.purl?.startsWith(`pkg:npm/${name}@`)),`${name} must remain in the runtime inventory`);
  }
});
