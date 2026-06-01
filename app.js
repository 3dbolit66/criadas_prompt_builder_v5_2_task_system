
const D=window.APP_DATA; const $=id=>document.getElementById(id);
let state={character:D.characters[0].id,secondaryCharacter:"none",relationship:"none",identityMode:"database",uniformType:"work",apronType:"",fabric:"",color:"",uniformPiping:"white piping",stockings:"nude sunkissed semi-transparent stockings",uniformCondition:"normal daily use uniform",hairstyle:"none",location:"grand living room",activity:"",workTask:"",taskProp:"",moment:"",light:"early morning light",pets:"none",pose:"standing upright",gaze:"looking down",hands:"natural hands",orientation:"three-quarter right",emotion:"neutral professional",shot:"medium shot",format:"portrait 3:4",composition:"right third",camera:"eye level",photoStyle:"documentary realism",visualTreatment:"natural color",domesticRealism:"very realistic",residenceState:"active workday",textOverlay:"none",customOverlayText:""};
function opt(v,l){let o=document.createElement("option");o.value=v;o.textContent=l;return o}
function fill(id,arr,val=state[id]){let s=$(id); if(!s)return; s.innerHTML=""; arr.forEach(x=>s.appendChild(opt(x.value,x.label))); if([...s.options].some(o=>o.value===val))s.value=val; else if(s.options.length)s.selectedIndex=0; state[id]=s.value}
function label(v){return D.valueLabels[v]||v}
function char(id=state.character){return D.characters.find(c=>c.id===id)||D.characters[0]}
function sec(){return state.secondaryCharacter==="none"?null:char(state.secondaryCharacter)}
function taskInfo(){return D.taskSystem[state.location] || {tasks:[],props:[],interaction:{}}}
function workTaskPrompt(){let ti=taskInfo();let base=(ti.interaction&&ti.interaction[state.workTask])?ti.interaction[state.workTask]:state.workTask;return base + (state.taskProp?"; main object/tool: "+state.taskProp+".":"");}

function uni(){return D.uniforms[state.uniformType]}
function fabric(){return uni().fabrics.find(f=>f.value===state.fabric)||uni().fabrics[0]}
function findPrompt(arr,value){let x=arr.find(a=>a.value===value);return x?x.prompt:"";}
function style(){let x=D.photoStyles.find(a=>a.value===state.photoStyle);return x?x.prompt:"documentary realism"}
function treatment(){let x=D.visualTreatments.find(a=>a.value===state.visualTreatment);return x?x.prompt:"natural color"}
function uniformConditionPrompt(){return findPrompt(D.uniformConditions,state.uniformCondition)}
function domesticRealismPrompt(){return findPrompt(D.domesticRealism,state.domesticRealism)}
function residenceStatePrompt(){return findPrompt(D.residenceStates,state.residenceState)}
function textOverlayPrompt(){let p=findPrompt(D.textOverlays,state.textOverlay); if(state.textOverlay==="custom" && state.customOverlayText) return "Text overlay: " + state.customOverlayText; return p;}
function isIllustration(){return state.photoStyle.includes("illustration") || state.photoStyle.includes("Ilustración")}
function initChars(){let g=$("characterGrid");g.innerHTML="";let last="";D.characters.forEach(c=>{if(c.grupo!==last){let d=document.createElement("div");d.className="group-label";d.textContent=c.grupo||"Personajes";g.appendChild(d);last=c.grupo}let b=document.createElement("button");b.type="button";b.className="char";b.dataset.id=c.id;b.innerHTML=`<img src="${c.imagen}"><span>${c.nombre}<br>${c.edad}</span>`;b.onclick=()=>{state.character=c.id;updateChar();build()};g.appendChild(b)})}
function updateChar(){document.querySelectorAll(".char").forEach(b=>b.classList.toggle("active",b.dataset.id===state.character));let c=char();$("selectedImg").src=c.imagen;$("selectedName").textContent=`${c.nombre} (${c.edad})`;$("selectedProfile").textContent=c.perfil;$("modalImg").src=c.imagen;$("modalTitle").textContent=`Referencia: ${c.nombre}`}
function updateUniform(){fill("apronType",uni().aprons,state.apronType);fill("fabric",uni().fabrics,state.fabric);fill("color",uni().colors,state.color)}
function updateScene(){
 let sd=D.sceneData[state.location]||D.sceneData[D.locations[0].value];
 let ti=taskInfo();
 fill("activity",sd.activities.map(v=>({value:v,label:label(v)})),state.activity);
 fill("workTask",ti.tasks,"value","label",state.workTask);
 fill("taskProp",ti.props,"value","label",state.taskProp);
 fill("moment",sd.moments.map(v=>({value:v,label:label(v)})),state.moment);
 fill("pose",D.allPoses,state.pose);
 fill("gaze",D.allGazes,state.gaze);
 fill("hands",D.hands,state.hands);
}
function applyTaskDefaults(){
 let a=(state.workTask||"").toLowerCase();
 if(a.includes("book")||a.includes("shelves")||a.includes("inventory")){state.pose="reaching high shelf";state.gaze="looking at task";state.hands="holding clipboard";}
 if(a.includes("teacups")||a.includes("tray")||a.includes("tea")||a.includes("breakfast")||a.includes("serve")){state.pose="standing holding a tray";state.gaze="looking at tray";state.hands="holding tray";}
 if(a.includes("compost")||a.includes("organic waste")){state.pose="bending forward cleaning";state.gaze="looking at task";state.hands="holding clipboard";}
 if(a.includes("fold")||a.includes("linen")||a.includes("laundry")||a.includes("uniforms")){state.pose="folding laundry";state.gaze="looking at task";state.hands="holding folded towels";}
 if(a.includes("bed")||a.includes("sheet")){state.pose="making a bed";state.gaze="looking at task";state.hands="cleaning surface";}
 if(a.includes("flowers")||a.includes("plants")||a.includes("roses")){state.pose="arranging flowers";state.gaze="looking at flowers";state.hands="holding flowers";}
}
function applyNarrativeDefaults(){
 let a=(state.activity||"").toLowerCase();
 if(a.includes("receiving instructions")||a.includes("awaiting orders")||a.includes("standing upright with hands folded")||a.includes("remaining available")||a.includes("reporting")){
   state.pose="standing upright with hands folded in front of apron";
   state.gaze="attentively looking toward the lady";
   state.hands="hands folded in front of apron";
 }
 if(a.includes("bed")||a.includes("linens")||a.includes("sheets")){
   state.pose="making a bed";
   state.gaze="looking at task";
   state.hands="cleaning surface";
 }
 if(a.includes("flowers")||a.includes("bouquet")){
   state.pose="arranging flowers";
   state.gaze="looking at flowers";
   state.hands="holding flowers";
 }
 if(a.includes("tray")||a.includes("tea")||a.includes("breakfast")||a.includes("serving")){
   state.pose="standing holding a tray";
   state.gaze="looking at tray";
   state.hands="holding tray";
 }
 if(a.includes("package")||a.includes("deliver")){
   state.pose="receiving a package";
   state.gaze="looking at object in hands";
   state.hands="receiving package";
 }
}
function sync(){["secondaryCharacter","relationship","identityMode","uniformType","apronType","fabric","color","uniformPiping","stockings","uniformCondition","hairstyle","location","activity","workTask","taskProp","moment","light","pets","pose","gaze","hands","orientation","emotion","shot","format","composition","camera","photoStyle","visualTreatment","domesticRealism","residenceState","textOverlay","customOverlayText"].forEach(id=>{if($(id))state[id]=$(id).value})}
function petLock(){if(state.pets==="none")return "";return D.specialLocks.cocoLola + "\nPets present: " + state.pets;}
function secondaryBlock(){let s=sec();if(!s||state.relationship==="none")return "";return `SECONDARY CHARACTER: ${s.nombre}, age ${s.edad}. Role: ${s.rol}. Identity profile: ${s.perfil}. Preserve the secondary character from the selected reference image. Relationship: primary character is ${state.relationship} the secondary character. Both characters must remain recognizable.`}
function uniformLock(){if(state.uniformType==="service")return D.specialLocks.serviceUniformV51;return D.specialLocks.workUniformV51;}
function apronLock(){
 if(state.uniformType==="service")return "SERVICE APRON: formal half apron with restrained white lace, no bib, does not cover bodice or buttons, traditional domestic-service appropriate. It remains shorter than the dress and must never look fetish, theatrical or costume-like.";
 if(state.apronType==="work bib apron")return "WORK BIB APRON: pure white full bib apron, large rectangular bib, broad white straps, wide waistband, two patch pockets. Bib covers 70–85% of dress front. Only the uppermost dress button may remain visible; lower buttons are hidden behind bib. Inset piping follows the bib and apron body 4–5 cm inside the edges.";
 return "WORK HALF APRON: white cotton trapezoidal half apron, slightly shorter than the straight dress, visible dress panels on hips. Inset piping color matches dress color and sits 4–5 cm inside the free edges.";
}
function spaceLock(){
 if(state.location==="staff quarters")return D.specialLocks.serviceBedroom;
 if(state.location==="service corridor")return D.specialLocks.serviceCorridor;
 if(state.location==="master suite")return D.specialLocks.privateBedroom;
 return "";
}
function neg(){return "NO glamour maid, NO sexy maid, NO fetish maid, NO mini skirt, NO above-knee hemline, NO A-line skirt, NO flared skirt, NO evasé skirt, NO fit-and-flare, NO bodycon dress, NO hotel corridor, NO hotel room, NO service uniform rendered as work uniform, NO work collar when service uniform is selected, NO open collar when service uniform is selected, NO short sleeves when service uniform is selected, NO piping on lapels, NO piping along front opening, NO edge-bound apron piping, NO luxury service bedroom, NO noble decorative service corridor, NO cats as Coco or Lola, NO wrong dog breed, NO poodle, NO bichon frisé, NO terrier, NO large dog, NO plastic skin, NO wax skin, NO HDR skin texture, NO exaggerated wrinkles, NO anime, NO manga, NO cartoon, NO comic style."; }
function build(){sync();let c=char(), f=fabric();let txt=`Generate an image strictly following this prompt.

PRIMARY CHARACTER: ${c.nombre}, age ${c.edad}. Role: ${c.rol}. Identity profile: ${c.perfil}
IDENTITY MODE: ${state.identityMode}. Use the selected reference image for the primary character. Do not use previous generated images as identity reference.
IDENTITY LOCK: preserve facial structure, age appearance, eyes, nose, lips, face proportions, hairstyle logic and natural grooming.
Hairstyle: ${state.hairstyle==="none"?"preserve exactly as reference image":state.hairstyle}.

${secondaryBlock()}

SELECTED VARIABLES:
Uniform type: ${uni().label}
Apron: ${state.apronType}
Fabric: ${f.value}
Primary dress color: ${state.color}
Uniform piping: ${state.uniformPiping}
Stockings: ${state.stockings}
Uniform condition: ${state.uniformCondition}
Location: ${state.location}
Activity: ${state.activity}
Work task: ${state.workTask}
Object / tool: ${state.taskProp}
Narrative moment: ${state.moment}
Pose: ${state.pose}
Gaze: ${state.gaze}
Hand use: ${state.hands}
Orientation: ${state.orientation}
Emotion: ${state.emotion}
Shot: ${state.shot}
Format: ${state.format}
Composition: ${state.composition}
Camera: ${state.camera}
Light: ${state.light}
Pets present: ${state.pets}
Visual style: ${state.photoStyle}
Visual treatment: ${state.visualTreatment}
Domestic realism: ${state.domesticRealism}
Residence state: ${state.residenceState}

TASK INTERACTION SYSTEM:
${workTaskPrompt()}

The character must actively interact with the selected object/tool and the surrounding room. Body language, hands, gaze and posture must clearly support the selected task. Do not show the character merely posing unless the task explicitly requires waiting or receiving instructions.

RESIDENCE LOCK:
All scenes take place inside or immediately around a private luxury residence, never hotel, resort, commercial building or hospitality environment.

NARRATIVE COHERENCE LOCK:
The selected activity must remain physically compatible with the selected location.
Do not combine contradictory actions. The pose, gaze and hand use must support the selected activity.
If the selected activity is receiving instructions, waiting for orders or remaining available, the housemaid stands upright with hands folded in front of the apron, attentive and professional.

UNIFORM VISUAL LOCK:
${uniformLock()}

DRESS STRUCTURE LOCK:
Professional European domestic-service dress. Straight silhouette only. The skirt falls vertically from the hips with minimal walking ease. Hemline reaches mid-knee or slightly below.
NO A-line, NO evasé, NO flared skirt, NO fit-and-flare, NO gathered skirt, NO pleated skirt, NO bodycon.

COLLAR AND APRON DETAIL LOCKS:
${D.specialLocks.collarPiping}

${D.specialLocks.apronInset}

FABRIC SYSTEM:
${f.prompt}

APRON SYSTEM:
${apronLock()}

STOCKINGS SYSTEM:
${state.stockings}. Realistic nylon texture, professional domestic-service formality, never fetish styling.

UNIFORM CONDITION SYSTEM:
${uniformConditionPrompt()}

REAL SKIN SYSTEM:
${D.specialLocks.realSkinV2}

SPACE-SPECIFIC LOCK:
${spaceLock()}

PET SYSTEM:
${petLock()}

FOOTWEAR:
Minimalist white housekeeping slip-on shoes, white canvas upper, rounded toe, matte finish, low wedge sole, approximately 4 cm heel height.

DOMESTIC REALISM:
${domesticRealismPrompt()}

RESIDENCE STATE:
${residenceStatePrompt()}

VISUAL STYLE:
${style()}

VISUAL TREATMENT:
${treatment()}

TEXT OVERLAY:
${textOverlayPrompt()}

${isIllustration()?D.specialLocks.illustrationNegative:""}

PHOTOGRAPHY / IMAGE SYSTEM:
Ultra realistic documentary-style image construction unless illustration mode is selected.
Realistic skin, textile detail, natural shadows, private residence realism, no beauty retouching.

NEGATIVE PROMPT:
${neg()}`;$("output").value=txt;$("negativeOutput").value=neg();$("stats").textContent=txt.length.toLocaleString("es-ES")+" caracteres";$("status").textContent="Prompt V5.2 generado";return txt}
function rand(a){return a[Math.floor(Math.random()*a.length)]}
function randomize(){state.location=rand(D.locations).value;updateScene();state.activity=$("activity").value;state.moment=$("moment").value;state.pose=rand(D.allPoses).value;state.gaze=rand(D.allGazes).value;state.hands=rand(D.hands).value;state.photoStyle=rand(D.photoStyles).value;state.visualTreatment=rand(D.visualTreatments).value;state.domesticRealism=rand(D.domesticRealism).value;state.residenceState=rand(D.residenceStates).value;state.uniformCondition=rand(D.uniformConditions).value;apply();build()}
function apply(){Object.keys(state).forEach(id=>{if($(id))$(id).value=state[id]})}
async function copy(t){try{await navigator.clipboard.writeText(t);$("status").textContent="Copiado"}catch(e){$("output").select();document.execCommand("copy")}}
function presets(){let o=JSON.parse(localStorage.getItem("v5presets")||"{}"),s=$("presetList");s.innerHTML="";Object.keys(o).sort().forEach(k=>s.appendChild(opt(k,k)))}
function init(){document.querySelectorAll(".tab").forEach(b=>b.onclick=()=>{document.querySelectorAll(".tab").forEach(x=>x.classList.remove("active"));document.querySelectorAll(".tabpane").forEach(x=>x.classList.remove("active"));b.classList.add("active");$("tab-"+b.dataset.tab).classList.add("active")});initChars();fill("secondaryCharacter",[{value:"none",label:"Ninguno"}].concat(D.characters.map(c=>({value:c.id,label:`${c.nombre} (${c.edad})`}))));fill("relationship",D.relationships);fill("hairstyle",D.hairstyles);fill("stockings",D.stockings);fill("uniformCondition",D.uniformConditions);fill("location",D.locations);fill("light",D.lighting);fill("pets",D.pets);fill("pose",D.allPoses);fill("gaze",D.allGazes);fill("hands",D.hands);fill("orientation",D.orientation);fill("emotion",D.emotions);fill("shot",D.shots);fill("format",D.formats);fill("composition",D.composition);fill("camera",D.camera);fill("photoStyle",D.photoStyles);fill("visualTreatment",D.visualTreatments);fill("domesticRealism",D.domesticRealism);fill("residenceState",D.residenceStates);fill("textOverlay",D.textOverlays);updateUniform();updateScene();apply();updateChar();build();document.querySelectorAll("select").forEach(e=>e.onchange=()=>{sync();if(e.id==="uniformType")updateUniform();if(e.id==="location")updateScene();if(e.id==="activity")applyNarrativeDefaults();if(e.id==="workTask")applyTaskDefaults();apply();build()});$("generateBtn").onclick=build;$("copyBtn").onclick=()=>copy($("output").value);$("copyNegBtn").onclick=()=>copy(neg());$("randomBtn").onclick=randomize;$("series4Btn").onclick=()=>{let arr=[];for(let i=0;i<4;i++){randomize();arr.push("PROMPT "+(i+1)+"\\n\\n"+$("output").value)}$("output").value=arr.join("\\n\\n━━━━━━━━━━━━\\n\\n")};$("series9Btn").onclick=()=>{let arr=[];for(let i=0;i<9;i++){randomize();arr.push("PROMPT "+(i+1)+"\\n\\n"+$("output").value)}$("output").value=arr.join("\\n\\n━━━━━━━━━━━━\\n\\n")};$("savePresetBtn").onclick=()=>{let n=prompt("Nombre favorito");if(!n)return;let o=JSON.parse(localStorage.getItem("v5presets")||"{}");o[n]=state;localStorage.setItem("v5presets",JSON.stringify(o));presets()};$("loadPresetBtn").onclick=()=>{let o=JSON.parse(localStorage.getItem("v5presets")||"{}");if(o[$("presetList").value]){state=o[$("presetList").value];updateUniform();updateScene();apply();updateChar();build()}};presets();$("viewRefBtn").onclick=()=>$("refModal").classList.remove("hidden");$("closeModalBtn").onclick=()=>$("refModal").classList.add("hidden")}
document.addEventListener("DOMContentLoaded",init);
