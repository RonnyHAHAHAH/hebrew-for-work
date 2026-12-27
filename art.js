// Illustrations are sprite sheets: p/w{lesson} six words, p/r and p/a faces, p/j professions, p/i icons, p/t lesson thumbnails; p/s{lesson} is a scene.
// moods: 0 neutral 1 happy 2 sad 3 tired 4 in pain 5 surprised; icons: 0 listen 1 speak 2 star 3 trophy 4 lock 5 done
const ART=(()=>{const sp=(f,n,cols,rows,c='')=>`<i class="sp ${c}" aria-hidden="true" style="background-image:url(p/${f}.webp);background-size:${cols*100}% ${rows*100}%;background-position:${n%cols/(cols-1)*100}% ${(n/cols|0)/(rows-1)*100}%"></i>`;
return{word:(l,i)=>`<span class="pic">${sp('w'+l,i,3,2)}</span>`,job:i=>`<span class="pic">${sp('j',i,4,2)}</span>`,face:(w,m=0)=>`<span class="pic face">${sp(w,m,3,2)}</span>`,
 scene:l=>`<img class="sc" src="p/s${l}.webp" alt="">`,thumb:l=>sp('t',l,5,2),icon:n=>sp('i',n,3,2,'ico')}})();
