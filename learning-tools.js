const RNAExplorerLearningTools=(()=>{
  const tutorials={
    drawing:{title:"Draw & edit RNA chemistry",intro:"Use the molecular drawing workspace like a compact chemistry sketchpad.",href:"?page=drawing",steps:[
      ["Start from something useful","Open a nucleobase, ribose, phosphate, a common base pair, or a blank canvas."],
      ["Select exactly what you mean","Use box selection for rectangular regions or Lasso select for a true freeform selection. The transform rectangle never adds atoms that were outside the lasso."],
      ["Edit, make room, and export","Add/delete atoms and bonds, change bond order or charge, use More canvas when the drawing gets crowded, then export your figure."]]},
    secondary:{title:"Explore a 2D RNA structure",intro:"Use the secondary-structure workspace to connect sequence, pairing, styling, and experimental data.",href:"?page=secondary&start=example",steps:[
      ["Load the example","Start with the 76-residue tRNA example, or enter your own sequence and dot-bracket structure."],
      ["Select and transform a region","Use Box select or Lasso to choose only the residues you want. Rotate or enlarge that region without transforming the rest of the RNA."],
      ["Add data when you want it","Upload reactivity/residue information, base-pair probability data, or both, then export the structure or structure files."]]},
    tertiary:{title:"Inspect RNA in 3D",intro:"Use the 3D workspace to move from a whole structure to residues, contacts, measurements, and linked 2D context.",href:"?page=tertiary&start=example",steps:[
      ["Move around naturally","Left-drag to rotate, wheel to zoom, and Ctrl/⌘-drag or middle-drag to pan. Reset or center the view whenever you need."],
      ["Select before you analyze","Use Select controls for residues and ranges, Display controls for representation and labels, then Analyze controls for measurements, contacts, and comparison."],
      ["Connect 3D back to RNA structure","Use the 1EHZ example, inspect structural features, and link or derive a 2D view when the structure and mapping are appropriate."] ]}
  };

  const decks={
    starter:{label:"Starter",tagline:"Core RNA building blocks and vocabulary",cards:[
      ["What are the four standard RNA bases?","Adenine, guanine, cytosine, and uracil."],
      ["What sugar is found in RNA?","Ribose."],
      ["Which base replaces thymine in RNA?","Uracil."],
      ["What are the three parts of a nucleotide?","A nitrogenous base, ribose sugar, and phosphate."],
      ["What is a nucleoside?","A nitrogenous base attached to a sugar."],
      ["What is a nucleotide?","A nucleoside with one or more phosphate groups."],
      ["What bond links a base to ribose?","A glycosidic bond."],
      ["What bond links RNA nucleotides in a chain?","A phosphodiester bond."],
      ["What are the standard Watson–Crick RNA pairs?","A–U and G–C."],
      ["What is the common RNA wobble pair?","G–U."],
      ["What does 5′ to 3′ describe?","The direction of the RNA backbone and sequence."],
      ["What is RNA primary structure?","The nucleotide sequence of an RNA strand."],
      ["What is RNA secondary structure?","Local base pairing that forms stems, loops, and related motifs."],
      ["What is RNA tertiary structure?","The overall three-dimensional fold of the RNA."],
      ["What is an RNA stem?","A region of paired nucleotides forming a helix."],
      ["What is a hairpin loop?","An unpaired loop at the end of a stem."],
      ["What is a bulge?","Unpaired nucleotides on one side of an RNA helix."],
      ["What is an internal loop?","Unpaired nucleotides on both sides between two stems."],
      ["Why can RNA form complex structures?","Its bases can pair, stack, and form many interactions."],
      ["What gives RNA its negative charge?","The phosphate groups in its backbone."]
    ]},
    explorer:{label:"Explorer",tagline:"Motifs, ensembles, and experimental probing",cards:[
      ["What stabilizes an RNA helix besides hydrogen bonds?","Base-stacking interactions are an important stabilizing contribution."],
      ["What is a base pair?","Two bases interacting through a characteristic hydrogen-bonding geometry."],
      ["What is a noncanonical base pair?","A base pair that does not use standard Watson–Crick geometry."],
      ["Can RNA contain pseudoknots?","Yes. A pseudoknot contains base-pair connections that cross in a conventional secondary-structure diagram."],
      ["What is a multibranch loop?","A junction where three or more helices meet."],
      ["What is coaxial stacking?","Alignment and stacking of two helices along a similar axis."],
      ["Why are G–C pairs often more stable than A–U pairs?","G–C pairs have three canonical hydrogen bonds rather than two, while stacking and sequence context also affect stability."],
      ["What is base-pair probability?","The predicted probability that two residues form a pair in a structural ensemble."],
      ["What does high base-pair probability suggest?","Greater confidence that the pair is populated in the predicted ensemble."],
      ["What is an RNA structural ensemble?","A population of alternative RNA conformations rather than one single structure."],
      ["What does DMS commonly probe in RNA?","The accessibility and local chemical environment of reactive nucleobase positions."],
      ["What does SHAPE reactivity report indirectly?","Local nucleotide flexibility and conformational constraint."],
      ["What can high SHAPE reactivity suggest?","A relatively flexible or weakly constrained nucleotide."],
      ["What can low SHAPE reactivity suggest?","A relatively constrained or structured nucleotide."],
      ["Why combine probing data with structure prediction?","Experimental constraints can help models agree better with solution-state behavior."],
      ["What is a conserved RNA motif?","A recurring structural pattern preserved across related RNAs or species."],
      ["What is a tetraloop?","A hairpin loop containing four nucleotides."],
      ["What is a junction in RNA?","A region connecting multiple helical segments."],
      ["What is an RNA structural motif?","A recurring arrangement of nucleotides with characteristic geometry."],
      ["Why is RNA structure often described as hierarchical?","Primary sequence forms secondary motifs that assemble into higher-order tertiary folds."]
    ]},
    investigator:{label:"Investigator",tagline:"Interaction geometry and structural analysis",cards:[
      ["What is the Leontis–Westhof system used for?","Classifying RNA base pairs by interacting nucleobase edges and glycosidic-bond orientation."],
      ["What are the three major nucleobase edges in Leontis–Westhof notation?","Watson–Crick, Hoogsteen, and sugar edges."],
      ["What do cis and trans describe in RNA base-pair classification?","The relative orientation of the two glycosidic bonds."],
      ["Why can one nucleobase participate in several pairing geometries?","Different nucleobase edges expose different hydrogen-bond donor and acceptor patterns."],
      ["What is a Hoogsteen-edge interaction?","A base interaction that uses the Hoogsteen edge of a nucleobase."],
      ["What is an A-minor interaction?","An adenine-mediated tertiary contact with the minor-groove side of an RNA helix."],
      ["What is a ribose zipper?","A tertiary motif stabilized by a repeating network of ribose-mediated hydrogen bonds."],
      ["What is a base triple?","Three nucleobases participating in a connected interaction network."],
      ["What is a stacking interaction?","Favorable contact between neighboring aromatic nucleobase surfaces."],
      ["Why are metal ions important for RNA folding?","They can screen electrostatic repulsion between phosphates and stabilize compact structures."],
      ["What role does Mg²⁺ often play in RNA?","It can stabilize RNA folding through electrostatic screening and, in some sites, specific coordination."],
      ["What is a tertiary contact?","An interaction between residues that can be distant in the secondary-structure diagram."],
      ["What is a pseudoknot structurally?","A fold containing crossing base-pair connections in the conventional 2D representation."],
      ["What does an arc diagram show?","Sequence positions connected by arcs representing base pairs."],
      ["What does an RNA contact map show?","Pairwise residue contacts represented in matrix form."],
      ["Why compare 2D and 3D RNA views together?","Secondary connectivity and spatial organization provide complementary structural information."],
      ["What is RMSD used for in structure comparison?","Quantifying geometric differences after a defined structural correspondence and superposition."],
      ["What does a lower RMSD usually indicate?","Greater geometric similarity for the atoms or residues being compared."],
      ["Why does residue correspondence matter for RMSD?","Incorrect matching can make similar structures appear dissimilar or distort the fitted superposition."],
      ["What is structural clustering?","Grouping structures according to a chosen measure of structural similarity or distance."]
    ]},
    expert:{label:"RNA Expert",tagline:"Advanced structural reasoning and ensembles",cards:[
      ["What is an isosteric base-pair substitution?","A sequence substitution that preserves a similar base-pair geometry."],
      ["Why are isosteric substitutions important in RNA?","They can preserve local structure even when sequence changes."],
      ["What is conformational heterogeneity?","The presence of multiple structural states in an RNA population."],
      ["What is an RNA free-energy landscape?","A representation of accessible conformational states and their relative free energies."],
      ["Why can the lowest-energy predicted structure be insufficient?","Functional RNA can populate multiple relevant conformations rather than one state."],
      ["What is ensemble diversity?","A measure of structural variation across an ensemble of predicted conformations."],
      ["What is covariation in RNA alignments?","Coordinated sequence changes that can preserve a structural interaction."],
      ["Why is covariation evidence useful?","It can support evolutionarily conserved base pairing or structural constraints."],
      ["What is solvent accessibility?","The degree to which an atom or residue is exposed to solvent."],
      ["Why does local nucleotide flexibility matter?","It can influence chemical probing, folding dynamics, recognition, and function."],
      ["What is a long-range RNA interaction?","A spatial contact between residues that are distant in sequence."],
      ["What is an RNA tertiary interaction network?","A connected set of 3D contacts that helps stabilize or organize an RNA fold."],
      ["What is structural superposition?","Placing two structures in a common coordinate frame to compare their geometry."],
      ["Why can alignment choice change RMSD?","Different correspondences or fitted regions change the transformation and the residues included in the calculation."],
      ["What is a medoid in structural clustering?","The observed cluster member with the smallest overall distance to other members under the chosen distance measure."],
      ["Why use a medoid instead of an average structure?","A medoid is an actual observed structure and therefore retains physically realized geometry."],
      ["What does a silhouette score evaluate?","How well each item matches its assigned cluster relative to neighboring clusters."],
      ["What does a higher silhouette score generally indicate?","More cohesive clusters with better separation from neighboring clusters."],
      ["Why combine structural geometry with chemical probing data?","Together they connect structural models with experimentally observed solution behavior."],
      ["Why study rare noncanonical RNA interactions?","They can reveal recurring motifs, alternative states, and structural principles that canonical pairs alone do not capture."]
    ]}
  };

  // Editorial collection; sources are verified primary publications or official Nobel history.
  // Add reviewed entries here periodically (target: about 5–10 newly vetted items per month).
  // No unreviewed network content is auto-published.
  // December 2026 research gets the daily slot; older research remains browsable.
  const decemberFacts=[
    {category:"RNA modifications",year:"Dec 22, 2026",title:"Distinguishing overlapping signals from RNA modifications",
      fact:"A new computational method, SWARM, helps separate the nanopore current signatures of different RNA modifications.",
      detail:"The peer-reviewed early-access study uses training data designed to account for signal interference among modifications. It reports detection of m6A, pseudouridine and m5C at individual RNA sites and on single molecules.",
      source:"Nature Communications (2026, early access)",url:"https://doi.org/10.1038/s41467-026-80864-3"},
    {category:"RNA transcription",year:"Dec 21, 2026",title:"How RNA polymerase III restarts after stalling",
      fact:"Cryo-EM structures capture stages of RNA polymerase III moving backward, cleaving RNA and restarting transcription.",
      detail:"The authors combined structural snapshots with transcription experiments to investigate how the C11 subunit helps the enzyme recover from arrest.",
      source:"Huecas et al., Nature Communications (2026)",url:"https://doi.org/10.1038/s41467-026-80479-8"},
    {category:"RNA modifications",year:"Dec 21, 2026",title:"Mapping 2′-O-methylation in human neuron models",
      fact:"Researchers mapped thousands of candidate methylated ribose positions in several classes of neuronal RNA.",
      detail:"The peer-reviewed early-access study compared induced cortical neuron lines and identified possible targets of orphan small nucleolar RNAs, including SNORD116. These candidate assignments are not all confirmed enzyme–target relationships.",
      source:"Nature Communications (2026, early access)",url:"https://doi.org/10.1038/s41467-026-80735-x"},
    {category:"RNA nanotechnology",year:"Dec 16, 2026",title:"Designing RNA origami that resists degradation",
      fact:"Strategic fluorination can make engineered RNA nanostructures more resistant to degradation in serum.",
      detail:"The study examined how ribose modifications affect contacts between neighboring helices and reported a nanodevice that persisted for up to 52 hours in 25% human serum in laboratory experiments.",
      source:"Nature Nanotechnology (2026)",url:"https://doi.org/10.1038/s41565-026-02359-y"},
    {category:"RNA structure",year:"Dec 14, 2026",title:"Which proteins recognize RNA G-quadruplexes?",
      fact:"A large experimental screen identified 92 high-confidence human proteins that bind RNA G-quadruplexes.",
      detail:"The researchers examined 267 RNA-binding proteins with a high-throughput selection method, then developed a model for prioritizing further candidates. Their experiments also identified differences in preferences for G-quadruplex variants.",
      source:"Zhou et al., Nature Communications (2026)",url:"https://doi.org/10.1038/s41467-026-79838-2"},
    {category:"Computational RNA",year:"Dec 14, 2026",title:"A foundation model for RNA design",
      fact:"RNAGenesis combines RNA sequence representation, tertiary-structure prediction and functional sequence design.",
      detail:"The peer-reviewed early-access study reports performance on RNA benchmarks using a generative model trained on diverse noncoding RNAs. Computational performance does not establish clinical efficacy.",
      source:"Nature Communications (2026, early access)",url:"https://doi.org/10.1038/s41467-026-80093-8"},
    {category:"RNA catalysis",year:"Dec 10, 2026",title:"Inside a self-cleaving human RNA",
      fact:"X-ray crystallography revealed the structure of the hovlinc ribozyme, a self-cleaving motif found in a long noncoding RNA.",
      detail:"The researchers determined a 3.1 Å structure of a catalytically inactive G38A variant using an RNA-binding antibody to aid crystallography. The structure helps investigate the organization of its catalytic site.",
      source:"Disare et al., Nature Communications (2026)",url:"https://doi.org/10.1038/s41467-026-80050-5"}
  ];
  // November 2026 research is retained in the Spotlight archive.
  const novemberFacts=[
    {category:"Small RNA biology",year:"Nov 12, 2026",title:"Where AGO1 loads small RNAs matters",
      fact:"In plants, the location of ARGONAUTE1 helps determine which small RNAs it loads and how efficiently gene silencing works.",
      detail:"In Arabidopsis, researchers found that microRNAs preferentially load into AGO1 in the nucleus, while trans-acting siRNAs mainly load in the cytoplasm. Moving AGO1 between these compartments changed silencing outcomes.",
      source:"Moro et al., Nature Communications (2026)",url:"https://doi.org/10.1038/s41467-026-79175-4"},
    {category:"RNA therapeutics",year:"Nov 11, 2026",title:"Correcting an RNA-splicing error restores synaptic activity",
      fact:"Experimental antisense oligonucleotides corrected UNC13A RNA mis-splicing linked to loss of the RNA-binding protein TDP-43.",
      detail:"The study restored key measures of synaptic communication in human neuron models and corrected splicing in a humanized mouse model. These are preclinical results, not a demonstrated treatment in patients with ALS or frontotemporal dementia.",
      source:"Keuss et al., Nature (2026)",url:"https://doi.org/10.1038/s41586-026-11256-2"},
    {category:"RNA and immunity",year:"Nov 11, 2026",title:"Plants can sense fragments of broken-down RNA",
      fact:"Rice detects particular RNA-cleavage products generated during insect feeding and can activate immune defenses.",
      detail:"An insect salivary ribonuclease produces 2′,3′-cyclic nucleotides and a cyclic dinucleotide. The rice RNA-binding protein NIB1 senses these products, forms nuclear condensates, and recruits immune-signaling machinery.",
      source:"Nature (2026)",url:"https://doi.org/10.1038/s41586-026-11259-z"},
    {category:"tRNA technology",year:"Nov 9, 2026",title:"Reading tRNA directly from nanopore signals",
      fact:"A deep-learning method identifies bacterial tRNAs using raw nanopore signals without first converting them into nucleotide sequences.",
      detail:"The nano tRNA classifier was tested with E. coli tRNAs. Using reference mixtures, the researchers quantified individual tRNA species and identified selected RNA modifications at the single-molecule level.",
      source:"Ueda et al., Nature Communications (2026)",url:"https://doi.org/10.1038/s41467-026-78563-0"},
    {category:"RNA methods",year:"Nov 6, 2026",title:"New ways to map RNA–protein partnerships",
      fact:"Three related CLIP-based protocols help reveal RNA-associated proteins and their interaction sites within cells.",
      detail:"irCLIP-RNP identifies RNA-dependent protein partners, irCLIPv2 maps RNA-binding regions, and Re-CLIP tests protein–RNA interaction relationships using sequential immunoprecipitation.",
      source:"Ducoli et al., Nature Protocols (2026)",url:"https://doi.org/10.1038/s41596-026-01459-2"},
    {category:"Circular RNA",year:"Nov 4, 2026",title:"Finding proteins that boost circular RNA translation",
      fact:"A cell-based screen identified 68 putative RNA-binding-protein activators of translation from circular RNA.",
      detail:"The study tested proteins that promote internal-ribosome-entry-site-dependent circular RNA translation. The effects varied with context and could help guide engineering of protein-producing circular RNAs.",
      source:"Lu et al., Nature Communications (2026)",url:"https://doi.org/10.1038/s41467-026-77614-w"},
    {category:"Circular RNA",year:"Nov 4, 2026",title:"Hundreds of proteins influence circular RNA",
      fact:"A screen of 730 RNA-binding proteins identified 281 that significantly change circular RNA activity.",
      detail:"Follow-up experiments implicated proteins in circular RNA formation, nuclear export, degradation, and translation. The work also identified candidate ways to improve engineered circular RNA expression.",
      source:"Yu et al., Nature Structural & Molecular Biology (2026)",url:"https://doi.org/10.1038/s41594-026-01911-7"}
  ];
  const classicFacts=[
    {category:"RNA chemistry",year:"",title:"RNA has a 2′-hydroxyl group",
      fact:"Ribose has a hydroxyl group at its 2′ carbon; deoxyribose in DNA has a hydrogen there instead.",
      detail:"This small chemical difference affects the conformations RNA can adopt and enables RNA backbone cleavage via its neighboring phosphate.",
      source:"OpenStax Organic Chemistry, Nucleotides and Nucleic Acids",url:"https://openstax.org/books/organic-chemistry/pages/28-1-nucleotides-and-nucleic-acids"},
    {category:"RNA fundamentals",year:"",title:"RNA sequences have direction",
      fact:"By convention, an RNA sequence is written from its 5′ end to its 3′ end.",
      detail:"The two ends are named for carbon positions on ribose. Phosphodiester bonds connect the 3′ oxygen of one ribose to the 5′ position of the next through phosphate.",
      source:"OpenStax Organic Chemistry, Nucleotides and Nucleic Acids",url:"https://openstax.org/books/organic-chemistry/pages/28-1-nucleotides-and-nucleic-acids"},
    {category:"RNA structure",year:"",title:"One turn of an A-form RNA helix",
      fact:"A typical A-form RNA double helix contains about 11 base pairs per full turn.",
      detail:"This is an idealized average, not a fixed number for every RNA. Sequence, local conformation and interactions can change the twist between neighboring pairs.",
      source:"The structural diversity of artificial genetic polymers",url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC4756832/"},
    {category:"RNA chemistry",year:"",title:"Adenosine can become inosine",
      fact:"Adenosine can be converted into inosine by deamination, yet inosine often pairs with cytidine like guanosine.",
      detail:"A-to-I editing changes the amino group at C6 of adenine to an oxo group, producing hypoxanthine, the base in inosine. Many cellular processes interpret edited inosine as guanosine.",
      source:"Wulff & Nishikura, RNA Biology (2010)",url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC2976053/"},

    {category:"History",year:"1953",title:"The origins of Watson–Crick pairing",
      fact:"In 1953, Watson and Crick proposed complementary A–T and G–C pairs for DNA; in RNA, uracil usually replaces thymine in the corresponding canonical pair.",
      detail:"The DNA double-helix model drew on chemical evidence and X-ray diffraction research, including contributions from Rosalind Franklin and Raymond Gosling. RNA has additional pairing geometries beyond the canonical pairs.",
      source:"Watson & Crick, Nature (1953)",url:"https://doi.org/10.1038/171737a0"},
    {category:"History",year:"1956",title:"Rosalind Franklin and a virus made of RNA",
      fact:"Rosalind Franklin helped locate RNA inside the tobacco mosaic virus particle.",
      detail:"Her X-ray diffraction research examined how RNA is arranged within this rod-shaped virus, broadening structural studies beyond DNA.",
      source:"Franklin, Nature (1956)",url:"https://doi.org/10.1038/177928b0"},
    {category:"History",year:"1961",title:"How messenger RNA became a central idea",
      fact:"Researchers established evidence for a short-lived RNA messenger carrying information from genes to ribosomes.",
      detail:"Brenner, Jacob, and Meselson studied an unstable intermediate consistent with messenger RNA: a molecule that conveys information used in protein synthesis.",
      source:"Brenner, Jacob & Meselson, Nature (1961)",url:"https://doi.org/10.1038/190576a0"},
    {category:"History",year:"1970",title:"A foundational rule about molecular information",
      fact:"Francis Crick clarified the central dogma: protein sequence information is not transferred back into nucleic acids.",
      detail:"The central dogma is about transfers of sequence information, not a claim that all information flows only from DNA to RNA to protein.",
      source:"Crick, Nature (1970)",url:"https://doi.org/10.1038/227561a0"},
    {category:"Classic RNA science",year:"1989",title:"RNA can act as a catalyst",
      fact:"Thomas Cech and Sidney Altman showed that certain RNAs can catalyze chemical reactions.",
      detail:"Self-splicing RNA and the RNA component of RNase P changed the old view that biological catalysts must always be proteins. Their work received the 1989 Nobel Prize in Chemistry.",
      source:"Nobel Prize in Chemistry (1989)",url:"https://www.nobelprize.org/prizes/chemistry/1989/summary/"},
    {category:"Classic RNA science",year:"2001",title:"Not all base pairs look alike",
      fact:"RNA bases can pair using Watson–Crick, Hoogsteen, and sugar edges, in cis or trans orientations.",
      detail:"The Leontis–Westhof classification describes geometrically distinct RNA base-pair families. A dot-bracket diagram alone cannot tell you which family a pair belongs to.",
      source:"Leontis & Westhof, RNA (2001)",url:"https://rnajournal.cshlp.org/content/7/4/499.long"},
    {category:"RNA essentials",year:"",title:"RNA is more than a linear sequence",
      fact:"A single RNA sequence can form loops, helices, and tertiary contacts that help determine its function.",
      detail:"RNA folding depends on base pairing, stacking, ionic conditions, and interactions between parts of the same or different strands. These features produce diverse structures.",
      source:"PDB 1EHZ, RCSB Protein Data Bank",url:"https://www.rcsb.org/structure/1EHZ"},
  ];
  const facts=[...decemberFacts,...novemberFacts,
    {category:"Recent research",year:"2024",title:"Machine learning predicts RNA 3D structures",
      fact:"A 2024 study introduced RhoFold+, a language-model-based approach for predicting RNA three-dimensional structure.",
      detail:"RhoFold+ was evaluated on RNA-Puzzles, CASP15, and additional RNA targets. It is a computational prediction method, not a replacement for experimental validation.",
      source:"Shen et al., Nature Methods (2024)",url:"https://doi.org/10.1038/s41592-024-02487-0"},
    {category:"Recent research",year:"2025",title:"Natural RNA-only nanocages",
      fact:"Cryo-EM revealed large bacterial RNAs forming elaborate complexes, including RNA-only nanocage structures.",
      detail:"A 2025 Nature study reported 3D structures of GOLLD, ROOL, and OLE RNAs. GOLLD and ROOL assembled into distinct multimeric RNA cages, while OLE formed dimers.",
      source:"Kretsch et al., Nature (2025)",url:"https://doi.org/10.1038/s41586-025-09073-0"}
  ];

  const levelKeys=["starter","explorer","investigator","expert"];
  let tutorialKey="drawing",tutorialStep=0,levelKey="starter",cardIndex=0,flipped=false;
  const scores=Object.fromEntries(levelKeys.map(key=>[key,{known:0,review:0}]));
  const dayIndex=()=>Math.floor(Date.now()/86400000);
  let factDay=dayIndex(),factIndex=factDay%decemberFacts.length,classicIndex=factDay%classicFacts.length,factTimer=null;
  const $=id=>document.getElementById(id);

  function renderTutorial(){
    const t=tutorials[tutorialKey];if(!t)return;const step=t.steps[tutorialStep];
    $("rnaTutorialTitle").textContent=t.title;$("rnaTutorialIntro").textContent=t.intro;
    $("rnaTutorialStep").innerHTML="<span>Step "+(tutorialStep+1)+"</span><h3></h3><p></p>";$("rnaTutorialStep").querySelector("h3").textContent=step[0];$("rnaTutorialStep").querySelector("p").textContent=step[1];
    $("rnaTutorialProgress").textContent=(tutorialStep+1)+" / "+t.steps.length;$("rnaTutorialPrevious").disabled=tutorialStep===0;$("rnaTutorialNext").hidden=tutorialStep===t.steps.length-1;$("rnaTutorialOpen").hidden=tutorialStep!==t.steps.length-1;$("rnaTutorialOpen").href=t.href;
  }
  function openTutorial(key){if(!tutorials[key])return;tutorialKey=key;tutorialStep=0;renderTutorial();$("rnaTutorialDialog")?.showModal();}

  function ensureLevelPicker(){
    const shell=document.querySelector(".flashcard-shell");if(!shell||$("flashcardLevels"))return;
    const wrap=document.createElement("div");wrap.className="flashcard-level-wrap";
    const heading=document.createElement("div");heading.className="flashcard-level-heading";heading.innerHTML='<strong>Choose your level</strong><span id="flashcardLevelTagline"></span>';
    const nav=document.createElement("div");nav.className="flashcard-levels";nav.id="flashcardLevels";nav.setAttribute("role","tablist");nav.setAttribute("aria-label","Flashcard difficulty levels");
    levelKeys.forEach(key=>{const b=document.createElement("button");b.type="button";b.dataset.flashcardLevel=key;b.textContent=decks[key].label;b.setAttribute("role","tab");b.addEventListener("click",()=>setLevel(key));nav.append(b);});
    wrap.append(heading,nav);shell.prepend(wrap);
  }
  function setLevel(key){if(!decks[key])return;levelKey=key;cardIndex=0;flipped=false;renderCard();}
  function renderCard(){
    const deck=decks[levelKey],card=deck.cards[cardIndex];if(!card||!$("rnaFlashcard"))return;
    $("rnaFlashcard").setAttribute("aria-pressed",String(flipped));$("flashcardSideLabel").textContent=flipped?"Answer":"Question";$("flashcardText").textContent=flipped?card[1]:card[0];
    $("flashcardProgress").textContent=deck.label+" · "+(cardIndex+1)+" / "+deck.cards.length;
    const score=scores[levelKey];$("flashcardScore").textContent="Known "+score.known+" · Review "+score.review;
    if($("flashcardLevelTagline"))$("flashcardLevelTagline").textContent=deck.tagline;
    document.querySelectorAll("[data-flashcard-level]").forEach(button=>{const active=button.dataset.flashcardLevel===levelKey;button.classList.toggle("active",active);button.setAttribute("aria-selected",String(active));});
  }
  function moveCard(delta){const cards=decks[levelKey].cards;cardIndex=(cardIndex+delta+cards.length)%cards.length;flipped=false;renderCard();}

  function renderEntry(prefix,fact,index,total,collectionLabel){
    if(!fact)return;
    if($(prefix+"Text"))$(prefix+"Text").textContent=fact.fact;
    if($(prefix+"Category"))$(prefix+"Category").textContent=fact.category+(fact.year?" · "+fact.year:"");
    if($(prefix+"Title"))$(prefix+"Title").textContent=fact.title;
    if($(prefix+"Details"))$(prefix+"Details").textContent=fact.detail;
    const link=$(prefix+"Source");if(link){link.href=fact.url;link.textContent=(prefix==="rnaFact"?"Original source: ":"Source: ")+fact.source+" ↗";}
    const more=$(prefix+"LearnMore");if(more)more.open=false;
    if($(prefix+"Counter"))$(prefix+"Counter").textContent=(index+1)+" / "+total+" · "+collectionLabel;
  }
  function renderFact(){
    renderEntry("rnaFact",facts[factIndex],factIndex,facts.length,factIndex<decemberFacts.length?"December 2026 research":"Research archive");
  }
  function renderClassic(){
    renderEntry("rnaDidYouKnow",classicFacts[classicIndex],classicIndex,classicFacts.length,"RNA fundamentals & history");
  }
  function nextFact(){factIndex=(factIndex+1)%facts.length;renderFact();}
  function nextClassic(){classicIndex=(classicIndex+1)%classicFacts.length;renderClassic();}
  // Daily selections rotate independently; reader-initiated Next is immediate.
  function startFacts(){if(factTimer)return;factTimer=setInterval(()=>{const now=dayIndex();if(now!==factDay){factDay=now;factIndex=factDay%decemberFacts.length;classicIndex=factDay%classicFacts.length;renderFact();renderClassic();}},3600000);}
  function stopFacts(){if(factTimer){clearInterval(factTimer);factTimer=null;}}

  function setup(){
    document.addEventListener("click",event=>{const trigger=event.target.closest?.("[data-rna-tutorial]");if(trigger){event.preventDefault();openTutorial(trigger.dataset.rnaTutorial);}});
    $("rnaTutorialClose")?.addEventListener("click",()=>$("rnaTutorialDialog").close());
    $("rnaTutorialPrevious")?.addEventListener("click",()=>{tutorialStep=Math.max(0,tutorialStep-1);renderTutorial();});
    $("rnaTutorialNext")?.addEventListener("click",()=>{tutorialStep=Math.min(tutorials[tutorialKey].steps.length-1,tutorialStep+1);renderTutorial();});
    ensureLevelPicker();
    $("rnaFlashcard")?.addEventListener("click",()=>{flipped=!flipped;renderCard();});$("flashcardFlip")?.addEventListener("click",()=>{flipped=!flipped;renderCard();});
    $("flashcardPrevious")?.addEventListener("click",()=>moveCard(-1));$("flashcardNext")?.addEventListener("click",()=>moveCard(1));
    $("flashcardKnow")?.addEventListener("click",()=>{scores[levelKey].known++;moveCard(1);});$("flashcardReview")?.addEventListener("click",()=>{scores[levelKey].review++;moveCard(1);});
    $("rnaFactNext")?.addEventListener("click",nextFact);
    $("rnaDidYouKnowNext")?.addEventListener("click",nextClassic);
    renderCard();renderFact();renderClassic();startFacts();
  }
  return {setup,openTutorial,setLevel,getDeckCounts(){return Object.fromEntries(levelKeys.map(k=>[k,decks[k].cards.length]));}};
})();
RNAExplorerLearningTools.setup();

