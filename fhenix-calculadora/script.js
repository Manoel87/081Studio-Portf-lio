(function(){
  var WHATS = "5581996585557";

  var TRAININGS = [
    {
      id:"maquinas", name:"Operador de Máquinas Pesadas", tag:"3 certificados", tagClass:"",
      desc:"Pá carregadeira, retroescavadeira e rolo compactador. Operação segura, sinalização de área e prática em campo.",
      pricePix:800, priceCard:800, unit:"por aluno",
      meta:"Próximas turmas: 09–10/01 e 30–31/01"
    },
    {
      id:"nr35", name:"NR-35 — Trabalho em Altura", tag:"Turma 09/01", tagClass:"blue",
      desc:"Capacitação teórica e prática para trabalho em altura, com foco em prevenção de quedas e uso correto de EPI.",
      pricePix:100, priceCard:110, unit:"por aluno",
      meta:"R$ 110 no cartão"
    },
    {
      id:"nr10sep", name:"NR-10 SEP — Sistema Elétrico de Potência", tag:"Turma fechada", tagClass:"blue",
      desc:"Formação para trabalhos em instalações elétricas e serviços com eletricidade no SEP. Turmas fechadas de 10 a 15 alunos.",
      pricePix:250, priceCard:250, unit:"por aluno",
      meta:"em até 10x sem juros no cartão"
    },
    {
      id:"nr01", name:"NR-01 — Disposições Gerais e GRO", tag:"Sob consulta", tagClass:"",
      desc:"Base do Gerenciamento de Riscos Ocupacionais e integração dos colaboradores.", pricePix:null, priceCard:null, unit:"sob consulta", meta:""
    },
    {
      id:"nr05", name:"NR-05 — CIPA", tag:"Sob consulta", tagClass:"",
      desc:"Formação de membros da Comissão Interna de Prevenção de Acidentes.", pricePix:null, priceCard:null, unit:"sob consulta", meta:""
    },
    {
      id:"nr06", name:"NR-06 — EPI", tag:"Sob consulta", tagClass:"",
      desc:"Uso, guarda, higienização e conservação de Equipamentos de Proteção Individual.", pricePix:null, priceCard:null, unit:"sob consulta", meta:""
    },
    {
      id:"nr10", name:"NR-10 — Segurança em Eletricidade (básico)", tag:"Sob consulta", tagClass:"",
      desc:"Segurança em instalações e serviços com eletricidade.", pricePix:null, priceCard:null, unit:"sob consulta", meta:""
    },
    {
      id:"nr11", name:"NR-11 — Transporte e Movimentação de Cargas", tag:"Sob consulta", tagClass:"",
      desc:"Operação segura de equipamentos de transporte e movimentação de materiais.", pricePix:null, priceCard:null, unit:"sob consulta", meta:""
    },
    {
      id:"nr12", name:"NR-12 — Máquinas e Equipamentos", tag:"Sob consulta", tagClass:"",
      desc:"Segurança no trabalho em máquinas e equipamentos.", pricePix:null, priceCard:null, unit:"sob consulta", meta:""
    },
    {
      id:"nr13", name:"NR-13 — Caldeiras e Vasos de Pressão", tag:"Sob consulta", tagClass:"",
      desc:"Operação e segurança de caldeiras, vasos de pressão e tubulações.", pricePix:null, priceCard:null, unit:"sob consulta", meta:""
    },
    {
      id:"nr18", name:"NR-18 — Construção Civil", tag:"Sob consulta", tagClass:"",
      desc:"Condições e meio ambiente de trabalho na indústria da construção.", pricePix:null, priceCard:null, unit:"sob consulta", meta:""
    },
    {
      id:"nr20", name:"NR-20 — Inflamáveis e Combustíveis", tag:"Sob consulta", tagClass:"",
      desc:"Segurança e saúde no trabalho com inflamáveis e combustíveis.", pricePix:null, priceCard:null, unit:"sob consulta", meta:""
    },
    {
      id:"nr23", name:"NR-23 — Proteção Contra Incêndios", tag:"Sob consulta", tagClass:"",
      desc:"Prevenção e combate a princípios de incêndio e abandono de área.", pricePix:null, priceCard:null, unit:"sob consulta", meta:""
    },
    {
      id:"nr33", name:"NR-33 — Espaços Confinados", tag:"Sob consulta", tagClass:"",
      desc:"Segurança e saúde nos trabalhos em espaços confinados.", pricePix:null, priceCard:null, unit:"sob consulta", meta:""
    }
  ];

  var CONSULT = [
    {id:"pgr", name:"PGR", desc:"Programa de Gerenciamento de Riscos"},
    {id:"pcmso", name:"PCMSO", desc:"Programa de Controle Médico de Saúde Ocupacional"},
    {id:"ltcat", name:"LTCAT", desc:"Laudo Técnico das Condições Ambientais do Trabalho"},
    {id:"gro", name:"GRO / Laudos técnicos", desc:"Gerenciamento de Riscos Ocupacionais e laudos"},
    {id:"sipat", name:"SIPAT", desc:"Organização completa da Semana Interna de Prevenção"},
    {id:"palestra", name:"Palestras educativas", desc:"Temas de prevenção e cultura de segurança"},
    {id:"diagnostico", name:"Diagnóstico técnico", desc:"Levantamento da operação e dos riscos da empresa"},
    {id:"equipe", name:"Equipe especializada", desc:"Técnicos, engenheiros, bombeiros civis, socorristas e apoio operacional sob demanda"}
  ];

  var qty = {};
  TRAININGS.forEach(function(t){ qty[t.id]=0; });
  var selectedConsult = {};
  var payment = "pix";
  var companySize = "11 a 50";

  var trainList = document.getElementById("trainList");
  var consultGrid = document.getElementById("consultGrid");
  var summaryContent = document.getElementById("summaryContent");
  var totalValue = document.getElementById("totalValue");
  var totalStudents = document.getElementById("totalStudents");
  var totalNote = document.getElementById("totalNote");
  var toast = document.getElementById("toast");

  function fmt(v){
    return v.toLocaleString("pt-BR",{style:"currency",currency:"BRL",maximumFractionDigits:0});
  }
  function showToast(msg){
    toast.textContent = msg;
    toast.classList.add("show");
    setTimeout(function(){ toast.classList.remove("show"); }, 2600);
  }

  // Render trainings
  TRAININGS.forEach(function(t){
    var row = document.createElement("div");
    row.className = "train";
    var priceHtml = t.pricePix !== null
      ? "<strong>"+fmt(t.pricePix)+"</strong> <span>"+t.unit+(t.meta ? " • "+t.meta : "")+"</span>"
      : "<span style='color:var(--muted);font-size:13.5px'>Sob consulta</span>";
    row.innerHTML =
      '<div class="train-main">'+
        '<div class="train-top"><span class="train-name">'+t.name+'</span>'+(t.tag?'<span class="tag '+t.tagClass+'">'+t.tag+'</span>':'')+'</div>'+
        '<div class="train-desc">'+t.desc+'</div>'+
        '<div class="train-price">'+priceHtml+'</div>'+
      '</div>'+
      '<div class="train-side">'+
        '<div class="stepper" data-id="'+t.id+'">'+
          '<button type="button" data-act="minus" aria-label="Diminuir alunos em '+t.name+'">−</button>'+
          '<span class="qty" id="qty-'+t.id+'">0</span>'+
          '<button type="button" data-act="plus" aria-label="Aumentar alunos em '+t.name+'">+</button>'+
        '</div>'+
        '<div class="stepper-label">alunos</div>'+
      '</div>';
    trainList.appendChild(row);
  });

  trainList.addEventListener("click", function(e){
    var btn = e.target.closest("button[data-act]");
    if(!btn) return;
    var stepper = btn.closest(".stepper");
    var id = stepper.getAttribute("data-id");
    if(btn.getAttribute("data-act")==="plus") qty[id] = Math.min(200, qty[id]+1);
    else qty[id] = Math.max(0, qty[id]-1);
    document.getElementById("qty-"+id).textContent = qty[id];
    renderSummary();
  });

  // Render consult
  CONSULT.forEach(function(c){
    var b = document.createElement("button");
    b.type = "button";
    b.className = "opt";
    b.setAttribute("data-id", c.id);
    b.setAttribute("aria-pressed","false");
    b.innerHTML = '<span class="box">✓</span><span><b>'+c.name+'</b><small>'+c.desc+'</small></span>';
    b.addEventListener("click", function(){
      var id = b.getAttribute("data-id");
      selectedConsult[id] = !selectedConsult[id];
      b.classList.toggle("active", !!selectedConsult[id]);
      b.setAttribute("aria-pressed", selectedConsult[id] ? "true":"false");
      b.querySelector(".box").style.visibility = selectedConsult[id] ? "visible":"visible";
      b.querySelector(".box").textContent = selectedConsult[id] ? "✓" : "";
      renderSummary();
    });
    // start unchecked visual
    b.querySelector(".box").textContent = "";
    consultGrid.appendChild(b);
  });

  // Size seg
  document.getElementById("sizeSeg").addEventListener("click", function(e){
    var btn = e.target.closest("button[data-size]");
    if(!btn) return;
    companySize = btn.getAttribute("data-size");
    this.querySelectorAll("button").forEach(function(x){ x.classList.toggle("active", x===btn); });
  });

  // Payment toggle
  var payPix = document.getElementById("payPix");
  var payCard = document.getElementById("payCard");
  function setPayment(p){
    payment = p;
    payPix.classList.toggle("active", p==="pix");
    payCard.classList.toggle("active", p==="card");
    renderSummary();
  }
  payPix.addEventListener("click", function(){ setPayment("pix"); });
  payCard.addEventListener("click", function(){ setPayment("card"); });

  function getPrice(t){
    return payment==="pix" ? t.pricePix : t.priceCard;
  }

  function renderSummary(){
    var pricedLines = [];
    var consultaTrainings = [];
    var total = 0;
    var students = 0;

    TRAININGS.forEach(function(t){
      var q = qty[t.id];
      if(q<=0) return;
      students += q;
      if(t.pricePix !== null){
        var p = getPrice(t);
        var sub = p*q;
        total += sub;
        pricedLines.push({label: t.name+" × "+q+" aluno"+(q>1?"s":""), value: fmt(sub)});
      } else {
        consultaTrainings.push(t.name+" ("+q+" aluno"+(q>1?"s":"")+")");
      }
    });

    var consultSelected = CONSULT.filter(function(c){ return selectedConsult[c.id]; });

    if(pricedLines.length===0 && consultaTrainings.length===0 && consultSelected.length===0){
      summaryContent.innerHTML = '<div class="empty">Nenhum item selecionado ainda.<br>Escolha um treinamento ou serviço ao lado para montar seu pedido.</div>';
    } else {
      var html = "";
      pricedLines.forEach(function(l){
        html += '<div class="line-item"><span>'+l.label+'</span><b>'+l.value+'</b></div>';
      });
      var consultaItems = [];
      consultaTrainings.forEach(function(x){ consultaItems.push(x); });
      consultSelected.forEach(function(c){ consultaItems.push(c.name); });
      if(consultaItems.length){
        html += '<div class="consulta-list"><h3>Sob consulta — entram no pedido</h3><ul>'+
          consultaItems.map(function(x){ return "<li>"+x+"</li>"; }).join("")+
          '</ul></div>';
      }
      summaryContent.innerHTML = html;
    }

    totalValue.textContent = fmt(total);
    var stickyTotal = document.getElementById("stickyTotal");
    if(stickyTotal) stickyTotal.textContent = fmt(total);
    totalStudents.textContent = students;

    if(total>0 && payment==="card"){
      totalNote.textContent = "No cartão: NR-35 sai a R$ 110/aluno e NR-10 SEP pode ser parcelado em até 10x sem juros. Demais condições confirmadas na proposta.";
    } else if(total>0){
      totalNote.textContent = "Valor à vista (Pix) dos cursos com preço fechado. Turmas e datas confirmadas pela FHENIX no WhatsApp.";
    } else if(consultaTrainings.length || consultSelected.length){
      totalNote.textContent = "Seu pedido tem apenas itens sob consulta — a FHENIX retorna com a proposta após o diagnóstico, sem compromisso.";
    } else {
      totalNote.textContent = "Selecione ao menos um treinamento para ver o valor.";
    }
  }

  renderSummary();

  function sendWhats(){
    var empresa = document.getElementById("empresa").value.trim();
    var cidade = document.getElementById("cidade").value.trim();
    var obs = document.getElementById("obs").value.trim();

    var priced = [];
    var consultaTrainings = [];
    var total = 0;
    var students = 0;
    TRAININGS.forEach(function(t){
      var q = qty[t.id];
      if(q<=0) return;
      students += q;
      if(t.pricePix !== null){
        var p = getPrice(t);
        total += p*q;
        priced.push("• "+t.name+" — "+q+" aluno(s) × "+fmt(p)+" = "+fmt(p*q));
      } else {
        consultaTrainings.push("• "+t.name+" — "+q+" aluno(s) (sob consulta)");
      }
    });
    var consultSelected = CONSULT.filter(function(c){ return selectedConsult[c.id]; });

    if(priced.length===0 && consultaTrainings.length===0 && consultSelected.length===0){
      showToast("Selecione ao menos um treinamento ou serviço para enviar.");
      window.scrollTo({top:0, behavior:"smooth"});
      return;
    }

    var lines = [];
    lines.push("Olá, FHENIX! Montei meu orçamento na calculadora e quero uma proposta:");
    lines.push("");
    if(empresa) lines.push("🏢 Empresa: "+empresa);
    if(cidade) lines.push("📍 Cidade: "+cidade);
    lines.push("👥 Colaboradores: "+companySize);
    lines.push("");
    if(priced.length){
      lines.push("📚 *Treinamentos com preço fechado:*");
      priced.forEach(function(x){ lines.push(x); });
      lines.push("");
    }
    if(consultaTrainings.length){
      lines.push("📚 *Treinamentos sob consulta:*");
      consultaTrainings.forEach(function(x){ lines.push(x); });
      lines.push("");
    }
    if(consultSelected.length){
      lines.push("🛡️ *Consultoria / serviços (sob consulta):*");
      consultSelected.forEach(function(c){ lines.push("• "+c.name+" — "+c.desc); });
      lines.push("");
    }
    if(total>0){
      lines.push("💰 *Total estimado ("+(payment==="pix"?"Pix / à vista":"Cartão")+"): "+fmt(total)+"*");
      lines.push("Total de alunos nos cursos: "+students);
    } else {
      lines.push("💰 Itens sob consulta — aguardo a proposta após o diagnóstico.");
    }
    if(obs){ lines.push(""); lines.push("📝 Obs.: "+obs); }
    lines.push("");
    lines.push("Podem me passar as próximas turmas e a proposta completa? Obrigado!");

    var url = "https://wa.me/"+WHATS+"?text="+encodeURIComponent(lines.join("\n"));
    window.open(url, "_blank");
  }
  document.getElementById("ctaWhats").addEventListener("click", sendWhats);
  var stickyBtn = document.getElementById("ctaWhatsSticky");
  if(stickyBtn) stickyBtn.addEventListener("click", sendWhats);

  // live re-render when typing company (no storage, just keeps summary context fresh)
  ["empresa","cidade","obs"].forEach(function(id){
    document.getElementById(id).addEventListener("input", function(){ /* in-memory only */ });
  });
})();