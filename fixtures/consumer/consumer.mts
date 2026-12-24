import {load} from 'cheerio';
import {getChildren,isTag} from 'domutils';
const $=load('<p>text</p>');
const root=$.root()[0]!;
const children=getChildren(root);
if(children[0]&&isTag(children[0])){const name:string=children[0].name;void name;}
