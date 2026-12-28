// Caixa de sugestões e avisos de problema, no fim de todas as páginas.
// É HTML puro (com estilo e script juntos) para servir tanto às páginas do site quanto ao Lab Virtual,
// que é um arquivo à parte e não usa os componentes do site.
import { CONTATO, ENVIO_SUGESTOES } from '../config';

export function caixaSugestoes(): string {
  const ajax = ENVIO_SUGESTOES.replace('formsubmit.co/', 'formsubmit.co/ajax/');
  return `
<section class="sug" aria-labelledby="sug-titulo">
  <div class="sug__in">
    <div>
      <h2 id="sug-titulo">Sugestões e problemas no site</h2>
      <p>Achou um erro ou tem uma ideia? Conte ao PET: isso ajuda a manter o site e o Lab Virtual.</p>
    </div>
    <form class="sug__form" action="${ENVIO_SUGESTOES}" method="POST" data-ajax="${ajax}" data-email="${CONTATO.email}">
      <fieldset>
        <legend>Sobre o quê?</legend>
        <label><input type="radio" name="tipo" value="Sugestão" checked> Sugestão</label>
        <label><input type="radio" name="tipo" value="Problema no site"> Problema no site</label>
      </fieldset>
      <label for="sug-msg">Mensagem</label>
      <textarea id="sug-msg" name="mensagem" rows="4" maxlength="2000" required></textarea>
      <label for="sug-email">Seu e-mail <small>(opcional, se quiser resposta)</small></label>
      <input id="sug-email" type="email" name="email" autocomplete="email">
      <input class="sug__mel" type="text" name="_honey" tabindex="-1" autocomplete="off" aria-hidden="true">
      <input type="hidden" name="_subject" value="Mensagem enviada pelo site do PET Elétrica">
      <input type="hidden" name="_template" value="table">
      <button type="submit">Enviar mensagem</button>
      <p class="sug__aviso" role="status"></p>
    </form>
  </div>
</section>
<style>
.sug{background:#f1f1f6;color:#14122e;border-top:1px solid #cfd0da;padding:40px 20px;font-family:'Archivo Variable',system-ui,'Segoe UI',sans-serif;font-size:15px;line-height:1.55;text-align:left}
.sug__in{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.3fr);gap:28px 56px;max-width:1120px;margin:0 auto}
.sug h2{margin:0 0 10px;font-family:'Source Serif 4 Variable',Georgia,serif;font-size:26px;font-weight:600;line-height:1.2;letter-spacing:normal;text-transform:none;color:#181547}
.sug p{margin:0 0 10px;max-width:46ch}
.sug__form{display:flex;flex-direction:column;align-items:flex-start;gap:8px;min-width:0;margin:0}
.sug fieldset{display:flex;flex-wrap:wrap;gap:4px 20px;margin:0 0 4px;padding:0;border:0}
.sug legend{padding:0;margin-bottom:4px;font-weight:600}
.sug fieldset label{display:inline-flex;align-items:center;gap:7px;min-height:32px;font-weight:400}
.sug label{font-weight:600}
.sug label small{font-size:13px;font-weight:400;color:#4f4e66}
.sug textarea,.sug input[type=email]{box-sizing:border-box;width:100%;padding:10px 12px;border:1px solid #76758c;border-radius:8px;background:#fff;color:#14122e;font:inherit}
.sug textarea{resize:vertical;min-height:96px}
.sug input[type=radio]{width:18px;height:18px;margin:0;accent-color:#181547}
.sug button{min-height:44px;margin-top:6px;padding:0 24px;border:0;border-radius:999px;background:#181547;color:#fff;font:inherit;font-weight:700;cursor:pointer}
.sug button:disabled{opacity:.6;cursor:default}
.sug :focus-visible{outline:3px solid #181547;outline-offset:2px}
.sug__aviso{min-height:1.55em;margin:0;font-weight:600}
.sug__aviso a{color:#181547}
.sug .sug__mel{position:absolute;left:-9999px;width:1px;height:1px}
@media (max-width:760px){.sug{padding:32px 16px}.sug__in{grid-template-columns:minmax(0,1fr)}}
</style>
<script>
(function(){
  var f=document.querySelector('.sug__form'); if (!f) return;
  var aviso=f.querySelector('.sug__aviso'), botao=f.querySelector('button'), campo=f.querySelector('textarea');
  f.addEventListener('submit',function(e){
    e.preventDefault();
    var dados={}; new FormData(f).forEach(function(v,k){ dados[k]=v; });
    if (!dados.mensagem.trim()){ aviso.textContent='Escreva a mensagem antes de enviar.'; campo.focus(); return; }
    dados.pagina=location.href.split('#')[0]+' (tela de '+window.innerWidth+' px)';
    botao.disabled=true; aviso.textContent='Enviando…';
    fetch(f.dataset.ajax,{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify(dados)})
      .then(function(r){ return r.json().then(function(j){ if (!r.ok || String(j.success)==='false') throw new Error(j.message || 'resposta '+r.status); }); })
      .then(function(){ f.reset(); aviso.textContent='Mensagem enviada. Obrigado!'; })
      .catch(function(erro){
        /* o aviso diz o motivo, para quem cuida do site saber o que corrigir */
        var motivo = /activat/i.test(erro.message) ? 'O envio ainda não foi ativado: falta confirmar o e-mail do FormSubmit na caixa do PET.'
          : erro.name==='TypeError' ? 'Não consegui falar com o serviço de envio (internet ou bloqueador de anúncios).'
          : 'O serviço de envio recusou a mensagem.';
        console.warn('Envio de sugestão falhou:', erro.message);
        var a=document.createElement('a');
        a.href='mailto:'+f.dataset.email+'?subject='+encodeURIComponent(dados.tipo+' sobre o site')+'&body='+encodeURIComponent(dados.mensagem+'\\n\\nPágina: '+dados.pagina);
        a.textContent='envie pelo seu e-mail';
        aviso.textContent=motivo+' Sua mensagem continua no campo; se preferir, ';
        aviso.appendChild(a); aviso.appendChild(document.createTextNode('.'));
      })
      .then(function(){ botao.disabled=false; });
  });
})();
</script>`;
}
