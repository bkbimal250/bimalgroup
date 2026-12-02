import {themes} from '../src/data/themes';
const l=(s:string)=>{const rgb=s.slice(1).match(/../g)!.map(x=>parseInt(x,16)/255).map(x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4);return .2126*rgb[0]+.7152*rgb[1]+.0722*rgb[2]};
for(const t of themes) for(const fg of ['text','muted','accent'] as const) for(const bg of ['bg','surface','surfaceElevated'] as const){const ratio=(Math.max(l(t.tokens[fg]),l(t.tokens[bg]))+.05)/(Math.min(l(t.tokens[fg]),l(t.tokens[bg]))+.05);if(ratio<4.5)console.log(t.id,fg,bg,ratio.toFixed(2))}
