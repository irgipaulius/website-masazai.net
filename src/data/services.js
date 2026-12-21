/**
 * Single source of truth for all services: used by the price table (Pricing),
 * the "Masažo paslaugos" cards and the shared service modal (ServiceModal),
 * and by scripts/generate-seo.js (JSON-LD). Plain JS with no imports, so the
 * SEO script can evaluate it with Node's vm module.
 */
export const SERVICE_GROUPS = [
  "VAKUUMINIS MASAŽAS • GROŽIUI",
  "TERAPINIS PRITAIKYMAS",
  "SPORTUOJANTIEMS",
  "MASAŽAS RANKOMIS",
];

export const SERVICES = [
  {
    name: "Celiulitui",
    group: "VAKUUMINIS MASAŽAS • GROŽIUI",
    duration: 45, // min
    price: 30, // EUR
    popular: true,
    image: { src: "/images/anti_celiulitinis.jpg", alt: "Anticeliulitinis masažas – vakuuminis masažas Kaune" },
    description: `
*Procedūra atliekama vakuuminio masažo aparatu Starvac SP2.*

Tai ypač efektyvus kovos su celiulitu būdas, taikomas tam tikrų probleminių sričių – šlaunų, sėdmenų ir pilvo – netolygiam poodiniam sluoksniui (celiulitui) mažinti. Masažas atliekamas naudojant specifinius gilius masažo judesius, padedančius pašalinti celiulitą, suskaidyti riebalines medžiagas ir tokiu būdu sumažinti kūno apimtis. Anticeliulitinio masažo metu oda įšildoma, skatinama medžiagų apykaita, kraujotaka, šalinamos toksinės medžiagos iš organizmo, oda tonizuojama, lyginama ir stangrinama. Anticeliulitinio masažo metu celiulitiniuose audiniuose sukeliama hiperemija ir srovenantis kraujas padeda pašalinti susikaupusius riebalus iš riebalinių ląstelių. Procedūros metu taip pat aktyvinama kraujotaka, šalinamas toksinų perteklius, o audiniai aprūpinami šviežiu deguonimi ir reikalingomis maisto medžiagomis. Intensyvūs masažuojamieji veiksmai padeda aktyvinti limfą, reguliuoja skysčių cirkuliaciją Jūsų organizme.
`,
  },
  {
    name: "Limfodrenažas",
    group: "VAKUUMINIS MASAŽAS • GROŽIUI",
    duration: 45, // min
    price: 30, // EUR
    popular: true,
    image: { src: "/images/limfodrenazinis.jpeg", alt: "Limfodrenažinis masažas – vakuuminis masažas Kaune" },
    description: `
*Procedūra atliekama vakuuminio masažo aparatu Starvac SP2.*

**Limfinė sistema** – svarbi organizmo dalis, padedanti apsaugoti organizmą nuo įvairių infekcijų, kenksmingų aplinkos veiksnių bei valyti visą kūną. Sutrikusi šios sistemos veikla gali sukelti įvairius sveikatos negalavimus ar odos nelygumus, pavyzdžiui, venų varikozę, celiulitą, prastą emocinę būseną, energijos stoką ar padidėjusį kraujo spaudimą. Puikus būdas išvengti šių sveikatos sutrikimų – limfodrenažinis masažas, kuris padeda ne tik nugalėti jau esamas problemas, bet ir užkirsti kelią naujų atsiradimui. Limfodrenažinis kūno masažas, atliekamas lėtais, ilgais bei giliais judesiais limfos tekėjimo kryptimis, padeda suaktyvinti šio skysčio cirkuliaciją. Teigiamas masažo poveikis yra jaučiamas visame organizme. Limfodrenažinis masažas efektyviai paspartina susikaupusių toksinų pašalinimą bei padidina viso organizmo tonusą. Dėl šios priežasties suaktyvėja ląstelių atsinaujinimo procesai bei gražėja oda, mažėja apimtys, pamažu nyksta celiulitas.
`,
  },
  {
    name: "Atpalaiduojamasis masažas",
    group: "VAKUUMINIS MASAŽAS • GROŽIUI",
    duration: 35, // min
    price: 25, // EUR
    popular: false,
    image: null,
    description: `
*Procedūra atliekama vakuuminio masažo aparatu Starvac SP2.*

Viena populiariausių masažo formų visame pasaulyje. Tai ypatingai švelni, raminanti ir kūno harmoniją suteikianti procedūra, kuri padės Jums pailsėti po dienos darbų, nuimti stresą, įtampą ir pasinerti į teigiamų emocijų sūkurį. Šios rūšies masažą rekomenduojame žmonėms, kurie nuolat stresuoja, dirba sunkų protinį ar fizinį darbą, jaučiasi viskam apatiški, nuolatos pavargę, nervingi ir sunkiai atsipalaiduoja. Masažo metu stimuliuojami tam tikri smegenų centrai, todėl kūnas išsiskiria vadinamąjį laimės hormoną endorfiną, kuris padeda nusiraminti, pasisemti pozityvios energijos ir atgauti sielos pusiausvyrą. Vienas ar du šio atpalaiduojančio masažo seansai per savaitę garantuoja Jums gerą darbingumą, puikią nuotaiką bei savijautą. Masažas taip pat gerina kraujo cirkuliaciją, medžiagų apykaitą, atstato (regeneruoja) nuilsusius raumenis, todėl puikiai atgaivins po sunkios darbo dienos, padės atsipalaiduoti ir susigrąžinti prarastas dvasines bei fizines jėgas.
`,
  },
  {
    name: "„Sunkių kojų“ programa",
    group: "VAKUUMINIS MASAŽAS • GROŽIUI",
    duration: 40, // min
    price: 30, // EUR
    popular: false,
    image: null,
    description: `
*Procedūra atliekama vakuuminio masažo aparatu Starvac SP2.*

Programa skirta kojoms, kurios dienos pabaigoje jaučiasi sunkios ir pavargusios. Vakuuminis masažas skatina kraujotaką ir limfotaką, padeda kojoms pailsėti ir suteikia lengvumo pojūtį.
`,
  },
  {
    name: "Programa veidui",
    group: "VAKUUMINIS MASAŽAS • GROŽIUI",
    duration: 35, // min
    price: 25, // EUR
    popular: false,
    image: null,
    description: `
*Procedūra atliekama vakuuminio masažo aparatu Starvac SP2.*

Švelni vakuuminio masažo programa veidui. Skatina kraujotaką ir limfotaką, padeda odai atrodyti stangresnei ir žvalesnei, atpalaiduoja veido raumenis.
`,
  },
  {
    name: "Nugaros gydomasis masažas",
    group: "TERAPINIS PRITAIKYMAS",
    duration: 35, // min
    price: 30, // EUR
    popular: true,
    image: null,
    description: `
*Procedūra atliekama vakuuminio masažo aparatu Starvac SP2.*

Nugaros masažas vakuuminiu aparatu, skirtas atpalaiduoti įsitempusius nugaros raumenis ir pagerinti kraujotaką.
`,
  },
  {
    name: "Viršutinės galūnės masažas",
    group: "TERAPINIS PRITAIKYMAS",
    duration: 35, // min
    price: 30, // EUR
    popular: false,
    image: null,
    description: `
*Procedūra atliekama vakuuminio masažo aparatu Starvac SP2.*

Rankų, pečių srities masažas vakuuminiu aparatu, padedantis atpalaiduoti įsitempusius raumenis ir pagerinti kraujotaką.
`,
  },
  {
    name: "Apatinės galūnės masažas",
    group: "TERAPINIS PRITAIKYMAS",
    duration: 35, // min
    price: 30, // EUR
    popular: false,
    image: null,
    description: `
*Procedūra atliekama vakuuminio masažo aparatu Starvac SP2.*

Kojų masažas vakuuminiu aparatu, padedantis atpalaiduoti įsitempusius raumenis ir pagerinti kraujotaką bei limfotaką.
`,
  },
  {
    name: "Raumenų sąstingis",
    group: "SPORTUOJANTIEMS",
    duration: 30, // min
    price: 25, // EUR
    popular: false,
    image: null,
    description: `
*Procedūra atliekama vakuuminio masažo aparatu Starvac SP2.*

Masažas po treniruočių ar fizinio krūvio, kai raumenys jaučiasi sustingę. Padeda raumenims atsipalaiduoti ir greičiau atsigauti.
`,
  },
  {
    name: "Bendro pobūdžio skausmai",
    group: "SPORTUOJANTIEMS",
    duration: 35, // min
    price: 30, // EUR
    popular: false,
    image: null,
    description: `
*Procedūra atliekama vakuuminio masažo aparatu Starvac SP2.*

Masažas sportuojantiems, jaučiantiems raumenų nuovargį ar įtampą po krūvio. Skatina kraujotaką ir padeda atsipalaiduoti.
`,
  },
  {
    name: "Klasikinis – segmentinis sprando masažas",
    group: "MASAŽAS RANKOMIS",
    duration: 30, // min
    price: 20, // EUR
    popular: true,
    image: { src: "/images/klasikinis_segmentinis.jpg", alt: "Klasikinis segmentinis masažas Kaune, Gričiupyje" },
    description: `
Segmentinis masažas yra seniausias sveikatos higienos ir gydymo menas. Naudojamas kaip gydymo taip ir profilaktiniais tikslais. Šis masažas idealiai tinka žmonėms, dirbantiems sėdimą ar sunkų fizinį darbą, kai visa įtampa susikaupia įvairiose stuburo vietose, kaklo ir pečių srityje ir dėl to susiformuoja skausmingi raumenų mazgai. Jo metu atliekami specialūs glostymo, trynimo, maigymo bei vibracijų veiksmai. Šio masažo metu pasišalina mirusios odos ląstelės, pagerėja odos kvėpavimas, padidėja raumenų susitraukimo funkcija bei suaktyvėja medžiagų apykaita. Periodiškai atliekamas masažas padės atsikratyti dažnų nugaros ir galvos skausmų, atpalaiduos įtemptas raumenų grupes, jas stiprins. Segmentinis masažas daug kartų efektyvesnis už tradicinį masažą.
`,
  },
  {
    name: "Chiromasažas",
    group: "MASAŽAS RANKOMIS",
    duration: 45, // min
    price: 55, // EUR
    popular: true,
    image: { src: "/images/chiromasazas.jpg", alt: "Chiromasažas Kaune, Gričiupyje" },
    description: `
Tai įvairių europietiškų bei rytietiškų masažo sistemų, amerikietiškos chiro praktikos ir kineziologijos sintezė. Kiekvienam klientui parenkami individualūs masažo elementai. Priklausomai nuo situacijos, gali būti masažuojama ne tik delnais, pirštų pagalvėlėmis, bet ir alkūnėmis bei dilbiais. Jis ramina, sumažina nervinę įtampą, nemigą, pagerina kraujotaką, raumenų tonusą, medžiagų apytaką, išnyksta patinimai, skausmai, nuovargis, pagerėja nuotaika, bendra savijauta, darbingumas.
`,
  },
  {
    name: "Nėščiųjų masažas",
    group: "MASAŽAS RANKOMIS",
    duration: 45, // min
    price: 35, // EUR
    popular: true,
    image: { src: "/images/pregnant.jpg", alt: "Nėščiųjų masažas Kaune, Gričiupyje" },
    description: `
Dažnai nėštumo metu būsimos mamytės tampa jautresnės, kartais ir nervingesnės, todėl masažas gali padėti išsklaidyti blogas emocijas, atsipalaiduoti ir dar daugiau džiaugtis šiuo gražiu etapu.

## Nėščiųjų masažo nauda:
- Stimuliuoja&nbsp;minkštuosius audinius.
- Mažina skysčių kaupimąsi sąnariuose.
- Pagerina raumenų ir sąnarių funkcijas.
- Gerina medžiagų apykaitą, todėl nėštumo laikotarpiu mažėja sąnarių patinimas (edema).
- Švelnūs masažisto prisilietimai teigiamai veikia psichinę ir emocinę būsimos mamos būseną, padeda pašalinti psichinį ir fizinį nuovargį.
- Mažina gimdymo komplikacijų tikimybę.
`,
  },
  {
    name: "Veido procedūra „Švytintis veidas“",
    group: "MASAŽAS RANKOMIS",
    duration: 50, // min
    price: 35, // EUR
    popular: false,
    image: { src: "/images/veido.jpg", alt: "Veido masažas Kaune, Gričiupyje" },
    description: `
Klasikinis veido masažas – vienas iš efektyviausių būdų išlaikyti sveiką, jaunatvišką odos išvaizdą. Tai malonus ir labai naudingas masažas įvairiais amžiaus tarpsniais, kadangi masažas veikia tiek prevenciškai (užkerta kelią odos senėjimui), tiek ir jau matomus odos senėjimo veiksnius, tokius kaip negyvybinga odos spalva, mimikos raukšlės, odos tonuso ar elastingumo sumažėjimas. Masažo metu atliekami glostymo, trynimo, maigymo judesiai, kurie aktyvina kraujotaką ir limfotaką, o to pasekoje gerėja maistinių medžiagų ir deguonies apykaita, gerėja toksinų ir šlakų pasišalinimas. Taip pat masažo metu veikiami ir poodiniai audiniai, nervai bei raumenys, taigi jaučiamas ne tik raumenų, bet ir bendras organizmo atsipalaidavimas.

### Procedūros eiga:

1. etapas – makiažo nuvalymas (oda paruošiama procedūrai)
2. etapas – rekomenduojama atlikti odos šveitimą (pašalinamos negyvos odos ląstelės)
3. etapas – atliekamas klasikinis veido ir kaklo masažas
4. etapas – dedama veido kaukė (ramina, drėkina odą, sustiprina atlikto masažo rezultatus)
5. etapas – procedūros pabaiga (tepamas paakių kremas, serumas ir kremas, atitinkantys odos poreikius)
`,
  },
  {
    name: "„Su Džok“ pėdų masažas",
    group: "MASAŽAS RANKOMIS",
    duration: 40, // min
    price: 30, // EUR
    popular: false,
    image: { src: "/images/su_dzok.jpg", alt: "„Su džok“ terapija Kaune, Gričiupyje" },
    description: `
Korėjietiška taškinio delnų ir pėdų masažo sistema. Visi kūno organų, stuburo, sąnarių ir kiti taškai yra jūsų delne ir pėdoje. Žinodami kokius taškus spaudyti jūs galėsite gydyti save kur bebūtumėt. Delnas – gydytojas visada su jumis. Skaudūs taškai delne rodo ne tik dabartines jūsų ligas, silpnas jūsų organizmo vietas, bet taip pat ir ateinančias ligas. Tiksliai veikiant taškus, įvairūs skausmai pradeda mažėti jau po kelių&nbsp;minučių. Be abejo reikia žinoti kaip, kiek laiko ir kokius taškus veikti. Tam nereikia išankstinio tikėjimo, bet būtina pabandyti, kad įsitikintumėt šios terapijos unikalumu. Už savo sveikatą esate atsakingi tik jūs patys. Ir taškų delnuose pagalba jūs galite efektyviai sau padėti spręsti savo sveikatos problemas, o gerai išmokę su džok terapijos principų galėsite ir kitiems pagelbėti.
`,
  },
];
