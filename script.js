
"use strict";
var $=function(id){return document.getElementById(id)};
var KEY="tousi094_messages";
var PROJECTS=[
{n:"#084",title:"Functional Contact Form",cat:"Web Apps",tech:["JavaScript","Validation","localStorage"],desc:"Validated contact form with a local inbox, search, filters and JSON export. Simulated sending, clearly labelled."},
{n:"#086",title:"Ecommerce Product Page",cat:"Web Apps",tech:["JavaScript","Cart","SVG"],desc:"Product page with SVG gallery, colour/size variants, cart drawer, delivery rules and reviews. Demo store, labelled."},
{n:"#087",title:"Snake Mail Merge",cat:"Tools",tech:["JavaScript","CSV","Automation"],desc:"Template + CSV recipient list becomes personalised letters with preview and download. Fully local."},
{n:"#088",title:"Python Decorator Lab",cat:"Learning",tech:["Python","Education","JavaScript"],desc:"Interactive decorator lessons with simulated execution traces and checked exercises."},
{n:"#089",title:"Blog Capstone",cat:"Web Apps",tech:["JavaScript","CRUD","localStorage"],desc:"Complete local blog: posts CRUD, categories, tags, search, comments and a reading view."},
{n:"#092",title:"AI Resume Screener",cat:"AI Tools",tech:["JavaScript","Rule-based scoring"],desc:"Transparent keyword/skill matching of resumes against a job description, with ranked breakdowns. Rule-based, not ML — labelled."},
{n:"#094",title:"Portfolio",cat:"Web Apps",tech:["HTML","CSS","JavaScript"],desc:"This portfolio: filterable project grid, skills, and a validated local contact demo."},
{n:"#096",title:"Rain Notifier",cat:"Tools",tech:["JavaScript","Rules","Notifications"],desc:"Simulated forecast with threshold rules and a notification log. Simulated data, labelled."},
{n:"#098",title:"Sentiment Analyzer",cat:"AI Tools",tech:["JavaScript","NLP lexicon","Charts"],desc:"Real lexicon-based sentiment scoring with negation handling, per-word breakdown and batch mode."},
{n:"#099",title:"Computer Vision Lab",cat:"AI Tools",tech:["Canvas","Image processing"],desc:"Local image filters — grayscale, edge detection, blur, threshold — plus histogram. No ML claims."}];
var SKILLS=[["JavaScript / HTML / CSS",88],["Python",85],["React",78],["Node.js & APIs",74],["AI chatbots & automation",80],["SQL & databases",70],["UI design",72],["Git & deployment",68]];
var filter="All";
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function cats(){var c=["All"];PROJECTS.forEach(function(p){if(c.indexOf(p.cat)<0)c.push(p.cat)});return c}
function renderFilters(){
 $("filters").innerHTML=cats().map(function(c){return '<button data-f="'+c+'" class="'+(c===filter?"on":"")+'">'+c+"</button>"}).join("");
 Array.prototype.forEach.call(document.querySelectorAll("[data-f]"),function(b){b.onclick=function(){filter=b.getAttribute("data-f");renderProjects()}});
}
function visibleProjects(){
 var q=$("search").value.toLowerCase();
 return PROJECTS.filter(function(p){
  return(filter==="All"||p.cat===filter)&&(!q||(p.title+" "+p.cat+" "+p.tech.join(" ")+" "+p.desc).toLowerCase().indexOf(q)>-1);
 });
}
function renderProjects(){
 renderFilters();
 var list=visibleProjects();
 if(!list.length){$("grid").innerHTML='<div class="empty">No projects match that filter/search. Try another category or clear the search.</div>';return}
 $("grid").innerHTML=list.map(function(p){
  return '<article class="card"><div class="num">'+p.n+" · "+esc(p.cat)+"</div><h3>"+esc(p.title)+"</h3><p>"+esc(p.desc)+"</p>"+
  p.tech.map(function(t){return '<span class="chip">'+esc(t)+"</span>"}).join("")+
  '<div><button class="btn alt" data-detail="'+p.n+'">Details</button></div></article>';
 }).join("");
 Array.prototype.forEach.call(document.querySelectorAll("[data-detail]"),function(b){b.onclick=function(){
  var p=PROJECTS.filter(function(x){return x.n===b.getAttribute("data-detail")})[0];
  $("modalBox").innerHTML='<div class="num" style="color:#f2b33d;font-weight:800">'+p.n+" · "+esc(p.cat)+"</div><h3>"+esc(p.title)+"</h3><p>"+esc(p.desc)+"</p>"+
  p.tech.map(function(t){return '<span class="chip">'+esc(t)+"</span>"}).join("")+
  '<p style="color:#8a968d">Part of the TOUSI 152-project series — single self-contained offline build.</p>'+
  '<button class="btn" id="closeModal">Close</button>';
  $("modal").classList.add("open");
  $("closeModal").onclick=function(){$("modal").classList.remove("open")};
 }});
}
$("search").addEventListener("input",renderProjects);
$("modal").addEventListener("click",function(e){if(e.target===$("modal"))$("modal").classList.remove("open")});
$("skillList").innerHTML=SKILLS.map(function(s){
 return '<div class="skill"><div style="display:flex;justify-content:space-between"><span>'+esc(s[0])+"</span><span>"+s[1]+'%</span></div><div class="bar"><i style="width:'+s[1]+'%"></i></div></div>';
}).join("");
$("cForm").addEventListener("submit",function(ev){
 ev.preventDefault();
 var name=$("cName").value.trim(),email=$("cEmail").value.trim(),msg=$("cMsg").value.trim(),errs=[];
 if(name.length<2)errs.push("Enter your name.");
 if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email))errs.push("Enter a valid email.");
 if(msg.length<20)errs.push("Message must be at least 20 characters.");
 if(errs.length){$("cErr").textContent=errs.join(" ");$("cStatus").textContent="";return}
 $("cErr").textContent="";
 var msgs=[];try{msgs=JSON.parse(localStorage.getItem(KEY))||[]}catch(e){}
 msgs.push({name:name,email:email,message:msg,at:new Date().toISOString(),demo:true});
 localStorage.setItem(KEY,JSON.stringify(msgs));
 $("cStatus").textContent="Demo only: message saved in this browser ("+msgs.length+" saved). For a real enquiry, email mohammadtofo2301@gmail.com.";
 $("cForm").reset();
});
renderProjects();
window.__tousi094={PROJECTS:PROJECTS,visibleProjects:visibleProjects};
