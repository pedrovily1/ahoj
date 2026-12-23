# Landmark research brief

Every unit gets one Slovak landmark or cultural symbol. The route: Section 1 is Bratislava and the west,
Section 2 the north, the Tatras and the centre, Section 3 the east plus national symbols. Each pick also ties
to the unit's topic.

Your job: **verify every claim against reliable sources** (Wikipedia, the site's own page, UNESCO, slovakia.travel,
municipal pages). Search the web; do not answer from memory. If a pick is wrong, or the link to the topic rests on
something false, say so in `problem` and suggest a replacement that is not already in the table.

Write a JSON array to the file you were told to use. One object per unit:

```json
{
  "unit": "s1u1",
  "name": "Bratislavský hrad",
  "english": "Bratislava Castle",
  "place": "Bratislava",
  "fact": "One or two short, friendly, verified sentences for a learner. Max 160 characters. No superlative without a source.",
  "why": "One sentence: why it suits this unit's topic.",
  "look": "What the real thing looks like: colours, number of towers, roof shapes, the 2-3 features that make it recognisable.",
  "sources": ["https://...", "https://..."],
  "problem": null
}
```

`name` is the correct Slovak name with diacritics. Facts must be right: dates, heights, who and when.
Do not edit anything else and do not run git.

## Table

| Unit | Topic | Landmark or symbol | Link to the topic (verify) |
|---|---|---|---|
| s1u1 | Use basic sentences | Bratislava Castle | the capital, start of the journey |
| s1u2 | Introduce people | Čumil statue, Bratislava | a friendly face popping up to say hello |
| s1u3 | Use masculine forms | Most SNP (UFO bridge) | "most" is a masculine noun |
| s1u4 | Use feminine forms | Michael's Gate, Bratislava | "brána" is a feminine noun |
| s1u5 | Use neuter forms | Slovak National Theatre, historic building | "divadlo" is a neuter noun |
| s1u6 | Describe something | Blue Church (Modrý kostolík), Bratislava | begs to be described |
| s1u7 | Describe people | Devín Castle and its Maiden Tower | legend of the nun/maiden: who was she? |
| s1u8 | Ask questions | Smolenice Castle | conference centre of the Slovak Academy of Sciences |
| s1u9 | Use the plural | Trnava's church towers ("Little Rome") | many towers at once |
| s1u10 | Talk about names | Nitra Castle | one of the oldest recorded town names (828) |
| s1u11 | Discuss food and drink | Skalický trdelník | EU protected (PGI) pastry |
| s1u12 | Talk about animals | Bojnice Castle | next to Slovakia's oldest zoo |
| s1u13 | Use the accusative | Crutch Breaker (Barlolamač) and Colonnade Bridge, Piešťany | he breaks THE CRUTCH: a direct object |
| s1u14 | Address people | Topoľčianky chateau | presidential summer seat: formal address |
| s1u15 | Make inquiries | Čachtice Castle | the 1610 inquiry into Elizabeth Báthory |
| s1u16 | Use personal pronouns | Trenčín Castle, Well of Love | Omar and Fatima: you and me |
| s2u1 | Say whose something is | Banská Štiavnica Calvary | mine town |
| s2u2 | Talk about colors | Vlkolínec | colour-washed log houses, UNESCO |
| s2u3 | Use the present tense | Strečno Castle above the Váh with raftsmen | rafts still run today |
| s2u4 | Talk about family | Slovak Nativity (Slovenský betlehem), Rajecká Lesná | the Holy Family, carved and moving |
| s2u5 | Discuss clothing | Modrotlač (blueprint cloth) | UNESCO intangible heritage |
| s2u6 | Use demonstratives | Manín Gorge | this cliff, that cliff: narrowest gorge |
| s2u7 | Say when and where | Centre of Europe, Kremnické Bane (church of St John) | the middle of the continent |
| s2u8 | Use basic numbers | Kremnica Mint | coins since 1328 |
| s2u9 | Join simple sentences | Vychylovka switchback forest railway | zig-zag line that joined two valleys |
| s2u10 | Use infinitives | Chopok / Jasná | to ski, to hike |
| s2u11 | Describe the household | Čičmany painted houses | |
| s2u12 | Talk about the past | Havránok Celtic hillfort | |
| s2u13 | Say what's happening | Východná folk festival (amphitheatre) | |
| s2u14 | Use numbers | Gerlachovský štít | 2,655 m (check the current official figure) |
| s2u15 | Describe things | Demänovská Cave of Liberty | |
| s2u16 | Name days of the week | Slovak Orloj, Stará Bystrica | only astronomical clock in Slovakia |
| s2u17 | Refer to locations | Orava Castle | on a rock, above a river |
| s2u18 | Use bigger numbers | Lomnický štít and its cable car | 2,634 m |
| s2u19 | Discuss the body | Blue Bath (Modrý kúpeľ), Turčianske Teplice | spa |
| s2u20 | Name months | Tale of the Twelve Months around their fire | tale in Dobšinský's and Němcová's collections |
| s2u21 | Use the locative | Štrbské pleso | "na plese" |
| s2u22 | Use ordinal numbers | Matica slovenská, Martin | first national cultural institution (1863) |
| s2u23 | Talk about the past | SNP Museum, Banská Bystrica | |
| s2u24 | Use modal verbs | Kriváň | the peak every Slovak should climb; on euro coins |
| s2u25 | Use indefinite words | Juraj Jánošík statue, Terchová | somebody took something |
| s2u26 | Discuss family | Wedding Palace (Sobášny palác), Bytča | Thurzo built it for his daughters' weddings |
| s2u27 | Talk about countries | Trojmedzie, Čierne | SK, CZ and PL meet |
| s2u28 | Discuss skills | Fujara | UNESCO |
| s2u29 | Put events in sequence | Oblazy water mills, Kvačianska valley | water, wheel, saw |
| s2u30 | Use the instrumental | Čierny Hron Railway | travelling BY train |
| s2u31 | Say what would happen | Sitno | sleeping knights who would ride out to help |
| s2u32 | Discuss nationalities | Wooden Articular Church, Kežmarok | built with help from abroad |
| s2u33 | Talk about travel | Tatra Electric Railway | |
| s2u34 | Say who you're with | Folk dancers, Podpoľanie festival, Detva | dancing WITH someone |
| s2u35 | Use modal verbs | Symbolic Cemetery at Popradské pleso | motto "To the dead in memory, to the living as a warning" |
| s2u36 | Discuss past actions | Zvolen Castle | |
| s2u37 | Talk about jobs | Bača (shepherd) at a salaš, bryndza | |
| s2u38 | Say how long ago | Hronský Beňadik monastery | founded 1075 |
| s2u39 | Talk about nature | Veľký Rozsutec | |
| s2u40 | Say who said what | Vartovka watchtower, Krupina | passed warnings along a chain |
| s3u1 | Give instructions | Suchá Belá ladders, Slovak Paradise | hold the chain! |
| s3u2 | Talk about the future | Poloniny Dark Sky Park, Kolonica observatory | |
| s3u3 | Use the dative | St Elisabeth's Cathedral, Košice | she gave TO the poor |
| s3u4 | Discuss the future | Warhol museum, Medzilaborce | "In the future everyone will be famous for 15 minutes" |
| s3u5 | Talk about sports | Košice Peace Marathon runner statue | oldest marathon in Europe (1924) |
| s3u6 | Discuss communication | Kráľova hoľa transmitter | |
| s3u7 | Use possessives | Krásna Hôrka | Andrássy family |
| s3u8 | Use dative prepositions | Mariánska hora, Levoča | pilgrims walk TOWARD it |
| s3u9 | Discuss politics | Grassalkovich Palace, Bratislava | the president's seat |
| s3u10 | Use reflexive pronouns | Morské oko, Vihorlat | the lake shows the sky itself |
| s3u11 | Use relative pronouns | Bodružal wooden church | one of the churches THAT are UNESCO listed |
| s3u12 | Describe feelings | Dukla memorial, Svidník | |
| s3u13 | Talk about directions | Červený Kláštor and the Dunajec rafts | left bank, right bank |
| s3u14 | Discuss education | First Slovak Gymnasium, Revúca | 1862 |
| s3u15 | Use verbs of motion | Herľany geyser | it goes up, it comes down |
| s3u16 | Discuss transportation | Chmaroš Viaduct, Telgárt | |
| s3u17 | Order at a restaurant | Bryndzové halušky | |
| s3u18 | Talk about body parts | Venus of Moravany | |
| s3u19 | Discuss science | Ochtinská Aragonite Cave | |
| s3u20 | Talk about romance | Gingerbread heart (medovníkové srdce) | fair-day love gift |
| s3u21 | Use passive forms | Spiš Castle | was built, was burnt (1780) |
| s3u22 | Use dative numbers | Church tower, Spišská Nová Ves | tallest church tower in Slovakia, 87 m |
| s3u23 | Talk about the office | Old Town Hall, Levoča | |
| s3u24 | Talk about shopping | Bardejov market square | |
| s3u25 | Express your wishes | Solivar salt works, Prešov | tale "Soľ nad zlato" |
| s3u26 | Tackle abstract topics | Danubiana museum, Čunovo | abstract art |
| s3u27 | Say what used to be | Lučenec synagogue | |
| s3u28 | Discuss arts | Master Paul's altar, Levoča | tallest Gothic wooden altar, 18.6 m |
| s3u29 | Talk about the news | Slovak Radio building (inverted pyramid) | |
| s3u30 | Use relative pronouns | Štefánik's Tomb, Bradlo | the man WHO helped found Czechoslovakia |
| s3u31 | Talk like the locals | Črpák (carved shepherd's cup) | |
| s3u32 | Use common proverbs | King Matthias's Linden, Bojnice | "Za kráľa Mateja bolo v krajine hej" |
