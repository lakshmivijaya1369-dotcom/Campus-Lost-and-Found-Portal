const API = "/api";
let token = localStorage.getItem("campusToken") || "";
let currentUser = null;
const $ = (s) => document.querySelector(s);
const toast = (message) => { const el=$("#toast"); el.textContent=message; el.classList.add("show"); setTimeout(()=>el.classList.remove("show"),3200); };
async function request(path, options={}) {
  const headers = { ...(options.headers||{}) };
  if (token) headers.Authorization = `Bearer ${token}`;
  if (!(options.body instanceof FormData) && options.body) headers["Content-Type"]="application/json";
  const response = await fetch(API+path,{...options,headers});
  const data = await response.json().catch(()=>({message:"Unexpected server response"}));
  if(!response.ok) throw new Error(data.message || "Request failed");
  return data;
}
function escapeHTML(value=""){return String(value).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function syncNav(){ $("#loginOpen").classList.toggle("hidden",!!currentUser);$("#registerOpen").classList.toggle("hidden",!!currentUser);$("#logoutBtn").classList.toggle("hidden",!currentUser); }
async function loadItems(){
  const params=new URLSearchParams();
  if($("#searchInput").value)params.set("q",$("#searchInput").value);
  if($("#categoryFilter").value)params.set("category",$("#categoryFilter").value);
  if($("#typeFilter").value)params.set("type",$("#typeFilter").value);
  params.set("sort",$("#sortFilter").value);
  try{
    const {items,total}=await request("/items?"+params.toString());
    $("#totalItems").textContent=total;
    $("#lostItems").textContent=items.filter(x=>x.type==="lost").length;
    $("#foundItems").textContent=items.filter(x=>x.type==="found").length;
    $("#itemGrid").innerHTML=items.length?items.map(item=>`<article class="item-card"><div class="item-image">${item.imageUrl?`<img src="${escapeHTML(item.imageUrl)}" alt="${escapeHTML(item.title)}">`:"⌕"}</div><div class="item-body"><div class="item-meta"><span>${escapeHTML(item.category)}</span><span class="pill ${item.type}">${item.type}</span></div><h3>${escapeHTML(item.title)}</h3><p>${escapeHTML(item.description)}</p><div class="item-location">⌖ ${escapeHTML(item.location)} · ${new Date(item.date).toLocaleDateString()}</div><button class="btn btn-light" onclick="openClaim('${item._id}')">This might be mine</button></div></article>`).join(""):'<div class="empty-list">No matching items. Try a different search.</div>';
  }catch(e){$("#itemGrid").innerHTML=`<p>${escapeHTML(e.message)}</p>`;}
}
async function loadMe(){if(!token){currentUser=null;syncNav();return;}try{const d=await request("/auth/me");currentUser=d.user;}catch{token="";localStorage.removeItem("campusToken");currentUser=null;}syncNav();}
function openAuth(mode){$("#authModal").classList.remove("hidden");setAuthMode(mode);}
function setAuthMode(mode){const register=mode==="register";$("#authTitle").textContent=register?"Create account":"Welcome back";$("#nameWrap").classList.toggle("hidden",!register);$("#nameWrap input").required=register;$("#authForm").dataset.mode=mode;$("#authSwitch").innerHTML=register?'Already registered? <a href="#" id="switchAuth">Login</a>':'New here? <a href="#" id="switchAuth">Create an account</a>';$("#switchAuth").onclick=e=>{e.preventDefault();setAuthMode(register?"login":"register");};}
$("#loginOpen").onclick=()=>openAuth("login");$("#registerOpen").onclick=()=>openAuth("register");
document.querySelectorAll("[data-close]").forEach(b=>b.onclick=()=>$("#"+b.dataset.close).classList.add("hidden"));
$("#authForm").onsubmit=async e=>{e.preventDefault();const f=new FormData(e.target);const mode=e.target.dataset.mode;const body=Object.fromEntries(f.entries());try{const d=await request("/auth/"+(mode==="register"?"register":"login"),{method:"POST",body:JSON.stringify(body)});token=d.token;localStorage.setItem("campusToken",token);currentUser=d.user;syncNav();$("#authModal").classList.add("hidden");toast("Welcome, "+currentUser.name);await loadDashboard();}catch(err){toast(err.message);}};
$("#logoutBtn").onclick=async()=>{try{await request("/auth/logout",{method:"POST"});}catch{}token="";currentUser=null;localStorage.removeItem("campusToken");syncNav();$("#dashboardContent").innerHTML='<div class="empty-state">Log in to see your personal dashboard.</div>';$("#adminPanel").classList.add("hidden");toast("Logged out");};
$("#reportOpen").onclick=()=>{if(!currentUser){openAuth("login");toast("Please log in before reporting an item");}else $("#report").scrollIntoView({behavior:"smooth"});};
$("#itemForm").onsubmit=async e=>{e.preventDefault();if(!currentUser){openAuth("login");return;}const body=Object.fromEntries(new FormData(e.target).entries());try{await request("/items",{method:"POST",body:JSON.stringify(body)});e.target.reset();toast("Your item report has been published");await loadItems();await loadDashboard();}catch(err){toast(err.message);}};
$("#searchBtn").onclick=loadItems;$("#sortFilter").onchange=loadItems;$("#categoryFilter").onchange=loadItems;$("#typeFilter").onchange=loadItems;$("#searchInput").addEventListener("keydown",e=>{if(e.key==="Enter")loadItems();});
window.openClaim=(id)=>{if(!currentUser){openAuth("login");toast("Please log in to submit a claim");return;}$("#claimModal").classList.remove("hidden");$("#claimForm").elements.itemId.value=id;};
$("#claimForm").onsubmit=async e=>{e.preventDefault();const f=new FormData(e.target);try{await request("/claims",{method:"POST",body:JSON.stringify({itemId:f.get("itemId"),message:f.get("message"),proof:f.get("proof")})});$("#claimModal").classList.add("hidden");e.target.reset();toast("Claim submitted successfully");await loadDashboard();}catch(err){toast(err.message);}};
async function loadDashboard(){
 if(!currentUser){$("#dashboardContent").innerHTML='<div class="empty-state">Log in to see your personal dashboard.</div>';return;}
 try{
  const [items,claims]=await Promise.all([request("/items/mine"),request("/claims/mine")]);
  $("#dashboardContent").innerHTML=`<div class="dashboard-card"><h3>My reports (${items.items.length})</h3>${items.items.map(i=>`<p><b>${escapeHTML(i.title)}</b> · ${i.type} · ${i.status}</p>`).join("")||"<p>No reports yet.</p>"}</div><div class="dashboard-card"><h3>My claims (${claims.claims.length})</h3>${claims.claims.map(c=>`<p><b>${escapeHTML(c.item?.title||"Removed item")}</b> · ${c.status}</p>`).join("")||"<p>No claims yet.</p>"}</div>`;
  if(currentUser.role==="admin"){await loadAdmin();}
 }catch(e){toast(e.message);}
}
async function loadAdmin(){
 $("#adminPanel").classList.remove("hidden");
 try{
  const [s,c]=await Promise.all([request("/admin/stats"),request("/admin/claims")]);
  $("#adminStats").innerHTML=Object.entries(s.stats).map(([k,v])=>`<div><strong>${v}</strong><span>${k.replace(/[A-Z]/g," $&")}</span></div>`).join("");
  $("#adminClaims").innerHTML=c.claims.map(cl=>`<div class="claim-row"><div><b>${escapeHTML(cl.item?.title||"Item")}</b><p>${escapeHTML(cl.claimant?.name||"Student")} · ${cl.status}</p><p>${escapeHTML(cl.message)}</p></div>${cl.status==="pending"?`<div><button class="btn btn-primary" onclick="reviewClaim('${cl._id}','approved')">Approve</button> <button class="btn btn-light" onclick="reviewClaim('${cl._id}','rejected')">Reject</button></div>`:""}</div>`).join("")||"<p>No claims.</p>";
 }catch(e){toast(e.message);}
}
window.reviewClaim=async(id,status)=>{try{await request(`/claims/${id}/review`,{method:"PATCH",body:JSON.stringify({status})});toast("Claim "+status);await loadDashboard();}catch(e){toast(e.message);}};
$("#refreshDashboard").onclick=loadDashboard;
(async()=>{await loadMe();await loadItems();await loadDashboard();})();
