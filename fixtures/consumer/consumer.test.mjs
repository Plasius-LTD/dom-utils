import {test} from 'node:test';
import assert from 'node:assert/strict';
import * as dom from 'domutils';
import {createRequire} from 'node:module';
import {parseDocument} from 'htmlparser2';
import {parseDocument as oldParse} from 'legacy-htmlparser2';
import {load} from 'cheerio';
const require=createRequire(import.meta.url),cjs=require('domutils');

test('packed ESM/CJS preserve an independent parser tree',()=>{
 for(const adapter of [dom,cjs]){
  const root=parseDocument('<p id="entry">text</p>'),node=adapter.getElementById('entry',root);
  assert.equal(adapter.isTag(node),true);assert.equal(adapter.isDocument(root),true);
  assert.equal(adapter.getParent(node),root);assert.equal(adapter.textContent(node),'text');
 }
});
test('actual selectors retain find/filter/traversal/mutation/serialization',()=>{
 const $=load('<main><section><p class="note">café 🌿</p><p>two</p></section><aside>side</aside></main>');
 assert.equal($('main').find('p').length,2);assert.equal($('p').filter('.note').text(),'café 🌿');
 assert.equal($('p').not('.note').text(),'two');assert.equal($('p.note').next().text(),'two');
 assert.equal($('p').parent().children().length,2);
 $('p.note').append('<span>more</span>');$('aside').remove();
 assert.equal($('main').text(),'café 🌿moretwo');assert.ok($.html().includes('<span>more</span>'));
 const nested=load('<i><span>one</span></i><i><span>two</span></i>');
 assert.equal(nested('i').find('span').text(),'onetwo');
});
test('actual sitemap discovery retains ordinary links and page/link nofollow',()=>{
 const cli=createRequire(require.resolve('sitemap-generator-cli')),discover=cli('sitemap-generator/src/discoverResources.js');
 const page={url:'https://venue.example/',protocol:'https'};
 assert.deepEqual(discover(Buffer.from('<a href="/visit#one">visit</a><a rel="nofollow" href="/private">private</a>'),page),['https://venue.example/visit']);
 assert.deepEqual(discover(Buffer.from('<meta name="robots" content="nofollow"><a href="/visit">visit</a>'),page),[]);
});

for(const [name,parse] of [['older',oldParse],['newer',parseDocument]]){
 test(`legacy predicates preserve ${name} parser node identity`,()=>{
  const root=parse('<p>hello</p><!--note-->'),element=root.children[0],comment=root.children[1];
  assert.equal(dom.isDocument(root),true);assert.equal(dom.hasChildren(root),true);
  assert.equal(dom.isTag(element),true);assert.equal(dom.isComment(comment),true);
  assert.equal(dom.isCDATA(element),false);assert.equal(dom.isText(element),false);
  const text=element.children[0];assert.equal(dom.isText(text),true);
  assert.equal(dom.hasChildren(text),false);assert.equal(dom.isDocument(element),false);
  assert.equal(dom.isCDATA(parse('<![CDATA[data]]>',{xmlMode:true}).children[0]),true);
  assert.equal(dom.getChildren(root)[0],element);assert.equal(dom.textContent(element),'hello');
  assert.deepEqual(dom.getElementsByTagName('p',root),[element]);
 });
}
test('maintained traversal handles a deep independent parser tree',()=>{
 const root=parseDocument('<b>'.repeat(12000)+'<i id="needle">value</i>'+'</b>'.repeat(12000));
 assert.equal(dom.getElementById('needle',root).name,'i');
 assert.equal(dom.existsOne(node=>node.name==='i',root.children),true);
});
