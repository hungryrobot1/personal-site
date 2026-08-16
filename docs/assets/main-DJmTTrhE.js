import{s as i,m,P as o,E as p}from"./content-D6JkSm7Q.js";i();m(document.getElementById("theme-toggle"));function r({title:e,meta:c,body:d,dek:l,links:t,href:s}){const a=document.createElement("div");return a.className="card",a.innerHTML=`
    <div class="card__title-row">
      <span class="card__title">${s?`<a href="${s}">${e}</a>`:e}</span>
      <span class="card__meta">${c}</span>
    </div>
    <p class="card__body">${(d||l).trim()}</p>
    ${t?`<div class="card__links">${t.map(n=>`<a href="${n.href}">${n.label}</a>`).join("")}</div>`:""}
  `,a}const g=document.getElementById("project-list");o.forEach(e=>g.appendChild(r(e)));const h=document.getElementById("writing-list");p.forEach(e=>h.appendChild(r({...e,href:`./essay.html?slug=${e.slug}`,links:null})));
