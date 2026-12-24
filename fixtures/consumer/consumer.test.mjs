import assert from 'node:assert/strict';
import * as dom from 'domutils';
import {createRequire} from 'node:module';
import {parseDocument} from 'htmlparser2';
import {load} from 'cheerio';
const require=createRequire(import.meta.url),cjs=require('domutils');
for(const adapter of [dom,cjs]){
 const root=parseDocument('<p id="entry">text</p>');
 const node=adapter.getElementById('entry',root);
 assert.equal(adapter.isTag(node),true);assert.equal(adapter.isDocument(root),true);
 assert.equal(adapter.getParent(node),root);assert.equal(adapter.textContent(node),'text');
}
const $=load('<main><i><span>one</span></i><i><span>two</span></i></main>');
assert.equal($('i').find('span').text(),'onetwo');
assert.equal($('span').filter(':last-child').length,2);
const cli=createRequire(require.resolve('sitemap-generator-cli'));
const discover=cli('sitemap-generator/src/discoverResources.js');
assert.deepEqual(discover(Buffer.from('<a href="/visit">visit</a><a rel="nofollow" href="/private">private</a>'),{url:'https://venue.example/',protocol:'https'}),['https://venue.example/visit']);
console.log('Packed ESM/CJS, independent parser, selectors and sitemap consumer passed.');
