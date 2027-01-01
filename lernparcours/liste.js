/* Packer für Lehrkraft-Listen, enthält fflate 0.8 (MIT, Arjun Barrett) und ein eingefrorenes Wörterbuch. Gebaut mit englisch_bau/liste/bauen.py */
(()=>{var I=Uint8Array,j=Uint16Array,xr=Int32Array,sr=new I([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),hr=new I([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),gr=new I([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Dr=function(r,t){for(var n=new j(31),e=0;e<31;++e)n[e]=t+=1<<r[e-1];for(var i=new xr(n[30]),e=1;e<30;++e)for(var a=n[e];a<n[e+1];++a)i[a]=a-n[e]<<5|e;return{b:n,r:i}},Tr=Dr(sr,2),Cr=Tr.b,yr=Tr.r;Cr[28]=258,yr[258]=28;var Ur=Dr(hr,0),Zr=Ur.b,Ar=Ur.r,wr=new j(32768);for(v=0;v<32768;++v)Y=(v&43690)>>1|(v&21845)<<1,Y=(Y&52428)>>2|(Y&13107)<<2,Y=(Y&61680)>>4|(Y&3855)<<4,wr[v]=((Y&65280)>>8|(Y&255)<<8)>>1;var Y,v,V=(function(r,t,n){for(var e=r.length,i=0,a=new j(t);i<e;++i)r[i]&&++a[r[i]-1];var u=new j(t);for(i=1;i<t;++i)u[i]=u[i-1]+a[i-1]<<1;var p;if(n){p=new j(1<<t);var c=15-t;for(i=0;i<e;++i)if(r[i])for(var m=i<<4|r[i],o=t-r[i],f=u[r[i]-1]++<<o,h=f|(1<<o)-1;f<=h;++f)p[wr[f]>>c]=m}else for(p=new j(e),i=0;i<e;++i)r[i]&&(p[i]=wr[u[r[i]-1]++]>>15-r[i]);return p}),X=new I(288);for(v=0;v<144;++v)X[v]=8;var v;for(v=144;v<256;++v)X[v]=9;var v;for(v=256;v<280;++v)X[v]=7;var v;for(v=280;v<288;++v)X[v]=8;var v,ir=new I(32);for(v=0;v<32;++v)ir[v]=5;var v,dr=V(X,9,0),Gr=V(X,9,1),$r=V(ir,5,0),qr=V(ir,5,1),vr=function(r){for(var t=r[0],n=1;n<r.length;++n)r[n]>t&&(t=r[n]);return t},N=function(r,t,n){var e=t/8|0;return(r[e]|r[e+1]<<8)>>(t&7)&n},cr=function(r,t){var n=t/8|0;return(r[n]|r[n+1]<<8|r[n+2]<<16)>>(t&7)},zr=function(r){return(r+7)/8|0},Fr=function(r,t,n){return(t==null||t<0)&&(t=0),(n==null||n>r.length)&&(n=r.length),new I(r.subarray(t,n))};var jr=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],K=function(r,t,n){var e=new Error(t||jr[r]);if(e.code=r,Error.captureStackTrace&&Error.captureStackTrace(e,K),!n)throw e;return e},Lr=function(r,t,n,e){var i=r.length,a=e?e.length:0,u=i*8,p=!n,c=t.i,m=p||c!=2,o=t.f||0,f=t.p||0,h=t.b||0,C=t.l,x=t.d,A=t.m,M=t.n;if(!i||o&&!C)return p?new I(0):n.subarray(0,t.b||0);p&&(n=new I(i*3));var Z=function(rr){var tr=n.length;if(rr>tr){var fr=new I(Math.max(tr*2,rr));fr.set(n),n=fr}};do{if(!C){o=N(r,f,1);var L=N(r,f+1,3);if(f+=3,L)if(L==1)C=Gr,x=qr,A=9,M=5;else if(L==2){var B=N(r,f,31)+257,z=N(r,f+10,15)+4,l=B+N(r,f+5,31)+1;f+=14;for(var d=new I(l),s=new I(19),g=0;g<z;++g)s[gr[g]]=N(r,f+g*3,7);f+=z*3;for(var F=vr(s),Q=(1<<F)-1,G=V(s,F,1),g=0;g<l;){var E=G[N(r,f,Q)];f+=E&15;var S=E>>4;if(S<16)d[g++]=S;else{var D=0,y=0;for(S==16?(y=3+N(r,f,3),f+=2,D=d[g-1]):S==17?(y=3+N(r,f,7),f+=3):S==18&&(y=11+N(r,f,127),f+=7);y--;)d[g++]=D}}var O=d.subarray(0,B),T=d.subarray(B);A=vr(O),M=vr(T),C=V(O,A,1),x=V(T,M,1)}else K(1);else{var S=zr(f)+4,P=r[S-4]|r[S-3]<<8,U=S+P;if(U>i){c&&K(0);break}m&&Z(h+P),n.set(r.subarray(S,Math.min(U,S+n.length-h)),h),t.b=h+=P,t.p=f=U*8,t.f=o;continue}if(f>u){c&&K(0);break}}m&&Z(h+131072);for(var _=(1<<A)-1,H=(1<<M)-1,W=f;;W=f){var D=C[cr(r,f)&_],$=D>>4;if(f+=D&15,f>u){c&&K(0);break}if(D||K(2),$<256)n[h++]=$;else if($==256){W=f,C=null;break}else{var q=$-254;if($>264){var g=$-257,w=sr[g];q=N(r,f,(1<<w)-1)+Cr[g],f+=w}var R=x[cr(r,f)&H],k=R>>4;R||K(3),f+=R&15;var T=Zr[k];if(k>3){var w=hr[k];T+=cr(r,f)&(1<<w)-1,f+=w}if(f>u){c&&K(0);break}m&&Z(h+131072);var b=h+q;if(h<T){var ar=a-T,or=Math.min(T,b);for(ar+h<0&&K(3);h<or;++h)n[h]=e[ar+h]}for(;h<b;++h)n[h]=n[h-T]}}t.l=C,t.p=W,t.b=h,t.f=o,C&&(o=1,t.m=A,t.d=x,t.n=M)}while(!o&&(m||h<n.length));return h!=n.length&&p?Fr(n,0,h):n.subarray(0,h)},J=function(r,t,n){n<<=t&7;var e=t/8|0;r[e]|=n,r[e+1]|=n>>8},nr=function(r,t,n){n<<=t&7;var e=t/8|0;r[e]|=n,r[e+1]|=n>>8,r[e+2]|=n>>16},pr=function(r,t){for(var n=[],e=0;e<r.length;++e)r[e]&&n.push({s:e,f:r[e]});var i=n.length,a=n.slice();if(i<=1){var u=i&&n[0].s,p=new I(u+1);return p[u]=1,{t:p,l:1}}n.sort(function(B,z){return B.f-z.f}),n.push({s:-1,f:25001});var c=n[0],m=n[1],o=0,f=1,h=2;for(n[0]={s:-1,f:c.f+m.f,l:c,r:m};f!=i-1;)c=n[n[o].f<n[h].f?o++:h++],m=n[o!=f&&n[o].f<n[h].f?o++:h++],n[f++]={s:-1,f:c.f+m.f,l:c,r:m};for(var C=a[0].s,e=1;e<i;++e)a[e].s>C&&(C=a[e].s);var x=new j(C+1),A=mr(n[f-1],x,0);if(A>t){var e=0,M=0,Z=A-t,L=1<<Z;for(a.sort(function(z,l){return x[l.s]-x[z.s]||z.f-l.f});e<i;++e){var S=a[e].s;if(x[S]>t)M+=L-(1<<A-x[S]),x[S]=t;else break}for(M>>=Z;M>0;){var P=a[e].s;x[P]<t?M-=1<<t-x[P]++-1:++e}for(;e>=0&&M;--e){var U=a[e].s;x[U]==t&&(--x[U],++M)}A=t}return{t:new I(x),l:A}},mr=function(r,t,n){return r.s==-1?Math.max(mr(r.l,t,n+1),mr(r.r,t,n+1)):t[r.s]=n},Mr=function(r){for(var t=r.length;t&&!r[--t];);for(var n=new j(++t),e=0,i=r[0],a=1,u=function(c){n[e++]=c},p=1;p<=t;++p)if(r[p]==i&&p!=t)++a;else{if(!i&&a>2){for(;a>138;a-=138)u(32754);a>2&&(u(a>10?a-11<<5|28690:a-3<<5|12305),a=0)}else if(a>3){for(u(i),--a;a>6;a-=6)u(8304);a>2&&(u(a-3<<5|8208),a=0)}for(;a--;)u(i);a=1,i=r[p]}return{c:n.subarray(0,e),n:t}},er=function(r,t){for(var n=0,e=0;e<t.length;++e)n+=r[e]*t[e];return n},Ir=function(r,t,n){var e=n.length,i=zr(t+2);r[i]=e,r[i+1]=e>>8,r[i+2]=r[i]^255,r[i+3]=r[i+1]^255;for(var a=0;a<e;++a)r[i+a+4]=n[a];return(i+4+e)*8},Sr=function(r,t,n,e,i,a,u,p,c,m,o){J(t,o++,n),++i[256];for(var f=pr(i,15),h=f.t,C=f.l,x=pr(a,15),A=x.t,M=x.l,Z=Mr(h),L=Z.c,S=Z.n,P=Mr(A),U=P.c,B=P.n,z=new j(19),l=0;l<L.length;++l)++z[L[l]&31];for(var l=0;l<U.length;++l)++z[U[l]&31];for(var d=pr(z,7),s=d.t,g=d.l,F=19;F>4&&!s[gr[F-1]];--F);var Q=m+5<<3,G=er(i,X)+er(a,ir)+u,E=er(i,h)+er(a,A)+u+14+3*F+er(z,s)+2*z[16]+3*z[17]+7*z[18];if(c>=0&&Q<=G&&Q<=E)return Ir(t,o,r.subarray(c,c+m));var D,y,O,T;if(J(t,o,1+(E<G)),o+=2,E<G){D=V(h,C,0),y=h,O=V(A,M,0),T=A;var _=V(s,g,0);J(t,o,S-257),J(t,o+5,B-1),J(t,o+10,F-4),o+=14;for(var l=0;l<F;++l)J(t,o+3*l,s[gr[l]]);o+=3*F;for(var H=[L,U],W=0;W<2;++W)for(var $=H[W],l=0;l<$.length;++l){var q=$[l]&31;J(t,o,_[q]),o+=s[q],q>15&&(J(t,o,$[l]>>5&127),o+=$[l]>>12)}}else D=dr,y=X,O=$r,T=ir;for(var l=0;l<p;++l){var w=e[l];if(w>255){var q=w>>18&31;nr(t,o,D[q+257]),o+=y[q+257],q>7&&(J(t,o,w>>23&31),o+=sr[q]);var R=w&31;nr(t,o,O[R]),o+=T[R],R>3&&(nr(t,o,w>>5&8191),o+=hr[R])}else nr(t,o,D[w]),o+=y[w]}return nr(t,o,D[256]),o+y[256]},Pr=new xr([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),Hr=new I(0),Nr=function(r,t,n,e,i,a){var u=a.z==null?r.length:a.z,p=new I(e+u+5*(1+Math.ceil(u/7e3))+i),c=p.subarray(e,p.length-i),m=a.l,o=(a.r||0)&7,f=a.w||0;if(t){o&&(c[0]=a.r>>3);for(var h=Pr[t-1],C=h>>13,x=h&8191,A=(1<<n)-1,M=a.p||new j(32768),Z=a.h||new j(A+1),L=Math.ceil(n/3),S=2*L,P=function(lr){return(r[lr]^r[lr+1]<<L^r[lr+2]<<S)&A},U=new xr(25e3),B=new j(288),z=new j(32),l=0,d=0,s=a.i||0,g=0,F=f;s+2<u;++s){var Q=P(s),G=s&32767,E=Z[Q];if(M[G]=E,Z[Q]=G,f<=s){var D=u-s;if((l>7e3||g>24576)&&(D>423||!m)){o=Sr(r,c,0,U,B,z,d,g,F,s-F,o),g=l=d=0,F=s;for(var y=0;y<286;++y)B[y]=0;for(var y=0;y<30;++y)z[y]=0}var O=2,T=0,_=x,H=G-E&32767;if(D>2&&Q==P(s-H))for(var W=Math.min(C,D)-1,$=Math.min(32767,s),q=Math.min(258,D);H<=$&&--_&&G!=E;){if(r[s+O]==r[s+O-H]){for(var w=0;w<q&&r[s+w]==r[s+w-H];++w);if(w>O){if(O=w,T=H,w>W)break;for(var R=Math.min(H,w-2),k=0,y=0;y<R;++y){var b=s-H+y&32767,ar=M[b],or=b-ar&32767;or>k&&(k=or,E=b)}}}G=E,E=M[G],H+=G-E&32767}if(T){U[g++]=268435456|yr[O]<<18|Ar[T];var rr=yr[O]&31,tr=Ar[T]&31;d+=sr[rr]+hr[tr],++B[257+rr],++z[tr],f=s+O,++l}else U[g++]=r[s],++B[r[s]]}}for(s=Math.max(s,f);s<u;++s)U[g++]=r[s],++B[r[s]];o=Sr(r,c,m,U,B,z,d,g,F,s-F,o),m||(a.r=o&7|c[o/8|0]<<3,o-=7,a.h=Z,a.p=M,a.i=s)}else{for(var fr=Math.max(u,f+m),s=f;s<fr;s+=65535){var ur=s+65535;ur>=u&&(c[o/8|0]=m,ur=u),o=Ir(c,o+1,r.subarray(s,ur))}a.i=u}return Fr(p,0,e+zr(o)+i)};var Rr=function(r,t,n,e,i){if(!i&&(i={l:1},t.dictionary)){var a=t.dictionary.subarray(-32768),u=new I(a.length+r.length);u.set(a),u.set(r,a.length),r=u,i.w=a.length}return Nr(r,t.level==null?6:t.level,t.mem==null?i.l?Math.ceil(Math.max(8,Math.min(13,Math.log(r.length)))*1.5):20:12+t.mem,n,e,i)};function Br(r,t){return Rr(r,t||{},0,0)}function Er(r,t){return Lr(r,{i:2},t&&t.out,t&&t.dictionary)}var Vr=typeof TextDecoder<"u"&&new TextDecoder,Wr=0;try{Vr.decode(Hr,{stream:!0}),Wr=1}catch{}var Or=new TextEncoder().encode(`musical	Musical
fairy tale	Märchen
decade	Jahrzehnt
climate	Klima
recently	kürzlich
bank holiday	Feiertag
Christmas	Weihnachten
weekly	wöchentlich
annual	jährlich
forever	für immer
calendar	Kalender
frequent	häufig
temporary	vorübergehend
permanent	dauerhaft
heat	Hitze
weather forecast	Wettervorhersage
flash	Blitz, Aufleuchten
quarter	Viertel
era	Ära
rapid	schnell, rasant
sudden	plötzlich
upcoming	bevorstehend
shadow	Schatten (einer Person)
darkness	Dunkelheit
destroy	zerstören
desert	Wüste
wildlife	Tierwelt
shore	Ufer
soil	Erde, Boden
hunt	jagen
survive	überleben
rescue	retten
carbon footprint	CO2-Fußabdruck
organic	biologisch
eagle	Adler
beast	Bestie
tail	Schwanz
nest	Nest
cage	Käfig
seed	Samen
oak	Eiche
log	Baumstamm
mud	Schlamm
cliff	Klippe
ash	Asche
toxic	giftig
poison	Gift
breed	züchten
cattle	Rinder
seal	Robbe
fever	Fieber
breathe	atmen
comfort	trösten
recover	sich erholen
disabled	behindert
cheek	Wange
chin	Kinn
lip	Lippe
wrist	Handgelenk
thumb	Daumen
waist	Taille
ankle	Knöchel
sweat	schwitzen
heal	verheilen
surgeon	Chirurg, Chirurgin
pill	Tablette
tablet	Tablette, Tablet
awake	wach
collar	Kragen
emotion	Gefühl
anxious	ängstlich, besorgt
embarrassing	peinlich
guilt	Schuld
scream	schreien
nerve	Nerv
liver	Leber
kidney	Niere
pale	blass
sore	wund, schmerzend
prescription	Rezept (vom Arzt)
slim	schlank
silk	Seide
bare	nackt, bloß
passionate	leidenschaftlich
furious	wütend
bitter	bitter
flour	Mehl
pork	Schweinefleisch
lamb	Lammfleisch
steak	Steak
peach	Pfirsich
bean	Bohne
spice	Gewürz
salty	salzig
rotten	verfault
grill	grillen
stir	umrühren
chop	klein schneiden
peel	schälen
slice	Scheibe
jar	Glas (für Marmelade)
packet	Päckchen
picnic	Picknick
feast	Festessen
swallow	schlucken
coconut	Kokosnuss
roast	Braten-, geröstet
herb	Kraut (Gewürz)
dough	Teig
straw	Strohhalm
tray	Tablett
flavour	Geschmack
tasty	lecker
vegan	vegan
appetite	Appetit
traffic jam	Stau
fuel	Kraftstoff
vehicle	Fahrzeug
platform	Bahnsteig
accident	Unfall
distance	Entfernung
urban	städtisch
facilities	Einrichtungen
exchange	austauschen, umtauschen
mayor	Bürgermeister, Bürgermeisterin
avenue	Allee
downtown	Innenstadt
railway	Eisenbahn
rail	Schiene
motor	Motor
pilot	Pilot, Pilotin
nearby	in der Nähe
wing	Flügel, Tragfläche
lane	Fahrspur
resident	Bewohner, Bewohnerin
noise	Lärm
architecture	Architektur
campsite	Campingplatz
sightseeing	Besichtigung
arrival	Ankunft
delay	Verspätung
passenger	Fahrgast
adventure	Abenteuer
culture	Kultur
native	einheimisch
discover	entdecken
recommend	empfehlen
view	Aussicht
travel agency	Reisebüro
return ticket	Hin- und Rückfahrkarte
memory	Erinnerung
resort	Ferienort
trail	Wanderweg
hand luggage	Handgepäck
shell	Muschel
tourism	Tourismus
deck	Deck
majority	Mehrheit
Great Britain	Großbritannien
Africa	Afrika
Asia	Asien
Italy	Italien
Japan	Japan
Mexico	Mexiko
South Africa	Südafrika
Australian	australisch
Canadian	kanadisch
Scottish	schottisch
Spanish	spanisch
Italian	italienisch
Japanese	japanisch
Indian	indisch
African	afrikanisch
Royal Family	Königsfamilie
royal	königlich
kingdom	Königreich
national anthem	Nationalhymne
politics	Politik
judge	Richter, Richterin
civil rights	Bürgerrechte
minister	Minister, Ministerin
prime minister	Premierminister, Premierministerin
murder	Mord
criminal	Straftäter, Straftäterin
leader	Anführer, Anführerin
trade union	Gewerkschaft
historical	geschichtlich
magic	Zauberei
giant	Riese
spirit	Geist (Seele)
escape	entkommen
arrest	verhaften
bomb	Bombe
navy	Marine
troops	Truppen
threat	Bedrohung
resistance	Widerstand
republic	Republik
senator	Senator, Senatorin
governor	Gouverneur, Gouverneurin
representative	Vertreter, Vertreterin
trial	Gerichtsverhandlung
witness	Zeuge, Zeugin
proof	Beweis
speech	Rede
reform	Reform
industrial	industriell
crisis	Krise
glue	Klebstoff
leather	Leder
cotton	Baumwolle
width	Breite
development	Entwicklung
product	Produkt
power station	Kraftwerk
risk	Risiko
cause	Ursache
effect	Wirkung
increase	zunehmen
theory	Theorie
prove	beweisen
add	hinzufügen, addieren
average	Durchschnitt
per cent	Prozent
amount	Menge, Betrag
square metre	Quadratmeter
scale	Maßstab
engineering	Ingenieurwesen
technical	technisch
electric	elektrisch
digital	digital
saw	Säge
force	Kraft
steel	Stahl
cell	Zelle
design	entwerfen
control	kontrollieren, steuern
code	Code
printer	Drucker
data	Daten
article	Artikel
internet	Internet
post	etwas posten
report	berichten
character	Figur
director	Regisseur, Regisseurin
review	Kritik
security	Sicherheit
television	Fernsehen, Fernseher
radio	Radio
episode	Folge
horror film	Horrorfilm
science fiction	Science-Fiction
commercial	Werbespot
target group	Zielgruppe
press	Presse
cover	Titelseite
image	Bild
sound	Geräusch, Ton
voice	Stimme
link	Link
app	App
network	Netzwerk
feature	Funktion, Merkmal
address	Adresse
freedom of speech	Redefreiheit
setting	Schauplatz
electrician	Elektriker, Elektrikerin
application	Bewerbung
career	Karriere
tax	Steuer
income	Einkommen
working hours	Arbeitszeit
training course	Lehrgang
fire	entlassen
secretary	Sekretär, Sekretärin
social worker	Sozialarbeiter, Sozialarbeiterin
sale	Schlussverkauf
cash	Bargeld
credit card	Kreditkarte
bank account	Bankkonto
self-employed	selbstständig
candidate	Bewerber, Kandidat
contract	Vertrag
sign	unterschreiben
meeting	Besprechung
conference	Konferenz
assistant	Assistent, Assistentin
workshop	Werkstatt
goods	Waren
delivery	Lieferung
supply	liefern, versorgen
demand	Nachfrage
offer	Angebot
till	Kasse
loss	Verlust
budget	Haushaltsgeld, Etat
loan	Kredit
nursery school	Kindergarten
trial period	Probezeit
price tag	Preisschild
rights	Rechte
freedom	Freiheit
peace	Frieden
war	Krieg
election	Wahl (Politik)
vote	wählen (Politik)
society	Gesellschaft
community	Gemeinschaft
include	einbeziehen
accept	akzeptieren
agreement	Vereinbarung
value	Wert
human	Mensch
decision	Entscheidung
legal	legal
cultural	kulturell
suggest	vorschlagen
request	Bitte, Anfrage
prevent	verhindern
avoid	vermeiden
blame	beschuldigen
fault	Schuld, Fehler
welcome	willkommen
doubt	bezweifeln
expect	erwarten
deserve	verdienen (Lob)
aid	Hilfe (für Länder)
Christian	christlich
Muslim	muslimisch
Jewish	jüdisch
faith	Glaube, Vertrauen
heaven	Himmel (Religion)
hell	Hölle
soul	Seele
Bible	Bibel
holy	heilig
creative	kreativ
useful	nützlich
rare	selten
typical	typisch
fantastic	fantastisch
impossible	unmöglich
tiny	winzig
calm	ruhig
careful	vorsichtig
wise	weise
attractive	attraktiv
smooth	glatt
rough	rau
complicated	kompliziert
exact	genau
genuine	echt, aufrichtig
unusual	ungewöhnlich
extraordinary	außergewöhnlich
brilliant	genial
gorgeous	hinreißend
outstanding	hervorragend
awful	furchtbar
horrible	schrecklich
scary	gruselig
silly	albern
ridiculous	lächerlich
reasonable	angemessen, vernünftig
suitable	geeignet
essential	unbedingt nötig
odd	merkwürdig, ungerade
superior	überlegen
visible	sichtbar
instead	stattdessen
according	laut, gemäß
especially	besonders
probably	wahrscheinlich
actually	eigentlich
whether	ob
due to	aufgrund
within	innerhalb
towards	auf ... zu
among	unter (mehreren)
exactly	genau
simply	einfach nur
million	Million
third	dritter
twice	zweimal
double	doppelt
none	keiner
either	einer von beiden
whose	wessen
near	nahe bei
otherwise	sonst
perhaps	vielleicht
definitely	auf jeden Fall
absolutely	absolut
completely	völlig
nearly	beinahe
currently	zurzeit
clearly	deutlich
quickly	schnell
easily	mühelos
ahead	voraus
anyway	jedenfalls
whatever	was auch immer
exam	Prüfung
repeat	wiederholen
spell	buchstabieren
prepare	vorbereiten
detention	Nachsitzen
locker	Schließfach
topic	Thema
presentation	Vortrag
essay	Aufsatz
paragraph	Absatz
boarding school	Internat
university	Universität
revise	den Stoff wiederholen
whiteboard	Weißtafel
blackboard	Tafel
worksheet	Arbeitsblatt
underline	unterstreichen
fill in	ausfüllen
complete	vervollständigen
adjective	Adjektiv
comma	Komma
test	Test
attention	Aufmerksamkeit
fact	Tatsache
information	Informationen
project	Projekt
study	lernen, studieren
school report	Schulzeugnis
crayon	Wachsmalstift
paintbrush	Pinsel
generation	Generation
independent	unabhängig
responsible	verantwortlich
argument	Streit
pressure	Druck
kiss	küssen
pregnant	schwanger
fellow	Bursche
marriage	Ehe
ceremony	Feier, Zeremonie
youth	Jugend
mate	Kumpel
romantic	romantisch
passion	Leidenschaft
separate	trennen
raise	großziehen
funeral	Beerdigung
identity	Identität
personality	Persönlichkeit
bond	Bindung
divorce	Scheidung
split	sich trennen, teilen
anniversary	Jahrestag
birth certificate	Geburtsurkunde
retired	im Ruhestand
fridge	Kühlschrank
oven	Backofen
balcony	Balkon
cellar	Keller
upstairs	oben im Haus
downstairs	unten im Haus
blanket	Decke
sweep	fegen
drawer	Schublade
bookcase	Bücherregal
share a flat	in einer WG wohnen
own	besitzen
estate	Wohnsiedlung
insurance	Versicherung
bowl	Schüssel
paint	streichen
mess	Unordnung
gate	Tor
yard	Hof
concrete	Beton
apartment	Wohnung (USA)
step	Stufe
thread	Faden
light bulb	Glühbirne
lock	abschließen
handle	Griff, Klinke
opportunity	Gelegenheit
challenge	Herausforderung
band	Band
stage	Bühne
score	Spielstand
equipment	Ausrüstung
enjoy	genießen
interest	Interesse
stadium	Stadion
tournament	Turnier
champion	Meister, Meisterin
kick	treten, schießen
golf	Golf
camp	zelten
joke	Witz
artist	Künstler, Künstlerin
drawing	Zeichnung
painting	Gemälde
festival	Festival
surprise	Überraschung
gift	Geschenk
wake	aufwachen
carry	tragen
touch	berühren
roll	rollen
ring	klingeln
fix	reparieren
activity	Aktivität
luck	Glück (Zufall)
lucky	Glücks-, glücklich
row	rudern
pull	ziehen
push	schieben, drücken
captain	Kapitän, Kapitänin
net	Netz
victory	Sieg
seat	Sitzplatz
dream	Traum
temperature	Temperatur
degree	Grad
thunderstorm	Gewitter
foggy	neblig
stormy	stürmisch
snowy	verschneit
century	Jahrhundert
date	Datum
midnight	Mitternacht
future	Zukunft
past	Vergangenheit
period	Zeitraum
moment	Augenblick
current	aktuell
Middle Ages	Mittelalter
daily	täglich
recent	kürzlich, neueste
half	halb
second	Sekunde
time zone	Zeitzone
former	ehemalig
previous	vorherig
New Year	Neujahr
rainbow	Regenbogen
snowman	Schneemann
cool	kühl
recycle	wiederverwerten
rubbish	Müll
leaf	Blatt
insect	Insekt
bin	Mülleimer
litter	Abfall auf der Straße
reuse	wiederverwenden
climate change	Klimawandel
species	Art
energy	Energie
reduce	verringern
planet	Planet
damage	Schaden
valley	Tal
wave	Welle
environmental	Umwelt-
global warming	Erderwärmung
root	Wurzel
branch	Ast
bush	Busch
rose	Rose
grow	wachsen
rock	Felsen
sand	Sand
ground	Boden
stream	Bach
ocean	Ozean
bay	Bucht
peak	Gipfel
air	Luft
wind turbine	Windrad
nature reserve	Naturschutzgebiet
emergency	Notfall
disappointed	enttäuscht
confident	selbstbewusst
bone	Knochen
muscle	Muskel
trend	Trend
joy	Freude
anger	Wut
stress	Stress
smoke	rauchen
surgery	Operation
blind	blind
tongue	Zunge
hip	Hüfte
tear	Träne
wound	Wunde
infection	Infektion
virus	Virus
cure	heilen
operate	operieren
clinic	Klinik
pregnancy	Schwangerschaft
asleep	am Schlafen
clothing	Kleidung
pocket	Hosentasche
loose	locker, weit
casual	lässig
fancy	schick
mood	Laune
happiness	Glück
confused	verwirrt
anxiety	Angst, Sorge
desperate	verzweifelt
satisfied	zufrieden
grateful	dankbar
shocked	schockiert
pride	Stolz
panic	Panik
suffer	leiden
painful	schmerzhaft
nail polish	Nagellack
hood	Kapuze
sensitive	empfindlich
meal	Mahlzeit
delicious	köstlich
fresh	frisch
frozen	tiefgekühlt
diet	Ernährung
mix	mischen
portion	Portion
honey	Honig
beef	Rindfleisch
taste	schmecken
smell	riechen
raw	roh
tip	Trinkgeld
reserve	reservieren
protein	Eiweiß
chocolate	Schokolade
bacon	Speck
turkey	Truthahn
sauce	Soße
candy	Süßigkeiten
pie	gefüllter Kuchen
nut	Nuss
corn	Mais
pour	gießen
bunch	Bund, Strauß
pound	Pfund
tin	Dose
dish	Gericht
chef	Koch, Köchin
hunger	Hunger
bite	beißen
salmon	Lachs
disgusting	ekelhaft
nutrition	Ernährung
vitamin	Vitamin
roundabout	Kreisverkehr
driving licence	Führerschein
area	Gegend
direction	Richtung
speed	Geschwindigkeit
fine	Geldstrafe
crowd	Menschenmenge
port	Hafen (für Schiffe)
van	Lieferwagen
crew	Besatzung
seat belt	Sicherheitsgurt
route	Strecke
transport	Verkehrsmittel, Beförderung
track	Gleis
block	Häuserblock
location	Ort, Lage
construction	Bau
fire brigade	Feuerwehr
road sign	Verkehrsschild
gas station	Tankstelle (USA)
truck	Lastwagen (USA)
path	Weg, Pfad
fire station	Feuerwache
department store	Kaufhaus
shopping centre	Einkaufszentrum
restaurant	Restaurant
district	Bezirk
towel	Handtuch
toothbrush	Zahnbürste
soap	Seife
sunglasses	Sonnenbrille
umbrella	Regenschirm
torch	Taschenlampe
luggage	Gepäck
tourist	Tourist, Touristin
book	buchen
board	an Bord gehen
double room	Doppelzimmer
check in	einchecken
tour	Rundgang, Rundfahrt
opening hours	Öffnungszeiten
life jacket	Schwimmweste
first-aid kit	Verbandkasten
lost property	Fundbüro
travel insurance	Reiseversicherung
palace	Palast
custom	Brauch
mainland	Festland
Europe	Europa
France	Frankreich
Russia	Russland
China	China
India	Indien
United States	Vereinigte Staaten
American	amerikanisch
French	französisch
Russian	russisch
Chinese	chinesisch
European	europäisch
mother tongue	Muttersprache
official language	Amtssprache
county	Grafschaft
European Union	Europäische Union
steal	stehlen
thief	Dieb, Diebin
slave	Sklave, Sklavin
servant	Diener, Dienerin
invent	erfinden
invention	Erfindung
evidence	Beweise
found	gründen
trade	Handel
gun	Schusswaffe
civil war	Bürgerkrieg
World War	Weltkrieg
Cold War	Kalter Krieg
political party	politische Partei
political	politisch
general election	Parlamentswahl
Congress	US-Parlament
human rights	Menschenrechte
justice	Gerechtigkeit
death penalty	Todesstrafe
engine	Motor
tool	Werkzeug
wheel	Rad
button	Knopf
switch	Schalter
gas	Gas
weight	Gewicht
height	Höhe
length	Länge
measure	messen
count	zählen
calculator	Taschenrechner
multiply	multiplizieren
metre	Meter
kilometre	Kilometer
kilo	Kilo
gram	Gramm
litre	Liter
astronaut	Astronaut, Astronautin
magnet	Magnet
website	Webseite
online	online
search	suchen
click	anklicken
send	schicken
upload	hochladen
comment	Kommentar
social media	soziale Medien
channel	Kanal
series	Serie
battery	Akku
charge	aufladen
keyboard	Tastatur
poster	Plakat
cartoon	Zeichentrickfilm
stamp	Briefmarke
envelope	Briefumschlag
parcel	Paket
emoji	Emoji
earn	verdienen
customer	Kunde, Kundin
boss	Chef, Chefin
successful	erfolgreich
mechanic	Mechaniker, Mechanikerin
gardener	Gärtner, Gärtnerin
carpenter	Tischler, Tischlerin
builder	Bauarbeiter, Bauarbeiterin
lawyer	Anwalt, Anwältin
journalist	Journalist, Journalistin
manager	Leiter, Leiterin
pocket money	Taschengeld
spend	ausgeben
deliver	liefern
job interview	Vorstellungsgespräch
work experience	Berufserfahrung
hard-working	fleißig
business	Geschäft, Unternehmen
full-time	Vollzeit
part-time	Teilzeit
service	Bedienung, Dienst
postman	Briefträger
rule	Regel
respect	respektieren
argue	streiten
apologise	sich entschuldigen
promise	versprechen
decide	entscheiden
choose	auswählen
allow	erlauben
forbidden	verboten
lie	lügen
secret	Geheimnis
crime	Verbrechen
law	Gesetz
government	Regierung
bully	mobben
person	Person
greet	begrüßen
tease	necken
hit	schlagen
annoy	ärgern
mind	etwas dagegen haben
human being	Mensch, menschliches Wesen
God	Gott
necessary	notwendig
common	häufig
awesome	großartig
amazing	erstaunlich
perfect	perfekt
popular	beliebt
normal	normal
crazy	verrückt
serious	ernst
similar	ähnlich
huge	riesig
wide	breit
broken	kaputt
fair	gerecht
effective	wirksam
silver	silbern
golden	golden
bright	hell, leuchtend
solid	fest, stabil
massive	massiv
minor	geringfügig
extra	zusätzlich
complex	vielschichtig
obvious	offensichtlich
false	falsch
unique	einzigartig
excellent	ausgezeichnet
wonderful	wunderbar
lovely	reizend, schön
cute	süß, niedlich
incredible	unglaublich
weird	seltsam
determined	entschlossen
appropriate	passend
additional	weitere, zusätzlich
negative	negativ
positive	positiv
physical	körperlich
opinion	Meinung
agree	zustimmen
advice	Rat
choice	Wahl
everybody	alle, jeder
nobody	niemand
usually	normalerweise
below	unterhalb
inside	drinnen
everywhere	überall
somewhere	irgendwo
however	jedoch
as well as	sowie
so that	damit
for example	zum Beispiel
in fact	tatsächlich
first	erster
last	letzter
next	nächster
once	einmal
most	die meisten
less	weniger
least	am wenigsten
several	mehrere
such	solch
else	sonst noch
than	als (Vergleich)
as	wie, als
if	wenn, falls
which	welcher
while	während (+ Satz)
away	weg
off	aus, weg
out	hinaus
over	über ... hinüber
even though	auch wenn
such as	wie zum Beispiel
also	auch
just	gerade, nur
well	gut
scissors	Schere
sharpener	Spitzer
folder	Ordner
glue stick	Klebestift
playground	Schulhof
maths	Mathe
grade	Note
exercise	Übung
explain	erklären
understand	verstehen
school trip	Schulausflug
school uniform	Schuluniform
late	zu spät
improve	verbessern
dictation	Diktat
sentence	Satz
word	Wort
meaning	Bedeutung
correct	korrekt
practice	Übung
translate	übersetzen
pronounce	aussprechen
vocabulary	Wortschatz
geography	Erdkunde
marker	Filzstift, Marker
notebook	Notizbuch
textbook	Schulbuch
circle	Kreis
triangle	Dreieck
tick	abhaken
verb	Verb
noun	Nomen
alphabet	Alphabet
handwriting	Handschrift
nephew	Neffe
niece	Nichte
relative	Verwandte
stepfather	Stiefvater
neighbour	Nachbar, Nachbarin
teenager	Jugendliche
adult	Erwachsene
divorced	geschieden
friendship	Freundschaft
wedding	Hochzeit
relationship	Beziehung
single parent	alleinerziehend
get along	sich verstehen
break up	sich trennen
support	unterstützen
death	Tod
boyfriend	fester Freund
girlfriend	feste Freundin
miss	vermissen
guy	Typ, Kerl
kid	Kind
lady	Dame
couple	Paar
care	sich kümmern
mother-in-law	Schwiegermutter
half-sister	Halbschwester
family tree	Stammbaum
great-grandmother	Urgroßmutter
door	Tür
window	Fenster
wall	Wand
roof	Dach
floor	Fußboden
lift	Aufzug
entrance	Eingang
exit	Ausgang
washing machine	Waschmaschine
sink	Waschbecken
shower	Dusche
heating	Heizung
clean up	sauber machen
dirty	schmutzig
clean	sauber
vacuum	staubsaugen
iron	bügeln
tidy	ordentlich
messy	unordentlich
wardrobe	Kleiderschrank
rug	Teppich, Läufer
kettle	Wasserkocher
toaster	Toaster
microwave	Mikrowelle
dishwasher	Spülmaschine
toothpaste	Zahnpasta
shampoo	Shampoo
comb	Kamm
armchair	Sessel
coach	Trainer, Trainerin
join	beitreten
practise	trainieren
birthday	Geburtstag
candle	Kerze
invite	einladen
guest	Gast
celebrate	feiern
fireworks	Feuerwerk
decorate	schmücken
spare time	freie Zeit
hang out	abhängen
climb	klettern
skiing	Skifahren
riding	Reiten
fishing	Angeln
competition	Wettbewerb
winner	Sieger, Siegerin
chess	Schach
wash the dishes	abspülen
take part	teilnehmen
event	Veranstaltung
wish	Wunsch
race	Rennen
rest	sich ausruhen
fetch	holen
drop	fallen lassen
pick	pflücken
follow	folgen
stand	stehen
board game	Brettspiel
card	Karte
dice	Würfel
skateboard	Skateboard
final	Endspiel
league	Liga
record	Rekord
violin	Geige
flute	Flöte
trumpet	Trompete
beat	Takt, Schlag
theme park	Freizeitpark
chore	Hausarbeit
rain	Regen
snow	Schnee
cloud	Wolke
storm	Sturm
fog	Nebel
wind	Wind
ice	Eis
weather	Wetter
sunny	sonnig
rainy	regnerisch
windy	windig
cloudy	bewölkt
wet	nass
dry	trocken
yesterday	gestern
tomorrow	morgen
evening	Abend
minute	Minute
afternoon	Nachmittag
spring	Frühling
autumn	Herbst
winter	Winter
sun	Sonne
warm	warm
soon	bald
later	später
ago	vor (zeitlich)
season	Jahreszeit
last week	letzte Woche
environment	Umwelt
protect	schützen
collect	sammeln
save	sparen
throw away	wegwerfen
plant	Pflanze
nature	Natur
hill	Hügel
coast	Küste
wild	wild
fox	Fuchs
bear	Bär
wolf	Wolf
waste	verschwenden
rainforest	Regenwald
volcano	Vulkan
whale	Wal
dolphin	Delfin
shark	Hai
kangaroo	Känguru
penguin	Pinguin
crocodile	Krokodil
feather	Feder
giraffe	Giraffe
zebra	Zebra
camel	Kamel
donkey	Esel
parrot	Papagei
owl	Eule
ant	Ameise
dinosaur	Dinosaurier
paw	Pfote
kitten	Kätzchen
waterfall	Wasserfall
hamster	Hamster
headache	Kopfschmerzen
plaster	Pflaster
bandage	Verband
ambulance	Krankenwagen
stomach	Bauch
throat	Hals (innen)
tooth	Zahn
shirt	Hemd
trainers	Turnschuhe
lonely	einsam
worried	besorgt
jealous	eifersüchtig
smile	lächeln
cry	weinen
injury	Verletzung
disease	Krankheit
treatment	Behandlung
health	Gesundheit
skin	Haut
blood	Blut
heart	Herz
brain	Gehirn
fashion	Mode
brand	Marke
second-hand	gebraucht
fear	Angst
drug	Droge
mental health	seelische Gesundheit
chest	Brust
breath	Atem
cancer	Krebs
treat	behandeln
therapy	Therapie
birth	Geburt
dead	tot
alive	lebendig
fit	fit
suit	Anzug
tie	Krawatte
pattern	Muster
tight	eng
upset	aufgebracht, bestürzt
glad	froh
pleasure	Vergnügen
shame	Scham, Schande
worry	sich Sorgen machen
slippers	Hausschuhe
hoodie	Kapuzenpullover
recipe	Rezept
bottle	Flasche
sugar	Zucker
salt	Salz
spoon	Löffel
knife	Messer
menu	Speisekarte
waiter	Kellner
dessert	Nachtisch
starter	Vorspeise
thirsty	durstig
hungry	hungrig
fruit	Obst
vegetable	Gemüse
sausage	Würstchen
ham	Schinken
pasta	Nudeln
salad	Salat
pepper	Pfeffer
biscuit	Keks
plate	Teller
fork	Gabel
glass	Glas
bake	backen
fat	Fett
wine	Wein
beer	Bier
alcohol	Alkohol
coffee	Kaffee
pancake	Pfannkuchen
piece	Stück
course	Gang (beim Essen)
serve	servieren
bar	Bar
noodle	Nudel
yoghurt	Joghurt
cream	Sahne
lemonade	Limonade
soft drink	Erfrischungsgetränk
bakery	Bäckerei
swimming pool	Schwimmbad
crossing	Kreuzung
pavement	Gehweg
bench	Bank zum Sitzen
tram	Straßenbahn
motorbike	Motorrad
underground	U-Bahn
ferry	Fähre
taxi	Taxi
tower	Turm
building	Gebäude
square	Platz
fountain	Brunnen
statue	Statue
harbour	Hafen
town hall	Rathaus
police station	Polizeiwache
post office	Post
car park	Parkplatz
theatre	Theater
traffic	Verkehr
cycle lane	Radweg
helicopter	Hubschrauber
crowded	überfüllt
public transport	öffentliche Verkehrsmittel
aircraft	Luftfahrzeug
supermarket	Supermarkt
zoo	Zoo
scooter	Roller
tent	Zelt
suitcase	Koffer
passport	Reisepass
journey	Reise
ticket	Fahrkarte
postcard	Postkarte
sleeping bag	Schlafsack
youth hostel	Jugendherberge
pack	packen
arrive	ankommen
leave	abfahren
border	Grenze
abroad	im Ausland
guide	Reiseführer, Reiseführerin
foreign	ausländisch
language	Sprache
Scotland	Schottland
Wales	Wales
Ireland	Irland
America	Amerika
Australia	Australien
Canada	Kanada
British	britisch
capital	Hauptstadt
population	Bevölkerung
tradition	Tradition
state	Bundesstaat
nation	Nation
region	Region
United Kingdom	Vereinigtes Königreich
princess	Prinzessin
soldier	Soldat, Soldatin
army	Armee
battle	Schlacht
enemy	Feind
attack	angreifen
kill	töten
die	sterben
prison	Gefängnis
police	Polizei
ancient	sehr alt, antik
witch	Hexe
wizard	Zauberer
pirate	Pirat, Piratin
machine	Maschine
metal	Metall
wood	Holz
plastic	Plastik
stone	Stein
technology	Technik
space	Weltall
earth	Erde
oil	Öl
size	Größe
scientist	Wissenschaftler, Wissenschaftlerin
divide	teilen, dividieren
newspaper	Zeitung
magazine	Zeitschrift
screen	Bildschirm
password	Passwort
message	Nachricht
dictionary	Wörterbuch
download	herunterladen
computer	Computer
picture	Bild
letter	Brief
listen	zuhören
headphones	Kopfhörer
nurse	Pflegekraft
farmer	Landwirt, Landwirtin
firefighter	Feuerwehrkraft
hairdresser	Friseur, Friseurin
vet	Tierarzt, Tierärztin
engineer	Ingenieur, Ingenieurin
euro	Euro
job	Arbeitsstelle
money	Geld
company	Firma
experience	Erfahrung
bank	Bank
change	Wechselgeld
cleaner	Reinigungskraft
hello	hallo
goodbye	auf Wiedersehen
sorry	Entschuldigung
boy	Junge
woman	Frau
help	helfen
share	teilen
trust	vertrauen
problem	Problem
fight	kämpfen
believe	glauben
hope	hoffen
hate	hassen
truth	Wahrheit
manners	Manieren
friendly	freundlich
funny	lustig
honest	ehrlich
brave	mutig
shy	schüchtern
polite	höflich
rude	unhöflich
patient	geduldig
interesting	interessant
exciting	spannend
boring	langweilig
strange	seltsam
clever	klug
stupid	dumm
lazy	faul
busy	beschäftigt
famous	berühmt
empty	leer
soft	weich
deep	tief
modern	modern
terrible	schrecklich
special	besonders
possible	möglich
mean	gemein
kind	liebenswürdig
dark	dunkel
blond	blond
major	bedeutend, Haupt-
main	Haupt-
whole	ganz
entire	gesamt
simple	einfach
clear	klar
true	wahr
real	echt
natural	natürlich
various	verschiedene
certain	sicher, gewiss
sure	sicher
ready	bereit
pretty	hübsch
available	verfügbar
suddenly	plötzlich
finally	schließlich
sometimes	manchmal
often	oft
behind	hinter
because	weil
although	obwohl
reason	Grund
example	Beispiel
without	ohne
during	während
until	bis
since	seit
already	schon
yet	noch (nicht)
still	immer noch
again	wieder
maybe	vielleicht
almost	fast, beinahe
enough	genug
something	etwas
nothing	nichts
through	durch
against	gegen
around	um ... herum
above	über
across	auf die andere Seite
along	entlang
outside	draußen
rather	ziemlich
quite	recht, ganz
really	wirklich
only	nur
even	sogar
both	beide
each	jeder einzelne
other	andere
another	noch ein
someone	jemand
anything	irgendetwas
few	wenige
many	viele
much	viel
that	dass
because of	wegen
ruler	Lineal
rubber	Radiergummi
pencil case	Federmäppchen
exercise book	Heft
classroom	Klassenzimmer
library	Bücherei
gym	Turnhalle
office	Büro
toilet	Toilette
teacher	Lehrkraft
pupil	Schulkind
homework	Hausaufgaben
timetable	Stundenplan
subject	Schulfach
lesson	Unterrichtsstunde
break	Pause
answer	Antwort
question	Frage
mistake	Fehler
pen	Füller, Stift
pencil	Bleistift
desk	Schreibtisch
school bag	Schultasche
page	Seite
class	Klasse
art	Kunst
history	Geschichte
music	Musik
science	Naturwissenschaft
read	lesen
write	schreiben
learn	lernen
line	Zeile, Linie
idea	Idee
partner	Partner, Partnerin
group	Gruppe
parents	Eltern
sister	Schwester
brother	Bruder
aunt	Tante
uncle	Onkel
cousin	Cousin, Cousine
grandparents	Großeltern
twin	Zwilling
mother	Mutter
father	Vater
grandma	Oma
grandpa	Opa
baby	Baby
child	Kind
children	Kinder
friend	Freund, Freundin
pet	Haustier
name	Name
age	Alter
daughter	Tochter
son	Sohn
husband	Ehemann
wife	Ehefrau
married	verheiratet
only child	Einzelkind
born	geboren
together	zusammen
alone	allein
look after	sich kümmern um
grow up	aufwachsen
kitchen	Küche
bathroom	Badezimmer
bedroom	Schlafzimmer
living room	Wohnzimmer
dining room	Esszimmer
hall	Flur
stairs	Treppe
garden	Garten
shelf	Regal
cupboard	Schrank
mirror	Spiegel
lamp	Lampe
chair	Stuhl
carpet	Teppich
curtain	Vorhang
pillow	Kopfkissen
house	Haus
flat	Wohnung
room	Zimmer
bed	Bett
table	Tisch
sofa	Sofa
box	Kiste
clock	Uhr
key	Schlüssel
big	groß
small	klein
new	neu
old	alt
move house	umziehen
set the table	den Tisch decken
get up	aufstehen
get dressed	sich anziehen
have breakfast	frühstücken
have lunch	zu Mittag essen
have dinner	zu Abend essen
tidy up	aufräumen
feed	füttern
go to sleep	einschlafen
go swimming	schwimmen gehen
go cycling	Rad fahren gehen
listen to music	Musik hören
meet friends	Freunde treffen
take photos	Fotos machen
play the guitar	Gitarre spielen
draw	zeichnen
dance	tanzen
play	spielen
football	Fußball
watch TV	fernsehen
have a shower	duschen
ride a bike	Rad fahren
sing	singen
game	Spiel
cinema	Kino
party	Feier
weekend	Wochenende
hobby	Hobby
favourite	Lieblings-
work	arbeiten
team	Mannschaft
player	Spieler, Spielerin
match	Spiel (Sport)
member	Mitglied
goal	Tor
present	Geschenk
go for a walk	spazieren gehen
have fun	Spaß haben
training	Training
jump	springen
throw	werfen
goalkeeper	Torwart, Torwartin
circus	Zirkus
clown	Clown
comic	Comic
queue	Warteschlange
cold	kalt
hot	heiß
today	heute
morning	Morgen
week	Woche
month	Monat
year	Jahr
day	Tag
hour	Stunde
night	Nacht
summer	Sommer
now	jetzt
early	früh
January	Januar
February	Februar
April	April
July	Juli
August	August
September	September
October	Oktober
November	November
December	Dezember
Monday	Montag
Tuesday	Dienstag
Wednesday	Mittwoch
Thursday	Donnerstag
Friday	Freitag
Saturday	Samstag
March	März
May	Mai
June	Juni
Sunday	Sonntag
butterfly	Schmetterling
bee	Biene
spider	Spinne
snail	Schnecke
hedgehog	Igel
squirrel	Eichhörnchen
mouse	Maus
frog	Frosch
tree	Baum
flower	Blume
forest	Wald
river	Fluss
lake	See
mountain	Berg
island	Insel
field	Feld
dog	Hund
cat	Katze
horse	Pferd
bird	Vogel
cow	Kuh
pig	Schwein
sheep	Schaf
rabbit	Kaninchen
duck	Ente
snake	Schlange
animal	Tier
farm	Bauernhof
sea	Meer
grass	Gras
sky	Himmel
turn off	ausschalten
lion	Löwe
tiger	Tiger
elephant	Elefant
monkey	Affe
dragon	Drache
puppy	Welpe
head	Kopf
shoulder	Schulter
back	Rücken
knee	Knie
finger	Finger
toe	Zeh
neck	Hals
mouth	Mund
trousers	Hose
skirt	Rock
dress	Kleid
jacket	Jacke
gloves	Handschuhe
scarf	Schal
belt	Gürtel
boots	Stiefel
happy	glücklich
sad	traurig
angry	wütend
afraid	ängstlich
tired	müde
bored	gelangweilt
proud	stolz
nervous	aufgeregt
arm	Arm
leg	Bein
hand	Hand
foot	Fuß
eye	Auge
ear	Ohr
nose	Nase
hair	Haare
shoes	Schuhe
socks	Socken
hat	Hut
coat	Mantel
jumper	Pullover
clothes	Kleidung
wear	tragen (Kleidung)
ill	krank
healthy	gesund
medicine	Medizin
pain	Schmerz
face	Gesicht
pyjamas	Schlafanzug
surprised	überrascht
excited	aufgeregt vor Freude
laugh	lachen
feel	fühlen
sandals	Sandalen
cap	Kappe
apple	Apfel
strawberry	Erdbeere
carrot	Karotte
cucumber	Gurke
potato	Kartoffel
onion	Zwiebel
tomato	Tomate
cherry	Kirsche
bread	Brot
cheese	Käse
butter	Butter
egg	Ei
meat	Fleisch
rice	Reis
soup	Suppe
juice	Saft
milk	Milch
water	Wasser
tea	Tee
banana	Banane
orange	Orange
pear	Birne
cake	Kuchen
ice cream	Eis
chicken	Hähnchen
fish	Fisch
chips	Pommes
pizza	Pizza
eat	essen
drink	trinken
price	Preis
buy	kaufen
order	bestellen
bill	Rechnung
cereal	Müsli
cup	Tasse
can	Dose
toast	Toast
jam	Marmelade
burger	Burger
sandwich	Sandwich
lemon	Zitrone
church	Kirche
castle	Burg
museum	Museum
market	Markt
hospital	Krankenhaus
train station	Bahnhof
bridge	Brücke
corner	Ecke
road	Straße, Fahrbahn
bus stop	Bushaltestelle
traffic light	Ampel
left	links
right	rechts
straight on	geradeaus
opposite	gegenüber
between	zwischen
turn	abbiegen
cross	überqueren
far	weit
plane	Flugzeug
train	Zug
ship	Schiff
boat	Boot
town	kleine Stadt
city	Großstadt
street	Straße im Ort
shop	Geschäft
park	Park
bus	Bus
car	Auto
bike	Fahrrad
village	Dorf
beach	Strand
airport	Flughafen
flight	Flug
map	Landkarte
holiday	Urlaub
trip	Ausflug
hotel	Hotel
country	Land
world	Welt
visit	besuchen
travel	reisen
stay	bleiben
photo	Foto
camera	Kamera
England	England
Germany	Deutschland
flag	Flagge
king	König
queen	Königin
English	Englisch
German	Deutsch
home	Zuhause
north	Norden
south	Süden
east	Osten
west	Westen
crown	Krone
prince	Prinz
sword	Schwert
knight	Ritter
ghost	Geist
legend	Sage
hero	Held
win	gewinnen
president	Präsident, Präsidentin
treasure	Schatz
robot	Roboter
number	Zahl
colour	Farbe
paper	Papier
gold	Gold
rocket	Rakete
moon	Mond
star	Stern
news	Nachrichten
phone	Handy
film	Film
song	Lied
story	Geschichte
call	anrufen
look	schauen
video	Video
cook	Koch, Köchin
police officer	Polizist, Polizistin
doctor	Arzt, Ärztin
actor	Schauspieler, Schauspielerin
singer	Sänger, Sängerin
driver	Fahrer, Fahrerin
shop assistant	Verkäufer, Verkäuferin
sell	verkaufen
pay	bezahlen
cost	kosten
please	bitte
thanks	danke
yes	ja
people	Leute
girl	Mädchen
man	Mann
like	mögen
love	lieben
need	brauchen
fast	schnell
slow	langsam
strong	stark
weak	schwach
heavy	schwer
light	leicht
loud	laut
quiet	leise
beautiful	schön
ugly	hässlich
dangerous	gefährlich
expensive	teuer
cheap	billig
round	rund
sweet	süß
sour	sauer
good	gut
bad	schlecht
nice	nett
long	lang
short	kurz
tall	groß (Menschen)
young	jung
rich	reich
poor	arm
great	toll
red	rot
yellow	gelb
green	grün
white	weiß
black	schwarz
difficult	schwierig
easy	einfach
important	wichtig
wrong	falsch
different	anders
same	gleich
safe	sicher
full	voll
hard	hart
blue	blau
brown	braun
grey	grau
pink	rosa
purple	lila
before	bevor
after	nach
always	immer
never	nie
and	und
but	aber
or	oder
with	mit
in	in
under	unter
next to	neben
who	wer
what	was
where	wo
when	wann
why	warum
how	wie
here	hier
very	sehr
too	auch
one	eins
two	zwei
three	drei
four	vier
five	fünf
six	sechs
seven	sieben
eight	acht
nine	neun
ten	zehn
eleven	elf
twelve	zwölf
more	mehr
some	einige, etwas
any	irgendwelche
all	alle
every	jeder
then	dann
there	dort
down	hinunter
up	hinauf
into	in ... hinein
from	von, aus
for	für
about	über, ungefähr
at	um, bei
by	von, mit
`);window.BT_LISTE={packen:r=>btoa(String.fromCharCode(...Br(new TextEncoder().encode(r),{level:9,dictionary:Or}))).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,""),auspacken:r=>new TextDecoder("utf-8",{fatal:!0}).decode(Er(Uint8Array.from(atob(r.replace(/-/g,"+").replace(/_/g,"/")),t=>t.charCodeAt(0)),{dictionary:Or}))};})();
