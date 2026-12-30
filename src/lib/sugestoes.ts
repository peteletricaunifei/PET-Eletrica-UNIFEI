// Sugestões e avisos de problema.
// Nas páginas do site: um botão com um balão de conversa no canto, que abre o formulário numa janela (botaoSugestoes).
// Qualquer botão com data-abrir-sugestoes também abre a janela; o valor, se houver, é a opção que já vem marcada.
// No Lab Virtual: o formulário aberto no fim da página, só sobre o Lab (caixaSugestoes).
// É HTML puro (com estilo e script juntos) porque o Lab é um arquivo à parte e não usa os componentes do site.
import { CONTATO, ENVIO_SUGESTOES } from '../config';
import { url } from './url';

const BALAO = `<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5.5 4.5h13a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-6.8L7 20.3v-3.8H5.5a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2Z"/><path d="M8 9h8M8 12.2h5"/></svg>`;

const TEXTOS = {
  site: {
    titulo: 'Sugestões, problemas e dúvidas',
    texto: 'Achou um erro, tem uma ideia, uma dúvida ou um convite? Escreva ao PET.',
    opcoes: ['Sugestão', 'Problema no site', 'Dúvida ou convite'],
    assunto: 'Mensagem enviada pelo site do PET Elétrica',
  },
  lab: {
    titulo: 'Sugestões e problemas no Lab Virtual',
    texto: 'Achou um erro na bancada ou tem uma ideia para as práticas? Conte ao PET.',
    opcoes: ['Sugestão', 'Problema'],
    assunto: 'Mensagem sobre o Lab Virtual do PET Elétrica',
  },
};

function conteudo(onde: keyof typeof TEXTOS): string {
  const t = TEXTOS[onde];
  const opcoes = t.opcoes
    .map((o, i) => `<label><input type="radio" name="tipo" value="${o}"${i ? '' : ' checked'}> ${o}</label>`)
    .join('\n        ');
  const ajax = ENVIO_SUGESTOES.replace('formsubmit.co/', 'formsubmit.co/ajax/');
  return `
  <div class="sug__in">
    <div>
      <h2 id="sug-titulo">${t.titulo}</h2>
      <p>${t.texto}</p>
    </div>
    <form class="sug__form" action="${ENVIO_SUGESTOES}" method="POST" data-ajax="${ajax}" data-email="${CONTATO.email}">
      <fieldset>
        <legend>Sobre o quê?</legend>
        ${opcoes}
      </fieldset>
      <label for="sug-msg">Mensagem</label>
      <textarea id="sug-msg" name="mensagem" rows="4" maxlength="2000" required></textarea>
      <label for="sug-email">Seu e-mail <small>(opcional, se quiser resposta)</small></label>
      <input id="sug-email" type="email" name="email" autocomplete="email" aria-describedby="sug-priv">
      <p id="sug-priv" class="sug__priv">O e-mail serve só para responder você. Veja a <a href="${url('/privacidade')}">política de privacidade</a>.</p>
      <input class="sug__mel" type="text" name="_honey" tabindex="-1" autocomplete="off" aria-hidden="true">
      <input type="hidden" name="_subject" value="${t.assunto}">
      <input type="hidden" name="_template" value="table">
      <button type="submit">Enviar mensagem</button>
      <p class="sug__aviso" role="status"></p>
    </form>
  </div>`;
}

const ESTILO_E_SCRIPT = `
<style>
.sug{color:#14122e;font-family:'Archivo Variable',system-ui,'Segoe UI',sans-serif;font-size:15px;line-height:1.55;text-align:left}
.sug__caixa{background:#f1f1f6;border-top:3px solid #ffcb11;margin-top:64px;padding:48px 20px}
.sug__in{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.3fr);gap:28px 56px;max-width:1120px;margin:0 auto}
.sug h2{margin:0 0 10px;font-family:'Source Serif 4 Variable',Georgia,serif;font-size:26px;font-weight:600;line-height:1.2;letter-spacing:normal;text-transform:none;color:#181547}
.sug p{margin:0 0 10px;max-width:46ch}
.sug__form{display:flex;flex-direction:column;align-items:flex-start;gap:8px;min-width:0;margin:0}
.sug fieldset{display:flex;flex-wrap:wrap;gap:4px 20px;margin:0 0 4px;padding:0;border:0}
.sug legend{padding:0;margin-bottom:4px;font-weight:600}
.sug fieldset label{display:inline-flex;align-items:center;gap:7px;min-height:32px;font-weight:400}
.sug label{font-weight:600}
.sug label small{font-size:14px;font-weight:400;color:#4f4e66}
.sug textarea,.sug input[type=email]{box-sizing:border-box;width:100%;padding:10px 12px;border:1px solid #76758c;border-radius:8px;background:#fff;color:#14122e;font:inherit}
.sug textarea{resize:vertical;min-height:96px}
.sug input[type=radio]{width:18px;height:18px;margin:0;accent-color:#181547}
.sug button{min-height:44px;margin-top:6px;padding:0 24px;border:0;border-radius:999px;background:#181547;color:#fff;font:inherit;font-weight:700;cursor:pointer}
.sug button[aria-disabled=true]{opacity:.6;cursor:default}
.sug :focus-visible{outline:2px solid #3f6fd6;outline-offset:2px}
.sug__aviso{min-height:1.55em;margin:0;font-weight:600}
.sug__aviso a{color:inherit}
.sug__aviso.ok,.sug__aviso.erro{display:flex;align-items:flex-start;gap:9px;max-width:none;padding:10px 12px;border-radius:8px}
.sug__aviso.ok{background:#e4f5ec;color:#0b5a3c}
.sug__aviso.erro{background:#fdebe9;color:#8f1d16}
.sug__aviso svg{flex:none;margin-top:1px}
.sug p.sug__priv{margin:0;font-size:14px;color:#4f4e66}
.sug__priv a{color:#181547;text-decoration:underline}
.sug .sug__mel{position:absolute;left:-9999px;width:1px;height:1px}
@media (max-width:760px){.sug__caixa{margin-top:40px;padding:32px 16px}.sug__in{grid-template-columns:minmax(0,1fr)}}

.sug-botao{position:fixed;right:16px;bottom:16px;z-index:90;display:grid;place-items:center;width:52px;height:52px;padding:0;border:2px solid #fff;border-radius:50%;background:#181547;color:#ffcb11;box-shadow:0 4px 14px rgb(16 14 51 / .35);cursor:pointer}
.sug-botao[hidden],html.menu-aberto .sug-botao{display:none}
.sug-botao.no-topo{visibility:hidden}
.sug-botao:hover{background:#262172}
@media (max-width:40rem){.sug-botao{right:10px;bottom:10px;width:44px;height:44px}.sug-botao svg{width:22px;height:22px}}
.sug-botao:focus-visible{outline:2px solid #3f6fd6;outline-offset:3px}
.sug__janela{box-sizing:border-box;width:min(520px,calc(100% - 24px));max-height:calc(100dvh - 24px);margin:auto;padding:26px 22px 14px;overflow:auto;overscroll-behavior:contain;border:0;border-radius:24px;background:#fff;box-shadow:0 18px 50px rgb(16 14 51 / .35)}
.sug__janela::backdrop{background:rgb(16 14 51 / .6)}
.sug__janela .sug__in{display:block}
.sug__janela .sug__form{margin-top:16px}
.sug .sug__fechar{position:sticky;top:0;z-index:1;float:right;width:44px;height:44px;min-height:0;margin:-16px -12px 0 4px;padding:0;background:#fff;color:#181547;font-size:28px;font-weight:400;line-height:1}
.sug .sug__fechar:hover{background:#f1f1f6}
html:has(.sug__janela[open]){overflow:hidden}
@media (prefers-reduced-motion:no-preference){
  .sug-botao{transition:opacity .2s,visibility .2s,scale .12s}
  .sug-botao.no-topo{opacity:0}
  .sug-botao:active{scale:.94}
  .sug__janela{opacity:0;scale:.96;transition:opacity .15s,scale .15s,overlay .15s allow-discrete,display .15s allow-discrete}
  .sug__janela[open]{opacity:1;scale:1;transition-duration:.2s}
  .sug__janela::backdrop{background:rgb(16 14 51 / 0);transition:background-color .15s,overlay .15s allow-discrete,display .15s allow-discrete}
  .sug__janela[open]::backdrop{background:rgb(16 14 51 / .6);transition-duration:.2s}
  @starting-style{.sug__janela[open]{opacity:0;scale:.96}.sug__janela[open]::backdrop{background:rgb(16 14 51 / 0)}}
}
@media print{.sug-botao{display:none}}
</style>
<script>
(function(){
  var enviando=false, f=document.querySelector('.sug__form'); if (!f) return;
  var aviso=f.querySelector('.sug__aviso'), botao=f.querySelector('button'), campo=f.querySelector('textarea');
  var CERTO='<path d="M20 6 9 17l-5-5"/>', ERRO='<circle cx="12" cy="12" r="9.5"/><path d="M12 7v6M12 16.8v.1"/>';
  /* tipo: 'ok', 'erro' ou nada; o texto pode vir com um link no fim */
  function avisar(texto,tipo,link){
    aviso.className='sug__aviso'+(tipo?' '+tipo:''); aviso.textContent='';
    if (tipo) aviso.innerHTML='<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">'+(tipo==='ok'?CERTO:ERRO)+'</svg>';
    var s=document.createElement('span'); s.textContent=texto;
    if (link){ s.appendChild(link); s.appendChild(document.createTextNode('.')); }
    aviso.appendChild(s);
    /* em tela baixa o aviso ficava fora da janela */
    if (texto) aviso.scrollIntoView({block:'nearest'});
  }
  var janela=document.querySelector('.sug__janela'), abre=document.querySelector('.sug-botao');
  if (janela && abre && janela.showModal){
    abre.hidden=false;
    /* no celular o botão espera a primeira rolagem, para não cobrir os botões da primeira tela */
    var estreita=window.matchMedia('(max-width:40rem)');
    var noTopo=function(){ abre.classList.toggle('no-topo', estreita.matches && window.scrollY<80 && document.documentElement.scrollHeight-window.innerHeight>80); };
    window.addEventListener('scroll',noTopo,{passive:true}); window.addEventListener('resize',noTopo); noTopo();
    var abrir=function(tipo){
      if (!enviando) avisar('');   /* o aviso do envio anterior não continua na janela */
      if (tipo) [].forEach.call(janela.querySelectorAll('input[name=tipo]'),function(r){ r.checked=r.value===tipo; });
      janela.showModal();
    };
    abre.addEventListener('click',function(){ abrir(); });
    [].forEach.call(document.querySelectorAll('[data-abrir-sugestoes]'),function(b){
      b.hidden=false; b.addEventListener('click',function(){ abrir(b.getAttribute('data-abrir-sugestoes')); });
    });
    janela.querySelector('.sug__fechar').addEventListener('click',function(){ janela.close(); });
    janela.addEventListener('click',function(e){   /* clique no fundo escuro fecha */
      if (e.target!==janela) return;
      var r=janela.getBoundingClientRect();
      if (e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom) janela.close();
    });
  }
  f.addEventListener('submit',function(e){
    e.preventDefault();
    if (enviando) return;
    var dados={}; new FormData(f).forEach(function(v,k){ dados[k]=v; });
    if (!dados.mensagem.trim()){ avisar('Escreva a mensagem antes de enviar.','erro'); campo.focus(); return; }
    dados.pagina=location.href.split('#')[0]+' (tela de '+window.innerWidth+' px)';
    /* o botão continua com o foco: desativado de verdade, quem usa teclado perderia o lugar */
    enviando=true; botao.setAttribute('aria-disabled','true'); avisar('Enviando…');
    var corte=new AbortController(), relogio=setTimeout(function(){ corte.abort(); },15000);
    fetch(f.dataset.ajax,{method:'POST',signal:corte.signal,headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify(dados)})
      .then(function(r){ return r.json().then(function(j){ if (!r.ok || String(j.success)==='false') throw new Error(j.message || 'resposta '+r.status); }); })
      .then(function(){ f.reset(); avisar('Mensagem enviada. Obrigado!','ok'); })
      .catch(function(erro){
        /* o motivo vai para o console, para quem cuida do site */
        console.warn('Envio de sugestão falhou:', erro.message);
        var a=document.createElement('a');
        a.href='mailto:'+f.dataset.email+'?subject='+encodeURIComponent(dados._subject+': '+dados.tipo)+'&body='+encodeURIComponent(dados.mensagem+'\\n\\nPágina: '+dados.pagina);
        a.textContent='envie pelo seu e-mail';
        avisar((erro.name==='AbortError'?'A conexão demorou demais, e não dá para saber se a mensagem chegou.':'Não foi possível enviar agora.')
          +' O texto continua no campo; se preferir, ','erro',a);
      })
      .then(function(){ clearTimeout(relogio); enviando=false; botao.removeAttribute('aria-disabled'); });
  });
})();
</script>`;

/** Lab Virtual: formulário aberto no fim da página. */
export function caixaSugestoes(): string {
  return `
<section class="sug sug__caixa" aria-labelledby="sug-titulo">${conteudo('lab')}
</section>${ESTILO_E_SCRIPT}`;
}

/** Páginas do site: botão com um balão, que abre o formulário numa janela. */
export function botaoSugestoes(): string {
  return `
<button type="button" class="sug-botao" aria-haspopup="dialog" aria-label="Relatar um problema, sugerir algo ou tirar uma dúvida" title="Problema, sugestão ou dúvida" hidden>${BALAO}</button>
<dialog class="sug sug__janela" aria-labelledby="sug-titulo">
  <button type="button" class="sug__fechar" aria-label="Fechar">&times;</button>${conteudo('site')}
</dialog>${ESTILO_E_SCRIPT}`;
}
