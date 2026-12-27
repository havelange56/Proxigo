import Ionicons from '@expo/vector-icons/Ionicons';
import React, { useState, useEffect, useRef } from 'react';
import {
  SafeAreaView, View, Text, TouchableOpacity,
  StyleSheet, ScrollView, Alert, TextInput, Linking, Platform, Image, useWindowDimensions
} from 'react-native';

const TASKIVOO_LEGAL = {
  "fr": {
    "legal": [
      [
        "h2",
        "Mentions légales"
      ],
      [
        "p",
        "Éditeur : Robin Havelange, TASKIVOO, Sinte Apoloniastraat 2, 9300 Aalst, Belgique. BCE : 0772.685.865. TVA : BE 0772.685.865. Contact : havelange56@yahoo.com. Hébergement technique : GitHub Pages et Supabase."
      ],
      [
        "h2",
        "Conditions de préinscription"
      ],
      [
        "p",
        "La préinscription est gratuite et ne constitue ni une réservation de prestation ni un abonnement payant. Les informations fournies doivent être exactes. Les prestataires doivent avoir au moins 18 ans et exercer à titre professionnel. Les prestataires doivent disposer de leur propre assurance professionnelle adaptée aux prestations proposées. L’engagement est obligatoire avant toute prestation. Une attestation peut être demandée avant toute prestation. TASKIVOO peut suspendre l’accès aux prestations en cas de couverture inadéquate. Les comptes ne peuvent servir à la fraude, au harcèlement ou à la publication de contenus illicites. Les utilisateurs peuvent demander la fermeture de leur compte par e-mail."
      ],
      [
        "h2",
        "Offre de prélancement"
      ],
      [
        "p",
        "Les 10 premiers clients et les 10 premiers prestataires préinscrits depuis le début de la promotion et avant l’ouverture officielle bénéficient de 10 % sur le premier paiement d’un abonnement payant de leur choix, compatible avec leur type de compte, souscrit dans les 7 jours suivant l’ouverture officielle. Les renouvellements sont au tarif normal. Aucun paiement pendant le prélancement."
      ],
      [
        "h2",
        "Conditions tarifaires prévues"
      ],
      [
        "p",
        "Le client Standard supporte 20 % de frais de service HTVA (24,20 % TVAC) ; le client Plus en est dispensé. Le professionnel doit disposer d’un abonnement PRO actif et ne supporte alors aucune commission. Les frais de gestion restent dus par le client quelle que soit sa formule : 5 % du prix de la prestation + 0,50 € HTVA, minimum 5 € HTVA (6,05 € TVAC). La TVA applicable et le prix total seront précisés avant tout engagement payant. Ces tarifs sont annoncés pour la future ouverture et ne donnent lieu à aucun paiement pendant la préinscription."
      ],
      [
        "h2",
        "Informations sur la future ouverture"
      ],
      [
        "p",
        "Les conditions générales d’utilisation et de vente applicables aux prestations, les modalités de paiement via Stripe, les commissions, les annulations, remboursements et litiges, la vérification d’identité et les garanties d’assurance seront précisées avant l’activation des services payants. Aucune couverture d’assurance n’est promise par la présente préinscription. Les droits impératifs des consommateurs restent applicables."
      ]
    ],
    "privacy": [
      [
        "h2",
        "Politique de confidentialité — Préinscriptions TASKIVOO"
      ],
      [
        "p",
        "Responsable du traitement : Robin Havelange, TASKIVOO, Sinte Apoloniastraat 2, 9300 Aalst, Belgique. BCE : 0772.685.865 — TVA : BE 0772.685.865. Contact : havelange56@yahoo.com."
      ],
      [
        "p",
        "Données et finalités. Nous utilisons votre adresse e-mail, vos informations de connexion, votre date de naissance, votre type de compte et, pour les prestataires, votre statut afin de créer et sécuriser votre compte, vérifier votre âge et préparer votre accès au service. Les informations de profil, compétences et tarifs que vous choisissez de publier peuvent être visibles par les autres utilisateurs. Ne publiez pas de coordonnées privées. Aucun paiement ni abonnement payant pendant le prélancement. Ne transmettez pas de pièce d’identité ou de données bancaires pour une simple préinscription."
      ],
      [
        "p",
        "Bases juridiques. La création et la gestion du compte reposent sur les mesures précontractuelles demandées par vous ou l’exécution du service. La sécurité et la prévention des abus reposent sur notre intérêt légitime. Les obligations légales applicables constituent une base distincte. Les messages publicitaires nécessitent une base juridique appropriée ; la préinscription ne vaut pas consentement publicitaire."
      ],
      [
        "p",
        "Destinataires. Les personnes autorisées et les fournisseurs techniques nécessaires au fonctionnement du site, notamment GitHub Pages et Supabase, peuvent traiter les données nécessaires à leurs missions. Les autorités compétentes peuvent recevoir des données lorsque la loi l’exige."
      ],
      [
        "p",
        "Conservation. Les données sont conservées pendant la durée nécessaire à la gestion du compte et du prélancement, puis supprimées ou anonymisées lorsqu’elles ne sont plus nécessaires, sous réserve des obligations légales et de la défense de droits."
      ],
      [
        "p",
        "Vos droits. Vous pouvez demander l’accès, la rectification, l’effacement, la limitation, la portabilité lorsque applicable, et vous opposer aux traitements fondés sur l’intérêt légitime. Vous pouvez retirer un consentement éventuel à tout moment. Contactez-nous par e-mail. Vous pouvez introduire une plainte auprès de l’Autorité de protection des données."
      ],
      [
        "p",
        "Les champs obligatoires sont nécessaires à la création du compte ; sans eux, la préinscription ne peut pas être finalisée."
      ]
    ]
  },
  "nl": {
    "legal": [
      [
        "h2",
        "Wettelijke vermeldingen"
      ],
      [
        "p",
        "Uitgever: Robin Havelange, TASKIVOO, Sinte Apoloniastraat 2, 9300 Aalst, België. KBO: 0772.685.865. Btw: BE 0772.685.865. Contact: havelange56@yahoo.com. Technische hosting: GitHub Pages en Supabase."
      ],
      [
        "h2",
        "Voorwaarden voor inschrijving"
      ],
      [
        "p",
        "Voorinschrijving is gratis en vormt geen boeking van een dienst of betaald abonnement. De verstrekte gegevens moeten correct zijn. Dienstverleners moeten minstens 18 jaar oud zijn en beroepsmatig actief zijn. Zij moeten een eigen beroeps- of bedrijfsaansprakelijkheidsverzekering hebben die past bij hun diensten. De verklaring is verplicht vóór elke dienstverlening. Een verzekeringsattest kan vooraf worden gevraagd. TASKIVOO kan de toegang tot diensten opschorten bij onvoldoende dekking. Accounts mogen niet worden gebruikt voor fraude, intimidatie of onrechtmatige inhoud. Gebruikers kunnen per e-mail vragen hun account te sluiten."
      ],
      [
        "h2",
        "Voorinschrijvingsactie"
      ],
      [
        "p",
        "De eerste 10 klanten en de eerste 10 dienstverleners die zich sinds het begin van de actie en vóór de officiële opening vooraf inschrijven, krijgen 10% korting op de eerste betaling van een betaald abonnement naar keuze, passend bij hun accounttype, afgesloten binnen 7 dagen na de officiële opening. Verlengingen gebeuren tegen het normale tarief. Tijdens de voorinschrijving zijn er geen betalingen."
      ],
      [
        "h2",
        "Geplande tariefvoorwaarden"
      ],
      [
        "p",
        "De Standard-klant betaalt 20% servicekosten excl. btw (24,20% incl. btw); de Plus-klant is daarvan vrijgesteld. De professionele dienstverlener moet een actief PRO-abonnement hebben en betaalt dan geen commissie. De klant betaalt bij elke formule beheerkosten: 5% van de prijs van de dienst + € 0,50 excl. btw, minimaal € 5 excl. btw (€ 6,05 incl. btw). De toepasselijke btw en de totale prijs worden vóór elke betalingsverplichting meegedeeld. Deze tarieven zijn gepland voor de toekomstige opening; tijdens de voorinschrijving is geen betaling verschuldigd."
      ],
      [
        "h2",
        "Informatie over de toekomstige opening"
      ],
      [
        "p",
        "De algemene gebruiks- en verkoopvoorwaarden voor diensten, betalingsvoorwaarden via Stripe, commissies, annuleringen, terugbetalingen en geschillen, identiteitscontrole en verzekeringswaarborgen worden vóór activering van de betaalde diensten verduidelijkt. Deze voorinschrijving houdt geen belofte van verzekeringsdekking in. Dwingende consumentenrechten blijven van toepassing."
      ]
    ],
    "privacy": [
      [
        "h2",
        "Privacyverklaring — TASKIVOO-voorinschrijvingen"
      ],
      [
        "p",
        "Verwerkingsverantwoordelijke: Robin Havelange, TASKIVOO, Sinte Apoloniastraat 2, 9300 Aalst, België. KBO: 0772.685.865 — btw: BE 0772.685.865. Contact: havelange56@yahoo.com."
      ],
      [
        "p",
        "Gegevens en doeleinden. Wij gebruiken uw e-mailadres, inloggegevens, geboortedatum, accounttype en, voor dienstverleners, uw statuut om uw account aan te maken en te beveiligen, uw leeftijd te controleren en uw toegang tot de dienst voor te bereiden. Profielgegevens, vaardigheden en tarieven die u zelf publiceert, kunnen zichtbaar zijn voor andere gebruikers. Publiceer geen privécontactgegevens. Tijdens de voorinschrijving zijn er geen betalingen of betaalde abonnementen. Verstrek geen identiteitsdocumenten of bankgegevens voor een gewone voorinschrijving."
      ],
      [
        "p",
        "Rechtsgronden. Het aanmaken en beheren van uw account berust op door u gevraagde precontractuele maatregelen of de uitvoering van de dienst. Beveiliging en misbruikpreventie berusten op ons gerechtvaardigd belang. Toepasselijke wettelijke verplichtingen vormen een afzonderlijke rechtsgrond. Reclameberichten vereisen een passende rechtsgrond; voorinschrijving geldt niet als toestemming voor reclame."
      ],
      [
        "p",
        "Ontvangers. Bevoegde personen en noodzakelijke technische dienstverleners, waaronder GitHub Pages en Supabase, kunnen de voor hun taken noodzakelijke gegevens verwerken. Bevoegde overheden kunnen gegevens ontvangen wanneer de wet dit vereist."
      ],
      [
        "p",
        "Bewaring. Gegevens worden bewaard zolang nodig voor het accountbeheer en de voorinschrijving, en daarna verwijderd of geanonimiseerd wanneer zij niet meer nodig zijn, behoudens wettelijke verplichtingen en de verdediging van rechten."
      ],
      [
        "p",
        "Uw rechten. U kunt inzage, rectificatie, wissing, beperking en, indien van toepassing, overdraagbaarheid vragen en bezwaar maken tegen verwerking op grond van gerechtvaardigd belang. Eventuele toestemming kunt u altijd intrekken. Neem per e-mail contact met ons op. U kunt een klacht indienen bij de Gegevensbeschermingsautoriteit."
      ],
      [
        "p",
        "Verplichte velden zijn nodig om het account aan te maken; zonder deze gegevens kan de voorinschrijving niet worden voltooid."
      ]
    ]
  }
};

export default function App() {
  const {height: windowHeight} = useWindowDimensions();
  const [visibleHeight,setVisibleHeight]=useState(windowHeight);
  useEffect(()=>{
    if(Platform.OS!=='web'||typeof window==='undefined')return;
    const viewport=window.visualViewport;
    const update=()=>setVisibleHeight(Math.floor(Math.min(window.innerHeight,viewport?.height||window.innerHeight)));
    update(); window.addEventListener('resize',update); viewport?.addEventListener('resize',update);
    return ()=>{window.removeEventListener('resize',update);viewport?.removeEventListener('resize',update);};
  },[]);
  const compact = (Platform.OS==='web'?visibleHeight:windowHeight) < 740;
  const [nl, setNl] = useState(false);
  const t = (fr, ne) => nl ? ne : fr;

  const [activity,setActivity]=useState([]);
  const [activityState,setActivityState]=useState('idle');
  const activityRun=useRef(0);
  const activityBusy=useRef(false);
  const [readAlerts,setReadAlerts]=useState({});
  const alertKey=a=>JSON.stringify([a.key,a.date,a.status]);
  const unread=activity.filter(a=>!readAlerts[alertKey(a)]).length;
  const markRead=a=>saveAlertReads([a]);
  const readOwner=useRef(null);
  const saveAlertReads=async items=>{
    if(!session||!items.length)return;
    const uid=session.user.id;
    const keys=[...new Set(items.map(alertKey))];
    try {
      const r=await fetch(base.replace('/auth/v1','/rest/v1')+'/taskivoo_alert_reads?on_conflict=user_id,alert_key',{
        method:'POST',headers:{apikey:key,Authorization:'Bearer '+session.access_token,'Content-Type':'application/json',Prefer:'resolution=ignore-duplicates,return=minimal'},
        body:JSON.stringify(keys.map(alert_key=>({user_id:uid,alert_key})))
      });
      if(!r.ok)throw Error('save');
      if(readOwner.current===uid)setReadAlerts(old=>({...old,...Object.fromEntries(keys.map(k=>[k,true]))}));
    } catch { if(readOwner.current===uid)Alert.alert(t('Notifications','Meldingen'),t('Enregistrement impossible. Réessayez.','Opslaan mislukt. Probeer opnieuw.')); }
  };
  const [page, setPage] = useState('home');
  const [legalBack,setLegalBack]=useState('home');
  const [legalKind,setLegalKind]=useState('legal');
  const [insuranceChecked,setInsuranceChecked]=useState(false);
  const [insuranceReceipt,setInsuranceReceipt]=useState(null);
  const [insuranceState,setInsuranceState]=useState('idle');
  const insuranceBusy=useRef(false);
  const insuranceRun=useRef(0);
  const openLegal=(kind='legal')=>{setLegalBack(page);setLegalKind(kind);setPage('legal');};
  const [inboxSearch,setInboxSearch]=useState('');
  const [inboxTab,setInboxTab]=useState('active');
  const [fromInbox,setFromInbox]=useState(false);
  const [alertOrigin,setAlertOrigin]=useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [session, setSession] = useState(null);
  const [profile, setProfile] = useState(null);
  const [profileError, setProfileError] = useState(false);
  const [requests, setRequests] = useState([]);
  const [selectedRequest,setSelectedRequest]=useState(null);
  const [requestState, setRequestState] = useState('idle');
  const [bookings, setBookings] = useState([]);
  const [selectedBooking,setSelectedBooking]=useState(null);
  const [demoOpen,setDemoOpen]=useState(false);
  const [quoteFields,setQuoteFields]=useState({type:'fixed',price:'',hours:'',rate:'21'});
  const [quoteResult,setQuoteResult]=useState(null);
  const [quoteError,setQuoteError]=useState('');
  const [quoteBusy,setQuoteBusy]=useState(false);
  const quoteRun=useRef(0);
  const editQuote=(k,v)=>{quoteRun.current++;setQuoteBusy(false);setQuoteResult(null);setQuoteError('');setQuoteFields(old=>({...old,[k]:v}));};
  const startQuote=()=>{quoteRun.current++;setQuoteFields({type:'fixed',price:'',hours:'',rate:'21'});setQuoteResult(null);setQuoteError('');setQuoteBusy(false);setPage('quotePreview');};
  const calculateQuote=async()=>{
    if(!session||!isPro||quoteBusy)return;
    const run=++quoteRun.current, uid=session.user.id;
    const parse=v=>/^\d+(?:[.,]\d{1,2})?$/.test(v.trim())?Number(v.replace(',','.')):NaN;
    const price=parse(quoteFields.price),hours=quoteFields.type==='hourly'?parse(quoteFields.hours):null;
    if(!Number.isFinite(price)||price<=0||(hours!==null&&(!Number.isFinite(hours)||hours<=0))){setQuoteError(t('Vérifiez le tarif et la durée.','Controleer het tarief en de duur.'));return;}
    setQuoteBusy(true);setQuoteError('');setQuoteResult(null);
    try{const r=await fetch(base.replace('/auth/v1','/rest/v1')+'/rpc/taskivoo_prepare_direct_quote_vat',{method:'POST',headers:{apikey:key,Authorization:'Bearer '+session.access_token,'Content-Type':'application/json'},body:JSON.stringify({p_type:quoteFields.type,p_prix_ht:price,p_heures:hours,p_vat_rate:Number(quoteFields.rate),p_deposit_amount:0})});const data=await r.json();if(!r.ok||!Array.isArray(data)||data.length!==1)throw Error('quote');if(run===quoteRun.current&&readOwner.current===uid)setQuoteResult(data[0]);}catch{if(run===quoteRun.current)setQuoteError(t('Calcul refusé. Vérifiez le dossier professionnel, le taux de TVA et les montants.','Berekening geweigerd. Controleer het professionele dossier, het btw-tarief en de bedragen.'));}finally{if(run===quoteRun.current)setQuoteBusy(false);}
  };
  const [thread,setThread]=useState([]);
  const [threadStatus,setThreadStatus]=useState('');
  const [draft,setDraft]=useState('');
  const [threadBusy,setThreadBusy]=useState(false);
  const [bookingState, setBookingState] = useState('idle');
  const [selectedOffer,setSelectedOffer]=useState(null);
  const [offers, setOffers] = useState([]);
  const [offerState, setOfferState] = useState('idle');
  const [extra, setExtra] = useState([]);
  const [extraState, setExtraState] = useState('idle');
  const [extraKind, setExtraKind] = useState('');
  const [photos,setPhotos]=useState([]);
  const [action, setAction] = useState(null);
  const [fields, setFields] = useState({});
  const [actionError, setActionError] = useState('');
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState('');
  const base = 'https://xxqobojmdmxihpwcjnkw.supabase.co/auth/v1';
  const key = 'sb_publishable_wNCVHsFVdqp_q66rr3V1IQ_vH8o58kC';
  const website = () => Linking.openURL('https://www.taskivoo.be/').catch(() => setNotice(t('Impossible d’ouvrir le site.', 'Website openen mislukt.')));
  const loadProfile = async (data) => {
    setProfile(null); setProfileError(false);
    try {
      const url = base.replace('/auth/v1', '/rest/v1') + '/profiles?select=full_name,account_type,provider_type&id=eq.' + encodeURIComponent(data.user.id);
      const r = await fetch(url, {headers:{apikey:key, Authorization:'Bearer '+data.access_token}});
      const rows = await r.json();
      if (!r.ok || !Array.isArray(rows) || rows.length !== 1) throw new Error('profile');
      setProfile(rows[0]);
    } catch { setProfileError(true); }
  };
  const loadRequests = async () => {
    if (!session || profile?.account_type !== 'client') return;
    setPage('requests'); setRequests([]); setRequestState('loading');
    try {
      const url = base.replace('/auth/v1', '/rest/v1') + '/service_requests?select=id,title,city,status,description,postal_code,budget&client_id=eq.' + encodeURIComponent(session.user.id) + '&order=id.desc&limit=100';
      const r = await fetch(url, {headers:{apikey:key, Authorization:'Bearer '+session.access_token}});
      const rows = await r.json();
      if (!r.ok || !Array.isArray(rows)) throw new Error('requests');
      setRequests(rows); setRequestState('ready');
    } catch { setRequestState('error'); }
  };
  const [bookingFilter,setBookingFilter]=useState("all");
  const [searchText,setSearchText]=useState("");
  const loadBookings = async (inbox=false,filterMode="all") => {
    setBookingFilter(filterMode);
    if (!session || (profile?.account_type !== 'client' && !(profile?.account_type === 'provider' && profile?.provider_type === 'professionnel'))) return;
    setPage(inbox==='contacts'?'contacts':inbox===true?'inbox':'bookings'); setBookings([]); setBookingState('loading');
    try {
      const rest = base.replace('/auth/v1', '/rest/v1');
      const filter = '&'+(profile.account_type === 'client' ? 'client_id' : 'provider_id')+'=eq.' + encodeURIComponent(session.user.id) + '&order=id.desc&limit=100';
      const headers = {apikey:key, Authorization:'Bearer '+session.access_token};
      const read = async (path) => {
        const r = await fetch(rest + path + filter, {headers});
        const rows = await r.json();
        if (!r.ok || !Array.isArray(rows)) throw new Error('bookings');
        return rows;
      };
      const [standard, direct] = await Promise.all([
        read('/bookings?select=id,request_id,client_id,provider_id,agreed_price,status,created_at,closure_requested_at,closure_deadline,closure_accepted_at,closure_amount,closure_disputed_at,deposit_amount,service_amount_ht,service_vat_rate,service_vat_amount,service_amount_ttc,service_vat_regime,service_vat_reason'),
        read('/direct_bookings?select=id,service_title,client_id,provider_id,agreed_price,status,created_at,quote_accepted_at,pricing_type,hourly_rate,estimated_hours,closure_requested_at,closure_deadline,closure_accepted_at,closure_amount,closure_disputed_at,deposit_amount,service_amount_ht,service_vat_rate,service_vat_amount,service_amount_ttc,service_vat_regime,service_vat_reason')
      ]);
      let list=[...standard.map(b=>({...b,kind:'standard'})),...direct.map(b=>({...b,kind:'direct'}))];
      {
        const safeRead=async path=>{try{const r=await fetch(rest+path,{headers});const data=await r.json();return r.ok&&Array.isArray(data)?data:null;}catch{return null;}};
        const otherId=b=>profile.account_type==='client'?b.provider_id:b.client_id;
        const ids=[...new Set(list.map(otherId).filter(Boolean))];
        const reqIds=[...new Set(standard.map(b=>b.request_id).filter(Boolean))];
        const [people,titles]=await Promise.all([ids.length?safeRead('/profiles?select=id,full_name,avatar_url&id=in.('+encodeURIComponent(ids.join(','))+')'):[],reqIds.length?safeRead('/service_requests?select=id,title&id=in.('+encodeURIComponent(reqIds.join(','))+')'):[]]);
        list=list.map(b=>({...b,person:(people||[]).find(p=>p.id===otherId(b)),service_title:b.service_title||(titles||[]).find(r=>String(r.id)===String(b.request_id))?.title}));
        if(inbox===true){
          for(let i=0;i<list.length;i+=8){await Promise.all(list.slice(i,i+8).map(async b=>{
            const path=b.kind==='direct'?'/direct_booking_messages?booking_id=eq.'+encodeURIComponent(b.id):'/messages?request_id=eq.'+encodeURIComponent(b.request_id)+'&or=(and(sender_id.eq.'+b.client_id+',receiver_id.eq.'+b.provider_id+'),and(sender_id.eq.'+b.provider_id+',receiver_id.eq.'+b.client_id+'))';
            const rows=await safeRead(path+'&select=content,created_at&order=created_at.desc&limit=1');b.last=rows?.[0];b.previewUnavailable=rows===null;
          }));}
        }
      }
      setBookings(list.sort((a,b)=>new Date(b.last?.created_at||b.created_at)-new Date(a.last?.created_at||a.created_at)));
      setBookingState('ready');
    } catch { setBookingState('error'); }
  };
  const personName=b=>b.person?.full_name||(profile?.account_type==='client'?t('Prestataire','Dienstverlener'):t('Client','Klant'));
  const avatar=(b,size)=>b.person?.avatar_url&&/^https:\/\//i.test(b.person.avatar_url)?<Image source={{uri:b.person.avatar_url}} style={{width:size,height:size,borderRadius:size/2,backgroundColor:'#E2EBE7'}}/>:<Ionicons name="person-circle-outline" size={size} color="#087F6D"/>;
  const threadRead = async b => {
    setThread([]);setThreadStatus(t('Chargement…','Laden…'));
    try {
      const direct=b.kind==='direct';
      const path=direct?'direct_booking_messages?booking_id=eq.'+encodeURIComponent(b.id):'messages?request_id=eq.'+encodeURIComponent(b.request_id)+'&or=(and(sender_id.eq.'+b.client_id+',receiver_id.eq.'+b.provider_id+'),and(sender_id.eq.'+b.provider_id+',receiver_id.eq.'+b.client_id+'))';
      const r=await fetch(base.replace('/auth/v1','/rest/v1')+'/'+path+'&select=sender_id,content,created_at&order=created_at.desc&limit=100',{headers:{apikey:key,Authorization:'Bearer '+session.access_token}});
      const data=await r.json();if(!r.ok||!Array.isArray(data))throw Error('read');
      setThread(data.reverse());setThreadStatus(data.length?'':t('Aucun message.','Geen berichten.'));
    }catch{setThreadStatus(t('Lecture impossible.','Lezen mislukt.'));}
  };
  const openBooking=(b,inbox=false,origin=false)=>{setAlertOrigin(origin);setFromInbox(inbox);setSelectedBooking(b);setDraft('');setThread([]);setThreadStatus('');setPage(inbox?'conversation':'bookingDetail');if(inbox)threadRead(b);if(!b.person?.full_name){const other=profile?.account_type==='client'?b.provider_id:b.client_id;if(other)fetch(base.replace('/auth/v1','/rest/v1')+'/profiles?select=id,full_name,avatar_url&id=eq.'+encodeURIComponent(other),{headers:{apikey:key,Authorization:'Bearer '+session.access_token}}).then(async r=>{if(!r.ok)return;const rows=await r.json();if(rows?.[0]?.full_name)setSelectedBooking(current=>current?.id===b.id&&current?.kind===b.kind&&current?.client_id===b.client_id&&current?.provider_id===b.provider_id?{...current,person:rows[0]}:current);}).catch(()=>{});}};
  const sendThread=async()=>{
    const b=selectedBooking;if(!session||!b||!draft.trim()||threadBusy)return;
    setThreadBusy(true);setThreadStatus('');
    try{
      const uid=session.user.id;if(uid!==b.client_id&&uid!==b.provider_id)throw Error('participant');
      const direct=b.kind==='direct';const body=direct?{booking_id:b.id,sender_id:uid,content:draft.trim()}:{request_id:b.request_id,sender_id:uid,receiver_id:uid===b.client_id?b.provider_id:b.client_id,content:draft.trim()};
      const r=await fetch(base.replace('/auth/v1','/rest/v1')+'/'+(direct?'direct_booking_messages':'messages'),{method:'POST',headers:{apikey:key,Authorization:'Bearer '+session.access_token,'Content-Type':'application/json'},body:JSON.stringify(body)});
      if(!r.ok)throw Error('send');setDraft('');await threadRead(b);
    }catch{setThreadStatus(t('Envoi refusé ou impossible.','Verzenden geweigerd of mislukt.'));}finally{setThreadBusy(false);}
  };
  const loadOffers = async (target=null) => {
    if(typeof target!=="string")target=null;
    if (!session || profile?.account_type !== 'client') return;
    setPage('offers'); setOffers([]); setOfferState('loading');
    try {
      const rest = base.replace('/auth/v1', '/rest/v1');
      const headers = {apikey:key, Authorization:'Bearer '+session.access_token};
      const read = async path => {
        const r = await fetch(rest + path, {headers});
        const rows = await r.json();
        if (!r.ok || !Array.isArray(rows)) throw new Error('offers');
        return rows;
      };
      const own = await read('/service_requests?select=id,title&client_id=eq.' + encodeURIComponent(session.user.id) + '&order=id.desc&limit=100');
      if (!own.length) { setOfferState('ready'); return; }
      const ids = own.map(x => x.id).join(',');
      const rows = await read('/service_offers?select=id,request_id,proposed_price,message,status,service_amount_ht,service_vat_rate,service_vat_amount,service_amount_ttc,service_vat_regime,service_vat_reason&request_id=in.(' + encodeURIComponent(ids) + ')' + (target?'&id=eq.'+encodeURIComponent(target):'') + '&order=id.desc&limit=100');
      setOffers(rows.map(o => ({...o, title:own.find(x => String(x.id) === String(o.request_id))?.title})));
      setOfferState('ready');
    } catch { setOfferState('error'); }
  };
  const isPro = profile?.account_type === 'provider' && profile?.provider_type === 'professionnel';
  const insuranceVersion='2026-12-20-v1';
  const insuranceOpen=page==='legal'&&legalKind==='insurance'&&isPro&&!!session;
  useEffect(()=>{
    const run=++insuranceRun.current;
    insuranceBusy.current=false;setInsuranceChecked(false);setInsuranceReceipt(null);setInsuranceState('idle');
    if(!insuranceOpen)return;
    const uid=session.user.id;
    setInsuranceState('loading');
    fetch(base.replace('/auth/v1','/rest/v1')+'/taskivoo_provider_details?select=insurance_declaration_accepted,insurance_declaration_accepted_at,insurance_declaration_version&user_id=eq.'+encodeURIComponent(uid),{headers:{apikey:key,Authorization:'Bearer '+session.access_token}})
    .then(async r=>{
      const rows=await r.json();if(!r.ok||!Array.isArray(rows))throw Error('read');
      if(run!==insuranceRun.current||readOwner.current!==uid)return;
      const d=rows[0];
      if(d?.insurance_declaration_accepted===true&&d.insurance_declaration_accepted_at&&d.insurance_declaration_version===insuranceVersion){
        setInsuranceReceipt({accepted:true,accepted_at:d.insurance_declaration_accepted_at,version:d.insurance_declaration_version});setInsuranceState('accepted');
      }else if(d?.insurance_declaration_accepted===true){setInsuranceState('old_version');}
      else{setInsuranceState('ready');}
    }).catch(()=>{if(run===insuranceRun.current&&readOwner.current===uid)setInsuranceState('unavailable');});
    return ()=>{insuranceRun.current++;insuranceBusy.current=false;};
  },[insuranceOpen,session?.access_token]);
  const acceptInsurance=async()=>{
    if(!insuranceOpen||!insuranceChecked||insuranceBusy.current||insuranceReceipt||insuranceState==='old_version')return;
    const uid=session.user.id,run=insuranceRun.current;
    insuranceBusy.current=true;setInsuranceState('saving');
    try{
      const r=await fetch(base.replace('/auth/v1','/rest/v1')+'/rpc/taskivoo_accepter_assurance',{method:'POST',headers:{apikey:key,Authorization:'Bearer '+session.access_token,'Content-Type':'application/json'},body:JSON.stringify({})});
      const result=await r.json();
      if(run!==insuranceRun.current||readOwner.current!==uid)return;
      if(!r.ok){
        const msg=String(result?.message||'');
        setInsuranceState(/Statut TVA obligatoire|Numero TVA obligatoire|Nom professionnel et numero BCE obligatoires|date de naissance|18 ans|Dossier professionnel/i.test(msg)?'incomplete':/Version de declaration/i.test(msg)?'old_version':'error');
        return;
      }
      if(result?.accepted!==true||!result.accepted_at||result.version!==insuranceVersion){setInsuranceState('error');return;}
      setInsuranceReceipt(result);setInsuranceChecked(false);setInsuranceState('accepted');
    }catch{if(run===insuranceRun.current&&readOwner.current===uid)setInsuranceState('error');}
    finally{if(run===insuranceRun.current)insuranceBusy.current=false;}
  };

  const loadAlerts=async(navigate=true)=>{
    if(!session||(!isPro&&profile?.account_type!=='client'))return;
    if(navigate){setAlertOrigin(false);setPage('alerts');}
    if(activityBusy.current)return;
    activityBusy.current=true;
    const run=++activityRun.current;if(navigate)setActivityState('loading');
    try{
    const uid=encodeURIComponent(session.user.id), role=isPro?'provider_id':'client_id';
    const read=async path=>{const r=await fetch(base.replace('/auth/v1','/rest/v1')+path,{headers:{apikey:key,Authorization:'Bearer '+session.access_token}});const data=await r.json();if(!r.ok||!Array.isArray(data))throw Error('activity');return data;};
    const items=[];let partial=false;
    const safe=async path=>{try{return await read(path);}catch{partial=true;return [];}};
    const [standard,direct,own]=await Promise.all([
      safe('/bookings?select=id,request_id,client_id,provider_id,status,created_at,agreed_price,deposit_amount,closure_requested_at,closure_accepted_at,closure_amount,closure_disputed_at,service_amount_ht,service_vat_rate,service_vat_amount,service_amount_ttc,service_vat_regime,service_vat_reason&'+role+'=eq.'+uid+'&order=id.desc&limit=50'),
      safe('/direct_bookings?select=id,service_title,client_id,provider_id,status,created_at,agreed_price,deposit_amount,quote_accepted_at,pricing_type,closure_requested_at,closure_accepted_at,closure_amount,closure_disputed_at,service_amount_ht,service_vat_rate,service_vat_amount,service_amount_ttc,service_vat_regime,service_vat_reason&'+role+'=eq.'+uid+'&order=id.desc&limit=50'),
      isPro?Promise.resolve([]):safe('/service_requests?select=id,title&client_id=eq.'+uid+'&order=id.desc&limit=100')]);
    const offerFilter=isPro?'provider_id=eq.'+uid:own.length?'request_id=in.('+encodeURIComponent(own.map(x=>x.id).join(','))+')':null;
    const offers=offerFilter?await safe('/service_offers?select=id,request_id,status,created_at&'+offerFilter+'&order=created_at.desc&limit=50'):[];
    offers.forEach(o=>items.push({key:'o'+o.id,type:'offer',offerId:String(o.id),title:own.find(x=>String(x.id)===String(o.request_id))?.title||'#'+o.id,status:o.status,date:o.created_at}));
    const bookings=[...standard.map(b=>({...b,kind:'standard'})),...direct.map(b=>({...b,kind:'direct'}))];
    for(let i=0;i<bookings.length;i+=8){if(run!==activityRun.current)return;await Promise.all(bookings.slice(i,i+8).map(async b=>{
      const title=b.service_title||own.find(x=>String(x.id)===String(b.request_id))?.title||'#'+b.id;
      items.push({key:b.kind+b.id,type:'booking',booking:{...b,service_title:title},title,status:b.status,date:b.created_at});
      const other=encodeURIComponent(isPro?b.client_id:b.provider_id);
      const path=b.kind==='direct'?'/direct_booking_messages?booking_id=eq.'+encodeURIComponent(b.id)+'/': '/messages?request_id=eq.'+encodeURIComponent(b.request_id)+'&receiver_id=eq.'+uid;
      const rows=await safe(path.replace(/\/$/,'')+'&sender_id=eq.'+other+'&select=content,created_at&order=created_at.desc&limit=1');
      if(rows.length)items.push({key:'m'+b.kind+b.id,type:'message',booking:{...b,service_title:title},title,date:rows[0].created_at,content:rows[0].content});
    }));}
    const keys=[...new Set(items.map(alertKey))];
    const stored=[];
    for(let i=0;i<keys.length;i+=15){
      const filter=keys.slice(i,i+15).map(k=>'"'+k.replace(/\\/g,'\\\\').replace(/"/g,'\\"')+'"').join(',');
      stored.push(...await safe('/taskivoo_alert_reads?select=alert_key&user_id=eq.'+uid+'&alert_key=in.('+encodeURIComponent(filter)+')'));
    }
    if(run===activityRun.current){setReadAlerts(old=>({...old,...Object.fromEntries(stored.map(x=>[x.alert_key,true]))}));setActivity(items.sort((a,b)=>new Date(b.date)-new Date(a.date)));setActivityState(partial?'partial':'ready');}
    }finally{if(run===activityRun.current)activityBusy.current=false;}
  };
  useEffect(()=>{
    if(!session||(!isPro&&profile?.account_type!=='client'))return;
    loadAlerts(false);const timer=setInterval(()=>loadAlerts(false),120000);
    return ()=>{clearInterval(timer);activityRun.current++;activityBusy.current=false;};
  },[session?.access_token,profile?.account_type,isPro]);
  const loadExtra = async (kind,target=null) => {
    if (!session || !profile || (profile.account_type !== 'client' && !isPro)) return;
    if (['jobs','sent'].includes(kind) && !isPro) return;
    if(kind==='messages'){setInboxSearch('');return loadBookings(true);}
    setSearchText(""); setExtraKind(kind); setExtra([]); setExtraState('loading'); setPage('extra');
    const uid = encodeURIComponent(session.user.id);
    const paths = {
      messages: '/messages?select=sender_id,receiver_id,content,created_at&or=(sender_id.eq.'+uid+',receiver_id.eq.'+uid+')&order=created_at.desc&limit=50',
      services: '/provider_services?select=id,title,city,description,hourly_rate,pricing_type,fixed_price,free_visit_available&is_active=eq.true&limit=50',
      jobs: '/service_requests?select=id,title,city,description,status&status=eq.open&limit=50',
      sent: '/service_offers?select=id,request_id,proposed_price,message,status,service_amount_ht,service_vat_rate,service_vat_amount,service_amount_ttc,service_vat_regime,service_vat_reason&provider_id=eq.'+uid+'&limit=100',
      plans: '/subscriptions?select=plan_code,status,period_start,period_end&user_id=eq.'+uid+'&limit=50',
      payments: '/service_payments?select=id,service_amount,client_total,provider_total,status&'+(isPro?'provider_id':'client_id')+'=eq.'+uid+'&limit=50'
    };
    try {
      const r = await fetch(base.replace('/auth/v1','/rest/v1')+paths[kind]+(kind==='sent'&&target?'&id=eq.'+encodeURIComponent(target):''), {headers:{apikey:key,Authorization:'Bearer '+session.access_token}});
      const rows = await r.json();
      if (!r.ok || !Array.isArray(rows)) throw new Error('read');
      setExtra(rows); setExtraState('ready');
    } catch {setExtraState('error');}
  };
  const extraTitle = k => ({messages:t('Mes messages','Mijn berichten'),services:t('Rechercher un service','Zoek een dienst'),jobs:t('Demandes ouvertes','Open aanvragen'),sent:t('Mes offres envoyées','Mijn verzonden offertes'),plans:t('Mes abonnements','Mijn abonnementen'),payments:t('Mes paiements','Mijn betalingen')}[k]);
  const money = n => n == null ? t('Non défini','Niet bepaald') : Number(n).toFixed(2).replace('.',',')+' €';
  const extraButton = k => <TouchableOpacity key={k} style={s.primary} onPress={()=>loadExtra(k)}><Text style={s.white}>{extraTitle(k)}</Text></TouchableOpacity>;
  const bookingLabel = status => ({pending:t('En attente','In afwachting'),confirmed:t('Confirmée','Bevestigd'),accepted:t('Acceptée','Aanvaard'),rejected:t('Refusée','Geweigerd'),completed:t('Terminée','Voltooid'),cancelled:t('Annulée','Geannuleerd')}[status] || status);
  const statusLabel = (status) => ({open:t('Ouverte','Open'),assigned:t('Attribuée','Toegewezen'),completed:t('Terminée','Voltooid'),cancelled:t('Annulée','Geannuleerd')}[status] || status);
  const login = async () => {
    if (busy || !email.trim() || !password) return;
    setBusy(true); setNotice('');
    try {
      const r = await fetch(base + '/token?grant_type=password', {
        method: 'POST', headers: { apikey: key, 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim(), password })
      });
      const data = await r.json();
      if (!r.ok || !data.access_token || !data.user) throw new Error('login');
      readOwner.current=data.user.id; setReadAlerts({}); setSession(data); setPassword(''); setPage('home'); await loadProfile(data);
    } catch { setNotice(t('Connexion impossible. Vérifiez vos identifiants et votre connexion Internet.', 'Inloggen mislukt. Controleer uw gegevens en internetverbinding.')); }
    finally { setBusy(false); }
  };
  const logout = async () => {
    const token = session?.access_token;
    quoteRun.current++;setQuoteResult(null);setQuoteBusy(false);readOwner.current=null;activityRun.current++;activityBusy.current=false;setReadAlerts({});setActivity([]);setActivityState('idle');
    setSelectedBooking(null);setThread([]);setDraft('');setAction(null);setPhotos([]);setFields({});setActionError('');setSelectedRequest(null);setSession(null); setExtra([]); setExtraState('idle'); setExtraKind(''); setPage('home'); setRequests([]); setRequestState('idle'); setBookings([]); setBookingState('idle'); setOffers([]); setOfferState('idle'); setProfile(null); setProfileError(false); setPassword(''); setNotice('');
    if (token) { try { await fetch(base + '/logout?scope=local', {method:'POST', headers:{apikey:key, Authorization:'Bearer '+token}}); } catch {} }
  };
  const preview = () => Alert.alert(
    'TASKIVOO',
    t('Fonctionnalité en préparation.',
      'Functie in voorbereiding.')
  );

  const openAction = (kind, item, back) => {setPhotos([]);setFields({});setActionError('');setAction({kind,item,back});setPage('action');};
  const actionButton = (label,kind,item,back) => <TouchableOpacity style={s.secondary} onPress={()=>openAction(kind,item,back)}><Text style={s.green}>{label}</Text></TouchableOpacity>;
  const field = (name,label) => <TextInput key={name} style={s.input} placeholder={label} accessibilityLabel={label} value={fields[name] || ''} onChangeText={v=>setFields(old=>({...old,[name]:v}))}/>;
  const addressFields = () => <>{field('street',t('Rue','Straat'))}{field('house_number',t('Numéro','Huisnummer'))}{field('postal_code',t('Code postal','Postcode'))}{field('city',t('Ville','Stad'))}</>;
  const choosePhotos = () => {
    if(Platform.OS!=='web'){setActionError(t('Ajout de photos disponible sur le site pour le moment.','Foto’s toevoegen kan voorlopig via de website.'));return;}
    const input=document.createElement('input');input.type='file';input.accept='image/jpeg,image/png,image/webp';input.multiple=true;
    input.onchange=()=>{const files=Array.from(input.files||[]);if(files.some(f=>!['image/jpeg','image/png','image/webp'].includes(f.type)||f.size>5242880)){setActionError(t('JPEG, PNG ou WebP, maximum 5 Mo par photo.','JPEG, PNG of WebP, maximaal 5 MB per foto.'));return;}setPhotos(old=>[...old,...files].slice(0,6));};input.click();
  };
  const dateField = () => Platform.OS==='web' ? <View style={s.requestCard}><Text style={s.desc}>{t('Date souhaitée (facultative)','Gewenste datum (optioneel)')}</Text>{React.createElement('input',{type:'date',value:fields.date||'',onChange:e=>setFields(old=>({...old,date:e.target.value})),style:{width:'100%',padding:10,border:'1px solid #087F6D',borderRadius:8}})}</View> : field('date',t('Date facultative AAAA-MM-JJ','Optionele datum JJJJ-MM-DD'));
  const submitAction = async () => {
    if(busy || !session || !action) return;
    setBusy(true);setActionError('');
    const {kind,item,back}=action;
    const val=k=>(fields[k]||'').trim();
    const required=k=>{if(!val(k))throw Error(t('Complétez tous les champs obligatoires.','Vul alle verplichte velden in.'));return val(k);};
    const address=()=>Object.fromEntries(['street','house_number','postal_code','city'].map(k=>['p_'+k,required(k)]));
    const send=async(path,body)=>{const r=await fetch(base.replace('/auth/v1','/rest/v1')+path,{method:'POST',headers:{apikey:key,Authorization:'Bearer '+session.access_token,'Content-Type':'application/json',Prefer:'return=representation'},body:JSON.stringify(body)});const raw=await r.text();let result=null;try{result=JSON.parse(raw);}catch{}if(!r.ok)throw Error(result?.message || t('Action refusée par le serveur.','Actie geweigerd door de server.'));if(result===false)throw Error(t('Action non confirmée.','Actie niet bevestigd.'));return result;};
    try {
      if(kind==='publish' && profile?.account_type==='client') {const cat=Number(required('category'));if(!Number.isInteger(cat)||cat<1||cat>14)throw Error(t('Choisissez une catégorie.','Kies een categorie.'));const created=await send('/rpc/taskivoo_publier_avec_adresse',{p_category_id:cat,p_title:required('title'),p_description:required('description'),...address(),p_desired_date:val('date')||null,p_pro_only:true,p_budget:null});let failed=0;for(const [i,f] of photos.entries()){try{if(!/^\d+$/.test(String(created)))throw Error('id');const path=session.user.id+'/'+created+'/'+(i+1);const url=base.replace('/auth/v1','/storage/v1')+'/object/taskivoo-request-photos';const headers={apikey:key,Authorization:'Bearer '+session.access_token};const r=await fetch(url+'/'+path,{method:'POST',headers:{...headers,'Content-Type':f.type,'x-upsert':'false'},body:f});if(!r.ok)throw Error('upload');try{await send('/taskivoo_request_photos',{request_id:created,storage_path:path,position:i+1});}catch(e){await fetch(url,{method:'DELETE',headers:{...headers,'Content-Type':'application/json'},body:JSON.stringify({prefixes:[path]})});throw e;}}catch{failed++;}}setPhotos([]);if(failed)setNotice(t('Demande publiée, '+failed+' photo(s) non ajoutée(s). Ne republiez pas.','Aanvraag geplaatst, '+failed+' foto’s niet toegevoegd. Niet opnieuw plaatsen.'));}
      else if(kind==='reserve' && profile?.account_type==='client'){const date=new Date(required('date'));if(!Number.isFinite(date.getTime())||date<=new Date())throw Error(t('Date future obligatoire.','Toekomstige datum verplicht.'));await send('/rpc/taskivoo_reserver_avec_adresse',{p_service_id:item.id,p_date:date.toISOString(),p_message:val('message'),...address()});}
      else if(kind==='reject' && profile?.account_type==='client')await send('/rpc/repondre_offre',{p_offre_id:String(item.id),p_decision:'rejected'});
      else if(kind==='reply' && (isPro||profile?.account_type==='client'))await send('/messages',{sender_id:session.user.id,receiver_id:item.sender_id===session.user.id?item.receiver_id:item.sender_id,content:required('message')});
      else if(kind==='directReject' && isPro)await send('/rpc/repondre_reservation_directe',{p_reservation_id:item.id,p_decision:'rejected'});
      else if(kind==='closure' && profile?.account_type==='client' && item.closure_requested_at && !item.closure_disputed_at && !item.closure_accepted_at && Number(item.closure_amount)>0 && Number(item.closure_amount)===Number(item.agreed_price))await send('/rpc/taskivoo_accepter_cloture',{p_reservation_id:item.id,p_type:item.kind});
      else throw Error(t('Action indisponible.','Actie niet beschikbaar.'));
      setAction(null);setFields({});if(back==='requests')await loadRequests();else if(back==='offers')await loadOffers();else if(back==='bookings')await loadBookings();else await loadExtra(back);
    }catch(e){setActionError(e.message||t('Action non confirmée.','Actie niet bevestigd.'));}finally{setBusy(false);}
  };
  const fiscalRegimeLabel = r => r==='normal'?t('Régime normal','Normale regeling'):r==='small_business_exemption'?t('Franchise de TVA','Btw-vrijstellingsregeling'):r==='exempt'?t('Exonération de TVA','Btw-vrijstelling'):t('Régime non renseigné','Regeling niet opgegeven');
  const fiscalDetails = x => x.service_amount_ttc != null ? <View style={s.requestCard}><Text style={s.desc}>{t('Prestation HTVA','Dienst excl. btw')} : {money(x.service_amount_ht)}</Text><Text style={s.desc}>{t('TVA','Btw')} ({x.service_vat_rate} %) : {money(x.service_vat_amount)}</Text><Text style={s.green}>{t('Prestation TVAC, hors frais TASKIVOO','Dienst incl. btw, zonder TASKIVOO-kosten')} : {money(x.service_amount_ttc)}</Text><Text style={s.desc}>{fiscalRegimeLabel(x.service_vat_regime)}</Text>{!!x.service_vat_reason && <Text style={s.desc}>{x.service_vat_reason}</Text>}</View> : null;
  const shortcut = (symbol,label,action) => <TouchableOpacity accessibilityRole="button" style={s.shortcut} onPress={action}><View style={s.iconBubble}><Ionicons name={symbol} size={24} color="#087F6D" /></View><Text style={s.shortLabel}>{label}</Text><Text style={s.arrow}>›</Text></TouchableOpacity>;
  const tab = (symbol,label,action,active) => <TouchableOpacity accessibilityRole="button" style={s.tab} onPress={action}><Ionicons name={symbol} size={21} color={active ? "#087F6D" : "#647871"} />{symbol==='notifications-outline'&&unread>0&&<View style={{position:'absolute',top:0,right:4,backgroundColor:'#C62828',borderRadius:10,minWidth:18,paddingHorizontal:3}}><Text style={{color:'#fff',fontSize:10,textAlign:'center'}}>{unread>99?'99+':unread}</Text></View>}<Text numberOfLines={1} adjustsFontSizeToFit style={[s.tabLabel,active && s.active]}>{label}</Text></TouchableOpacity>;
  const menuRow=(symbol,label,fn)=><TouchableOpacity accessibilityRole="button" style={[s.menuRow, compact && {paddingVertical:8,marginBottom:5}]} onPress={fn}><Ionicons name={symbol} size={24} color="#087F6D"/><Text style={s.menuLabel}>{label}</Text><Ionicons name="chevron-forward" size={20} color="#647871"/></TouchableOpacity>;
  if(demoOpen && session?.user?.id==='8fb07a49-753e-4586-abb1-8a641aec0be8' && profile?.account_type==='provider' && !isPro) return <ProDemo nl={nl} onLanguage={()=>setNl(!nl)} onExit={()=>setDemoOpen(false)}/>;
  return (
    <SafeAreaView style={[s.screen, Platform.OS === 'web' && {position:'fixed',top:0,left:0,right:0,height:visibleHeight,width:'100%',maxWidth:'100%',overflow:'hidden',flex:undefined,paddingTop:0}]}>
        <View style={[s.header,{paddingHorizontal:14,paddingVertical:8,marginBottom:0,flexShrink:0}]}>
          <Text style={s.brand}>TASKIVOO</Text>
          <TouchableOpacity onPress={() => setNl(!nl)}>
            <Text style={s.lang}>{nl ? 'FR' : 'NL'}</Text>
          </TouchableOpacity>
        </View>

      {page !== 'home' && page !== 'legal' && session && (profile?.account_type === 'client' || isPro) && <View style={{paddingHorizontal:14,paddingBottom:6,flexShrink:0}}>
        <TouchableOpacity accessibilityRole="button" style={{flexDirection:'row',alignItems:'center',gap:8,borderWidth:1,borderColor:'#087F6D',borderRadius:12,paddingVertical:10,paddingHorizontal:12}} onPress={()=>{if(page==='quotePreview'){quoteRun.current++;setPage('bookingDetail');}else if(alertOrigin&&['bookingDetail','conversation','offers','offerDetail','extra'].includes(page)){setAlertOrigin(false);loadAlerts();}else if(page==='offerDetail'){setPage('offers');}else if(page==='requestDetail'){setPage('requests');}else if(page==='conversation'){loadBookings(true);}else if(page==='bookingDetail'){if(fromInbox)loadBookings(true);else setPage('bookings');}else{setAlertOrigin(false);setPage('home');}}}>
          <Ionicons name="arrow-back" size={20} color="#087F6D" />
          <Text style={{color:'#087F6D',fontWeight:'700',flex:1}}>{page==='quotePreview'?t('Retour à la prestation','Terug naar de dienst'):alertOrigin&&['bookingDetail','conversation','offers','offerDetail','extra'].includes(page)?t('Retour aux notifications','Terug naar meldingen'):page==='offerDetail'?t('Retour aux offres','Terug naar offertes'):page==='requestDetail'?t('Retour aux demandes','Terug naar aanvragen'):page==='conversation'?t('Retour aux messages','Terug naar berichten'):page==='bookingDetail'?t('Retour aux réservations','Terug naar boekingen'):t('Retour aux prestations','Terug naar diensten')}</Text>
        </TouchableOpacity>
      </View>}

      <ScrollView key={page} style={{flex:1,minHeight:0,width:'100%'}} contentContainerStyle={[s.body,compact && {paddingTop:4,paddingBottom:8}]} keyboardShouldPersistTaps="handled">
        {!!notice && page!=='home' && <Text style={s.desc}>{notice}</Text>}
        {page === 'legal' ? <View>
          <TouchableOpacity style={s.secondary} onPress={()=>setPage(legalBack)}><Text style={s.green}>{t('Retour','Terug')}</Text></TouchableOpacity>
          <Text style={s.heading}>{t('Conditions et informations légales','Voorwaarden en wettelijke informatie')}</Text>
          <TouchableOpacity style={legalKind==='legal'?s.primary:s.secondary} onPress={()=>setLegalKind('legal')}><Text style={legalKind==='legal'?s.white:s.green}>{t('Conditions de préinscription','Voorinschrijvingsvoorwaarden')}</Text></TouchableOpacity>
          <TouchableOpacity style={legalKind==='privacy'?s.primary:s.secondary} onPress={()=>setLegalKind('privacy')}><Text style={legalKind==='privacy'?s.white:s.green}>{t('Politique de confidentialité','Privacyverklaring')}</Text></TouchableOpacity>
          <TouchableOpacity style={legalKind==='insurance'?s.primary:s.secondary} onPress={()=>setLegalKind('insurance')}><Text style={legalKind==='insurance'?s.white:s.green}>{t('Assurance professionnelle obligatoire','Verplichte beroepsverzekering')}</Text></TouchableOpacity>
          {legalKind==='insurance'?<View style={s.requestCard}>
            <Text style={s.heading}>{t('Obligation des prestataires indépendants','Verplichting voor zelfstandige dienstverleners')}</Text>
            <Text style={s.desc}>{t('Les prestataires doivent disposer de leur propre assurance professionnelle adaptée aux prestations proposées. L’engagement est obligatoire avant toute prestation.','Dienstverleners moeten een eigen beroepsverzekering hebben die past bij hun diensten. De verklaring is verplicht vóór elke dienstverlening.')}</Text>
            <Text style={s.desc}>{t('Une attestation d’assurance n’est pas obligatoire pour créer un compte. Elle peut être demandée avant toute prestation.','Een verzekeringsattest is niet verplicht om een account aan te maken. Het kan vóór elke dienstverlening worden gevraagd.')}</Text>
            <Text style={s.heading}>{t('Déclaration du prestataire','Verklaring van de dienstverlener')}</Text>
            <Text style={s.desc}>{t('Je certifie disposer de ma propre assurance professionnelle adaptée aux prestations que je propose sur TASKIVOO. Je m’engage à maintenir cette assurance valide et à fournir une attestation sur demande.','Ik verklaar dat ik een eigen beroepsverzekering heb die past bij de diensten die ik op TASKIVOO aanbied. Ik verbind mij ertoe deze verzekering geldig te houden en op verzoek een attest te bezorgen.')}</Text>
            {insuranceOpen ? <>
              {insuranceReceipt ? <View accessibilityLiveRegion="polite" style={{backgroundColor:'#EAF5F0',padding:12,borderRadius:12,marginBottom:12}}>
                <Text style={s.green}>{t('Déclaration acceptée et enregistrée','Verklaring aanvaard en opgeslagen')}</Text>
                <Text style={s.desc}>{t('Acceptée le','Aanvaard op')} {new Date(insuranceReceipt.accepted_at).toLocaleString(nl?'nl-BE':'fr-BE')}</Text>
                <Text style={s.desc}>{t('Version','Versie')} : {insuranceReceipt.version}</Text>
              </View> : <>
                {insuranceState==='loading'&&<Text style={s.desc}>{t('Vérification de votre déclaration…','Uw verklaring controleren…')}</Text>}
                {insuranceState==='unavailable'&&<Text style={s.desc}>{t('Statut actuel indisponible. Vous pouvez confirmer votre déclaration si vous êtes assuré.','Huidige status niet beschikbaar. U kunt uw verklaring bevestigen als u verzekerd bent.')}</Text>}
                {insuranceState==='old_version'?<Text style={s.desc}>{t('Une ancienne déclaration est enregistrée. Contactez TASKIVOO pour la renouveler.','Een oudere verklaring is opgeslagen. Neem contact op met TASKIVOO om deze te vernieuwen.')}</Text>:<>
                  <TouchableOpacity accessibilityRole="checkbox" accessibilityState={{checked:insuranceChecked,disabled:insuranceState==='saving'||insuranceState==='loading'}} disabled={insuranceState==='saving'||insuranceState==='loading'} onPress={()=>setInsuranceChecked(v=>!v)} style={{flexDirection:'row',alignItems:'flex-start',gap:10,paddingVertical:14}}>
                    <Ionicons name={insuranceChecked?'checkbox-outline':'square-outline'} size={26} color="#087F6D"/>
                    <Text style={[s.desc,{flex:1,marginBottom:0}]}>{t('Je confirme être assuré et j’accepte la déclaration ci-dessus.','Ik bevestig dat ik verzekerd ben en aanvaard de bovenstaande verklaring.')}</Text>
                  </TouchableOpacity>
                  <TouchableOpacity disabled={!insuranceChecked||insuranceState==='saving'||insuranceState==='loading'} style={[s.primary,{opacity:!insuranceChecked||insuranceState==='saving'||insuranceState==='loading'?0.45:1}]} onPress={acceptInsurance}><Text style={s.white}>{insuranceState==='saving'?t('Enregistrement…','Opslaan…'):t('Accepter et enregistrer','Aanvaarden en opslaan')}</Text></TouchableOpacity>
                </>}
                {insuranceState==='incomplete'&&<Text style={s.desc}>{t('Dossier professionnel incomplet. Vérifiez vos données BCE, TVA et votre date de naissance avant de réessayer.','Professioneel dossier onvolledig. Controleer uw KBO- en btw-gegevens en geboortedatum voordat u opnieuw probeert.')}</Text>}
                {insuranceState==='error'&&<Text style={s.desc}>{t('Enregistrement non confirmé. Réessayez ou contactez TASKIVOO.','Opslag niet bevestigd. Probeer opnieuw of neem contact op met TASKIVOO.')}</Text>}
              </>}
            </>:<Text style={s.desc}>{t('Connectez-vous avec un compte prestataire professionnel pour enregistrer votre déclaration dans l’application.','Log in met een professioneel dienstverlenersaccount om uw verklaring in de app op te slaan.')}</Text>}
            <TouchableOpacity style={s.secondary} onPress={website}><Text style={s.green}>{t('Ouvrir taskivoo.be','Taskivoo.be openen')}</Text></TouchableOpacity>
          </View>:<View style={s.requestCard}>{TASKIVOO_LEGAL[nl?'nl':'fr'][legalKind].map(([tag,content],i)=><Text key={i} style={tag==='h2'?s.heading:s.desc}>{content}</Text>)}</View>}
          <Text style={s.desc}>{t('Version de prélancement. Les conditions définitives seront disponibles avant l’activation des prestations payantes.','Voorinschrijvingsversie. De definitieve voorwaarden zijn beschikbaar vóór de activering van betaalde diensten.')}</Text>
        </View> : page === 'action' && session && action ? <View>
          <Text style={s.heading}>{({publish:t('Publier une demande','Aanvraag plaatsen'),reserve:t('Réserver','Boeken'),reject:t('Refuser cette offre','Offerte weigeren'),reply:t('Répondre','Antwoorden'),directReject:t('Refuser la réservation','Boeking weigeren'),closure:t('Confirmer la clôture','Afsluiting bevestigen')})[action.kind]}</Text>
          {!!action.item?.title && <Text style={s.desc}>{action.item.title}</Text>}
          {action.kind==='publish' && <><Text style={s.desc}>{t('Catégorie','Categorie')}</Text><View style={s.grid}>{[[1,'Ménage','Schoonmaak'],[2,'Jardinage','Tuin'],[3,'Bricolage','Klusjes'],[4,'Déménagement','Verhuizen'],[5,'Garde d’enfants','Kinderopvang'],[6,'Animaux','Dieren'],[7,'Peinture','Schilderen'],[8,'Plomberie','Sanitair'],[9,'Électricité','Elektriciteit'],[10,'Informatique','IT'],[11,'Transport','Vervoer'],[12,'Cours','Lessen'],[13,'Aide à domicile','Thuishulp'],[14,'Meubles','Meubels']].map(([id,fr,ne])=><TouchableOpacity key={id} style={[s.categoryTile,fields.category===String(id)&&s.categorySelected]} onPress={()=>setFields(old=>({...old,category:String(id)}))}><Ionicons name={['sparkles-outline','leaf-outline','construct-outline','cube-outline','happy-outline','paw-outline','color-palette-outline','water-outline','flash-outline','laptop-outline','car-outline','school-outline','home-outline','bed-outline'][id-1]} size={24} color={fields.category===String(id)?'#fff':'#087F6D'}/><Text style={{color:fields.category===String(id)?'#fff':'#163B35',fontWeight:'700',fontSize:13,textAlign:'center'}}>{t(fr,ne)}</Text></TouchableOpacity>)}</View>{field('title',t('Titre','Titel'))}{field('description',t('Description','Beschrijving'))}{addressFields()}{dateField()}<TouchableOpacity disabled={busy||photos.length>=6} style={s.secondary} onPress={choosePhotos}><Ionicons name='camera-outline' size={24} color='#087F6D'/><Text style={s.green}>{t('Ajouter des photos','Foto’s toevoegen')} ({photos.length}/6)</Text></TouchableOpacity>{photos.map((f,i)=><TouchableOpacity key={i} disabled={busy} onPress={()=>setPhotos(old=>old.filter((_,j)=>j!==i))}><Text style={s.desc}>{f.name} ×</Text></TouchableOpacity>)}</>}
          {action.kind==='reserve' && <>{addressFields()}{field('date',t('Date et heure AAAA-MM-JJTHH:MM','Datum en tijd JJJJ-MM-DDTHH:MM'))}{field('message',t('Message facultatif','Optioneel bericht'))}<Text style={s.desc}>{t('Demande de réservation, aucun paiement immédiat.','Boekingsaanvraag, geen onmiddellijke betaling.')}</Text></>}
          {action.kind==='closure' && <><Text style={s.desc}>{t('Montant de la prestation à clôturer, hors frais TASKIVOO :','Af te sluiten dienstbedrag, zonder TASKIVOO-kosten:')} {money(action.item.closure_amount)}</Text><Text style={s.desc}>{t('Confirmer la fin de la prestation uniquement si elle est terminée et conforme. Aucun paiement lancé ici.','Bevestig alleen als de dienst voltooid en conform is. Hier wordt geen betaling gestart.')}</Text></>}
          {action.kind==='reply' && field('message',t('Votre message','Uw bericht'))}
          <Text style={s.desc}>{actionError}</Text>
          <TouchableOpacity style={s.primary} disabled={busy} onPress={submitAction}><Text style={s.white}>{busy?t('En cours…','Bezig…'):t('Confirmer','Bevestigen')}</Text></TouchableOpacity>
          <TouchableOpacity style={s.secondary} disabled={busy} onPress={()=>{setAction(null);setFields({});setPage(action.back==='requests'||action.back==='offers'||action.back==='bookings'?action.back:'extra');}}><Text style={s.green}>{t('Annuler','Annuleren')}</Text></TouchableOpacity>
        </View> : page === 'extra' && session && (profile?.account_type === 'client' || isPro) ? <View>
          <Text style={s.heading}>{extraTitle(extraKind)}</Text>
          {extraKind === 'plans' && isPro && <View>
            <Text style={s.heading}>{t('Formules PRO','PRO-formules')}</Text>
            {[
              ['PRO START',349,15],
              ['PRO PLUS',499,30],
              ['PRO PREMIUM',999,null]
            ].map(([name,price,quota])=><View key={name} style={s.requestCard}>
              <Text style={s.heading}>{name}</Text>
              <Text style={s.green}>{price} {t('€ HTVA / an','€ excl. btw / jaar')}</Text>
              <Text style={s.desc}>{quota===null?t('Prestations illimitées','Onbeperkte diensten'):quota+' '+t('prestations','diensten')}</Text>
              <Text style={s.desc}>{t('Sans commission avec un abonnement PRO actif.','Geen commissie met een actief PRO-abonnement.')}</Text>
            </View>)}
            <Text style={s.heading}>{t('Mes abonnements enregistrés','Mijn geregistreerde abonnementen')}</Text>
          </View>}
          {extraState === 'loading' && <Text style={s.desc}>{t('Chargement…','Laden…')}</Text>}
          {extraState === 'error' && <Text style={s.desc}>{t('Lecture impossible. Réessayez ou reconnectez-vous.','Lezen mislukt. Probeer opnieuw of log opnieuw in.')}</Text>}
          {extraState === 'ready' && !extra.length && <Text style={s.desc}>{extraKind==='plans'?t('Aucun abonnement enregistré.','Geen geregistreerde abonnementen.'):t('Aucun résultat.','Geen resultaten.')}</Text>}
          {['jobs','services'].includes(extraKind) && <TextInput style={s.input} placeholder={t('Filtrer par titre ou ville','Filter op titel of stad')} value={searchText} onChangeText={setSearchText}/>}
          {extraState === 'ready' && extra.filter(x=>!['jobs','services'].includes(extraKind)||[x.title,x.city,x.description].join(' ').toLowerCase().includes(searchText.toLowerCase())).map((x,i)=><View key={String(x.id ?? i)} style={s.requestCard}>
            <Text style={s.heading}>{extraKind === 'messages' ? (x.sender_id === session.user.id ? t('Envoyé','Verzonden') : t('Reçu','Ontvangen')) : x.title || x.plan_code || '#'+x.id}</Text>
            {!!x.city && <Text style={s.desc}>{x.city}</Text>}
            {!!(x.description || x.content || x.message) && <Text style={s.desc}>{x.description || x.content || x.message}</Text>}
            {!!x.status && <Text style={s.badge}>{bookingLabel(x.status)}</Text>}
            {extraKind === 'payments' && <Text style={s.desc}>{money(isPro ? x.provider_total : x.client_total)}</Text>}
            {extraKind === 'sent' && fiscalDetails(x)}
            {extraKind === 'sent' && <Text style={s.desc}>{money(x.proposed_price)}</Text>}
            {extraKind === 'services' && <Text style={s.desc}>{x.pricing_type === 'hourly' ? money(x.hourly_rate)+'/h' : x.pricing_type === 'fixed' ? money(x.fixed_price) : t('Tarif à confirmer','Tarief te bevestigen')}</Text>}
            {extraKind==='services' && !isPro && actionButton(t('Réserver','Boeken'),'reserve',x,'services')}
            {extraKind==='messages' && actionButton(t('Répondre','Antwoorden'),'reply',x,'messages')}
            {extraKind==='jobs' && isPro && <TouchableOpacity style={s.secondary} onPress={website}><Text style={s.green}>{t('Envoyer une offre sur le site','Offerte via website')}</Text></TouchableOpacity>}
            {!!(x.created_at || x.period_end) && <Text style={s.desc}>{String(x.created_at || x.period_end).slice(0,10)}</Text>}
          </View>)}
          <Text style={s.desc}>{t('Résultats limités.','Beperkt aantal resultaten.')}</Text>
          <TouchableOpacity style={s.primary} disabled={extraState === 'loading'} onPress={()=>loadExtra(extraKind)}><Text style={s.white}>{t('Actualiser','Vernieuwen')}</Text></TouchableOpacity>
          <TouchableOpacity style={s.secondary} onPress={()=>setPage('home')}><Text style={s.green}>{t('Retour','Terug')}</Text></TouchableOpacity>
        </View> : page === 'offers'  && session && profile?.account_type === 'client' ? <View>
          <Text style={s.heading}>{t('Mes offres reçues','Mijn ontvangen offertes')}</Text>
          {offerState === 'loading' && <Text style={s.desc}>{t('Chargement…','Laden…')}</Text>}
          {offerState === 'error' && <Text style={s.desc}>{t('Impossible de charger vos offres. Réessayez ou reconnectez-vous.','Uw offertes konden niet worden geladen. Probeer opnieuw of log opnieuw in.')}</Text>}
          {offerState === 'ready' && offers.length === 0 && <Text style={s.desc}>{t('Aucune offre reçue.','Geen offertes ontvangen.')}</Text>}
          {offerState === 'ready' && offers.map(o => <TouchableOpacity accessibilityRole="button" key={String(o.id)} style={s.requestCard} onPress={()=>{setSelectedOffer(o);setPage('offerDetail');}}>
            <Text style={s.heading}>{o.title || t('Offre','Offerte') + ' #' + o.id}</Text>
            <Text style={s.badge}>{bookingLabel(o.status)}</Text>
            <Text style={s.desc}>{t('Montant proposé','Voorgesteld bedrag')}: {money(o.proposed_price)}</Text>
            <Text style={s.green}>{t('Voir les détails ›','Details bekijken ›')}</Text>
          </TouchableOpacity>)}
          <Text style={s.desc}>{t('Jusqu’à 100 offres sur vos 100 demandes les plus récentes.','Tot 100 offertes op uw 100 meest recente aanvragen.')}</Text>
          <TouchableOpacity style={s.primary} disabled={offerState === 'loading'} onPress={loadOffers}><Text style={s.white}>{t('Actualiser','Vernieuwen')}</Text></TouchableOpacity>
          <TouchableOpacity style={s.secondary} onPress={() => setPage('home')}><Text style={s.green}>{t('Retour','Terug')}</Text></TouchableOpacity>
        </View> : page === 'offerDetail' && session && profile?.account_type === 'client' && selectedOffer ? <View>
          <Text style={s.heading}>{t('Détails de l’offre','Details van de offerte')}</Text>
          {[selectedOffer].map(o=><View key={String(o.id)} style={s.requestCard}>
            <Text style={s.heading}>{o.title || t('Offre','Offerte') + ' #' + o.id}</Text>
            <Text style={s.badge}>{bookingLabel(o.status)}</Text>
            <Text style={s.desc}>{t('Montant proposé (hors frais TASKIVOO) : ','Voorgesteld bedrag (zonder TASKIVOO-kosten): ')}{o.proposed_price == null ? t('Non défini','Niet bepaald') : Number(o.proposed_price).toFixed(2).replace('.',',') + ' €'}</Text>
            {fiscalDetails(o)}
            {!!o.message && <Text style={s.desc}>{o.message}</Text>}
            {o.status==='pending' && <>{actionButton(t('Refuser','Weigeren'),'reject',o,'offers')}<TouchableOpacity style={s.secondary} onPress={website}><Text style={s.green}>{t('Accepter sur le site','Aanvaarden via website')}</Text></TouchableOpacity></>}
          </View>)}
        </View> : page === 'contacts' && session && (profile?.account_type==='client'||isPro) ? <View>
          <Text style={s.heading}>{isPro?t('Mes clients','Mijn klanten'):t('Mes prestataires','Mijn dienstverleners')}</Text>
          {bookingState==='loading' && <Text style={s.desc}>{t('Chargement…','Laden…')}</Text>}
          {bookingState==='error' && <Text style={s.desc}>{t('Chargement impossible','Laden mislukt')}</Text>}
          {bookingState==='ready' && Object.entries(bookings.filter(b=>['confirmed','accepted','completed'].includes(b.status)).reduce((groups,b)=>{const other=isPro?b.client_id:b.provider_id;if(other)(groups[other]||(groups[other]=[])).push(b);return groups;},{})).map(([other,items])=><View key={other} style={s.requestCard}>{avatar(items[0],36)}<Text style={s.green}>{personName(items[0])}</Text><Text style={s.desc}>{items.length} {t('prestation(s)','dienst(en)')}</Text>{items.map(b=><Text key={b.kind+b.id} style={s.desc}>{b.service_title||t('Réservation','Boeking')+' #'+b.id} · {bookingLabel(b.status)}</Text>)}</View>)}
          {bookingState==='ready' && !bookings.some(b=>['confirmed','accepted','completed'].includes(b.status)) && <Text style={s.desc}>{t('Aucun contact pour le moment.','Nog geen contacten.')}</Text>}
          <TouchableOpacity style={s.secondary} onPress={()=>loadBookings('contacts')}><Text style={s.green}>{t('Actualiser','Vernieuwen')}</Text></TouchableOpacity>
          <TouchableOpacity style={s.secondary} onPress={()=>setPage('home')}><Text style={s.green}>{t('Retour','Terug')}</Text></TouchableOpacity>
        </View> : page === 'inbox' && session && (profile?.account_type==='client'||isPro) ? <View>
          <Text style={s.heading}>{t('Mes messages','Mijn berichten')}</Text>
          <TextInput style={s.input} placeholder={t('Rechercher une conversation','Zoek een gesprek')} value={inboxSearch} onChangeText={setInboxSearch}/>
          {bookingState==='loading' && <Text style={s.desc}>{t('Chargement…','Laden…')}</Text>}
          {bookingState==='error' && <Text style={s.desc}>{t('Chargement impossible','Laden mislukt')}</Text>}
          {bookingState==='ready' && bookings.length===0 && <Text style={s.desc}>{t('Aucune conversation liée à une réservation.','Geen gesprek bij een boeking.')}</Text>}
          <View style={{flexDirection:'row',marginBottom:12}}>{[['active',t('En cours','Lopend')],['closed',t('Historique','Geschiedenis')]].map(([k,label])=><TouchableOpacity key={k} onPress={()=>setInboxTab(k)} style={{flex:1,padding:12,borderBottomWidth:3,borderColor:inboxTab===k?'#087F6D':'#E2EBE7'}}><Text style={[s.green,{textAlign:'center'}]}>{label}</Text></TouchableOpacity>)}</View>
          {bookingState==='ready' && bookings.filter(b=>(inboxTab==='closed')===['completed','cancelled','rejected','refused'].includes(b.status)).filter(b=>[personName(b),b.service_title,b.id,b.last?.content].join(' ').toLowerCase().includes(inboxSearch.toLowerCase())).map(b=><TouchableOpacity key={b.kind+b.id} style={[s.requestCard,{flexDirection:'row',alignItems:'center',gap:12}]} onPress={()=>openBooking(b,true)}>
            {avatar(b,54)}<View style={{flex:1}}><Text style={s.desc}>{personName(b)}</Text><Text style={[s.green,{textAlign:'left'}]}>{b.service_title||t('Réservation','Boeking')+' #'+b.id}</Text><Text style={s.desc} numberOfLines={2}>{b.last?.content||(b.previewUnavailable?t('Aperçu indisponible','Voorbeeld niet beschikbaar'):t('Aucun message','Geen berichten'))}</Text>{b.last?.created_at&&<Text style={s.desc}>{new Date(b.last.created_at).toLocaleDateString(nl?'nl-BE':'fr-BE')}</Text>}</View><Ionicons name="chevron-forward" size={20} color="#647870"/>
          </TouchableOpacity>)}
          <TouchableOpacity style={s.secondary} onPress={()=>loadBookings(true)}><Text style={s.green}>{t('Actualiser','Vernieuwen')}</Text></TouchableOpacity>
          <TouchableOpacity style={s.secondary} onPress={()=>setPage('home')}><Text style={s.green}>{t('Retour','Terug')}</Text></TouchableOpacity>
        </View> : page === 'quotePreview' && session && isPro && selectedBooking ? <View>
          <Text style={s.heading}>{t('Simulation de devis','Offertesimulatie')}</Text>
          <Text style={s.desc}>{t('Simulation uniquement : aucun devis envoyé, aucun paiement.','Alleen simulatie: geen offerte verzonden, geen betaling.')}</Text>
          <View style={s.grid}>{[['fixed',t('Forfait','Vaste prijs')],['hourly',t('À l’heure','Per uur')]].map(([k,label])=><TouchableOpacity key={k} style={[s.categoryTile,quoteFields.type===k&&s.categorySelected]} onPress={()=>editQuote('type',k)}><Text style={{color:quoteFields.type===k?'#fff':'#087F6D',fontWeight:'700'}}>{label}</Text></TouchableOpacity>)}</View>
          <TextInput style={s.input} keyboardType="decimal-pad" placeholder={quoteFields.type==='hourly'?t('Tarif horaire HTVA','Uurtarief excl. btw'):t('Montant HTVA','Bedrag excl. btw')} value={quoteFields.price} onChangeText={v=>editQuote('price',v)}/>
          {quoteFields.type==='hourly'&&<TextInput style={s.input} keyboardType="decimal-pad" placeholder={t('Nombre d’heures','Aantal uren')} value={quoteFields.hours} onChangeText={v=>editQuote('hours',v)}/>}
          <Text style={s.heading}>{t('Taux de TVA','Btw-tarief')}</Text><View style={s.grid}>{['0','6','12','21'].map(rate=><TouchableOpacity key={rate} style={[s.categoryTile,quoteFields.rate===rate&&s.categorySelected]} onPress={()=>editQuote('rate',rate)}><Text style={{color:quoteFields.rate===rate?'#fff':'#087F6D',fontWeight:'700'}}>{rate} %</Text></TouchableOpacity>)}</View>
          <TouchableOpacity style={s.primary} disabled={quoteBusy} onPress={calculateQuote}><Text style={s.white}>{quoteBusy?t('Calcul…','Berekenen…'):t('Calculer le devis','Offerte berekenen')}</Text></TouchableOpacity>
          {!!quoteError&&<Text style={s.desc}>{quoteError}</Text>}
          {quoteResult&&<View style={s.requestCard}><Text style={s.desc}>HTVA / excl. btw : {money(quoteResult.montant_ht)}</Text><Text style={s.desc}>TVA / btw : {money(quoteResult.montant_tva)}</Text><Text style={s.green}>TVAC / incl. btw : {money(quoteResult.montant_tvac)}</Text><Text style={s.desc}>{fiscalRegimeLabel(quoteResult.regime_fiscal)}</Text><Text style={s.desc}>{t('Acompte : 0 €. Frais TASKIVOO non inclus. Envoi désactivé jusqu’à validation des paiements.','Voorschot: € 0. TASKIVOO-kosten niet inbegrepen. Verzending uitgeschakeld tot de betalingen zijn gevalideerd.')}</Text></View>}
        </View> : page === 'bookingDetail' && session && selectedBooking && (profile?.account_type==='client'||isPro) ? <View>
          <Text style={s.heading}>{t('Détails de la prestation','Details van de dienst')}</Text>
          {[selectedBooking].map(b=><View key={b.kind+b.id} style={s.requestCard}>
            <Text style={s.heading}>{b.service_title || t('Réservation','Boeking') + ' #' + b.id}</Text>
            <Text style={s.badge}>{bookingLabel(b.status)}</Text>
            <Text style={s.desc}>{t('Montant convenu de la prestation (hors frais TASKIVOO) : ','Afgesproken dienstbedrag (zonder TASKIVOO-kosten): ')}{b.agreed_price == null ? t('Non défini','Niet bepaald') : Number(b.agreed_price).toFixed(2).replace('.',',') + ' €'}</Text>
            {fiscalDetails(b)}
            {b.kind==='direct' && <Text style={s.desc}>{b.quote_accepted_at?t('Devis accepté','Offerte aanvaard'):t('Devis non accepté','Offerte niet aanvaard')}</Text>}
            {b.agreed_price!=null && <View style={{backgroundColor:'#EAF5F0',borderRadius:14,padding:14,marginTop:12}}><Text style={s.green}>{t('Récapitulatif financier','Financieel overzicht')}</Text><Text style={s.desc}>{t('Prestation hors frais TASKIVOO','Dienst zonder TASKIVOO-kosten')} : {money(b.agreed_price)}</Text><Text style={s.desc}>{t('Acompte prévu (non vérifié)','Voorzien voorschot (niet geverifieerd)')} : {b.deposit_amount==null?t('Non renseigné','Niet opgegeven'):money(b.deposit_amount)}</Text><Text style={s.desc}>{t('Aucun paiement déclenché ici.','Hier wordt geen betaling gestart.')}</Text></View>}
            {b.kind==='direct' && b.agreed_price!=null && <View style={{marginTop:12}}><Text style={s.green}>{t('Conditions du devis','Offertevoorwaarden')}</Text><Text style={s.desc}>{b.pricing_type==='hourly'?t('Tarif horaire','Uurtarief'):b.pricing_type==='fixed'?t('Forfait','Vaste prijs'):t('Type non renseigné','Type niet opgegeven')}</Text>{b.pricing_type==='hourly' && <Text style={s.desc}>{money(b.hourly_rate)} / h · {b.estimated_hours} h</Text>}{b.quote_accepted_at && <Text style={s.desc}>{t('Accepté le','Aanvaard op')} {new Date(b.quote_accepted_at).toLocaleDateString(nl?'nl-BE':'fr-BE')}</Text>}</View>}
            {isPro&&b.kind==='direct'&&b.status==='accepted'&&!b.quote_accepted_at&&<TouchableOpacity style={s.secondary} onPress={startQuote}><Text style={s.green}>{t('Simuler un devis avec TVA','Offerte met btw simuleren')}</Text></TouchableOpacity>}
            {profile.account_type==='client'&&b.kind==='direct'&&b.status==='accepted'&&!b.quote_accepted_at&&<Text style={s.desc}>{t('Acceptation du devis non activée dans cette version.','Offerte aanvaarden nog niet actief in deze versie.')}</Text>}
            {!!b.closure_requested_at && <Text style={s.desc}>{b.closure_disputed_at?t('Clôture contestée','Afsluiting betwist'):b.closure_accepted_at?t('Clôture acceptée','Afsluiting aanvaard'):t('Clôture demandée','Afsluiting aangevraagd')}</Text>}
            {!!b.closure_deadline && <Text style={s.desc}>{t('Échéance','Uiterste datum')} : {new Date(b.closure_deadline).toLocaleString(nl?'nl-BE':'fr-BE')}</Text>}
            {profile.account_type==='client' && ((b.kind==='standard'&&b.status==='confirmed')||(b.kind==='direct'&&b.status==='accepted'&&b.quote_accepted_at)) && b.closure_requested_at && !b.closure_disputed_at && !b.closure_accepted_at && Number(b.closure_amount)>0 && Number(b.closure_amount)===Number(b.agreed_price) && actionButton(t('Confirmer la clôture','Afsluiting bevestigen'),'closure',b,'bookings')}
            {b.service_amount_ttc==null && <Text style={s.desc}>{t('Ventilation TVA non disponible pour cette réservation.','Btw-details niet beschikbaar voor deze boeking.')}</Text>}
            {Number(b.deposit_amount)>0 && <Text style={s.desc}>{t('Solde théorique après acompte prévu (paiement non vérifié)','Theoretisch saldo na voorzien voorschot (betaling niet geverifieerd)')} : {money(Number(b.agreed_price)-Number(b.deposit_amount))}</Text>}
          </View>)}
          <TouchableOpacity style={s.secondary} onPress={()=>openBooking(selectedBooking,true,alertOrigin)}><Text style={s.green}>{t('Ouvrir la conversation','Gesprek openen')}</Text></TouchableOpacity>
          <Text style={s.desc}>{t('Modification des devis, contestations et paiements : non activés dans cette version.','Offertes wijzigen, betwistingen en betalingen: niet actief in deze versie.')}</Text>
        </View> : page === 'conversation' && session && selectedBooking && (profile?.account_type==='client'||isPro) ? <View>
          <View style={{flexDirection:'row',alignItems:'center',paddingVertical:12,marginBottom:12}}>{avatar(selectedBooking,44)}<View style={{flex:1,marginLeft:12}}><Text style={s.heading}>{personName(selectedBooking)}</Text><Text style={s.desc}>{selectedBooking.service_title||t('Réservation','Boeking')+' #'+selectedBooking.id}</Text></View></View>
          <Text style={s.heading}>{t('Messagerie','Berichten')}</Text>
          <TouchableOpacity style={s.secondary} disabled={threadBusy} onPress={()=>threadRead(selectedBooking)}><Text style={s.green}>{t('Actualiser la conversation','Gesprek vernieuwen')}</Text></TouchableOpacity>
          {thread.map((m,i)=>{const mine=m.sender_id===session.user.id;return <View key={i} style={{alignSelf:mine?'flex-end':'flex-start',maxWidth:'86%',minWidth:'35%',backgroundColor:mine?'#087F6D':'#FFFFFF',borderRadius:18,padding:14,marginVertical:5,borderWidth:mine?0:1,borderColor:'#E2EBE7'}}><Text style={{color:mine?'#FFFFFF':'#163B35',fontSize:15}}>{m.content}</Text><Text style={{color:mine?'#D8F1E9':'#526560',fontSize:11,marginTop:6,textAlign:'right'}}>{m.created_at?new Date(m.created_at).toLocaleString(nl?'nl-BE':'fr-BE'):''}</Text></View>;})}
          <Text style={s.desc}>{threadStatus}</Text>
          <TextInput style={s.input} placeholder={t('Votre message','Uw bericht')} value={draft} onChangeText={setDraft} multiline editable={!threadBusy}/>
          <TouchableOpacity style={s.primary} disabled={threadBusy||!draft.trim()} onPress={sendThread}><Text style={s.white}>{t('Envoyer','Verzenden')}</Text></TouchableOpacity>
        </View> : page === 'bookings' && session && (profile?.account_type === 'client' || isPro) ? <View>
          <Text style={s.heading}>{t('Mes réservations','Mijn boekingen')}</Text>
          {bookingState === 'loading' && <Text style={s.desc}>{t('Chargement…','Laden…')}</Text>}
          {bookingState === 'error' && <Text style={s.desc}>{t('Impossible de charger vos réservations. Réessayez ou reconnectez-vous.','Uw boekingen konden niet worden geladen. Probeer opnieuw of log opnieuw in.')}</Text>}
          {bookingState === 'ready' && bookings.length === 0 && <Text style={s.desc}>{t('Aucune réservation.','Geen boekingen.')}</Text>}
          {bookingState === 'ready' && bookings.filter(b=>bookingFilter==="all"||(bookingFilter==="closed"?["completed","cancelled","rejected"].includes(b.status):!["completed","cancelled","rejected"].includes(b.status))).map(b => <TouchableOpacity accessibilityRole="button" key={b.kind+b.id} style={s.requestCard} onPress={()=>openBooking(b)}>
            <Text style={s.heading}>{b.service_title || t('Réservation','Boeking')+' #'+b.id}</Text><Text style={s.badge}>{bookingLabel(b.status)}</Text><Text style={s.desc}>{money(b.agreed_price)}</Text><Text style={s.green}>{t('Voir les détails','Details bekijken')}  ›</Text>
          </TouchableOpacity>)}
          <Text style={s.desc}>{t('Jusqu’à 100 réservations récentes par type.','Tot 100 recente boekingen per type.')}</Text>
          <TouchableOpacity style={s.primary} disabled={bookingState === 'loading'} onPress={()=>loadBookings(false,bookingFilter)}><Text style={s.white}>{t('Actualiser','Vernieuwen')}</Text></TouchableOpacity>
          <TouchableOpacity style={s.secondary} onPress={() => setPage('home')}><Text style={s.green}>{t('Retour','Terug')}</Text></TouchableOpacity>
        </View> : page === 'requestDetail' && session && profile?.account_type === 'client' && selectedRequest ? <View>
          <Text style={s.heading}>{t('Détails de la demande','Details van de aanvraag')}</Text>
          <View style={s.requestCard}>
            <Text style={s.heading}>{selectedRequest.title}</Text>
            <Text style={s.badge}>{statusLabel(selectedRequest.status)}</Text>
            <Text style={s.desc}>{[selectedRequest.postal_code,selectedRequest.city].filter(Boolean).join(' ')}</Text>
            <Text style={s.heading}>{t('Description','Beschrijving')}</Text>
            <Text style={s.desc}>{selectedRequest.description || t('Non renseignée','Niet opgegeven')}</Text>
            {selectedRequest.budget!=null && <Text style={s.desc}>{t('Budget','Budget')}: {money(selectedRequest.budget)}</Text>}
          </View>
        </View> : page === 'requests'  && session && profile?.account_type === 'client' ? <View>
          <Text style={s.heading}>{t('Mes demandes','Mijn aanvragen')}</Text>
          {actionButton(t('Nouvelle demande','Nieuwe aanvraag'),'publish',null,'requests')}
          {requestState === 'loading' && <Text style={s.desc}>{t('Chargement…','Laden…')}</Text>}
          {requestState === 'error' && <Text style={s.desc}>{t('Impossible de charger vos demandes. Réessayez ou reconnectez-vous.','Uw aanvragen konden niet worden geladen. Probeer opnieuw of log opnieuw in.')}</Text>}
          {requestState === 'ready' && requests.length === 0 && <Text style={s.desc}>{t('Aucune demande pour le moment.','Nog geen aanvragen.')}</Text>}
          {requestState === 'ready' && requests.map(item => <TouchableOpacity accessibilityRole="button" key={String(item.id)} style={s.requestCard} onPress={()=>{setSelectedRequest(item);setAlertOrigin(false);setPage('requestDetail');}}>
            <Text style={s.heading}>{item.title}</Text>
            <Text style={s.desc}>{item.city}</Text>
            <Text style={s.badge}>{statusLabel(item.status)}</Text>
            <Text style={s.green}>{t('Voir les détails ›','Details bekijken ›')}</Text>
          </TouchableOpacity>)}
          {requests.length === 100 && <Text style={s.desc}>{t('100 demandes les plus récentes.','100 meest recente aanvragen.')}</Text>}
          <TouchableOpacity style={s.primary} disabled={requestState === 'loading'} onPress={loadRequests}><Text style={s.white}>{t('Actualiser','Vernieuwen')}</Text></TouchableOpacity>
          <TouchableOpacity style={s.secondary} onPress={() => setPage('home')}><Text style={s.green}>{t('Retour','Terug')}</Text></TouchableOpacity>
        </View> : page === 'login' ? <View>
          <Text style={s.heading}>{t('Connexion', 'Inloggen')}</Text>
          <TextInput style={s.input} accessibilityLabel={t('Adresse e-mail','E-mailadres')} placeholder={t('Adresse e-mail','E-mailadres')} value={email} onChangeText={setEmail} autoCapitalize="none" autoCorrect={false} keyboardType="email-address" />
          <TextInput style={s.input} accessibilityLabel={t('Mot de passe','Wachtwoord')} placeholder={t('Mot de passe','Wachtwoord')} value={password} onChangeText={setPassword} secureTextEntry autoCapitalize="none" />
          <Text style={s.desc}>{notice}</Text>
          <TouchableOpacity style={s.primary} disabled={busy} onPress={login}><Text style={s.white}>{busy ? t('Connexion…','Inloggen…') : t('Se connecter','Inloggen')}</Text></TouchableOpacity>
          <TouchableOpacity style={s.secondary} onPress={website}><Text style={s.green}>{t('Inscription / mot de passe oublié sur le site','Registreren / wachtwoord vergeten op de website')}</Text></TouchableOpacity>
          {menuRow('document-text-outline',t('Conditions et informations légales','Voorwaarden en wettelijke informatie'),()=>openLegal())}
          <TouchableOpacity onPress={() => {setPage('home');setPassword('');setNotice('');}}><Text style={s.heading}>{t('Retour','Terug')}</Text></TouchableOpacity>
        </View> : session ? <View>
          {!profile && <Text style={s.desc}>{profileError?t('Profil indisponible','Profiel niet beschikbaar'):t('Chargement…','Laden…')}</Text>}
          {profileError && menuRow('refresh-outline',t('Réessayer','Opnieuw proberen'),()=>loadProfile(session))}
          {session?.user?.id==='8fb07a49-753e-4586-abb1-8a641aec0be8' && profile?.account_type==='provider' && !isPro && <TouchableOpacity style={s.secondary} onPress={()=>setDemoOpen(true)}><Text style={s.green}>{t('Tester l’espace PRO (démo)','PRO-ruimte testen (demo)')}</Text></TouchableOpacity>}
          {profile?.account_type==='provider'&&!isPro&&<Text style={s.desc}>{t('Les prestations sont réservées aux professionnels.','Diensten zijn voorbehouden aan professionals.')}</Text>}
          {page==='alerts' ? <><Text style={s.heading}>{t('Notifications','Meldingen')}</Text><Text style={s.desc}>{t('Activité récente · actualisation toutes les 2 minutes','Recente activiteit · elke 2 minuten vernieuwd')}</Text><TouchableOpacity style={s.secondary} onPress={()=>loadAlerts()}><Text style={s.green}>{t('Actualiser','Vernieuwen')}</Text></TouchableOpacity>{activityState==='loading'&&<Text style={s.desc}>{t('Chargement…','Laden…')}</Text>}{activityState==='partial'&&<Text style={s.desc}>{t('Certaines données sont indisponibles.','Sommige gegevens zijn niet beschikbaar.')}</Text>}{activityState==='ready'&&!activity.length&&<Text style={s.desc}>{t('Aucune activité.','Geen activiteit.')}</Text>}<TouchableOpacity style={s.secondary} onPress={()=>saveAlertReads(activity)}><Text style={s.green}>{t('Tout marquer comme lu','Alles als gelezen markeren')}</Text></TouchableOpacity>{activity.map(a=><TouchableOpacity key={a.key} style={s.requestCard} onPress={()=>{markRead(a);setAlertOrigin(true);if(a.booking)openBooking(a.booking,a.type==='message',true);else if(isPro)loadExtra('sent',a.offerId);else loadOffers(a.offerId);}}><Text style={s.green}>{!readAlerts[alertKey(a)]?'🔴 ':''}{a.type==='message'?t('Message reçu','Ontvangen bericht'):a.type==='offer'?t('Offre','Offerte'):t('Réservation','Boeking')}</Text><Text style={s.heading}>{a.title}</Text><Text style={s.desc}>{a.content||bookingLabel(a.status)}</Text><Text style={s.green}>{t('Ouvrir ›','Openen ›')}</Text><Text style={s.desc}>{a.date?new Date(a.date).toLocaleDateString(nl?'nl-BE':'fr-BE'):''}</Text></TouchableOpacity>)}</> : page==='account' ? <>
            <View style={s.profilePanel}><Ionicons name="person-circle-outline" size={76} color="#087F6D"/><Text style={s.heading}>{profile?.full_name||session.user.email}</Text><Text style={s.desc}>{isPro?'TASKIVOO PRO':t('Client','Klant')}</Text></View>
            {menuRow('person-outline',t('Mon profil sur le site','Mijn profiel op de website'),website)}
            {menuRow('language-outline',t('Langue : Français','Taal: Nederlands'),()=>setNl(!nl))}
            {menuRow('ribbon-outline',extraTitle('plans'),()=>loadExtra('plans'))}
            {menuRow('card-outline',extraTitle('payments'),()=>loadExtra('payments'))}
            {menuRow('document-text-outline',t('Conditions et informations légales','Voorwaarden en wettelijke informatie'),()=>openLegal())}
            {isPro&&menuRow('shield-checkmark-outline',t('Assurance professionnelle obligatoire','Verplichte beroepsverzekering'),()=>openLegal('insurance'))}
            {menuRow('globe-outline',t('Informations et aide sur le site','Informatie en hulp op de website'),website)}
          </> : (profile?.account_type==='client'||isPro)&&<>
            <Text style={s.heading}>{t('Mes prestations','Mijn diensten')}</Text>
            {profile.account_type==='client'&&menuRow('clipboard-outline',t('Mes demandes','Mijn aanvragen'),loadRequests)}
            {menuRow('mail-outline',isPro?extraTitle('sent'):t('Offres reçues','Ontvangen offertes'),isPro?()=>loadExtra('sent'):loadOffers)}
            {menuRow('chatbubbles-outline',t('Mes messages','Mijn berichten'),()=>loadExtra('messages'))}
            {menuRow('briefcase-outline',t('Prestations en cours','Lopende diensten'),()=>loadBookings(false,'active'))}
            {menuRow('checkmark-circle-outline',t('Prestations clôturées ou annulées','Afgesloten of geannuleerde diensten'),()=>loadBookings(false,'closed'))}
            {menuRow('calendar-outline',t('Toutes mes réservations','Al mijn boekingen'),()=>loadBookings())}
            {menuRow('people-outline',isPro?t('Mes clients','Mijn klanten'):t('Mes prestataires','Mijn dienstverleners'),()=>loadBookings('contacts'))}
          </>}
          {page === 'home' && session && (profile?.account_type === 'client' || isPro) && <View style={[s.nav,{minHeight:56,borderRadius:14,marginTop:8,paddingBottom:8}] }>
        {tab('briefcase-outline',t('Prestations','Diensten'),()=>setPage('home'),['home','bookings','requests','requestDetail','offers','offerDetail','contacts'].includes(page)||page==='bookingDetail')}
        {tab('search-outline',t('Recherche','Zoeken'),()=>loadExtra(isPro?'jobs':'services'),page==='extra'&&['jobs','services'].includes(extraKind))}
        {tab('notifications-outline',t('Alertes','Meldingen'),()=>loadAlerts(),page==='alerts')}
        {tab('chatbubbles-outline',t('Messages','Berichten'),()=>loadExtra('messages'),page==='inbox'||page==='conversation')}
        {tab('person-outline',t('Compte','Account'),()=>setPage('account'),page==='account'||(page==='extra'&&['plans','payments'].includes(extraKind)))}
      </View>}
          <TouchableOpacity style={[s.logout,compact && {padding:8,marginTop:2}]} onPress={logout}><Text style={s.green}>{t('Déconnexion','Uitloggen')}</Text></TouchableOpacity>
        </View> : <>
        <View style={s.hero}><Text style={s.heroKicker}>
          {t('🇧🇪 Plateforme belge', '🇧🇪 Belgisch platform')}
        </Text>

        <Text style={s.heroTitle}>
          {t('Tous pour 1,\n1 pour tous !', 'Allen voor 1,\n1 voor allen!')}
        </Text>

        <Text style={s.heroText}>
          {t(
            'Trouvez des professionnels près de chez vous.',
            'Vind professionals bij u in de buurt.'
          )}
        </Text></View>

        <TouchableOpacity style={s.primary} onPress={preview}>
          <Text style={s.white}>
            {t('Trouver un prestataire', 'Vind een dienstverlener')}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity style={s.secondary} onPress={preview}>
          <Text style={s.green}>
            {t('Devenir prestataire PRO', 'Word PRO-dienstverlener')}
          </Text>
        </TouchableOpacity>

        <Text style={s.heading}>
          {t('Nos services', 'Onze diensten')}
        </Text>

        <View style={s.grid}>
          {[
            ['🔧', 'Bricolage', 'Klusjes'],
            ['🌳', 'Jardinage', 'Tuinonderhoud'],
            ['🎨', 'Peinture', 'Schilderwerken'],
            ['🧹', 'Nettoyage', 'Schoonmaak'],
            ['📦', 'Déménagement', 'Verhuizingen'],
            ['🐕', 'Animaux', 'Huisdieren']
          ].map(([emoji, fr, ne]) => (
            <TouchableOpacity key={fr} style={s.tile} onPress={preview}>
              <Text style={s.emoji}>{emoji}</Text>
              <Text style={s.tileText}>{t(fr, ne)}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity style={s.primary} onPress={session ? logout : () => setPage('login')}>
          <Text style={s.white}>
            {session ? t('Déconnexion', 'Uitloggen') : t('Connexion / Inscription', 'Inloggen / Registreren')}
          </Text>
        </TouchableOpacity>

        {session && <Text style={s.desc}>{t("Connecté : ", "Ingelogd: ")}{session.user.email}</Text>}
        {menuRow('document-text-outline',t('Conditions et informations légales','Voorwaarden en wettelijke informatie'),()=>openLegal())}
        <Text style={s.footer}>
          TASKIVOO • {t('Version de test', 'Testversie')}
        </Text>
        </>}
      </ScrollView>
      {page !== 'home' && page !== 'legal' && session && (profile?.account_type === 'client' || isPro) && <View style={[s.nav,{minHeight:64}] }>
        {tab('briefcase-outline',t('Prestations','Diensten'),()=>setPage('home'),['home','bookings','requests','requestDetail','offers','offerDetail','contacts'].includes(page)||page==='bookingDetail')}
        {tab('search-outline',t('Recherche','Zoeken'),()=>loadExtra(isPro?'jobs':'services'),page==='extra'&&['jobs','services'].includes(extraKind))}
        {tab('notifications-outline',t('Alertes','Meldingen'),()=>loadAlerts(),page==='alerts')}
        {tab('chatbubbles-outline',t('Messages','Berichten'),()=>loadExtra('messages'),page==='inbox'||page==='conversation')}
        {tab('person-outline',t('Compte','Account'),()=>setPage('account'),page==='account'||(page==='extra'&&['plans','payments'].includes(extraKind)))}
      </View>}

    </SafeAreaView>
  );
}

const s = StyleSheet.create({
 menuRow:{flexDirection:"row",alignItems:"center",gap:12,backgroundColor:"#fff",padding:12,borderRadius:14,marginBottom:7},menuLabel:{flex:1,fontSize:14,color:"#163B35",fontWeight:"600"},profilePanel:{alignItems:"center",padding:18,backgroundColor:"#fff",borderRadius:18,marginBottom:16},
 categoryTile:{width:"48%",padding:12,minHeight:76,marginBottom:8,borderRadius:14,backgroundColor:"#fff",borderWidth:1,borderColor:"#DDE9E4",alignItems:"center",justifyContent:"center",gap:5},categorySelected:{backgroundColor:"#087F6D",borderColor:"#087F6D"},
  hero:{backgroundColor:'#07594E',borderRadius:24,padding:22,marginBottom:18},
  heroKicker:{color:'#B8E9D7',fontSize:11,fontWeight:'800',letterSpacing:1.5,marginBottom:10},
  heroTitle:{color:'#FFFFFF',fontSize:27,fontWeight:'800',lineHeight:34,marginBottom:8},
  heroText:{color:'#D8F1E9',fontSize:14,lineHeight:21},
  shortcut:{width:'48.5%',backgroundColor:'#FFFFFF',borderRadius:18,padding:14,minHeight:112,marginBottom:10,borderWidth:1,borderColor:'#E2EBE7'},
  iconBubble:{width:42,height:42,borderRadius:14,backgroundColor:'#E3F3ED',alignItems:'center',justifyContent:'center',marginBottom:10},
  symbol:{fontSize:23,color:'#087F6D',fontWeight:'700'},shortLabel:{fontSize:14,fontWeight:'700',color:'#163B35',paddingRight:8},arrow:{position:'absolute',right:12,top:17,color:'#76958B',fontSize:20},
  nav:{flexDirection:'row',backgroundColor:'#FFFFFF',borderTopWidth:1,borderColor:'#E2EBE7',paddingVertical:8,paddingBottom:Platform.OS==='web'?16:8,width:'100%',flexShrink:0},tab:{flex:1,flexBasis:0,minWidth:0,alignItems:'center',paddingVertical:4},tabIcon:{fontSize:22,color:'#647871'},tabLabel:{fontSize:9,color:'#647871',marginTop:3,textAlign:'center'},active:{color:'#087F6D',fontWeight:'800'},logout:{padding:16,marginTop:8},

  requestCard: {backgroundColor: "white", borderRadius: 14, padding: 16, marginBottom: 12},
  input: { backgroundColor: "white", borderWidth: 1, borderColor: "#087F6D", borderRadius: 10, padding: 14, marginBottom: 12, color: "#163B35" },
  screen: { flex: 1, backgroundColor: '#F5F8F7' },
  body: { padding: 18, paddingTop: 14, paddingBottom: 24 },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 18
  },
  brand: {
    fontSize: 24, fontWeight: '900',
    color: '#087F6D'
  },
  lang: {
    color: '#087F6D', fontWeight: 'bold',
    borderWidth: 1, borderColor: '#087F6D',
    padding: 10, borderRadius: 10
  },
  badge: { color: '#087F6D', fontWeight: '600' },
  title: {
    fontSize: 38, fontWeight: '900',
    color: '#163B35', marginVertical: 15
  },
  desc: {
    fontSize: 14, color: '#526560',
    marginBottom: 12, lineHeight: 21
  },
  primary: {
    backgroundColor: '#087F6D', padding: 13,
    borderRadius: 14, marginBottom: 12
  },
  secondary: {
    borderWidth: 1.5, borderColor: '#087F6D',
    padding: 13, borderRadius: 14
  },
  white: {
    color: 'white', fontSize: 16,
    fontWeight: 'bold', textAlign: 'center'
  },
  green: {
    color: '#087F6D', fontSize: 16,
    fontWeight: 'bold', textAlign: 'center'
  },
  heading: {
    fontSize: 19, fontWeight: 'bold',
    color: '#163B35', marginVertical: 9
  },
  grid: {
    flexDirection: 'row', flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 15
  },
  tile: {
    width: '31.5%', backgroundColor: 'white',
    borderRadius: 15, padding: 12,
    alignItems: 'center', marginBottom: 12
  },
  emoji: { fontSize: 25, marginBottom: 8 },
  tileText: {
    color: '#163B35', fontWeight: '600',
    textAlign: 'center'
  },
  footer: {
    textAlign: 'center', color: '#73847F',
    marginTop: 15, marginBottom: 20
  }
});

// Isolated demonstration: local state only; no API, payment, or real booking.
function ProDemo({nl,onLanguage,onExit}) {
 const t=(fr,ne)=>nl?ne:fr;
 const [stage,setStage]=useState('menu');
 const [type,setType]=useState('fixed');
 const [price,setPrice]=useState('100');
 const [hours,setHours]=useState('2');
 const [rate,setRate]=useState('21');
 const [plus,setPlus]=useState(false);
 const [result,setResult]=useState(null);
 const [error,setError]=useState('');
 const money=n=>(n/100).toFixed(2).replace('.',',')+' €';
 const edit=(setter,v)=>{setter(v);setResult(null);setError('');};
 const calc=()=>{
  const parse=v=>/^\d+(?:[.,]\d{1,2})?$/.test(v.trim())?Math.round(Number(v.replace(',','.'))*100):NaN;
  const p=parse(price),h=type==='hourly'?parse(hours):100;
  const ht=Math.round(p*h/100);
  if(!Number.isSafeInteger(ht)||ht<=0||ht>99999900||p<=0||p>99999900||h<=0||h>1000000){setError(t('Montant ou durée invalide.','Ongeldig bedrag of duur.'));return;}
  const vat=Math.round(ht*Number(rate)/100), fee=plus?0:Math.round(ht*.2), management=Math.max(500,Math.round(ht*.05+50));
  const feeVat=Math.round(fee*.21), managementVat=Math.round(management*.21);
  setResult({ht,vat,fee,management,feeVat,managementVat,total:ht+vat+fee+management+feeVat+managementVat});setError('');
 };
 const button=(label,fn)=><TouchableOpacity style={s.primary} onPress={fn}><Text style={s.white}>{label}</Text></TouchableOpacity>;
 const line=(label,n)=><Text style={s.desc}>{label} : {money(n)}</Text>;
 return <SafeAreaView style={s.screen}><View style={s.header}><Text style={s.brand}>TASKIVOO PRO</Text><TouchableOpacity onPress={onLanguage}><Text style={s.lang}>{nl?'FR':'NL'}</Text></TouchableOpacity></View><ScrollView contentContainerStyle={s.body} keyboardShouldPersistTaps="handled">
 <Text style={s.green}>{t('DÉMONSTRATION — données fictives','DEMO — fictieve gegevens')}</Text><Text style={s.desc}>{t('Aucune donnée enregistrée, aucun paiement réel.','Geen gegevens opgeslagen, geen echte betaling.')}</Text>
 {stage==='menu'?<><Text style={s.heading}>{t('Mes prestations PRO','Mijn PRO-diensten')}</Text>{button(t('Réservation fictive : jardinage','Fictieve boeking: tuinwerk'),()=>setStage('booking'))}</>:stage==='booking'?<><Text style={s.heading}>{t('Jardinage — réservation fictive','Tuinwerk — fictieve boeking')}</Text><Text style={s.desc}>{t('Réservation acceptée, devis à préparer.','Boeking aanvaard, offerte opstellen.')}</Text>{button(t('Préparer un devis','Offerte opstellen'),()=>setStage('quote'))}</>:stage==='quote'?<><Text style={s.heading}>{t('Devis professionnel','Professionele offerte')}</Text><View style={s.grid}>{['fixed','hourly'].map(k=><TouchableOpacity key={k} style={[s.categoryTile,type===k&&s.categorySelected]} onPress={()=>edit(setType,k)}><Text style={{color:type===k?'white':'#087F6D'}}>{k==='fixed'?t('Forfait','Vaste prijs'):t('À l’heure','Per uur')}</Text></TouchableOpacity>)}</View><Text style={s.desc}>{type==='fixed'?t('Montant HTVA','Bedrag excl. btw'):t('Tarif horaire HTVA','Uurtarief excl. btw')}</Text><TextInput style={s.input} value={price} onChangeText={v=>edit(setPrice,v)} keyboardType="decimal-pad"/>{type==='hourly'&&<><Text style={s.desc}>{t('Heures','Uren')}</Text><TextInput style={s.input} value={hours} onChangeText={v=>edit(setHours,v)} keyboardType="decimal-pad"/></>}<Text style={s.desc}>{t('TVA fictive (0 % : franchise simulée)','Fictieve btw (0%: vrijstelling gesimuleerd)')}</Text><View style={s.grid}>{['0','6','12','21'].map(k=><TouchableOpacity key={k} style={[s.categoryTile,rate===k&&s.categorySelected]} onPress={()=>edit(setRate,k)}><Text style={{color:rate===k?'white':'#087F6D'}}>{k}%</Text></TouchableOpacity>)}</View>{button(plus?'Client Plus — '+t('changer','wijzigen'):'Client Standard — '+t('changer','wijzigen'),()=>edit(setPlus,!plus))}{button(t('Calculer','Berekenen'),calc)}{!!error&&<Text style={s.desc}>{error}</Text>}{result&&<View style={s.requestCard}>{line(t('Prestation HTVA','Dienst excl. btw'),result.ht)}{line(t('TVA prestation','Btw dienst'),result.vat)}{line(t('Professionnel reçoit','Professional ontvangt'),result.ht+result.vat)}{line(t('Frais TASKIVOO TVAC','TASKIVOO-kosten incl. btw'),result.fee+result.management+result.feeVat+result.managementVat)}{line(t('TASKIVOO HTVA avant Stripe','TASKIVOO excl. btw vóór Stripe'),result.fee+result.management)}<Text style={s.green}>{t('Total client','Totaal klant')} : {money(result.total)}</Text>{button(t('Simuler l’envoi','Verzending simuleren'),()=>setStage('sent'))}</View>}</>:<><Text style={s.heading}>{stage==='sent'?t('Devis envoyé (simulation)','Offerte verzonden (simulatie)'):t('Devis accepté (simulation)','Offerte aanvaard (simulatie)')}</Text><Text style={s.desc}>{t('Total client','Totaal klant')} : {money(result.total)}</Text>{stage==='sent'&&button(t('Simuler l’acceptation client','Aanvaarding klant simuleren'),()=>setStage('accepted'))}{button(t('Recommencer','Opnieuw beginnen'),()=>{setResult(null);setStage('menu');})}</>}
 <TouchableOpacity style={s.secondary} onPress={onExit}><Text style={s.green}>{t('Quitter la démonstration','Demo verlaten')}</Text></TouchableOpacity></ScrollView></SafeAreaView>;
}
