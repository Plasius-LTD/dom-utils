import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {parseDocument} from 'htmlparser2';

test('public ESM/CJS entrypoints expose maintained algorithms and legacy predicates',async()=>{
  const esm=await import('@plasius/dom-utils');
  const cjs=createRequire(import.meta.url)('@plasius/dom-utils');
  for(const adapter of [esm,cjs]){
    const document=parseDocument('<article id="entry">read</article>');
    const element=adapter.getElementById('entry',document);
    assert.equal(adapter.isDocument(document),true);
    assert.equal(adapter.isTag(element),true);
    assert.equal(adapter.textContent(element),'read');
    assert.equal(adapter.getChildren(document)[0],element);
  }
});
