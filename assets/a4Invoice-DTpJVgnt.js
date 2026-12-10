import{t as o,c as $}from"./index-CxY8akxq.js";const a=t=>String(t!=null?t:"").replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]);function y(t,e,i,v){var m;const s=d=>`${o(Number(d||0).toLocaleString("en-US",{maximumFractionDigits:2}))} ${a(v)}`,p=String((i==null?void 0:i.store_name)||"المحل"),b=(p.match(/[A-Za-z0-9\u0621-\u064A]/g)||["H"]).slice(0,2).join("").toUpperCase(),g=e.reduce((d,n)=>d+Number(n.quantity||0),0),h=e.reduce((d,n)=>d+Number(n.total||0),0),l=Math.max(0,Number(t.total||0)-Number(t.paid||0)),x=o(new Date(t.created_at).toLocaleString("en-GB",{dateStyle:"medium",timeStyle:"short"})),r="INV-"+String((m=t.invoice_number)!=null?m:""),u=e.map((d,n)=>`<tr><td class="c">${n+1}</td><td><b>${a(d.product_name)}</b>${d.unit_label?`<div class="s">${a(d.unit_label)}</div>`:""}</td><td class="c">${o(String(d.quantity))}</td><td class="n">${s(d.unit_price)}</td><td class="n"><b>${s(d.total)}</b></td></tr>`).join(""),c=String((i==null?void 0:i.footer_note)||"");return`<html dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><style>
@page{margin:14mm}*{box-sizing:border-box}body{margin:0;font-family:sans-serif;color:#000;font-size:14px}
.hd{text-align:center}.logo{width:70px;height:70px;border:4px solid #000;border-radius:50%;margin:0 auto 8px;font-size:28px;font-weight:700;line-height:62px;direction:ltr}
.nm{font-size:30px;font-weight:700}.sm{font-size:13px;color:#222;margin-top:2px}
.dash{border-top:2px dashed #000;margin:14px 0}
.meta{display:flex;justify-content:space-between;gap:12px}.meta div{flex:1}.meta .k{color:#444;font-size:12px}.meta .v{font-weight:700;font-size:15px}
table{width:100%;border-collapse:collapse}th{border-bottom:2px solid #000;padding:8px 6px;text-align:right;font-size:13px}
td{padding:9px 6px;border-bottom:1px solid #bbb;vertical-align:top}.s{font-size:12px;color:#444}.c{text-align:center}.n{text-align:left;white-space:nowrap;direction:ltr}
.tot{width:46%;margin-right:auto;margin-top:14px}.tot div{display:flex;justify-content:space-between;padding:4px 0}
.big{font-size:22px;font-weight:700;border-top:2px solid #000;margin-top:6px;padding-top:8px!important}
.bc{text-align:center;margin-top:26px}.bc svg{height:60px;width:260px}.ty{text-align:center;font-weight:700;font-size:16px;margin-top:12px}
</style></head><body>
<div class="hd"><div class="logo">${a(b)}</div><div class="nm"><bdi dir="auto">${a(p)}</bdi></div>${i!=null&&i.address?`<div class="sm">${a(i.address)}</div>`:""}${i!=null&&i.phone?`<div class="sm" dir="ltr">${a(i.phone)}</div>`:""}</div>
<div class="dash"></div>
<div class="meta"><div><div class="k">فاتورة رقم</div><div class="v">#${a(t.invoice_number)}</div></div><div><div class="k">التاريخ</div><div class="v">${a(x)}</div></div><div><div class="k">العميل</div><div class="v">${a(t.customer_name||"عميل نقدي")}</div></div></div>
<div class="dash"></div>
<table><thead><tr><th class="c" style="width:36px">#</th><th>الصنف</th><th class="c">الكمية</th><th>السعر</th><th>الإجمالي</th></tr></thead><tbody>${u}</tbody></table>
<div class="tot"><div><span>عدد القطع</span><span>${o(String(g))}</span></div>
${Number(t.discount)>0||Number(t.tax)>0?`<div><span>المجموع</span><span dir="ltr">${s(h)}</span></div>`:""}
${Number(t.discount)>0?`<div><span>الخصم</span><span dir="ltr">- ${s(t.discount)}</span></div>`:""}
${Number(t.tax)>0?`<div><span>الضريبة</span><span dir="ltr">${s(t.tax)}</span></div>`:""}
<div class="big"><span>الإجمالي</span><span dir="ltr">${s(t.total)}</span></div>
<div><span>المدفوع</span><span dir="ltr">${s(t.paid)}</span></div>
${l>0?`<div><b>المتبقي</b><b dir="ltr">${s(l)}</b></div>`:""}</div>
<div class="dash"></div>
<div class="bc">${$(r,{height:60,module:2})}<div class="sm" dir="ltr">${a(r)}</div></div>
${c?`<div class="ty">${a(c)}</div>`:""}<div class="ty">شكراً لزيارتكم</div>
</body></html>`}export{y as buildA4Html};
