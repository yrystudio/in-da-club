/* Animación de entrada: solo la primera vez en cada visita. */
try{if(sessionStorage.getItem('idc-intro')||matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('ya-visto');else sessionStorage.setItem('idc-intro','1');}catch(e){}
