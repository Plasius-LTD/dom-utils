import {it,expect} from 'vitest';
import {CDATA,Comment,Document,Element,Text} from 'domhandler';
import * as adapter from '../src/index.js';

it('exposes maintained utilities and all legacy predicates over caller-owned nodes',()=>{
 const text=new Text('hello'),element=new Element('p',{id:'entry'},[text]);
 const comment=new Comment('note'),root=new Document([element,comment]);
 expect(adapter.isDocument(root)).toBe(true);expect(adapter.hasChildren(root)).toBe(true);
 expect(adapter.isTag(element)).toBe(true);expect(adapter.isComment(comment)).toBe(true);
 expect(adapter.isCDATA(element)).toBe(false);expect(adapter.isText(element)).toBe(false);
 expect(adapter.isText(text)).toBe(true);expect(adapter.hasChildren(text)).toBe(false);
 expect(adapter.isDocument(element)).toBe(false);
 expect(adapter.isCDATA(new CDATA([new Text('data')]))).toBe(true);
 expect(adapter.getChildren(root)[0]).toBe(element);
 expect(adapter.textContent(element)).toBe('hello');
 expect(adapter.getElementById('entry',root)).toBe(element);
 expect(adapter.getElementsByTagName('p',root)).toEqual([element]);
});
