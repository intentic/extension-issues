var IntenticIssues=(function(u){Object.defineProperty(u,Symbol.toStringTag,{value:"Module"});var q=new Map([["&","&amp;"],["<","&lt;"],[">","&gt;"],['"',"&quot;"],["'","&#39;"]]),h=e=>e.replace(/[&<>"']/g,t=>q.get(t)??t),F=e=>e instanceof Error?e.message:String(e),m=(e,t)=>{const r=new Uint8Array(t);let n=0;for(const o of e)r.set(o,n),n+=o.byteLength;return r},G=async(e,t,r={})=>{if(e.body===null)return{bytes:new Uint8Array,truncated:!1};const n=r.timeoutMs===void 0?1/0:Date.now()+r.timeoutMs,o=e.body.getReader(),d=[];let a=0;const l=async c=>(await o.cancel().catch(()=>{}),{bytes:c,truncated:!0});for(;;){if(Date.now()>n)return await l(m(d,a));const{done:c,value:i}=await o.read();if(c)return{bytes:m(d,a),truncated:!1};if(a+i.byteLength>t)return d.push(i.subarray(0,t-a)),await l(m(d,t));d.push(i),a+=i.byteLength}},Y=async(e,t,r={})=>{const{bytes:n,truncated:o}=await G(e,t,r);return{text:new TextDecoder().decode(n),truncated:o}},Ne=3e4,T=300,f=class extends Error{kind;url;status;body;constructor(e,t,r,n,o,d){super(e,d),this.kind=t,this.url=r,this.status=n,this.body=o,this.name="FetchJsonError"}},X=(e,t)=>{const r=new Headers(e.headers),n={headers:r,signal:t};return e.method!==void 0&&(n.method=e.method),e.json!==void 0?(r.has("content-type")||r.set("content-type","application/json"),n.body=JSON.stringify(e.json)):e.body!==void 0&&(n.body=e.body),r.has("accept")||r.set("accept","application/json"),n},w=(e,t=T)=>{const r=e.replaceAll(/\s+/g," ").trim();return r.length<=t?r:`${r.slice(0,t)}…`},V=(e,t,r,n,o,d)=>n.aborted?new f(`${t} timed out after ${d}ms`,"timeout",r,void 0,void 0,{cause:e}):o?.aborted===!0?new f(`${t} was aborted`,"aborted",r,void 0,void 0,{cause:e}):new f(`${t} could not be reached: ${F(e)}`,"transport",r,void 0,void 0,{cause:e}),K=async(e,t={})=>{const r=String(e),n=t.label??`${t.method??"GET"} ${r}`,o=t.timeoutMs??3e4,d=AbortSignal.timeout(o),a=t.signal===void 0?d:AbortSignal.any([t.signal,d]),l=t.fetch??fetch;let c,i;try{c=await l(r,X(t,a)),i=c.ok||(t.accept??[]).includes(c.status)?await c.text():(await Y(c,T*4)).text}catch(s){throw V(s instanceof Error?s:new Error(String(s)),n,r,d,t.signal,o)}if(!c.ok&&!(t.accept??[]).includes(c.status)){const s=w(i);throw new f(`${n} failed (HTTP ${c.status})${s===""?"":`: ${s}`}`,"status",r,c.status,s)}if(i.trim()==="")return{status:c.status,headers:c.headers,json:void 0};try{return{status:c.status,headers:c.headers,json:JSON.parse(i)}}catch(s){if(!c.ok)return{status:c.status,headers:c.headers,json:void 0};throw new f(`${n} answered something that is not JSON (HTTP ${c.status}): ${w(i)}`,"parse",r,c.status,w(i),{cause:s})}},Z=async(e,t={})=>(await K(e,t)).json,Q=class extends Error{status;constructor(e,t){super(e),this.status=t,this.name="EmbedError"}},A=async e=>{const t=await e.json().catch(()=>{});return new Q(typeof t?.error=="string"?t.error:`request failed (${e.status})`,e.status)},L=async e=>{try{return await Z(e,{label:"The server"})}catch(t){throw t instanceof f&&t.kind==="status"&&t.status!==void 0?await A(new Response(t.body??"",{status:t.status})):t}},ee=512,te=(e,t)=>{let r=0;for(const n of e){if(n!==0)return r+Math.clz32(n)-24;if(r+=8,r>=t)return r}return r},re=async(e,t,r)=>{if(crypto.subtle===void 0)throw new Error(t);const n=new TextEncoder;for(let o=0;;o+=1){const d=new Uint8Array(await crypto.subtle.digest("SHA-256",n.encode(`${e.salt}:${o}`)));if(te(d,e.difficulty)>=e.difficulty)return`${e.salt}:${o}`;o%ee===511&&(r?.(o+1),await new Promise(a=>setTimeout(a,0)))}},ne=e=>{try{return window.localStorage.getItem(e)??void 0}catch{return}},oe=(e,t)=>{try{window.localStorage.setItem(e,t)}catch{}},ae=e=>{const t=ne(e);if(t!==void 0&&t!=="")return t;const r=crypto.randomUUID();return oe(e,r),r},R=e=>document.currentScript??document.querySelector(`script[src*="${e}"]`),se=e=>{const t=e.dataset.automation;if(!(t===void 0||t===""))return{automationId:t,base:(e.dataset.base??new URL(e.src,window.location.href).origin).replace(/\/$/,"")}},ie="#e47100",y=e=>{const t=/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(e.trim())?.[1];if(t===void 0)return;const r=t.length===3?[...t].map(o=>o+o).join(""):t,n=o=>Number.parseInt(r.slice(o,o+2),16);return[n(0),n(2),n(4)]},E=e=>{const t=e/255;return t<=.03928?t/12.92:((t+.055)/1.055)**2.4},x=e=>{const[t,r,n]=y(e)??[0,0,0];return .2126*E(t)+.7152*E(r)+.0722*E(n)},O=(e,t)=>(Math.max(e,t)+.05)/(Math.min(e,t)+.05),ce=(e,t)=>{const r=x(e);return O(r,x(t))>=O(r,x("#ffffff"))?t:"#ffffff"},C=/\s+/gu,de=/[\p{Cc}\p{Cf}]/gu,M=(e,t)=>{const r=e.charCodeAt(t-1);return e.slice(0,r>=55296&&r<=56319?t-1:t)},le=(e,t=Number.POSITIVE_INFINITY,r={})=>{const n=e.replaceAll(C," ").replaceAll(de,"").replaceAll(C," ").trim();if(n.length<=t)return n;const o=r.ellipsis===!1?"":r.ellipsis??"…";return o.length>=t?M(n,Math.max(0,t)):`${M(n,t-o.length).trimEnd()}${o}`},ue=40,fe=300,pe=e=>{if(typeof e=="string")return e;if(e instanceof Error)return`${e.name}: ${e.message}`;try{return JSON.stringify(e)??String(e)}catch{return typeof e}},he=()=>{const e=[],t=[],r=(a,l)=>{e.push({at:Date.now(),kind:a,message:le(l,fe)}),e.length>ue&&e.shift()};for(const a of["warn","error"]){const l=console[a];console[a]=(...c)=>{r(`console.${a}`,c.map(pe).join(" ")),l.apply(console,c)},t.push(()=>{console[a]=l})}const n=window.fetch;typeof n=="function"&&(window.fetch=(async(a,l)=>{const c=l?.method??(a instanceof Request?a.method:"GET"),i=a instanceof Request?a.url:String(a);try{const s=await n(a,l);return s.ok||r("fetch",`${c} ${j(i)} → ${s.status}`),s}catch(s){throw r("fetch",`${c} ${j(i)} → ${s instanceof Error?s.message:"network error"}`),s}}),t.push(()=>{window.fetch=n}));const o=()=>r("navigation",location.pathname+location.search);window.addEventListener("popstate",o),t.push(()=>window.removeEventListener("popstate",o));for(const a of["pushState","replaceState"]){const l=history[a];history[a]=function(...i){const s=l.apply(this,i);return r("navigation",location.pathname+location.search),s},t.push(()=>{history[a]=l})}const d=a=>{const l=a.target;l instanceof Element&&r("click",ge(l))};return window.addEventListener("click",d,{capture:!0}),t.push(()=>window.removeEventListener("click",d,{capture:!0})),{add:r,all:()=>[...e],detach:()=>{for(const a of t.toReversed())a();t.length=0}}},j=e=>{try{return new URL(e,location.href).pathname}catch{return e}},be=40,ge=e=>{const t=e.tagName.toLowerCase(),r=e.id===""?"":`#${e.id}`,n=(e.getAttribute("aria-label")??e.getAttribute("name")??"").trim();return`${t}${r}${n===""?"":` "${n.slice(0,be)}"`}`},$=e=>e==null,ve=e=>$(e.error)&&e.target instanceof Element,k=(e,t="crash")=>{if(e instanceof Error)return{kind:t,message:`${e.name}: ${e.message}`,...typeof e.stack=="string"?{stack:e.stack}:{}};if(typeof e=="string")return{kind:t,message:e};if($(e))return{kind:t,message:`Non-error thrown (${String(e)})`};try{return{kind:t,message:JSON.stringify(e)??String(e)}}catch{return{kind:t,message:`Non-error thrown (${typeof e})`}}},me=e=>{const t=n=>{ve(n)||e($(n.error)?{kind:"crash",message:n.message||"Script error."}:k(n.error))},r=n=>e(k(n.reason));return window.addEventListener("error",t,{capture:!0}),window.addEventListener("unhandledrejection",r),{detach:()=>{window.removeEventListener("error",t,{capture:!0}),window.removeEventListener("unhandledrejection",r)}}},N="door/intentic.issues",we="x-intentic-pow",ye="x-intentic-pow-caller",D=({base:e,automationId:t},r)=>`${e}/${N}/${encodeURIComponent(t)}/${r}`,Ee=e=>L(D(e,"config")),xe=(e,t)=>L(`${e.base}/${N}/~challenge?caller=${encodeURIComponent(t)}`),$e=async(e,t,r={})=>{const n=new URL(D(e,r.proof===void 0?"report":"written"));r.key!==void 0&&n.searchParams.set("key",r.key);const o=new Headers({"content-type":"application/json"});r.proof!==void 0&&(o.set(we,r.proof),o.set(ye,t.clientId));const d=await fetch(n,{method:"POST",headers:o,body:JSON.stringify(t),keepalive:!0});if(!d.ok)throw await A(d);return await d.json()},_=class extends Error{},ke=5,Se=30,S=6e4,Ie=()=>{const e=new Map;let t={since:0,count:0};return r=>{if(r.kind==="report")return!1;const n=Date.now();if(n-t.since>=S&&(t={since:n,count:0}),t.count>=Se)return!0;const o=`${r.kind}
${r.message}`,d=e.get(o);if(d!==void 0&&n-d.since<S){if(d.count>=ke)return!0;d.count+=1}else{for(const[a,l]of e)n-l.since>=S&&e.delete(a);e.set(o,{since:n,count:1})}return t.count+=1,!1}},Te=async e=>{const t={base:e.base.replace(/\/$/,""),automationId:e.automationId},r=await Ee(t),n=ae(`intentic.issues.${e.automationId}.client`),o=he(),d=Ie(),a=i=>i.catch(s=>{throw s instanceof TypeError?new _:s}),l=async i=>{if(!d(i))try{const s=e.beforeSend===void 0?i:e.beforeSend(i);if(s===null)return;const p={report:Ae(s,e,o),clientId:n},je=s.kind==="report"&&r.antiBot==="pow"?await re(await a(xe(t,n)),"This page must be served over HTTPS to send a report."):void 0;return(await a($e(t,p,{key:e.key,proof:je}))).id}catch(s){s instanceof _||console.warn("[intentic] the bug reporter dropped a report:",s);return}},c=e.captureCrashes??r.captureCrashes?me(i=>{l(i)}):void 0;return{captureException:(i,s)=>l({...k(i),...s===void 0?{}:{context:s}}),report:({description:i,email:s,name:p})=>l({kind:"report",message:i.split(`
`)[0]?.slice(0,200)||"A problem was reported",description:i,...s!==void 0||p!==void 0?{reporter:{...s===void 0?{}:{email:s},...p===void 0?{}:{name:p}}}:{}}),detect:(i,s)=>l({kind:"detection",message:i,...s===void 0?{}:{context:s}}),breadcrumb:o.add,config:r,stop:()=>{c?.detach(),o.detach()}}},Ae=(e,t,r)=>{const n=r.all();return{...e,url:e.url??location.href,...t.release!==void 0?{release:t.release}:{},userAgent:navigator.userAgent,...t.context!==void 0||e.context!==void 0?{context:{...t.context,...e.context}}:{},...n.length>0?{breadcrumbs:n}:{}}},H="#111827",Le=e=>{const t=y(e)===void 0?ie:e,[r,n,o]=y(t)??[0,0,0];return`
:host {
    all: initial;
    font-family: ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
    line-height: 1.5;
    color: ${H};
}
/* The app's 6px bar (ui/styles/base.css) in this dialog's own greys: base.css cannot reach across the shadow boundary. */
*, *::before, *::after { scrollbar-width: thin; scrollbar-color: #d1d5db transparent; }
::-webkit-scrollbar { width: 6px; height: 6px; }
::-webkit-scrollbar-thumb { background: #d1d5db; border-radius: 9999px; }
.backdrop {
    position: fixed;
    inset: 0;
    z-index: 2147483000;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 16px;
    background: rgba(15, 23, 42, 0.45);
}
.panel {
    width: min(420px, 100%);
    max-height: min(560px, 100%);
    overflow: auto;
    background: #ffffff;
    border-radius: 14px;
    box-shadow: 0 24px 60px rgba(15, 23, 42, 0.28);
    padding: 20px;
    box-sizing: border-box;
}
h2 {
    margin: 0 0 4px;
    font-size: 17px;
    font-weight: 650;
}
p.prompt {
    margin: 0 0 14px;
    font-size: 14px;
    color: #4b5563;
}
label {
    display: block;
    font-size: 12px;
    font-weight: 600;
    color: #4b5563;
    margin: 0 0 4px;
}
textarea, input {
    width: 100%;
    box-sizing: border-box;
    font: inherit;
    font-size: 14px;
    color: inherit;
    background: #ffffff;
    border: 1px solid #d1d5db;
    border-radius: 8px;
    padding: 9px 10px;
    margin: 0 0 12px;
}
textarea { min-height: 104px; resize: vertical; }
textarea:focus-visible, input:focus-visible {
    outline: none;
    border-color: ${t};
    box-shadow: 0 0 0 3px rgba(${r}, ${n}, ${o}, 0.22);
}
.actions { display: flex; gap: 8px; justify-content: flex-end; align-items: center; }
button {
    font: inherit;
    font-size: 14px;
    font-weight: 600;
    border-radius: 8px;
    padding: 8px 14px;
    border: 1px solid transparent;
    cursor: pointer;
}
button.send { background: ${t}; color: ${ce(t,H)}; }
button.send:hover:not(:disabled) { filter: brightness(0.94); }
button.send:disabled { opacity: 0.6; cursor: default; }
button.cancel { background: transparent; color: #4b5563; }
button.cancel:hover { background: #f3f4f6; }
.status { font-size: 13px; color: #6b7280; margin-right: auto; }
.done { font-size: 14px; margin: 0; }
/* The one concession to the host page: a site in dark mode should not get a white rectangle. */
@media (prefers-color-scheme: dark) {
    :host { color: #e5e7eb; }
    .panel { background: #111827; box-shadow: 0 24px 60px rgba(0, 0, 0, 0.55); }
    p.prompt, label, .status { color: #9ca3af; }
    textarea, input { background: #1f2937; border-color: #374151; color: #e5e7eb; }
    button.cancel { color: #9ca3af; }
    button.cancel:hover { background: #1f2937; }
    *, *::before, *::after { scrollbar-color: #374151 transparent; }
    ::-webkit-scrollbar-thumb { background: #374151; }
}
@media (prefers-reduced-motion: no-preference) {
    .panel { animation: rise 140ms ease-out; }
}
@keyframes rise {
    from { transform: translateY(8px); opacity: 0; }
    to { transform: none; opacity: 1; }
}
`},b="intentic-issue-dialog",Re=class extends HTMLElement{#n;#t;constructor(){super(),this.#t=this.attachShadow({mode:"open"})}open(e){this.#n=e,this.#o()}#r(){this.remove()}#o(){const e=this.#n;if(e===void 0)return;const{title:t,prompt:r,askEmail:n,accent:o}=e.config;this.#t.innerHTML=`
            <style>${Le(o)}</style>
            <div class="backdrop" part="backdrop">
                <div class="panel" role="dialog" aria-modal="true" aria-label="${h(t)}">
                    <h2>${h(t)}</h2>
                    <p class="prompt">${h(r)}</p>
                    <label for="what">What happened</label>
                    <textarea id="what" placeholder="It did this when I…"></textarea>
                    ${n?'<label for="email">Your email (optional)</label><input id="email" type="email" autocomplete="email" />':""}
                    <div class="actions">
                        <span class="status" role="status"></span>
                        <button type="button" class="cancel">Cancel</button>
                        <button type="button" class="send">Send</button>
                    </div>
                </div>
            </div>`;const d=this.#e("#what"),a=this.#e("#email"),l=this.#e(".status"),c=this.#e(".send");this.#e(".cancel")?.addEventListener("click",()=>this.#r()),this.addEventListener("keydown",i=>{i.key==="Escape"&&this.#r()}),d?.focus(),c?.addEventListener("click",()=>{const i=d?.value.trim()??"";if(i===""){d?.focus();return}c.disabled=!0,l!=null&&(l.textContent=e.config.antiBot==="pow"?"Checking…":"Sending…"),e.report({description:i,...a?.value.trim()?{email:a.value.trim()}:{}}).then(()=>this.#a(e.config.thanks))})}#a(e){const t=this.#t.querySelector(".panel");t!==null&&(t.innerHTML=`<p class="done">${h(e)}</p>`),setTimeout(()=>this.#r(),2200)}#e(e){return this.#t.querySelector(e)??void 0}},Oe=e=>{customElements.get(b)===void 0&&customElements.define(b,Re);const t=document.querySelector(b);if(t!==null){t.focus();return}const r=document.createElement(b);r.tabIndex=-1,document.body.append(r),r.open(e)},g,Ce=async e=>{try{return await Te(e)}catch(t){throw g=void 0,t}},I=e=>(g??=Ce(e),g),v=async()=>g?.catch(()=>{}),P=async()=>{const e=await v();e!==void 0&&Oe(e)},U=async(e,t)=>(await v())?.captureException(e,t),z=async e=>(await v())?.report(e),J=async(e,t)=>{(await v())?.breadcrumb(e,t)},Me=e=>{const t=se(e);if(t===void 0){console.error('[intentic] the bug reporter embed needs data-automation="<intake id>"');return}I({...t,...e.dataset.release===void 0?{}:{release:e.dataset.release},...e.dataset.key===void 0?{}:{key:e.dataset.key}}).catch(r=>{console.error("[intentic] the bug reporter could not start:",r)})},B=window;B.Intentic={...B.Intentic,init:I,openReportDialog:P,captureException:U,report:z,breadcrumb:J};var W=R("/door/intentic.issues/sdk.js")??R("/intake/sdk.js");return W!==null&&Me(W),u.breadcrumb=J,u.captureException=U,u.init=I,u.openReportDialog=P,u.report=z,u})({});
