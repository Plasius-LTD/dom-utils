import {describe,it,expect} from 'vitest';
import {parseDocument as oldParse} from 'legacy-htmlparser2';
import {parseDocument as newParse} from 'htmlparser2';
import {createRequire} from 'node:module';
import * as adapter from '../src/index.js';

describe('legacy DOM predicates on maintained utility algorithms',()=>{
  for(const [name,parse] of [['older',oldParse],['newer',newParse]] as const){
    it(`preserves identity and classifies ${name} parser nodes`,()=>{
      const root=parse('<p>hello</p><!--note-->'),element=root.children[0]!,comment=root.children[1]!;
      expect(adapter.isDocument(root)).toBe(true);expect(adapter.hasChildren(root)).toBe(true);
      expect(adapter.isTag(element)).toBe(true);expect(adapter.isComment(comment)).toBe(true);
      expect(adapter.isCDATA(element)).toBe(false);expect(adapter.isText(element)).toBe(false);
      if(!('children' in element))throw Error('fixture element missing');
      const text=element.children[0]!;expect(adapter.isText(text)).toBe(true);
      expect(adapter.hasChildren(text)).toBe(false);expect(adapter.isDocument(element)).toBe(false);
      const xml=parse('<![CDATA[data]]>',{xmlMode:true});
      expect(adapter.isCDATA(xml.children[0]!)).toBe(true);
      expect(adapter.getChildren(root)[0]).toBe(element);expect(adapter.textContent(element)).toBe('hello');
      expect(adapter.getElementsByTagName('p',root)).toEqual([element]);
    });
  }
  it('uses patched non-recursive traversal on a deep independent parser tree',()=>{
    const root=newParse('<b>'.repeat(12000)+'<i id="needle">value</i>'+'</b>'.repeat(12000));
    expect(adapter.getElementById('needle',root)?.name).toBe('i');
    expect(adapter.existsOne(node=>node.name==='i',root.children)).toBe(true);
  });
});

describe('actual selector consumers through the dependency alias',()=>{
  const require=createRequire(import.meta.url);
  it('retains Cheerio selectors, filtering, traversal, mutation and serialization',()=>{
    const {load}=require('cheerio') as typeof import('cheerio');
    const $=load('<main><section><p class="note">café 🌿</p><p>two</p></section><aside>side</aside></main>');
    expect($('main').find('p').length).toBe(2);
    expect($('p').filter('.note').text()).toBe('café 🌿');
    expect($('p').not('.note').text()).toBe('two');
    expect($('p.note').next().text()).toBe('two');
    expect($('p').parent().children().length).toBe(2);
    $('p.note').append('<span>more</span>');$('aside').remove();
    expect($('main').text()).toBe('café 🌿moretwo');
    expect($.html()).toContain('<span>more</span>');
  });
  it('retains real sitemap link discovery and page/link nofollow',()=>{
    const cliRequire=createRequire(require.resolve('sitemap-generator-cli'));
    const discover=cliRequire('sitemap-generator/src/discoverResources.js') as (body:Buffer,page:{url:string;protocol:string})=>string[];
    const page={url:'https://venue.example/',protocol:'https'};
    expect(discover(Buffer.from('<a href="/visit#one">visit</a><a rel="nofollow" href="/private">private</a>'),page)).toEqual(['https://venue.example/visit']);
    expect(discover(Buffer.from('<meta name="robots" content="nofollow"><a href="/visit">visit</a>'),page)).toEqual([]);
  });
});
