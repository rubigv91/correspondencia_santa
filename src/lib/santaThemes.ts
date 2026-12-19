import type { SantaThemeId } from "@/lib/santa";

export interface SantaThemeConfig {
  id: SantaThemeId;
  nombreCorto: string;
  etiqueta: string;
  icono: string;
  badgeHeader: string;
  subtituloHeader: string;
  tituloFormulario: string;
  subtituloFormulario: string;
  iconoFormulario: string;
  placeholderCarta: string;
  textoBoton: string;
  tituloBuzon: string;
  textoCargaDetalle: string;
  etiquetaPostcard: string;
  despedidaFirma: string;
  selloFinal: string;
  classes: {
    headerBg: string;
    topBar: string;
    avatarRing: string;
    avatarBg: string;
    badge: string;
    headerTitle: string;
    headerSub: string;
    counterBox: string;
    counterIcon: string;
    counterNumber: string;
    counterLabel: string;
    dockCardActive: string;
    dockCardIdle: string;
    dockLabelActive: string;
    dockLabelIdle: string;
    panelBg: string;
    panelDivider: string;
    panelTitle: string;
    panelSub: string;
    panelIconBox: string;
    label: string;
    input: string;
    chipTitle: string;
    chip: string;
    charCount: string;
    charCountWarn: string;
    errorBox: string;
    submitBtn: string;
    mailboxHeader: string;
    mailboxTitle: string;
    mailboxPill: string;
    tabActive: string;
    tabIdle: string;
    tabBadgeActive: string;
    tabBadgeIdle: string;
    emptyBox: string;
    emptyIcon: string;
    emptyTitle: string;
    emptyText: string;
    listItemActive: string;
    listItemIdle: string;
    listName: string;
    listMeta: string;
    listExcerpt: string;
    listBtn: string;
    refreshBtn: string;
    postcardAccent: string;
    postcardBadge: string;
    footer: string;
  };
}

export const SANTA_THEMES: SantaThemeConfig[] = [
  {
    id: "clasico",
    nombreCorto: "Clásico",
    etiqueta: "Tradicional",
    icono: "🎅",
    badgeHeader: "Servicio Postal del Polo Norte",
    subtituloHeader:
      "Envía tu carta navideña al taller de los elfos y recibe una postal manuscrita.",
    tituloFormulario: "Escribe tu carta",
    subtituloFormulario: "Cuéntale a Santa tus deseos o agradecimientos.",
    iconoFormulario: "🕯️",
    placeholderCarta: "Querido Santa, este año quiero contarte...",
    textoBoton: "Enviar carta al Polo Norte",
    tituloBuzon: "Buzón Postal Navideño",
    textoCargaDetalle:
      "El correo exprés está cruzando las nubes nevadas rumbo al escritorio de Santa.",
    etiquetaPostcard: "Postal Oficial • Polo Norte",
    despedidaFirma: "Con cariño desde el taller,",
    selloFinal: "Sello de Lacre Real",
    classes: {
      headerBg:
        "bg-gradient-to-r from-[#580c0c] via-[#7f1d1d] to-[#580c0c] border-[#d97706]",
      topBar: "bg-gradient-to-r from-[#0f3d22] via-[#eab308] to-[#0f3d22]",
      avatarRing: "bg-gradient-to-br from-[#eab308] to-[#b45309]",
      avatarBg: "bg-[#0f3d22] border-[#580c0c]",
      badge: "bg-[#0f3d22] border-[#eab308]/60 text-[#fde68a]",
      headerTitle: "font-serif-holiday text-[#fffdf8]",
      headerSub: "text-[#fde68a]/95",
      counterBox: "bg-[#470a0a]/90 border-[#eab308]/45",
      counterIcon: "bg-[#0f3d22] border-[#eab308]/60",
      counterNumber: "text-[#fffdf8]",
      counterLabel: "text-[#fde68a]",
      dockCardActive:
        "bg-[#fcf5e5] border-[#b45309] text-[#6b1111] shadow-xl ring-2 ring-[#eab308]/50",
      dockCardIdle:
        "bg-[#fffaf0]/95 border-[#c9a977] text-[#3d281e] hover:border-[#7f1d1d] shadow-md",
      dockLabelActive: "text-[#0f3d22]",
      dockLabelIdle: "text-[#785a46]",
      panelBg: "bg-[#fcf5e5]/95 border-[#c9a977]",
      panelDivider: "border-[#dcc49e]",
      panelTitle: "font-serif-holiday text-[#6b1111]",
      panelSub: "text-[#543e33]",
      panelIconBox: "bg-[#0f3d22] border-[#d97706] text-[#fde68a]",
      label: "text-[#221410]",
      input:
        "bg-[#fffdf8] border-[#c9a977] text-[#221410] placeholder:text-[#8c7260] focus:border-[#7f1d1d]",
      chipTitle: "text-[#0f3d22]",
      chip: "bg-[#f0fdf4] border-[#14532d]/30 text-[#0f3d22] hover:bg-[#0f3d22] hover:text-white",
      charCount: "text-[#543e33]",
      charCountWarn: "text-[#821717]",
      errorBox: "bg-[#fef2f2] border-[#9b1c1c]/40 text-[#7f1d1d]",
      submitBtn:
        "bg-gradient-to-r from-[#6b1111] via-[#821717] to-[#6b1111] border-[#d97706]/70 text-[#fffdf8]",
      mailboxHeader:
        "bg-gradient-to-r from-[#0b311b] via-[#0f3d22] to-[#0b311b] border-[#d97706]",
      mailboxTitle: "font-serif-holiday text-[#fef3c7]",
      mailboxPill: "bg-white/15 border-[#fde68a]/40 text-[#fde68a]",
      tabActive: "bg-[#fcf5e5] text-[#6b1111] border-[#c9a977]",
      tabIdle: "text-[#fde68a] border-transparent hover:bg-white/10",
      tabBadgeActive: "bg-[#6b1111] text-[#fde68a]",
      tabBadgeIdle: "bg-white/20 text-white",
      emptyBox: "bg-[#f4e7ce]/80 border-[#c9a977]",
      emptyIcon: "bg-[#0f3d22]/15 border-[#0f3d22]/25",
      emptyTitle: "font-serif-holiday text-[#6b1111]",
      emptyText: "text-[#543e33]",
      listItemActive: "bg-[#fef2f2] border-[#7f1d1d]",
      listItemIdle: "bg-[#fffdf8] border-[#dcc49e] hover:border-[#b45309]",
      listName: "text-[#221410]",
      listMeta: "text-[#543e33]",
      listExcerpt: "text-[#3d281e]",
      listBtn: "bg-[#0f3d22] hover:bg-[#14532d] text-[#fef3c7]",
      refreshBtn:
        "bg-[#fffdf8] border-[#c9a977] text-[#221410] hover:bg-[#f4e7ce]",
      postcardAccent: "text-[#6b1111]",
      postcardBadge: "bg-[#fef3c7] border-[#d97706]/60 text-[#78350f]",
      footer: "bg-[#f6ebd4]/95 border-[#c9a977] text-[#543e33]",
    },
  },

  {
    id: "influencer",
    nombreCorto: "Influencer",
    etiqueta: "Viral • Live",
    icono: "📲",
    badgeHeader: "@santaclaus.oficial ✓ • EN VIVO",
    subtituloHeader:
      "Manda tu carta al DM oficial del Polo Norte y recibe una postal en modo viral.",
    tituloFormulario: "Manda tu carta / DM",
    subtituloFormulario: "Etiqueta tus deseos y sal en la postal del Live.",
    iconoFormulario: "✨",
    placeholderCarta:
      "POV: Le escribes a @santaclaus.oficial lo que más deseas esta Navidad...",
    textoBoton: "Enviar carta al Polo Norte",
    tituloBuzon: "Buzón VIP del Polo Norte",
    textoCargaDetalle:
      "El team de producción está editando tu postal personalizada en tiempo real.",
    etiquetaPostcard: "@santaclaus.oficial ✓ • Polo Norte",
    despedidaFirma: "Con las mejores vibras desde el Live,",
    selloFinal: "🔥 Viral • Top List",
    classes: {
      headerBg: "bg-[#101426]/95 border-white/15",
      topBar: "bg-gradient-to-r from-[#ff2d55] via-[#f59e0b] to-[#22d3ee]",
      avatarRing: "bg-gradient-to-tr from-[#ff2d55] via-[#f59e0b] to-[#22d3ee]",
      avatarBg: "bg-[#13182b] border-[#0b0e1a]",
      badge: "bg-[#ff2d55]/20 border-[#ff2d55]/60 text-[#fde68a]",
      headerTitle: "text-white",
      headerSub: "text-slate-300",
      counterBox:
        "bg-gradient-to-br from-[#ff2d55]/20 via-[#1a2038] to-[#22d3ee]/15 border-white/20",
      counterIcon: "bg-[#ff2d55]/25 border-[#ff2d55]/50",
      counterNumber: "text-white",
      counterLabel: "text-slate-300",
      dockCardActive:
        "bg-[#1a2038] border-[#22d3ee] text-white shadow-xl ring-2 ring-[#ff2d55]/45",
      dockCardIdle:
        "bg-[#13182b]/95 border-white/15 text-slate-200 hover:border-[#ff2d55] shadow-md",
      dockLabelActive: "text-[#22d3ee]",
      dockLabelIdle: "text-slate-400",
      panelBg: "bg-[#13182b]/95 border-white/15",
      panelDivider: "border-white/10",
      panelTitle: "text-white",
      panelSub: "text-slate-300",
      panelIconBox:
        "bg-gradient-to-br from-[#ff2d55] to-[#f59e0b] border-white/20 text-white",
      label: "text-slate-100",
      input:
        "bg-[#0b0e1a] border-white/15 text-white placeholder:text-slate-400 focus:border-[#22d3ee]",
      chipTitle: "text-[#22d3ee]",
      chip: "bg-white/5 border-white/15 text-slate-100 hover:bg-[#ff2d55] hover:border-[#ff2d55] hover:text-white",
      charCount: "text-slate-300",
      charCountWarn: "text-[#ff6b81]",
      errorBox: "bg-[#ff2d55]/15 border-[#ff2d55]/60 text-rose-100",
      submitBtn:
        "bg-gradient-to-r from-[#ff2d55] via-[#e11d48] to-[#f59e0b] border-white/20 text-white",
      mailboxHeader:
        "bg-gradient-to-r from-[#181f38] via-[#1d2542] to-[#181f38] border-white/15",
      mailboxTitle: "text-white",
      mailboxPill: "bg-emerald-500/15 border-emerald-400/35 text-emerald-300",
      tabActive: "bg-[#13182b] text-[#22d3ee] border-white/15",
      tabIdle: "text-slate-300 border-transparent hover:bg-white/5",
      tabBadgeActive: "bg-[#ff2d55] text-white",
      tabBadgeIdle: "bg-white/15 text-slate-200",
      emptyBox: "bg-[#0b0e1a]/75 border-white/20",
      emptyIcon: "bg-[#ff2d55]/20 border-white/15",
      emptyTitle: "text-white",
      emptyText: "text-slate-300",
      listItemActive: "bg-[#22d3ee]/10 border-[#22d3ee]",
      listItemIdle: "bg-[#0b0e1a]/75 border-white/10 hover:border-white/25",
      listName: "text-white",
      listMeta: "text-slate-400",
      listExcerpt: "text-slate-200",
      listBtn: "bg-[#22d3ee] hover:bg-[#06b6d4] text-[#0b0e1a]",
      refreshBtn: "bg-white/5 border-white/15 text-white hover:bg-white/15",
      postcardAccent: "text-[#be123c]",
      postcardBadge: "bg-cyan-100 border-cyan-300 text-cyan-900",
      footer: "bg-[#101426]/95 border-white/10 text-slate-400",
    },
  },

  {
    id: "gamer",
    nombreCorto: "Gamer",
    etiqueta: "Esports • RGB",
    icono: "🎮",
    badgeHeader: "SERVER POLO NORTE • 0 MS PING",
    subtituloHeader:
      "Envía tu quest navideña al squad de elfos y desbloquea una postal legendaria.",
    tituloFormulario: "Nueva Quest Navideña",
    subtituloFormulario: "Completa los datos para farmear tu loot de Navidad.",
    iconoFormulario: "⚡",
    placeholderCarta:
      "GG Santa, esta temporada subí de nivel y mi deseo legendario es...",
    textoBoton: "Enviar carta al Polo Norte",
    tituloBuzon: "Lobby & Buzón RGB",
    textoCargaDetalle:
      "El squad de elfos está compilando tu postal sin lag a 240 FPS.",
    etiquetaPostcard: "LOOT LEGENDARIO • SERVER POLO NORTE",
    despedidaFirma: "GG WP desde el servidor principal,",
    selloFinal: "+9999 XP • Verificado",
    classes: {
      headerBg: "bg-[#110e22]/95 border-[#7c3aed]/50",
      topBar: "bg-gradient-to-r from-[#9333ea] via-[#06b6d4] to-[#22c55e]",
      avatarRing: "bg-gradient-to-tr from-[#9333ea] via-[#06b6d4] to-[#22c55e]",
      avatarBg: "bg-[#141225] border-[#090912]",
      badge: "bg-[#22c55e]/15 border-[#22c55e]/60 text-[#86efac]",
      headerTitle: "text-white",
      headerSub: "text-purple-200",
      counterBox: "bg-[#191533] border-[#7c3aed]/60",
      counterIcon: "bg-[#9333ea]/25 border-[#a855f7]/60",
      counterNumber: "text-[#4ade80]",
      counterLabel: "text-purple-200",
      dockCardActive:
        "bg-[#1d1738] border-[#22c55e] text-white shadow-xl ring-2 ring-[#9333ea]/50",
      dockCardIdle:
        "bg-[#141225]/95 border-[#7c3aed]/40 text-purple-100 hover:border-[#22c55e] shadow-md",
      dockLabelActive: "text-[#4ade80]",
      dockLabelIdle: "text-purple-300",
      panelBg: "bg-[#141225]/95 border-[#7c3aed]/50",
      panelDivider: "border-[#7c3aed]/30",
      panelTitle: "text-white",
      panelSub: "text-purple-200",
      panelIconBox:
        "bg-[#9333ea] border-[#22c55e]/60 text-white",
      label: "text-purple-100",
      input:
        "bg-[#090912] border-[#7c3aed]/50 text-white placeholder:text-purple-300/60 focus:border-[#22c55e]",
      chipTitle: "text-[#4ade80]",
      chip: "bg-[#1e1938] border-[#7c3aed]/50 text-purple-100 hover:bg-[#22c55e] hover:border-[#22c55e] hover:text-[#090912]",
      charCount: "text-purple-300",
      charCountWarn: "text-[#fb7185]",
      errorBox: "bg-rose-950/70 border-rose-500/70 text-rose-100",
      submitBtn:
        "bg-gradient-to-r from-[#7c3aed] via-[#9333ea] to-[#0891b2] border-[#22c55e]/70 text-white",
      mailboxHeader: "bg-[#1a1533] border-[#7c3aed]/50",
      mailboxTitle: "text-white",
      mailboxPill: "bg-[#22c55e]/15 border-[#22c55e]/50 text-[#86efac]",
      tabActive: "bg-[#141225] text-[#4ade80] border-[#7c3aed]/50",
      tabIdle: "text-purple-200 border-transparent hover:bg-white/5",
      tabBadgeActive: "bg-[#22c55e] text-[#090912]",
      tabBadgeIdle: "bg-purple-500/30 text-purple-100",
      emptyBox: "bg-[#090912]/80 border-[#7c3aed]/40",
      emptyIcon: "bg-[#9333ea]/25 border-[#7c3aed]/50",
      emptyTitle: "text-white",
      emptyText: "text-purple-200",
      listItemActive: "bg-[#22c55e]/10 border-[#22c55e]",
      listItemIdle:
        "bg-[#090912]/75 border-[#7c3aed]/35 hover:border-[#06b6d4]",
      listName: "text-white",
      listMeta: "text-purple-300",
      listExcerpt: "text-slate-200",
      listBtn: "bg-[#22c55e] hover:bg-[#16a34a] text-[#090912]",
      refreshBtn:
        "bg-[#1e1938] border-[#7c3aed]/50 text-white hover:bg-[#7c3aed]/40",
      postcardAccent: "text-[#6d28d9]",
      postcardBadge: "bg-purple-100 border-purple-300 text-purple-900",
      footer: "bg-[#110e22]/95 border-[#7c3aed]/35 text-purple-300",
    },
  },

  {
    id: "britanico",
    nombreCorto: "Británico",
    etiqueta: "Royal Post",
    icono: "🎩",
    badgeHeader: "ROYAL NORTH POLE MAIL • FIRST CLASS",
    subtituloHeader:
      "Remita su carta con puntualidad británica y reciba correspondencia real.",
    tituloFormulario: "Redacte su misiva",
    subtituloFormulario: "Servicio postal de primera clase para sus deseos.",
    iconoFormulario: "☕",
    placeholderCarta:
      "Estimado Sir Santa, durante el té de las cinco quisiera pedirle...",
    textoBoton: "Enviar carta al Polo Norte",
    tituloBuzon: "Buzón Real del Polo Norte",
    textoCargaDetalle:
      "Los elfos del Royal Workshop preparan el lacre con puntualidad británica.",
    etiquetaPostcard: "BY ROYAL APPOINTMENT • NORTH POLE",
    despedidaFirma: "Con los más distinguidos saludos,",
    selloFinal: "Crown First Class",
    classes: {
      headerBg:
        "bg-gradient-to-r from-[#0a1933] via-[#0f2447] to-[#0a1933] border-[#b48a28]",
      topBar: "bg-gradient-to-r from-[#b91c1c] via-[#d4af37] to-[#b91c1c]",
      avatarRing: "bg-gradient-to-br from-[#d4af37] to-[#b91c1c]",
      avatarBg: "bg-[#0f2447] border-[#0a1933]",
      badge: "bg-[#b91c1c] border-[#f3d37a]/60 text-white",
      headerTitle: "font-serif-holiday text-white",
      headerSub: "text-slate-200",
      counterBox: "bg-[#0a1933]/90 border-[#d4af37]/50",
      counterIcon: "bg-[#b91c1c] border-[#d4af37]/60",
      counterNumber: "text-white",
      counterLabel: "text-[#f3d37a]",
      dockCardActive:
        "bg-[#fffdf9] border-[#b91c1c] text-[#0f2447] shadow-xl ring-2 ring-[#d4af37]/50",
      dockCardIdle:
        "bg-[#faf7f0]/95 border-[#1e3a5f]/35 text-[#102038] hover:border-[#b91c1c] shadow-md",
      dockLabelActive: "text-[#b91c1c]",
      dockLabelIdle: "text-[#475569]",
      panelBg: "bg-[#fffdf9]/95 border-[#1e3a5f]/30",
      panelDivider: "border-[#cbd5e1]",
      panelTitle: "font-serif-holiday text-[#0f2447]",
      panelSub: "text-[#334155]",
      panelIconBox: "bg-[#b91c1c] border-[#d4af37] text-white",
      label: "text-[#102038]",
      input:
        "bg-white border-[#94a3b8] text-[#102038] placeholder:text-[#64748b] focus:border-[#0f2447]",
      chipTitle: "text-[#b91c1c]",
      chip: "bg-[#eff6ff] border-[#1e3a5f]/25 text-[#0f2447] hover:bg-[#0f2447] hover:text-white",
      charCount: "text-[#475569]",
      charCountWarn: "text-[#b91c1c]",
      errorBox: "bg-red-50 border-red-300 text-red-900",
      submitBtn:
        "bg-gradient-to-r from-[#b91c1c] via-[#991b1b] to-[#b91c1c] border-[#d4af37]/70 text-white",
      mailboxHeader: "bg-[#0f2447] border-[#d4af37]",
      mailboxTitle: "font-serif-holiday text-white",
      mailboxPill: "bg-[#b91c1c] border-[#f3d37a]/50 text-white",
      tabActive: "bg-[#fffdf9] text-[#0f2447] border-[#cbd5e1]",
      tabIdle: "text-slate-200 border-transparent hover:bg-white/10",
      tabBadgeActive: "bg-[#b91c1c] text-white",
      tabBadgeIdle: "bg-white/20 text-white",
      emptyBox: "bg-[#f3efe6] border-[#1e3a5f]/30",
      emptyIcon: "bg-[#0f2447]/10 border-[#0f2447]/20",
      emptyTitle: "font-serif-holiday text-[#0f2447]",
      emptyText: "text-[#334155]",
      listItemActive: "bg-[#eff6ff] border-[#0f2447]",
      listItemIdle: "bg-white border-[#cbd5e1] hover:border-[#b91c1c]",
      listName: "text-[#102038]",
      listMeta: "text-[#475569]",
      listExcerpt: "text-[#1e293b]",
      listBtn: "bg-[#0f2447] hover:bg-[#1e3a5f] text-white",
      refreshBtn:
        "bg-white border-[#94a3b8] text-[#102038] hover:bg-[#f3efe6]",
      postcardAccent: "text-[#0f2447]",
      postcardBadge: "bg-blue-50 border-blue-300 text-blue-950",
      footer: "bg-[#f3efe6]/95 border-[#cbd5e1] text-[#334155]",
    },
  },

  {
    id: "negro",
    nombreCorto: "Negro",
    etiqueta: "Noir • Gala",
    icono: "🖤",
    badgeHeader: "COLECCIÓN NOIR • POLO NORTE",
    subtituloHeader:
      "Correspondencia navideña de gala con estética sobria en negro y oro.",
    tituloFormulario: "Carta Edición Noir",
    subtituloFormulario: "Escribe tu mensaje para nuestra edición de medianoche.",
    iconoFormulario: "✦",
    placeholderCarta:
      "Santa Noir, para cerrar este año con elegancia deseo...",
    textoBoton: "Enviar carta al Polo Norte",
    tituloBuzon: "Buzón Privado Noir",
    textoCargaDetalle:
      "Los elfos artesanos sellan tu postal en negro mate y oro champaña.",
    etiquetaPostcard: "ÉDITION NOIR • POLO NORTE",
    despedidaFirma: "Con elegancia desde la medianoche,",
    selloFinal: "✦ Sello Obsidiana",
    classes: {
      headerBg: "bg-[#0d0d11]/95 border-[#d4af37]/50",
      topBar: "bg-gradient-to-r from-[#27272a] via-[#d4af37] to-[#27272a]",
      avatarRing: "bg-gradient-to-br from-[#d4af37] to-[#52525b]",
      avatarBg: "bg-[#09090b] border-[#050507]",
      badge: "bg-[#18181b] border-[#d4af37]/60 text-[#f3d37a]",
      headerTitle: "font-serif-holiday text-white",
      headerSub: "text-zinc-300",
      counterBox: "bg-[#141418] border-[#d4af37]/45",
      counterIcon: "bg-[#1f1f24] border-[#d4af37]/50",
      counterNumber: "text-[#f3d37a]",
      counterLabel: "text-zinc-300",
      dockCardActive:
        "bg-[#18181d] border-[#d4af37] text-white shadow-xl ring-2 ring-[#d4af37]/40",
      dockCardIdle:
        "bg-[#111115]/95 border-zinc-700 text-zinc-200 hover:border-[#d4af37] shadow-md",
      dockLabelActive: "text-[#f3d37a]",
      dockLabelIdle: "text-zinc-400",
      panelBg: "bg-[#121217]/95 border-zinc-700",
      panelDivider: "border-zinc-800",
      panelTitle: "font-serif-holiday text-white",
      panelSub: "text-zinc-300",
      panelIconBox: "bg-[#1f1f24] border-[#d4af37]/70 text-[#f3d37a]",
      label: "text-zinc-100",
      input:
        "bg-[#070709] border-zinc-700 text-white placeholder:text-zinc-500 focus:border-[#d4af37]",
      chipTitle: "text-[#f3d37a]",
      chip: "bg-zinc-900 border-zinc-700 text-zinc-100 hover:bg-[#d4af37] hover:border-[#d4af37] hover:text-black",
      charCount: "text-zinc-400",
      charCountWarn: "text-[#f3d37a]",
      errorBox: "bg-red-950/70 border-red-500/60 text-red-100",
      submitBtn:
        "bg-gradient-to-r from-[#27272a] via-[#18181b] to-[#27272a] border-[#d4af37] text-[#f3d37a] hover:brightness-125",
      mailboxHeader: "bg-[#0d0d11] border-[#d4af37]/50",
      mailboxTitle: "font-serif-holiday text-white",
      mailboxPill: "bg-[#18181b] border-[#d4af37]/50 text-[#f3d37a]",
      tabActive: "bg-[#121217] text-[#f3d37a] border-zinc-700",
      tabIdle: "text-zinc-400 border-transparent hover:bg-white/5",
      tabBadgeActive: "bg-[#d4af37] text-black",
      tabBadgeIdle: "bg-zinc-800 text-zinc-200",
      emptyBox: "bg-[#08080b] border-zinc-700",
      emptyIcon: "bg-zinc-900 border-[#d4af37]/40",
      emptyTitle: "font-serif-holiday text-white",
      emptyText: "text-zinc-300",
      listItemActive: "bg-zinc-900 border-[#d4af37]",
      listItemIdle: "bg-[#09090c] border-zinc-800 hover:border-zinc-600",
      listName: "text-white",
      listMeta: "text-zinc-400",
      listExcerpt: "text-zinc-200",
      listBtn: "bg-[#d4af37] hover:bg-[#eab308] text-black",
      refreshBtn:
        "bg-zinc-900 border-zinc-700 text-zinc-100 hover:border-[#d4af37]",
      postcardAccent: "text-[#18181b]",
      postcardBadge: "bg-zinc-900 border-[#d4af37] text-[#f3d37a]",
      footer: "bg-[#0d0d11]/95 border-zinc-800 text-zinc-400",
    },
  },

  {
    id: "pirata",
    nombreCorto: "Pirata",
    etiqueta: "Recomendado",
    icono: "🏴‍☠️",
    badgeHeader: "BARCO-TRINEO • TRAVESÍA POLAR",
    subtituloHeader:
      "Lanza tu mensaje en botella al Capitán Santa y recibe un mapa postal.",
    tituloFormulario: "Mensaje en Botella",
    subtituloFormulario: "Marca la X de tus deseos para la tripulación elfa.",
    iconoFormulario: "🧭",
    placeholderCarta:
      "¡Ahoy Capitán Santa! El tesoro que más deseo esta Navidad es...",
    textoBoton: "Enviar carta al Polo Norte",
    tituloBuzon: "Cofre Postal Bucanero",
    textoCargaDetalle:
      "Los elfos bucaneros navegan entre témpanos con tu mensaje en botella.",
    etiquetaPostcard: "CORREO BUCANERO • POLO NORTE",
    despedidaFirma: "Viento en popa desde la cubierta,",
    selloFinal: "⚓ Tesoro Verificado",
    classes: {
      headerBg:
        "bg-gradient-to-r from-[#26160d] via-[#3b2214] to-[#26160d] border-[#d97706]",
      topBar: "bg-gradient-to-r from-[#0f766e] via-[#f59e0b] to-[#0f766e]",
      avatarRing: "bg-gradient-to-br from-[#f59e0b] to-[#0f766e]",
      avatarBg: "bg-[#26160d] border-[#1a0f09]",
      badge: "bg-[#0f766e] border-[#f59e0b]/60 text-[#fef3c7]",
      headerTitle: "font-serif-holiday text-[#fffbeb]",
      headerSub: "text-amber-200/95",
      counterBox: "bg-[#1f110a]/90 border-[#f59e0b]/45",
      counterIcon: "bg-[#0f766e] border-[#f59e0b]/60",
      counterNumber: "text-[#fde68a]",
      counterLabel: "text-amber-200",
      dockCardActive:
        "bg-[#f9f0dc] border-[#0f766e] text-[#23150c] shadow-xl ring-2 ring-[#f59e0b]/50",
      dockCardIdle:
        "bg-[#f5e7cb]/95 border-[#8c6239]/50 text-[#3b2214] hover:border-[#0f766e] shadow-md",
      dockLabelActive: "text-[#0f766e]",
      dockLabelIdle: "text-[#785130]",
      panelBg: "bg-[#f9f0dc]/95 border-[#8c6239]/60",
      panelDivider: "border-[#d4b88c]",
      panelTitle: "font-serif-holiday text-[#5c260e]",
      panelSub: "text-[#5c4028]",
      panelIconBox: "bg-[#0f766e] border-[#f59e0b] text-[#fef3c7]",
      label: "text-[#23150c]",
      input:
        "bg-[#fffaf0] border-[#a88255] text-[#23150c] placeholder:text-[#8c6d51] focus:border-[#0f766e]",
      chipTitle: "text-[#0f766e]",
      chip: "bg-[#f0fdfa] border-[#0f766e]/35 text-[#115e59] hover:bg-[#0f766e] hover:text-white",
      charCount: "text-[#5c4028]",
      charCountWarn: "text-[#9a3412]",
      errorBox: "bg-red-50 border-red-400 text-red-900",
      submitBtn:
        "bg-gradient-to-r from-[#7c2d12] via-[#9a3412] to-[#0f766e] border-[#f59e0b]/70 text-white",
      mailboxHeader: "bg-[#0f514c] border-[#f59e0b]",
      mailboxTitle: "font-serif-holiday text-[#fef3c7]",
      mailboxPill: "bg-black/25 border-[#fde68a]/40 text-[#fde68a]",
      tabActive: "bg-[#f9f0dc] text-[#5c260e] border-[#8c6239]/60",
      tabIdle: "text-[#ccfbf1] border-transparent hover:bg-white/10",
      tabBadgeActive: "bg-[#7c2d12] text-[#fde68a]",
      tabBadgeIdle: "bg-white/20 text-white",
      emptyBox: "bg-[#efe0c2] border-[#8c6239]/50",
      emptyIcon: "bg-[#0f766e]/15 border-[#0f766e]/30",
      emptyTitle: "font-serif-holiday text-[#5c260e]",
      emptyText: "text-[#5c4028]",
      listItemActive: "bg-[#f0fdfa] border-[#0f766e]",
      listItemIdle: "bg-[#fffaf0] border-[#d4b88c] hover:border-[#0f766e]",
      listName: "text-[#23150c]",
      listMeta: "text-[#5c4028]",
      listExcerpt: "text-[#3b2214]",
      listBtn: "bg-[#0f766e] hover:bg-[#115e59] text-white",
      refreshBtn:
        "bg-[#fffaf0] border-[#a88255] text-[#23150c] hover:bg-[#efe0c2]",
      postcardAccent: "text-[#7c2d12]",
      postcardBadge: "bg-teal-100 border-teal-400 text-teal-900",
      footer: "bg-[#f0e1c4]/95 border-[#8c6239]/50 text-[#5c4028]",
    },
  },

  {
    id: "chef",
    nombreCorto: "Chef",
    etiqueta: "Recomendado",
    icono: "👨‍🍳",
    badgeHeader: "COCINA MÁGICA DEL POLO NORTE",
    subtituloHeader:
      "Manda tu carta al horno de galletas y recibe una postal recién horneada.",
    tituloFormulario: "Pedido a la Cocina",
    subtituloFormulario: "Cuéntale al Chef Santa los ingredientes de tu deseo.",
    iconoFormulario: "🍪",
    placeholderCarta:
      "Chef Santa, para esta Navidad quiero pedir una receta llena de...",
    textoBoton: "Enviar carta al Polo Norte",
    tituloBuzon: "Horno Postal Gourmet",
    textoCargaDetalle:
      "Los elfos pasteleros están horneando tu postal con canela y magia.",
    etiquetaPostcard: "COCINA DEL POLO NORTE • RECETA VIP",
    despedidaFirma: "Recién salido del horno navideño,",
    selloFinal: "★ Estrella Michelin Polar",
    classes: {
      headerBg:
        "bg-gradient-to-r from-[#6c220c] via-[#9a3412] to-[#6c220c] border-[#f59e0b]",
      topBar: "bg-gradient-to-r from-[#15803d] via-[#fbbf24] to-[#15803d]",
      avatarRing: "bg-gradient-to-br from-[#fbbf24] to-[#15803d]",
      avatarBg: "bg-[#7c2d12] border-[#4a1608]",
      badge: "bg-[#15803d] border-[#fde68a]/60 text-white",
      headerTitle: "font-serif-holiday text-white",
      headerSub: "text-amber-100",
      counterBox: "bg-[#571b09]/90 border-[#fbbf24]/50",
      counterIcon: "bg-[#15803d] border-[#fbbf24]/60",
      counterNumber: "text-white",
      counterLabel: "text-amber-200",
      dockCardActive:
        "bg-[#fffaf2] border-[#9a3412] text-[#7c2d12] shadow-xl ring-2 ring-[#15803d]/40",
      dockCardIdle:
        "bg-[#fff7ea]/95 border-[#d6a77a] text-[#432316] hover:border-[#9a3412] shadow-md",
      dockLabelActive: "text-[#15803d]",
      dockLabelIdle: "text-[#8a5a3b]",
      panelBg: "bg-[#fffaf2]/95 border-[#d6a77a]",
      panelDivider: "border-[#ebd2b4]",
      panelTitle: "font-serif-holiday text-[#7c2d12]",
      panelSub: "text-[#634130]",
      panelIconBox: "bg-[#15803d] border-[#f59e0b] text-white",
      label: "text-[#2a1810]",
      input:
        "bg-white border-[#d6a77a] text-[#2a1810] placeholder:text-[#9c7860] focus:border-[#9a3412]",
      chipTitle: "text-[#15803d]",
      chip: "bg-[#fff7ed] border-[#9a3412]/30 text-[#7c2d12] hover:bg-[#9a3412] hover:text-white",
      charCount: "text-[#634130]",
      charCountWarn: "text-[#b91c1c]",
      errorBox: "bg-red-50 border-red-300 text-red-900",
      submitBtn:
        "bg-gradient-to-r from-[#9a3412] via-[#c2410c] to-[#b45309] border-[#fde68a]/60 text-white",
      mailboxHeader: "bg-[#166534] border-[#f59e0b]",
      mailboxTitle: "font-serif-holiday text-[#fef3c7]",
      mailboxPill: "bg-black/20 border-[#fde68a]/40 text-[#fde68a]",
      tabActive: "bg-[#fffaf2] text-[#7c2d12] border-[#d6a77a]",
      tabIdle: "text-emerald-100 border-transparent hover:bg-white/10",
      tabBadgeActive: "bg-[#9a3412] text-white",
      tabBadgeIdle: "bg-white/20 text-white",
      emptyBox: "bg-[#faecd6] border-[#d6a77a]",
      emptyIcon: "bg-[#9a3412]/15 border-[#9a3412]/25",
      emptyTitle: "font-serif-holiday text-[#7c2d12]",
      emptyText: "text-[#634130]",
      listItemActive: "bg-[#fff7ed] border-[#9a3412]",
      listItemIdle: "bg-white border-[#ebd2b4] hover:border-[#9a3412]",
      listName: "text-[#2a1810]",
      listMeta: "text-[#634130]",
      listExcerpt: "text-[#432316]",
      listBtn: "bg-[#15803d] hover:bg-[#166534] text-white",
      refreshBtn:
        "bg-white border-[#d6a77a] text-[#2a1810] hover:bg-[#faecd6]",
      postcardAccent: "text-[#9a3412]",
      postcardBadge: "bg-amber-100 border-amber-400 text-amber-900",
      footer: "bg-[#faecd6]/95 border-[#d6a77a] text-[#634130]",
    },
  },
];

export const SANTA_THEME_MAP: Record<SantaThemeId, SantaThemeConfig> =
  SANTA_THEMES.reduce(
    (acc, theme) => {
      acc[theme.id] = theme;
      return acc;
    },
    {} as Record<SantaThemeId, SantaThemeConfig>
  );
