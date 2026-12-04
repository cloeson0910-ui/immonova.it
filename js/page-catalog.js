/* ============================================================================================
   PAGE_CATALOG -- unica fonte di verita' per l'elenco di tutte le pagine private concedibili.
   Usata da:
     - users.html (pannello Permessi: cosa si puo' concedere a un collaboratore)
     - dashboard.html (menu dinamico: cosa compare davvero nel menu di CHI sta navigando)
   Tenerla in un unico file evita che le due pagine finiscano per mostrare elenchi diversi
   (successo gia' una volta: "dove cazzo sono le 36 pagine?!" -- causato da due copie disallineate
   dello stesso elenco). Se aggiungi una pagina nuova al sito, aggiungila SOLO qui.

   Ogni voce:
     section  -- raggruppamento nel menu ("Attività" / "Agente" / "Dati" / "Gestione" / "Owner")
                 (04/12/2026: nuova sezione "Agente" = Valutazioni, Acquisizioni, Notizie, Note vocali; poi Zona)
     key      -- page_key stabile, e' anche il filename reale della pagina (es. "investors.html")
     label    -- etichetta italiana di default (fallback se la traduzione i18n non e' disponibile)
     i18nKey  -- chiave data-i18n gia' usata altrove per questa voce di menu, se esiste (per
                 riusare le traduzioni esistenti nel menu dinamico); null se non ne ha una propria
     family   -- (facoltativo) sottomenu dentro la sezione: le pagine con la stessa family
                 compaiono raggruppate sotto un'unica voce apribile (es. "Acquisizioni").
                 Senza family la pagina e' una voce singola. Se di una family e' concessa una
                 sola pagina, compare come voce singola.

   NOTA (27/10/2026) su "Log Accessi": la voce sotto compare nel menu Owner (quindi, nel
   funzionamento normale di questo catalogo, per chi ha is_platform_owner=true o un grant
   esplicito) -- ma access-logs.html fa ANCHE un controllo proprio, indipendente da questo menu,
   che blocca chiunque non sia esattamente claudio.romano@bluewin.ch, anche se per errore
   qualcuno venisse granted qui. Richiesta esplicita dell'utente: "solo per me non per tutti gli
   admin" -- il catalogo da solo non basterebbe a garantirlo (un altro owner futuro o un grant
   manuale lo vedrebbe comunque nel menu), quindi la vera barriera resta dentro la pagina stessa
   (vedi ALLOWED_EMAIL in access-logs.html) + la RLS sul DB, non questa voce di menu.

   NOTA (27/10/2026) su "Servizi Esterni": stesso discorso di "Log Accessi" -- la voce compare
   nel menu Owner ma access-logs.html-style gate (ALLOWED_EMAIL = claudio.romano@bluewin.ch)
   dentro servizi-esterni.html e' la vera barriera, visto che contiene informazioni di spesa/
   pagamenti. Nessuna RLS necessaria qui: la tabella e' scritta staticamente nel codice della
   pagina, non letta dal database.

   NOTA (02/11/2026): su richiesta esplicita del titolare, "Impostazioni Sito" e "Notifiche
   Broadcast" spostate da "Gestione" a "Owner" -- nel menu Gestione devono restare SOLO
   Richieste, Post Social, Utenti, Anteprima Responsive. Aggiunta anche "Contratto Partner"
   (pagina admin/contratto-partner.html, accordo di partnership editabile/stampabile/inviabile),
   riservata al titolare come le altre voci Owner -- vedi owner-pages-guard.js.

   NOTA (07/11/2026): aggiunto il campo "family" (sottomenu per famiglia nel menu della
   dashboard) e le pagine "Tutte le acquisizioni" (acquisizioni.html) e "Messaggi vocali"
   (voice-requests.html). Il mandato a vendere (mandato-vendita.html) NON e' nel menu: si apre
   sempre da una specifica acquisizione.
   ============================================================================================ */
var PAGE_CATALOG = [
  {section:"Attività", key:"calendar.html", label:"Calendario", i18nKey:"nav_calendar", family:"Comunicazioni team"},
  {section:"Attività", key:"diario.html", label:"Diario attività", i18nKey:null, family:"Comunicazioni team"},
  {section:"Attività", key:"diario-giorno.html", label:"Diario – Giornata", i18nKey:null, family:"Comunicazioni team"},
  {section:"Attività", key:"diario-gantt.html", label:"Diario – Gantt milestone", i18nKey:null, family:"Comunicazioni team"},
  {section:"Attività", key:"whatsapp.html", label:"WhatsApp", i18nKey:null, family:"Comunicazioni team"},
  {section:"Attività", key:"opportunities.html", label:"Immobili", i18nKey:"nav_opportunities", family:"Immobili"},
  {section:"Attività", key:"opportunity-form.html", label:"Nuova Opportunità", i18nKey:null, family:"Immobili"},
  {section:"Attività", key:"mandati.html", label:"Mandati a vendere", i18nKey:null, family:"Immobili"},
  {section:"Agente", key:"valuations.html", label:"Valutazioni Immobiliari", i18nKey:"nav_valuations", family:"Valutazioni"},
  {section:"Attività", key:"perimetro-catastale.html", label:"Perimetro catastale", i18nKey:null, family:"Immobili"},
  {section:"Attività", key:"ricerca-soggetti.html", label:"Ricerca soggetti (soci e immobili)", i18nKey:null, family:"Immobili"},
  {section:"Attività", key:"video-calls.html", label:"Videochiamate", i18nKey:"nav_video_calls", family:"Comunicazioni team"},
  {section:"Agente", key:"voice-notes.html", label:"Note Vocali Collaboratori", i18nKey:"nav_voice_notes", family:"Note"},
  {section:"Agente", key:"voice-requests.html", label:"Messaggi vocali", i18nKey:null, family:"Note"},
  {section:"Attività", key:"short-rent.html", label:"Short Rent", i18nKey:"nav_short_rent", family:"Immobili"},
  {section:"Attività", key:"search-mandates.html", label:"Mandati di Ricerca", i18nKey:"nav_search_mandates", family:"Mandati di ricerca"},
  {section:"Attività", key:"search-mandate-form.html", label:"Nuovo Mandato di Ricerca", i18nKey:"nav_search_mandate", family:"Mandati di ricerca"},
  {section:"Agente", key:"property-acquisition-form.html", label:"Acquisizione Immobile", i18nKey:"nav_property_acquisition", family:"Acquisizioni"},
  {section:"Agente", key:"acquisizioni.html", label:"Tutte le acquisizioni", i18nKey:null, family:"Acquisizioni"},
  {section:"Attività", key:"documenti.html", label:"Documenti", i18nKey:"nav_documents", family:"Contatti"},
  {section:"Attività", key:"opportunities-pipeline.html", label:"Proposte / Pipeline", i18nKey:"nav_offers", family:"Immobili"},
  {section:"Attività", key:"investors.html", label:"Contatti / Investitori", i18nKey:"nav_investors", family:"Contatti"},
  {section:"Attività", key:"investor-form.html", label:"Nuovo Investitore", i18nKey:null, family:"Contatti"},
  {section:"Attività", key:"events.html", label:"Eventi", i18nKey:"nav_events", family:"Eventi e contenuti"},
  {section:"Attività", key:"event-form.html", label:"Nuovo Evento", i18nKey:null, family:"Eventi e contenuti"},
  {section:"Attività", key:"success-stories.html", label:"Success Stories", i18nKey:"nav_success_stories", family:"Eventi e contenuti"},
  {section:"Agente", key:"notizie.html", label:"Notizie", i18nKey:"nav_news"},
  {section:"Agente", key:"zona.html", label:"Zona", i18nKey:null},
  {section:"Agente", key:"richieste-valutazione.html", label:"Richieste valutazione", i18nKey:null, family:"Valutazioni"},
  {section:"Agente", key:"competenze.html", label:"Zone di competenza", i18nKey:null},
  {section:"Attività", key:"segnalatori.html", label:"Segnalatori", i18nKey:null, family:"Contatti"},
  {section:"Dati", key:"data-sources.html", label:"Fonti Dati", i18nKey:"nav_data_sources"},
  {section:"Dati", key:"manual-overrides.html", label:"Dati Verificati", i18nKey:"nav_manual_overrides"},
  {section:"Dati", key:"destination-photos.html", label:"Foto Destinazioni", i18nKey:"nav_destination_photos"},
  {section:"Dati", key:"esame-mediatore.html", label:"Simulatore esame mediatori", i18nKey:null},
  {section:"Dati", key:"assistente-mediazione.html", label:"Assistente mediazione (norme)", i18nKey:null},
  {section:"Attività", key:"catalogo-verificati.html", label:"Catalogo Verificati", i18nKey:"nav_catalog_verified", family:"Immobili"},
  {section:"Gestione", key:"inquiries.html", label:"Richieste", i18nKey:"nav_requests"},
  {section:"Gestione", key:"users.html", label:"Utenti", i18nKey:"nav_users"},
  {section:"Gestione", key:"agenzie-partner.html", label:"Loghi agenzie partner", i18nKey:null},
  {section:"Gestione", key:"social-composer.html", label:"Post Social", i18nKey:"nav_social_composer"},
  {section:"Gestione", key:"responsive-preview.html", label:"Anteprima Responsive", i18nKey:"nav_responsive_preview"},
  {section:"Owner", key:"site-settings.html", label:"Impostazioni Sito", i18nKey:"nav_site_settings", family:"Sito"},
  {section:"Owner", key:"broadcast-notifications.html", label:"Notifiche Broadcast", i18nKey:"nav_broadcast_notifications", family:"Marketing"},
  {section:"Owner", key:"articoli.html", label:"Articoli / Blog Sito", i18nKey:"nav_blog_articles", family:"Sito"},
  {section:"Owner", key:"team-admin.html", label:"Team", i18nKey:"nav_team", family:"Sito"},
  {section:"Owner", key:"email-composer.html", label:"Comunicazioni", i18nKey:"nav_communications", family:"Marketing"},
  {section:"Owner", key:"contabilita.html", label:"Contabilità", i18nKey:"nav_contabilita", family:"Amministrazione"},
  {section:"Owner", key:"ads-manager.html", label:"Pubblicità", i18nKey:"nav_ads", family:"Marketing"},
  {section:"Owner", key:"settings.html", label:"Social", i18nKey:"nav_social", family:"Marketing"},
  {section:"Owner", key:"statistics.html", label:"Statistiche", i18nKey:"nav_statistics", family:"Amministrazione"},
  {section:"Owner", key:"investments-puglia.html", label:"Importa da Investments Puglia", i18nKey:"nav_ip_import", family:"Immobili"},
  {section:"Owner", key:"meta-ads-planner.html", label:"Test A/B Meta Ads", i18nKey:"nav_ads_ab", family:"Marketing"},
  {section:"Owner", key:"watermark-retroattivo.html", label:"Watermark Retroattivo", i18nKey:"nav_watermark_retro", family:"Sito"},
  {section:"Owner", key:"data-sources-bulk-import.html", label:"Import Fonti Estero", i18nKey:"nav_data_sources_bulk", family:"Amministrazione"},
  {section:"Owner", key:"access-logs.html", label:"Log Accessi", i18nKey:null, family:"Amministrazione"},
  {section:"Owner", key:"servizi-esterni.html", label:"Servizi Esterni", i18nKey:null, family:"Amministrazione"},
  {section:"Owner", key:"contratto-partner.html", label:"Contratto Partner", i18nKey:null, family:"Amministrazione"},
  {section:"Owner", key:"contratti.html", label:"Contratti (firma OTP)", i18nKey:null, family:"Amministrazione"},
  {section:"Owner", key:"tabella-compensi.html", label:"Tabella compensi", i18nKey:null, family:"Amministrazione"}
];
