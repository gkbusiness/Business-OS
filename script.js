const $ = (selector, root=document) => root.querySelector(selector);
const $$ = (selector, root=document) => [...root.querySelectorAll(selector)];

const toast = (message) => {
  const el = $("#toast");
  el.textContent = message;
  el.classList.add("show");
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
};

const translations = {
  en: {
    workspace:"WORKSPACE",overview:"Overview",aiTools:"AI tools",assistant:"AI assistant",projects:"My projects",
    business:"BUSINESS",marketing:"Marketing studio",documents:"Documents",customers:"Customers & CRM",analytics:"Analytics",
    manage:"MANAGE",integrations:"Integrations",settings:"Settings",unlock:"Unlock more possibilities",
    upgradeText:"Explore advanced tools as your business grows.",explorePlans:"Explore plans",yourWorkspace:"Your workspace",freePlan:"Free plan",
    workspaceReady:"YOUR WORKSPACE IS READY",goodMorning:"Good morning,",creator:"creator.",welcomeSub:"A clearer view of your work. A smarter way to move forward.",
    newProject:"New project",heroTitle:"Make room for<br><span>your next big idea.</span>",
    heroText:"Create content, organise your business and turn everyday tasks into focused progress — all from one workspace.",
    exploreTools:"Explore AI tools",meetAssistant:"Meet your AI assistant →",projectsCreated:"Projects created",toolsAvailable:"Tools available",
    savedItems:"Saved items",workspaceHealth:"Workspace health",startSmall:"A great start",readyToExplore:"Ready to explore",
    keepIdeas:"Keep your ideas close",everythingReady:"Everything looks ready",getStarted:"GET STARTED",quickActions:"Your quick actions",
    viewAllTools:"View all tools",askAI:"Ask AI anything",askAIDesc:"Think through your next move",writeCaption:"Write a caption",
    captionDesc:"Find the right words faster",createInvoice:"Create an invoice",invoiceDesc:"Prepare a business document",
    buildWebsite:"Build a website",websiteDesc:"Start with a clear structure",yourToolkit:"YOUR TOOLKIT",popularTools:"Explore AI tools",
    allTools:"All tools",writing:"Writing",businessTools:"Business",recentWork:"RECENT WORK",recentProjects:"Recent projects",
    seeProjects:"See projects",helloThere:"Hello there!",assistantIntro:"I'm your AI workspace assistant. What would you like to work on today?",
    suggestion1:"Give me marketing ideas",suggestion2:"Plan my business week",suggestion3:"Write a business introduction",
    demoNote:"Free local helper · No paid API · Not a live AI model.",workspaceTip:"WORKSPACE TIP",tipTitle:"Small steps create momentum.",
    tipText:"Choose one task, give it your focus, and save your progress as a project.",organiseWork:"Organise your work →",
    needHelp:"Need a hand?",helpText:"Explore the workspace guide to learn your way around.",openGuide:"Open quick guide →",
    footerRights:"Built for ideas in motion."
  },
  hi: {
    workspace:"वर्कस्पेस",overview:"ओवरव्यू",aiTools:"AI टूल्स",assistant:"AI असिस्टेंट",projects:"मेरे प्रोजेक्ट्स",
    business:"बिजनेस",marketing:"मार्केटिंग स्टूडियो",documents:"डॉक्यूमेंट्स",customers:"कस्टमर और CRM",analytics:"एनालिटिक्स",
    manage:"मैनेजमेंट",integrations:"इंटीग्रेशन",settings:"सेटिंग्स",unlock:"और संभावनाएँ खोलें",
    upgradeText:"बिजनेस के साथ आगे बढ़ें और एडवांस टूल्स एक्सप्लोर करें।",explorePlans:"प्लान देखें",yourWorkspace:"आपका वर्कस्पेस",freePlan:"फ्री प्लान",
    workspaceReady:"आपका वर्कस्पेस तैयार है",goodMorning:"नमस्ते,",creator:"क्रिएटर।",welcomeSub:"अपने काम को बेहतर समझें और समझदारी से आगे बढ़ें।",
    newProject:"नया प्रोजेक्ट",heroTitle:"अपनी अगली बड़ी<br><span>सोच के लिए जगह बनाएँ।</span>",
    heroText:"कंटेंट बनाएँ, बिजनेस व्यवस्थित करें और रोज़ के काम को एक ही वर्कस्पेस से आगे बढ़ाएँ।",
    exploreTools:"AI टूल्स देखें",meetAssistant:"AI असिस्टेंट से मिलें →",projectsCreated:"बनाए गए प्रोजेक्ट",toolsAvailable:"उपलब्ध टूल्स",
    savedItems:"सेव किए आइटम",workspaceHealth:"वर्कस्पेस स्थिति",startSmall:"शानदार शुरुआत",readyToExplore:"एक्सप्लोर करने के लिए तैयार",
    keepIdeas:"अपने आइडिया संभालकर रखें",everythingReady:"सब कुछ तैयार दिख रहा है",getStarted:"शुरू करें",quickActions:"आपके क्विक एक्शन्स",
    viewAllTools:"सभी टूल्स देखें",askAI:"AI से कुछ भी पूछें",askAIDesc:"अगला कदम सोचने में मदद लें",writeCaption:"कैप्शन लिखें",
    captionDesc:"सही शब्द जल्दी खोजें",createInvoice:"इनवॉइस बनाएँ",invoiceDesc:"बिजनेस डॉक्यूमेंट तैयार करें",
    buildWebsite:"वेबसाइट बनाएँ",websiteDesc:"एक स्पष्ट स्ट्रक्चर से शुरू करें",yourToolkit:"आपके टूल्स",popularTools:"AI टूल्स एक्सप्लोर करें",
    allTools:"सभी टूल्स",writing:"राइटिंग",businessTools:"बिजनेस",recentWork:"हाल का काम",recentProjects:"हाल के प्रोजेक्ट्स",
    seeProjects:"प्रोजेक्ट्स देखें",helloThere:"नमस्ते!",assistantIntro:"मैं आपका AI वर्कस्पेस असिस्टेंट हूँ। आज आप किस काम में मदद चाहते हैं?",
    suggestion1:"मार्केटिंग आइडिया दें",suggestion2:"मेरे हफ्ते की योजना बनाएँ",suggestion3:"बिजनेस परिचय लिखें",
    demoNote:"फ्री लोकल हेल्पर · कोई Paid API नहीं · अभी वास्तविक AI मॉडल नहीं है।",workspaceTip:"वर्कस्पेस टिप",tipTitle:"छोटे कदम आगे बढ़ाते हैं।",
    tipText:"एक काम चुनें, उस पर ध्यान दें और अपनी प्रगति को प्रोजेक्ट के रूप में सेव करें।",organiseWork:"अपना काम व्यवस्थित करें →",
    needHelp:"मदद चाहिए?",helpText:"वर्कस्पेस समझने के लिए गाइड देखें।",openGuide:"क्विक गाइड खोलें →",
    footerRights:"नए विचारों को आगे बढ़ाने के लिए बनाया गया।"
  }
};
let currentLanguage = "en";
function updateGreeting() {
  const hour = new Date().getHours();
  const key = hour >= 5 && hour < 12 ? "morning" : hour >= 12 && hour < 17 ? "afternoon" : hour >= 17 && hour < 21 ? "evening" : "night";
  const greetings = {en:{morning:"Good morning,",afternoon:"Good afternoon,",evening:"Good evening,",night:"Good evening,"},hi:{morning:"सुप्रभात,",afternoon:"नमस्कार,",evening:"शुभ संध्या,",night:"नमस्कार,"}};
  const el=document.querySelector("[data-greeting]"); if(el) el.textContent=greetings[currentLanguage][key];
}
updateGreeting();

function changeLanguage() {
  currentLanguage = currentLanguage === "en" ? "hi" : "en";
  document.documentElement.lang = currentLanguage;
  $("#languageToggle").textContent = currentLanguage.toUpperCase();
  updateGreeting();
  $$("[data-i18n]").forEach(el => {
    const key = el.dataset.i18n;
    if (translations[currentLanguage][key]) el.innerHTML = translations[currentLanguage][key];
  });
  toast(currentLanguage === "hi" ? "भाषा हिंदी में बदल दी गई।" : "Language changed to English.");
}
$("#languageToggle").addEventListener("click", changeLanguage);

$("#themeToggle").addEventListener("click", () => {
  document.body.classList.toggle("dark");
  const isDark = document.body.classList.contains("dark");
  $("#themeToggle").textContent = isDark ? "☾" : "☼";
  toast(isDark ? "Dark mode enabled." : "Light mode enabled.");
});

const sidebar = $("#sidebar");
$("#menuToggle").addEventListener("click", () => sidebar.classList.toggle("open"));
document.addEventListener("click", (event) => {
  if (window.innerWidth <= 900 && sidebar.classList.contains("open") &&
      !sidebar.contains(event.target) && !$("#menuToggle").contains(event.target)) sidebar.classList.remove("open");
});

$$(".nav-link").forEach(link => link.addEventListener("click", () => {
  $$(".nav-link").forEach(item => item.classList.remove("active"));
  link.classList.add("active");
  const label = link.querySelector("span:nth-child(2)")?.textContent || "Overview";
  $("#breadcrumbCurrent").textContent = label;
  if (window.innerWidth <= 900) sidebar.classList.remove("open");
  if (link.dataset.page !== "overview" && link.dataset.page !== "ai-tools" && link.dataset.page !== "assistant") {
    toast(`${label} section preview — detailed workspace module coming soon.`);
  }
}));

$$("[data-toast]").forEach(button => button.addEventListener("click", () => toast(button.dataset.toast)));

const modalBackdrop = $("#modalBackdrop");
function openTool(name) {
  $("#modalTitle").textContent = name;
  const description = $("#modalDescription");
  const note = $(".modal-note");
  const action = $("#modalAction");
  if (name === "Invoice Generator") {
    description.textContent = "Fill in the details to create a simple invoice. This works locally on your device.";
    note.innerHTML = `<form id="invoiceForm" class="invoice-form">
      <label>Business name<input name="business" placeholder="Your business name" required></label>
      <label>Customer name<input name="customer" placeholder="Customer name" required></label>
      <label>Item / service<input name="item" placeholder="Service or product" required></label>
      <div class="invoice-fields"><label>Quantity<input name="qty" type="number" min="1" value="1" required></label><label>Price (₹)<input name="price" type="number" min="0" step="0.01" placeholder="0" required></label></div>
      <button class="button button-primary" type="submit">Generate invoice</button>
      <div id="invoiceResult" class="invoice-result" aria-live="polite"></div>
    </form>`;
    action.hidden = true;
    const form = $("#invoiceForm");
    form.addEventListener("submit", event => {
      event.preventDefault();
      const data = new FormData(form);
      const qty = Number(data.get("qty"));
      const price = Number(data.get("price"));
      if (!Number.isFinite(qty) || !Number.isFinite(price) || qty < 1 || price < 0) return;
      const total = qty * price;
      const result = $("#invoiceResult");
      result.replaceChildren();
      const heading = document.createElement("h3"); heading.textContent = "INVOICE";
      const lines = [String(data.get("business")), `Bill to: ${data.get("customer")}`, `Item: ${data.get("item")}`, `Quantity: ${qty}`, `Price: ₹${price.toFixed(2)}`, `Total: ₹${total.toFixed(2)}`];
      result.append(heading);
      lines.forEach(line => { const para = document.createElement("p"); para.textContent = line; result.append(para); });
      const copy = document.createElement("button"); copy.type = "button"; copy.className = "button button-secondary"; copy.textContent = "Copy invoice";
      copy.addEventListener("click", async () => { try { await navigator.clipboard.writeText(lines.join("\n")); toast("Invoice copied."); } catch { toast("Copy is unavailable in this preview. You can select the invoice text."); } });
      result.append(copy);
    });
  } else {
    description.textContent = `${name} is part of your Business OS toolkit. This tool's working version will be built in a later step.`;
    note.textContent = "This feature is still under development. No paid API is used.";
    action.hidden = false;
  }
  modalBackdrop.classList.add("open");
  modalBackdrop.setAttribute("aria-hidden", "false");
}
$$("[data-open-tool]").forEach(button => button.addEventListener("click", () => openTool(button.dataset.openTool)));
$("#modalClose").addEventListener("click", closeModal);
$("#modalAction").addEventListener("click", closeModal);
modalBackdrop.addEventListener("click", event => { if (event.target === modalBackdrop) closeModal(); });
function closeModal() {
  modalBackdrop.classList.remove("open");
  modalBackdrop.setAttribute("aria-hidden", "true");
}
document.addEventListener("keydown", event => { if (event.key === "Escape") closeModal(); });

$$(".filter-chip").forEach(chip => chip.addEventListener("click", () => {
  $$(".filter-chip").forEach(item => item.classList.remove("active"));
  chip.classList.add("active");
  const filter = chip.dataset.filter;
  $$(".tool-card").forEach(card => card.style.display = filter === "all" || card.dataset.category === filter ? "" : "none");
}));

const searchInput = $("#globalSearch");
searchInput.addEventListener("input", () => {
  const term = searchInput.value.trim().toLowerCase();
  $$(".tool-card").forEach(card => {
    const match = card.dataset.name.toLowerCase().includes(term) || card.textContent.toLowerCase().includes(term);
    card.style.display = match ? "" : "none";
  });
  if (term) $("#ai-tools").scrollIntoView({behavior:"smooth", block:"start"});
});
document.addEventListener("keydown", event => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
    event.preventDefault(); searchInput.focus();
  }
});

$$("[data-prompt]").forEach(button => button.addEventListener("click", () => {
  $("#assistantPrompt").value = button.dataset.prompt;
  $("#assistantPrompt").focus();
}));
// Zero-cost local assistant: works without an external AI API.
// This is a rule-based helper, not a generative AI model.
function makeLocalReply(message) {
  const q = message.toLowerCase();
  const hi = /[\u0900-\u097F]/.test(message) || /hindi|namaste|kaise|kya|batao|business|marketing/.test(q);
  if (/caption|कैप्शन/.test(q)) return hi
    ? "कैप्शन का सुझाव:\n\"हर छोटे कदम के साथ आपका भरोसा और हमारा काम आगे बढ़ता है। आज ही हमसे संपर्क करें!\"\n\nटिप: अपने प्रोडक्ट/सेवा का नाम और संपर्क जानकारी जोड़ें।"
    : "Caption idea:\n\"Big ideas start with small steps. Discover what we can create for you—get in touch today!\"\n\nTip: Add your product/service name and contact details.";
  if (/marketing|मार्केटिंग|promotion|प्रचार/.test(q)) return hi
    ? "छोटे बिजनेस के लिए 5 कम-खर्च मार्केटिंग आइडिया:\n1. हर हफ्ते 3 उपयोगी सोशल पोस्ट डालें।\n2. ग्राहक की अनुमति से उसका रिव्यू साझा करें।\n3. WhatsApp Business पर कैटलॉग बनाएँ।\n4. त्योहारों के लिए स्पष्ट ऑफर पोस्ट करें।\n5. आसपास के दूसरे बिजनेस के साथ क्रॉस-प्रमोशन करें।\n\nपहले एक आइडिया चुनकर उसका परिणाम नोट करें।"
    : "5 low-cost marketing ideas:\n1. Publish three useful social posts each week.\n2. Share customer reviews with permission.\n3. Build a WhatsApp Business catalogue.\n4. Create clear seasonal offers.\n5. Cross-promote with nearby businesses.\n\nStart with one idea and track the result.";
  if (/email|ईमेल/.test(q)) return hi
    ? "ईमेल ड्राफ्ट:\nविषय: आपके बिजनेस के लिए एक उपयोगी प्रस्ताव\n\nनमस्ते,\nहम आपके बिजनेस की जरूरतों को समझकर एक सरल और उपयोगी समाधान देना चाहते हैं। यदि आप इच्छुक हों, तो हम इसकी जानकारी साझा कर सकते हैं।\n\nधन्यवाद,\n[आपका नाम]"
    : "Email draft:\nSubject: A helpful idea for your business\n\nHello,\nWe would like to understand your business needs and share a simple, practical solution. If you are interested, we would be happy to provide more details.\n\nRegards,\n[Your name]";
  if (/week|plan|योजना|हफ्ते/.test(q)) return hi
    ? "आपके बिजनेस सप्ताह की सरल योजना:\nसोमवार: इस सप्ताह के 3 लक्ष्य तय करें।\nमंगलवार: सोशल मीडिया कंटेंट तैयार करें।\nबुधवार: पुराने ग्राहकों से फॉलो-अप करें।\nगुरुवार: खर्च और बिक्री का रिकॉर्ड देखें।\nशुक्रवार: अगले सप्ताह की पोस्ट और ऑफर तैयार करें।\nशनिवार: परिणाम की समीक्षा करें।\n\nअपने काम और समय के अनुसार इसे बदलें।"
    : "A simple business-week plan:\nMonday: Set three priorities.\nTuesday: Prepare social content.\nWednesday: Follow up with customers.\nThursday: Review expenses and sales.\nFriday: Prepare next week's posts and offers.\nSaturday: Review results.\n\nAdjust this plan to your workload.";
  if (/business|बिजनेस|परिचय|introduction|about/.test(q)) return hi
    ? "बिजनेस परिचय का टेम्पलेट:\n\"[बिजनेस नाम] में हम [ग्राहक वर्ग] के लिए [मुख्य उत्पाद/सेवा] उपलब्ध कराते हैं। हमारा उद्देश्य अच्छी गुणवत्ता, भरोसेमंद सेवा और ग्राहक संतुष्टि देना है। अधिक जानकारी के लिए [संपर्क] करें।\"\n\nब्रैकेट वाली जगह अपनी जानकारी भरें।"
    : "Business introduction template:\n\"At [Business Name], we provide [main product/service] for [target customers]. Our focus is on quality, reliable service and customer satisfaction. Contact us at [contact details] to learn more.\"\n\nReplace the bracketed details with your information.";
  return hi
    ? "मैं अभी बिना किसी Paid API के चलने वाला शुरुआती लोकल हेल्पर हूँ। मैं फिलहाल मार्केटिंग आइडिया, कैप्शन, ईमेल, बिजनेस परिचय और सप्ताह की योजना के टेम्पलेट दे सकता हूँ। अपना सवाल इनमें से किसी विषय पर पूछिए।\n\nध्यान दें: यह वास्तविक Generative AI नहीं है; जवाब पहले से बनाए गए नियमों और टेम्पलेट्स पर आधारित हैं।"
    : "I'm the starter local helper, running without a paid API. I can currently provide templates for marketing ideas, captions, emails, business introductions and weekly plans. Try asking about one of these.\n\nNote: This is not a generative AI model; replies are based on built-in rules and templates.";
}

const assistantCard = $("#assistant");
const assistantIntro = $(".assistant-intro", assistantCard);
const chatLog = document.createElement("div");
chatLog.id = "assistantChatLog";
chatLog.className = "assistant-chat-log";
chatLog.setAttribute("aria-live", "polite");
assistantIntro.insertAdjacentElement("afterend", chatLog);

function addChatMessage(role, message) {
  const item = document.createElement("div");
  item.className = `chat-message ${role === "user" ? "chat-user" : "chat-assistant"}`;
  const label = document.createElement("strong");
  label.textContent = role === "user" ? "You" : "Business OS · Free helper";
  const text = document.createElement("p");
  text.textContent = message;
  item.append(label, text);
  chatLog.appendChild(item);
  item.scrollIntoView({ behavior: "smooth", block: "nearest" });
  return item;
}

$("#assistantForm").addEventListener("submit", event => {
  event.preventDefault();
  const input = $("#assistantPrompt");
  const promptText = input.value.trim();
  if (!promptText) { toast("Please enter a question first."); return; }
  addChatMessage("user", promptText);
  input.value = "";
  const reply = makeLocalReply(promptText);
  addChatMessage("assistant", reply);
});

$("#newProjectButton").addEventListener("click", () => {
  const projectName = prompt("Enter a name for your new project:");
  if (projectName && projectName.trim()) toast(`“${projectName.trim()}” — project creation UI is planned for the next phase.`);
});
$("#dateButton").addEventListener("click", () => toast(new Date().toLocaleDateString(undefined, {weekday:"long", year:"numeric", month:"long", day:"numeric"})));
$("#todayDate").textContent = new Date().toLocaleDateString(undefined, {month:"short", day:"numeric", year:"numeric"});


/* Business OS v5: practical offline tools. Data stays in this browser/device. */
const BOS_STORE = {
  get(k, fallback=[]) { try { return JSON.parse(localStorage.getItem("bos_"+k)) ?? fallback; } catch { return fallback; } },
  set(k,v) { localStorage.setItem("bos_"+k, JSON.stringify(v)); }
};
function safeText(tag, value) { const el=document.createElement(tag); el.textContent=value; return el; }
function toolShell(title, intro, fields, button="Generate") {
  const note=$(".modal-note"); const action=$("#modalAction"); action.hidden=true;
  note.innerHTML=`<p>${intro}</p><form id="bosToolForm" class="invoice-form">${fields}<button class="button button-primary" type="submit">${button}</button><div id="bosToolResult" class="invoice-result" aria-live="polite"></div></form>`;
  return $("#bosToolForm");
}
function output(text) {
 const box=$("#bosToolResult"); box.replaceChildren();
 const pre=safeText("pre",text); pre.style.whiteSpace="pre-wrap"; pre.style.fontFamily="inherit"; box.append(pre);
 const row=document.createElement("div"); row.className="invoice-fields";
 const copy=document.createElement("button"); copy.type="button"; copy.className="button button-secondary"; copy.textContent="Copy";
 copy.onclick=()=>{ if(navigator.clipboard?.writeText) navigator.clipboard.writeText(text).then(()=>toast("Copied.")).catch(()=>toast("Select and copy the text.")); else toast("Select and copy the text."); };
 const save=document.createElement("button"); save.type="button"; save.className="button button-secondary"; save.textContent="Save to projects";
 save.onclick=()=>{ const a=BOS_STORE.get("projects"); a.unshift({name:$("#modalTitle").textContent+" · "+new Date().toLocaleDateString(),content:text,created:Date.now()}); BOS_STORE.set("projects",a); toast("Saved on this device."); };
 row.append(copy,save); box.append(row);
}
function value(form,name){return String(new FormData(form).get(name)||"").trim();}
function openTool(name) {
 $("#modalTitle").textContent=name;
 $("#modalDescription").textContent="Works locally on this device. No paid API or live AI model is used.";
 const f=(label,n,ph,type="text",required=true)=>`<label>${label}<input name="${n}" type="${type}" placeholder="${ph}" ${required?"required":""}></label>`;
 const area=(label,n,ph)=>`<label>${label}<textarea name="${n}" rows="4" placeholder="${ph}" required></textarea></label>`;
 let form;
 if(name==="Invoice Generator" || name==="Quotation Generator"){
   form=toolShell(name,"Create a simple document draft. Check tax and legal requirements before issuing it.",f("Business name","business","Your business")+f("Customer name","customer","Customer")+f("Item / service","item","Description")+f("Quantity","qty","1","number")+f("Unit price (₹)","price","0","number")+f("Tax % (optional)","tax","0","number",false));
   form.onsubmit=e=>{e.preventDefault();let d=new FormData(form),q=+d.get("qty"),p=+d.get("price"),t=+d.get("tax")||0;if(q<=0||p<0||t<0){toast("Please check quantity, price and tax.");return;}let sub=q*p,total=sub*(1+t/100);output(`${name.toUpperCase()}\n${value(form,"business")}\nBill to: ${value(form,"customer")}\n\n${value(form,"item")}\nQuantity: ${q}\nUnit price: ₹${p.toFixed(2)}\nSubtotal: ₹${sub.toFixed(2)}\nTax (${t}%): ₹${(total-sub).toFixed(2)}\nTOTAL: ₹${total.toFixed(2)}\n\nDraft only — verify details before use.`);};
 } else if(name==="Expense Tracker"){
   form=toolShell(name,"Record a simple income or expense entry locally.",`<label>Type<select name="kind"><option>Expense</option><option>Income</option></select></label>`+f("Description","desc","e.g. materials")+f("Amount (₹)","amount","0","number"));
   const list=BOS_STORE.get("ledger");
   form.insertAdjacentHTML("beforeend",`<p><strong>Saved entries: ${list.length}</strong></p>`);
   form.onsubmit=e=>{e.preventDefault();let amount=+value(form,"amount");if(amount<=0){toast("Enter an amount greater than zero.");return;}list.unshift({kind:value(form,"kind"),desc:value(form,"desc"),amount,date:new Date().toLocaleDateString()});BOS_STORE.set("ledger",list);output(list.map(x=>`${x.date} · ${x.kind} · ${x.desc} · ₹${x.amount.toFixed(2)}`).join("\n")+"\n\nEntries are stored only on this device.");};
 } else {
   const map={
    "AI Caption Generator":["Create a social media caption draft.",f("Business / product","topic","What are you promoting?")+f("Platform","platform","Instagram, Facebook, etc.")],
    "AI Email Writer":["Create a professional email draft.",f("Purpose","purpose","What is the email about?")+f("Recipient","recipient","Customer / supplier")+area("Key points","points","Add details to include")],
    "AI Product Description Generator":["Create a product description draft.",f("Product name","product","Product name")+f("Features","features","Main features")+f("Target customer","audience","Who is it for?")],
    "AI Website Content Generator":["Create a starter website content outline.",f("Business name","business","Business name")+f("Service","service","What do you offer?")+f("Audience","audience","Who do you serve?")],
    "AI Business Description Writer":["Create a business profile draft.",f("Business name","business","Business name")+f("Products/services","service","What do you offer?")+f("Location / audience","audience","Who do you serve?")],
    "AI Marketing Planner":["Create a practical weekly marketing checklist.",f("Business type","business","e.g. salon, shop")+f("Main goal","goal","e.g. more enquiries")+f("Main channel","channel","WhatsApp / Instagram")],
    "Customer Follow-up Writer":["Draft a polite customer follow-up.",f("Customer name","customer","Customer name")+f("Context","context","What did they enquire about?")+f("Next step","next","What should happen next?")],
    "AI Business Assistant":["Choose a topic and create a starter action plan.",area("Your question","question","Describe your business challenge")]
   };
   const cfg=map[name]||map["AI Business Assistant"];
   form=toolShell(name,cfg[0],cfg[1].replaceAll("undefined",""));
   form.onsubmit=e=>{e.preventDefault();const d=Object.fromEntries(new FormData(form).entries());let text="";
    if(name.includes("Caption")) text=`${d.topic}\n\n✨ Discover ${d.topic} with us!\n${d.platform?`Follow us on ${d.platform}. `:""}Contact us to know more.\n\n#SmallBusiness #Discover #Quality`;
    else if(name.includes("Email")) text=`Subject: ${d.purpose}\n\nHello ${d.recipient},\n\n${d.points}\n\nPlease let me know if you have any questions.\n\nRegards,\n[Your name]`;
    else if(name.includes("Product Description")) text=`${d.product}\n\nDiscover ${d.product} — designed with ${d.features}. A suitable choice for ${d.audience}. Contact us for details and availability.`;
    else if(name.includes("Website Content")) text=`${d.business}\n\nWelcome\nDiscover our ${d.service} services.\n\nAbout us\nWe help ${d.audience} with practical, reliable solutions.\n\nOur services\n${d.service}\n\nContact\nGet in touch to learn more.`;
    else if(name.includes("Business Description")) text=`${d.business} provides ${d.service} for ${d.audience}. Our focus is on dependable service, clear communication and customer satisfaction. Contact us to learn more.`;
    else if(name.includes("Marketing Planner")) text=`WEEKLY MARKETING PLAN · ${d.business}\nGoal: ${d.goal}\nChannel: ${d.channel}\n\nMon: Share an introduction and what makes your offer useful.\nTue: Post a product/service photo with clear details.\nWed: Share a helpful tip or FAQ.\nThu: Ask existing customers for feedback (with permission).\nFri: Share a clear offer and terms.\nSat: Reply to enquiries and follow up politely.\nSun: Review reach, enquiries and next steps.`;
    else if(name.includes("Follow-up")) text=`Hello ${d.customer},\n\nThank you for your interest in ${d.context}. I wanted to follow up and check whether you would like to ${d.next}. Please let me know if I can clarify anything.\n\nThank you.`;
    else text=`BUSINESS ACTION PLAN\n\nYour question: ${d.question}\n\n1. Define the exact outcome you want.\n2. Identify the customer and their main need.\n3. Choose one small action you can test this week.\n4. Set a simple measure (enquiries, sales or feedback).\n5. Review the result and improve the next step.\n\nThis is a starter template, not AI-generated advice.`;
    output(text);
   };
 }
 $("#modalBackdrop").classList.add("open"); $("#modalBackdrop").setAttribute("aria-hidden","false");
}
$$("[data-open-tool]").forEach(b=>b.addEventListener("click",()=>openTool(b.dataset.openTool)));
$("#newProjectButton").onclick=()=>{const name=prompt("Project name?");if(!name?.trim())return;const p=BOS_STORE.get("projects");p.unshift({name:name.trim(),content:"Project created",created:Date.now()});BOS_STORE.set("projects",p);toast("Project saved on this device.");};


/* BUSINESS OS v6 — local-first workspace modules */
(()=>{
 const $=s=>document.querySelector(s), esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const KEY='businessOS_v6_data';
 const load=()=>{try{return JSON.parse(localStorage.getItem(KEY))||{customers:[],activities:[],feedback:[],projects:[],usage:[]}}catch(e){return {customers:[],activities:[],feedback:[],projects:[],usage:[]}}};
 const data=load();data.insights=data.insights||[];const save=()=>localStorage.setItem(KEY,JSON.stringify(data));
 const pages={
 'marketing':`<h1>AI Marketing Studio</h1><p class="bos-lead">Create practical campaigns, social content, customer messages and weekly growth plans. Drafts are generated locally from built-in playbooks — no paid API.</p><div class="bos-grid"><div class="bos-card"><h3>Campaign Planner</h3><form class="bos-form" id="campaignForm"><label>Business / offer<input name="business" required placeholder="e.g. local bakery"></label><label>Target customer<input name="audience" required placeholder="Who do you want to reach?"></label><label>Campaign goal<select name="goal"><option>More enquiries</option><option>More store visits</option><option>Product awareness</option><option>Repeat customers</option></select></label><label>Channel<select name="channel"><option>Instagram + WhatsApp</option><option>Facebook</option><option>Local promotion</option><option>Email</option></select></label><button class="button button-primary">Build 7-day campaign</button></form><div class="bos-result" id="campaignResult">Your campaign plan will appear here.</div></div><div class="bos-card"><h3>Marketing Copy Studio</h3><form class="bos-form" id="copyForm"><label>What are you promoting?<input name="offer" required></label><label>Audience<input name="audience" required></label><label>Tone<select name="tone"><option>Friendly</option><option>Professional</option><option>Premium</option></select></label><button class="button button-primary">Generate content pack</button></form><div class="bos-result" id="copyResult">Captions, call-to-action and hashtags will appear here.</div></div></div>`,
 'website-studio':`<h1>AI Website Studio</h1><p class="bos-lead">Plan a multi-page website for your business. Generate a professional starter structure and page copy that you can edit.</p><div class="bos-card"><form class="bos-form" id="siteForm"><label>Business name<input name="name" required></label><label>Business type<input name="type" required placeholder="e.g. decoration, coaching, retail"></label><label>Services / products<textarea name="services" required></textarea></label><label>Location and audience<input name="audience" required></label><label>Brand promise<input name="promise" placeholder="What makes your service useful?"></label><button class="button button-primary">Create website blueprint</button></form><div class="bos-result" id="siteResult">Your Home, About, Services, Testimonials, FAQ and Contact page outline will appear here.</div></div>`,
 'productivity':`<h1>Business Productivity Tools</h1><p class="bos-lead">Organise everyday operations with simple local tools for tasks, notes, quotes, invoices and expenses.</p><div class="bos-grid"><div class="bos-card"><h3>Task Manager</h3><form class="bos-form" id="taskForm"><label>Task<input name="task" required></label><label>Due date<input name="due" type="date"></label><button class="button button-primary">Add task</button></form><div id="taskList"></div></div><div class="bos-card"><h3>Business Notes</h3><form class="bos-form" id="noteForm"><label>Title<input name="title" required></label><label>Note<textarea name="body" required></textarea></label><button class="button button-primary">Save note</button></form><div id="noteList"></div></div><div class="bos-card"><h3>Quick Document</h3><p>Create invoices and quotations from the existing Documents tools. Always verify tax, legal and payment details before sending.</p><button class="button button-secondary" data-open-tool="Invoice Generator">Open invoice</button> <button class="button button-secondary" data-open-tool="Quotation Generator">Open quotation</button></div></div>`,
 'customers':`<h1>AI CRM Assistant</h1><p class="bos-lead">Keep customer details, enquiries, follow-up status and interaction notes in one workspace. Data is stored in this browser on this device only.</p><div class="bos-two"><div class="bos-card"><h3>Add customer</h3><form class="bos-form" id="customerForm"><label>Customer name<input name="name" required></label><label>Email / phone<input name="contact"></label><label>Business / requirement<input name="need"></label><label>Lead status<select name="status"><option>New</option><option>Contacted</option><option>Interested</option><option>Customer</option><option>Closed</option></select></label><label>Notes<textarea name="notes"></textarea></label><button class="button button-primary">Save customer</button></form></div><div class="bos-card"><h3>Follow-up message writer</h3><form class="bos-form" id="followForm"><label>Customer name<input name="name" required></label><label>Context<input name="context" required></label><label>Next step<input name="next" required></label><button class="button button-primary">Draft follow-up</button></form><div class="bos-result" id="followResult">Your polite follow-up draft will appear here.</div></div></div><div class="bos-card"><h3>Customer records</h3><div id="customerTable"></div></div>`,
 'analytics':`<h1>Business Analytics</h1><p class="bos-lead">Understand the activity recorded in this browser: customer pipeline, saved feedback, tasks and tool usage.</p><div class="bos-grid" id="analyticsKpis"></div><div class="bos-two"><div class="bos-card"><h3>Customer pipeline</h3><div id="pipelineChart"></div></div><div class="bos-card"><h3>Workspace activity</h3><div id="activityChart"></div></div></div>`,
 'client-insights':`<h1>Client Website Insights</h1><p class="bos-lead">Record verified website performance numbers for each client and review them visually. Enter data from the client's analytics provider; no traffic figures are invented.</p><div class="bos-two"><div class="bos-card"><h3>Add monthly website metrics</h3><form class="bos-form" id="insightForm"><label>Client / business<input name="client" required></label><label>Month<input name="month" type="month" required></label><label>Website visits<input name="visits" type="number" min="0" required></label><label>Enquiries / leads<input name="leads" type="number" min="0" required></label><label>WhatsApp clicks<input name="clicks" type="number" min="0" required></label><button class="button button-primary">Save verified metrics</button></form></div><div class="bos-card"><h3>Client performance snapshot</h3><div id="clientInsightKpis" class="bos-grid"></div><p class="bos-muted">Enter verified analytics data; this MVP does not track traffic automatically.</p></div></div><div class="bos-card"><h3>Visits and enquiries trend</h3><div id="clientInsightChart"></div></div><div class="bos-card"><h3>Saved client metrics</h3><div id="clientInsightTable"></div></div>`,
 'admin':`<h1>Owner Analytics Console</h1><p class="bos-lead">Owner view for the data stored in this browser. This is not yet a secure multi-user admin portal; cross-customer analytics requires a secured server database and authentication.</p><div class="bos-quote">“We help you build better systems, serve customers smarter, and grow your business.”</div><div class="bos-grid" id="ownerKpis"></div><div class="bos-two"><div class="bos-card"><h3>Customer growth overview</h3><div id="ownerCustomerChart"></div></div><div class="bos-card"><h3>Lead status breakdown</h3><div id="ownerLeadChart"></div></div></div><div class="bos-card"><h3>Recent customer activity</h3><div id="ownerActivity"></div><div class="bos-actions"><button class="button button-secondary" id="exportData">Export workspace data (JSON)</button><button class="button button-secondary" id="backupCsv">Export customers (CSV)</button></div></div>`,
 'about':`<h1>About Business OS</h1><p class="bos-lead">One practical workspace to plan, create, organise and understand your business. Our goal is to make useful business workflows easier for small teams and growing businesses.</p><div class="bos-quote">“Grow with clarity. Work smarter. Build what’s next.”<br><small>We help grow your business — one useful step at a time.</small></div><div class="bos-grid"><div class="bos-card"><h3>Our mission</h3><p>Bring business planning, marketing, website content, customer relationships and productivity into one accessible workspace.</p></div><div class="bos-card"><h3>Our promise</h3><p>Practical tools, clear workflows and transparent limitations. No guaranteed sales or “5x growth” claims.</p></div></div><div class="bos-two"><div class="bos-card"><h3>Contact us</h3><form class="bos-form" id="contactForm"><label>Your name<input name="name" required></label><label>Email<input name="email" type="email" required></label><label>Subject<input name="subject" required></label><label>Message<textarea name="message" required></textarea></label><button class="button button-primary">Save contact message</button></form></div><div class="bos-card"><h3>Customer feedback</h3><form class="bos-form" id="feedbackForm"><label>Your name<input name="name"></label><label>Rating<select name="rating"><option>5</option><option>4</option><option>3</option><option>2</option><option>1</option></select></label><label>Feedback<textarea name="message" required></textarea></label><button class="button button-primary">Submit feedback</button></form><div id="feedbackList"></div></div></div>`,
 'projects':`<h1>Workspace Projects</h1><p class="bos-lead">Your saved drafts and business work.</p><div class="bos-card"><div id="projectRecords"></div></div>`,
 'integrations':`<h1>Integrations</h1><p class="bos-lead">Connect services only after checking their privacy, terms, age requirements and free-tier limits. No third-party API is enabled in this build.</p><div class="bos-grid"><div class="bos-card"><h3>Cloudflare</h3><span class="bos-pill">Hosting / Worker foundation</span><p>Use Cloudflare for hosting and backend endpoints. Restrict API access before public launch.</p></div><div class="bos-card"><h3>Database</h3><span class="bos-pill">Not connected</span><p>A secure database with user authentication and access rules is required for shared customer records.</p></div><div class="bos-card"><h3>AI provider</h3><span class="bos-pill">Not connected</span><p>Built-in tools are templates and rules, not a live generative model.</p></div></div>`,
 'settings':`<h1>Workspace Settings</h1><p class="bos-lead">Manage local workspace data. Use export before clearing browser data.</p><div class="bos-card"><h3>Data controls</h3><p>All records in this build stay in this browser's local storage.</p><div class="bos-actions"><button class="button button-secondary" id="exportData2">Export backup</button><button class="button button-secondary" id="clearLocal">Clear local workspace data</button></div></div>`,
 'documents':`<h1>Business Documents</h1><p class="bos-lead">Prepare business document drafts. Check applicable tax and legal requirements before issuing them.</p><div class="bos-grid"><div class="bos-card"><h3>Invoice Generator</h3><p>Create an itemised invoice draft.</p><button class="button button-primary" data-open-tool="Invoice Generator">Create invoice</button></div><div class="bos-card"><h3>Quotation Generator</h3><p>Prepare a quotation for a potential customer.</p><button class="button button-primary" data-open-tool="Quotation Generator">Create quotation</button></div></div>`
 };
 const pageContent=$('#pageContent');
 Object.entries(pages).forEach(([id,content])=>{const sec=document.createElement('section');sec.className='bos-module';sec.id='bos-'+id;sec.innerHTML=content;pageContent.append(sec)});
 const original=[...pageContent.children].find(x=>x.classList.contains('welcome-row'))?.parentElement;
 function show(id){
   const modules=pageContent.querySelectorAll('.bos-module');
   const isOverviewSection=id==='ai-tools'||id==='assistant';
   const isHome=id==='overview'||isOverviewSection||!pages[id];
   modules.forEach(x=>x.classList.toggle('active',x.id==='bos-'+id));
   pageContent.querySelectorAll(':scope > :not(.bos-module)').forEach(x=>x.style.display=isHome?'':'none');
   if(isHome) modules.forEach(x=>x.classList.remove('active'));
   document.querySelectorAll('.nav-link').forEach(a=>a.classList.toggle('active',a.dataset.page===id));
   const crumb=$('#breadcrumbCurrent');
   if(crumb) crumb.textContent=id.replaceAll('-',' ').replace(/\b\w/g,c=>c.toUpperCase());
   if(pages[id]) render(id);
   if(window.innerWidth<=900) document.querySelector('#sidebar')?.classList.remove('open');
   if(id==='ai-tools'||id==='assistant'){
     const target=document.getElementById(id);
     if(target) setTimeout(()=>target.scrollIntoView({behavior:'smooth',block:'start'}),30);
   } else if(id==='overview') window.scrollTo({top:0,behavior:'smooth'});
   if(location.hash!=='#'+id) history.replaceState(null,'','#'+id);
 }
 document.addEventListener('click',e=>{const a=e.target.closest('a[data-page]');if(a){e.preventDefault();show(a.dataset.page);}});
 window.addEventListener('hashchange',()=>{const id=location.hash.slice(1);if(id==='overview'||id==='ai-tools'||id==='assistant'||pages[id])show(id)});
 function addActivity(type,detail){data.activities.unshift({type,detail,date:new Date().toISOString()});data.usage.unshift({type,date:new Date().toISOString()});save()}
 function form(id,fn){const el=$('#'+id);if(el)el.addEventListener('submit',e=>{e.preventDefault();fn(Object.fromEntries(new FormData(el).entries()),el);el.reset()})}
 form('campaignForm',(d)=>{$('#campaignResult').textContent=`7-DAY CAMPAIGN · ${d.business}\nGoal: ${d.goal} | Audience: ${d.audience} | Channel: ${d.channel}\n\nMON: Publish a clear introduction and customer benefit.\nTUE: Share one product/service feature with a real photo.\nWED: Answer a common customer question.\nTHU: Share a useful tip or short demonstration.\nFRI: Publish an offer with clear terms and expiry.\nSAT: Reply to enquiries and follow up with interested people.\nSUN: Review enquiries, conversions and feedback; plan next week.\n\nTrack: reach, enquiries, qualified leads and sales. Results are not guaranteed.`;addActivity('Marketing plan',d.business)});
 form('copyForm',(d)=>{$('#copyResult').textContent=`${d.offer}\n\nLooking for ${d.offer}? We’re here to help ${d.audience} with thoughtful service and clear information.\n\nMessage us to learn more or ask a question.\n\n#SmallBusiness #CustomerCare #${d.tone.replace(/\W/g,'')}\n\nTip: Add a real product photo, price and location before publishing.`;addActivity('Marketing content',d.offer)});
 form('siteForm',(d)=>{$('#siteResult').textContent=`${d.name.toUpperCase()}\n${d.promise||'A reliable choice for your needs'}\n\nHOME\nHeadline: ${d.name} — ${d.promise||'Quality service, made simple'}\nIntro: We help ${d.audience} with ${d.services}.\nCTA: Contact us / Request a quote\n\nABOUT\nIntroduce your story, experience, values and service area. Use genuine facts only.\n\nSERVICES\n${d.services}\n\nWHY CHOOSE US\nClear communication · Reliable process · Customer-focused support\n\nTESTIMONIALS\nAdd verified customer feedback only with permission.\n\nFAQ\nHow can I enquire? What areas do you serve? How do prices work?\n\nCONTACT\n${d.audience} · Add your verified phone, email, address and business hours.\n\nSEO title: ${d.name} | ${d.type} in ${d.audience}`;addActivity('Website blueprint',d.name)});
 form('insightForm',(d)=>{data.insights.unshift({...d,visits:Number(d.visits),leads:Number(d.leads),clicks:Number(d.clicks),created:new Date().toISOString()});save();addActivity('Client metrics saved',d.client);render('client-insights')});
 form('customerForm',(d)=>{data.customers.unshift({...d,id:Date.now(),created:new Date().toISOString(),history:[{date:new Date().toISOString(),event:'Customer record created'}]});save();addActivity('Customer added',d.name);render('customers')});
 form('followForm',(d)=>{$('#followResult').textContent=`Hello ${d.name},\n\nThank you for your interest in ${d.context}. I wanted to follow up and see whether you would like to ${d.next}. Please let me know if I can answer any questions.\n\nBest regards,\n${'Your business'}`;addActivity('Follow-up drafted',d.name)});
 form('taskForm',(d)=>{data.activities.unshift({type:'Task',detail:d.task,date:new Date().toISOString(),due:d.due});save();render('productivity');});
 form('noteForm',(d)=>{data.projects.unshift({name:d.title,content:d.body,created:Date.now()});save();addActivity('Note saved',d.title);render('productivity')});
 form('feedbackForm',(d)=>{data.feedback.unshift({...d,date:new Date().toISOString()});save();addActivity('Feedback received',`Rating ${d.rating}`);render('about')});
 form('contactForm',(d)=>{data.feedback.unshift({name:d.name,rating:'Contact',message:`${d.subject}: ${d.message}`,date:new Date().toISOString()});save();addActivity('Contact message',d.subject);alert('Message saved in this browser. Connect a secure server to receive it across devices.');});
 function chart(items){const max=Math.max(1,...items.map(x=>Number(x[1])||0));return `<div class="bos-chart-bars">${items.map(([label,n])=>`<div class="bos-chart-row"><div class="bos-chart-label"><b>${esc(label)}</b><strong>${Number(n)||0}</strong></div><div class="bos-bar"><i style="width:${Math.max(2,((Number(n)||0)/max)*100)}%"></i></div></div>`).join('')||'<p class="bos-muted">No activity recorded yet.</p>'}</div>`}

 function render(id){
 if(id==='customers'){$('#customerTable').innerHTML=data.customers.length?`<table class="bos-table"><tr><th>Name</th><th>Contact</th><th>Need</th><th>Status</th><th>Added</th></tr>${data.customers.map(c=>`<tr><td>${esc(c.name)}</td><td>${esc(c.contact)}</td><td>${esc(c.need)}</td><td>${esc(c.status)}</td><td>${new Date(c.created).toLocaleDateString()}</td></tr>`).join('')}</table>`:'<p class="bos-muted">No customers saved yet.</p>'}
 if(id==='client-insights'){const total=data.insights.reduce((a,x)=>({visits:a.visits+x.visits,leads:a.leads+x.leads,clicks:a.clicks+x.clicks}),{visits:0,leads:0,clicks:0});$('#clientInsightKpis').innerHTML=[['Visits',total.visits],['Enquiries',total.leads],['WhatsApp clicks',total.clicks]].map(([l,n])=>`<div class="bos-card"><div class="bos-muted">${l}</div><div class="bos-kpi">${n.toLocaleString()}</div></div>`).join('');$('#clientInsightChart').innerHTML=chart(data.insights.slice(0,8).reverse().flatMap(x=>[[x.month+' visits',x.visits],[x.month+' leads',x.leads]]));$('#clientInsightTable').innerHTML=data.insights.length?`<table class="bos-table"><tr><th>Client</th><th>Month</th><th>Visits</th><th>Enquiries</th><th>WhatsApp clicks</th></tr>${data.insights.map(x=>`<tr><td>${esc(x.client)}</td><td>${esc(x.month)}</td><td>${x.visits}</td><td>${x.leads}</td><td>${x.clicks}</td></tr>`).join('')}</table>`:'<p class="bos-muted">No client metrics added yet.</p>'}
 if(id==='analytics'||id==='admin'){const kpis=[['Customers',data.customers.length],['Feedback / messages',data.feedback.length],['Activities',data.activities.length],['Saved projects',data.projects.length]];const target=id==='admin'?'ownerKpis':'analyticsKpis';$('#'+target).innerHTML=kpis.map(([l,n])=>`<div class="bos-card"><div class="bos-muted">${l}</div><div class="bos-kpi">${n}</div></div>`).join('');const statuses=['New','Contacted','Interested','Customer','Closed'].map(s=>[s,data.customers.filter(c=>c.status===s).length]);const months={};data.customers.forEach(c=>{const m=new Date(c.created).toLocaleDateString(undefined,{month:'short',year:'2-digit'});months[m]=(months[m]||0)+1});const chartHtml=chart(statuses);if(id==='admin'){$('#ownerLeadChart').innerHTML=chartHtml;$('#ownerCustomerChart').innerHTML=chart(Object.entries(months));$('#ownerActivity').innerHTML=data.activities.slice(0,12).map(a=>`<p>${esc(a.type)} — ${esc(a.detail)} <span class="bos-muted">${new Date(a.date).toLocaleString()}</span></p>`).join('')||'No activity yet.'}else{$('#pipelineChart').innerHTML=chartHtml;$('#activityChart').innerHTML=chart(Object.entries(data.usage.reduce((o,x)=>(o[x.type]=(o[x.type]||0)+1,o),{}))) }}
 if(id==='productivity'){$('#taskList').innerHTML=data.activities.filter(a=>a.type==='Task').slice(0,10).map(a=>`<p>☐ ${esc(a.detail)} <small>${esc(a.due||'No due date')}</small></p>`).join('')||'<p class="bos-muted">No tasks yet.</p>';$('#noteList').innerHTML=data.projects.slice(0,10).map(p=>`<p><b>${esc(p.name)}</b><br>${esc(p.content)}</p>`).join('')}
 if(id==='projects')$('#projectRecords').innerHTML=data.projects.map(p=>`<div class="bos-card"><b>${esc(p.name)}</b><p>${esc(p.content)}</p></div>`).join('')||'No saved projects yet.';
 if(id==='about')$('#feedbackList').innerHTML=data.feedback.slice(0,8).map(f=>`<p>★ ${esc(f.rating)} — ${esc(f.message)}</p>`).join('');
 if(id==='settings'){$('#clearLocal')?.addEventListener('click',()=>{if(confirm('Clear all Business OS local records from this browser?')){localStorage.removeItem(KEY);location.reload()}});$('#exportData2')?.addEventListener('click',exportJson)}
 if(id==='admin'){$('#exportData')?.addEventListener('click',exportJson);$('#backupCsv')?.addEventListener('click',()=>{const rows=[['Name','Contact','Need','Status','Created'],...data.customers.map(c=>[c.name,c.contact,c.need,c.status,c.created])];download('business-os-customers.csv',rows.map(r=>r.map(v=>'"'+String(v??'').replace(/"/g,'""')+'"').join(',')).join('\n'),'text/csv')})}
 }
 function download(name,content,type){const a=document.createElement('a'),url=URL.createObjectURL(new Blob([content],{type}));a.href=url;a.download=name;a.click();URL.revokeObjectURL(url)}
 function exportJson(){download('business-os-backup.json',JSON.stringify(data,null,2),'application/json')}
 document.querySelectorAll('.nav-link').forEach(a=>{if(a.dataset.page&&pages[a.dataset.page])a.href='#'+a.dataset.page});
 // Existing overview is retained; dashboard nav returns to it.
 document.querySelectorAll('.nav-link').forEach(a=>{if(a.dataset.page==='overview')a.addEventListener('click',e=>{e.preventDefault();show('overview')})});
 if(pages[location.hash.slice(1)])show(location.hash.slice(1));
})();
