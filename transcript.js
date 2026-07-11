// transcript.js — miona transcript image loader.
function __tr(d){var i,m={};for(i=0;i<d.length;i++)m[d[i].id]=d[i].data;var els=document.querySelectorAll('[data-isrc]');for(i=0;i<els.length;i++){var id=els[i].getAttribute('data-isrc');if(m[id])els[i].setAttribute('src',m[id]);}}
