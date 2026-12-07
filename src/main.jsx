import React, { useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import { Radar, Search, Bookmark, BookmarkCheck, GraduationCap, ShieldCheck, AlertCircle, BriefcaseBusiness, MapPin, ChevronRight, Menu, X, SlidersHorizontal, Target, BookOpen, CalendarDays, ExternalLink } from "lucide-react";
import "./style.css";

const initialOpportunities = [
  { id: 1, title: "Perito Criminal — Informática", org: "Polícias Científicas estaduais", region: "Pernambuco", area: "Perícia", status: "Monitorar", description: "Atuação potencial em análise de evidências digitais, sistemas e informática forense.", warning: "A graduação em ADS precisa estar expressamente contemplada no edital.", tags: ["Informática forense", "Evidências digitais"] },
  { id: 2, title: "Perito Criminal Federal — TI", org: "Polícia Federal", region: "Federal", area: "Perícia", status: "Monitorar", description: "Trilha de investigação digital, exames computacionais e evidências eletrônicas.", warning: "Verifique a especialidade e a lista de graduações aceitas no edital.", tags: ["Computação", "Investigação digital"] },
  { id: 3, title: "Analista de Tecnologia da Informação", org: "Órgãos federais e estaduais", region: "Federal", area: "TI", status: "Pesquisar", description: "Desenvolvimento, infraestrutura, banco de dados, segurança e sistemas.", warning: "Alguns editais aceitam qualquer graduação; outros exigem formação específica.", tags: ["Desenvolvimento", "Infraestrutura"] },
  { id: 4, title: "Analista Judiciário — Tecnologia da Informação", org: "Tribunais e órgãos do Judiciário", region: "Pernambuco", area: "TI", status: "Pesquisar", description: "Desenvolvimento de sistemas, governança, suporte e infraestrutura.", warning: "Confira se o edital exige graduação específica em computação ou aceita ADS.", tags: ["Tribunais", "Sistemas"] },
  { id: 5, title: "Perito Criminal — Computação", org: "Polícias Científicas de outros estados", region: "Federal", area: "Perícia", status: "Monitorar", description: "Oportunidades em outros estados com especialidades ligadas à computação.", warning: "Cada estado define suas próprias graduações e especialidades.", tags: ["Perícia", "Computação"] }
];

function App() {
  const [tab, setTab] = useState("radar");
  const [region, setRegion] = useState("Todos");
  const [area, setArea] = useState("Todas");
  const [query, setQuery] = useState("");
  const [saved, setSaved] = useState(() => {
    try { return JSON.parse(localStorage.getItem("radar-tech-saved") || "[]"); } catch { return []; }
  });
  const [profile, setProfile] = useState("Análise e Desenvolvimento de Sistemas");
  const [goal, setGoal] = useState("Perícia criminal e informática forense");
  const [mobileMenu, setMobileMenu] = useState(false);

  function toggleSaved(id) {
    setSaved(current => {
      const next = current.includes(id) ? current.filter(x => x !== id) : [...current, id];
      localStorage.setItem("radar-tech-saved", JSON.stringify(next));
      return next;
    });
  }

  const filtered = useMemo(() => initialOpportunities.filter(item =>
    (region === "Todos" || item.region === region) &&
    (area === "Todas" || item.area === area) &&
    `${item.title} ${item.org} ${item.description}`.toLowerCase().includes(query.toLowerCase())
  ), [region, area, query]);

  const savedItems = initialOpportunities.filter(item => saved.includes(item.id));

  return (
    <div className="app-shell">
      <aside className={`sidebar ${mobileMenu ? "open" : ""}`}>
        <div className="brand">
          <div className="brand-icon"><Radar size={23}/></div>
          <div><strong>RADAR TECH</strong><span>Carreira pública e tecnologia</span></div>
          <button className="mobile-close" onClick={() => setMobileMenu(false)}><X/></button>
        </div>
        <div className="profile-mini">
          <div className="avatar"><GraduationCap size={20}/></div>
          <div><strong>Seu perfil</strong><span>Formação em ADS</span></div>
        </div>
        <nav>
          <button className={tab === "radar" ? "active" : ""} onClick={() => {setTab("radar");setMobileMenu(false)}}><Radar/> Radar de oportunidades</button>
          <button className={tab === "saved" ? "active" : ""} onClick={() => {setTab("saved");setMobileMenu(false)}}><Bookmark/> Minhas oportunidades <span className="nav-count">{saved.length}</span></button>
          <button className={tab === "profile" ? "active" : ""} onClick={() => {setTab("profile");setMobileMenu(false)}}><Target/> Meu perfil</button>
        </nav>
        <div className="sidebar-bottom">
          <div className="privacy-note"><ShieldCheck size={17}/><span>Compatibilidade sempre sujeita à conferência do edital oficial.</span></div>
          <span className="version">RADAR TECH · VERSÃO 1.0</span>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <button className="menu-toggle" onClick={() => setMobileMenu(true)}><Menu/></button>
          <div className="breadcrumb">Radar Tech <ChevronRight size={15}/> <span>{tab === "radar" ? "Oportunidades" : tab === "saved" ? "Salvos" : "Perfil"}</span></div>
          <div className="top-profile"><span className="online-dot"/> Perfil ADS <div className="avatar small"><GraduationCap size={16}/></div></div>
        </header>

        <section className="content">
          {tab === "radar" && <>
            <div className="hero">
              <div className="hero-copy">
                <div className="eyebrow"><span/> RADAR DE CONCURSOS</div>
                <h1>Sua próxima oportunidade começa <em>aqui.</em></h1>
                <p>Encontre caminhos na carreira pública que conversem com sua formação em tecnologia.</p>
                <button className="hero-button" onClick={() => document.getElementById("opportunities").scrollIntoView({behavior:"smooth"})}>Explorar oportunidades <ChevronRight size={17}/></button>
              </div>
              <div className="hero-art"><div className="radar-circle c1"/><div className="radar-circle c2"/><div className="radar-circle c3"/><div className="radar-sweep"/><div className="radar-center"><Radar size={39}/></div><span className="radar-ping p1"/><span className="radar-ping p2"/></div>
              <div className="hero-foot"><span><MapPin size={14}/> Pernambuco e oportunidades federais</span><span><GraduationCap size={14}/> Perfil: ADS</span></div>
            </div>

            <div className="stats">
              <div className="stat-card"><div className="stat-icon blue"><BriefcaseBusiness/></div><div><strong>05</strong><span>Trilhas no radar</span></div></div>
              <div className="stat-card"><div className="stat-icon green"><BookmarkCheck/></div><div><strong>{String(saved.length).padStart(2,"0")}</strong><span>Oportunidades salvas</span></div></div>
              <div className="stat-card"><div className="stat-icon violet"><MapPin/></div><div><strong>02</strong><span>Regiões acompanhadas</span></div></div>
            </div>

            <div className="section-heading" id="opportunities">
              <div><div className="eyebrow dark">SELEÇÃO DE CARREIRAS</div><h2>Oportunidades para acompanhar</h2><p>Trilhas de cargos que podem ter relação com sua formação.</p></div>
              <div className="result-count">{filtered.length} resultados</div>
            </div>

            <div className="filters">
              <div className="search-box"><Search size={18}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Buscar cargo, órgão ou área..."/></div>
              <div className="filter-select"><SlidersHorizontal size={16}/><select value={region} onChange={e=>setRegion(e.target.value)}><option value="Todos">Todas as regiões</option><option value="Pernambuco">Pernambuco</option><option value="Federal">Federal / outros estados</option></select></div>
              <div className="filter-select"><select value={area} onChange={e=>setArea(e.target.value)}><option value="Todas">Todas as áreas</option><option value="Perícia">Perícia criminal</option><option value="TI">Tecnologia da informação</option></select></div>
            </div>

            <div className="opportunity-list">
              {filtered.map(item=><OpportunityCard key={item.id} item={item} saved={saved.includes(item.id)} onSave={()=>toggleSaved(item.id)}/>)}
              {filtered.length===0 && <div className="empty">Nenhuma oportunidade encontrada com esses filtros.</div>}
            </div>
          </>}

          {tab === "saved" && <>
            <div className="page-heading"><div className="eyebrow dark">SUA LISTA</div><h1>Minhas oportunidades</h1><p>Carreiras que você marcou para acompanhar.</p></div>
            <div className="opportunity-list">{savedItems.map(item=><OpportunityCard key={item.id} item={item} saved onSave={()=>toggleSaved(item.id)}/>)}
            {savedItems.length===0 && <div className="empty"><Bookmark size={28}/><strong>Nenhuma oportunidade salva</strong><span>Volte ao radar e salve as carreiras que deseja acompanhar.</span><button className="primary-button" onClick={()=>setTab("radar")}>Explorar radar</button></div>}</div>
          </>}

          {tab === "profile" && <>
            <div className="page-heading"><div className="eyebrow dark">PERSONALIZAÇÃO</div><h1>Meu perfil profissional</h1><p>Use suas informações para orientar a análise de compatibilidade.</p></div>
            <div className="profile-form">
              <label>Formação acadêmica<input value={profile} onChange={e=>setProfile(e.target.value)}/></label>
              <label>Objetivo profissional<select value={goal} onChange={e=>setGoal(e.target.value)}><option>Perícia criminal e informática forense</option><option>Desenvolvimento e engenharia de software</option><option>Segurança da informação</option><option>Tecnologia da informação em órgãos públicos</option><option>Todas as áreas de tecnologia</option></select></label>
              <div className="profile-summary"><GraduationCap size={22}/><div><strong>Seu direcionamento</strong><span>{profile || "Formação não informada"}</span><span>{goal}</span></div></div>
              <p className="form-hint">Nesta primeira versão, as informações ficam no estado da página. A persistência do perfil será adicionada em uma próxima etapa.</p>
            </div>
          </>}
          <footer><span>© 2026 Radar Tech</span><span>Informações ilustrativas · Consulte sempre os editais oficiais</span></footer>
        </section>
      </main>
    </div>
  );
}

function OpportunityCard({item, saved, onSave}) {
  return <article className="op-card">
    <div className="op-top"><span className={`area-pill ${item.area==="Perícia"?"pericia":"ti"}`}>{item.area==="Perícia"?"Perícia criminal":"Tecnologia da informação"}</span><span className="region-label"><MapPin size={13}/>{item.region}</span></div>
    <div className="op-main"><div><h3>{item.title}</h3><p className="org">{item.org}</p></div><button className={`save-button ${saved?"saved":""}`} onClick={onSave}>{saved?<BookmarkCheck size={17}/>:<Bookmark size={17}/>}<span>{saved?"Salvo":"Salvar"}</span></button></div>
    <p className="op-description">{item.description}</p>
    <div className="warning"><AlertCircle size={16}/><span><strong>Atenção à compatibilidade:</strong> {item.warning}</span></div>
    <div className="op-bottom"><div className="tags">{item.tags.map(tag=><span key={tag}>{tag}</span>)}</div><span className="status">{item.status}</span></div>
  </article>;
}

createRoot(document.getElementById("root")).render(<App/>);