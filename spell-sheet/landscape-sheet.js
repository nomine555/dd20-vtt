export function restoreLandscape(root){
 const features=root.querySelector('[aria-label="Habilidades especiales"]');if(features?.dataset.landscapeFrontText!==undefined){features.value=features.dataset.landscapeFrontText;delete features.dataset.landscapeFrontText;}
 for(const el of root.querySelectorAll('[data-landscape-back]')){root.querySelector('.character-back .character-content')?.append(el);delete el.dataset.landscapeBack;}
 root.classList.remove('single-landscape');
 for(const o of root.querySelectorAll('[data-feature-destination] option'))if(o.value==='front')o.textContent='Front';else if(o.value==='back')o.textContent='Back';
}
export function applyLandscape(root,backText=''){
 const front=root.querySelector('.character-paper:not(.character-back) .character-content');if(!front)return;
 root.classList.add('single-landscape');
 front.append(root.querySelector('.character-portrait'));
 for(const o of root.querySelectorAll('[data-feature-destination] option'))if(o.value==='front')o.textContent='Features';else if(o.value==='back')o.textContent='Features';
 const place=(el,x,y,w,h)=>{if(!el)return;Object.assign(el.style,{left:x/2048*100+'%',top:y/1447*100+'%',width:w/2048*100+'%',height:h/1447*100+'%'});};
 for(const el of front.querySelectorAll('.character-value,.character-label')){el.style.left=parseFloat(el.style.left)*1447/2048+'%';el.style.width=parseFloat(el.style.width)*1447/2048+'%';el.style.top=parseFloat(el.style.top)*2048/1447+'%';el.style.height=parseFloat(el.style.height)*2048/1447+'%';if(el.style.fontSize.endsWith('cqw'))el.style.fontSize=parseFloat(el.style.fontSize)*1447/2048+'cqw';delete el.dataset.labelFontSize;delete el.dataset.preferredSize;}
 const field=name=>root.querySelector('[aria-label="'+name+'"]'),label=name=>root.querySelector('[data-character-label="'+name+'"]');
 const features=field('Habilidades especiales');features.dataset.landscapeFrontText=features.value;features.value=[features.value,backText].filter(Boolean).join('\n\n');
 place(features,1475,855,520,530);place(label('features'),1475,810,520,35);
 place(label('languages'),68,1365,140,25);place(field('Idiomas'),226,1360,590,30);
 for(const el of [field('Equipo'),label('equipment')]){el.dataset.landscapeBack='true';front.append(el);}
 place(label('equipment'),68,1218,735,35);label('equipment').style.fontSize=label('features').style.fontSize;delete label('equipment').dataset.labelFontSize;place(field('Equipo'),58,1255,735,90);
 place(root.querySelector('.character-portrait'),1455,50,570,700);
 root.querySelector('.character-paper .character-background').src='assets/character-boxes-landscape.svg';
}
