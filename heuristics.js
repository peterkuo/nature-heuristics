'use strict';

// Curated corpus of 1,000 verified evolutionary biology, biomimetic engineering,
// low-energy strategies, collective intelligence, ecology, resilience, and complex
// systems heuristics. Existing 120 baseline entries keep their original IDs and order.
// Texts are authored in Traditional Chinese (zh) and English (en); other UI locales
// fall back gracefully to en.
const NATURE_HEURISTICS = [
  // === 1. Networks & Routing (15) ===
  {
    id: 'slime-mold-tokyo-rail',
    title: { zh: '黏菌的東京鐵路網', en: 'Slime Mold Rail Networks' },
    sci: 'Physarum polycephalum',
    field: { zh: '分散式最佳化', en: 'Decentralized Optimization' },
    tag: 'networks',
    body: {
      zh: '單細胞多頭絨泡菌在無腦無神經下，僅靠「強化高流量管徑、萎縮低流量路徑」，便在模擬東京周邊的燕麥節點間長出效率與容錯率媲美實際鐵路的網路。局部正回饋足以湧現全域網路最佳化。',
      en: 'Without a brain or neurons, Physarum polycephalum builds transport webs matching Greater Tokyo’s rail efficiency by reinforcing busy tubes and pruning idle ones. Simple local feedback can solve global routing.'
    },
    note: {
      zh: 'Tero et al., Science (2010)；同時平衡總長度、傳輸效率與斷路容錯。',
      en: 'Tero et al., Science (2010); balances cost, transport efficiency, and fault tolerance.'
    },
    query: '"Physarum polycephalum" Tokyo rail network Tero 2010 Science'
  },
  {
    id: 'ant-pheromone-routing',
    title: { zh: '螞蟻費洛蒙尋路', en: 'Ant Pheromone Routing' },
    sci: 'Linepithema humile · Stigmergy',
    field: { zh: '群體智慧', en: 'Swarm Intelligence' },
    tag: 'networks',
    body: {
      zh: '工蟻往返食物時沿途留下會揮發的費洛蒙，較短路徑因往返更頻繁而累積較高濃度，自然吸引更多同儕跟隨。透過「強化＋蒸發」的雙重規則，環境本身就能充當外置記憶體並動態避開過時路線。',
      en: 'Foraging ants deposit evaporating pheromones so shorter trails accumulate scent faster from quicker round trips. Pairing reinforcement with evaporation turns the environment itself into self-updating memory.'
    },
    note: {
      zh: '此間接協作機制稱為「痕跡協同」（Stigmergy），啟發了蟻群演算法（ACO）。',
      en: 'Indirect coordination via the environment is called stigmergy and inspired Ant Colony Optimization.'
    },
    query: 'ant colony optimization stigmergy pheromone shortest path'
  },
  {
    id: 'mycorrhizal-network',
    title: { zh: '森林菌根網路', en: 'Mycorrhizal Fungal Networks' },
    sci: 'Ectomycorrhiza · Common Mycorrhizal Network',
    field: { zh: '森林生態學', en: 'Forest Ecology' },
    tag: 'networks',
    body: {
      zh: '地下菌絲與多株樹木根系共生，以碳水化合物交換磷、氮與水分，形成跨個體的養分傳輸管道。在多數自然系統裡，連結者的利益與宿主存活綁定，讓資源自然流向梯度落差處。',
      en: 'Underground fungal hyphae link tree roots, trading soil minerals and water for plant sugars across neighboring hosts. When network connectors depend on host survival, resources diffuse along supply gradients.'
    },
    note: {
      zh: 'Simard et al. (1997) 提出共享網路概念；近年學界也提醒別過度擬人化為「母樹刻意照料」，許多交換可能源自物理濃度梯度與真菌自身利益。',
      en: 'Popularized by Simard et al. (1997); recent reviews (e.g. Karst et al. 2023) caution against assuming deliberate altruism over source-sink gradients and fungal self-interest.'
    },
    query: 'common mycorrhizal network forest ecology Simard Karst 2023'
  },
  {
    id: 'murrays-law',
    title: { zh: '莫瑞血管分枝定律', en: 'Murray’s Law of Branching' },
    sci: 'r₀³ = r₁³ + r₂³',
    field: { zh: '生物物理學', en: 'Biophysics' },
    tag: 'networks',
    body: {
      zh: '從哺乳動物動脈到植物木質部導管，母管半徑立方往往約等於子管半徑立方之和。這組比例能在「推動流體的摩擦耗能」與「維持管壁組織的代謝成本」之間取得最低總開銷。',
      en: 'Across arteries and plant xylem, the cube of a parent vessel radius roughly equals the sum of its daughters’ cubes. This ratio minimizes the combined cost of pumping friction and maintaining tissue volume.'
    },
    note: {
      zh: 'Cecil D. Murray (1926)；適用層流且總流體容積受代謝成本約束的管網。',
      en: 'Cecil D. Murray (1926); holds for laminar flow networks balancing pumping power against vessel volume.'
    },
    query: '"Murray\'s law" branching vascular xylem minimum work'
  },
  {
    id: 'leaf-venation-loops',
    title: { zh: '網狀葉脈的冗餘迴路', en: 'Redundant Loops in Leaf Veins' },
    sci: 'Reticulate venation',
    field: { zh: '植物形態學', en: 'Plant Morphology' },
    tag: 'networks',
    body: {
      zh: '銀杏等古老植物多採分枝無迴路的葉脈，被蟲咬斷主脈後下游即枯萎；被子植物演化出密集閉合的網狀迴路，讓水分能繞道輸送。高風險環境中，些微冗餘線材比極致省料更耐受單點故障。',
      en: 'Ancient lineages like ginkgo rely on tree-like veins where one bite cuts off downstream tissue, whereas flowering plants built dense looped meshes. Modest redundancy beats pure cost-cutting wherever damage is routine.'
    },
    note: {
      zh: 'Katifori et al., Phys. Rev. Lett. (2010) 證明破壞與負載波動都會促使迴路結構成為最佳解。',
      en: 'Katifori et al., Phys. Rev. Lett. (2010) showed both damage and fluctuating demand favor looped networks.'
    },
    query: 'leaf venation loops Katifori damage tolerance optimization'
  },
  {
    id: 'brain-small-world-wiring',
    title: { zh: '神經的小世界佈線', en: 'Small-World Neural Wiring' },
    sci: 'Small-world topology',
    field: { zh: '計算神經科學', en: 'Computational Neuroscience' },
    tag: 'networks',
    body: {
      zh: '大腦同時避免「全員長距離直連」（太耗能與佔體積）與「只連鄰居」（跨區延遲太高），而是用高密度局部群聚搭配少數長程捷徑。少量關鍵跨區橋接即可同時兼顧佈線省料與全域整合速度。',
      en: 'Brains avoid both costly all-to-all cabling and slow nearest-neighbor grids by pairing tight local clusters with sparse long-range shortcuts. A few strategic bridges deliver fast global reach at minimal wiring cost.'
    },
    note: {
      zh: 'Watts & Strogatz (1998) 建立數學框架；線蟲 C. elegans 與人類皮質皆呈小世界特性。',
      en: 'Formalized by Watts & Strogatz (1998); observed from C. elegans ganglia to human cortical networks.'
    },
    query: 'small-world brain network wiring cost efficiency Watts Strogatz'
  },
  {
    id: 'river-basin-horton-strahler',
    title: { zh: '河川分級與排水樹', en: 'River Basin Branching Order' },
    sci: 'Horton–Strahler number',
    field: { zh: '地貌學', en: 'Geomorphology' },
    tag: 'networks',
    body: {
      zh: '降雨切蝕地表的支流會自發收斂成無迴路的階層樹，每升一級支流數量與長度幾乎依固定倍率變化。不需要中央設計圖，只要沿最陡下降方向侵蝕並服從質量守恆，系統便會落入近似最小耗能的水系結構。',
      en: 'Streams carved by gravity self-organize into hierarchical drainage trees with regular ratios of branch counts and lengths. Steepest-descent erosion alone approximates a minimum-energy drainage network.'
    },
    note: {
      zh: '由 Horton (1945) 與 Strahler (1952) 定量描述，並用於資料結構的暫存器配置。',
      en: 'Quantified by Horton (1945) and Strahler (1952); later reused in compiler register allocation.'
    },
    query: 'Horton Strahler stream order optimal channel networks'
  },
  {
    id: 'fungal-hyphal-anastomosis',
    title: { zh: '菌絲融合與斷點修復', en: 'Hyphal Fusion & Rerouting' },
    sci: 'Mycelial anastomosis',
    field: { zh: '真菌生物學', en: 'Mycology' },
    tag: 'networks',
    body: {
      zh: '真菌擴張時不只向外延伸，遇見鄰近同種菌絲還會主動融合成交錯網格，讓營養能迅速改道避開局部枯竭或啃食。把兩套獨立分支在邊界處接通，能以極低增量成本大幅提高整張網的連通韌性。',
      en: 'Growing fungal filaments actively fuse when meeting compatible neighbors, forming interconnected meshes that reroute nutrients past local injury. Cross-linking existing branches sharply boosts resilience at low extra cost.'
    },
    note: {
      zh: '無隔膜與有隔膜真菌的融合率與防禦策略隨資源分布密度動態調整。',
      en: 'Fusion density shifts dynamically with patchy versus uniform nutrient landscapes.'
    },
    query: 'mycelial anastomosis fungal network resilience rerouting'
  },
  {
    id: 'slime-mold-steiner-tradeoff',
    title: { zh: '先鋪滿再剪枝的擴張', en: 'Explore-Then-Prune Topology' },
    sci: 'Physarum · Overgrowth & pruning',
    field: { zh: '演化演算法', en: 'Evolutionary Design' },
    tag: 'networks',
    body: {
      zh: '黏菌尋食從不先算好完美路線再出發，而是先均勻鋪開高覆蓋率原生質網，接觸資源後才透過流體壓力淘汰冗餘支線。先寬後窄的兩階段策略，特別適合資訊不完全的未知地形。',
      en: 'Slime mold rarely pre-computes an exact path; it expands a broad exploratory sheet first, then trims unprofitable tubes under flow feedback. Explore broadly before pruning whenever the terrain is unknown.'
    },
    note: {
      zh: '與人類大腦嬰幼兒期的突觸爆發與修剪（synaptic pruning）屬同一設計原型。',
      en: 'Mirrors synaptic overgrowth and pruning during early mammalian brain development.'
    },
    query: 'slime mold exploration pruning synaptic pruning network design'
  },
  {
    id: 'krogh-capillary-spacing',
    title: { zh: '克羅格微血管間距', en: 'Krogh Capillary Spacing' },
    sci: 'Krogh cylinder model',
    field: { zh: '生理輸送', en: 'Physiological Transport' },
    tag: 'networks',
    body: {
      zh: '氧氣離開微血管後靠被動擴散進入組織，其有效半徑受擴散速率限制，因此肌肉與大腦在代謝需求升高時只能增開毛細血管數而非單純加粗。任何仰賴被動擴散的系統，末端網格間距才是硬瓶頸。',
      en: 'Oxygen moves from capillaries into tissue by diffusion, which drops off sharply with distance; active muscles open more capillaries rather than widening one. In diffusion-limited systems, mesh spacing sets the ceiling.'
    },
    note: {
      zh: 'August Krogh 憑此與微血管調控研究獲 1920 年諾貝爾生理學或醫學獎。',
      en: 'August Krogh won the 1920 Nobel Prize for capillary regulation and oxygen diffusion geometry.'
    },
    query: 'Krogh cylinder capillary spacing oxygen diffusion tissue'
  },
  {
    id: 'bee-waggle-dance-routing',
    title: { zh: '蜜蜂搖擺舞動態派工', en: 'Waggle Dance Load Balancing' },
    sci: 'Apis mellifera',
    field: { zh: '行為生態學', en: 'Behavioral Ecology' },
    tag: 'networks',
    body: {
      zh: '偵察蜂以搖擺舞的角度與持續時間編碼花源方向、距離與品質；品質越佳重複舞次越多，花源枯竭則停止舞蹈。這套分散式派工能隨資源盛衰自動重新分配採集人力，不需蜂后發號施令。',
      en: 'Scout honeybees encode flower bearing, distance, and nectar quality in dance angle and duration, stopping when a patch fades. Decentralized signaling smoothly reallocates foragers as payoffs shift.'
    },
    note: {
      zh: 'Karl von Frisch 解碼搖擺舞獲 1973 年諾貝爾獎；蜜蜂亦會以震動「停止訊號」抑制擁擠花源。',
      en: 'Decoded by Karl von Frisch (1973 Nobel); bees also emit vibratory “stop signals” to curb overcrowding or danger.'
    },
    query: 'honeybee waggle dance dynamic resource allocation von Frisch'
  },
  {
    id: 'bird-v-formation-network',
    title: { zh: '候鳥 V 字隊形借流', en: 'Aerodynamic V-Formation Draft' },
    sci: 'Geronticus eremita',
    field: { zh: '流體力學', en: 'Fluid Dynamics' },
    tag: 'networks',
    body: {
      zh: '大型遷徙鳥類排成 V 字斜翼飛行，後鳥將翼尖精準放在前鳥翅尖渦流產生的上升氣流區，並隨前鳥拍翅節奏調整相位，同時輪替領飛位置。透過即時相位同步，個體可回收部分鄰居耗散的尾流能量。',
      en: 'Migrating ibises position their wingtips in the upwash shed by the bird ahead and time their flaps to match the wake cycle, rotating leaders regularly. Precise timing lets a group harvest energy otherwise lost to turbulence.'
    },
    note: {
      zh: 'Portugal et al., Nature (2014) 以 GPS 與加速度計實測隱䴉長距離飛行確認翼尖對位與相位同步。',
      en: 'Portugal et al., Nature (2014) measured wingtip spacing and flap-phase matching in northern bald ibises.'
    },
    query: 'northern bald ibis V formation upwash Portugal 2014 Nature'
  },
  {
    id: 'coral-nutrient-exchange',
    title: { zh: '珊瑚礁封閉養分迴圈', en: 'Coral Reef Tight Recycling' },
    sci: 'Darwin’s paradox · Symbiodiniaceae',
    field: { zh: '海洋生態學', en: 'Marine Ecology' },
    tag: 'networks',
    body: {
      zh: '熱帶淺海往往極度貧瘠，卻能養活高密度珊瑚礁生態系。關鍵在於珊瑚蟲與體內共生藻、海綿與微生物緊密互接，將廢物在逸散入外海前層層攔截再循環。低補給環境靠縮短循環路徑維持高產能。',
      en: 'Nutrient-poor tropical seas support bustling reefs because corals, symbiotic algae, sponges, and microbes recapture waste before currents sweep it away. Tight recycling replaces external abundance.'
    },
    note: {
      zh: '此現象即「達爾文悖論」；研究顯示海綿的「海綿循環」（sponge loop）也協助回收溶解有機碳。',
      en: 'Known as Darwin’s paradox; sponges further retain dissolved organic carbon via the “sponge loop” (de Goeij et al. 2013).'
    },
    query: 'Darwin paradox coral reef nutrient recycling sponge loop'
  },
  {
    id: 'social-network-dunbar-layers',
    title: { zh: '靈長類分層社交網路', en: 'Layered Grooming Networks' },
    sci: 'Allogrooming · Social brain',
    field: { zh: '演化人類學', en: 'Evolutionary Anthropology' },
    tag: 'networks',
    body: {
      zh: '靈長類透過理毛投入時間維持信任關係，因每日時間有限，關係自然依投入頻率形成由親密到疏遠的同心層級。高信任維護需要真實時間成本，因此有效網路會自動分層而非平坦展開。',
      en: 'Because daily grooming time is capped, primates invest unequally and form concentric tiers from close allies to casual acquaintances. When trust demands real maintenance cost, networks naturally stratify into layers.'
    },
    note: {
      zh: '關於人類大腦新皮質大小推算固定數字（約 150）的統計寬度仍具學界爭議，但「時間預算造成分層網路」具高度共識。',
      en: 'While exact species-wide caps like “150” carry wide confidence intervals, time-budgeted layered ties are broadly observed.'
    },
    query: 'primate allogrooming time budget layered social network'
  },
  {
    id: 'synaptic-pruning-efficiency',
    title: { zh: '突觸剪枝與稀疏編碼', en: 'Synaptic Pruning & Sparsity' },
    sci: 'Sparse coding',
    field: { zh: '神經系統', en: 'Neural Systems' },
    tag: 'networks',
    body: {
      zh: '哺乳類幼年期大腦會生成遠超成年需求的突觸連結，再依「用進廢退」保留常共同激發的迴路、清除雜訊連結。稀疏卻精準的連結網路既降低熱量消耗，也提升面對新刺激的泛化能力。',
      en: 'Young mammalian brains build far more synapses than adulthood keeps, selectively strengthening co-active circuits and clearing weak links. Sparse precision lowers metabolic drain while reducing overfitting to noise.'
    },
    note: {
      zh: '與機器學習中的 Dropout 及網路剪枝（magnitude pruning）具有高度結構相似性。',
      en: 'Conceptually parallels neural network pruning and regularization in machine learning.'
    },
    query: 'synaptic pruning sparse coding metabolic efficiency brain'
  },

  // === 2. Geometry & Packing (15) ===
  {
    id: 'honeycomb-minimal-perimeter',
    title: { zh: '蜂巢六邊形最小周長', en: 'Honeycomb Minimal Perimeter' },
    sci: 'Apis mellifera · Honeycomb conjecture',
    field: { zh: '最佳化幾何', en: 'Optimization Geometry' },
    tag: 'geometry',
    body: {
      zh: '蜜蜂分泌蜂蠟極度耗能；在所有能無縫鋪滿平面的等面積圖形裡，正六邊形總邊界周長最短，可用最少蠟材圍出最大儲蜜空間。物理張力亦促使半融化圓形蠟管自然貼合成六角格。',
      en: 'Among equal-area tiles that cover a plane without gaps, regular hexagons use the shortest total perimeter—saving costly beeswax per unit of honey. Surface tension in softened wax reinforces the same 120° geometry.'
    },
    note: {
      zh: 'Thomas Hales 於 1999 年嚴格證明蜂巢猜想；至於蜜蜂是否先堆圓管再由熱表面張力拉成六邊形仍有研究補充（Karihaloo et al. 2013）。',
      en: 'Mathematically proved by Thomas Hales (1999); wax surface tension also helps round cells relax into hexagons (Karihaloo et al. 2013).'
    },
    query: 'honeycomb conjecture Hales 1999 beeswax surface tension hexagon'
  },
  {
    id: 'fibonacci-phyllotaxis',
    title: { zh: '斐波那契葉序與黃金角', en: 'Fibonacci Phyllotaxis' },
    sci: '137.508° · Divergence angle',
    field: { zh: '植物發育學', en: 'Plant Morphogenesis' },
    tag: 'geometry',
    body: {
      zh: '許多植物的葉片與向日葵種子以約 137.5° 的黃金角依序萌發，因黃金比例是最難被簡單分數逼近的無理數，新葉不易與舊葉重疊排成直線，最大化受光與種子緊密排列效率。',
      en: 'Leaves and sunflower seeds often emerge separated by the golden angle (~137.5°). Because the golden ratio resists simple fractions, successive organs rarely line up into shadowing spokes, maximizing light capture and packing.'
    },
    note: {
      zh: '底層驅動力來自頂芽生長素（auxin）抑制鄰近新芽的局部排斥場，並非植物懂得數斐波那契數列。',
      en: 'Driven by local auxin transport pushing new buds away from existing ones, not by plants counting integers.'
    },
    query: 'fibonacci phyllotaxis golden angle auxin transport mechanism'
  },
  {
    id: 'plateaus-laws-bubbles',
    title: { zh: '普拉托肥皂膜夾角定律', en: 'Plateau’s Soap-Film Angles' },
    sci: '120° · 109.47° tetrahedral angle',
    field: { zh: '極小曲面', en: 'Minimal Surfaces' },
    tag: 'geometry',
    body: {
      zh: '三片肥皂膜永遠以 120° 交會於一線，四條交線永遠以約 109.47° 交會於一點。在表面張力自動最小化總表面積的前提下，系統會收斂到少數穩定幾何節點，避免脆性的多片共點。',
      en: 'Three soap films always meet smoothly at 120° along an edge, and four edges meet at the tetrahedral angle (~109.47°) at a vertex. Surface tension eliminates fragile high-order junctions automatically.'
    },
    note: {
      zh: 'Joseph Plateau (1873) 實驗歸納；Jean Taylor (1976) 給出完整數學證明。',
      en: 'Observed by Joseph Plateau (1873) and rigorously proved by Jean Taylor (1976).'
    },
    query: 'Plateau laws soap films 120 109.47 minimal surface'
  },
  {
    id: 'voronoi-cells-nature',
    title: { zh: '沃羅諾伊自然剖分', en: 'Natural Voronoi Tessellations' },
    sci: 'Voronoi diagram',
    field: { zh: '計算幾何', en: 'Computational Geometry' },
    tag: 'geometry',
    body: {
      zh: '從長頸鹿皮毛斑塊到蜻蜓翅膀微網，許多細胞或色素從多個核心等速向外擴張，相遇停下後自然切割出沃羅諾伊多邊形。只要規則是「邊界歸屬最近核心」，複雜分區不必經過全域規劃。',
      en: 'From giraffe coat patches to dragonfly wings, fronts expanding evenly from seed points stop where they meet, carving Voronoi polygons. Complex territorial tiling emerges from one rule: claim what is closest.'
    },
    note: {
      zh: '當各核心擴張速率不同時，會形成加權變體（weighted Voronoi / power diagram）。',
      en: 'Uneven expansion rates or arrival times produce weighted Voronoi (power) diagrams.'
    },
    query: 'Voronoi tessellation nature dragonfly wing giraffe pattern'
  },
  {
    id: 'nautilus-logarithmic-spiral',
    title: { zh: '鸚鵡螺對數螺旋', en: 'Nautilus Logarithmic Spiral' },
    sci: 'Allometry · Equiangular spiral',
    field: { zh: '形態發生', en: 'Morphogenesis' },
    tag: 'geometry',
    body: {
      zh: '鸚鵡螺每新增一室時殼徑依固定比例放大，形成角度恆定的對數螺旋；生物體得以從幼體長到成體而不必改變整體形狀與力學重心。比例自相似是低成本持續擴容的絕佳幾何。',
      en: 'A nautilus grows each new chamber at a constant proportional ratio, tracing an equiangular spiral that lets the animal expand without changing shape. Self-similar growth scales smoothly across orders of magnitude.'
    },
    note: {
      zh: '常見迷思澄清：鸚鵡螺殼幾乎不是黃金螺旋（每 90° 膨脹率約 1.33，而非黃金比例 1.618）。',
      en: 'Myth check: nautilus shells rarely match the golden spiral; typical expansion per 90° is closer to ~1.33 than φ (1.618).'
    },
    query: 'nautilus shell logarithmic spiral not golden ratio Falbo'
  },
  {
    id: 'mud-crack-stress-release',
    title: { zh: '乾泥裂紋的應力釋放', en: 'Desiccation Crack Geometry' },
    sci: 'T-junction vs Y-junction (120°)',
    field: { zh: '斷裂力學', en: 'Fracture Mechanics' },
    tag: 'geometry',
    body: {
      zh: '乾涸泥地初次開裂時多呈現垂直 T 字接頭（先釋放單次張力），但經過多次乾濕循環重塑後，裂紋接頭會逐步演化向能量更低的 120° Y 字接頭。結構幾何常忠實記錄它承受應力的歷史。',
      en: 'Freshly dried mud cracks meet mainly at 90° T-junctions as each fracture relieves stress perpendicular to an older crack, while repeated wet-dry cycles relax joints toward 120° Y-junctions. Geometry archives stress history.'
    },
    note: {
      zh: 'Goehring et al., Soft Matter (2010) 驗證重複乾濕循環如何將 T 接頭演化為近似六角格。',
      en: 'Goehring et al., Soft Matter (2010) documented how repeated wetting cycles evolve T-junctions toward hexagons.'
    },
    query: 'mud crack T-junction Y-junction 120 Goehring Soft Matter'
  },
  {
    id: 'columnar-basalt-cooling',
    title: { zh: '柱狀玄武岩冷卻節理', en: 'Columnar Basalt Fracturing' },
    sci: 'Thermal contraction joints',
    field: { zh: '地質物理', en: 'Geophysics' },
    tag: 'geometry',
    body: {
      zh: '厚層熔岩均勻冷卻收縮時，表面張力沿多方向釋放，裂縫從頂底垂直切入岩層，自發切出五邊至七邊（以六邊最常見）的玄武岩柱群。對稱與規律來自均勻場下的同步收縮，而非外力雕刻。',
      en: 'As thick lava cools and shrinks uniformly, thermal stress fractures inward into polygonal columns—mostly hexagons alongside pentagons and heptagons. Striking regularity arises from uniform contraction, not external carving.'
    },
    note: {
      zh: '如北愛爾蘭巨人堤道與台灣澎湖桶盤嶼玄武岩柱，冷卻收縮常從表層 T 型裂逐步轉為內部 Y 型節理。',
      en: 'Seen at Giant’s Causeway and Penghu; cracks mature from surface T-junctions to interior Y-junctions with depth.'
    },
    query: 'columnar basalt cooling cracks hexagonal physics Hofmann'
  },
  {
    id: 'gecko-setae-hierarchical',
    title: { zh: '壁虎腳掌分級微毛', en: 'Gecko Hierarchical Adhesion' },
    sci: 'Gekko gecko · Van der Waals force',
    field: { zh: '生物力學', en: 'Biomechanics' },
    tag: 'geometry',
    body: {
      zh: '壁虎腳底不含膠水，而是透過皮褶→剛毛（setae）→數百支奈米鏟狀末端（spatulae）的分級構造，順應粗糙壁面貼合以累積凡得瓦力，且只要微調施力角度即可瞬間脫離。結構順應性取代化學黏劑。',
      en: 'Gecko feet carry no glue; instead, nested lamellae, setae, and nanoscale spatulae conform to microscopic roughness to engage van der Waals attraction, releasing cleanly when peeled at a steep angle. Geometry replaces adhesive.'
    },
    note: {
      zh: 'Autumn et al., Nature (2000) 與 PNAS (2002) 實測證實乾燥凡得瓦力足以支撐自身重量多倍。',
      en: 'Autumn et al., Nature (2000) & PNAS (2002) confirmed dry van der Waals adhesion dominates gecko climbing.'
    },
    query: 'gecko setae van der Waals adhesion Autumn 2000 2002'
  },
  {
    id: 'gyroid-butterfly-color',
    title: { zh: '蝴蝶鱗片的旋面結構色', en: 'Gyroid Structural Color' },
    sci: 'Callophrys rubi · Minimal surface',
    field: { zh: '生物光子學', en: 'Biophotonics' },
    tag: 'geometry',
    body: {
      zh: '綠灰蝶鮮豔的羽色並非來自綠色色素，而是鱗片內幾丁質折疊出的三維極小曲面「旋面」（gyroid）光子晶體，只選擇性反射特定波長的可見光。奈米幾何能比容易褪色的染料持久數十年。',
      en: 'The emerald sheen of the green hairstreak butterfly uses no green pigment; its wing scales fold chitin into a 3D gyroid minimal surface that reflects green wavelengths via interference. Structure outlasts chemical dye.'
    },
    note: {
      zh: '孔雀羽毛、甲蟲鞘翅亦採多層膜或光子晶體，改變微間距即可調變顏色而不必合成新分子。',
      en: 'Peacock feathers and jewel beetles similarly tune spacing rather than synthesizing distinct pigments.'
    },
    query: 'green hairstreak butterfly gyroid structural color chitin'
  },
  {
    id: 'diatom-silica-trusses',
    title: { zh: '矽藻的微米桁架殼體', en: 'Diatom Silica Truss Shells' },
    sci: 'Bacillariophyceae · Frustule',
    field: { zh: '生醫材料', en: 'Biomaterials' },
    tag: 'geometry',
    body: {
      zh: '單細胞矽藻在室溫海水中利用溶解矽酸組裝多孔六角與肋狀矽質外殼，在極低密度下獲得驚人的抗壓強度以抵禦掠食者壓碎，同時讓光線與養分通透。空心桁架以最少質量換取高剛性。',
      en: 'Single-celled diatoms precipitate porous, ribbed silica frustules at ocean temperatures, achieving remarkable crushing resistance per unit mass while passing light and nutrients. Hollow trusses maximize stiffness per gram.'
    },
    note: {
      zh: '人類工業製作同等玻璃微結構需高溫熔融，而矽藻靠蛋白質模板在室溫常壓下自組裝。',
      en: 'Assembled under ambient temperature and pressure using specialized peptides (silaffins).'
    },
    query: 'diatom frustule mechanical strength silica truss biomimicry'
  },
  {
    id: 'spider-orb-web-tension',
    title: { zh: '圓網的張力與黏絲分工', en: 'Orb-Web Radial & Spiral Split' },
    sci: 'Araneus diadematus · Dragline silk',
    field: { zh: '材料結構', en: 'Structural Materials' },
    tag: 'geometry',
    body: {
      zh: '結網蜘蛛將兩種絲嚴格分工：高強度不黏的「放射絲」承受撞擊與預張力，具彈性的「捕獲螺旋絲」則塗覆黏珠負責耗能緩衝。把承重結構與捕捉機能解耦，單線斷裂也不會讓整張網塌陷。',
      en: 'Orb-weaving spiders separate roles: stiff, dry radial threads hold global tension and dissipate impact, while stretchy spiral silk holds sticky capture droplets. Decoupling load paths keeps the web functional after tears.'
    },
    note: {
      zh: '單一蜘蛛可分泌高達六至七種各具力學特性的絲蛋白，視用途精準切換。',
      en: 'Orb weavers synthesize up to seven specialized silk proteins tailored to distinct mechanical roles.'
    },
    query: 'spider orb web radial capture spiral silk mechanical role'
  },
  {
    id: 'pinecone-double-spirals',
    title: { zh: '松果雙向螺旋密排', en: 'Pinecone Parastichy Spirals' },
    sci: 'Pinus · Parastichies',
    field: { zh: '離散幾何', en: 'Discrete Geometry' },
    tag: 'geometry',
    body: {
      zh: '數松果順時針與逆時針的鱗片螺旋線，幾乎總落在相鄰的斐波那契數對（如 8 與 13）。這套幾何並非裝飾，而是有限面積下將同類元件壓到最緊密且不互相擠壓歪斜的穩態解。',
      en: 'Count clockwise and counterclockwise scale spirals on a pinecone and you usually get consecutive Fibonacci numbers such as 8 and 13. That pairing is the packing equilibrium for adding uniform units onto a growing cone.'
    },
    note: {
      zh: '部分植物或變異植株偶爾會出現盧卡斯數列（Lucas numbers: 2, 1, 3, 4, 7, 11...），同樣源於局部排斥角度收斂。',
      en: 'Rare specimens settle on Lucas numbers (e.g., 7 and 11), arising from the same local repulsive packing mechanics.'
    },
    query: 'pinecone parastichy spirals Fibonacci Lucas numbers'
  },
  {
    id: 'tree-buttress-tension-wood',
    title: { zh: '熱帶樹板根與反應木', en: 'Buttress Roots & Stress Growth' },
    sci: 'Adaptive wood deposition',
    field: { zh: '結構力學', en: 'Structural Mechanics' },
    tag: 'geometry',
    body: {
      zh: '淺土熱帶巨木不在地下深挖，而在承受風力拉扯的樹基長出薄片狀板根，同時樹木遵循「等應力生長」，只在受力最高處加厚木質部。把資源集中補在應力集中點，而非整根平均加粗。',
      en: 'In shallow rainforest soils, giant trees grow thin buttress flanges along tensile windward sides, laying extra wood strictly where mechanical stress peaks. Reinforce hotspots instead of overbuilding the entire frame.'
    },
    note: {
      zh: 'Claus Mattheck 提出「統一應力公理」（axiom of uniform stress）描述樹木與骨骼的應力適應重塑。',
      en: 'Described by Claus Mattheck’s axiom of uniform stress in both wood growth and Wolff’s law in bone.'
    },
    query: 'tree buttress roots axiom of uniform stress Claus Mattheck'
  },
  {
    id: 'overlapping-armor-scales',
    title: { zh: '疊瓦鱗甲的剛柔並濟', en: 'Overlapping Flexible Armor' },
    sci: 'Manis · Elasmoid fish scales',
    field: { zh: '仿生力學', en: 'Biomimetic Mechanics' },
    tag: 'geometry',
    body: {
      zh: '魚鱗與穿山甲角質鱗片採部分重疊排列：局部受垂直穿刺時，相鄰鱗片彼此頂緊分散衝擊；軀幹彎曲時又能彼此滑動維持柔軟度。模組化疊合打破了「堅硬就不能活動」的兩難。',
      en: 'Fish and pangolin scales overlap like roof tiles: a sharp vertical load locks adjacent plates to distribute force, yet the sheets slide freely during bending. Modular overlap trades rigid shells for flexible armor.'
    },
    note: {
      zh: '幾何重疊比例決定防禦剛度與轉彎靈活度的最佳平衡點。',
      en: 'Overlap ratio directly tunes the trade-off between puncture stiffness and body curvature.'
    },
    query: 'pangolin fish overlapping scales flexible armor mechanics'
  },
  {
    id: 'catenary-vs-catenary-shells',
    title: { zh: '蛋殼雙曲拱的極薄承重', en: 'Double-Curvature Eggshell Arch' },
    sci: 'Prolate spheroid shell',
    field: { zh: '殼體力學', en: 'Shell Mechanics' },
    tag: 'geometry',
    body: {
      zh: '鳥蛋殼厚往往不到半毫米，但兩端均勻受壓時能承受遠超自身重量的負荷。秘密在於雙重正曲率把局部垂直壓力轉化成沿著殼面均勻分布的壓應力，避免脆弱的彎折力矩。',
      en: 'A bird’s eggshell under half a millimeter thick resists surprising end-to-end compression because positive double curvature converts point loads into in-plane membrane forces rather than destructive bending.'
    },
    note: {
      zh: '與薄殼建築穹頂的原理相同；側向集中撞擊或內部雛鳥啄殼時則易沿局部裂紋張開。',
      en: 'Same physics as thin-shell domes; conversely, concentrated internal tensile pecks let chicks break free easily.'
    },
    query: 'eggshell double curvature compressive strength thin shell mechanics'
  },

  // === 3. Low-Energy Strategies (15) ===
  {
    id: 'kleibers-law-scaling',
    title: { zh: '克萊伯代謝 3/4 次方律', en: 'Kleiber’s 3/4 Power Law' },
    sci: 'B ∝ M^3/4',
    field: { zh: '異速生長', en: 'Allometric Scaling' },
    tag: 'energy',
    body: {
      zh: '體重放大一萬倍的動物，基礎代謝耗能並不是一萬倍，而是約一千倍（M 的 3/4 次方）。大型物種每克組織反而更省電，受制於分形循環系統向三維體積分配能量的幾何阻力。',
      en: 'An animal 10,000 times heavier does not burn 10,000 times more energy—roughly 1,000 times more (M^3/4). Larger bodies run more thriftily per gram as branching distribution networks scale across volume.'
    },
    note: {
      zh: 'Max Kleiber (1932)；West, Brown & Enquist (1997) 提出分形管網理論解釋 3/4，學界仍持續討論不同物種在 2/3 至 3/4 間的細微差異。',
      en: 'Max Kleiber (1932); WBE fractal model (1997) derives 3/4, though empirical slopes across taxa debate 2/3 versus 3/4.'
    },
    query: 'Kleiber law 3/4 scaling metabolic rate West Brown Enquist'
  },
  {
    id: 'albatross-dynamic-soaring',
    title: { zh: '信天翁動態滑翔', en: 'Albatross Dynamic Soaring' },
    sci: 'Diomedea exulans',
    field: { zh: '空氣動力學', en: 'Aerodynamics' },
    tag: 'energy',
    body: {
      zh: '漂泊信天翁橫越數千公里海面幾乎不拍翅膀，而是利用貼近浪面風速慢、高空風速快的垂直風切變，重複逆風爬升借動能、順風俯衝賺速度。高手不與逆風對抗，而是從速度差裡抽能量。',
      en: 'Wandering albatrosses cross vast oceans almost without flapping by cycling between slow air near wave troughs and brisk winds aloft. Rather than fighting headwinds, they harvest energy directly from wind shear.'
    },
    note: {
      zh: '翼展可達 3.5 公尺並配有肩部鎖定肌腱，滑翔時幾乎無須消耗額外胸肌力氣。',
      en: 'Their shoulder-lock tendon lets 3.5 m wings stay braced horizontally with minimal muscular effort.'
    },
    query: 'wandering albatross dynamic soaring wind shear Richardson'
  },
  {
    id: 'penguin-huddling-wave',
    title: { zh: '帝王企鵝熱對流輪替', en: 'Emperor Penguin Huddle Waves' },
    sci: 'Aptenodytes forsteri',
    field: { zh: '熱生態學', en: 'Thermal Ecology' },
    tag: 'energy',
    body: {
      zh: '南極嚴冬零下四十度的狂風中，數千隻帝王企鵝密擠成團以減少曝風體表面積，每隔約一分鐘全體微幅推進一波，讓最外層受凍個體逐步輪換進入核心回溫。公平輪替能大幅降低整群的平均耗熱。',
      en: 'In Antarctic blizzards, thousands of emperor penguins pack tightly to slash exposed surface area, rippling forward every minute so outer chilled birds cycle smoothly inward. Slow convective rotation keeps everyone alive on limited fat.'
    },
    note: {
      zh: 'Zitterbart et al., PLoS ONE (2011) 縮時攝影證實微幅移動呈現類似交通壅塞波的集體脈動。',
      en: 'Zitterbart et al., PLoS ONE (2011) recorded coordinated density waves moving slowly through breeding huddles.'
    },
    query: 'emperor penguin huddle traveling wave Zitterbart 2011'
  },
  {
    id: 'kangaroo-elastic-recoil',
    title: { zh: '袋鼠肌腱彈性回能', en: 'Kangaroo Tendon Recoil' },
    sci: 'Macropus rufus · Strain energy',
    field: { zh: '運動生物力學', en: 'Locomotion Mechanics' },
    tag: 'energy',
    body: {
      zh: '紅袋鼠越跳越快時，每單位距離的耗氧量卻幾乎不再上升；秘訣在於粗長的阿基里斯腱像彈簧般在落地時吸收動能、離地時回彈釋放超過九成應變能。用被動彈性元件吸收震盪，比主動反覆加速省力得多。',
      en: 'As red kangaroos hop faster, their energy cost per stride stays strikingly flat. Long Achilles tendons store impact kinetic energy and recoil passively, freeing muscles from repeatedly re-accelerating body mass.'
    },
    note: {
      zh: 'Dawson & Taylor, Nature (1973) 首度實測證實袋鼠高速跳躍的耗氧高原現象。',
      en: 'First measured by Dawson & Taylor, Nature (1973), demonstrating decoupled speed versus metabolic rate.'
    },
    query: 'kangaroo hopping tendon elastic energy Dawson Taylor 1973'
  },
  {
    id: 'hummingbird-nightly-torpor',
    title: { zh: '蜂鳥夜間低代謝休眠', en: 'Hummingbird Nightly Torpor' },
    sci: 'Trochilidae · Daily torpor',
    field: { zh: '代謝調控', en: 'Metabolic Regulation' },
    tag: 'energy',
    body: {
      zh: '蜂鳥白天懸停耗能驚人，體重僅數克難以儲存大量脂肪；一入夜便將體溫與心率大幅調降進入數小時休眠（torpor），瞬間省下高達八九成能量。沒有餘裕的系統會優先壓低待機基線。',
      en: 'Tiny hummingbirds carry almost no fat reserve to survive cold nights, so they drop body temperature and heart rate into nightly torpor, cutting idle energy use dramatically. When margins are thin, cut baseline idling first.'
    },
    note: {
      zh: '部分高山安第斯蜂鳥夜間體溫可降至接近環境溫度約 3–10°C，黎明再顫抖快速回溫。',
      en: 'Andean species can drop core temperature below 10°C overnight and rewarm via shivering before dawn.'
    },
    query: 'hummingbird nightly torpor metabolic savings body temperature'
  },
  {
    id: 'shark-riblets-drag-reduction',
    title: { zh: '鯊魚盾鱗微溝槽減阻', en: 'Shark Dermal Riblets' },
    sci: 'Placoid scales · Riblets',
    field: { zh: '流體界面', en: 'Fluid Interfaces' },
    tag: 'energy',
    body: {
      zh: '鯊魚皮膚覆滿順水流排列的細微V型溝槽盾鱗，將緊貼體表的湍流渦旋抬升並約束其橫向擴散，藉此降低表面摩擦阻力。巧妙的表面微紋理比單純打磨成絕對光滑更能控住亂流。',
      en: 'Sharkskin bears tiny grooved denticles aligned with the flow that pin small vortices off the valley floor and damp cross-stream turbulence. Tailored micro-texture can outperform mirror smoothness in turbulent flow.'
    },
    note: {
      zh: '此減阻微溝槽（riblet）已應用於風電葉片、航空蒙皮薄膜與競速船體實驗。',
      en: 'Inspired riblet surface films tested on aircraft skins, wind turbines, and ship hulls.'
    },
    query: 'shark skin dermal denticles riblets drag reduction turbulence'
  },
  {
    id: 'owl-silent-flight-feathers',
    title: { zh: '貓頭鷹鋸齒羽緣消音', en: 'Owl Silent-Flight Feathers' },
    sci: 'Tyto alba · Serrated leading edge',
    field: { zh: '氣動聲學', en: 'Aeroacoustics' },
    tag: 'energy',
    body: {
      zh: '貓頭鷹初級飛羽前緣帶梳狀鋸齒、後緣呈流蘇狀、羽面覆絨毛，將原本撞擊產生強噪聲的大尺度渦流撕碎為易快速耗散的微渦。把干擾訊號分散成低能量高頻雜訊，遠比硬吸音更輕巧。',
      en: 'Owl wings combine leading-edge combs, soft upper down, and fringed trailing edges to break loud coherent eddies into tiny, rapidly fading micro-turbulence. Scattering large disturbances into fine ones silences motion lightly.'
    },
    note: {
      zh: '工程界常參考貓頭鷹前緣鋸齒設計低噪音風扇葉片與風力渦輪機。',
      en: 'Informs serrated trailing and leading edges on low-noise cooling fans and wind turbine blades.'
    },
    query: 'owl silent flight serrated feather leading edge aeroacoustics'
  },
  {
    id: 'godwit-organ-downsizing',
    title: { zh: '斑尾塍鷸起飛前縮減內臟', en: 'Pre-Migration Organ Shrinking' },
    sci: 'Limosa lapponica baueri',
    field: { zh: '極端生理', en: 'Extreme Physiology' },
    tag: 'energy',
    body: {
      zh: '斑尾塍鷸連續飛行逾一萬一千公里不落地進食前，會主動萎縮消化道與肝腎等途中閒置的器官以卸除死重，並把重量撥給胸肌與脂肪，落地後再重新長回。長途載具懂得把用不到的模組留在岸上。',
      en: 'Before flying over 11,000 km nonstop across the Pacific, bar-tailed godwits shrink idle gut, liver, and kidney tissue to shed dead weight while bulking fat and flight muscle, regrowing them after landing. Drop unused payload.'
    },
    note: {
      zh: 'Piersma & Gill (1998) 解剖對比與後續衛星追蹤確認其驚人跨太平洋不落地紀錄。',
      en: 'Documented by Piersma & Gill (1998) alongside satellite tracking of nonstop Alaska-to-New Zealand flights.'
    },
    query: 'bar-tailed godwit gut shrinking nonstop migration Piersma Gill'
  },
  {
    id: 'camel-nasal-heat-recovery',
    title: { zh: '駱駝鼻甲逆流回收水氣', en: 'Camel Nasal Moisture Recovery' },
    sci: 'Camelus dromedarius · Counter-current',
    field: { zh: '熱質交換', en: 'Heat & Mass Exchange' },
    tag: 'energy',
    body: {
      zh: '駱駝鼻腔內擁有多層摺疊的海綿狀鼻甲骨：吸氣時乾熱空氣蒸發鼻黏膜水分使管壁降溫，吐氣時體內暖濕氣流接觸冰涼管壁便凝結回水氣並吸收熱量。利用雙向同一通道的溫度差，就能打造零動力回收器。',
      en: 'Folded nasal turbinates cool during dry inhalation via evaporation; on exhalation, warm humid breath passes back over the chilled surface, condensing moisture and salvaging water passively. Reusing one chamber recovers waste.'
    },
    note: {
      zh: '駱駝夜間呼氣時可回收約六至七成原本會流失的水氣，類似工業熱回收交換器（regenerator）。',
      en: 'Recovers roughly 60–70% of exhaled water vapor at night, mirroring industrial regenerative heat exchangers.'
    },
    query: 'camel nasal turbinates countercurrent water recovery Schmidt-Nielsen'
  },
  {
    id: 'whale-flipper-tubercles',
    title: { zh: '座頭鯨胸鰭結節延遲失速', en: 'Whale Flipper Tubercle Lift' },
    sci: 'Megaptera novaeangliae',
    field: { zh: '水動力學', en: 'Hydrodynamics' },
    tag: 'energy',
    body: {
      zh: '座頭鯨長達數公尺的胸鰭前緣並不平滑，而長滿起伏結節；轉彎急攻角時，這些突起能將流體導成成對漩渦貼附鰭面，延後失速並維持升力。刻意加入不規則擾動反而能拓寬穩定工作區間。',
      en: 'Bumps along a humpback whale’s flipper leading edge channel water into orderly vortices that hug the wing at steep angles of attack, delaying stall during tight turns. Deliberate ripples widen the stable envelope.'
    },
    note: {
      zh: 'Fish & Battle (1995) 與後續風洞實驗（Miklosovic et al. 2004）驗證結節前緣提升最大升力並緩和失速。',
      en: 'Miklosovic et al. (2004) showed scalloped leading edges delay stall and raise post-stall lift in wind tunnels.'
    },
    query: 'humpback whale flipper tubercles stall delay Miklosovic 2004'
  },
  {
    id: 'kingfisher-wave-entry-beak',
    title: { zh: '翠鳥喙型漸進破水', en: 'Kingfisher Wave-Entry Beak' },
    sci: 'Alcedo atthis',
    field: { zh: '界面流力', en: 'Interface Hydrodynamics' },
    tag: 'energy',
    body: {
      zh: '翠鳥由空氣高速俯衝扎入密度高近八百倍的水中，其楔形長喙橫截面積由尖端平滑漸增，讓水體沿著側邊緩緩推開而不產生劇烈壓力波或水花。跨介質轉換時，平滑的阻抗過渡可消弭衝擊損耗。',
      en: 'Plunging from air into water ~800 times denser, the kingfisher’s wedge-shaped beak expands smoothly in cross-section so water parts quietly without a loud pressure shock. Gradual impedance matching tames boundary transitions.'
    },
    note: {
      zh: '工程師仲津英治以此啟發日本 500 系新幹線車頭設計，顯著降低進出隧道的音爆與耗能。',
      en: 'Inspired engineer Eiji Nakatsu’s redesign of the Shinkansen 500 Series nose cone to quiet tunnel sonic booms.'
    },
    query: 'kingfisher beak Shinkansen 500 series Eiji Nakatsu drag'
  },
  {
    id: 'desert-beetle-fog-harvest',
    title: { zh: '沙漠甲蟲親疏水集霧', en: 'Fog-Harvesting Beetle Shell' },
    sci: 'Stenocara gracilipes',
    field: { zh: '表面化學', en: 'Surface Chemistry' },
    tag: 'energy',
    body: {
      zh: '納米比沙漠甲蟲背殼交錯分布著「親水微凸點」與「疏水蠟質凹谷」：微霧在親水點凝結成珠，長大至重力克服毛細力後便順疏水坡滑入口中。混搭對立的界面特性，無須幫浦即可完成定向收集。',
      en: 'Namib Desert beetles pair hydrophilic bumps with waxy hydrophobic troughs across their backs; mist beads up on the bumps until gravity rolls droplets cleanly down slick channels. Contrasting surface states harvest water passively.'
    },
    note: {
      zh: 'Parker & Lawrence, Nature (2001) 報導；後續研究補充其背殼幾何與迎風姿勢亦關鍵協助集水。',
      en: 'Parker & Lawrence, Nature (2001); later studies note posture and micro-geometry act together with wettability.'
    },
    query: 'Namib desert beetle Stenocara fog harvesting Parker Lawrence'
  },
  {
    id: 'lotus-effect-self-cleaning',
    title: { zh: '蓮葉效應微奈米自潔', en: 'Lotus Superhydrophobic Self-Clean' },
    sci: 'Nelumbo nucifera',
    field: { zh: '表面物理', en: 'Surface Physics' },
    tag: 'energy',
    body: {
      zh: '蓮葉表皮覆蓋微米級乳突與奈米蠟晶，將水滴接觸角撐大超過 150° 使其僅踩在空氣墊上；水珠滾落時順便黏走附著力更弱的塵埃。把表面改造成讓污垢「抓不牢」，比不斷花力氣清洗更省事。',
      en: 'Micro-bumps dusted with wax nanocrystals trap air beneath raindrops on lotus leaves, leaving dirt far less contact area than water has. Designing surfaces where grime cannot grip beats constant scrubbing.'
    },
    note: {
      zh: 'Barthlott & Neinhuis (1997) 正式界定蓮葉效應（Cassie-Baxter 潤濕態）。',
      en: 'Characterized by Barthlott & Neinhuis (1997) via the Cassie–Baxter non-wetting state.'
    },
    query: 'lotus effect superhydrophobic Barthlott Neinhuis Cassie Baxter'
  },
  {
    id: 'polar-bear-thermal-coat',
    title: { zh: '北極熊中空毛髮鎖溫', en: 'Polar Bear Hollow-Core Insulation' },
    sci: 'Ursus maritimus',
    field: { zh: '熱傳導', en: 'Heat Transfer' },
    tag: 'energy',
    body: {
      zh: '北極熊毛髮其實透明中空不含白素，依靠管壁散射可見光呈白色，並把靜止空氣鎖入微管減少熱對流與紅外線輻射散失，其下黑皮膚則協助吸收穿透光線。停滯的空氣層是最輕量的絕熱盾牌。',
      en: 'Polar bear hairs are clear hollow tubes lacking white pigment; scattering makes them look white while trapped air slashes convective and radiative heat loss above heat-absorbing dark skin. Still air is ultra-light insulation.'
    },
    note: {
      zh: '破除迷思：北極熊毛並非像光纖一樣把光直線導進皮膚，而是透過多重散射與中空隔熱（Koon 1998）。',
      en: 'Myth check: hairs act primarily as scatterers and thermal insulators rather than lossless optical fibers (Koon 1998).'
    },
    query: 'polar bear hollow hair thermal insulation not fiber optic Koon 1998'
  },
  {
    id: 'hydrothermal-chemosynthesis',
    title: { zh: '深海熱泉化學合成', en: 'Vent Chemosynthesis' },
    sci: 'Riftia pachyptila · H₂S oxidation',
    field: { zh: '極端生態', en: 'Extreme Ecology' },
    tag: 'energy',
    body: {
      zh: '陽光完全無法抵達的兩千公尺深海，巨型管蟲捨棄腸胃，靠體內共生菌氧化熱泉湧出的硫化氫取得能量來固碳。當主流資源（光）完全歸零，跳脫既定能源賽道才能開啟全新生態位。',
      en: 'Far below sunlight at deep-sea vents, giant tube worms lack mouths or guts, farming symbiotic bacteria that oxidize hydrogen sulfide to fix carbon. When the dominant energy input vanishes, switching substrates unlocks new niches.'
    },
    note: {
      zh: '1977 年加拉巴哥裂谷熱泉發現，徹底改寫「地球一切食物鏈皆依賴光合作用」的舊認知。',
      en: 'Discovered in 1977 at the Galápagos Rift, overturning the belief that all ecosystems rely solely on sunlight.'
    },
    query: 'hydrothermal vent chemosynthesis Riftia pachyptila 1977'
  },

  // === 4. Collective & Emergence (15) ===
  {
    id: 'starling-murmuration-topological',
    title: { zh: '椋鳥群聚的七鄰居法則', en: 'Starling Topological Neighbors' },
    sci: 'Sturnus vulgaris · Scale-free correlation',
    field: { zh: '集體動力學', en: 'Collective Dynamics' },
    tag: 'collective',
    body: {
      zh: '數千隻歐亞八哥瞬間轉折而不相撞，關鍵不在盯著固定半徑距離，而是每人只追蹤距離最近的 6 至 7 位鄰居。拓撲鄰居數規則讓群體無論稀密都不會斷裂散群，也不會被資訊過載拖慢。',
      en: 'In sweeping starling murmurations, each bird tracks roughly its 6–7 nearest neighbors by rank rather than a fixed metric distance. Topological coupling keeps flocks cohesive whether tightly compressed or widely spread.'
    },
    note: {
      zh: 'Ballerini et al., PNAS (2008) 透過三維高速攝影重建真實鳥群互動證實拓撲距離勝於歐氏距離。',
      en: 'Ballerini et al., PNAS (2008) showed topological interaction outperforms fixed-radius rules in real flocks.'
    },
    query: 'starling murmuration topological interaction Ballerini 2008 PNAS'
  },
  {
    id: 'honeybee-quorum-house-hunting',
    title: { zh: '蜜蜂分蜂的法定人數決策', en: 'Honeybee Quorum House-Hunting' },
    sci: 'Apis mellifera · Quorum sensing',
    field: { zh: '群體決策', en: 'Collective Decision' },
    tag: 'collective',
    body: {
      zh: '分蜂前偵察蜂分別探索多個候選樹洞並各自回巢遊說，但不必等到 100% 一致，只要某洞口聚集的偵察蜂越過法定人數門檻便啟動搬遷。用「夠多共識」取代「全員同意」，兼顧正確率與決策時效。',
      en: 'Scout bees advertise competing nest cavities in parallel, yet the swarm moves once visitors at one cavity cross a quorum threshold rather than waiting for unanimity. Quorum voting balances speed with accuracy.'
    },
    note: {
      zh: 'Thomas Seeley《Honeybee Democracy》（2010）詳述偵察蜂交叉抑制訊號如何防止卡死在兩個相當選項間。',
      en: 'Detailed by Thomas Seeley; cross-inhibition stop signals also help break ties between equally good sites.'
    },
    query: 'honeybee democracy quorum sensing Seeley cross-inhibition'
  },
  {
    id: 'firefly-synchronous-flashing',
    title: { zh: '螢火蟲耦合同步閃爍', en: 'Synchronous Firefly Oscillators' },
    sci: 'Pteroptyx malaccae · Kuramoto model',
    field: { zh: '非線性動力', en: 'Nonlinear Dynamics' },
    tag: 'collective',
    body: {
      zh: '東南亞河岸數千隻螢火蟲原本各閃各的，僅靠「看見鄰居閃光時微幅撥快自己體內計時器」，數分鐘後便自發匯聚為整片樹林齊明齊暗。無須指揮棒，弱耦合的相位調整就能生出宏觀節律。',
      en: 'Gathering fireflies start out flashing at random yet lock into unison within minutes simply by nudging their internal timer forward when neighbors flash. Weak local phase nudges create forest-wide rhythm with no conductor.'
    },
    note: {
      zh: '數學原型即藏本模型（Kuramoto model），也用於解釋心臟節律點細胞與電網同步。',
      en: 'Captured by the Kuramoto model of coupled oscillators, also relevant to cardiac pacemaker cells and power grids.'
    },
    query: 'firefly synchronous flashing Kuramoto coupled oscillators'
  },
  {
    id: 'locust-phase-transition',
    title: { zh: '蝗蟲群聚的密度相變', en: 'Locust Density Phase Switch' },
    sci: 'Schistocerca gregaria · Serotonin',
    field: { zh: '臨界相變', en: 'Phase Transitions' },
    tag: 'collective',
    body: {
      zh: '沙漠蝗蟲原本害羞獨居，但當後腿持續遭受同類觸碰而越過閾值，體內血清素會在數小時內急升，觸發體色、食性與集體行軍模式的劇烈轉變。連續累積的小輸入越過臨界點後會誘發質變。',
      en: 'Normally solitary locusts flip into swarming gregarious mode within hours once repeated hind-leg contact spikes serotonin levels. Continuous small crowding cues cross a tipping point into a qualitatively different state.'
    },
    note: {
      zh: 'Anstey et al., Science (2009) 證實血清素上升對蝗蟲由獨居轉向群居具關鍵因果作用。',
      en: 'Anstey et al., Science (2009) identified serotonin surge as necessary and sufficient for behavioral gregarization.'
    },
    query: 'desert locust serotonin gregarious phase transition Anstey 2009'
  },
  {
    id: 'army-ant-living-bridges',
    title: { zh: '行軍蟻活體橋樑的成本門檻', en: 'Army Ant Living Bridges' },
    sci: 'Eciton burchellii',
    field: { zh: '自組裝系統', en: 'Self-Assembly' },
    tag: 'collective',
    body: {
      zh: '行軍蟻跨裂隙時會用自身鉤爪搭起活體捷徑橋樑；當橋上踩踏的工蟻越多它就維持越久，一旦車流縮減或橋面拉太長導致「參與造橋的犧牲」大於「縮短距離的總省時」，橋樑便自動解體。',
      en: 'Army ants link bodies into living shortcuts across gaps, anchoring as long as traffic holds them there and dissolving if spanning wider ties up more workers than the shortcut saves. Local traffic sets the cost-benefit cutoff.'
    },
    note: {
      zh: 'Reid et al., PNAS (2015) 實測證實活體橋停止加寬的時機精準受限於「少掉的搬運人力成本」。',
      en: 'Reid et al., PNAS (2015) showed bridges stop widening when worker lock-up cost outweighs travel savings.'
    },
    query: 'army ant living bridge cost benefit Reid 2015 PNAS'
  },
  {
    id: 'dictyostelium-camp-waves',
    title: { zh: '細胞黏菌的危機聚合波', en: 'Starvation-Triggered Aggregation' },
    sci: 'Dictyostelium discoideum · cAMP',
    field: { zh: '湧現協作', en: 'Emergent Cooperation' },
    tag: 'collective',
    body: {
      zh: '盤基網柄菌平常各自為政，一遇斷糧便釋放環腺苷酸（cAMP）螺旋波呼喚數萬單細胞聚合成會蠕動的「蛞蝓體」，並犧牲約兩成細胞硬化成柄，只為把八成孢子送向高處隨風傳播。',
      en: 'Free-living Dictyostelium amoebae remain solo in plenty, but starvation triggers spiral cAMP pulses that unite tens of thousands into a migrating slug; ~20% sacrifice themselves as a stalk to lift 80% as spores.'
    },
    note: {
      zh: '這是理解單細胞如何演化出多細胞分化、分工與演替利他行為的經典模式生物。',
      en: 'A classic model for the evolutionary transition from solitary cells to cooperative multicellularity.'
    },
    query: 'Dictyostelium discoideum cAMP spiral waves aggregation'
  },
  {
    id: 'fish-school-lateral-line',
    title: { zh: '魚群側線流體感測', en: 'Lateral-Line School Sensing' },
    sci: 'Hydrodynamic drafting',
    field: { zh: '群體流力', en: 'Collective Hydrodynamics' },
    tag: 'collective',
    body: {
      zh: '魚群即使在混濁暗水裡也能整齊急轉，除了視覺之外還仰賴側線毛細胞偵測鄰居尾鰭撥出的微小水壓差，同時錯開站位於渦流空隙借力游動。低耗能的群體感測常常藏在運動本身留下的尾流裡。',
      en: 'Even in murky water, schooling fish stay coordinated by sensing neighboring pressure ripples with their lateral lines, tucking into vortices behind companions to cut tail-beat energy. Motion carries free coordination signals.'
    },
    note: {
      zh: '研究顯示魚群在高速游動時，後方個體的尾拍頻率明顯低於領游魚隻。',
      en: 'Trailing fish beat their tails less often than solo swimmers, harvesting vortex energy from neighbors.'
    },
    query: 'fish school lateral line hydrodynamic vortex energy saving'
  },
  {
    id: 'leafcutter-ant-fungus-farm',
    title: { zh: '切葉蟻分工與真菌農業', en: 'Leafcutter Caste Agriculture' },
    sci: 'Atta cephalotes · Leucoagaricus',
    field: { zh: '超有機體', en: 'Superorganism' },
    tag: 'collective',
    body: {
      zh: '切葉蟻並不直接吃葉子，而是將切割運送的葉碎餵給地下真菌園，再依體型分派搬葉工、微小照護工、清垃圾工與兵蟻，甚至體表養著放線菌當天然抗生素抑制雜菌。複雜農業需要嚴格隔離廢棄物與產區。',
      en: 'Leafcutter ants do not eat leaves—they feed them to subterranean fungal gardens using size-matched castes for cutting, tending, defense, and waste hauling, aided by antibiotic-producing bacteria on their shells. Quarantine scales farming.'
    },
    note: {
      zh: '垃圾搬運蟻與真菌照護蟻長期分流隔離，降低病原污染真菌園的風險（Hart & Ratnieks 2001）。',
      en: 'Strict waste-worker isolation reduces pathogen transmission back into the fungal crop (Hart & Ratnieks 2001).'
    },
    query: 'leafcutter ant Atta fungal garden division of labor waste'
  },
  {
    id: 'termite-mound-tidal-breathing',
    title: { zh: '白蟻丘的風壓潮汐換氣', en: 'Termite Mound Wind Ventilation' },
    sci: 'Macrotermes michaelseni',
    field: { zh: '仿生建築', en: 'Biomimetic Architecture' },
    tag: 'collective',
    body: {
      zh: '非洲大白蟻丘沒有空調馬達，卻能透過多孔外壁與內部垂直隧道捕捉陣風與日夜溫差，讓巢內二氧化碳排出、氧氣灌入並穩定濕度。建築殼體本身若善用環境波動，便能變成無動力肺臟。',
      en: 'African Macrotermes mounds regulate oxygen, carbon dioxide, and humidity without fans by letting shifting daytime winds and diurnal temperature swings drive rhythmic airflow through porous walls and wide chimneys. Structures can breathe passively.'
    },
    note: {
      zh: '迷思澄清：實測（Turner 2001；King et al. 2015）顯示白蟻丘並非單靠恆定溫差「熱煙囪效應」，而是仰賴日間溫差翻轉與外牆風壓脈動實現潮汐式換氣。',
      en: 'Nuance: field measurements (Turner 2001; King et al. 2015) show diurnal thermal reversals and wind turbulence drive tidal breathing rather than a constant chimney draft.'
    },
    query: 'Macrotermes termite mound ventilation King 2015 PNAS Turner'
  },
  {
    id: 'argentine-ant-supercolony',
    title: { zh: '阿根廷蟻氣味辨識與規模', en: 'Chemical Kinship & Scale' },
    sci: 'Linepithema humile · Cuticular hydrocarbons',
    field: { zh: '社會演化', en: 'Social Evolution' },
    tag: 'collective',
    body: {
      zh: '阿根廷蟻入侵歐洲與北美時因遺傳瓶頸導致表皮碳氫化合物氣味高度相似，原本該互鬥的群落停止內耗轉而結成橫跨數百公里的超級群落。減少無謂的內部摩擦能釋放巨大的向外擴張能。',
      en: 'After introduction bottlenecks flattened variation in their scent markers, introduced Argentine ants stopped fighting neighboring colonies and fused into sprawling supercolonies. Lowering internal friction frees resources for expansion.'
    },
    note: {
      zh: '過度單一化雖加速早期擴張，但也使整個超級群落面對單一特定病原時可能同步脆弱。',
      en: 'Homogeneity boosts early scale but raises systemic vulnerability to uniform parasites or shocks.'
    },
    query: 'Argentine ant supercolony cuticular hydrocarbons genetic bottleneck'
  },
  {
    id: 'crow-causal-tool-making',
    title: { zh: '新喀里多尼亞烏鴉製具', en: 'Corvid Tool Manufacture' },
    sci: 'Corvus moneduloides',
    field: { zh: '比較認知', en: 'Comparative Cognition' },
    tag: 'collective',
    body: {
      zh: '新喀里多尼亞烏鴉會將露兜樹葉剪成階梯狀鉤具，且能在群體內跨代保留偏好款式，顯示非靈長類腦容量雖小仍可演化出累積型工具文化。聰明常來自緊湊的試錯記憶與模組組合，而非體積堆料。',
      en: 'New Caledonian crows craft stepped hooked tools from pandanus leaves and preserve distinct regional shapes across generations. Cumulative tool use relies on compact causal learning and cultural copying, not massive brain volume alone.'
    },
    note: {
      zh: 'Hunt & Gray, Proc. R. Soc. B (2003) 比較不同島域鉤具造型，提出累積技術演化的證據。',
      en: 'Hunt & Gray (2003) documented geographically structured pandanus tool designs consistent with cumulative culture.'
    },
    query: 'New Caledonian crow pandanus tools cumulative culture Hunt Gray'
  },
  {
    id: 'naked-mole-rat-eusocial',
    title: { zh: '裸鼴鼠的極端群居耐受', en: 'Subterranean Cooperative Colony' },
    sci: 'Heterocephalus glaber',
    field: { zh: '社會生物學', en: 'Sociobiology' },
    tag: 'collective',
    body: {
      zh: '裸鼴鼠是少數高度真社會性哺乳動物，住在地底缺氧、食物分散的隧道網中；透過緊密分派掘土與育幼工作並互相擠暖降代謝，群體得以在單打獨鬥幾乎必死的地方繁衍超過三十年壽命。',
      en: 'Living in oxygen-poor tunnels with patchy tubers, naked mole-rats split digging and brood care like insects while huddling to stabilize temperature. Extreme cooperation opens harsh niches lethal to solitary mammals.'
    },
    note: {
      zh: '裸鼴鼠在極低氧時能短暫切換至類似植物的果糖無氧代謝維持大腦存活（Park et al., Science 2017）。',
      en: 'They can briefly switch to fructose-driven glycolysis during near-anoxia (Park et al., Science 2017).'
    },
    query: 'naked mole-rat eusocial hypoxia fructose Park 2017 Science'
  },
  {
    id: 'sardine-bait-ball-confusion',
    title: { zh: '沙丁魚球的混淆防禦效應', en: 'Bait-Ball Confusion Effect' },
    sci: 'Sardinops sagax · Dilution effect',
    field: { zh: '反掠食策略', en: 'Anti-Predator Strategy' },
    tag: 'collective',
    body: {
      zh: '單獨離群的魚極易遭鎖定，緊聚翻滾的銀色魚球則透過大量相似移動目標干擾掠食者的視覺追蹤（混淆效應），並降低個體被選中機率（稀釋效應）。高同步同質有時是一種反鎖定盾牌。',
      en: 'A lone fish is easy to track, while a twisting silver ball of thousands overwhelms a predator’s targeting bandwidth (confusion) and lowers each fish’s odds of capture (dilution). Synchronized uniformity buys survival time.'
    },
    note: {
      zh: '代價是極端擁擠也引來鯨魚或鰹鳥等群體圍捕專家，顯示任何單一防禦策略都存在反制生態位。',
      en: 'The trade-off: extreme clustering attracts bubble-net whales and coordinated predators built to exploit density.'
    },
    query: 'fish school confusion effect dilution effect predation'
  },
  {
    id: 'prairie-dog-alarm-grammar',
    title: { zh: '土撥鼠警報的資訊壓縮', en: 'Compressed Alarm Signaling' },
    sci: 'Cynomys gunnisoni',
    field: { zh: '動物通訊', en: 'Animal Communication' },
    tag: 'collective',
    body: {
      zh: '岡氏土撥鼠面對老鷹、郊狼或人類會發出頻率結構不同的短促叫聲，編碼掠食者體型、移動速度甚至色塊差異，讓全群瞬間決定要撲進洞口還是原地抬頭警戒。高頻危機中，精準分類的短訊號勝過冗長描寫。',
      en: 'Gunnison’s prairie dogs vary acoustic pitch and tempo in brief alarm barks to encode predator type, speed, and general appearance, triggering matching escape postures. Under threat, compact discriminative signals beat lengthy alerts.'
    },
    note: {
      zh: 'Slobodchikoff 等人記錄了其警報叫聲對掠食者類型與行進特徵的穩定聲學區別。',
      en: 'Acoustic analyses by Slobodchikoff et al. found systematic call features linked to predator category and approach.'
    },
    query: 'Gunnison prairie dog alarm calls predator classification Slobodchikoff'
  },
  {
    id: 'cleaner-wrasse-reputation',
    title: { zh: '隆頭魚清潔站的聲譽市場', en: 'Reef Cleaner Reputation Market' },
    sci: 'Labroides dimidiatus',
    field: { zh: '合作博弈', en: 'Cooperative Game Theory' },
    tag: 'collective',
    body: {
      zh: '藍紋裂唇魚靠幫大魚吃寄生蟲維生，但偷啃營養更佳的體表黏液很誘人。只要旁邊有排隊觀望的新客戶，清潔魚就明顯更守規矩以免嚇跑生意；公開可見度會自發抑制短期欺騙誘因。',
      en: 'Cleaner wrasse prefer tasty host mucus over parasites, yet they restrain cheating whenever bystander clients watch from the queue. Transparent observation shifts optimal behavior toward long-term cooperation.'
    },
    note: {
      zh: 'Bshary & Grutter, Nature (2006) 以實驗確認「觀眾效應」（image scoring）維持珊瑚礁合作秩序。',
      en: 'Bshary & Grutter, Nature (2006) demonstrated image-scoring reputation checks cheating on coral reefs.'
    },
    query: 'cleaner wrasse reputation image scoring Bshary Grutter 2006'
  }
,

  // === 5. Ecology & Cascades (15) ===
  {
    id: 'yellowstone-wolves-rivers',
    title: { zh: '黃石狼群與河道級聯', en: 'Yellowstone Trophic Cascade' },
    sci: 'Canis lupus · Trophic cascade',
    field: { zh: '生態系統動力', en: 'Ecosystem Dynamics' },
    tag: 'ecology',
    body: {
      zh: '1995 年狼群重返黃石公園後，馬鹿改變覓食行為與停留地點，部分河岸柳樹與白楊得以恢復並穩固土岸、吸引河狸重返築壩。高階掠食者的微調能沿食物鏈向下放大，間接改變地貌與水文。',
      en: 'After wolves returned to Yellowstone in 1995, elk shifted browsing patterns and portions of riparian willows and aspens recovered, helping stabilize banks and support beaver dams. Top-level shifts can ripple down into hydrology.'
    },
    note: {
      zh: '科學補充：近年長期對照研究（如 Hobbs et al., 2024）指出「狼群獨立重塑整條河道」過於簡化，實際恢復仰賴狼群、河狸、美洲獅、氣候與人類獵捕的複合作用。',
      en: 'Caveat: long-term studies (e.g., Hobbs et al., 2024) emphasize willow and river changes were not caused by wolves alone, but by wolves interacting with beavers, bears, elk, and climate.'
    },
    query: 'Yellowstone wolves trophic cascade riparian Hobbs 2024 Ripple Beschta'
  },
  {
    id: 'sea-otter-kelp-forest',
    title: { zh: '海獺—海膽—巨藻關鍵鎖', en: 'Sea Otter Keystone Loop' },
    sci: 'Enhydra lutris · Keystone species',
    field: { zh: '海洋保護', en: 'Marine Conservation' },
    tag: 'ecology',
    body: {
      zh: '海獺雖然生物總量不大，但只要牠們消失，海膽便無節制啃光巨藻林，整片立體棲地瞬間退化成貧瘠的海膽荒原。某些低體量節點實質掌握著整個系統的穩定閥門。',
      en: 'Sea otters make up little total biomass, yet their removal unleashes sea urchins that clear towering kelp forests into barren plains. Low-mass regulators often hold disproportionate leverage over whole ecosystems.'
    },
    note: {
      zh: 'Estes & Palmisano, Science (1974) 比較有獺與無獺阿留申群島確立關鍵物種級聯典範。',
      en: 'Estes & Palmisano, Science (1974) contrasted otter-present and otter-absent Aleutian islands.'
    },
    query: 'sea otter kelp forest sea urchin keystone species Estes 1974'
  },
  {
    id: 'beaver-ecosystem-engineer',
    title: { zh: '河狸築壩的蓄水緩衝', en: 'Beaver Hydrological Buffering' },
    sci: 'Castor canadensis · Ecosystem engineer',
    field: { zh: '景觀生態學', en: 'Landscape Ecology' },
    tag: 'ecology',
    body: {
      zh: '河狸築起透水枝條水壩減緩溪流速度，將暴雨洪峰攤平為寬廣濕地、補注地下水並在旱季持續釋水，甚至在野火蔓燒時形成防火綠帶。放慢流速能把毀滅性脈衝轉化為可儲存的資產。',
      en: 'Leaky beaver dams slow rushing streams into broad wetlands that flatten flood peaks, recharge groundwater, sustain dry-season flow, and resist wildfires. Slowing a disruptive surge turns peak stress into stored buffer.'
    },
    note: {
      zh: '衛星影像顯示北美野火季中河狸濕地周邊植群含水量顯著高於鄰近乾旱坡地。',
      en: 'Fairfax & Whittle (2020) documented markedly greener vegetation and wildfire refugia around beaver complexes.'
    },
    query: 'beaver dam wetland wildfire refugia Fairfax Whittle 2020'
  },
  {
    id: 'whale-pump-ocean-iron',
    title: { zh: '鯨泵效應的垂直施肥', en: 'The Oceanic Whale Pump' },
    sci: 'Physeter macrocephalus · Iron cycling',
    field: { zh: '生物地球化學', en: 'Biogeochemistry' },
    tag: 'ecology',
    body: {
      zh: '大型鯨類潛入深海覓食後浮上表層呼吸並排出富含鐵與氮的糞羽，將原本沉淪海底的關鍵營養重新拉回陽光層，滋養浮游植物與魚苗。打破重力沉降的垂直回送，是維持表層生產力的隱形幫浦。',
      en: 'Whales feed at depth and release iron- and nitrogen-rich plumes near the sunlit surface, lifting scarce nutrients back against gravity to fuel phytoplankton blooms. Vertical recycling keeps upper layers productive.'
    },
    note: {
      zh: 'Roman & McCarthy (2010) 提出「鯨泵」（whale pump）概念；實際全球固碳佔比仍屬生態學持續校準議題。',
      en: 'Coined by Roman & McCarthy (2010); net global carbon magnitude remains actively refined across ocean basins.'
    },
    query: 'whale pump nutrient cycling iron Roman McCarthy 2010'
  },
  {
    id: 'salmon-marine-forest-link',
    title: { zh: '鮭魚逆流的跨界輸送', en: 'Salmon Marine-to-Forest Flux' },
    sci: 'Oncorhynchus · Marine-derived nutrients',
    field: { zh: '跨生態系連結', en: 'Cross-Ecosystem Flux' },
    tag: 'ecology',
    body: {
      zh: '太平洋鮭魚在海洋累積豐富氮與磷，逆流回溯森林溪流產卵死亡，經熊與鷹帶入岸林後直接滋養兩岸巨杉。打通高儲量與低儲量區域間的單向運輸，能突破單一陸域的養分瓶頸。',
      en: 'Pacific salmon gather nitrogen and phosphorus at sea and swim upstream to spawn and die, while bears and eagles haul carcasses inland to fertilize ancient conifers. One-way links subsidize nutrient-starved domains.'
    },
    note: {
      zh: '穩定同位素（δ¹⁵N）追蹤證實鮭魚溪畔樹木年輪與昆蟲體內含有顯著比例的海洋來源氮。',
      en: 'Stable isotope (δ¹⁵N) tracing links marine-derived nitrogen directly into riparian spruce rings and foliage.'
    },
    query: 'salmon marine-derived nutrients forest δ15N Helfield Naiman'
  },
  {
    id: 'fig-wasp-obligate-mutualism',
    title: { zh: '榕樹與榕小蜂專一互利', en: 'Fig–Wasp Co-Dependency' },
    sci: 'Ficus · Agaoniidae',
    field: { zh: '共同演化', en: 'Coevolution' },
    tag: 'ecology',
    body: {
      zh: '多數榕樹的隱頭果只讓特定種類的榕小蜂鑽入授粉與產卵，雙方演化出極端專一的長期契約，甚至榕樹會主動落掉只產卵不帶花粉的小蜂所在果實以懲罰搭便車者。專一合作靠「可執行的懲罰」穩固。',
      en: 'Most fig species open their enclosed flowers solely to a partner wasp that pollinates while laying eggs; figs abort unpollinated fruits where wasps freeload. Strict mutualism survives only with credible sanction against cheating.'
    },
    note: {
      zh: '此對稱共生延續數千萬年，並藉錯季結果成為熱帶雨林許多鳥獸荒年時的救命糧倉。',
      en: 'Roughly 750+ Ficus species stagger fruiting year-round, acting as keystone food reserves in tropical forests.'
    },
    query: 'fig wasp obligate mutualism sanctioning Jander Herre'
  },
  {
    id: 'mangrove-wave-attenuation',
    title: { zh: '紅樹林的多層消波緩衝', en: 'Mangrove Flexible Wave Buffer' },
    sci: 'Rhizophora · Drag dissipation',
    field: { zh: '海岸防禦', en: 'Coastal Resilience' },
    tag: 'ecology',
    body: {
      zh: '硬式混凝土海堤將海浪動能反射或集中沖刷堤腳，紅樹林錯綜富有彈性的支柱根則在數十公尺縱深內透過無數微摩擦把浪能逐步消散並攔下泥沙墊高海岸。分級消能比剛性硬擋更耐極端風暴。',
      en: 'Rigid seawalls reflect surge energy violently at one line, whereas dense flexible mangrove prop roots bleed wave energy gradually across tens of meters while trapping sediment. Distributed damping outlasts brittle walls.'
    },
    note: {
      zh: '實測顯示寬度約百公尺的完整紅樹林帶可顯著衰減常態風浪與中小尺度暴潮波高（Mazda et al. 1997）。',
      en: 'Field studies show healthy mangrove belts markedly attenuate wind waves and storm surges while self-repairing.'
    },
    query: 'mangrove prop roots wave attenuation coastal defense Mazda'
  },
  {
    id: 'parrotfish-reef-grazing',
    title: { zh: '鸚鵡魚啃食抑藻維平衡', en: 'Parrotfish Algal Grazing' },
    sci: 'Scaridae · Coral reef balance',
    field: { zh: '珊瑚礁生態', en: 'Reef Ecology' },
    tag: 'ecology',
    body: {
      zh: '若大型草食魚遭過度捕撈，生長迅速的海藻會在數月內覆蓋並窒息珊瑚幼體；鸚鵡魚持續刮食藻類、咬下碳酸鈣珊瑚石再排成白沙，讓慢速但長壽的珊瑚保有落地生根的空地。穩態需要有人定期清理雜訊。',
      en: 'Without herbivorous fish, fast-growing macroalgae rapidly smother slow coral recruits. Parrotfish continually graze reefs clear and excrete coral sand, preserving open substrate for long-lived builders to settle.'
    },
    note: {
      zh: '一尾大型隆頭鸚鵡魚一年可產出數百公斤細白珊瑚沙，維繫熱帶海島沙灘補給。',
      en: 'Large parrotfish species produce substantial carbonate sediment, shaping both reef ecology and island beaches.'
    },
    query: 'parrotfish grazing coral reef macroalgae resilience Mumby'
  },
  {
    id: 'serotiny-fire-regeneration',
    title: { zh: '松果遲開的災後搶灘', en: 'Fire-Triggered Seed Release' },
    sci: 'Pinus contorta · Serotiny',
    field: { zh: '干擾生態學', en: 'Disturbance Ecology' },
    tag: 'ecology',
    body: {
      zh: '扭葉松部分松果以樹脂緊緊封死，數十年掛在樹上不落地；唯獨經歷森林大火高溫融解樹脂後才齊刷刷開裂，趁灰燼肥沃且毫無遮陰時播種搶佔先機。把週期性災難直接寫進啟動條件裡。',
      en: 'Lodgepole pines seal many cones in resin that holds seeds locked for decades until wildfire melts the seal, showering open ash-rich soil free of shade. Mature strategies wire recurring shocks directly into their trigger.'
    },
    note: {
      zh: '同一片林分通常同時保留「火後開裂」與「常態開裂」兩種松果比例，避免火期過長或過短導致滅絕。',
      en: 'Populations typically mix serotinous and regular cones to hedge against unpredictable fire intervals.'
    },
    query: 'lodgepole pine serotiny wildfire regeneration ecology'
  },
  {
    id: 'elephant-savanna-engineers',
    title: { zh: '非洲象維持稀樹草原鑲嵌', en: 'Elephant Savanna Mosaic' },
    sci: 'Loxodonta africana',
    field: { zh: '生物多樣性', en: 'Biodiversity' },
    tag: 'ecology',
    body: {
      zh: '非洲象推倒部分樹木阻止草原演替為密林、挖掘旱季水坑並把大型硬果種子遠播數十公里。適度的局部破壞不斷重開光照與空地，反而讓草原同時容納草食與林緣物種，推高整體多樣性。',
      en: 'African elephants topple scattered trees, dig dry-season water holes, and disperse large seeds tens of kilometers. Moderate localized disturbance prevents monotonous canopy closure and keeps habitats diverse.'
    },
    note: {
      zh: '呼應生態學「中度干擾假說」（Intermediate Disturbance Hypothesis）的實地表現。',
      en: 'Echoes the Intermediate Disturbance Hypothesis—neither stasis nor constant devastation maximizes diversity.'
    },
    query: 'African elephant savanna ecosystem engineer seed dispersal'
  },
  {
    id: 'vulture-scavenging-hygiene',
    title: { zh: '禿鷲清腐與疫病阻斷', en: 'Vulture Disease Dampening' },
    sci: 'Gyps · Obligate scavenger',
    field: { zh: '生態服務', en: 'Ecosystem Services' },
    tag: 'ecology',
    body: {
      zh: '禿鷲強酸胃液可殺滅炭疽菌與狂犬病相關病原，幾小時內將腐肉清除殆盡。1990 年代印度禿鷲因獸藥中毒驟減九成後，腐肉養活了大量野狗並導致狂犬病風險飆升。看不見的清理工往往是系統免疫線。',
      en: 'Vultures destroy deadly pathogens with ultra-acidic stomachs and strip carcasses within hours. When veterinary diclofenac crashed India’s vultures in the 1990s, feral dog numbers and rabies burdens surged. Hidden cleanup prevents cascades.'
    },
    note: {
      zh: 'Markandya et al. (2008) 與 Frank & Sudarshan (2024) 定量評估了印度禿鷲崩潰對公共衛生的龐大成本。',
      en: 'Documented by Markandya et al. (2008) and Frank & Sudarshan (2024) measuring mortality costs after vulture collapse.'
    },
    query: 'India vulture collapse diclofenac rabies Frank Sudarshan 2024'
  },
  {
    id: 'dung-beetle-nutrient-burial',
    title: { zh: '糞金龜翻土與寄生蟲斷鏈', en: 'Dung Beetle Soil Recycling' },
    sci: 'Scarabaeidae',
    field: { zh: '土壤生態', en: 'Soil Ecology' },
    tag: 'ecology',
    body: {
      zh: '澳洲引進牛群初期，本土甲蟲無法處理濕軟牛糞導致牧場被糞餅覆蓋且蒼蠅暴增；引入非洲糞金龜將糞便迅速埋入地下後，既截斷蠅蛆繁殖鏈、降低甲烷揮發又替土壤疏氣施肥。精準補上缺口的分解者勝過化學噴灑。',
      en: 'Native Australian beetles could not bury wet cattle dung until African dung beetles were introduced, rapidly burying waste to curb flies, aerate soil, and recycle nitrogen. Filling missing decomposition links beats reactive spraying.'
    },
    note: {
      zh: '澳洲聯邦科學與工業研究組織（CSIRO）自 1960 年代起成功導入數十種糞金龜，成為生物修復經典案。',
      en: 'CSIRO’s decades-long dung beetle program remains a landmark example of ecological gap restoration.'
    },
    query: 'Australian dung beetle introduction CSIRO cattle pasture'
  },
  {
    id: 'nurse-logs-regeneration',
    title: { zh: '倒木育苗與跨代接力', en: 'Nurse-Log Succession' },
    sci: 'Picea sitchensis · Coarse woody debris',
    field: { zh: '林業生態', en: 'Forest Ecology' },
    tag: 'ecology',
    body: {
      zh: '溫帶雨林倒下的腐木表面覆滿苔蘚、保持濕潤並遠離地面草本競爭與病原，成為新一代鐵杉與雲杉最理想的育苗床，讓筆直巨木整排長在已化為泥土的祖先軀幹上。退場資源是下一代的起跑墊。',
      en: 'Fallen trunks in temperate rainforests stay moist, mossy, and elevated above competing herbs, sheltering spruce and hemlock seedlings that grow in neat colonnades over their rotting predecessor. Retired structure launches the next cohort.'
    },
    note: {
      zh: '森林管理若過度「清光所有倒木」，會切斷兩棲類棲地、碳儲存與天然更新苗床。',
      en: 'Removing all coarse woody debris strips forests of moisture buffers, microhabitats, and regeneration beds.'
    },
    query: 'nurse log forest regeneration coarse woody debris temperate rainforest'
  },
  {
    id: 'wolf-raven-symbiosis',
    title: { zh: '狼與渡鴉的偵察共享', en: 'Wolf–Raven Foraging Alliance' },
    sci: 'Canis lupus · Corvus corax',
    field: { zh: '跨物種合作', en: 'Interspecies Mutualism' },
    tag: 'ecology',
    body: {
      zh: '渡鴉具備高空偵察優勢卻撕不開冷凍厚皮，狼群擅長捕獵與開腸卻受限地面視野；渡鴉常會呼喚狼群前往屍體所在，待狼群享用後再撿拾殘肉。讓各自最廉價的能力互補，比單方補齊短板更划算。',
      en: 'Ravens hold aerial search reach yet cannot tear tough frozen hides, while wolves tear open carcasses with limited ground sight; ravens call wolves to food and dine afterward. Pairing asymmetric strengths avoids building every tool twice.'
    },
    note: {
      zh: 'Bernd Heinrich《Ravens in Winter》長期野外觀察證實渡鴉會主動引領狼群並跟隨狼蹤。',
      en: 'Classic field observations by Bernd Heinrich documented ravens cueing wolves and tracking wolf kills.'
    },
    query: 'raven wolf foraging association Bernd Heinrich winter'
  },
  {
    id: 'oxpecker-tick-tradeoff',
    title: { zh: '共生關係的邊界漂移', en: 'Mutualism–Parasitism Continuum' },
    sci: 'Buphagus · Conditional mutualism',
    field: { zh: '關係動力', en: 'Interaction Dynamics' },
    tag: 'ecology',
    body: {
      zh: '牛椋鳥會替犀牛吃掉寄生壁蝨並充當警報哨兵，但在沒有壁蝨時牠們也會啄開宿主傷口吸食鮮血。自然界幾乎沒有永恆不變的純粹互利；當誘因條件漂移，合作者與寄生者往往只隔一條薄線。',
      en: 'Oxpeckers pick ticks from rhinos and warn of danger, yet when ticks run scarce they keep wounds open to drink blood. In nature, mutualism is rarely permanent; shifting incentives blur cooperation and exploitation.'
    },
    note: {
      zh: 'Plotz & Linklater (2020) 證實紅嘴牛椋鳥警報叫聲確實幫助黑犀牛避開人類偷獵者，同時維持其傷口覓食代價。',
      en: 'Plotz & Linklater (2020) confirmed oxpecker warning calls help black rhinos evade humans even while wound-feeding persists.'
    },
    query: 'oxpecker black rhino warning call mutualism parasitism Plotz 2020'
  },

  // === 6. Evolution & Game Theory (15) ===
  {
    id: 'red-queen-hypothesis',
    title: { zh: '紅皇后共同演化賽跑', en: 'Red Queen Arms Race' },
    sci: 'Leigh Van Valen (1973)',
    field: { zh: '演化論', en: 'Evolutionary Theory' },
    tag: 'evolution',
    body: {
      zh: '宿主不斷改寫免疫鎖，寄生蟲不斷換新萬能鑰匙，雙方即使持續劇烈突變，相對勝率卻可能長期原地踏步。在活的競爭環境裡，「維持現狀」本身就必須仰賴持續適應與重塑。',
      en: 'Hosts keep shuffling immune locks while parasites keep evolving fresh keys, leaving relative fitness flat despite relentless change. In coevolving landscapes, continuous adaptation is required just to hold your ground.'
    },
    note: {
      zh: 'Van Valen (1973) 取名自《愛麗絲鏡中奇遇》名句；有性生殖之所以保留下來，「對抗快速演化的寄生蟲」是主流解釋之一。',
      en: 'Named by Leigh Van Valen (1973); evading fast-evolving parasites helps explain the persistence of sexual reproduction.'
    },
    query: 'Red Queen hypothesis Van Valen 1973 host parasite sexual reproduction'
  },
  {
    id: 'fishers-sex-ratio',
    title: { zh: '費雪 1:1 性別比均衡', en: 'Fisher’s 1:1 Sex-Ratio Principle' },
    sci: 'Ronald Fisher (1930) · ESS',
    field: { zh: '演化博弈論', en: 'Evolutionary Game Theory' },
    tag: 'evolution',
    body: {
      zh: '只要族群中某一性別稀缺，生下該性別的父母就享有更高的平均孫代數量，自然選擇便自動把比例拉回 1:1。不需要整體協調或種族藍圖，稀缺度本身的回報溢價會自發消弭失衡。',
      en: 'Whenever one sex becomes rarer, parents producing that sex leave more grandchildren on average, nudging the ratio back toward 1:1. Scarcity-driven payoffs restore equilibrium automatically with zero central planner.'
    },
    note: {
      zh: '前提假設兩性育兒投入成本相等；若兩性成本不均，投資總額才會趨近相等而非數量。',
      en: 'Assumes equal parental investment per offspring; strictly, total reproductive investment equilibrates 1:1.'
    },
    query: 'Fisher principle sex ratio 1:1 evolutionary game theory'
  },
  {
    id: 'zahavi-handicap-principle',
    title: { zh: '代價高昂的誠實訊號', en: 'Costly Signaling Equilibrium' },
    sci: 'Pavo cristatus · Handicap principle',
    field: { zh: '訊號理論', en: 'Signaling Theory' },
    tag: 'evolution',
    body: {
      zh: '公孔雀拖著笨重又顯眼的長尾羽更容易遇敵，正因為造假成本極高、弱者負擔不起，這項累贅反而成為體質強健的可信憑證。只有存在真實不可偽造的代價，訊號才不會被廉價空話淹沒。',
      en: 'A peacock’s heavy tail handicaps flight and invites predators, which is precisely why low-condition rivals cannot fake it easily. Signals stay trustworthy only when counterfeiting carries real, differential cost.'
    },
    note: {
      zh: 'Amotz Zahavi (1975) 提出、Alan Grafen (1990) 數學建模；現代研究補充其為「條件依賴性成本差異」而非單純浪費越貴越好。',
      en: 'Zahavi (1975) & Grafen (1990); modern theory stresses differential cost across signalers rather than pure waste.'
    },
    query: 'Zahavi handicap principle Grafen costly signaling peacock'
  },
  {
    id: 'aposematism-mullerian-mimicry',
    title: { zh: '穆勒擬態的共享警告牌', en: 'Müllerian Shared Warnings' },
    sci: 'Heliconius · Aposematism',
    field: { zh: '防禦演化', en: 'Defensive Evolution' },
    tag: 'evolution',
    body: {
      zh: '兩種各自有毒的蝴蝶若演化出幾乎一樣的黑橘警示條紋，就能共用「掠食者只需誤吃一隻便學乖」的試錯成本。當同陣營面對同一敵手時，統一標準識別碼遠比各自標新立異更安全。',
      en: 'Two genuinely toxic butterfly species sharing identical bold wing patterns split the cost of teaching predators to stay away. Among allies facing the same hazard, a shared warning standard beats bespoke branding.'
    },
    note: {
      zh: '與無毒者偽裝成有毒者的「貝氏擬態」（Batesian mimicry）不同，穆勒擬態屬真強者互利。',
      en: 'Distinct from Batesian mimicry, where harmless mimics free-ride on a toxic model’s reputation.'
    },
    query: 'Mullerian mimicry Heliconius butterflies Batesian comparison'
  },
  {
    id: 'newt-snake-ttx-arms-race',
    title: { zh: '蠑螈河豚毒與蛇的抗性', en: 'Toxin–Resistance Trade-Off' },
    sci: 'Taricha granulosa · Thamnophis sirtalis',
    field: { zh: '分子演化', en: 'Molecular Evolution' },
    tag: 'evolution',
    body: {
      zh: '粗皮漬螈演化出足以毒殺數十人的河豚毒素，束帶蛇則透過離子通道基因點突變獲得抗毒能力；但抗性越高蛇的爬行速度往往越慢。每份極端專武背後，都掛著不可忽視的性能折舊帳單。',
      en: 'Rough-skinned newts carry lethal tetrodotoxin while garter snakes evolve sodium-channel resistance—yet highly resistant snakes pay a cost in slower crawl speed. Every extreme defense drags a hidden performance tax.'
    },
    note: {
      zh: 'Brodie & Brodie 多年跨區追蹤確認各地區毒量與抗性呈地理鑲嵌共演化（geographic mosaic）。',
      en: 'Mapped across Oregon and California by Brodie & Brodie, illustrating a geographic mosaic of coevolution.'
    },
    query: 'rough-skinned newt garter snake TTX trade-off speed Brodie'
  },
  {
    id: 'convergent-camera-eye',
    title: { zh: '章魚與脊椎動物的眼部趨同', en: 'Convergent Camera Eyes' },
    sci: 'Octopus vulgaris · Convergent evolution',
    field: { zh: '演化發育', en: 'Evo-Devo' },
    tag: 'evolution',
    body: {
      zh: '章魚與人類在五億多年前分道揚鑣，卻各自獨立演化出水晶體、虹膜與視網膜組成的相機式眼睛；甚至章魚視神經從後方接入，反而沒有人類眼睛的盲點。物理定律會逼出少數跨物種重覆的優良解。',
      en: 'Octopuses and humans diverged over 500 million years ago yet independently evolved lens-and-retina camera eyes; cephalopods even wired nerves behind the retina, avoiding our blind spot. Physics funnels evolution toward few good optima.'
    },
    note: {
      zh: '兩者雖共用古老的 Pax6 調控基因，但解剖起源與光受體朝向完全相反。',
      en: 'Both recruit ancient Pax6 regulators, yet retina polarity evolved in opposite orientations.'
    },
    query: 'convergent evolution camera eye octopus vertebrate blind spot'
  },
  {
    id: 'exaptation-spandrels',
    title: { zh: '舊模組改裝的擴適演化', en: 'Exaptation & Module Reuse' },
    sci: 'Gould & Vrba (1982)',
    field: { zh: '演化創新', en: 'Evolutionary Innovation' },
    tag: 'evolution',
    body: {
      zh: '鳥類最早演化出羽毛是為了保溫或展示，而非為了飛行；哺乳動物中耳三塊聽小骨更源自爬蟲類下顎關節。演化很少從空白圖紙打造全新零件，而是不斷把既有模組轉用到全新情境。',
      en: 'Feathers evolved for insulation and display long before flight, and mammalian middle-ear bones were repurposed from ancestral jaw joints. Nature seldom designs from scratch; breakthroughs repurpose existing parts.'
    },
    note: {
      zh: '此機制稱為「擴適」（exaptation），由 Stephen Jay Gould 與 Elisabeth Vrba (1982) 定名。',
      en: 'Coined “exaptation” by Gould & Vrba (1982), capturing functional shifts of pre-existing structures.'
    },
    query: 'exaptation Gould Vrba feathers mammalian middle ear'
  },
  {
    id: 'hamiltons-rule-kin',
    title: { zh: '漢彌頓親緣利他公式', en: 'Hamilton’s Kin Selection Rule' },
    sci: 'rB > C',
    field: { zh: '社會演化', en: 'Social Evolution' },
    tag: 'evolution',
    body: {
      zh: '當個體承擔的代價（C）小於受益者獲得的好處（B）乘上雙方親緣係數（r）時，犧牲自己的基因反而更容易流傳。看似感性的利他行為，底層常遵循冷靜清晰的邊際收益帳本。',
      en: 'An altruistic act spreads genetically when relatedness times benefit exceeds personal cost (rB > C). Apparent self-sacrifice across colonies often obeys a sharp underlying accounting of shared copy survival.'
    },
    note: {
      zh: 'W. D. Hamilton (1964) 提出廣義適應度（inclusive fitness），解釋工蜂絕育助養姊妹的行為。',
      en: 'Formulated by W. D. Hamilton (1964) to clarify inclusive fitness in eusocial insects and cooperative breeders.'
    },
    query: 'Hamilton rule rB>C kin selection inclusive fitness 1964'
  },
  {
    id: 'vampire-bat-reciprocity',
    title: { zh: '吸血蝠的長期互惠帳本', en: 'Vampire Bat Reciprocity' },
    sci: 'Desmodus rotundus',
    field: { zh: '行為博弈', en: 'Behavioral Game Theory' },
    tag: 'evolution',
    body: {
      zh: '吸血蝠若連續兩三晚空腹就會餓死；覓食成功者會反芻鮮血分給曾幫助過自己的同伴，而且採「小額測試、逐步擴大信任」的策略建立跨非親緣長期互助網。隨機饑荒中，分散風險的互惠保險勝過單打獨鬥。',
      en: 'Common vampire bats starve after only two or three missed meals, so fed bats regurgitate blood to partners with a history of sharing—ramping trust slowly from grooming to food. Pooling volatile luck buffers survival.'
    },
    note: {
      zh: 'Wilkinson (1984) 首度野外記錄；Carter & Wilkinson (2013–2020) 證實非親緣互惠與長期記憶「由小到大」建立信任。',
      en: 'Wilkinson (1984) and Carter et al. (2020) showed non-kin bats escalate cooperation gradually from low-cost grooming.'
    },
    query: 'vampire bat food sharing reciprocity Carter Wilkinson 2020'
  },
  {
    id: 'antagonistic-pleiotropy',
    title: { zh: '拮抗多效性的跨期取捨', en: 'Antagonistic Pleiotropy Trade-Off' },
    sci: 'George C. Williams (1957)',
    field: { zh: '衰老演化', en: 'Evolution of Aging' },
    tag: 'evolution',
    body: {
      zh: '一個基因若能在年輕繁殖期提高存活或生育力，即使它在老年引發心血管硬化或細胞衰老，天擇仍會傾向保留它。短期高回報往往內嵌著長期維護債，演化優先給當下結帳。',
      en: 'A gene that boosts early-life vigor or reproduction is favored even if it accelerates frailty decades later. High short-term upside frequently embeds deferred maintenance debt because early payoff weighs heavier.'
    },
    note: {
      zh: '由 George C. Williams (1957) 提出，是解釋生物體為何無法演化出永生架構的重要理論之一。',
      en: 'Proposed by George C. Williams (1957) as a primary evolutionary explanation for senescence.'
    },
    query: 'antagonistic pleiotropy George Williams 1957 aging evolution'
  },
  {
    id: 'character-displacement',
    title: { zh: '達爾文雀的生態錯位', en: 'Character Displacement' },
    sci: 'Geospiza fortis · Niche partitioning',
    field: { zh: '物種形成', en: 'Speciation' },
    tag: 'evolution',
    body: {
      zh: '當兩種喙形相近的雀鳥單獨棲息不同島嶼時彼此食性重疊；一旦同處一島遭遇乾旱搶糧，雙方會在短短數代內朝更小或更大的喙形兩極分化。在正面碰撞裡拉開差異，往往比硬拚更能共同活下來。',
      en: 'Two finch species overlap in beak size on separate islands, yet when droughts force direct competition on the same island their beaks diverge rapidly in opposite directions. Differentiating avoids mutually costly head-on rivalry.'
    },
    note: {
      zh: 'Peter & Rosemary Grant (2006) 在達夫妮主島實地觀測旱災如何於短短 22 年內驅動明確喙形分化。',
      en: 'Measured directly in real time by Peter & Rosemary Grant (2006, Science) on Daphne Major.'
    },
    query: 'Darwin finches character displacement Grant 2006 Science'
  },
  {
    id: 'fosters-island-rule',
    title: { zh: '島嶼侏儒與巨型化法則', en: 'Island Size Scaling Rule' },
    sci: 'Foster’s rule · Insular dwarfism',
    field: { zh: '生物地理學', en: 'Biogeography' },
    tag: 'evolution',
    body: {
      zh: '隔離島嶼上資源受限卻缺乏大型天敵時，原本龐大的動物常演化縮小（省糧），原本微小的動物反而放大（少了捕食壓制且搶佔空位）。邊界規模改變時，系統的最佳尺寸常向中間帶收斂。',
      en: 'On predator-poor, resource-tight islands, large mammals often shrink to cut energy demand while tiny species enlarge into vacated niches. Shrinking the arena shifts optimal scale inward from both extremes.'
    },
    note: {
      zh: '如地中海侏儒象與滅絕的佛羅勒斯人相關討論；學界指出此趨勢受生態位、氣候與遷入時機共同影響而非鐵律。',
      en: 'Classic cases include dwarf elephants and giant rats; empirical meta-analyses treat it as a broad tendency, not strict law.'
    },
    query: 'Foster rule island dwarfism gigantism Benitez-Lopez 2021'
  },
  {
    id: 'neutral-theory-kimura',
    title: { zh: '分子演化的中性漂變庫', en: 'Neutral Evolution Buffer' },
    sci: 'Motoo Kimura (1968)',
    field: { zh: '族群遺傳學', en: 'Population Genetics' },
    tag: 'evolution',
    body: {
      zh: '絕大多數被保留下來的 DNA 變異並非當下最強勝者，而是對生存毫無好壞影響的中性突變，靠隨機漂變默默累積。這座「當下無用」的多樣性倉庫，常在環境劇變時成為意外解鎖新能力的起跳板。',
      en: 'Most fixed molecular mutations are neither better nor worse under current conditions, accumulating silently via genetic drift. That seemingly idle variation becomes raw material when environments abruptly change.'
    },
    note: {
      zh: '木村資生於 1968 年提出，並未否定天擇，而是補足了分子層級中隨機性佔據的主導尺度。',
      en: 'Kimura (1968) complemented Darwinian selection by showing drift dominates neutral sequence change.'
    },
    query: 'Motoo Kimura neutral theory molecular evolution 1968'
  },
  {
    id: 'baldwin-effect-learning',
    title: { zh: '學習引導演化的鮑德溫效應', en: 'Baldwin Effect Plasticity' },
    sci: 'James Mark Baldwin (1896)',
    field: { zh: '適應演化', en: 'Adaptive Evolution' },
    tag: 'evolution',
    body: {
      zh: '後天學習無法直接改寫基因，卻能先讓個體在險峻環境中撐過篩選，替整個族群爭取數千世代的緩衝時間，直到某次隨機突變剛好把這套技巧固化成廉價的先天本能。柔軟的暫時解法能為硬體演進買時間。',
      en: 'Learned behavior cannot rewrite DNA directly, yet flexible learning keeps individuals alive across a harsh frontier long enough for evolution to hardwire cheaper genetic shortcuts. Soft adaptation buys time for hard innovation.'
    },
    note: {
      zh: '亦啟發了現代演化計算結合區域搜尋（memetic algorithms）與機器學習中的元學習。',
      en: 'Echoed in memetic algorithms combining local search with evolutionary optimization.'
    },
    query: 'Baldwin effect phenotypic plasticity evolution learning'
  },
  {
    id: 'punctuated-equilibrium',
    title: { zh: '間斷平衡的長穩短躍', en: 'Punctuated Equilibrium Pace' },
    sci: 'Eldredge & Gould (1972)',
    field: { zh: '古生物學', en: 'Paleobiology' },
    tag: 'evolution',
    body: {
      zh: '化石紀錄顯示許多物種並非每百萬年均速微調，而是在數百萬年穩定態之後，於邊緣隔離小族群裡短時間劇烈躍變再向外擴散。複雜系統多數時間處於局部穩態，轉型常在邊緣小規模快速發生。',
      en: 'Many fossil lineages show long stretches of morphological stasis interrupted by brief bursts of change, often inside small isolated fringe populations. Big shifts frequently hatch in small pockets at the edge.'
    },
    note: {
      zh: '學界將其視為演化速率分布的補充描述，不排斥漸進演化（gradualism）並存。',
      en: 'Complements gradualism as part of a spectrum of evolutionary tempos across clades.'
    },
    query: 'punctuated equilibrium Eldredge Gould 1972 stasis speciation'
  },

  // === 7. Resilience & Fault Tolerance (15) ===
  {
    id: 'tardigrade-cryptobiosis',
    title: { zh: '水熊蟲玻璃態暫停鍵', en: 'Tardigrade Glassy Dormancy' },
    sci: 'Ramazzottius varieornatus · Anhydrobiosis',
    field: { zh: '極端韌性', en: 'Extreme Resilience' },
    tag: 'resilience',
    body: {
      zh: '極度缺水時，水熊蟲主動排空體內水分，分泌無序蛋白形成類似玻璃的固體基質鎖住細胞結構，代謝降至近乎歸零並撐過高低溫與真空，待遇水再恢復。面對無法抵抗的災變，徹底停機比硬撐更安全。',
      en: 'As habitats dry, tardigrades expel water and fold disordered proteins into a glassy matrix locking cellular machinery in place until moisture returns. Suspending activity completely survives shocks active systems cannot endure.'
    },
    note: {
      zh: 'Boothby et al., Molecular Cell (2017) 發現水熊蟲專屬無序蛋白（TDPs）是玻璃化保護的關鍵。',
      en: 'Boothby et al., Molecular Cell (2017) showed tardigrade-specific disordered proteins vitrify cells.'
    },
    query: 'tardigrade anhydrobiosis disordered proteins vitrification Boothby 2017'
  },
  {
    id: 'cicada-prime-emergence',
    title: { zh: '週期蟬的質數破土週期', en: 'Prime-Number Cicada Cycles' },
    sci: 'Magicicada · 13 & 17 years',
    field: { zh: '數論生態', en: 'Mathematical Ecology' },
    tag: 'resilience',
    body: {
      zh: '北美週期蟬在地下潛伏整整 13 或 17 年才同步破土羽化：質數週期讓天敵的 2、3、4 或 6 年週期極難穩定撞期重合，同時海量齊出瞬間填飽鳥獸肚皮（掠食者飽和）。節奏錯頻能切斷天敵的預測鎖定。',
      en: 'Periodical cicadas emerge strictly every 13 or 17 years. Prime intervals minimize resonance with shorter predator life cycles while massive synchronized bursts saturate every hungry mouth at once. Unshared periods dodge synchronization.'
    },
    note: {
      zh: '最小公倍數原理亦降低了不同群落間的雜交風險，保持質數週期遺傳穩定性。',
      en: 'Prime intervals also curb cross-mating overlap between adjacent broods.'
    },
    query: 'periodical cicada Magicicada prime number 13 17 years predator'
  },
  {
    id: 'bacterial-persister-bet-hedging',
    title: { zh: '細菌休眠株的對沖策略', en: 'Bacterial Bet-Hedging Persisters' },
    sci: 'Escherichia coli · Persister cells',
    field: { zh: '微生物策略', en: 'Microbial Strategy' },
    tag: 'resilience',
    body: {
      zh: '即便基因完全相同的菌落，也會隨機撥出約十萬分之一的個體主動停止分裂裝睡；它們在順境拖慢增殖，卻能在抗生素來襲時躲過專殺分裂細胞的藥物，待危機過後重啟族群。保留極小比例的「慢成員」等同買下黑天鵝保險。',
      en: 'Even genetically identical bacteria randomly keep a tiny fraction dormant; those persisters lag in good times yet survive antibiotics targeting active growth, seeding recovery afterward. Small slow reserves insure against rare shocks.'
    },
    note: {
      zh: '休眠耐受（persistence）不等於基因突變抗藥（resistance），屬於非遺傳性的風險對沖（bet-hedging）。',
      en: 'Distinct from genetic resistance—persisters survive via dormancy, a classic phenotypic bet-hedging trait.'
    },
    query: 'bacterial persister cells bet-hedging antibiotics Balaban'
  },
  {
    id: 'desert-seed-bank-hedging',
    title: { zh: '沙漠種子庫的分批發芽', en: 'Seed-Bank Bet Hedging' },
    sci: 'Venable · Delayed germination',
    field: { zh: '風險分散', en: 'Risk Diversification' },
    tag: 'resilience',
    body: {
      zh: '降水極不可測的荒漠一年生植物，就算一場春雨澆透地面，也絕不讓當年所有種子同時發芽，總會保留大半繼續沉睡土壤深處，以免一場假雨全軍覆沒。不確定性越高，越不可一次壓上全部籌碼。',
      en: 'Even after a generous rain, desert annuals refuse to sprout every seed at once, holding a fraction dormant underground against a false start. Higher environmental variance mathematically rewards staggering your bets.'
    },
    note: {
      zh: 'Venable (2007) 長期實測證實降雨越不穩定、物種的種子延遲發芽率越高。',
      en: 'Venable (2007, Ecology) verified across desert species that unpredictable rain selects for lower germination fractions.'
    },
    query: 'desert annual seed bank bet hedging delayed germination Venable'
  },
  {
    id: 'octopus-decentralized-arms',
    title: { zh: '章魚八腕的分散神經網', en: 'Decentralized Octopus Arms' },
    sci: 'Octopus vulgaris · Semi-autonomous ganglia',
    field: { zh: '分散控制', en: 'Distributed Control' },
    tag: 'resilience',
    body: {
      zh: '章魚超過半數至三分之二的神經元分散在八隻觸手中而非全塞進中央大腦，因此觸手能自行品嚐、伸屈與對障礙反應，中央只下高階目標指令。把局部反射留在邊緣端，可大幅減輕中樞頻寬與延遲壓力。',
      en: 'Roughly two-thirds of an octopus’s neurons reside inside its eight arms rather than the central brain, handling local gripping, tasting, and reflex loops autonomously. Edge computation frees the center for high-level intent.'
    },
    note: {
      zh: '即使與大腦切斷連接的章魚觸手，短期內仍可完成局部避讓與吸盤抓取動作。',
      en: 'Even severed arms temporarily perform reflex grasping toward edible stimuli via axial nerve cords.'
    },
    query: 'octopus neurons arms decentralized control Hochner'
  },
  {
    id: 'hsp90-genetic-canalization',
    title: { zh: '熱休克蛋白的變異緩衝器', en: 'Hsp90 Evolutionary Capacitor' },
    sci: 'Heat shock protein 90 · Canalization',
    field: { zh: '系統生物學', en: 'Systems Biology' },
    tag: 'resilience',
    body: {
      zh: 'Hsp90 分子伴侶平時會幫忙折疊略有瑕疵的突變蛋白，把隱藏的基因差異壓穩不發作，讓發育維持一致；一旦遭遇極端熱壓使它忙不過來，累積多年的潛在變異便一口氣浮現供天擇篩選。平常掩蔽雜訊，危機時釋放創新選項。',
      en: 'Chaperone protein Hsp90 buffers minor folding defects so cryptic mutations stay silent in normal times, stabilizing form; under severe stress it saturates, unleashing stored variation all at once for selection to test.'
    },
    note: {
      zh: 'Rutherford & Lindquist, Nature (1998) 在果蠅中首證此「演化電容器」（evolutionary capacitor）效應。',
      en: 'Demonstrated in Drosophila by Rutherford & Lindquist, Nature (1998).'
    },
    query: 'Hsp90 evolutionary capacitor canalization Rutherford Lindquist 1998'
  },
  {
    id: 'immune-clonal-selection',
    title: { zh: '免疫系統的體細胞篩選', en: 'Clonal Selection & Hypermutation' },
    sci: 'Adaptive immunity · Burnet (1957)',
    field: { zh: '適應防禦', en: 'Adaptive Defense' },
    tag: 'resilience',
    body: {
      zh: '人類免疫系統不可能預先為地球上所有未知病毒寫好專屬藍圖，而是先隨機生成海量受體樣本庫，遇敵後只針對勉強吻合者大量複製並微調突變。靠「多樣初篩＋定向迭代」對付未知威脅。',
      en: 'Rather than memorizing every future pathogen, the adaptive immune system generates a huge random receptor library, then clones and mutates whichever rare match grips an invader. Random breadth plus targeted iteration beats foresight.'
    },
    note: {
      zh: 'Burnet 提出克隆選擇學說（1960 年諾貝爾獎）；亦嚴格透過胸腺負向篩選清除攻擊自體的細胞。',
      en: 'Macfarlane Burnet (1960 Nobel); strict negative selection suppresses receptors targeting self tissue.'
    },
    query: 'immune clonal selection somatic hypermutation Burnet'
  },
  {
    id: 'lizard-caudal-autotomy',
    title: { zh: '壁虎斷尾的預設保險絲', en: 'Sacrificial Fuse Autotomy' },
    sci: 'Caudal autotomy · Fracture plane',
    field: { zh: '容錯設計', en: 'Fault Tolerance' },
    tag: 'resilience',
    body: {
      zh: '許多蜥蜴尾椎骨內預先建有脆弱斷裂面與括約肌止血構造，遭咬住時能瞬間切斷、讓斷尾原地抽動誘開掠食者，保住中樞生命並日後再生。在關鍵元件前裝設可拋棄的廉價保險絲，遠比全面裝甲更輕巧。',
      en: 'Many lizards embed pre-scored fracture planes and quick-closing blood vessels inside tail vertebrae, jettisoning a twitching decoy when grabbed. Sacrificial weak links protect the core far more cheaply than armoring everything.'
    },
    note: {
      zh: '再生新尾通常由軟骨桿取代原骨節，失去再次隨處斷裂的精準結構，反映備份元件也有次數代價。',
      en: 'Regenerated tails typically use a simpler cartilage rod, illustrating degraded fallback quality after triggering.'
    },
    query: 'lizard caudal autotomy fracture plane muscle vasoconstriction'
  },
  {
    id: 'deciduous-leaf-reabsorption',
    title: { zh: '落葉前的養分回收程序', en: 'Pre-Shedding Nutrient Salvage' },
    sci: 'Leaf senescence · Resorption',
    field: { zh: '資源管理', en: 'Resource Management' },
    tag: 'resilience',
    body: {
      zh: '秋天葉片轉黃不是被凍死，而是樹木在冬季霜害與乾旱鎖水前，有計畫地拆解葉綠素並將珍貴的氮與磷抽回樹幹枝條封存，最後才主動切斷葉柄落葉減載。在有序退場前先收回核心資產。',
      en: 'Autumn color reflects controlled decommissioning: trees dismantle chlorophyll to salvage scarce nitrogen and phosphorus back into bark before sealing off brittle leaves against winter frost. Strip valuable assets before sunsetting a module.'
    },
    note: {
      zh: '落葉前樹木通常能回收葉片內約五成至六成的氮與磷，降低隔年春芽重啟成本。',
      en: 'Temperate trees commonly reabsorb ~50–60% of foliar nitrogen and phosphorus ahead of abscission.'
    },
    query: 'autumn leaf senescence nutrient resorption nitrogen phosphorus'
  },
  {
    id: 'aspen-pando-clonal-grove',
    title: { zh: '顫楊無性林的地下備援', en: 'Clonal Root-Shared Resilience' },
    sci: 'Populus tremuloides · Pando',
    field: { zh: '長壽生態', en: 'Longevity Ecology' },
    tag: 'resilience',
    body: {
      zh: '猶他州著名的顫楊林「潘多」看似四萬多株獨立樹木，實則共享同一套龐大地下根系。個別樹幹被雷劈、蟲蛀或火燒倒下，根系能把儲備迅速調往未受損區域重發新芽。共用底層儲備與多頭地表節點，可存活數千年。',
      en: 'Utah’s Pando grove looks like 40,000 separate aspens yet shares one vast underground root network. Fire or disease may topple individual trunks, but stored root energy resprouts elsewhere. Shared reserves paired with replaceable nodes endure millennia.'
    },
    note: {
      zh: '雖然地面樹幹壽命常僅百餘年，整座克隆體已被證實存續數千至上萬年，同時也因過度鹿群啃食新芽而面臨更新危機。',
      en: 'Individual stems live ~100 years while the genet persists millennia—though heavy grazing on sprouts threatens renewal.'
    },
    query: 'Pando aspen clonal colony resilience Rogers'
  },
  {
    id: 'mangrove-salt-exclusion',
    title: { zh: '紅樹林的三道排鹽防線', en: 'Defense-in-Depth Salt Handling' },
    sci: 'Avicennia · Rhizophora',
    field: { zh: '逆境生理', en: 'Stress Physiology' },
    tag: 'resilience',
    body: {
      zh: '生長在鹹水潮間帶的紅樹林不靠單一萬能過濾器，而是依物種層層組合「根部超濾阻鹽」、「葉片鹽腺排鹽」與「把多餘鹽分集中丟進老葉落掉」的縱深防禦。多重半可靠關卡疊加遠勝單點完美閥門。',
      en: 'Tidal mangroves combine partial root ultrafiltration, leaf salt-secreting glands, and sacrificing salt-loaded aging leaves before dropping them. Stacked imperfect barriers outperform reliance on one flawless filter.'
    },
    note: {
      zh: '同時輔以高出泥面的呼吸根（pneumatophores），於缺氧爛泥退潮時換氣。',
      en: 'Paired with snorkel-like pneumatophores that draw oxygen above anoxic tidal mud.'
    },
    query: 'mangrove salt exclusion secretion ultrafiltration defense in depth'
  },
  {
    id: 'planarian-stem-regeneration',
    title: { zh: '渦蟲全能幹細胞重寫藍圖', en: 'Modular Whole-Body Regeneration' },
    sci: 'Schmidtea mediterranea · Neoblasts',
    field: { zh: '再生生物學', en: 'Regeneration' },
    tag: 'resilience',
    body: {
      zh: '扁形動物渦蟲體內散布約兩成具全能分化力的成體幹細胞（neoblasts），即便切成數段，殘片也能靠化學梯度重新辨認頭尾座標並各自補齊完整器官。保留少量通用型備用零件與位置資訊，比複雜特化修復更徹底。',
      en: 'Planarian flatworms retain a pool of pluripotent neoblast stem cells across the body; cut fragments read residual chemical polarity cues and rebuild missing organs completely. General-purpose reserves plus coordinate signals enable full recovery.'
    },
    note: {
      zh: '代價是脊椎動物雖放棄全體再生，卻換來更低腫瘤風險與更精密的中樞神經記憶體穩定性。',
      en: 'Vertebrates trade away whole-body regeneration for tighter tumor suppression and stable neural memory.'
    },
    query: 'planarian regeneration neoblasts positional information Reddien'
  },
  {
    id: 'coral-symbiont-shuffling',
    title: { zh: '珊瑚白化後的共生藻洗牌', en: 'Coral Symbiont Shuffling' },
    sci: 'Durusdinium · Adaptive bleaching',
    field: { zh: '氣候適應', en: 'Climate Adaptation' },
    tag: 'resilience',
    body: {
      zh: '面對海水暖化壓力，部分珊瑚在驅逐原本高產但怕熱的共生藻後，有機會讓原本少量潛伏、較耐熱的共生藻系（如 Durusdinium）取而代之。當舊夥伴不再適應新環境，切換外包組件比從頭突變快得多。',
      en: 'After heat stress expels high-yield but fragile algae, some corals shift dominance toward trace, heat-tolerant symbiont lineages already lurking inside. Swapping modular partners adapts far faster than rewriting host genomes.'
    },
    note: {
      zh: '限制在於耐熱共生藻常降低珊瑚生長速率，且過頻過強的熱浪仍會壓垮珊瑚復原窗口。',
      en: 'Heat tolerance comes with slower calcification growth, and back-to-back heatwaves still overwhelm recovery.'
    },
    query: 'coral symbiont shuffling Durusdinium heat tolerance Baker'
  },
  {
    id: 'gut-microbiome-buffering',
    title: { zh: '腸道菌群的功能冗餘緩衝', en: 'Microbiome Functional Redundancy' },
    sci: 'Colonization resistance',
    field: { zh: '微生物生態', en: 'Microbial Ecology' },
    tag: 'resilience',
    body: {
      zh: '健康腸道中即使物種組成因飲食變化洗牌，多組不同細菌仍共同執行同一套分解與防護功能（功能冗餘），並搶先佔滿附著位與養分阻擋外來病原。衡量韌性看的是「機能是否有多種替手」，而非固定名單不變。',
      en: 'Even as diets reshuffle which bacterial species dominate the gut, diverse taxa overlap in metabolic roles and block pathogens from colonizing open space. Resilience depends on backup capability across actors, not a frozen roster.'
    },
    note: {
      zh: '廣譜抗生素過度抹平菌群後，這道佔位防線消失，機會性病原（如艱難梭菌）便容易乘虛而入。',
      en: 'Broad-spectrum antibiotics erode colonization resistance, leaving openings for opportunistic pathogens like C. difficile.'
    },
    query: 'gut microbiome functional redundancy colonization resistance'
  },
  {
    id: 'forest-secondary-succession',
    title: { zh: '生態演替的先鋒接力', en: 'Ecological Pioneer Succession' },
    sci: 'Primary & secondary succession',
    field: { zh: '動態演替', en: 'Successional Dynamics' },
    tag: 'resilience',
    body: {
      zh: '裸露火山岩或災後荒地無法直接長出高大楠木；總是先由耐旱固氮的地衣與草本鋪墊土壤有機質，再讓耐陰樹種逐步接棒替換。越複雜的穩態系統，往往必須由粗糙耐操的先鋒版本逐步改寫環境條件。',
      en: 'Bare rock cannot jump straight to old-growth forest; hardy lichens and fast herbs build organic soil first, altering light and moisture until shade-tolerant giants take over. Mature states rely on scrappy pioneers to prepare the ground.'
    },
    note: {
      zh: '生態學如今不再將「演替終點」視為單一永恆頂極群落，而是動態鑲嵌的週期更新系統。',
      en: 'Modern ecology replaces rigid static “climax” views with shifting mosaics shaped by periodic disturbance.'
    },
    query: 'ecological succession pioneer species facilitation Connell Slatyer'
  },

  // === 8. Physics, Control & Sensing (15) ===
  {
    id: 'homeostasis-negative-feedback',
    title: { zh: '恆定調節的負回饋環', en: 'Homeostatic Negative Feedback' },
    sci: 'Walter Cannon (1929)',
    field: { zh: '控制論', en: 'Cybernetics' },
    tag: 'physics',
    body: {
      zh: '體溫與血糖不靠精準預測未來干擾來維持，而是靠「偏離多少、反向拉回多少」的負回饋閉環（如胰島素與升糖素拮抗）。雙向制衡加上微小阻尼，讓動態系統在未知擾動下仍能穩住核心區間。',
      en: 'Core temperature and blood glucose do not require predicting future shocks; antagonistic negative feedback loops (like insulin and glucagon) pull deviations back toward baseline. Closed-loop correction absorbs unpredictable drift.'
    },
    note: {
      zh: 'Walter Cannon 定名 homeostasis；Norbert Wiener 在此基礎上發展出工程與生物共通的控制論。',
      en: 'Named homeostasis by Walter Cannon (1929) and generalized into cybernetics by Norbert Wiener.'
    },
    query: 'homeostasis negative feedback Walter Cannon insulin glucagon'
  },
  {
    id: 'turing-reaction-diffusion',
    title: { zh: '圖靈反應擴散斑紋', en: 'Turing Reaction-Diffusion Patterns' },
    sci: 'Local activation · Lateral inhibition',
    field: { zh: '形態數學', en: 'Mathematical Biology' },
    tag: 'physics',
    body: {
      zh: '斑馬魚條紋或河豚花紋不必由基因逐顆指定座標，只要「短程活化劑」自我強化並激發跑得更快的「長程抑制劑」，均勻組織就能自發分裂出穩定的斑點與條紋。兩條相反的擴散速度即可畫出秩序。',
      en: 'Zebrafish stripes need no pixel-by-pixel genetic map: pairing a short-range activator with a faster-diffusing inhibitor destabilizes uniform tissue into regular stripes or spots. Two competing reach scales generate pattern.'
    },
    note: {
      zh: 'Alan Turing (1952) 提出此偏微分方程模型；Kondo & Asai (1995) 在神仙魚條紋重排中取得動態實證。',
      en: 'Alan Turing (1952); living pattern rearrangement matched theory in angelfish (Kondo & Asai, Nature 1995).'
    },
    query: 'Turing reaction diffusion morphogenesis Kondo Asai 1995'
  },
  {
    id: 'circadian-ttfl-oscillator',
    title: { zh: '生理時鐘的延遲振盪器', en: 'Circadian Feedback Oscillator' },
    sci: 'PER / TIM · SCN clock',
    field: { zh: '時間生物學', en: 'Chronobiology' },
    tag: 'physics',
    body: {
      zh: '細胞內轉錄出的蛋白質累積數小時後再反過頭關掉自己的基因，隨降解歸零又重新啟動，加上「足夠時間延遲」即自發形成約 24 小時振盪並以微弱光線校準相位。負回饋加延遲便能造出內建時鐘。',
      en: 'Clock proteins slowly build up, enter the nucleus to switch off their own genes, then degrade to start the cycle anew—generating a near-24-hour oscillator entrained daily by light. Negative feedback plus delay builds a clock.'
    },
    note: {
      zh: 'Hall、Rosbash 與 Young 憑此轉錄轉譯負回饋迴路（TTFL）研究獲 2017 年諾貝爾生理學或醫學獎。',
      en: 'Earned Hall, Rosbash, and Young the 2017 Nobel Prize in Physiology or Medicine.'
    },
    query: 'circadian rhythm TTFL oscillator Hall Rosbash Young 2017'
  },
  {
    id: 'ecoli-run-and-tumble',
    title: { zh: '大腸桿菌隨機翻滾尋蹤', en: 'Bacterial Run-and-Tumble' },
    sci: 'Escherichia coli · Chemotaxis',
    field: { zh: '隨機搜尋', en: 'Stochastic Search' },
    tag: 'physics',
    body: {
      zh: '大腸桿菌小到無法同時比較頭尾的養分濃度差，便改用時間比較：只要感覺情況比上一秒變好就繼續直衝（run），變差或沒變化就原地隨機翻滾換方向（tumble）。缺乏空間梯度時，靠記憶時間差照樣能爬坡。',
      en: 'Too tiny to sense front-to-back concentration across its body, E. coli compares now against moments ago: swim straight while nutrients rise, tumble randomly when they dip. Temporal memory turns blind steps into gradient ascent.'
    },
    note: {
      zh: '此機制極度穩健，即使在環境濃度劇烈放大數千倍時仍能靠受體適應保持靈敏（exact adaptation）。',
      en: 'Receptor adaptation maintains sensitivity across orders of magnitude of background concentration (Barkai & Leibler 1997).'
    },
    query: 'E coli run and tumble chemotaxis temporal gradient exact adaptation'
  },
  {
    id: 'constructal-law-flows',
    title: { zh: '構建定律的流路演變', en: 'Constructal Flow Design' },
    sci: 'Adrian Bejan (1996)',
    field: { zh: '非平衡熱力', en: 'Thermodynamics' },
    tag: 'physics',
    body: {
      zh: '從肺泡支氣管、三角洲分流到閃電分叉，凡是能自由變形的流動系統，隨時間往往朝著「讓流經其中的電流、流體或熱量更容易通達」的幾何型態演進。通道阻力決定最終長相。',
      en: 'From bronchial trees and river deltas to lightning forks, morphing flow systems evolve over time toward shapes that grant currents easier access across finite space. Flow resistance sculpts architecture.'
    },
    note: {
      zh: '學界對 Adrian Bejan 將其稱為「物理學基礎定律」仍有方法論爭論，但它仍是描述分形流路極實用的啟發式視角。',
      en: 'Whether treated as a fundamental law or a unifying heuristic, Bejan’s principle captures ubiquitous branching design.'
    },
    query: 'constructal law Adrian Bejan flow systems branching debate'
  },
  {
    id: 'magnetoreception-radical-pair',
    title: { zh: '候鳥視網膜量子羅盤', en: 'Cryptochrome Radical Compass' },
    sci: 'Erithacus rubecula · Spin chemistry',
    field: { zh: '量子生物學', en: 'Quantum Biology' },
    tag: 'physics',
    body: {
      zh: '歐洲知更鳥不靠體內磁鐵顆粒單獨定位，而是由視網膜隱花色素蛋白（cryptochrome）受藍光激發產生自由基電子對，其自旋態轉換率受微弱地磁傾角調變。生命有時會直接把微弱物理場轉譯為視覺濾鏡。',
      en: 'European robins appear to sense Earth’s magnetic inclination using light-triggered radical pairs inside retinal cryptochrome proteins, whose quantum spin chemistry tilts reaction yields. Biology taps subtle physical fields directly.'
    },
    note: {
      zh: 'Ritz et al. (2000) 提出理論、Xu et al., Nature (2021) 測得知更鳥 Cry4 磁敏感特性，實際體內細節仍持續驗證中。',
      en: 'Proposed by Ritz et al. (2000); Xu et al., Nature (2021) demonstrated magnetic sensitivity in robin CRY4 in vitro.'
    },
    query: 'European robin cryptochrome Cry4 magnetoreception Xu 2021 Nature'
  },
  {
    id: 'bat-doppler-echolocation',
    title: { zh: '菊頭蝠都卜勒頻偏補償', en: 'Bat Doppler Compensation' },
    sci: 'Rhinolophus · Constant-frequency sonar',
    field: { zh: '感測控制', en: 'Sensor Control' },
    tag: 'physics',
    body: {
      zh: '菊頭蝠飛行時會依自身速度即時壓低發出的超音波頻率，好讓回彈的聲音經過都卜勒效應升頻後，依然精準落在自己耳朵最敏感的聽覺窄帶上，進而分辨樹叢裡飛蛾翅膀拍動的微顫。主動補償讓訊號對準感測甜蜜點。',
      en: 'Horseshoe bats lower their outgoing chirp pitch as they fly faster so Doppler-shifted echoes land squarely inside their ear’s ultra-sharp acoustic fovea, isolating fluttering moth wings against dense clutter.'
    },
    note: {
      zh: '由 Hans-Ulrich Schnitzler (1968) 發現，與雷達的閉環頻率追蹤（PLL / Doppler lock）異曲同工。',
      en: 'Discovered by Schnitzler (1968), mirroring closed-loop Doppler frequency compensation in radar.'
    },
    query: 'horseshoe bat Doppler shift compensation acoustic fovea Schnitzler'
  },
  {
    id: 'bioluminescent-cold-light',
    title: { zh: '螢火蟲低熱損冷光催化', en: 'Cold-Light Enzymatic Emission' },
    sci: 'Luciferin · Luciferase',
    field: { zh: '生物化學', en: 'Biochemistry' },
    tag: 'physics',
    body: {
      zh: '傳統白熾燈把九成以上電能浪費在發熱，而螢火蟲利用螢光素酶精準控制激發態分子反應，幾乎將化學能量無損耗轉化為可見黃綠光且絕不燙傷自身組織。消除副產物浪費才能將能量精準送進目標頻道。',
      en: 'Incandescent bulbs dump most input energy as waste heat, whereas firefly luciferase steers chemical excitation directly into visible cold light without overheating delicate cells. Cutting parasitic loss sharpens efficiency.'
    },
    note: {
      zh: '常見迷思澄清：早期文獻誇稱量子產率 88%，現代重測（Ando et al., Nature Photonics 2008）修正約為 41%，仍遠高於傳統熱光源。',
      en: 'Updated measurement: earlier claims quoted ~88% quantum yield; Ando et al. (2008) recalibrated it near ~41%—still remarkably cool.'
    },
    query: 'firefly bioluminescence quantum yield 41 percent Ando 2008'
  },
  {
    id: 'levy-flight-foraging',
    title: { zh: '長短交替的間歇搜尋', en: 'Intermittent Lévy Search' },
    sci: 'Lévy-like foraging · Exploration vs exploitation',
    field: { zh: '搜尋最佳化', en: 'Search Theory' },
    tag: 'physics',
    body: {
      zh: '當資源極度稀疏且位置未知時，許多掠食者展現「大量短步局部搜索＋偶爾極長距離跳轉」的統計特徵，避免不斷原地繞圈重複搜同一片空地。切換局部深挖與遠距跳脫能平衡開發與探索。',
      en: 'When prey are sparse and unpredictable, many foragers mix clusters of short local probes with occasional sweeping relocations, avoiding endless retracing. Blending local sweeps with rare long jumps balances exploration and exploitation.'
    },
    note: {
      zh: '科學補充：雖早期文獻稱許多動物服從嚴格 Lévy 分布，後續研究（如 Edwards et al. 2007）提醒不少路徑實為複合布朗運動或受水流地形驅動，概念核心在多尺度切換。',
      en: 'Caveat: re-analyses (e.g., Edwards et al., Nature 2007) questioned strict Lévy power laws in favor of composite searches, though multi-scale switching holds.'
    },
    query: 'Levy flight foraging hypothesis Edwards 2007 Nature composite walk'
  },
  {
    id: 'heartbeat-allometry-rule',
    title: { zh: '哺乳類心跳壽命縮放律', en: 'Heartbeats-Per-Lifetime Scaling' },
    sci: 'Heart rate ∝ M^-1/4 · Lifespan ∝ M^1/4',
    field: { zh: '時間尺度', en: 'Biological Scaling' },
    tag: 'physics',
    body: {
      zh: '倉鼠每分鐘心跳數百次但僅活兩三年，鯨魚每分鐘數十次卻活數十年；兩者相乘，許多哺乳類一生總心跳數驚人地落在約十億次量級。快轉的系統通常縮短週期，慢轉者拉長節奏，物理能耗限制總運轉次數。',
      en: 'A shrew beats hundreds of times per minute for a short life while a whale beats slowly for decades—multiplying rate by lifespan places many mammals near one billion heartbeats. Energy ceilings trade tempo against longevity.'
    },
    note: {
      zh: '屬粗略數量級經驗規律（非精準常數）；現代人類靠醫療公共衛生將一生總心跳推高至約 25–30 億次，成為顯著離群值。',
      en: 'An order-of-magnitude empirical rule, not a strict constant; modern medicine lifts human totals past ~2.5 billion.'
    },
    query: 'one billion heartbeats mammals allometric scaling lifespan'
  },
  {
    id: 'electroreception-ampullae',
    title: { zh: '鯊魚微伏級被動電感測', en: 'Passive Bioelectric Sensing' },
    sci: 'Ampullae of Lorenzini',
    field: { zh: '感測物理', en: 'Sensory Physics' },
    tag: 'physics',
    body: {
      zh: '鯊魚吻部滿佈充滿凝膠的羅倫氏壺腹，能被動偵測獵物心跳與鰓動洩漏的微伏特級電場，即便魚埋在沙裡一動不動也無所遁形。真正安靜的被動感測不發射探測波，既不暴露自己又能鎖定弱漏訊號。',
      en: 'Gel-filled pores along a shark’s snout detect faint bioelectric leaks from hidden prey’s gills and heartbeats down to nanovolts per centimeter. Passive sensing harvests stray signals without announcing the searcher’s presence.'
    },
    note: {
      zh: '靈敏度達每公分數奈伏特，是自然界已知最強大的生物電場探測器之一。',
      en: 'Sensitive to fields on the order of nanovolts per centimeter in conductive seawater.'
    },
    query: 'ampullae of Lorenzini shark electroreception nanovolts'
  },
  {
    id: 'elephant-seismic-hearing',
    title: { zh: '大象足墊的震波遠距通訊', en: 'Seismic Foot-Pad Reception' },
    sci: 'Loxodonta africana · Rayleigh waves',
    field: { zh: '多模態傳播', en: 'Multimodal Signaling' },
    tag: 'physics',
    body: {
      zh: '大象發出的低頻隆隆聲除了經空氣傳播，也會透過地面形成衰減更慢的雷利表面波，再經由腳掌脂肪墊與骨骼傳導至內耳，讓象群隔數公里感知雷暴或同伴警告。換一條介質傳訊往往能大幅延伸觸達半徑。',
      en: 'Low-frequency elephant rumbles travel both through air and as slower-decaying ground vibrations detected via fatty foot cushions and bone conduction kilometers away. Shifting signal carriers extends range past noisy air.'
    },
    note: {
      zh: 'O’Connell-Rodwell 等人實驗顯示大象能分辨遠方地震訊號並對警報震波採取警戒姿勢。',
      en: 'Field playback studies by O’Connell-Rodwell confirmed elephants discriminate seismic warning calls.'
    },
    query: 'elephant seismic communication Rayleigh waves foot cushion OConnell-Rodwell'
  },
  {
    id: 'cuttlefish-dynamic-camouflage',
    title: { zh: '烏賊色素胞瞬時阻抗隱身', en: 'Neural Chromatic Camouflage' },
    sci: 'Sepia officinalis · Chromatophores',
    field: { zh: '視覺偽裝', en: 'Visual Camouflage' },
    tag: 'physics',
    body: {
      zh: '雖然多數烏賊與章魚幾乎是色盲，牠們仍能在不到一秒內靠肌肉拉開或縮合數十萬顆色素胞、虹彩層與乳頭突起改變皮紋與亮度對比，隱入礁岩背景。往往抓準「明暗頻率與邊緣質感」就足以欺騙系統。',
      en: 'Despite being largely colorblind, cuttlefish vanish against reefs within a second by neurally flexing chromatophores and skin papillae to match contrast and texture. Matching coarse frequency and edge texture beats exact pixel color.'
    },
    note: {
      zh: 'Hanlon 等人研究證實烏賊會依據周遭背景物件尺寸自動切換「均勻、斑駁、塊狀」三套壓縮偽裝範本。',
      en: 'Hanlon et al. categorized three fast template families—uniform, mottled, and disruptive—chosen from background contrast.'
    },
    query: 'cuttlefish camouflage uniform mottled disruptive Hanlon'
  },
  {
    id: 'self-organized-criticality-ecology',
    title: { zh: '自組織臨界態的間歇釋壓', en: 'Self-Organized Criticality' },
    sci: 'Bak–Tang–Wiesenfeld sandpile',
    field: { zh: '複雜系統理論', en: 'Complex Systems' },
    tag: 'physics',
    body: {
      zh: '緩慢持續堆積可燃枯木的森林若長期徹底壓滅所有小火，最終往往釀成失控的超級野火；適度的小規模干擾能釋放累積壓力。壓抑小波動有時只是把風險集中借貸給一場難以收拾的大崩潰。',
      en: 'Suppressing every small forest fire lets dead fuel pile up until an uncontrollable mega-blaze erupts, whereas modest burns bleed off pressure continually. Erasing minor volatility often postpones risk into catastrophic cascades.'
    },
    note: {
      zh: 'Bak, Tang & Wiesenfeld (1987) 以沙堆模型啟發此視角；生態實證中森林火災大小分布仍受氣候與地形強烈調節。',
      en: 'Inspired by the sandpile model (Bak et al. 1987); real wildfire distributions also depend heavily on weather and terrain.'
    },
    query: 'self-organized criticality forest fire suppression Bak 1987'
  },
  {
    id: 'heavytail-powerlaw-ecosystems',
    title: { zh: '生態網絡的厚尾少數核心', en: 'Heavy-Tailed Ecological Hubs' },
    sci: 'Power-law / skewed networks',
    field: { zh: '網路科學', en: 'Network Science' },
    tag: 'physics',
    body: {
      zh: '許多授粉網與海洋食物網中，少數泛化核心物種連結了大量專一夥伴，使其對「隨機失落單一節點」極度耐受，但卻對「精準拔除核心節點」異常脆弱。集中樞紐換取高效率，同時創造不對稱的單點風險。',
      en: 'In pollination webs and food chains, a few generalist hubs link dozens of specialists—giving high tolerance to random losses yet sharp fragility if hubs vanish. Skewed hubs trade everyday efficiency for asymmetric failure risk.'
    },
    note: {
      zh: 'Albert, Jeong & Barabási (2000) 闡明無尺度／偏態網路的「抗隨機、怕靶向」雙重面貌；真實生態網多為截斷冪律（truncated power law）。',
      en: 'Mirrors the robust-yet-fragile trade-off (Albert et al. 2000); real ecological webs usually follow truncated heavy tails.'
    },
    query: 'ecological network nestedness robustness hub removal truncated power law'
  },

  // === Networks & Routing (expanded) (+111) ===
  {
    id: 'hess-murray-respiratory-ratio',
    title: { zh: '肺支氣管對數分枝比', en: 'Bronchial Dichotomy Scaling' },
    sci: 'H = 2^(−1/3) ≈ 0.79',
    field: { zh: '呼吸生理', en: 'Respiratory Physiology' },
    tag: 'networks',
    body: {
      zh: '人類氣管往下分枝約 23 世代，每一代子支氣管直徑約為母管的 0.79 倍，直到終端氣體轉以被動擴散進行。這組幾何縮放使高速對流壓降與總氣體死腔容積同時維持低谷。',
      en: 'Across ~23 branching generations, daughter airway diameters average ~0.79× their parent tube until flow gives way to diffusion. This scaling keeps both viscous airflow resistance and anatomical dead space low.'
    },
    note: {
      zh: 'Weibel (1963) 經典肺氣道形態計測；在氣道末段因雷諾數極低而由對流切換為擴散輸送。',
      en: 'Quantified in Weibel’s classic lung morphometry (1963); transitions to diffusion near the alveolar acini.'
    },
    query: 'Weibel lung morphometry bronchial branching 0.79 Murray law'
  },
  {
    id: 'insect-tracheal-diffusion-tubes',
    title: { zh: '昆蟲氣管網直達細胞', en: 'Insect Tracheal Direct Delivery' },
    sci: 'Tracheae · Tracheoles',
    field: { zh: '比較解剖', en: 'Comparative Anatomy' },
    tag: 'networks',
    body: {
      zh: '昆蟲不依賴血液循環送氧，而是從體側氣門拉出分級氣管網，直接將空氣送到細胞粒線體旁。省下雙重介質轉換雖然極具效率，但也讓被動擴散半徑鎖死了陸生昆蟲的最大體型。',
      en: 'Insects bypass blood-borne oxygen transport by piping air through branching tracheae straight to individual cells. Removing a middleman boosts delivery efficiency, yet diffusion limits cap maximum body size at current oxygen levels.'
    },
    note: {
      zh: '石炭紀高氧大氣（約 30%–35%）曾容許巨脈蜻蜓翼展超過 65 公分。',
      en: 'Carboniferous hyperoxia (>30% O₂) allowed giant griffinflies such as Meganeura to surpass 65 cm wingspans.'
    },
    query: 'insect tracheal system oxygen diffusion body size limit'
  },
  {
    id: 'circle-of-willis-collateral',
    title: { zh: '威利斯氏環腦血管備援', en: 'Circle of Willis Collateral Ring' },
    sci: 'Circulus arteriosus cerebri',
    field: { zh: '腦血管拓撲', en: 'Cerebrovascular Topology' },
    tag: 'networks',
    body: {
      zh: '大腦底部由前、中、後動脈接成一條封閉環狀血管迴路，即使單一頸動脈狹窄或阻塞，對側血流仍能立即繞行補給。關鍵中樞寧可多鋪一小圈橫向互連，也不讓生命線變成單點串聯。',
      en: 'Major arteries at the base of the brain form a closed arterial ring so blood reroutes across hemispheres if one supply vessel narrows. Critical hubs pay for a small cross-linked loop to eliminate single points of failure.'
    },
    note: {
      zh: '僅約少數人類擁有教科書般完全對稱且無發育不全分支的完整威利斯氏環。',
      en: 'Anatomical surveys show complete, symmetric rings appear in only a minority of individuals, driving stroke vulnerability differences.'
    },
    query: 'Circle of Willis collateral circulation arterial loop redundancy'
  },
  {
    id: 'retia-mirabilia-vascular-bundle',
    title: { zh: '奇異網微血管逆流束', en: 'Rete Mirabile Vascular Bundle' },
    sci: 'Rete mirabile',
    field: { zh: '循環解剖', en: 'Circulatory Anatomy' },
    tag: 'networks',
    body: {
      zh: '鮪魚肌肉、鯨豚鰭肢與涉禽雙腿常將動脈拆成數百條緊鄰靜脈的微管束，讓進出熱量與氣體就地交換而不流失於末端。把一條主幹打散成高接觸面積的平行排線，是自然界最強的熱交換器。',
      en: 'Tuna muscles, dolphin flukes, and wading-bird legs break arteries into dense capillary bundles interwoven with veins so heat transfers locally before reaching cold tips. Splitting trunks into parallel weaves builds passive recovery.'
    },
    note: {
      zh: '拉丁文原意為「神奇的網」；深海硬骨魚也用奇異網將氧氣濃縮壓入鰾內。',
      en: 'Latin for “wonderful net”; deep-sea fishes also use a rete mirabile to concentrate gas into swim bladders at high pressure.'
    },
    query: 'rete mirabile countercurrent vascular network tuna whale'
  },
  {
    id: 'cardiac-purkinje-fast-bus',
    title: { zh: '心臟浦金氏纖維快線', en: 'Purkinje Fast-Conduction Bus' },
    sci: 'Purkinje fibers',
    field: { zh: '電生理拓撲', en: 'Electrophysiology' },
    tag: 'networks',
    body: {
      zh: '心臟起搏訊號離開房室結後，先沿高傳導速度的希氏束與浦金氏纖維網路瞬間鋪滿心室底端，再同步向上觸發心肌收縮。分離「高速主幹匯流排」與「低速致動單位」才能讓整體精準齊發。',
      en: 'After pausing at the AV node, the cardiac impulse races down insulated His-Purkinje highways to the ventricular apex before firing muscle cells upward together. Separating a fast signaling bus from slow actuators synchronizes output.'
    },
    note: {
      zh: '浦金氏纖維傳導速度約每秒 2–4 公尺，比一般心室肌細胞快約 4–6 倍。',
      en: 'Purkinje fibers conduct at ~2–4 m/s—several times faster than ordinary ventricular myocardium—enabling coordinated pumping.'
    },
    query: 'Purkinje fibers cardiac conduction velocity apex base synchrony'
  },
  {
    id: 'hebbian-cell-assembly-routing',
    title: { zh: '赫布共同激發連線強化', en: 'Hebbian Co-Activation Wiring' },
    sci: 'Donald Hebb (1949) · LTP',
    field: { zh: '突觸可塑性', en: 'Synaptic Plasticity' },
    tag: 'networks',
    body: {
      zh: '神經元反覆同步放電會強化彼此突觸權重，讓高相關訊號長出低延遲通道，無關雜訊路徑則自然弱化。系統不必預知完整知識圖譜，只要紀錄時間上的共現即可自行長出關聯網路。',
      en: 'Repeatedly co-firing neurons strengthen their synaptic link while uncorrelated pairs fade, carving fast pathways for recurring associations. Local timing coincidence can assemble global associative graphs without a blueprint.'
    },
    note: {
      zh: '常被簡稱為「一起激發就連在一起」，實作上亦仰賴棘波時序可塑性（STDP）與負回饋抑制避免全網過飽和。',
      en: 'Often summed up as “fire together, wire together”; paired with spike-timing rules (STDP) and homeostatic scaling to stay stable.'
    },
    query: 'Hebbian plasticity STDP long-term potentiation neural network'
  },
  {
    id: 'rich-club-cortical-hubs',
    title: { zh: '皮質富人俱樂部核心網', en: 'Cortical Rich-Club Hubs' },
    sci: 'Rich-club organization',
    field: { zh: '連接體學', en: 'Connectomics' },
    tag: 'networks',
    body: {
      zh: '大腦高連結度的核心腦區彼此之間的互通密度，遠高於隨機預期，形成跨模態資訊整合的骨幹樞紐。犧牲局部佈線長度換取核心互連，讓感官、記憶與決策區得以在少數跳數內交會。',
      en: 'The brain’s most connected cortical hubs link densely with one another—far above random odds—forming a central integration backbone. Paying extra cable cost between key nodes keeps global hop counts short across sensory systems.'
    },
    note: {
      zh: 'van den Heuvel & Sporns (2011) 發現人類結構連接體具備顯著富人俱樂部架構，但樞紐損傷也造成高系統風險。',
      en: 'Identified by van den Heuvel & Sporns (2011); boosts global efficiency while concentrating vulnerability to hub damage.'
    },
    query: 'brain connectome rich-club organization van den Heuvel Sporns'
  },
  {
    id: 'neural-bow-tie-architecture',
    title: { zh: '代謝與訊號的領結架構', en: 'Bow-Tie Network Architecture' },
    sci: 'Fan-in · Waist · Fan-out',
    field: { zh: '系統生物學', en: 'Systems Biology' },
    tag: 'networks',
    body: {
      zh: '細胞代謝與免疫感測網路常呈現「兩端發散、中段極窄」的領結形：上百種輸入先壓縮收斂到少數共通貨幣（如 ATP、acetyl-CoA），再展開為千種輸出。收窄中介協定層讓系統容易插拔新模組而不必重寫全網。',
      en: 'Metabolic and immune pathways compress diverse inputs through a narrow waist of shared currencies—like ATP and acetyl-CoA—before fanning out to myriad outputs. Standardizing the middle layer lets modules evolve independently.'
    },
    note: {
      zh: 'Csete & Doyle (2004) 比較代謝、免疫與 TCP/IP 網路皆見領結結構，代價是中段瓶頸若受劫持便影響全域。',
      en: 'Csete & Doyle (2004) linked biological bow-ties to TCP/IP stacks; the waist streamlines evolution yet creates fragile choke points.'
    },
    query: 'bow-tie architecture metabolism Csete Doyle 2004 robustness'
  },
  {
    id: 'scale-free-metabolic-caution',
    title: { zh: '代謝網路的中心節點與迷思', en: 'Metabolic Hubs & Scale-Free Nuance' },
    sci: 'Degree distribution · Heavy tail',
    field: { zh: '網路科學', en: 'Network Science' },
    tag: 'networks',
    body: {
      zh: '細胞內水、ATP 與丙酮酸等少數代謝物參與大量反應，形成高度不均的度數分布，使隨機錯誤多半落在邊緣節點而不致命。但這份不對稱也代表針對關鍵輔酶的抑制劑極易癱瘓全域。',
      en: 'A handful of metabolites such as water, ATP, and pyruvate participate in huge numbers of reactions, cushioning random edge failures. The flip side is acute fragility when a targeted toxin disables a central cofactor.'
    },
    note: {
      zh: 'Jeong et al. (2000) 報導代謝冪律分布；後續 Broido & Clauset (2019) 指出嚴格冪律在真實網路中比早年宣稱罕見，多屬廣義厚尾分布。',
      en: 'Broido & Clauset (2019) refined earlier claims: strict power laws are rarer than broad heavy-tailed hub structures.'
    },
    query: 'metabolic network scale-free Broido Clauset 2019 heavy tail'
  },
  {
    id: 'celegans-gap-vs-chemical-net',
    title: { zh: '線蟲電突觸與化學突觸雙網', en: 'C. elegans Dual Wiring Layers' },
    sci: 'Caenorhabditis elegans',
    field: { zh: '多層網路', en: 'Multiplex Networks' },
    tag: 'networks',
    body: {
      zh: '秀麗隱桿線蟲僅有 302 顆神經元，卻疊合了兩種性質截然不同的網路：超快雙向的間隙接合（電突觸）與單向可調的化學突觸。將緊急反射與精細調節分裝在獨立通訊層，兼顧低延遲與彈性。',
      en: 'With only 302 neurons, C. elegans overlays fast bidirectional electrical gap junctions onto slower, tunable chemical synapses. Running reflexes and graded modulation on separate layers avoids signal interference.'
    },
    note: {
      zh: '線蟲也是人類首個繪出完整神經連接體（White et al. 1986）的多細胞動物，但功能性調變還包含無突觸的廣播式神經肽。',
      en: 'First complete animal connectome (White et al. 1986), later expanded to include wireless neuropeptide signaling layers.'
    },
    query: 'C. elegans connectome gap junction chemical synapse multiplex'
  },
  {
    id: 'arbuscular-mycorrhizal-trade',
    title: { zh: '叢枝菌根的雙向市場交換', en: 'Arbuscular Mycorrhizal Market' },
    sci: 'Glomeromycotina · Biological market',
    field: { zh: '共生網路', en: 'Symbiosis Networks' },
    tag: 'networks',
    body: {
      zh: '植物與叢枝菌根菌依彼此供給比例動態調配碳與磷，較慷慨的菌株獲得較多植物碳水化合物，偷懶者則被削價斷供。分散式網路靠即時雙向議價與制裁即可抑制搭便車行為。',
      en: 'Plants and arbuscular mycorrhizal fungi shift carbon and phosphorus flow toward whichever partner supplies better terms, starving stingy strains. Reciprocal rewards stabilize cooperation without any central referee.'
    },
    note: {
      zh: 'Kiers et al., Science (2011) 以同位素追蹤證實菌根共生具顯著雙向報酬選擇機制。',
      en: 'Kiers et al., Science (2011) tracked reciprocal carbon-phosphorus allocation between roots and fungi.'
    },
    query: 'arbuscular mycorrhizal biological market Kiers 2011 Science'
  },
  {
    id: 'sapwood-ring-vs-diffuse-porous',
    title: { zh: '環孔材與散孔材導水權衡', en: 'Ring- vs Diffuse-Porous Xylem' },
    sci: 'Hagen–Poiseuille law (r⁴)',
    field: { zh: '木質輸送', en: 'Wood Hydraulics' },
    tag: 'networks',
    body: {
      zh: '橡樹等環孔材依靠極粗早材導管飆高通量（流量與半徑四次方成正比），代價是冬季結冰易氣栓報銷；楓樹等散孔材用密集細管換取低故障率。效能與容錯永遠被流體物理綁在同一把天秤上。',
      en: 'Ring-porous oaks build wide spring vessels for huge flow (proportional to radius⁴) at high risk of freeze embolism, while diffuse-porous maples favor narrow tubes for steady survival. Throughput and safety share a physical seesaw.'
    },
    note: {
      zh: '導管半徑加倍可放大 16 倍流量，但發生氣穴栓塞（cavitation）與凍結失水的機率也同步劇增。',
      en: 'Doubling vessel radius lifts theoretical conductance 16-fold while sharply increasing vulnerability to cavitation bubbles.'
    },
    query: 'ring-porous diffuse-porous xylem safety efficiency trade-off'
  },
  {
    id: 'xylem-bordered-pit-valves',
    title: { zh: '導管壁紋孔膜止回安全閥', en: 'Xylem Bordered-Pit Valves' },
    sci: 'Torus–margo pit membrane',
    field: { zh: '植物水利', en: 'Plant Hydraulics' },
    tag: 'networks',
    body: {
      zh: '針葉樹導管相接處配有「盤狀閥心加透孔邊膜」的紋孔構造；正常水流輕鬆通過邊膜，一旦鄰管破裂進氣形成壓力差，閥心便瞬間被吸向孔緣封死，阻斷氣栓蔓延整棵樹。',
      en: 'Conifer tracheids connect through torus-margo pits: water passes the porous web easily, yet a pressure spike from an air bubble slams the central torus shut like a passive check valve. Local isolation saves the crown.'
    },
    note: {
      zh: '完全零電子與零肌肉的純被動流體閥門，在乾燥季節防止單管氣泡引發連鎖水柱斷裂。',
      en: 'A purely passive hydraulic flap that halts runaway embolism spreading across wood during drought.'
    },
    query: 'conifer bordered pit torus margo embolism check valve'
  },
  {
    id: 'stomatal-patchiness-coordination',
    title: { zh: '葉片氣孔的局部波浪協調', en: 'Leaf Stomatal Patchiness' },
    sci: 'Hydropassive feedback',
    field: { zh: '植物生理', en: 'Plant Physiology' },
    tag: 'networks',
    body: {
      zh: '整片葉子不見得所有氣孔同步全開或全閉，而會隨水勢與光斑形成區域群聚開合波，調節蒸散與二氧化碳吸收。將全域開關拆解為局部群控，可避免乾旱邊緣區拖累整片葉組織。',
      en: 'Leaves do not always open every stoma identically; under fluctuating light or drought they form shifting spatial patches that balance carbon uptake with water loss locally. Regional gating outperforms monolithic switches.'
    },
    note: {
      zh: '氣孔群集現象亦伴隨液壓耦合震盪，但學界也提醒局部微氣候與葉脈阻隔會放大區塊差異。',
      en: 'Driven by hydraulic coupling among neighboring pores alongside local vein supply differences.'
    },
    query: 'stomatal patchiness coordinated behavior leaf hydraulics'
  },
  {
    id: 'phloem-munch-pressure-flow',
    title: { zh: '韌皮部壓力流被動輸送', en: 'Phloem Pressure-Flow Transport' },
    sci: 'Münch hypothesis',
    field: { zh: '維管束物流', en: 'Vascular Logistics' },
    tag: 'networks',
    body: {
      zh: '植物不靠心臟幫浦運糖，而是在葉片源端主動將蔗糖裝入韌皮部吸水升壓、在根果匯端卸載降壓，利用滲透壓梯度推動整條長距離糖流。把驅動力設在起終點兩端即可讓管線保持輕巧被動。',
      en: 'Plants move sugar without a mechanical heart: leaves load sucrose to pull water and raise osmotic pressure while roots and fruits unload it, driving bulk flow passively down the gradient. Power the terminals, not the pipe.'
    },
    note: {
      zh: 'Ernst Münch 於 1930 年提出；單純木質部水分往上與韌皮部糖分往下彼此透過細胞間透水密切耦合。',
      en: 'Proposed by Ernst Münch (1930); coupled directly to neighboring xylem water potential along the stem.'
    },
    query: 'Munch pressure flow hypothesis phloem sucrose translocation'
  },
  {
    id: 'leaf-drip-tip-drainage-net',
    title: { zh: '葉脈凹槽與滴水尖導流', en: 'Rainforest Leaf Drainage Nets' },
    sci: 'Acuminate drip tip',
    field: { zh: '雨林形態', en: 'Rainforest Morphology' },
    tag: 'networks',
    body: {
      zh: '熱帶雨林許多樹葉中脈下凹並延伸為細長「滴水尖」，將雨水迅速匯集成束排離葉面，避免積水滋生藻類苔蘚遮蔽陽光並降低風雨折枝風險。微斜排水道能維持高濕環境中的系統清潔。',
      en: 'Many rainforest leaves channel rain along sunken veins off tapered drip tips, clearing standing water that would otherwise foster light-blocking epiphylls and heavy loads. Passive drainage protects active surfaces.'
    },
    note: {
      zh: '溫帶乾燥葉較少見長滴水尖；不同樹種尖長亦與葉面疏水性及葉齡相互折衝。',
      en: 'Also sheds wet weight quickly in heavy squalls, reducing branch fatigue and fungal spore dwell time.'
    },
    query: 'rainforest leaf drip tip drainage epiphylls morphology'
  },
  {
    id: 'root-architecture-foraging-plastic',
    title: { zh: '根系構型依養分梯度重排', en: 'Adaptive Root Foraging Plasticity' },
    sci: 'Lateral root proliferation',
    field: { zh: '地下網路', en: 'Belowground Networks' },
    tag: 'networks',
    body: {
      zh: '植物根系並非照死板藍圖生長：遇見磷富集的表土區便密集抽發細側根，貧瘠區則拉長主根快速穿越探索。把高密度運算資源砸在富礦區、低成本穿越沙漠，是最省碳的搜尋法。',
      en: 'Roots abandon rigid blueprints: meeting a phosphate-rich pocket triggers dense lateral branching, while barren soil induces long, frugal exploratory shoots. Invest dense infrastructure only where signal pays back.'
    },
    note: {
      zh: '如水稻的淺層根基因（DRO1 與相反的深根型）直接影響耐旱與表土搶磷能力。',
      en: 'Rice rooting angle genes such as DRO1 flip foraging depth to trade drought survival against topsoil phosphorus capture.'
    },
    query: 'root system architecture foraging plasticity nutrient patch DRO1'
  },
  {
    id: 'mangrove-aerial-root-labyrinth',
    title: { zh: '紅樹林氣生根透氣迷宮', en: 'Mangrove Pneumatophore Grid' },
    sci: 'Avicennia marina · Lenticels',
    field: { zh: '海岸生理', en: 'Coastal Physiology' },
    tag: 'networks',
    body: {
      zh: '泥灘底部極度缺氧，海茄冬等紅樹林從淺表橫根長出密密麻麻直指天空的鉛筆狀氣生根，趁退潮經皮孔吸進氧氣送往深埋根網。當底層環境封閉不通氣，就先架起分散式垂直通氣煙囪。',
      en: 'In oxygen-starved tidal mud, mangroves sprout forests of pencil-like pneumatophores that draw air through hydrophobic lenticels at low tide and pipe it downward. Build vertical snorkels wherever the substrate chokes flow.'
    },
    note: {
      zh: '表皮蠟質皮孔在漲潮時透過表面張力阻止海水灌入，讓內部海綿通氣組織維持氣體通道暢通。',
      en: 'Waterproof lenticels block seawater entry during high tide while internal aerenchyma keeps oxygen channels open.'
    },
    query: 'mangrove pneumatophores aerenchyma lenticels tidal oxygen'
  },
  {
    id: 'strangler-fig-lattice-scaffold',
    title: { zh: '絞殺榕氣根格網包裹', en: 'Strangler Fig Lattice Scaffold' },
    sci: 'Ficus · Anastomosing roots',
    field: { zh: '林冠競合', en: 'Canopy Competition' },
    tag: 'networks',
    body: {
      zh: '絞殺榕種子在宿主高枝發芽，向下垂掛氣生根抵達地面後迅速加粗並彼此融合，形成交錯網格狀中空支柱，在競爭陽光中節省大量前期樹幹木質成本。借力既存骨架佈設網格是極低耗能的搶高法。',
      en: 'Strangler figs germinate aloft on host branches, dropping slender roots that thicken and fuse into a hollow lattice cylinder once anchored. Borrowing a host scaffold sidesteps the slow cost of building a solid trunk early.'
    },
    note: {
      zh: '即使宿主樹幹最終腐朽消失，融合而成的榕樹空心網柱仍能獨立支撐龐大樹冠。',
      en: 'Once fused, the hollow root mesh remains self-supporting even long after the original host tree decays.'
    },
    query: 'strangler fig anastomosing aerial roots hollow lattice trunk'
  },
  {
    id: 'coral-gastrovascular-sharing',
    title: { zh: '珊瑚群體的腸腔水管互聯', en: 'Coral Gastrovascular Sharing' },
    sci: 'Coenosarc network',
    field: { zh: '海洋群體', en: 'Colonial Marine Biology' },
    tag: 'networks',
    body: {
      zh: '數以千計的珊瑚蟲由共肉組織下的腸腔微管彼此接通，把局部較旺的光合產物與養分泵送給陰影側或修復創傷中的個體。將單體器官透過共享管網併聯，可撫平微棲地的劇烈落差。',
      en: 'Thousands of coral polyps stay wired through shared gastrovascular canals inside coenosarc tissue, routing sugars from sunlit polyps to shaded or injured neighbors. Pooling across microhabitats smooths patchy stress.'
    },
    note: {
      zh: '受創邊緣區域在修復時常成為強大的養分匯流點，加速癒合防止藻類入侵。',
      en: 'Repair zones act as strong resource sinks, sealing skeletal damage rapidly before algae colonize.'
    },
    query: 'coral colony gastrovascular canal resource translocation'
  },
  {
    id: 'sponge-aquiferous-pumping-grid',
    title: { zh: '海綿多孔濾水網壓降配平', en: 'Sponge Aquiferous Flow Grid' },
    sci: 'Choanocyte chambers',
    field: { zh: '流體過濾', en: 'Suspension Feeding' },
    tag: 'networks',
    body: {
      zh: '海綿體表數千個進水孔通往低流速襟細胞室過濾細菌，最後匯入少數高流速出水口遠距噴射，避免把剛排出的廢水又吸回來。拉大進出流速與空間間距，才能在無神經系統下維持封閉空間衛生。',
      en: 'Sponges draw water gently across wide arrays of choanocyte chambers for filtration, then eject exhaust swiftly through narrow oscula to prevent re-filtering waste. Separating inlet and outlet speeds keeps flow clean.'
    },
    note: {
      zh: '部分深海海綿一天能泵過相當於自身體積數千至上萬倍的海水。',
      en: 'High-volume demosponges process thousands of times their own body volume of seawater daily at tiny energy cost.'
    },
    query: 'sponge aquiferous system osculum jet flow velocity filtration'
  },
  {
    id: 'bryozoan-zooid-nutrient-bus',
    title: { zh: '苔蘚蟲群體的索狀輸送線', en: 'Bryozoan Funicular Nutrient Bus' },
    sci: 'Bryozoa · Funiculus',
    field: { zh: '群體無脊椎', en: 'Colonial Invertebrates' },
    tag: 'networks',
    body: {
      zh: '固著於岩石海藻的苔蘚蟲群落，透過貫穿全體小蟲的「索狀組織」與壁孔分配養分，讓邊緣正在開拓新領土的成長個體無須自行覓食。把探索前線與補給後勤以專線解耦，加速群體擴張。',
      en: 'Sessile bryozoan colonies link individual zooids via a cellular funicular cord network that ships nutrients straight to fast-growing frontier buds. Decoupling supply lines from expansion tips speeds colonization.'
    },
    note: {
      zh: '許多群體無脊椎動物亦藉同一管道區分專司防禦或清潔的變形個體（polymorphism）。',
      en: 'Supports specialized non-feeding defensive or cleaning zooids subsidized by feeding neighbors.'
    },
    query: 'bryozoan colony funicular system nutrient transport zooids'
  },
  {
    id: 'ant-nest-chamber-topology',
    title: { zh: '蟻巢防禦與通風拓撲', en: 'Ant Nest Chamber Topology' },
    sci: 'Pogonomyrmex · Network centrality',
    field: { zh: '地下建築', en: 'Subterranean Architecture' },
    tag: 'networks',
    body: {
      zh: '收穫蟻地下巢穴並非單一直筒，而是表層多入口與中層高連通樞紐房，越往深處育幼室反而通道越細長隔離。把高周轉交會放表層、高敏感核心置深層單徑後，既便於疏散又便於死守。',
      en: 'Harvester ant nests pair branched shallow junctions near multiple exits with insulated, sparsely linked brood chambers deep below. Placing fast traffic up top and sensitive assets behind bottlenecks aids both ventilation and defense.'
    },
    note: {
      zh: 'Buhl et al. 與 Perna et al. 透過灌模與 X 光斷層掃描量化蟻巢圖論連通度與防禦力。',
      en: 'CT scans and plaster casts show ant nests balance short evacuation paths against defensible choke points.'
    },
    query: 'ant nest architecture network topology chamber centrality Buhl'
  },
  {
    id: 'leafcutter-highway-clearing',
    title: { zh: '切葉蟻的高速幹道清障', en: 'Leafcutter Cleared Trunk Trails' },
    sci: 'Atta cephalotes',
    field: { zh: '搬運物流', en: 'Foraging Logistics' },
    tag: 'networks',
    body: {
      zh: '切葉蟻不只仰賴氣味路線，還會耗工把地面枝葉石屑徹底移出寬達數十公分的直線幹道，大幅降低負重工蟻的行走阻力。提前花一次基建成本鋪平高頻主幹，長期節省的能量遠超維護開銷。',
      en: 'Leafcutter ants physically clear debris from bare highways leading to prime trees, cutting travel friction for laden carriers. One-time infrastructure work on high-traffic arteries repays itself across millions of trips.'
    },
    note: {
      zh: '清理出暢通土徑後，切葉蟻搬運速度與穩定度顯著上升，並壓低負重摔落率。',
      en: 'Cleared trunk trails speed travel dramatically while shrinking the risk of jostling prized leaf fragments.'
    },
    query: 'Atta leafcutter ant cleared trunk trails foraging efficiency'
  },
  {
    id: 'army-ant-lane-segregation',
    title: { zh: '行軍蟻三車道自發分流', en: 'Army Ant Three-Lane Traffic' },
    sci: 'Eciton burchellii',
    field: { zh: '交通動力學', en: 'Traffic Dynamics' },
    tag: 'networks',
    body: {
      zh: '行軍蟻雙向縱隊在無交警指揮下自動形成「兩側外往空手車道、中央內返負重車道」的三車道結構。只要簡單規則「撞上負重者時禮讓退向側邊」，整體對流吞吐量便立刻倍增。',
      en: 'Bidirectional army ant raids self-sort into three lanes: returning food-laden ants down the center and outbound empty ants along the flanks. One rule—step aside for heavier traffic—prevents head-on gridlock.'
    },
    note: {
      zh: 'Couzin & Franks (2003) 實測與電腦模擬證實簡單的避讓角差異足以湧現穩定分流。',
      en: 'Modeled by Couzin & Franks (2003); asymmetric turning angles alone carve stable opposing lanes.'
    },
    query: 'army ant three-lane traffic Couzin Franks 2003'
  },
  {
    id: 'acorn-ant-tandem-running',
    title: { zh: '橡果蟻雙人教學式引路', en: 'Ant Tandem-Running Feedback' },
    sci: 'Temnothorax albipennis',
    field: { zh: '資訊傳遞', en: 'Information Transfer' },
    tag: 'networks',
    body: {
      zh: '橡果蟻領路者帶著單一跟隨者找新巢時，若對方落後便立即停下，等對方輕觸腹部後才繼續前進。這套雙向確認握手協議雖然速度減半，卻確保跟隨者記住地標路線而非盲目跟隊。',
      en: 'A knowledgeable acorn ant pauses whenever its pupil stops to inspect landmarks, resuming only after an antennal tap. Explicit acknowledgment slows a single trip but builds independent navigators who can teach others.'
    },
    note: {
      zh: 'Franks & Richardson, Nature (2006) 認為此行為符合生物學上嚴格定義的「教學」（teaching）。',
      en: 'Franks & Richardson, Nature (2006): one of the clearest verified cases of true teaching in non-human animals.'
    },
    query: 'Temnothorax tandem running teaching Franks Richardson 2006'
  },
  {
    id: 'pollinator-network-nestedness',
    title: { zh: '授粉網路的巢狀冗餘結構', en: 'Nested Pollination Networks' },
    sci: 'Nested bipartite graph',
    field: { zh: '生態網路', en: 'Ecological Networks' },
    tag: 'networks',
    body: {
      zh: '植物與授粉昆蟲互利網呈現強烈「巢狀性」：少數通才物種連結廣大群體，而專才物種幾乎都依附在通才身邊，少見專才配專才。這種不對稱護網讓單一物種滅絕不易扯斷整座生態網。',
      en: 'Plant-pollinator webs are strongly nested: specialists interact mainly with abundant generalists rather than exclusively with other specialists. Core generalist backbones buffer the entire ecosystem against isolated extinctions.'
    },
    note: {
      zh: 'Bascompte et al., PNAS (2003) 分析數十組田野數據證明巢狀性普遍提升互利網路的物種存續。',
      en: 'Bascompte et al., PNAS (2003) showed nested mutualistic webs tolerate loss of rare partners far better than modular compartments.'
    },
    query: 'nestedness plant-pollinator network Bascompte 2003 PNAS'
  },
  {
    id: 'food-web-compartments-firebreak',
    title: { zh: '食物網的模組化防火牆', en: 'Food-Web Modular Firebreaks' },
    sci: 'Compartmentalization · Modularity',
    field: { zh: '系統韌性', en: 'System Resilience' },
    tag: 'networks',
    body: {
      zh: '相較互利網偏巢狀，掠食性食物網則偏「模組化」，各棲地區塊內部連結緊密、跨區橋接較少。一旦某處遭遇過度捕撈或毒害，稀疏的跨區連線能充當防火牆限制衝擊波擴散。',
      en: 'Unlike nested pollination webs, antagonistic food webs cluster into semi-isolated compartments tied by sparse bridges. Weak cross-module links act like firebreaks, slowing disturbances or pathogens from crashing the whole web.'
    },
    note: {
      zh: 'Stouffer & Bascompte (2011) 指出模組結構能在擾動發生時顯著減緩連鎖滅絕的速度與規模。',
      en: 'Stouffer & Bascompte (2011) demonstrated compartmentalization localizes cascading extinctions across food webs.'
    },
    query: 'food web modularity compartmentalization Stouffer Bascompte'
  },
  {
    id: 'mycelium-wood-electrical-spikes',
    title: { zh: '真菌菌絲的電位脈衝訊號', en: 'Fungal Electrical Spiking Trains' },
    sci: 'Pleurotus · Action-potential-like',
    field: { zh: '生物電學', en: 'Bioelectricity' },
    tag: 'networks',
    body: {
      zh: '多類木腐菌在接觸養分變動或物理刺激時，會在菌絲網路內產生緩慢起伏的類動作電位脈衝，週期長達數分鐘至數小時。雖然尚未證實等同複雜語言，卻顯示無神經網也能傳遞狀態波動。',
      en: 'Wood-decaying fungi produce slow voltage spikes rippling through hyphal webs when nutrients or stimuli change. Far from proving spoken language, they show aneural networks still relay state signals electrically.'
    },
    note: {
      zh: '學界提醒將菌絲電脈衝解讀為「菇類單字」（Adamatzky 2022）尚屬高度推測，穩健解讀應限於離子滲透與代謝協調訊號。',
      en: 'Claims of fungal “words” (Adamatzky 2022) remain speculative; consensus treats spikes as slow bioelectric transport/response signals.'
    },
    query: 'fungal mycelium electrical spikes action potential review'
  },
  {
    id: 'dolphin-signature-whistle-addr',
    title: { zh: '海豚識別哨音的點對點定址', en: 'Dolphin Signature Whistle Names' },
    sci: 'Tursiops truncatus',
    field: { zh: '通訊網路', en: 'Communication Networks' },
    tag: 'networks',
    body: {
      zh: '寬吻海豚幼年會創造專屬的頻譜輪廓哨音當作名字，同群夥伴能複製該哨音在混濁水裡精準呼喚特定個體。在無視覺座標的廣播環境裡，為每個節點配發唯一識別音才能維持群體聯繫。',
      en: 'Bottlenose dolphins invent unique whistle contours acting as names; companions mimic a specific contour to hail that individual across murky water. Unique node identifiers unlock directed addressing inside broadcast channels.'
    },
    note: {
      zh: 'King & Janik, PNAS (2013) 證實野生海豚聽見自己識別哨音複製版本時會明確回應。',
      en: 'King & Janik, PNAS (2013) showed wild dolphins answer preferentially when playback matches their own signature whistle.'
    },
    query: 'bottlenose dolphin signature whistle King Janik 2013 PNAS'
  },
  {
    id: 'sperm-whale-coda-routing',
    title: { zh: '抹香鯨氏族節奏識別碼', en: 'Sperm Whale Clan Coda Dialects' },
    sci: 'Physeter macrocephalus',
    field: { zh: '海洋通訊', en: 'Marine Communication' },
    tag: 'networks',
    body: {
      zh: '抹香鯨家族透過不同間隔節奏的咔嗒音群（coda）辨識所屬文化氏族，使大型群體即便短暫混雜仍能憑群組密碼重聚分工。輕量級的音訊標籤是長距離海洋廣播網的群組路由表。',
      en: 'Sperm whale social units emit clan-specific click-rhythm patterns (codas) that distinguish vocal cultures across vast ocean basins. Shared rhythmic tags serve as acoustic VLAN identifiers for group coordination.'
    },
    note: {
      zh: '2024 年研究進一步揭示抹香鯨 coda 可微調節奏（rubato）與裝飾音，擴大資訊表現空間。',
      en: 'Sharma et al. (2024) documented combinatorial tempo and ornamentation shifts expanding coda bandwidth.'
    },
    query: 'sperm whale coda vocal clan dialect Sharma 2024'
  },
  {
    id: 'migratory-flyway-bottlenecks',
    title: { zh: '候鳥遷徙網的驛站節點', en: 'Migratory Flyway Stopover Nodes' },
    sci: 'East Asian–Australasian Flyway',
    field: { zh: '空間生態', en: 'Spatial Ecology' },
    tag: 'networks',
    body: {
      zh: '跨半球候鳥路線並非均勻飛越，而是串聯少數關鍵濕地驛站進行補給休息。這些節點效率極高，但一旦單一關鍵潮間帶填海喪失，整條跨越十數國家的遷徙網路便會連鎖斷鏈。',
      en: 'Intercontinental bird migrations thread through a handful of irreplaceable tidal stopover hubs for refueling. Hub-and-spoke networks maximize efficiency but turn loss of a single wetland into continental disruption.'
    },
    note: {
      zh: '如黃海潮間帶泥灘即為東亞—澳大拉西亞遷徙線上多種瀕危鷸鴴科的關鍵咽喉點。',
      en: 'Yellow Sea mudflats act as critical choke-point hubs linking Arctic breeding grounds to Australian estuaries.'
    },
    query: 'migratory bird flyway stopover network vulnerability Yellow Sea'
  },
  {
    id: 'river-braiding-multi-path',
    title: { zh: '辮狀河流的多通道分洪', en: 'Braided River Multi-Channel Net' },
    sci: 'Sediment transport equilibrium',
    field: { zh: '河流地貌', en: 'Fluvial Geomorphology' },
    tag: 'networks',
    body: {
      zh: '高輸沙量的緩坡寬谷河流會自動撕裂成數十條交織改道的辮狀水道，洪水來臨時新舊河道同時開啟洩洪卸砂。允許主幹動態分裂與換線，是面對劇烈脈衝流量的自然負載平衡。',
      en: 'High-sediment rivers flowing over wide gradients split into shifting braided channels that redistribute bars and floodwater dynamically. Allowing arteries to bifurcate and re-merge absorbs wild pulse loads naturally.'
    },
    note: {
      zh: '相較束縮單一堤防渠道，辮狀河川雖佔寬大土地，卻能以砂礫移動消散能量減少潰堤災損。',
      en: 'Broad braided beds dissipate flood energy across dynamic sandbars rather than concentrating shear on a single dike.'
    },
    query: 'braided river channel network sediment discharge load balancing'
  },
  {
    id: 'delta-distributary-bifurcation',
    title: { zh: '三角洲分流網的自平衡分配', en: 'River Delta Distributary Splits' },
    sci: 'Deltaic network stability',
    field: { zh: '地貌網路', en: 'Geomorphic Networks' },
    tag: 'networks',
    body: {
      zh: '河流抵達海口減速沉積後不斷分岔形成樹狀分流網，當某條支流淤高阻力增加時，水流會自動偏轉灌入坡度較陡的相鄰支流。這種水力負回饋使整片三角洲得以長期均勻長厚。',
      en: 'Where rivers enter the sea and deposit silt, distributaries divide across the fan; whenever one branch silts up, flow naturally diverts into steeper neighbors. Hydraulic feedback paints sediment evenly over millennia.'
    },
    note: {
      zh: '現代人工築堤固定單一主河道往往阻斷了三角洲自然淤高，加劇地面沉陷與海水倒灌。',
      en: 'Hard engineering that freezes one channel cuts off natural sediment nourishment across adjacent delta lobes.'
    },
    query: 'river delta distributary network self-organization avulsion'
  },
  {
    id: 'karst-subterranean-conduits',
    title: { zh: '喀斯特地下暗河滲流網', en: 'Karst Subterranean Conduit Nets' },
    sci: 'Soluble rock dissolution',
    field: { zh: '水文地質', en: 'Hydrogeology' },
    tag: 'networks',
    body: {
      zh: '雨水沿石灰岩微裂隙滲入，凡流量稍大處溶解變快、管徑拓寬後吸引更多水流，正回饋將均質裂縫網絡雕刻成高效地下暗河幹道。物質遷移與通道寬度的雙向耦合會自動浮現主幹。',
      en: 'Slightly wider fractures in limestone carry more slightly acidic water, dissolving faster and capturing even more flow. Positive feedback between flux and aperture etches underground conduits automatically.'
    },
    note: {
      zh: '原理與黏菌管道強化極為相似，只是主體換成岩石溶解物理。',
      en: 'Follows the same flow-reinforcement instability as Physarum tubes, driven solely by rock dissolution physics.'
    },
    query: 'karst conduit network evolution dissolution positive feedback'
  },
  {
    id: 'vascular-anastomosis-healing',
    title: { zh: '微血管吻合重建繞行側支', en: 'Collateral Angiogenesis Bypass' },
    sci: 'Arteriogenesis · Shear stress',
    field: { zh: '血管再生', en: 'Vascular Remodeling' },
    tag: 'networks',
    body: {
      zh: '組織動脈阻塞後，原本流速極低的微小側支血管因血流改道剪應力驟升，內皮細胞感測到機械拉扯後立刻啟動重塑擴粗。這套由流量壓力驅動的自動旁路修復，無須神經精算每個阻塞座標。',
      en: 'When a main artery narrows, blood spills into tiny dormant bypass vessels; elevated wall shear stress triggers those conduits to widen into full detours. Mechanical feedback routes around jams without central planning.'
    },
    note: {
      zh: '心臟冠狀動脈亦具側支循環潛力，但慢性漸進狹窄比急性栓塞更有機會長出足夠旁路。',
      en: 'Gradual narrowing grants arteriogenesis time to widen functional bypasses, whereas sudden clots outpace remodeling.'
    },
    query: 'arteriogenesis collateral vessel remodeling wall shear stress'
  },
  {
    id: 'lymphatic-parallel-drainage',
    title: { zh: '淋巴網的雙軌回收系統', en: 'Lymphatic Secondary Drainage' },
    sci: 'Interstitial fluid return',
    field: { zh: '生理系統', en: 'Physiological Systems' },
    tag: 'networks',
    body: {
      zh: '脊椎動物在動脈與靜脈之外另設獨立淋巴管網，專責回收滲漏出微血管的組織液與大分子蛋白，並沿途串接淋巴結濾查病原。將廢液回流與安全稽核併入旁路軌道，不塞爆高速血幹道。',
      en: 'Alongside arteries and veins, vertebrates run a separate lymphatic network to drain leaked fluid and macromolecules through immune checkpoints. Putting recovery and auditing on a secondary bus keeps highways uncluttered.'
    },
    note: {
      zh: '大腦過往被認為無淋巴管，直到 2015 年發現硬腦膜淋巴管與類淋巴清除系統（glymphatic system）。',
      en: 'Louveau et al., Nature (2015) revised textbooks by charting meningeal lymphatic vessels draining the brain.'
    },
    query: 'lymphatic system secondary drainage meningeal lymphatics 2015'
  },
  {
    id: 'enteric-nervous-autonomous-net',
    title: { zh: '腸道神經系統的邊緣自治', en: 'Enteric Nervous Edge Computing' },
    sci: 'Enteric nervous system (ENS)',
    field: { zh: '神經解剖', en: 'Neuroanatomy' },
    tag: 'networks',
    body: {
      zh: '消化道內壁鋪設數億顆神經元，組成獨立運作的「第二大腦」，即使切斷迷走神經仍能獨自協調蠕動、分泌與血流。高頻例行任務下放給邊緣網處理，中樞才不會被每口食物的細節淹沒。',
      en: 'Lining the gut sit hundreds of millions of neurons able to coordinate peristalsis and secretion even without vagus input. Offloading routine high-frequency control to edge clusters spares the central brain from saturation.'
    },
    note: {
      zh: '人體腸道神經元數量級相當於貓隻整顆大腦的神經元總數，透過迷走神經與中樞雙向匯報摘要。',
      en: 'Comparable in neuron count to a cat brain; the vagus nerve carries mostly compressed upward summaries to the brainstem.'
    },
    query: 'enteric nervous system second brain autonomous peristalsis'
  },
  {
    id: 'immune-germinal-center-search',
    title: { zh: '淋巴濾泡的親和力演化迴圈', en: 'Germinal Center Affinity Loop' },
    sci: 'Somatic hypermutation',
    field: { zh: '免疫網路', en: 'Immunology' },
    tag: 'networks',
    body: {
      zh: '抗體 B 細胞在淋巴結生發中心反覆突變並競逐樹突細胞上的有限抗原，勝出者獲 T 細胞許可存活繁殖，敗者凋亡清除。在極小密閉區內跑高頻篩選迴圈，兩週內即可逼出高精準適配方案。',
      en: 'Inside lymph-node germinal centers, B cells mutate rapidly and compete to grab scarce antigen for survival signals from helper T cells. Confined rapid iteration crafts high-affinity solutions within days.'
    },
    note: {
      zh: '由 MacFarlane Burnet 選殖選擇理論延伸；生發中心如微縮演化加速器。',
      en: 'Acts as a miniature accelerated Darwinian laboratory inside secondary lymphoid organs.'
    },
    query: 'germinal center somatic hypermutation affinity maturation'
  },
  {
    id: 'plant-systemic-acquired-signal',
    title: { zh: '植物系統性警報的波浪擴散', en: 'Plant Systemic Calcium & Electric Waves' },
    sci: 'GLR · Glutamate-like receptors',
    field: { zh: '植物訊號', en: 'Plant Signaling' },
    tag: 'networks',
    body: {
      zh: '阿拉伯芥單片葉遭毛毛蟲咬傷後，麩胺酸濃度升高會觸發鈣離子與電位波沿維管束在兩分鐘內傳遍全株，啟動未受襲葉片的防禦毒素。局部創傷靠共享管線廣播，讓全系統預先拉起防線。',
      en: 'When a caterpillar bites one Arabidopsis leaf, leaking glutamate triggers a calcium wave racing along veins to prime distal leaves within minutes. Shared plumbing doubles as a fast campus-wide alarm wire.'
    },
    note: {
      zh: 'Toyota et al., Science (2018) 透過螢光鈣成像即時捕捉植物全身傷訊傳播速度可達每秒 1 毫米。',
      en: 'Toyota et al., Science (2018) imaged systemic glutamate-triggered calcium waves crossing entire plants.'
    },
    query: 'Arabidopsis glutamate calcium wave defense Toyota 2018 Science'
  },
  {
    id: 'bacterial-nanowire-electron-net',
    title: { zh: '地桿菌奈米導線共享呼吸', en: 'Bacterial Nanowire Electron Grid' },
    sci: 'Geobacter sulfurreducens',
    field: { zh: '微生物電學', en: 'Microbial Electrics' },
    tag: 'networks',
    body: {
      zh: '厭氧泥層中的地桿菌與電纜細菌能透過數微米長的導電蛋白纖維將代謝電子一路傳遞給遠端含氧區或礦物鐵，讓整個微生物群落共用同一個末端電子受體。基礎設施跨細胞拉線能突破微棲地瓶頸。',
      en: 'Mud-dwelling Geobacter and cable bacteria wire electrons across micrometers—or centimeters in cable bacteria—toward distant oxygen or iron sinks. Pooling electron transport lets communities breathe across anoxic barriers.'
    },
    note: {
      zh: '近年電子顯微鏡發現某些地桿菌的導電纖維實際由含血紅素的細胞色素 OmcS 堆疊構成。',
      en: 'Cryo-EM showed key conductive filaments in Geobacter consist of stacked heme-rich OmcS cytochromes.'
    },
    query: 'Geobacter cable bacteria electron transport nanowire OmcS'
  },
  {
    id: 'quorum-sensing-diffusive-bus',
    title: { zh: '細菌群感效應的化學廣播', en: 'Bacterial Quorum-Sensing Bus' },
    sci: 'Acyl-homoserine lactone (AHL)',
    field: { zh: '微生物社會', en: 'Microbial Sociology' },
    tag: 'networks',
    body: {
      zh: '細菌不斷分泌低成本訊號分子，只有當族群密度越過門檻、累積濃度夠高時才同步開啟生物膜或發光基因。先確認同伴規模足夠才付出高昂行動成本，能避免少數先鋒白白浪費資源。',
      en: 'Bacteria release cheap autoinducer molecules continuously, unlocking costly group traits like biofilms or bioluminescence only once concentration passes a quorum. Density checks prevent futile solo investments.'
    },
    note: {
      zh: '首次在費氏弧菌（Vibrio fischeri）與夏威夷短尾烏賊發光器官共生體中被完整解碼。',
      en: 'Classic model: Vibrio fischeri illuminating the Hawaiian bobtail squid light organ only at high cell density.'
    },
    query: 'bacterial quorum sensing Vibrio fischeri autoinducer biofilm'
  },
  {
    id: 'slime-mold-multi-food-compromise',
    title: { zh: '黏菌平衡風險與路徑的權衡', en: 'Slime Mold Risk-Aware Routing' },
    sci: 'Physarum · Light-avoidance cost',
    field: { zh: '網路決策', en: 'Network Decision' },
    tag: 'networks',
    body: {
      zh: '在模擬光照懲罰區的情境下，多頭絨泡菌不會死守最短幾何直線，而會主動拉長路徑繞開強光風險區。這顯示單純管徑壓力方程只要混入局部阻尼係數，即可完成多目標風險權衡。',
      en: 'When strong light penalizes exposed regions, Physarum bends transport tubes longer to skirt hazardous zones rather than taking the shortest line. Adding local friction terms turns flow physics into risk-aware routing.'
    },
    note: {
      zh: 'Nakagaki 等人多次實驗證明局部環境抑制會直接映射進黏菌最終穩態幾何圖形。',
      en: 'Demonstrated across maze and illumination experiments by Nakagaki and colleagues.'
    },
    query: 'Physarum polycephalum risk avoidance light routing Nakagaki'
  },
  {
    id: 'honeycomb-communication-dancefloor',
    title: { zh: '蜂巢熱力與舞蹈資訊區分流', en: 'Beehive Dance-Floor Zoning' },
    sci: 'Apis mellifera · Nest layout',
    field: { zh: '空間通訊', en: 'Spatial Organization' },
    tag: 'networks',
    body: {
      zh: '蜜蜂並非把整座蜂巢混成一片，而是把搖擺舞資訊中心固定在靠近出口的「舞蹈區」，將幼蟲恆溫核心藏在內層，蜂蜜則環繞外緣絕熱。空間分區把高干擾通訊與高穩定產能徹底隔開。',
      en: 'Honeybees concentrate waggle-dance traffic onto a narrow vestibule near the entrance, insulating steady brood chambers deep inside behind outer honey buffers. Zoning isolates noisy messaging from temperature-sensitive core work.'
    },
    note: {
      zh: 'Seeley 指出蜂巢外圈蜜房同時兼作熱容量緩衝，減緩晝夜溫差傳導進育兒區。',
      en: 'Outer honey caps double as thermal mass, damping day-night swings around the stable 34–35°C brood nest.'
    },
    query: 'honeybee nest spatial organization dance floor thermal brood'
  },
  {
    id: 'meerkat-sentinel-relay-net',
    title: { zh: '狐獴放哨的交替覆蓋網', en: 'Meerkat Rotating Sentinel Watch' },
    sci: 'Suricata suricatta',
    field: { zh: '警報網路', en: 'Sentinel Networks' },
    tag: 'networks',
    body: {
      zh: '狐獴群體覓食時，總有一隻飽食的個體爬上高點放哨，不時發出低聲安全訊號；其他同伴放心低頭挖蟲，等牠下崗自有下一位接班。透過低頻心跳封包取代沉默猜疑，能釋放整群專注度。',
      en: 'While meerkats forage head-down, a satiated sentinel climbs a mound and emits soft rhythmic “all-clear” calls until relieved. Quiet heartbeat pings spare every other worker from constantly scanning the horizon.'
    },
    note: {
      zh: '研究顯示放哨者多半是已吃飽者，降低其當下機會成本，兼顧個人安全與群體警戒效率。',
      en: 'Clutton-Brock et al. (1999) showed well-fed meerkats take sentinel shifts most readily, lowering personal foraging cost.'
    },
    query: 'meerkat sentinel watchdog song Clutton-Brock 1999 Science'
  },
  {
    id: 'alarm-eavesdropping-multispecies',
    title: { zh: '跨物種竊聽的免費預警網', en: 'Cross-Species Alarm Eavesdropping' },
    sci: 'Mixed-species foraging flocks',
    field: { zh: '資訊生態', en: 'Information Ecology' },
    tag: 'networks',
    body: {
      zh: '森林裡許多鳥類、松鼠甚至蜥蜴會直接解碼他種生物的掠食警報，無須各自維持高密度的哨兵人力。只要介面訊號夠清晰一致，開放的共享事件匯流排就能倍增整片棲地的偵測半徑。',
      en: 'Forest birds, squirrels, and even lizards eavesdrop on neighboring species’ alarm calls, multiplying surveillance coverage without multiplying guards. Legible shared alerts turn disparate neighbors into one early-warning mesh.'
    },
    note: {
      zh: '部分物種如紅隼尾捲尾鳥（fork-tailed drongo）甚至會逆向利用跨物種信任，偶爾假叫搶食。',
      en: 'Fork-tailed drongos exploit this trust by emitting deceptive alarms to steal scraps from meerkats and babblers.'
    },
    query: 'cross-species alarm call eavesdropping mixed flock drongo'
  },
  {
    id: 'seed-dispersal-stepping-stones',
    title: { zh: '生態跳島的連通關鍵節點', en: 'Habitat Stepping-Stone Links' },
    sci: 'Metapopulation connectivity',
    field: { zh: '景觀生態', en: 'Landscape Ecology' },
    tag: 'networks',
    body: {
      zh: '當大片森林被農地切割成碎片，即使只是幾排殘留綠樹或小型公園，也能作為「跳島」讓鳥類與昆蟲跨越沙漠化矩陣交流基因。微小的中繼節點往往比擴張單一孤島更能阻止近親衰退。',
      en: 'When forests fragment, small patches or hedgerows act as stepping stones letting dispersers hop across hostile farmland to swap genes. Cheap relay nodes often preserve connectivity better than enlarging isolated islands.'
    },
    note: {
      zh: '源自 MacArthur & Wilson 島嶼生物地理學與 Hanski 統合族群（metapopulation）理論的延伸應用。',
      en: 'Core principle of landscape ecology and Hanski’s metapopulation persistence theory.'
    },
    query: 'habitat stepping stones landscape connectivity metapopulation'
  },
  {
    id: 'salmon-stream-dendritic-gene',
    title: { zh: '樹狀水系的單向基因匯流', en: 'Dendritic River Gene Flow' },
    sci: 'Dendritic ecological network',
    field: { zh: '族群遺傳', en: 'Population Genetics' },
    tag: 'networks',
    body: {
      zh: '樹狀河川網裡，上游小支流的族群互相隔離易累積獨特基因變異，越往下游匯流處多樣性越集中。高邊際多樣性藏在末梢分枝，而系統抗災備援庫則賴下游總匯統合保存。',
      en: 'In dendritic stream networks, isolated headwater branches accumulate distinct local variants while downstream confluences mix diversity. Peripheral isolation breeds novelty; central junctions store combined options.'
    },
    note: {
      zh: '因此河流保育若只守下游主幹而忽略上游支流，會悄悄喪失物種面對變遷的隱藏適應庫。',
      en: 'Conservation of headwater branches safeguards hidden genetic variation lost if focus stays only on mainstems.'
    },
    query: 'dendritic river network genetic diversity headwaters Altermatt'
  },
  {
    id: 'ocean-gyre-drift-highways',
    title: { zh: '海洋環流的高速免費物流線', en: 'Ocean Gyre Drift Highways' },
    sci: 'Boundary currents · Pelagic drift',
    field: { zh: '海洋物理', en: 'Physical Oceanography' },
    tag: 'networks',
    body: {
      zh: '海龜幼體、椰子種子與鰻魚苗不必耗盡體力硬划橫渡大洋，而是精準切入黑潮與北大西洋環流等穩定洋流通道，把全球尺度的風應力與地轉力量當作零燃料運輸帶。',
      en: 'Turtle hatchlings, floating seeds, and eel larvae ride major currents such as the Kuroshio and Gulf Stream like free conveyor belts. Entering persistent planetary flows beats brute-force propulsion across oceans.'
    },
    note: {
      zh: '但洋流匯聚帶同時也將人類流失的微塑膠集中鎖進五大海洋垃圾環流區。',
      en: 'The same convergence mechanics trap buoyant human plastic debris inside subtropical ocean gyres.'
    },
    query: 'ocean gyre boundary current dispersal loggerhead eel larvae'
  },
  {
    id: 'thermal-highway-soaring-routes',
    title: { zh: '地形熱對流的無動力空路', en: 'Thermal Updraft Skyways' },
    sci: 'Ridge lift · Thermals',
    field: { zh: '遷徙生態', en: 'Migration Ecology' },
    tag: 'networks',
    body: {
      zh: '鷹隼與白鸛遷徙時幾乎不飛直線穿越大海，而會大幅繞道陸橋山脈，沿陽光烘暖的陸面升起的熱對流柱一路盤旋借力。選擇較長但有持續補給能源的航線，比幾何最短距離更省能量。',
      en: 'Broad-winged raptors and storks detour long miles around open water to ride warm land thermals and ridge updrafts across narrow straits. The energetically cheapest route is seldom the shortest line on a map.'
    },
    note: {
      zh: '地中海的直布羅陀海峽、博斯普魯斯海峽與台灣恆春半島皆屬世界級猛禽熱氣流窄口。',
      en: 'Major bottlenecks include Gibraltar, the Bosphorus, and southern Taiwan’s Hengchun Peninsula.'
    },
    query: 'raptor migration thermal soaring land bridge detour energetics'
  },
  {
    id: 'whale-sofar-sound-channel',
    title: { zh: '深海低速聲道超遠傳播', en: 'SOFAR Deep-Ocean Sound Channel' },
    sci: 'Sound fixing and ranging',
    field: { zh: '海洋聲學', en: 'Ocean Acoustics' },
    tag: 'networks',
    body: {
      zh: '海洋約一公里深處因溫度遞減與壓力遞增交錯形成聲速極小層，低頻聲波在此被上下折射困住，讓長鬚鯨與藍鯨的低吟得以傳播數百甚至數千公里。善用物理波導能大幅降低廣播功率門檻。',
      en: 'Roughly 1 km down, ocean temperature and pressure carve a sound-speed minimum layer that bends low-frequency waves inward, turning seawater into a natural waveguide. Exploiting passive waveguides multiplies broadcast range.'
    },
    note: {
      zh: '實際傳播距離依海底地形與現代航運低頻噪音大幅波動；二戰與冷戰時期亦曾用來偵測遠洋訊號。',
      en: 'Actual whale call ranges vary strongly with bathymetry and modern shipping noise masking low-frequency bands.'
    },
    query: 'SOFAR channel whale low-frequency acoustics waveguide'
  },
  {
    id: 'brain-default-mode-idle-hub',
    title: { zh: '靜息狀態預設模式的背景網', en: 'Default Mode Network Idling' },
    sci: 'DMN · Intrinsic connectivity',
    field: { zh: '神經系統', en: 'Neural Systems' },
    tag: 'networks',
    body: {
      zh: '當人類停下外部任務發呆時，大腦並非全面休眠，而是切回預設模式網路整理記憶、模擬未來情境與維護全域連結。離線背景排程與低峰資料重組，與前景任務執行同樣不可或缺。',
      en: 'At rest, the brain shifts from task-positive circuits into the Default Mode Network, rehearsing scenarios and consolidating memory. Background defragmentation during idle windows keeps foreground execution sharp.'
    },
    note: {
      zh: 'Raichle et al., PNAS (2001) 正式定名 DMN，發現靜息時大腦仍耗用接近清醒任務時絕大部分基線能量。',
      en: 'Named by Raichle et al., PNAS (2001); resting brain metabolism remains remarkably close to active task levels.'
    },
    query: 'default mode network Raichle 2001 intrinsic brain energy'
  },
  {
    id: 'placenta-dual-nonmixing-grid',
    title: { zh: '胎盤雙循環不混合交換網', en: 'Placental Non-Mixing Exchange' },
    sci: 'Chorionic villi interface',
    field: { zh: '發育生理', en: 'Developmental Physiology' },
    tag: 'networks',
    body: {
      zh: '母體與胎兒血管在胎盤絨毛處高度摺疊貼近，進行氣體與養分交換卻始終維持各自獨立的閉合血路，阻隔血型衝突與多數病原。最大化介面接觸面積同時嚴守隔離邊界，兼顧吞吐與安全。',
      en: 'Maternal and fetal bloodstreams press across folded placental villi to trade oxygen and nutrients without ever directly mixing, preventing immune rejection and many pathogens. Maximize interface surface while enforcing hard isolation.'
    },
    note: {
      zh: '靈長類與囓齒類屬血絨毛膜胎盤，仍具精細主動受體轉運通道讓母體抗體 IgG 跨界庇護新生兒。',
      en: 'Selective FcRn receptors ferry protective maternal IgG antibodies across the otherwise tight cellular barrier.'
    },
    query: 'placenta chorionic villi nutrient exchange barrier non-mixing'
  },
  {
    id: 'fetal-foramen-ovale-bypass',
    title: { zh: '胎兒卵圓孔的臨時旁路', en: 'Fetal Foramen Ovale Bypass' },
    sci: 'Shunt routing switch',
    field: { zh: '循環發育', en: 'Circulatory Development' },
    tag: 'networks',
    body: {
      zh: '尚未呼吸空氣的胎兒肺部阻力極高，心臟於是以卵圓孔與動脈導管直接跳過肺部，將帶氧血送往大腦與軀幹；出生第一口呼吸讓肺壓驟降後，薄膜瓣瞬間自動關閉並永久癒合。為過渡階段設一組壓差自閉旁路。',
      en: 'Before birth, uninflated lungs resist flow, so fetal shunts bypass the lungs to rush oxygenated blood to the brain; the first breath reverses pressure and slams the flap shut permanently. Design transitional bypasses to auto-close.'
    },
    note: {
      zh: '在少數成人中卵圓孔未完全閉合（PFO），大多數情況無害但少見情況與反常栓塞相關。',
      en: 'A patent foramen ovale persists benignly in roughly a quarter of adults, reflecting its flap-valve anatomy.'
    },
    query: 'fetal circulation foramen ovale ductus arteriosus birth transition'
  },
  {
    id: 'nephron-glomerular-filter-array',
    title: { zh: '腎元百萬並聯濾洗網', en: 'Nephron Parallel Filter Array' },
    sci: 'Glomerulus · Loop of Henle',
    field: { zh: '器官架構', en: 'Organ Architecture' },
    tag: 'networks',
    body: {
      zh: '單顆人類腎臟藏有約百萬個完全相同的微型腎元並聯運作：先無差別粗濾血漿，再依身體當下狀態精準回吸所需水鹽。寧可用大量可獨立故障的標準微模組，也不做一個無法維修的巨型精濾機。',
      en: 'Each human kidney runs roughly a million identical nephrons in parallel—indiscriminately filtering plasma before selectively reclaiming what is needed. Standardized parallel units tolerate steady wear across a lifetime.'
    },
    note: {
      zh: '先全部過濾再選擇性回收的「寬進嚴留」策略，讓人體無須為每種未知新毒物個別設計專屬排泄通道。',
      en: 'Filter-everything-then-reclaim-essentials clears novel foreign chemicals without evolving dedicated pumps for each.'
    },
    query: 'nephron parallel filtration selective reabsorption evolution'
  },
  {
    id: 'spider-silk-signal-web-line',
    title: { zh: '蜘蛛網兼任振動感測匯流排', en: 'Spider Web Vibrational Sensor Bus' },
    sci: 'Araneus · Biotremology',
    field: { zh: '感官拓撲', en: 'Sensory Topology' },
    tag: 'networks',
    body: {
      zh: '視力極弱的結網蜘蛛將絲線同時當作捕捉工具與遠端感測網路：獵物撞擊、微風噪音與求偶訊號沿放射絲張力差異傳回足端，牠還能主動拉緊某條絲來「調頻」鎖定特定位置。結構即介面。',
      en: 'Nearly blind orb weavers treat their web as an external sensory array, reading tension-tuned vibrations to pinpoint prey, wind, or mates. Merging physical structure with sensor wiring avoids building costly eyes.'
    },
    note: {
      zh: '研究顯示蜘蛛透過調整不同放射絲的預應力張度，主動改變特定頻段的振動靈敏度。',
      en: 'Mortimer et al. showed spiders actively tune radial silk tension to filter noise from prey signatures.'
    },
    query: 'spider orb web vibration sensory tuning Mortimer biotremology'
  },
  {
    id: 'ant-nest-temperature-tunnels',
    title: { zh: '白蟻與蟻丘的地下熱管網', en: 'Ant Vertical Thermal Shafts' },
    sci: 'Solenopsis · Microclimate grid',
    field: { zh: '環境調控', en: 'Microclimate Control' },
    tag: 'networks',
    body: {
      zh: '沙漠與草原蟻群依深度挖出分層溫濕室網，白天將卵移往下層避暑，夜間再搬往上層借餘熱孵化。與其耗能製造空調，不如沿著天然垂直地溫梯度調度負載搬遷。',
      en: 'Ground-nesting ants excavate stacked rooms down the soil’s natural temperature gradient, ferrying brood deeper by noon and upward at dusk. Moving assets along an ambient gradient beats generating artificial climate control.'
    },
    note: {
      zh: '多數蟻種每天固定進行兩次小規模垂直搬遷以維持幼蟲處於最適發育溫區。',
      en: 'Daily brood shuttling tracks soil isotherms with negligible energetic cost compared to active heating.'
    },
    query: 'ant nest brood translocation vertical thermal gradient'
  },
  {
    id: 'bat-roost-information-center',
    title: { zh: '蝙蝠棲所的覓食情報交換', en: 'Bat Roost Information Hubs' },
    sci: 'Nycticeius humeralis',
    field: { zh: '社會資訊網', en: 'Social Information' },
    tag: 'networks',
    body: {
      zh: '部分群棲蝙蝠夜裡在樹洞或洞穴聚居，覓食失敗的個體黎明前後會跟隨滿腹歸巢的同伴飛往同一富饒蟲區。共享高流動性休息節點讓分散的探索者彼此共享負載觀測結果。',
      en: 'Roosting bats pool reconnaissance implicitly: unsuccessful foragers follow well-fed roostmates back toward productive insect swarms the next evening. Shared home nodes turn independent scouts into a loose sensor swarm.'
    },
    note: {
      zh: '此「情報中心假說」（Information Centre Hypothesis）由 Ward & Zahavi (1973) 提出，在海鳥、烏鴉與部分蝙蝠中獲田野支持。',
      en: 'Ward & Zahavi (1973); evidence is strongest in specific bats, corvids, and colonial seabirds rather than all roosts.'
    },
    query: 'information center hypothesis bat roost following Ward Zahavi'
  },
  {
    id: 'bee-stop-signal-negative-loop',
    title: { zh: '蜜蜂碰撞停止訊號抑塞', en: 'Bee Stop-Signal Congestion Control' },
    sci: 'Apis mellifera · Vibratory buzz',
    field: { zh: '負回饋控制', en: 'Negative Feedback' },
    tag: 'networks',
    body: {
      zh: '當某片花叢發生掠食威脅或過於擁擠時，歸巢蜜蜂會用頭輕撞正在跳舞推薦該處的同伴並發出短震動「停止訊號」。正回饋發現好路徑，負回饋壓制過熱擁塞，兩者成對才不會讓系統暴走。',
      en: 'If a flower patch becomes dangerous or overcrowded, returning honeybees head-butt dancers advertising it with a brief inhibitory buzz. Pairing waggle promotion with stop signals prevents herd stampedes.'
    },
    note: {
      zh: 'Nieh (2010) 實測證實停止訊號精準抑制針對高風險或塞車花源的進一步募兵。',
      en: 'Nieh, Current Biology (2010) showed stop signals selectively dampen recruitment to risky or jammed patches.'
    },
    query: 'honeybee stop signal negative feedback Nieh 2010'
  },
  {
    id: 'leaf-stomata-vein-proximity',
    title: { zh: '葉脈密度決定光合上限', en: 'Vein Density Sets Gas Ceiling' },
    sci: 'Angiosperm vein density',
    field: { zh: '植物演化', en: 'Plant Evolution' },
    tag: 'networks',
    body: {
      zh: '白堊紀被子植物崛起的一大祕密是把葉脈密度拉升為蕨類與裸子植物的三到四倍，大幅縮短水分從導管擴散到葉肉細胞的距離，才能長期撐開氣孔吸收二氧化碳。想拉高系統產能，得先加密末梢補給網。',
      en: 'Flowering plants surged during the Cretaceous after packing leaf veins three to four times denser than ferns, shortening the dry gap to photosynthesizing cells. Throughput spikes require denser last-mile delivery first.'
    },
    note: {
      zh: 'Brodribb & Feild (2010) 透過化石與現生葉片證實高葉脈密度與高光合速率緊密連動。',
      en: 'Brodribb & Feild (2010) linked rising fossil vein density directly to the angiosperm productivity surge.'
    },
    query: 'angiosperm leaf vein density photosynthesis Brodribb Feild'
  },
  {
    id: 'coral-bleaching-network-break',
    title: { zh: '熱壓力下的共生網解耦止損', en: 'Thermal Decoupling in Bleaching' },
    sci: 'Symbiodiniaceae expulsion',
    field: { zh: '共生邊界', en: 'Symbiosis Limits' },
    tag: 'networks',
    body: {
      zh: '海水過熱時共生藻開始產出大量具毒性的活性氧，珊瑚蟲為避免自身組織受損而主動逐出共生藻形成白化。當合作夥伴由收益轉為毒害，切斷介面往往是當下保命的急診手段，雖然長期會挨餓。',
      en: 'Under heat stress, symbiotic algae leak damaging reactive oxygen, prompting corals to expel them and bleach. Severing a poisoned partnership preserves immediate survival—though prolonged divorce risks starvation.'
    },
    note: {
      zh: '近年升溫頻率高於珊瑚重新接回耐熱共生藻株的恢復週期，造成大堡礁等區域大規模死亡。',
      en: 'Repeated marine heatwaves now outpace the window corals need to re-acquire heat-tolerant algae.'
    },
    query: 'coral bleaching reactive oxygen expulsion decoupling mechanism'
  },
  {
    id: 'sponge-glass-fiber-optics',
    title: { zh: '深海玻璃海綿光纖骨架網', en: 'Sponge Biosilica Optical Fibers' },
    sci: 'Euplectella aspergillum',
    field: { zh: '生物光學', en: 'Biophotonics' },
    tag: 'networks',
    body: {
      zh: '維納斯花籃海綿在低溫深海合成的二氧化矽骨針，折射率剖面與人類通訊光纖極為相似，既能當作極堅韌的分級承重網架，也能沿柱導引微弱光線。一條結構同時扛下力學與光訊號兩條線路。',
      en: 'The deep-sea glass sponge grows silica spicules with core-clad refractive gradients resembling telecom fiber optics, doubling as tough structural lattices and light guides. Dual-purpose spines cut total build mass.'
    },
    note: {
      zh: 'Aizenberg et al., Science (2005) 揭示其七層分級桁架結構兼具極高抗屈曲能力與優異光導特性。',
      en: 'Analyzed by Aizenberg et al., Science (2005) for both hierarchical strength and fiber-optic light transmission.'
    },
    query: 'Euplectella aspergillum biosilica optical fiber Aizenberg 2005'
  },
  {
    id: 'fungal-cord-transport-surge',
    title: { zh: '菌索通道應對資源爆發', en: 'Fungal Cord Network Thickening' },
    sci: 'Basidiomycete mycelial cords',
    field: { zh: '森林真菌', en: 'Forest Mycology' },
    tag: 'networks',
    body: {
      zh: '當木腐菌的纖細菌絲遭遇一大塊新倒木時，牠不會把整片土層全面增厚，而只把連通新糧倉的那幾條通路加粗成韌性極強的「菌索」，同時回收其他閒置支線的氮磷。集中資源強化高報酬主幹。',
      en: 'When wood-decay fungi strike a large fallen log, they bundle only the linking hyphae into thick transport cords while dismantling unprofitable side branches to salvage nitrogen. Consolidate capacity on proven corridors.'
    },
    note: {
      zh: 'Boddy 等人實驗顯示大型菌索網可橫跨數十公尺林床，在枯木群間調度養分。',
      en: 'Boddy and colleagues mapped foraging cord networks reallocating nutrients rapidly across forest floors.'
    },
    query: 'basidiomycete mycelial cord network foraging reallocation Boddy'
  },
  {
    id: 'brain-white-matter-myelin-delay',
    title: { zh: '髓鞘厚度調校訊號同步到達', en: 'Myelin Tuning for Arrival Timing' },
    sci: 'Saltatory conduction · Myelin',
    field: { zh: '神經傳輸', en: 'Neural Timing' },
    tag: 'networks',
    body: {
      zh: '大腦並不是讓所有長距離軸突跑同樣速度，而是調整絕緣髓鞘的厚度與結節間距，讓不同長度的遠近訊號能同時抵達終點神經元。精準時序同步往往比單純追求極速更關鍵。',
      en: 'Brains vary myelin sheath thickness across axons so signals traveling unequal distances arrive simultaneously at target circuits. Reliable arrival timing beats maximizing raw speed on one isolated cable.'
    },
    note: {
      zh: '聽覺系統利用類似的微秒級延遲線（Jeffress model）定位聲源來自左右哪一側。',
      en: 'Parallel delay lines in the brainstem localize sounds using microsecond arrival offsets.'
    },
    query: 'myelin thickness conduction velocity arrival timing synchrony'
  },
  {
    id: 'hepatic-portal-detox-hub',
    title: { zh: '肝門靜脈的集中安檢閘門', en: 'Hepatic Portal First-Pass Gate' },
    sci: 'Vena portae hepatis',
    field: { zh: '器官拓撲', en: 'Organ Topology' },
    tag: 'networks',
    body: {
      zh: '腸道吸收的所有養分、藥物與潛在毒素不直接灌入全身循環，而是統一先經肝門靜脈匯入肝臟做過濾與化學處理後，才准許進入心臟配送。集中化入口閘道大幅壓低後端器官的防禦負擔。',
      en: 'Nutrients, microbes, and toxins absorbed from the gut route first through the hepatic portal vein to the liver before entering general circulation. A mandatory ingress gateway spares downstream organs from raw exposure.'
    },
    note: {
      zh: '藥理學所謂「首渡效應」（first-pass metabolism）正源於此一集中解毒拓撲設計。',
      en: 'First-pass metabolism in pharmacology reflects this architectural bottleneck shielding systemic circulation.'
    },
    query: 'hepatic portal vein first-pass metabolism gateway topology'
  },
  {
    id: 'placental-cotyledon-parallel',
    title: { zh: '胎盤葉狀微區並聯保險', en: 'Placental Cotyledon Partitioning' },
    sci: 'Cotyledon subunits',
    field: { zh: '發育結構', en: 'Developmental Structure' },
    tag: 'networks',
    body: {
      zh: '人類胎盤並不是一整塊連續無隔的交換海綿，而是切割為十餘至數十個獨立供血的「胎盤小葉」，單一微小區域發生梗塞也不會拖垮整座器官。把關鍵資產切塊獨立供電，是抗局部毀損的通則。',
      en: 'Human placentas partition exchange tissue into ~15–20 semi-independent vascular lobes (cotyledons) so small focal clots rarely compromise the whole organ. Compartmentalizing vital services limits blast radius.'
    },
    note: {
      zh: '每個胎盤小葉擁有獨立的母體螺旋動脈入口與胎兒微血管絨毛樹，互不嚴重干擾。',
      en: 'Each lobe houses dedicated maternal inflow and fetal capillary trees, isolating localized wear.'
    },
    query: 'placental cotyledon vascular compartmentalization redundancy'
  },
  {
    id: 'retina-parallel-feature-lanes',
    title: { zh: '視網膜先平行解構再傳大腦', en: 'Retinal Pre-Processing Channels' },
    sci: 'On/Off ganglion pathways',
    field: { zh: '視覺網路', en: 'Visual Pathways' },
    tag: 'networks',
    body: {
      zh: '眼睛並不是傻傻將原始像素串流塞給大腦，而是在視網膜內先透過十餘種神經節細胞分流提取邊緣、亮度差、色彩與運動方向，大幅壓縮視神經頻寬。在感測端做預處理能省去龐大骨幹通訊成本。',
      en: 'Instead of streaming raw pixels, the retina pre-splits imagery into specialized ganglion channels for motion, contrast, edges, and color before entering the optic nerve. Edge compression drastically trims backbone load.'
    },
    note: {
      zh: '人類單眼約有 1.2 億個感光細胞，卻僅靠約 100 萬條視神經纖維輸出——天然百倍壓縮管線。',
      en: 'Roughly 120 million photoreceptors compress into ~1 million optic nerve fibers per eye.'
    },
    query: 'retina parallel pathways ganglion cell bandwidth compression'
  },
  {
    id: 'mammal-lymph-node-checkpoints',
    title: { zh: '淋巴結分散式安檢串接', en: 'Cascaded Lymph-Node Checkpoints' },
    sci: 'Regional sentinel drainage',
    field: { zh: '防禦網路', en: 'Defense Networks' },
    tag: 'networks',
    body: {
      zh: '免疫系統將數百顆淋巴結分層部署在四肢、頸部、腋窩與腹股溝等必經匯流口，從指尖侵入的病原必須連過多道不同站點篩檢才能抵達心臟。縱深防禦節點降低了單一關卡失守的代價。',
      en: 'Hundreds of lymph nodes cluster sequentially at limb, neck, and torso junctions so pathogens from a fingertip must clear multiple screening gates. Cascaded checkpoints reduce the chance of systemic escape.'
    },
    note: {
      zh: '這也是腫瘤轉移分期常檢驗「前哨淋巴結」（sentinel lymph node）的解剖拓撲依據。',
      en: 'Clinically underpins sentinel lymph node biopsy mapping along predictable drainage hierarchies.'
    },
    query: 'lymph node hierarchical checkpoint defense sentinel drainage'
  },
  {
    id: 'airway-mucociliary-escalator',
    title: { zh: '呼吸道黏液纖毛傳送帶', en: 'Mucociliary Escalator Clearance' },
    sci: 'Ciliated epithelium · MUC5B',
    field: { zh: '清除系統', en: 'Clearance Systems' },
    tag: 'networks',
    body: {
      zh: '支氣管內壁覆蓋黏液層捕獲粉塵與細菌，底下數億根纖毛以協調節律波將黏液整片往咽喉推送吞嚥清除。靠單向低速機械清運線持續維持精密氣體通道暢通，比出事才動用免疫大軍省事得多。',
      en: 'Microscopic airway cilia beat in coordinated waves beneath a sticky mucus blanket, hauling trapped dust and microbes upward nonstop for disposal. Continuous passive-feeling housekeeping prevents heavy immune crises.'
    },
    note: {
      zh: '原發性纖毛運動障礙或長期吸菸癱瘓此傳送帶後，下呼吸道感染風險即大幅飆升。',
      en: 'When cilia stall—as in primary ciliary dyskinesia or smoke injury—lower airway infections spike immediately.'
    },
    query: 'mucociliary escalator airway clearance metachronal cilia wave'
  },
  {
    id: 'termite-gallery-vent-routing',
    title: { zh: '白蟻地下雙層防淹通道', en: 'Termite Flood-Avoidance Galleries' },
    sci: 'Macrotermes · Vertical routing',
    field: { zh: '地底拓撲', en: 'Subterranean Topology' },
    tag: 'networks',
    body: {
      zh: '雨季容易積水的草原白蟻會在主巢上方及周邊構築疏水礫石排水通道與高位避難室，同時限制垂直主井口徑防止暴雨直灌真菌圃。先處理最壞流場路徑，才能保住無移動能力的內部核心。',
      en: 'Mound-building termites route galleries around drainage contours and keep narrow entry baffles that blunt flash-flood inflows toward delicate fungus gardens. Route hazards away before fortifying fragile cores.'
    },
    note: {
      zh: '丘體微孔外牆同樣兼作防雨透氣濾層，使強風與雨水難以直擊內室。',
      en: 'Outer porous mantles shed runoff swiftly while still allowing gas exchange with subterranean chambers.'
    },
    query: 'Macrotermes termite mound gallery flood protection ventilation'
  },
  {
    id: 'ant-graveyard-peripheral-dump',
    title: { zh: '蟻群將廢棄物集中於最遠端', en: 'Ant Midden Perimeter Zoning' },
    sci: 'Atta · Hygienic zoning',
    field: { zh: '衛生拓撲', en: 'Hygienic Topology' },
    tag: 'networks',
    body: {
      zh: '切葉蟻與多數蟻群會把屍體與真菌廢料單向運往離育幼室最遠且下風處的專職垃圾區，工蟻在垃圾室與育幼區之間彼此避免跨區混雜。物理隔離污染源與高風險隊伍可壓低群體疫病爆發。',
      en: 'Leafcutter ants consign refuse and corpses to isolated perimeter chambers tended by older workers who rarely revisit the fungus core. Strict flow segregation blocks cross-contamination across dense colonies.'
    },
    note: {
      zh: 'Hart & Ratnieks (2001) 實驗證明垃圾工蟻遭受排斥與強制分隔，有效保護核心真菌農場免遭寄生黴菌侵襲。',
      en: 'Hart & Ratnieks (2001) documented strict social division separating waste workers from core brood gardens.'
    },
    query: 'leafcutter ant refuse dump hygienic segregation Hart Ratnieks'
  },
  {
    id: 'cilia-metachronal-phase-wave',
    title: { zh: '纖毛陣列相位波免撞推進', en: 'Metachronal Cilia Phase Waves' },
    sci: 'Hydrodynamic synchronization',
    field: { zh: '微流網路', en: 'Microfluidic Networks' },
    tag: 'networks',
    body: {
      zh: '草履蟲與人類氣管上皮的成千上萬根纖毛並不完全同時揮動，而以微微錯開的相位差形成如麥浪般的「異時波」，既防止鄰毛相撞也能大幅提高泵流效率。微錯峰排程勝過尖峰齊發。',
      en: 'Dense carpets of cilia beat slightly out of phase, producing traveling metachronal waves like wind across wheat. Staggered timing avoids mechanical crowding while smoothing continuous fluid pumping.'
    },
    note: {
      zh: '此相位同步往往不必神經指揮，單靠緊鄰流體黏滯耦合便會自發湧現。',
      en: 'Hydrodynamic coupling between neighbors can lock cilia into efficient wave phases without neural control.'
    },
    query: 'metachronal wave cilia hydrodynamic synchronization pumping'
  },
  {
    id: 'plant-vascular-spiral-grain',
    title: { zh: '樹幹螺旋木紋分散偏風負荷', en: 'Spiral Grain Load Distribution' },
    sci: 'Helical xylem alignment',
    field: { zh: '植物結構', en: 'Plant Structure' },
    tag: 'networks',
    body: {
      zh: '許多高山與海風松樹的木質導管並非垂直向上，而是微呈螺旋纏繞上升，使單側強風與部分根系受損時，水分仍能平均分配給四周樹冠。微螺旋接線可防止單側故障導致半邊樹冠枯死。',
      en: 'Many conifers twist xylem conduits helically up the trunk so water from any single root supplies branches all around the crown. Helical cross-wiring protects half the canopy from dying if one root fails.'
    },
    note: {
      zh: '同時也增加樹幹抵抗強風扭轉與折斷的韌性，代價是木材乾燥時較容易扭曲。',
      en: 'Also boosts torsion flexibility in severe gusts, though spiral timber warps readily when milled.'
    },
    query: 'spiral grain tree xylem water redistribution wind tolerance'
  },
  {
    id: 'leaf-margin-hydathode-relief',
    title: { zh: '葉緣水孔夜間溢液卸壓', en: 'Leaf Hydathode Pressure Relief' },
    sci: 'Guttation · Root pressure',
    field: { zh: '水力閥門', en: 'Hydraulic Relief' },
    tag: 'networks',
    body: {
      zh: '濕冷夜晚氣孔關閉無法蒸散時，根部持續吸水會讓木質部壓力飆升；草莓與禾本科在葉緣預設微小的「水孔」直接排出多餘液珠（溢液現象），避免過高水壓脹破嫩組織。給封閉管網留溢流口。',
      en: 'When humid nights stall transpiration, root pressure surges inside leaves; plants vent surplus water as glistening droplets via marginal hydathodes (guttation). Adding passive pressure-relief bleeds safeguards delicate conduits.'
    },
    note: {
      zh: '清晨葉緣掛著的整齊水珠常被誤認作露水，實則多是植物自身維管系統的溢液減壓。',
      en: 'Often mistaken for dew; guttation droplets emerge strictly at vein endings and sometimes contain dissolved salts.'
    },
    query: 'leaf guttation hydathode root pressure relief valve'
  },
  {
    id: 'mycelium-nutrient-source-sink',
    title: { zh: '真菌雙向流動適應資源波動', en: 'Bidirectional Hyphal Cytoplasmic Flow' },
    sci: 'Neurospora · Cytoplasmic streaming',
    field: { zh: '細胞物流', en: 'Cellular Logistics' },
    tag: 'networks',
    body: {
      zh: '某些絲狀真菌能在同一條菌絲管內反轉原生質流動方向，甚至邊把氮送往東端邊將碳拉回西端。可逆雙向傳輸線不必鋪設兩組平行單向管，在高波動環境中顯著提升利用率。',
      en: 'Filamentous fungi reverse bulk streaming through hyphal tubes to redistribute resources dynamically as patches shift. Bidirectional trunks match patchy supply without doubling fixed pipework.'
    },
    note: {
      zh: '部分擔子菌亦能透過內部滲透壓調控在相鄰菌絲間達成近似雙向分流。',
      en: 'Pressure shifts across interconnected hyphae let colonies reallocate nitrogen and phosphorus across meters.'
    },
    query: 'fungal hyphae cytoplasmic streaming bidirectional nutrient flow'
  },
  {
    id: 'slime-mold-pulse-clock-wave',
    title: { zh: '黏菌收縮波的無中樞節拍', en: 'Physarum Peristaltic Flow Waves' },
    sci: 'Shuttle streaming · Oscillators',
    field: { zh: '振盪網路', en: 'Oscillatory Networks' },
    tag: 'networks',
    body: {
      zh: '多頭絨泡菌沒有中央心臟，卻靠體內數十處微區以約一至兩分鐘週期交替收縮，產生來回「梭式流」把營養與資訊波推遍數十公分網路。分散式耦合振盪器足以完成遠距物流配送。',
      en: 'Physarum lacks a central pump yet moves nutrients across decimeters via rhythmic ~1–2 minute tube contractions driving shuttle flow. Coupled local oscillators replace central dispatchers cleanly.'
    },
    note: {
      zh: 'Alim et al., PNAS (2013) 證實這股協調收縮波本身亦能把食物氣味訊號快速推向遠端。',
      en: 'Alim et al., PNAS (2013) demonstrated peristaltic waves both mix nutrients and broadcast local stimuli rapidly.'
    },
    query: 'Physarum shuttle streaming peristaltic wave Alim 2013 PNAS'
  },
  {
    id: 'coral-bleed-wave-larvae-dispersal',
    title: { zh: '珊瑚同步產卵的海洋廣播窗', en: 'Mass Coral Spawning Window' },
    sci: 'Scleractinia · Synchronized cue',
    field: { zh: '繁殖網路', en: 'Reproductive Networks' },
    tag: 'networks',
    body: {
      zh: '無行動力的珊瑚仰賴月相、水溫與日落時間三項環境時鐘同步釋放配子，在短短數小時內讓海面受精密度飆高並壓倒掠食魚胃容量。缺乏點對點協商時，對齊外部公共時鐘就是最強匯流協定。',
      en: 'Immobile corals align water temperature, lunar phase, and sunset cues to spawn simultaneously, maximizing fertilization odds while saturating predators. Shared public clocks synchronize massive decentralized drops.'
    },
    note: {
      zh: '即使不同緯度與暖化水溫會微調產卵夜，月光與黃昏光譜仍負責精準倒數最後幾小時。',
      en: 'Rising ocean temperatures can desynchronize spawning cues across neighboring colonies, lowering fertilization success.'
    },
    query: 'coral mass spawning lunar temperature synchronization cue'
  },
  {
    id: 'bird-dawn-chorus-acoustic-web',
    title: { zh: '晨鳴合唱的領地網路巡檢', en: 'Dawn Chorus Acoustic Roll Call' },
    sci: 'Acoustic territorial network',
    field: { zh: '聲音生態', en: 'Acoustic Ecology' },
    tag: 'networks',
    body: {
      zh: '黎明時空氣平穩、溫差反轉讓聲音傳得特別遠，鳥類選擇此時集體鳴唱確認鄰居是否仍在領地內，減少無謂的邊界衝突。趁通道雜訊最低時執行每日心跳巡檢，是最省力的拓撲盤點。',
      en: 'At dawn, cool calm air bends sound farther across forests, so songbirds run a daily roll call confirming neighbors and boundaries without chasing fights. Schedule routine heartbeat audits when channel noise hits bottom.'
    },
    note: {
      zh: '同時黎明光線尚暗不利高風險覓食，鳴唱的機會成本相對全天最低。',
      en: 'Dim light reduces early foraging payoffs, making dawn vocal checks energetically cheap.'
    },
    query: 'bird dawn chorus acoustic transmission territory roll call'
  },
  {
    id: 'honeybee-trophallaxis-mixing',
    title: { zh: '蜜蜂口對口傳遞均勻資訊池', en: 'Honeybee Trophallaxis Pooling' },
    sci: 'Social stomach sharing',
    field: { zh: '群體網路', en: 'Colony Networks' },
    tag: 'networks',
    body: {
      zh: '歸巢蜜蜂將花蜜與氣味分子口對口傳遞給內勤蜂，迅速形成覆蓋全巢的化學「共享快取」，讓每隻成員即時掌握外界花源與族群營養庫存。分散式閒聊協定能讓全域狀態迅速收斂。',
      en: 'Foragers regurgitate nectar mouth-to-mouth to house bees, diffusing scent and nutritional cues rapidly through the entire hive. Peer-to-peer gossip mixing updates colony state without a central database.'
    },
    note: {
      zh: '類似訊息傳遞同時也讓蟻群與胡蜂快速同步巢友氣味標籤與幼蟲飢餓訊號。',
      en: 'Trophallaxis also synchronizes colony cuticular hydrocarbon scents and distributes juvenile hormone cues.'
    },
    query: 'trophallaxis honeybee ant social stomach information mixing'
  },
  {
    id: 'wolf-pack-howl-reunion',
    title: { zh: '狼嚎的長距低耗能重組', en: 'Wolf Howl Long-Range Sync' },
    sci: 'Canis lupus · Fundamental pitch',
    field: { zh: '族群通訊', en: 'Pack Coordination' },
    tag: 'networks',
    body: {
      zh: '狼群在廣闊領地分散巡狩時，利用頻率平滑起伏的嚎叫標示自身位置與群體邊界，既能重聚失散同伴也能避免兩群直接火拼流血。在衝突前先用低成本廣播確認距離，減少高傷亡實體碰撞。',
      en: 'Dispersed wolves howl across kilometers to relocate packmates and warn rival packs away before costly physical clashes erupt. Cheap long-range discovery beacons lower collision rates across sparse networks.'
    },
    note: {
      zh: '嚎叫的音色特徵能區分個體與體型，但研究也指出牠們並不會單純隨月圓而嚎叫。',
      en: 'Acoustic analysis separates individuals; howling links to social contact and territory rather than moon phases.'
    },
    query: 'wolf howling territory reunion acoustics Harrington Mech'
  },
  {
    id: 'prairie-vole-vasopressin-link',
    title: { zh: '田鼠配對的神經化學綁定', en: 'Pair-Bonding Reward Coupling' },
    sci: 'Microtus ochrogaster · OT/AVP',
    field: { zh: '社會連結', en: 'Social Bonding' },
    tag: 'networks',
    body: {
      zh: '一夫一妻的草原田鼠把伴侶辨識嗅覺區直接接進獎賞迴路，而近緣混交的山地田鼠則缺乏相同密度受體。網路長不長出長期專一節點，常取決於「辨識身分」是否連上了「正向回饋」。',
      en: 'Monogamous prairie voles densely wire oxytocin and vasopressin receptors into reward centers, unlike promiscuous montane voles. Durable pairwise ties arise when node identity hooks straight onto reinforcement circuits.'
    },
    note: {
      zh: '後續 CRISPR 敲除實驗（2023）補充顯示催產素受體並非單一開關，仍有其他備援路徑維持配對依附。',
      en: 'Berendzen et al. (2023) showed oxytocin-receptor knockouts still form pair bonds via redundant neural pathways.'
    },
    query: 'prairie vole pair bonding oxytocin vasopressin Berendzen 2023'
  },
  {
    id: 'marmoset-turn-taking-vocals',
    title: { zh: '狨猴輪流發聲的防撞協定', en: 'Marmoset Vocal Turn-Taking' },
    sci: 'Callithrix jacchus',
    field: { zh: '通訊協定', en: 'Communication Protocols' },
    tag: 'networks',
    body: {
      zh: '視線被叢林遮蔽的狨猴能透過數秒間隔的輪流應答維持聯繫，聽見同伴呼叫後自動延後幾秒才回覆，像極無線電的載波偵測多工存取（CSMA）。避免搶話重疊，有限頻寬才能傳遞清楚身分。',
      en: 'Out of sight in dense canopy, marmosets space contact calls in polite alternating turns rather than overlapping shouts. Listening before transmitting mirrors CSMA collision avoidance on shared radio bands.'
    },
    note: {
      zh: 'Takahashi et al., Current Biology (2013) 將此現象量化為與人類對話相似的週期性耦合輪替節奏。',
      en: 'Takahashi et al. (2013) modeled marmoset turn-taking as coupled vocal oscillators mirroring human pacing.'
    },
    query: 'marmoset vocal turn-taking CSMA Takahashi 2013'
  },
  {
    id: 'firefly-flash-dialect-key',
    title: { zh: '螢火蟲閃光節拍的配對握手', en: 'Firefly Flash-Code Handshake' },
    sci: 'Photinus · Species-specific code',
    field: { zh: '訊號定址', en: 'Signal Addressing' },
    tag: 'networks',
    body: {
      zh: '夏夜草叢同時存在多種螢火蟲，每種各以專屬的脈衝間隔與回應延遲當作頻道識別碼，避免異種混雜空耗。共用同一個可見光媒介時，正交的時間密碼就能切割出互不干擾的私密子網。',
      en: 'Coexisting firefly species share the night air by assigning each species distinct pulse counts and reply delays. Time-division signaling slices one crowded optical channel into clean mating subnets.'
    },
    note: {
      zh: '女妖螢屬（Photuris）雌蟲會刻意模擬他種雌性回應碼，誘捕異種雄蟲來獲取防禦毒素。',
      en: 'Femme-fatale Photuris fireflies spoof rival species’ reply timing to lure and eat males for defensive steroids.'
    },
    query: 'Photinus firefly flash code species isolation Photuris mimicry'
  },
  {
    id: 'electric-fish-jamming-avoid',
    title: { zh: '弱電魚頻率錯開避開干擾', en: 'Electric Fish Jamming Avoidance' },
    sci: 'Eigenmannia · JAR reflex',
    field: { zh: '頻道管理', en: 'Channel Management' },
    tag: 'networks',
    body: {
      zh: '兩隻頻率相近的南美弱電魚靠近時，會在數百毫秒內自動把自己的放電頻率往上或往下拉開，免得彼此電場互相覆蓋致盲。不靠中央頻道管理員，節點互相微調偏移量即可達成無縫避撞。',
      en: 'When two wave-type electric fish share nearly the same frequency, each shifts pitch rapidly apart—higher moves up, lower moves down—to prevent blinding interference. Autonomous frequency nudging deconflicts dense crowds.'
    },
    note: {
      zh: '這套「干擾迴避反應」（JAR）是計算神經學研究感覺運動轉換演算法的經典極簡範本。',
      en: 'The Jamming Avoidance Response is a textbook neuroethology circuit solved down to individual interneurons.'
    },
    query: 'Eigenmannia electric fish jamming avoidance response Heiligenberg'
  },
  {
    id: 'mycorrhizal-seedling-caution',
    title: { zh: '幼苗接上菌根的速成捷徑', en: 'Seedling Mycorrhizal Tap-In' },
    sci: 'Common mycorrhizal inoculum',
    field: { zh: '林下連線', en: 'Understory Links' },
    tag: 'networks',
    body: {
      zh: '剛萌芽的森林幼苗不必從零獨力張開龐大根網，往往先接入既有成樹供養的菌絲網絡即刻取得水分與礦質。借用老舊共享主幹能大幅壓低新節點初期的冷啟動成本。',
      en: 'Forest seedlings tap straight into pre-existing fungal hyphae sustained by established neighbors, gathering water and minerals before growing massive roots. Riding legacy infrastructure slashes cold-start failure rates.'
    },
    note: {
      zh: '同時研究提醒：有時幼苗反而因成樹競爭水分而受抑，淨效應取決於物種組合與土壤乾濕度。',
      en: 'Net outcomes vary with species and drought: mature trees can outcompete seedlings via the same shared soil web.'
    },
    query: 'seedling establishment common mycorrhizal network competition facilitation'
  },
  {
    id: 'seagrass-rhizome-clonal-web',
    title: { zh: '海草地下莖橫向連成護岸網', en: 'Seagrass Rhizome Stabilization' },
    sci: 'Posidonia oceanica',
    field: { zh: '海洋植物', en: 'Marine Botany' },
    tag: 'networks',
    body: {
      zh: '地中海海草透過彼此相連的地下莖橫向串接數公頃面積，單叢受海浪掏空時由鄰近節點共享碳水化合物支撐再生，同時鎖住海底細沙穩定光透明度。互連群網把流動的沙灘改造成穩固平台。',
      en: 'Seagrass meadows lace seafloor sediments together with clonal rhizome mats that feed wave-damaged shoots from healthier neighbors. Lateral linkage turns shifting sand into self-clarifying stable habitat.'
    },
    note: {
      zh: '西班牙外海部分波喜蕩草（Posidonia）無性系估計壽命長達數千年以上，屬於地球最長壽生物之一。',
      en: 'Certain Posidonia oceanica clones have persisted for thousands of years across Mediterranean beds.'
    },
    query: 'Posidonia oceanica seagrass rhizome clonal integration longevity'
  },
  {
    id: 'lichen-dual-kingdom-grid',
    title: { zh: '地衣藻菌互補跨界拓荒網', en: 'Lichen Cross-Kingdom Symbiosis' },
    sci: 'Ascomycota + Photobiont',
    field: { zh: '極端共生', en: 'Extremophile Symbiosis' },
    tag: 'networks',
    body: {
      zh: '裸岩毫無土壤與養分，地衣把擅長抓水與蝕岩的真菌網架和擅長光合作用的藻類或藍綠菌織成複合體，彼此獨活皆死、合體則能在南北極與高山拓荒。把異質專長編織進同一個微型架構即可開墾荒漠。',
      en: 'On bare rock, fungi supply water-holding architecture while algae or cyanobacteria harvest sunlight, creating pioneers that thrive where neither partner survives alone. Tightly bundling complementary skills unlocks empty frontiers.'
    },
    note: {
      zh: '近年發現許多地衣皮層還常嵌有第三種夥伴——擔子菌酵母，形成多方微生態系。',
      en: 'Spribille et al., Science (2016) uncovered hidden basidiomycete yeasts co-residing inside many lichen cortices.'
    },
    query: 'lichen symbiosis fungi algae yeast Spribille 2016'
  },
  {
    id: 'termite-fungus-airflow-loop',
    title: { zh: '白蟻農業空調管線耦合', en: 'Termite Farm Airflow Coupling' },
    sci: 'Macrotermes · Termitomyces',
    field: { zh: '共生物流', en: 'Symbiotic Engineering' },
    tag: 'networks',
    body: {
      zh: '白蟻將共生真菌培養在溫濕要求嚴格的地下菌圃，透過外牆多條細管把代謝二氧化碳與過剩熱氣導向表層換氣道排走。當生產核心需求狹窄時，專設排氣與穩溫外殼才能避免自中毒悶死。',
      en: 'Fungus-farming termites tuck delicate Termitomyces gardens inside porous vaults whose perimeter flutes bleed off metabolic CO₂ and heat. Decoupling sensitive fermentation from raw weather stabilizes steady food yields.'
    },
    note: {
      zh: '蟻丘本身不含白蟻棲居的大部分空間，絕大多數體積其實是巨大的外部「肺部」換氣管路。',
      en: 'Mounds act primarily as giant gas-exchange lungs buffering underground brood and fungal chambers.'
    },
    query: 'Macrotermes mound gas exchange Termitomyces fungal comb'
  },
  {
    id: 'dolphin-mud-ring-coordination',
    title: { zh: '寬吻海豚泥環分工圍捕', en: 'Dolphin Mud-Ring Net Casting' },
    sci: 'Tursiops · Coordinated roles',
    field: { zh: '合作網路', en: 'Cooperative Roles' },
    tag: 'networks',
    body: {
      zh: '佛羅里達淺灣的海豚合作獵魚：一隻貼底猛拍尾鰭拉出環形混濁泥牆逼迫魚群躍出水表，其餘同伴則在泥圈外側張口等接。將「干擾驅趕」與「終端捕獲」分給不同節點，效率遠勝各自單追。',
      en: 'Shallow-water dolphins coordinate specialized roles: one tail-slaps a tight ring of opaque mud to trap mullet while companions wait just outside to catch leaping fish. Splitting herding from harvesting beats solo chasing.'
    },
    note: {
      zh: '屬於只在特定海灣母系傳承的區域覓食文化，而非所有寬吻海豚的先天本能。',
      en: 'A culturally transmitted foraging tactic confined to specific shallow Florida bay populations.'
    },
    query: 'bottlenose dolphin mud ring feeding specialization Florida'
  },
  {
    id: 'honeyguide-human-mutual-net',
    title: { zh: '響蜜鴷與人類跨物種協作', en: 'Honeyguide–Human Acoustic Pact' },
    sci: 'Indicator indicator',
    field: { zh: '跨物種合作', en: 'Interspecies Cooperation' },
    tag: 'networks',
    body: {
      zh: '非洲大響蜜鴷懂得帶人尋找野蜂窩，人類以獨特呼哨回應確認連線，破巢取蜜後留下富含蠟質的巢片回饋牠。不靠語言或契約，只要雙方各自提供對方最稀缺的能力即可維繫數千年穩固雙邊網。',
      en: 'Wild greater honeyguides lead human honey-hunters to hidden bees’ nests after hearing culturally learned recruitment calls; humans take honey and leave beeswax behind. Trading asymmetric strengths sustains durable alliances.'
    },
    note: {
      zh: 'Spottiswoode et al., Science (2016) 實驗確認響蜜鴷明確識別當地人類專屬呼叫聲並提高引路機率。',
      en: 'Spottiswoode et al., Science (2016) verified wild birds actively discriminate local human coordination calls.'
    },
    query: 'greater honeyguide human cooperation call Spottiswoode 2016'
  },
  {
    id: 'plant-root-exudate-microbiome',
    title: { zh: '根系分泌物招募專屬微生態', en: 'Root Exudates Microbiome Recruiting' },
    sci: 'Rhizosphere recruitment',
    field: { zh: '根際網路', en: 'Rhizosphere Ecology' },
    tag: 'networks',
    body: {
      zh: '植物把將近兩至三成光合糖分主動從根端釋放進土壤，並非浪費漏失，而是精準當作薪資招募固氮菌、溶磷菌與抑病微生物組成護城河。寧可分潤部分產出給周圍夥伴，換取更穩固的外部供應鏈。',
      en: 'Plants exude up to 20–30% of fixed carbon from roots—not as leaks, but as currency cultivating beneficial nitrogen-fixers and pathogen blockers around the rhizosphere. Sharing margin builds a resilient protective perimeter.'
    },
    note: {
      zh: '缺鐵或受葉面病菌侵害時，許多植物會改變根系分泌物配方，點名招募特定防護菌株。',
      en: 'Distressed plants shift exudate chemistry dynamically to summon disease-suppressive soil microbes.'
    },
    query: 'plant root exudates rhizosphere microbiome recruitment carbon'
  },
  {
    id: 'octopus-chromatophore-local-net',
    title: { zh: '頭足類色素胞高頻神經直控', en: 'Cephalopod Direct Skin Wiring' },
    sci: 'Octopus · Chromatophore muscle',
    field: { zh: '即時介面', en: 'Real-Time Display' },
    tag: 'networks',
    body: {
      zh: '與哺乳類靠激素緩慢調色不同，烏賊與章魚直接以運動神經元拉接皮膚數百萬顆色素胞外圍放射肌，在不到一秒內重繪整個身體的偽裝紋理。縮短驅動路徑才能把顯示延遲壓進毫秒級。',
      en: 'Instead of slow hormones, cephalopods wire skin pigment sacs straight to motor neurons, switching intricate camouflage patterns in fractions of a second. Direct muscle wiring eliminates chemical latency.'
    },
    note: {
      zh: '這套類像素螢幕甚至不需視覺回饋也能根據邊界線條進行局部紋理插值反應。',
      en: 'Chromatophores act like analog biological pixels synchronized across brain lobes in under 200 ms.'
    },
    query: 'cephalopod chromatophore direct motor neuron control camouflage'
  },
  {
    id: 'jellyfish-nerve-net-radial',
    title: { zh: '水母分散神經網全方位反應', en: 'Jellyfish Diffuse Nerve Net' },
    sci: 'Cnidaria · Diffuse plexus',
    field: { zh: '無中樞網路', en: 'Acentral Networks' },
    tag: 'networks',
    body: {
      zh: '水母沒有大腦，僅憑鋪滿傘緣與傘面的雙層分散式神經網傳遞節律脈衝，任何一側受碰觸都能即時喚起全域收縮游離。對於徑向對稱的低複雜需求，去中心網狀佈線反而最耐受局部缺損。',
      en: 'Lacking a brain, jellyfish fire rhythmic swims across a diffuse ring and mesh of neurons spanning the bell, responding symmetrically from any angle. Symmetric low-compute bodies thrive on flat, decentralized webs.'
    },
    note: {
      zh: '盒水母則例外在四邊演化出視覺感官棒與環狀集中神經，展示高機動捕食對計算集中的拉力。',
      en: 'Box jellyfish add rhopalia eye hubs and a denser nerve ring, showing mobility nudges networks toward centralization.'
    },
    query: 'jellyfish diffuse nerve net pacemaker decentralization swim'
  },
  {
    id: 'starfish-radial-ring-consensus',
    title: { zh: '海星五臂無腦投票協調移動', en: 'Starfish Radial Ring Consensus' },
    sci: 'Asteroidea · Nerve ring',
    field: { zh: '無腦協調', en: 'Decentralized Control' },
    tag: 'networks',
    body: {
      zh: '海星沒有頭部，五條腕足各自帶有神經索並匯入中央口周神經環，遇見食物或受驚時最先發力的強勢腕足透過張力拉力自然奪得臨時主導權。去中心架構靠物理力回饋就能迅速達成單一方向共識。',
      en: 'Starfish lack heads: five equal radial arms share a central nerve ring, and whichever arm senses prey or danger pulls hard enough to recruit the others behind it. Mechanical consensus resolves direction without a boss.'
    },
    note: {
      zh: '研究顯示若把中央神經環兩處切斷，五條腕足仍會各自抓附移動，印證極高的單臂自治度。',
      en: 'Severing the nerve ring isolates individual arm decisions, revealing strong modular autonomy.'
    },
    query: 'starfish radial nerve ring locomotion consensus decentralization'
  },
  {
    id: 'slime-mold-spatial-memory',
    title: { zh: '黏菌用黏液軌跡做外部記憶', en: 'Slime Mold Externalized Memory' },
    sci: 'Physarum · Extracellular slime',
    field: { zh: '外部記憶', en: 'External Memory' },
    tag: 'networks',
    body: {
      zh: '多頭絨泡菌探索迷宮時會在走過之處留下半透明黏液膜，之後遇見舊黏液便主動避開免得重複繞圈，讓整個空間本身替牠記住探索進度。當內部容量極小，就把狀態寫進環境作為輕量快取。',
      en: 'Crawling through mazes, Physarum leaves a trail of translucent slime and actively avoids recrossing it to prevent looping. Offloading visited flags onto the floor gives a brainless cell effective spatial memory.'
    },
    note: {
      zh: 'Reid et al., PNAS (2012) 以 U 型陷阱實驗證明移除黏液殘留後黏菌逃脫效率急遽下滑。',
      en: 'Reid et al., PNAS (2012) proved external slime acts as a spatial navigation map in U-shaped traps.'
    },
    query: 'Physarum externalized spatial memory slime trail Reid 2012'
  },
  {
    id: 'plant-mycorrhizal-signal-warning',
    title: { zh: '菌根網路潛在防禦訊號傳導', en: 'Mycorrhizal Defense Priming' },
    sci: 'CMN · Herbivore alert',
    field: { zh: '化學通訊', en: 'Chemical Signaling' },
    tag: 'networks',
    body: {
      zh: '溫室盆栽實驗中，若一株番茄受葉蟎或病原侵襲，相連於同一菌絲網的鄰近植株有時會提前上調防禦基因。訊號雖遠慢於神經電位，但跨個體連線確實提供了低頻預警通道。',
      en: 'Greenhouse trials found tomato plants attacked by pests sometimes trigger elevated defense genes in healthy neighbors sharing the same fungal hyphae. Slow chemical links still pass coarse early warnings.'
    },
    note: {
      zh: 'Karst et al., Nature Ecology & Evolution (2023) 強調多數研究在受控盆栽進行，野外自然林的訊號強度與普遍性仍需更多驗證。',
      en: 'Karst et al. (2023) urged caution: strong greenhouse signals require much wider replication in intact wild forests.'
    },
    query: 'common mycorrhizal network defense signal Song Karst 2023'
  },
  {
    id: 'coral-mucus-microbial-shield',
    title: { zh: '珊瑚黏液層的動態微生物網', en: 'Coral Surface Mucus Microbiome' },
    sci: 'Holobiont mucus layer',
    field: { zh: '宿主介面', en: 'Host Interfaces' },
    tag: 'networks',
    body: {
      zh: '珊瑚不斷分泌黏液網在體表養殖有益抗菌菌群，定期連同吸附的泥沙與入侵壞菌一併脫落排走。把防護邊界做成「定期更新的可拋式過濾膜」，能省下硬性對抗的龐大成本。',
      en: 'Corals shed renewable mucus layers stocked with beneficial antibiotic-producing microbes that sweep away silt and pathogens. A disposable living coat handles fouling far cheaper than nonstop immune warfare.'
    },
    note: {
      zh: '海水溫度飆升會打亂黏液菌群組成，使珊瑚更容易爆發白帶病等機會性感染。',
      en: 'Heat stress destabilizes mucus microbiomes, leaving stressed reefs vulnerable to opportunistic pathogens.'
    },
    query: 'coral surface mucus layer microbiome holobiont defense'
  },
  {
    id: 'banyan-prop-root-redundancy',
    title: { zh: '榕樹氣生支柱根的多點支承', en: 'Banyan Prop-Root Grid Support' },
    sci: 'Ficus benghalensis',
    field: { zh: '分散支承', en: 'Distributed Support' },
    tag: 'networks',
    body: {
      zh: '印度大榕樹不靠單一根極粗樹幹硬撐寬達數十公尺的樹冠，而是在各主枝下方垂降數百根支柱根錨入泥土並兼營輸水。把龐大跨距轉成多點分散式柱網，使局部折損不致撼動全域平衡。',
      en: 'Giant banyans avoid straining one giant trunk by dropping hundreds of prop roots under spreading limbs, doubling as load columns and auxiliary water pipes. Distributed pillars turn cantilever limits into sprawling canopies.'
    },
    note: {
      zh: '著名的加爾各答大榕樹即便失去原本的主幹，靠周邊數千條支柱根依舊穩立逾兩百年。',
      en: 'Kolkata’s Great Banyan survived losing its original central trunk through thousands of sustaining prop roots.'
    },
    query: 'banyan tree prop roots structural redundancy Ficus benghalensis'
  },
  {
    id: 'honeybee-ventilation-chain',
    title: { zh: '蜜蜂接力扇風的氣流管線', en: 'Honeybee Fanning Bucket Brigade' },
    sci: 'Apis mellifera · Nest cooling',
    field: { zh: '動態通風', en: 'Active Ventilation' },
    tag: 'networks',
    body: {
      zh: '盛夏巢溫逼近危險值時，蜜蜂在巢口自發排成朝內與朝外兩組扇風列隊，靠局部溫感門檻接力推動冷熱對流。不必建固定風管或中央溫控，個體排成臨時氣流接力鏈即可精準降溫。',
      en: 'On scorching days, honeybees line up at hive entrances to fan air in and out in rhythmic alternating streams triggered by local heat thresholds. Temporary living duct chains deliver demand-driven cooling.'
    },
    note: {
      zh: 'Peters et al., J. R. Soc. Interface (2019) 量測巢口單向扇風自發分裂為進出兩道的群體最佳化流態。',
      en: 'Peters et al. (2019) showed local temperature thresholds split fans into stable inflow/outflow zones.'
    },
    query: 'honeybee entrance fanning thermoregulation Peters 2019'
  },
  {
    id: 'mammal-vagal-feedback-loop',
    title: { zh: '迷走神經的雙向寬頻反饋', en: 'Vagus Nerve Two-Way Telemetry' },
    sci: 'Cranial nerve X · 80% afferent',
    field: { zh: '內臟通訊', en: 'Visceral Signaling' },
    tag: 'networks',
    body: {
      zh: '串連腦部與心肺腸道的迷走神經裡，約八成纖維是從器官「往上」報給大腦，只有約兩成是往下發令。在複雜動態系統中，穩定仰賴高密度狀態遙測回報，而非高頻上層指揮命令。',
      en: 'Roughly 80% of vagus nerve fibers carry status reports upward from gut, heart, and lungs to the brain, while only ~20% send commands down. Healthy coordination depends more on rich telemetry than top-down orders.'
    },
    note: {
      zh: '此非對稱比例使呼吸、心率與腸道訊號得以持續塑形大腦的警覺與情緒基線。',
      en: 'Heavy afferent bandwidth lets visceral state shape baseline arousal, heart-rate variability, and calm.'
    },
    query: 'vagus nerve 80 percent afferent sensory fibers homeostasis'
  },
  {
    id: 'blood-brain-barrier-selectivity',
    title: { zh: '血腦障壁的極嚴白名單閘門', en: 'Blood–Brain Barrier Whitelist' },
    sci: 'Tight junctions · Astrocyte feet',
    field: { zh: '安全邊界', en: 'Security Boundaries' },
    tag: 'networks',
    body: {
      zh: '腦微血管內皮以緊密連接封死縫隙，並由星狀膠質細胞包覆監視，只允許水、氧、葡萄糖與專屬通道攜帶的小分子通過。核心控制區採取「預設拒絕、白名單放行」，把外圍風暴隔絕在外。',
      en: 'Endothelial cells sealed by tight junctions and guarded by astrocytes restrict brain access to oxygen, glucose, and specifically transported molecules. Default-deny whitelisting shields sensitive compute cores from bloodstream noise.'
    },
    note: {
      zh: '代價是絕大多數大分子治療藥物難以穿透血腦障壁，成為神經退化疾病用藥研發的大難題。',
      en: 'While protective, the tight whitelist blocks over 98% of small-molecule drugs designed for brain disorders.'
    },
    query: 'blood brain barrier tight junctions selective transport astrocytes'
  },
  {
    id: 'ant-bridge-dynamic-link',
    title: { zh: '行軍蟻橋依交通量動態擴縮', en: 'Dynamic Ant Bridge Link Sizing' },
    sci: 'Eciton · Adaptive shortcut',
    field: { zh: '動態拓撲', en: 'Adaptive Topology' },
    tag: 'networks',
    body: {
      zh: '行軍蟻搭橋橫跨樹枝缺口時，橋身會隨行流量自動向外推進拉直捷徑，直到維持活體工蟻的「勞力成本」追平縮短路程所省下的時間才停下。動態邊界平衡了「建設消耗」與「通行加速」。',
      en: 'Army ant bridges migrate outward across gaps to shorten paths until the opportunity cost of pinned worker bodies matches the travel time saved. Real-time load feedback tunes shortcut length automatically.'
    },
    note: {
      zh: 'Reid et al., PNAS (2015) 定量證明橋樑停在收益遞減平衡點，絕不會盲目搭出無限長的跨橋。',
      en: 'Reid et al., PNAS (2015) measured the exact cost-benefit equilibrium governing live bridge span.'
    },
    query: 'army ant living bridge cost benefit trade-off Reid 2015'
  },
  {
    id: 'forest-gap-light-network',
    title: { zh: '林冠孔隙動態更新光網路', en: 'Canopy Gap Light Patchwork' },
    sci: 'Gap-phase dynamics',
    field: { zh: '森林動態', en: 'Forest Dynamics' },
    tag: 'networks',
    body: {
      zh: '老樹倒下打開林冠天窗，底層休眠數十年的耐陰幼樹與先鋒種瞬間接獲光訊號搶位填補，讓整座森林成為不斷翻新補洞的異齡鑲嵌網。局部汰舊更新反而維持整片生態系的長期活力。',
      en: 'When a fallen giant opens a bright canopy gap, waiting saplings surge upward to patch the opening, sustaining a mosaic of ages and species. Localized turnover prevents stagnant, fragile monocultures.'
    },
    note: {
      zh: '相較大面積均齡單一林場，異齡鑲嵌林在面臨風災或專一性蟲害時擁有高得多的整體存活率。',
      en: 'Multi-age gap mosaics shrug off single-species pests and windstorms far better than uniform plantations.'
    },
    query: 'forest canopy gap dynamics patch mosaic regeneration'
  },
  {
    id: 'bird-flock-scale-free-corr',
    title: { zh: '鳥群轉向速度的長程相關', en: 'Scale-Free Flock Correlations' },
    sci: 'Criticality · Velocity correlation',
    field: { zh: '群體同步', en: 'Collective Correlations' },
    tag: 'networks',
    body: {
      zh: '雖然每隻椋鳥只盯著身旁約七位鄰居，但在數千隻鳥群同時急轉彎時，牠們的速度波動相關距離卻幾乎橫跨整座鳥群寬度。純局部互動在臨界參數下就能織出覆蓋全網的瞬時長程連通。',
      en: 'Even though each starling tracks only ~7 neighbors, directional fluctuations stay correlated across the entire breadth of thousand-bird flocks. Local wiring tuned near criticality unlocks system-wide agility.'
    },
    note: {
      zh: 'Cavagna et al., PNAS (2010) 以高速立體攝影實測揭示羅馬椋鳥群的無尺度相關現象。',
      en: 'Cavagna et al., PNAS (2010) measured scale-free velocity correlations across wild Roman starling flocks.'
    },
    query: 'starling flock scale-free correlations Cavagna 2010 PNAS'
  },
  {
    id: 'mitochondrial-fusion-fission',
    title: { zh: '粒線體融合與分裂動態修網', en: 'Mitochondrial Network Remodeling' },
    sci: 'Fusion · Fission · Mitophagy',
    field: { zh: '胞器拓撲', en: 'Organelle Topology' },
    tag: 'networks',
    body: {
      zh: '細胞裡的粒線體不是僵死孤島，而是持續融合分享 DNA 補強弱區、或主動分裂切割掉受損區段送去回收（粒線體自噬）。能隨時合併共享、又能隨時斷開除錯，是微觀網格長壽的秘訣。',
      en: 'Mitochondria constantly fuse into webs to share healthy genomes and enzymes, then fission off damaged tips for recycling via mitophagy. Dynamic merging and clean excision keep aging cellular power grids viable.'
    },
    note: {
      zh: '粒線體分裂融合失衡常見於神經退化疾病與老化的肌肉能量衰退。',
      en: 'Faulty fusion-fission cycles drive vulnerability in Parkinson’s disease and age-related metabolic decline.'
    },
    query: 'mitochondrial fusion fission mitophagy quality control network'
  },
  {
    id: 'bone-osteocyte-strain-web',
    title: { zh: '骨骼骨細胞微管應力感測網', en: 'Osteocyte Lacunocanalicular Web' },
    sci: 'Mechanosensing network',
    field: { zh: '結構感測', en: 'Structural Sensing' },
    tag: 'networks',
    body: {
      zh: '骨頭內部深埋的骨細胞透過數億條奈米級微管彼此串接，感測每次踏步造成的微液體擠壓剪應力，並向成骨與破骨細胞發出精準修補工單。讓承重材料自己內建感測神經，才能按需補料卸重。',
      en: 'Trapped inside solid bone, osteocytes connect via dense micro-canals that sense fluid shear during every step, dispatching repair cells to reinforce high-stress zones. Smart materials embed diagnostics straight into load paths.'
    },
    note: {
      zh: '這也是宇航員長期處於微重力環境或臥床缺乏應力訊號後骨質急速流失的底層網路機制。',
      en: 'Without regular mechanical strain pulses, the network signals resorption—explaining bone loss in spaceflight.'
    },
    query: 'osteocyte lacunocanalicular network bone mechanosensing Wolff'
  },
  {
    id: 'root-mycorrhizal-avoid-overlap',
    title: { zh: '根系遇鄰居後的領域退讓', en: 'Root Territorial Segregation' },
    sci: 'Self vs non-self root cues',
    field: { zh: '競爭拓撲', en: 'Competitive Topology' },
    tag: 'networks',
    body: {
      zh: '不少植物能辨識接觸到的根系是否來自自身或異株，透過化學訊號減緩過度重疊搶奪同一小塊土壤。適度避免內部自相踩踏與無效冗餘，才能把有限的碳預算拿去開發未佔領處女地。',
      en: 'Many plants detect whether nearby roots belong to themselves or strangers, tempering needless self-overlap to conserve root carbon. Clear boundary rules stop internal subnets from cannibalizing the same patch.'
    },
    note: {
      zh: '關於植物「自我／非我」辨識的機制比例仍具爭議，但實測常觀察到較強的鄰近空間排開或補償生長。',
      en: 'Mechanisms blend hormone diffusion, local nutrient depletion, and exudate recognition across species.'
    },
    query: 'plant root self non-self recognition territorial competition'
  },
  {
    id: 'soil-pore-capillary-bridge',
    title: { zh: '土壤孔隙水橋維繫微生態路', en: 'Soil Water-Film Micro-Highways' },
    sci: 'Matric potential · Water films',
    field: { zh: '土壤物理', en: 'Soil Physics' },
    tag: 'networks',
    body: {
      zh: '乾燥砂土中細菌難以遠行，但只要細小孔隙留下一層奈米水膜，便將原本孤立的礦粒串連成可泳動、可交換質體的連通網路。基礎傳輸層的一點點連通度變化，就能引發群落生態的劇烈相變。',
      en: 'Even modest moisture wraps soil grains in continuous water films that reconnect isolated microbial pockets into swimming and DNA-trading highways. Tiny changes in link connectivity flip whole habitats from isolated to global.'
    },
    note: {
      zh: '一旦含水量跌破滲流閾值（percolation threshold），微生物基因交換與營養擴散速率便會斷崖式下跌。',
      en: 'Crossing the hydrological percolation threshold sharply throttles microbial motility and nutrient cycling.'
    },
    query: 'soil water film connectivity microbial percolation threshold'
  },
  {
    id: 'urban-slime-mold-lessons',
    title: { zh: '網路最佳化無需單一中央腦', en: 'Resilience Without Central Control' },
    sci: 'Minimum spanning vs fault mesh',
    field: { zh: '仿生設計', en: 'Biomimetic Design' },
    tag: 'networks',
    body: {
      zh: '無論葉脈、菌絲還是黏菌，自然界的成熟管網幾乎都避開「理論最省料卻極脆弱」的最小生成樹，而停在略多幾條迴路的冗餘平衡。真正的工程智慧從不單追最低成本，而在成本、效率與斷線恢復間留餘裕。',
      en: 'Leaf veins, fungal mats, and slime molds consistently reject fragile minimum spanning trees in favor of slightly costlier looped meshes. Mature designs trade a slice of raw thrift for rapid rerouting when links snap.'
    },
    note: {
      zh: '都市交通、微電網與資料中心拓撲皆常引用這類自然管網指標衡量「多目標柏拉圖前緣」。',
      en: 'Used in transport and power-grid benchmarks to map Pareto frontiers across cost, speed, and fault tolerance.'
    },
    query: 'biological transport networks Pareto frontier fault tolerance leaf slime'
  },
  {
    id: 'vascular-cast-murray-deviations',
    title: { zh: '實際動脈對莫瑞定律的微調', en: 'Deviations from Ideal Murray Law' },
    sci: 'Turbulence · Pulsatile flow',
    field: { zh: '流體修正', en: 'Flow Refinements' },
    tag: 'networks',
    body: {
      zh: '大型主動脈與彎折分岔處常出現脈動與亂流，實際母子管半徑比會略偏離靜態層流的立方律，改趨近較能壓抑高壓剪應力的指數。任何簡潔的數學定律進入高速混亂邊界時，都會長出務實修正項。',
      en: 'Near the heart, pulsatile inertia and turbulence bend large arteries away from pure laminar cube-law scaling toward gentler shear exponents. Clean theoretical laws pick up pragmatic corrections in noisy real regimes.'
    },
    note: {
      zh: 'Zamir 與後續心血管模擬證明血管分枝同時兼顧血管壁應力均勻度與局部非牛頓流效應。',
      en: 'Real arterial junctions reflect pulsatile flow, non-Newtonian blood viscosity, and wall-shear protection.'
    },
    query: 'Murray law deviations pulsatile arterial branching exponent'
  },
  {
    id: 'beaver-channel-wetland-braid',
    title: { zh: '河狸掘溝拓展水上補給線', en: 'Beaver Canal Transport Network' },
    sci: 'Castor canadensis',
    field: { zh: '生態工程', en: 'Ecosystem Engineering' },
    tag: 'networks',
    body: {
      zh: '河狸不滿足於池塘邊緣，還會從水岸向外開挖長達數十公尺的窄淺運河，把陸地上沈重笨拙的拖木作業轉變成低摩擦力的漂浮水運。主動改造搬運介質的阻力係數，遠比拼命增強自身肌力聰明。',
      en: 'Beavers dig narrow flooded canals extending far inland from ponds so heavy timber floats home with minimal drag instead of being dragged overland. Engineering a low-friction medium beats brute-forcing transport power.'
    },
    note: {
      zh: '衛星影像顯示大型河狸濕地內可辨識出縱橫數百公尺的人工感水道，大幅降低天敵伏擊風險。',
      en: 'Canals also keep swimming beavers near deep escape water, trimming predation exposure during forestry trips.'
    },
    query: 'beaver excavated canals timber transport energy wetland engineering'
  },

  // === Geometry & Packing (expanded) (+110) ===
  {
    id: 'morpho-blue-christmas-trees',
    title: { zh: '大藍閃蝶的聖誕樹奈米柵', en: 'Morpho Blue Nanoscale Trees' },
    sci: 'Morpho rhetenor · Bragg stack',
    field: { zh: '生物光子學', en: 'Biophotonics' },
    tag: 'geometry',
    body: {
      zh: '大藍閃蝶翅膀本身不含半點藍色色素，而是鱗片上立起數百萬座層疊「聖誕樹形」幾丁質奈米嵴，選擇性繞射加強藍光波段。靠微小週期層距操縱光波長，永不褪色且大幅勝過化學染料穩定度。',
      en: 'Morpho butterfly wings contain no blue pigment; chitin ridges sculpted like stacked microscopic fir trees amplify blue wavelengths via thin-film interference. Tuned spacing yields brilliant, fade-proof color from plain material.'
    },
    note: {
      zh: 'Vukusic & Sambles, Nature (2003) 解析其多角度不變藍光來自樹狀分支與非對稱傾角散射。',
      en: 'Explained by Vukusic & Sambles (2003): branched lamellae keep the blue vivid across wide viewing angles.'
    },
    query: 'Morpho butterfly structural color Christmas tree lamellae Vukusic'
  },
  {
    id: 'moth-eye-antireflective-cones',
    title: { zh: '蛾眼奈米錐消光不反光', en: 'Moth-Eye Anti-Reflective Cones' },
    sci: 'Corneal nipple array',
    field: { zh: '仿生光學', en: 'Biomimetic Optics' },
    tag: 'geometry',
    body: {
      zh: '夜行飛蛾複眼表面佈滿高度僅數百奈米的圓錐凸點，讓光線進入時折射率從空氣平緩過渡至幾丁質，將反光壓至極低以便夜視並防止反光暴露行蹤。消除突變邊界才能避免介面耗損與回波。',
      en: 'Nocturnal moth eyes wear arrays of sub-wavelength cones that grade refractive index smoothly from air to cornea, quenching glare for better night vision and stealth. Smooth index transitions eliminate mirror reflections.'
    },
    note: {
      zh: '此結構已被廣泛複製在太陽能面板、高階相機鏡頭鍍膜與抗反光螢幕表面。',
      en: 'Widely replicated in low-glare displays, camera lenses, and high-absorption solar glass.'
    },
    query: 'moth eye anti-reflective nanostructure graded refractive index'
  },
  {
    id: 'sand-dollar-test-keystone-plates',
    title: { zh: '海膽與海錢骨板的五輻拱架', en: 'Sand Dollar Five-Fold Shell Plates' },
    sci: 'Clypeasteroida · Stereom',
    field: { zh: '殼體幾何', en: 'Shell Geometry' },
    tag: 'geometry',
    body: {
      zh: '海錢扁圓卻能抵禦猛烈浪擊，關鍵在於內部碳酸鈣多孔海綿骨材（stereom）加上咬合如拼圖的齒狀骨板，把集中衝擊分散成平緩應力。微孔降重與齒榫分散是脆弱礦物的長壽配方。',
      en: 'Flat sand dollars withstand pounding surf thanks to porous stereom calcite plates locked together with zig-zag sutures and internal pillars. Porous lightness paired with interlocking seams toughens brittle minerals.'
    },
    note: {
      zh: '骨板接縫處以膠原蛋白纖維縫合，提供微幅阻尼吸收波浪瞬時敲擊能量。',
      en: 'Collagen fibers bridging plate sutures add subtle damping against sudden wave shocks.'
    },
    query: 'sand dollar test stereom interlocking sutures mechanics'
  },
  {
    id: 'mantis-shrimp-bouligand-club',
    title: { zh: '雀尾螳螂蝦螺旋防裂撞錘', en: 'Mantis Shrimp Bouligand Club' },
    sci: 'Odontodactylus scyllarus',
    field: { zh: '複合材料', en: 'Composite Materials' },
    tag: 'geometry',
    body: {
      zh: '螳螂蝦出拳速度媲美子彈，卻不會震碎自己的撞擊錘，秘訣在於幾丁質纖維一層層微旋疊成「布利岡螺旋」（Bouligand）結構，迫使微裂縫不停轉向繞遠路而耗盡能量。把脆弱裂面扭曲延長就能倍增韌性。',
      en: 'Stomatopod dactyl clubs survive bullet-fast strikes because stacked chitin layers rotate slightly like a spiral staircase (Bouligand motif), twisting micro-cracks into exhausting paths. Deflecting cracks beats halting them head-on.'
    },
    note: {
      zh: 'Weaver et al., Science (2012) 解析此螺旋層板架構，已啟發航太抗衝擊碳纖維層疊設計。',
      en: 'Weaver et al., Science (2012) mapped the club’s impact-resistant Bouligand layers for aerospace composites.'
    },
    query: 'mantis shrimp dactyl club Bouligand structure Weaver 2012'
  },
  {
    id: 'abalone-nacre-brick-mortar',
    title: { zh: '鮑魚珍珠母的磚灰疊層韌性', en: 'Abalone Nacre Brick-and-Mortar' },
    sci: 'Haliotis · Aragonite tablets',
    field: { zh: '仿生材料', en: 'Biomimetic Materials' },
    tag: 'geometry',
    body: {
      zh: '單純碳酸鈣脆如粉筆，但鮑魚珍珠母將微米級六角礦片與極薄軟蛋白質交替堆疊，受衝擊時微片滑移並拉扯黏性蛋白消耗能量，韌性飆升數千倍。剛硬元件夾入微量柔性介面能創造奇蹟。',
      en: 'Pure calcium carbonate shatters like chalk, yet abalone nacre stacks hexagonal aragonite tiles with razor-thin protein mortar that slides and absorbs strain, multiplying fracture toughness dramatically. Tiny soft seams rescue brittle bricks.'
    },
    note: {
      zh: '礦片表面亦帶有奈米級凹凸鎖扣，阻止拉扯時直接抽出而失穩。',
      en: 'Nanoscale asperities along tablet faces interlock gently during sliding to sustain load capacity.'
    },
    query: 'abalone nacre brick and mortar fracture toughness aragonite'
  },
  {
    id: 'diatom-pennate-rib-stiffness',
    title: { zh: '圓篩藻與羽紋藻肋骨加勁', en: 'Diatom Rib-Stiffened Shells' },
    sci: 'Coscinodiscus · Micro-ribs',
    field: { zh: '微米結構', en: 'Microstructures' },
    tag: 'geometry',
    body: {
      zh: '矽藻玻璃外殼並非實心厚板，而在極薄透光面上鋪開放射肋與蜂窩孔格，將彎曲剛度提升數倍卻維持極輕浮力。薄板加勁與挖空減重是抵抗撓曲同時省料的經典手法。',
      en: 'Instead of thick heavy glass, diatoms stiffen wafer-thin shells with radial ribs and honeycomb apertures, raising buckling strength while staying buoyant. Stiffening ribs beat thickening uniform walls.'
    },
    note: {
      zh: '在室溫微米級 3D 列印與超輕量航太蜂巢板設計中反覆被借鑑。',
      en: 'Directly parallels ribbed isogrid panels used in spacecraft hulls and aircraft skins.'
    },
    query: 'diatom Coscinodiscus silica frustule rib buckling strength'
  },
  {
    id: 'bamboo-vascular-radial-gradient',
    title: { zh: '竹莖外壁密集的功能梯度', en: 'Bamboo Functional Gradient Wall' },
    sci: 'Bambusoideae · Hollow culm',
    field: { zh: '複合結構', en: 'Composite Structures' },
    tag: 'geometry',
    body: {
      zh: '竹子中空節管把高強度的維管束纖維集中在承受彎曲應力最大的「外壁」表層，內側則疏鬆輕量。依照應力分布連續改變材料密度，比起均質實心木桿更能抗風折且大幅省重。',
      en: 'Hollow bamboo culms pack dense, stiff fiber bundles tightly toward the outer rim where bending stress peaks, leaving softer tissue inside. Matching density smoothly to local stress crushes uniform solid beams on efficiency.'
    },
    note: {
      zh: '每隔一段設置的竹節橫隔膜進一步防止中空圓管在劇烈側彎下發生截面扁平壓潰（Brazier effect）。',
      en: 'Regular transverse nodes prevent hollow cylinders from ovalizing and kinking under severe wind bending.'
    },
    query: 'bamboo culm functionally graded fiber distribution bending node'
  },
  {
    id: 'equisetum-hollow-fluted-stem',
    title: { zh: '木賊節節中空多通道抗折', en: 'Horsetail Fluted Hollow Stem' },
    sci: 'Equisetum · Canal rings',
    field: { zh: '植物力學', en: 'Plant Mechanics' },
    tag: 'geometry',
    body: {
      zh: '古老的木賊在極細直徑的莖壁裡布置兩圈中空管道加強化外稜，把材料全推到離中心軸最遠的圓周以最大化截面慣性矩。用最少幾克纖維換取高出數倍的抗傾覆挺立力。',
      en: 'Horsetail stems ring a hollow core with smaller secondary air canals and silica ribs, pushing every speck of stiff material away from the center axis. Maximizing second moment of area makes slender stalks stubbornly upright.'
    },
    note: {
      zh: '表皮還嵌有微小二氧化矽顆粒增加耐磨度，古人曾拿它當作自然界砂紙擦洗器皿。',
      en: 'Silica-encrusted epidermis earned horsetails the nickname “scouring rush” for polishing pots and wood.'
    },
    query: 'Equisetum horsetail hollow stem second moment of area'
  },
  {
    id: 'pinecone-bilayer-hygroscopic',
    title: { zh: '松果雙層吸濕彎曲無須肌肉', en: 'Pinecone Bilayer Hygro-Actuator' },
    sci: 'Pinus · Differential swelling',
    field: { zh: '幾何致動', en: 'Passive Actuation' },
    tag: 'geometry',
    body: {
      zh: '枯落松果的鱗片由兩層纖維角度垂直的死細胞貼合而成：潮濕時內層膨脹較快使鱗片緊閉護種，乾燥時收縮拉扯讓鱗片張開播種。把方向相反的材料黏成雙層，就能零電力把濕度變形為開關動作。',
      en: 'Dead pinecone scales fuse two fibrous layers oriented orthogonally: humidity swells one layer more to curl scales shut, while dry air peels them open to cast seeds. Mismatched layers turn weather swings into zero-power motors.'
    },
    note: {
      zh: 'Dawson et al., Nature (1997) 解碼此被動吸濕雙層致動原理，與傳統雙金屬恆溫開關異曲同工。',
      en: 'Explained by Dawson et al. (1997), mirroring bimetallic thermostat strips driven by moisture instead of heat.'
    },
    query: 'pinecone hygroscopic bilayer actuation Dawson 1997 Nature'
  },
  {
    id: 'ice-plant-seed-capsule-origami',
    title: { zh: '番杏科種莢遇雨摺紙展開', en: 'Ice Plant Rain-Activated Origami' },
    sci: 'Delosperma nakurense',
    field: { zh: '自然摺紙', en: 'Natural Origami' },
    tag: 'geometry',
    body: {
      zh: '沙漠番杏科植物平時緊鎖種子避免旱季白死，遇見暴雨幾分鐘內，種莢龍骨細胞吸水膨脹撐開五瓣幾何摺紙，靠雨滴濺射散播種子。把幾何鎖扣調校在濕度觸發點上，就能精準對齊最適出生時機。',
      en: 'Desert ice-plant capsules stay folded shut during dry months until rain swells specialized keel cells, popping five origami valves open in minutes so raindrops splash seeds clear. Timing geometry to rainfall avoids wasted germination.'
    },
    note: {
      zh: 'Harrington et al., Nature Communications (2011) 揭示蜂巢腔格狀吸濕膨脹幾何放大了微幅應變。',
      en: 'Harrington et al. (2011) showed pressurized cellular honeycombs drive large unfolding arcs from modest swelling.'
    },
    query: 'ice plant seed capsule Delosperma origami Harrington 2011'
  },
  {
    id: 'hornet-earwig-wing-folding',
    title: { zh: '蠼螋後翅極致摺紙收納', en: 'Earwig Origami Wing Packing' },
    sci: 'Dermaptera · Mid-wing snap',
    field: { zh: '摺疊幾何', en: 'Deployable Geometry' },
    tag: 'geometry',
    body: {
      zh: '蠼螋將寬大的飛翼透過非正交幾何摺痕折縮成原面積約十五分之一收入堅硬前翅下，且依賴彈韌關節「雙穩態」啪一聲展開鎖定不需持續耗力。巧妙摺痕線與雙穩態彈性讓展開機構免用重馬達。',
      en: 'Earwigs pack delicate hindwings to a tiny fraction of deployed area using springy crease patterns that snap flat and hold open passively via bistability. Smart crease geometry stows wide panels cleanly without heavy latches.'
    },
    note: {
      zh: 'Faber et al., Science (2018) 證實其摺疊機制打破傳統剛性摺紙角度，啟發衛星太陽能板展開設計。',
      en: 'Faber et al., Science (2018) mapped elastic crease locking for compact spacecraft and drone wings.'
    },
    query: 'earwig wing origami bistable folding Faber 2018 Science'
  },
  {
    id: 'beetle-ladybug-wing-fold',
    title: { zh: '瓢蟲鞘翅下的彈性展開折翼', en: 'Ladybug Elastic Wing Unfurling' },
    sci: 'Coccinella septempunctata',
    field: { zh: '可展開結構', en: 'Deployable Structures' },
    tag: 'geometry',
    body: {
      zh: '瓢蟲藏在硬鞘翅下的膜翅體積雖大，卻靠帶預應力的弧形翅脈如捲尺般收緊並瞬間彈開，兼具輕薄收納與飛翔剛性。善用曲面截面轉換（平坦⇄弓曲）即可在同一張片材上切換軟硬。',
      en: 'Ladybugs tuck wide wings beneath domed elytra by rolling curved veins like a snap-bracelet tape measure: flat to stow, bowed to stiffen for flight. Curvature alone flips one sheet between flexible hinge and rigid spar.'
    },
    note: {
      zh: 'Saito et al., PNAS (2017) 透過高速攝影與透明人工鞘翅首度揭開折收全貌。',
      en: 'Filmed beneath artificial transparent elytra by Saito et al., PNAS (2017).'
    },
    query: 'ladybug wing folding tape spring Saito 2017 PNAS'
  },
  {
    id: 'hornbeam-leaf-miura-folding',
    title: { zh: '鵝耳櫪嫩葉的三浦折疊展開', en: 'Hornbeam Leaf Miura-Ori Packing' },
    sci: 'Carpinus betulus · Corrugation',
    field: { zh: '發育摺紙', en: 'Developmental Origami' },
    tag: 'geometry',
    body: {
      zh: '鵝耳櫪與山毛櫸新葉尚在窄小冬芽中時，就預先壓好平行鋸齒狀波紋折痕；春天一旦注水升壓，只要沿單一方向推擠便能整片順滑拉開受光。良好收納幾何把高維展開簡化為單一自由度動作。',
      en: 'Budding hornbeam and beech leaves pleat tightly along zigzag corrugations reminiscent of Miura-ori so turgor pressure pops the entire blade open smoothly in one motion. Smart folds collapse multi-axis deployment into one push.'
    },
    note: {
      zh: '三浦公亮（Koryo Miura）獨立為太空太陽能帆板發明的 Miura-ori 摺疊法與自然葉芽驚人相似。',
      en: 'Mirrors Koryo Miura’s spacecraft solar-array fold engineered independently centuries later.'
    },
    query: 'hornbeam beech leaf unfolding Miura-ori Kobayashi'
  },
  {
    id: 'lotus-seed-pod-tiling',
    title: { zh: '蓮蓬氣孔分布與水浮穩定', en: 'Lotus Seed-Pod Floating Balance' },
    sci: 'Nelumbo nucifera',
    field: { zh: '密排浮體', en: 'Buoyant Packing' },
    tag: 'geometry',
    body: {
      zh: '蓮蓬倒圓錐台面將數十粒蓮子嵌在鬆散多腔的氣囊海綿中，即使落水漂流亦能保持重心低穩與種子均勻間距而不相互擠壞。把密實載荷分散嵌進輕量發泡殼體，同時解決抗撞與浮力。',
      en: 'Lotus receptacles suspend heavy seeds inside airy cellular foam shaped like a wide buoyant cup, spacing seeds evenly while staying upright on currents. Foamed matrices guard dense cargo while adding free buoyancy.'
    },
    note: {
      zh: '蓮子外殼極為密緻防水，曾出土逾千年仍能成功發芽。',
      en: 'Thick impermeable lotus seed coats have enabled viable germination after more than a thousand years in mud.'
    },
    query: 'lotus seed pod Nelumbo buoyant foam seed dormancy'
  },
  {
    id: 'radiolarian-geodesic-skeleton',
    title: { zh: '放射蟲的測地線矽質球籠', en: 'Radiolarian Geodesic Cages' },
    sci: 'Aulonia hexagona · Euler theorem',
    field: { zh: '拓撲限制', en: 'Topological Constraints' },
    tag: 'geometry',
    body: {
      zh: '微生物學家達西・湯普森曾繪出看似全由六邊形組成的放射蟲球籠，但歐拉多面體定理強制任何閉合曲面網格必含恰好十二個五邊形（或同等曲率缺陷）才能包成球體。純平面最佳解碰上曲率就會被迫引入少數缺陷點。',
      en: 'Though radiolarian cages resemble pure hexagon nets, Euler’s polyhedron formula forces closed hexagonal meshes to weave in twelve pentagons (or equivalent defects) to curve shut. Flat optima always need controlled defects on spheres.'
    },
    note: {
      zh: '此拓撲限制同樣約束足球縫片、碳六十（C₆₀）巴克球與病毒正二十面體蛋白質外殼。',
      en: 'Same geometric necessity governs soccer balls, C₆₀ buckyballs, and icosahedral viral capsids.'
    },
    query: 'radiolarian skeleton Aulonia hexagona Euler twelve pentagons'
  },
  {
    id: 'viral-capsid-icosahedral-tiling',
    title: { zh: '病毒衣殼正二十面體省基因法', en: 'Viral Icosahedral Genetic Thrift' },
    sci: 'Caspar–Klug quasi-equivalence',
    field: { zh: '分子幾何', en: 'Molecular Geometry' },
    tag: 'geometry',
    body: {
      zh: '病毒基因組極度短小，無力編碼數百種形狀不同的外殼零件，於是只寫一兩種重複蛋白質子單元，利用正二十面體對稱性自組裝出容積最大且封閉穩固的奈米膠囊。高度重複模組能以極小藍圖建造最大容器。',
      en: 'With tiny genomes, viruses encode just one or two identical capsid proteins that self-assemble into symmetric icosahedral shells enclosing maximum volume. High symmetry builds sturdy containers from microscopic blueprints.'
    },
    note: {
      zh: 'Caspar & Klug (1962) 以三角化數 T 系統化解釋如何用 60 的倍數顆近似等效蛋白鋪出不同尺寸球殼。',
      en: 'Caspar & Klug (1962) formalized quasi-equivalent packing via triangulation numbers (T-numbers).'
    },
    query: 'viral capsid icosahedral symmetry Caspar Klug genetic economy'
  },
  {
    id: 'caddisfly-silk-mosaic-armor',
    title: { zh: '石蛾幼蟲自拼碎石幾何鎧甲', en: 'Caddisfly Modular Stone Cases' },
    sci: 'Trichoptera · Mosaic case',
    field: { zh: '建築拼貼', en: 'Mosaic Architecture' },
    tag: 'geometry',
    body: {
      zh: '石蛾幼蟲在溪底揀選大小相近的砂粒、木屑或螺殼，以防水絲腺黏合拼成緊貼體表的筒狀護甲，既加重壓底抗急流又能偽裝防魚。善用手邊雜料按尺寸篩選密排，也能低成本做出貼身防禦。',
      en: 'Caddisfly larvae sort local sand grains, twigs, and pebbles by fit and lash them with underwater silk into weighted camouflage tubes. Screening cheap local scrap by size outperforms manufacturing custom armor from scratch.'
    },
    note: {
      zh: '不同溪流物種依流速差異挑選高密度細砂（增重抗沖）或中空細枝（減重便爬）。',
      en: 'Swift-stream species pick dense ballast sand while calm-water relatives weave lighter leaf strips.'
    },
    query: 'caddisfly larva mosaic silk case stone size selection'
  },
  {
    id: 'dragonfly-wing-corrugation',
    title: { zh: '蜻蜓翅脈波浪折疊抗扭轉', en: 'Dragonfly Corrugated Wing Stiffening' },
    sci: 'Anisoptera · Z-section corrugation',
    field: { zh: '氣動結構', en: 'Aero-Structures' },
    tag: 'geometry',
    body: {
      zh: '薄如透明玻璃紙的蜻蜓翅膀並未平鋪一片，而是在前緣與弦向做成微米級鋸齒摺痕截面，既大幅提高彎曲與抗扭剛度，又僅增不到一成重量，同時捕獲微渦提升滑翔升力。褶皺幾何能讓紙片擁有板樑級力學表現。',
      en: 'Paper-thin dragonfly wings fold into sharp spanwise zig-zags that boost bending stiffness dramatically at almost zero weight cost while trapping stabilizing micro-vortices. Corrugation lifts thin sheets into structural beams.'
    },
    note: {
      zh: '與瓦楞紙箱及金屬浪板利用高截面積分布提升抗彎性能屬完全同一原理。',
      en: 'Mirrors industrial corrugated cardboard and ribbed metal decking turned microscopic.'
    },
    query: 'dragonfly wing corrugation bending stiffness aerodynamics Kesel'
  },
  {
    id: 'cactus-pleated-accordion-stem',
    title: { zh: '仙人掌摺皺莖的伸縮儲水幾何', en: 'Cactus Accordion Expansion Ribs' },
    sci: 'Carnegiea gigantea · Rib geometry',
    field: { zh: '形態幾何', en: 'Morphological Geometry' },
    tag: 'geometry',
    body: {
      zh: '巨人柱仙人掌幹身佈滿深縱稜折痕：旱季乾縮時折谷緊貼彼此遮陰散熱，暴雨來臨時則像手風琴拉平擴容吞下數百公升清水而不致爆皮。預留伸縮折紋可在不破壞表皮連續性下獲得巨大容積彈性。',
      en: 'Saguaro stems wear vertical accordion pleats: shrinking folds shade the skin during drought, then flatten smoothly after storms to store hundreds of liters without splitting. Pleated skins grant huge volume swings safely.'
    },
    note: {
      zh: '同時縱稜凸脊也能在正午烈日下對凹谷投射陰影，顯著降低表皮峰值溫度。',
      en: 'Deep ribs also cast shifting self-shadows across neighboring troughs, trimming midday heat load.'
    },
    query: 'saguaro cactus ribbed stem accordion water expansion shading'
  },
  {
    id: 'pangolin-keratin-hex-edge',
    title: { zh: '象牙與骨角層疊角錐紋理', en: 'Schreger Crosshatch Toughening' },
    sci: 'Loxodonta · Schreger lines',
    field: { zh: '纖維幾何', en: 'Fiber Geometry' },
    tag: 'geometry',
    body: {
      zh: '象牙橫切面可見肉眼清晰的交叉「施雷格網紋」，那是無數微細象牙質小管依週期雙向正弦波編織的結果，能均勻承受長達數公尺懸臂彎矩並阻止裂痕貫穿整根象牙。立體斜交編織是長棒抗裂的秘訣。',
      en: 'Cross-sections of elephant ivory reveal criss-crossing Schreger lines formed by undulating dentinal tubules that resist cantilever snapping along meter-long tusks. Interwoven sinusoidal grain stops clean fractures dead.'
    },
    note: {
      zh: '海關亦常透過施雷格交角是否大於 115° 迅速分辨現代象牙與古生物長毛象牙。',
      en: 'Distinct Schreger intersection angles (>115° vs <90°) distinguish modern elephant from woolly mammoth ivory.'
    },
    query: 'elephant ivory Schreger lines sinusoidal toughness mechanics'
  },
  {
    id: 'barnacle-truncated-cone-grip',
    title: { zh: '藤壺截頭圓錐抵抗浪剪力', en: 'Barnacle Frustum Wave Armor' },
    sci: 'Balanomorpha · Base plate',
    field: { zh: '殼體幾何', en: 'Shell Geometry' },
    tag: 'geometry',
    body: {
      zh: '潮間帶藤壺以極低矮寬底的截頭圓錐貼伏岩面，側面傾斜把拍岸巨浪轉化成向下的壓緊力，而非容易掀翻高柱的傾覆彎矩。降重心與斜坡導流是在衝擊邊界穩立不倒的基本法則。',
      en: 'Intertidal barnacles shape their calcite shells as squat truncated cones whose sloped flanks turn sideways wave slams into downward clamping pressure. Low broad slopes neutralize overturning torque in harsh surf.'
    },
    note: {
      zh: '底盤附著所用的藤壺防水蛋白膠至今仍是潮濕黏合材料仿生研究的重要標竿。',
      en: 'Cured barnacle cement remains a benchmark for synthetic adhesives that bond reliably underwater.'
    },
    query: 'barnacle truncated cone shell hydrodynamics wave shear'
  },
  {
    id: 'limpet-conical-suction-profile',
    title: { zh: '帽貝低扁流線殼貼岩防掀', en: 'Limpet Streamlined Conical Shell' },
    sci: 'Patella vulgata',
    field: { zh: '殼體力學', en: 'Shell Mechanics' },
    tag: 'geometry',
    body: {
      zh: '帽貝平緩錐殼不但把水流導向頂面產生類似跑車尾翼的負壓下推力，內壁平滑弧線也避開應力集中，加上極致強韌的齒舌礦晶結構，讓牠穩守浪擊區。外形導流與材料極值缺一不可。',
      en: 'Squat conical limpet shells shed crashing water cleanly while turning lift risk into downward hugging pressure against rock faces. Careful profile angles beat raw glue in high-velocity zones.'
    },
    note: {
      zh: 'Barber et al. (2015) 發現帽貝齒舌含針鐵礦奈米纖維，其抗拉強度甚至挑戰天然蜘蛛絲紀錄。',
      en: 'Barber et al. (2015) measured goethite nanofibers in limpet teeth rivaling spider silk in tensile strength.'
    },
    query: 'limpet shell hydrodynamics goethite teeth strength Barber 2015'
  },
  {
    id: 'romanesco-broccoli-fractal-bud',
    title: { zh: '寶塔花椰菜自相似螺旋分形', en: 'Romanesco Fractal Bud Geometry' },
    sci: 'Brassica oleracea · Meristem',
    field: { zh: '分形形態', en: 'Fractal Morphogenesis' },
    tag: 'geometry',
    body: {
      zh: '寶塔花椰菜每顆圓錐小花球都重複母體的螺旋幾何，源於分生組織原本試圖開花卻不斷「提早重啟長莖程序」，讓微小基因節律差層層遞迴放大成壯觀分形。簡單重複規則就能生成看似極度繁複的曲面。',
      en: 'Each conical floret on a Romanesco head mirrors the whole spiral because floral buds repeatedly revert into stem-building spirals slightly ahead of schedule. Simple recursive timing bugs blossom into vivid fractals.'
    },
    note: {
      zh: 'Azpeitia et al., Science (2021) 解開控制此遞迴花序的少數關鍵基因調節迴路。',
      en: 'Azpeitia et al., Science (2021) mapped the minimal gene-expression timing shift creating cauliflower fractals.'
    },
    query: 'Romanesco cauliflower fractal morphogenesis Azpeitia 2021 Science'
  },
  {
    id: 'fern-barnsley-self-similarity',
    title: { zh: '蕨葉羽裂的自相似省料藍圖', en: 'Fern Frond Self-Similar Growth' },
    sci: 'Affine recursion · Pteridophyta',
    field: { zh: '形態發生', en: 'Morphogenesis' },
    tag: 'geometry',
    body: {
      zh: '同一張蕨葉上的小羽片幾乎是整片葉子的縮小複製，代表發育基因只需編寫一組基礎分枝子程式並控制衰減倍率，就能鋪出巨大的捕光面積。用遞迴壓縮藍圖長度，是低資訊量建構高複雜結構的捷徑。',
      en: 'Pinnae along a fern frond repeat a shrunken template of the whole blade, letting a compact developmental rule unfold large light-harvesting canopies. Recursive subroutines compress complex geometry into short code.'
    },
    note: {
      zh: '數學家 Michael Barnsley 證明只需四組簡單的二維仿射變換，就能以電腦精準重現鐵線蕨剪影。',
      en: 'Michael Barnsley showed four tiny affine matrix rules suffice to generate realistic fern silhouettes.'
    },
    query: 'fern frond self similarity Barnsley fern affine recursion'
  },
  {
    id: 'shell-chiral-left-right-twist',
    title: { zh: '蝸牛手性螺旋的單一基因鎖', en: 'Snail Shell Chirality Switch' },
    sci: 'Formin / Ldia1 · Sinistral twist',
    field: { zh: '不對稱幾何', en: 'Chiral Geometry' },
    tag: 'geometry',
    body: {
      zh: '絕大多數蝸牛殼皆呈右旋，若偶發基因突變轉成罕見左旋，常因生殖孔方位錯位而難以與多數派交配；但少數地區卻因專吃右旋蝸牛的蛇類捕食者，意外替左旋個體保留演化避難所。幾何規範既可形成鎖定，也能充當防禦屏障。',
      en: 'Nearly all snails coil dextrally so mating apertures align; rare sinistral mutants face mating isolation—yet gain a sharp survival edge wherever right-jawed snail-eating snakes hunt. Geometric symmetry locks shape norms and loopholes alike.'
    },
    note: {
      zh: 'Hoso et al., Nature Communications (2010) 驗證日本右偏顎鈍頭蛇如何推動左旋蝸牛獨立演化。',
      en: 'Hoso et al. (2010) linked asymmetric snake jaws directly to the survival and speciation of left-coiled snails.'
    },
    query: 'snail shell chirality sinistral snake predation Hoso 2010'
  },
  {
    id: 'narwhal-tusk-helical-symmetry',
    title: { zh: '一角鯨螺旋長牙防止長偏', en: 'Narwhal Tusk Helical Straightening' },
    sci: 'Monodon monoceros',
    field: { zh: '生長幾何', en: 'Growth Geometry' },
    tag: 'geometry',
    body: {
      zh: '雄性一角鯨左犬齒筆直長達兩三公尺卻極少彎偏，秘訣在於緩慢旋轉成長（恆定左旋螺旋），把任何微小的不對稱生長誤差平均抵消在三百六十度方向上。刻意旋轉能將系統性偏誤化為筆直穩定。',
      en: 'Male narwhal tusks grow meters straight without curling by twisting gently as they extend—averaging minor growth biases equally around the full circle. Steady rotation cancels systematic drift automatically.'
    },
    note: {
      zh: '與人類子彈膛線或傳統工匠轉動木材刨圓利用相同的幾何誤差平均化原理。',
      en: 'Same error-averaging principle behind rotating pottery wheels and rifled barrels.'
    },
    query: 'narwhal tusk helical twist straight growth error averaging'
  },
  {
    id: 'beehive-rhombic-dodecahedron-base',
    title: { zh: '蜂巢底面的菱形十二面體交角', en: 'Honeycomb Rhombic-Base Angles' },
    sci: '109.47° · Minimal wax junction',
    field: { zh: '立體幾何', en: '3D Geometry' },
    tag: 'geometry',
    body: {
      zh: '雙面蜂巢並不是平底對貼，而讓背對背兩層六角管錯開半格，各自以三塊菱形斜板拼成約 109.47° 的三面錐底咬合，把兩側壁材與壓力差均勻分配。交錯半格三維咬合既省蠟又大幅抗剪。',
      en: 'Back-to-back honeycomb layers offset half a cell so three tilted rhombic floor plates interlock at ~109.47°, sharing walls cleanly across both sides. Staggered 3D joints squeeze extra volume out of minimal wax.'
    },
    note: {
      zh: '歷史趣聞：Maraldi 與 Réaumur 曾據計算探討此角，實際誤差極小，與肥皂泡表面張力自然極小化角一致。',
      en: 'Closely matches Plateau’s tetrahedral vertex angle formed spontaneously in back-to-back soap-film layers.'
    },
    query: 'honeycomb rhombic base 109.47 Maraldi angle minimal surface'
  },
  {
    id: 'weaire-phelan-foam-structure',
    title: { zh: '泡棉分割的威爾—菲倫極小格', en: 'Weaire–Phelan Foam Minimal Grid' },
    sci: 'Equal-volume 3D partition',
    field: { zh: '空間剖分', en: 'Space Partitioning' },
    tag: 'geometry',
    body: {
      zh: '長久以來人們以為克爾文十四面體是最省膜面積的三維等體積剖分，直到 1994 年物理學家借電腦找到「威爾—菲倫結構」（混搭兩種微差多面體），表面積比純一重複格更省約 0.3%。完美單一磚塊有時輸給雙磚混搭。',
      en: 'Kelvin’s single repeating tile seemed optimal for dividing 3D space into equal bubbles until Weaire & Phelan (1994) beat it by mixing two slightly different polyhedra to trim surface area further. Hybrid tiling can edge out uniform grids.'
    },
    note: {
      zh: '2008 年北京奧運國家游泳中心「水立方」外牆即以威爾—菲倫幾何為結構發想。',
      en: 'Inspired the steel facade geometry of Beijing’s Water Cube aquatics center.'
    },
    query: 'Weaire Phelan structure Kelvin foam minimal surface area'
  },
  {
    id: 'urchin-spine-porous-ceramic',
    title: { zh: '海膽長刺的極輕單晶海綿柱', en: 'Sea Urchin Spongy Calcite Spines' },
    sci: 'Paracentrotus · Bicontinuous',
    field: { zh: '多孔結構', en: 'Porous Materials' },
    tag: 'geometry',
    body: {
      zh: '海膽脆弱的方解石尖刺看似單一硬晶體，顯微下卻是滿布連通圓孔的雙連續迷宮骨架，兼具驚人的吸收衝擊能力與低自重，折斷時裂紋亦不會直劈到底。微多孔發泡結構讓脆礦變得可預期且易修補。',
      en: 'Microscopy reveals brittle-looking sea urchin spines are lacy, bicontinuous calcite sponges that crush gradually to absorb blows instead of shattering outright. Engineered porosity softens brittle mineral failures.'
    },
    note: {
      zh: '其連通孔格拓撲非常接近數學上的施瓦茨 P 曲面（Schwarz P minimal surface）。',
      en: 'Internal geometry approximates triply periodic minimal surfaces like the Schwarz P structure.'
    },
    query: 'sea urchin spine stereom calcite bicontinuous minimal surface'
  },
  {
    id: 'chameleon-skin-nanocrystal-lattice',
    title: { zh: '變色龍調控晶格間距變色', en: 'Chameleon Photonic Crystal Tuning' },
    sci: 'Furcifer pardalis · Iridophores',
    field: { zh: '可調光學', en: 'Tunable Optics' },
    tag: 'geometry',
    body: {
      zh: '變色龍迅速轉紅或黃並非搬運色素，而是主動伸縮真皮層內排列整齊的鳥嘌呤奈米晶體網格間距，瞬間改變建設性干涉反射的波長。改動同一組結構元件的間距，比反覆更換化學材料快得多。',
      en: 'Panther chameleons shift hues rapidly by loosening or tightening guanine nanocrystal lattices inside skin cells, sliding reflected wavelengths across the spectrum. Tuning spacing beats swapping chemical dyes.'
    },
    note: {
      zh: 'Teyssier et al., Nature Communications (2015) 以顯微光譜推翻「單靠色素泡擴散」的教科書舊說。',
      en: 'Teyssier et al. (2015) revealed active lattice tuning replaces simple pigment shifting in panther chameleons.'
    },
    query: 'panther chameleon guanine nanocrystal lattice Teyssier 2015'
  },
  {
    id: 'jewel-beetle-circular-polarization',
    title: { zh: '金龜子螺旋鞘翅反射圓偏振光', en: 'Scarab Circularly Polarized Sheen' },
    sci: 'Chrysina gloriosa · Helical chitin',
    field: { zh: '旋光結構', en: 'Chiral Optics' },
    tag: 'geometry',
    body: {
      zh: '寶石金龜子金屬光澤鞘翅內的幾丁質分子呈左旋膽固醇液晶堆疊，只反射左旋圓偏振光，形成多數鳥類無法看透、卻可能供同類辨識的隱密光學通道。扭轉材料微結構即可切出隱藏通訊頻段。',
      en: 'Metallic scarab cuticles stack chitin like a cholesteric liquid crystal helix, reflecting left-handed circularly polarized light. Helical micro-packing creates private optical signatures hidden to ordinary intensity vision.'
    },
    note: {
      zh: '部分物種如寶石螳螂蝦具備偵測圓偏振光的視覺感官能力，應用於水下對比度強化。',
      en: 'Mantis shrimp independently possess specialized photoreceptors sensitive to circular polarization.'
    },
    query: 'Chrysina beetle circularly polarized structural color cholesteric'
  },
  {
    id: 'starfish-pentaradial-ossicles',
    title: { zh: '海星五輻體軸的平面無偏重', en: 'Pentaradial Ossicle Architecture' },
    sci: 'Echinodermata · Catch collagen',
    field: { zh: '對稱幾何', en: 'Symmetry Geometry' },
    tag: 'geometry',
    body: {
      zh: '棘皮動物幼體原本左右對稱，變態後轉為無頭尾差別的五輻對稱，加上能在幾秒內由軟轉硬的「可變膠原組織」，讓牠從任何方向應付威脅與抓開貝殼。環境威脅來自四面八方時，徑向對稱遠優於單方向箭頭型。',
      en: 'Echinoderms morph from bilateral larvae into headless five-fold adults backed by mutable collagen that locks rigid on demand. Radial layouts defend and forage equally across 360° whenever threats lack a single front.'
    },
    note: {
      zh: '科學家研究海星與海參的「可變膠原組織」開發可隨電訊號切換軟硬度的微創醫材。',
      en: 'Mutable catch collagen inspires bio-mimetic stiffness-switching medical implants and soft robots.'
    },
    query: 'echinoderm pentaradial symmetry mutable collagenous tissue'
  },
  {
    id: 'peacock-feather-melanin-grid',
    title: { zh: '孔雀尾羽黑色素棒的二維光柵', en: 'Peacock Feather Melanin Lattice' },
    sci: 'Pavo cristatus · Photonic rod grid',
    field: { zh: '結構生色', en: 'Structural Color' },
    tag: 'geometry',
    body: {
      zh: '孔雀開屏絢爛的藍綠眼斑其實全靠褐色黑色素微棒嵌入角蛋白中排成二維晶格，微調棒距幾十奈米便瞬間由藍轉綠轉黃。單一原料搭配微小幾何位移，勝過維持數十條獨立化學合成產線。',
      en: 'Peacock eye-spots hold only brown melanin rods arranged in 2D keratin grids; shifting lattice spacing by nanometers swings color from blue to gold. One basic ink plus geometric tuning replaces a dozen pigment factories.'
    },
    note: {
      zh: 'Zi et al., PNAS (2003) 以電子顯微鏡與光學計算證實二維光子晶體週期決定所有虹彩色階。',
      en: 'Zi et al., PNAS (2003) quantified the exact rod spacings behind every iridescent peacock hue.'
    },
    query: 'peacock feather melanin rod photonic crystal Zi 2003 PNAS'
  },
  {
    id: 'snow-crystal-dendritic-sixfold',
    title: { zh: '雪花六角枝狀對稱生長', en: 'Six-Fold Dendritic Snow Growth' },
    sci: 'Ice Ih hexagonal lattice',
    field: { zh: '晶體幾何', en: 'Crystal Geometry' },
    tag: 'geometry',
    body: {
      zh: '水分子結晶的六角分子鍵鎖死宏觀六瓣對稱，而飄落雲層時六個尖角同時經歷極其相似的微溫濕序列，使六側同步分岔又彼此細微差異。全域共享邊界歷史再加上局部微擾動，造出千變萬化的對稱形貌。',
      en: 'Hydrogen bonds lock ice into six-fold symmetry, and all six tips share nearly identical temperature-humidity histories while falling—branching synchronously yet differing wildly between flakes. Shared history shapes matched symmetry.'
    },
    note: {
      zh: 'Kenneth Libbrecht 系統分類出逾三十五種隨溫度（約 -2°C、-5°C、-15°C）劇烈翻轉的板狀與針狀冰晶形態圖。',
      en: 'Libbrecht mapped sharp transitions between flat plates and hollow needles across narrow degree windows.'
    },
    query: 'snowflake hexagonal dendritic morphology diagram Libbrecht'
  },
  {
    id: 'salt-polygon-convection-crust',
    title: { zh: '鹽灘六角多邊形的對流印記', en: 'Salt-Flat Convection Polygons' },
    sci: 'Buoyancy-driven convection',
    field: { zh: '地貌幾何', en: 'Patterned Ground' },
    tag: 'geometry',
    body: {
      zh: '乾燥鹽沼如烏尤尼與死亡谷常浮現一公尺寬的規律六角鹽脊，並非單靠乾裂拉扯，而是地下高密度濃鹽水下沉、較淡地下水上升構成的垂直對流胞，把鹽分整齊堆疊在下降邊界線上。',
      en: 'Meter-wide hexagonal ridges across salt flats like Uyuni and Death Valley mirror hidden underground convection: dense brine sinks along ridge lines while fresher groundwater rises in centers. Invisible flow paints neat tiles on top.'
    },
    note: {
      zh: 'Lasser et al., Phys. Rev. X (2023) 結合野外掃描與數值模擬確認垂直密度對流主導六角邊界波長。',
      en: 'Lasser et al., PRX (2023) linked ridge spacing tightly to subterranean brine convection plumes.'
    },
    query: 'salt flat polygon crust convection Lasser 2023 PRX'
  },
  {
    id: 'giant-causeway-column-width',
    title: { zh: '玄武岩柱徑取決於冷卻速度', en: 'Basalt Column Spacing & Cooling' },
    sci: 'Cooling front speed',
    field: { zh: '熱力斷裂', en: 'Thermal Fracture' },
    tag: 'geometry',
    body: {
      zh: '冷卻越緩慢均一的厚熔岩層長出的六角柱越粗大規律，表面急速淬火的薄層則裂成細碎不規則小柱。外部條件改變的速度，直接寫死結構內部的特徵單元尺寸與整齊度。',
      en: 'Slow, uniform cooling deep inside thick lava flows nucleates wide, crisp hexagonal columns, while fast surface quenching shatters into thin irregular shards. Rate of change directly sets structural grain size.'
    },
    note: {
      zh: 'Goehring 等人以玉米澱粉漿乾燥實驗在桌面上重現極相似的粗細柱狀節理縮放關係。',
      en: 'Tabletop drying starch slurries reproduce the exact column-diameter scaling seen in volcanic basalts.'
    },
    query: 'columnar basalt diameter cooling rate starch experiment Goehring'
  },
  {
    id: 'spider-silk-beta-sheet-crystal',
    title: { zh: '蛛絲奈米晶體與無定形軟鏈', en: 'Spider Silk Nanocrystal Matrix' },
    sci: 'Nephila · β-sheet nanocrystals',
    field: { zh: '奈米幾何', en: 'Nano-Geometry' },
    tag: 'geometry',
    body: {
      zh: '蜘蛛牽引絲之所以兼具媲美高強鋼絲的抗拉性與絕佳延展度，秘訣在於僅幾奈米寬的硬質 β 摺疊晶塊嵌在柔軟螺旋蛋白網中。把硬晶尺寸壓到極微，就能繞開微裂紋擴展臨界點並同時兼顧高韌性。',
      en: 'Dragline silk pairs nanometer-tiny stiff β-sheet crystals inside stretchy amorphous chains; shrinking rigid blocks below critical flaw size prevents sudden snapping while keeping huge elasticity. Small crystals beat big blocks.'
    },
    note: {
      zh: 'Keten et al., Nature Materials (2010) 透過分子模擬揭開 2–4 奈米臨界晶塊尺寸的力學轉折。',
      en: 'Keten et al. (2010) computed why β-sheet crystals capped at a few nanometers maximize toughness.'
    },
    query: 'spider silk beta sheet nanocrystal confinement Keten 2010'
  },
  {
    id: 'horse-hoof-tubule-crack-arrest',
    title: { zh: '馬蹄中空角質管的垂直阻裂', en: 'Horse Hoof Crack-Arrest Tubules' },
    sci: 'Equus caballus · Keratin tubules',
    field: { zh: '仿生防裂', en: 'Fracture Mechanics' },
    tag: 'geometry',
    body: {
      zh: '奔馳馬匹每天承受數噸衝擊力，馬蹄角質壁裡排滿密密麻麻的中空微管，任何由地面往上竄的裂縫遇見孔管環壁便被迫偏轉折向外側脫落，保住深處軟組織。預設偏轉路徑比祈禱永不開裂更務實。',
      en: 'Equine hoof walls lace keratin with vertical hollow tubules that gently steer approaching ground cracks outward and sideways, letting worn chips flake safely without splitting upward into living flesh. Design safe failure detours.'
    },
    note: {
      zh: '這套「導裂而非硬擋」的防禦幾何被納入多款高耐衝擊頭盔內襯與工程陶瓷開發。',
      en: 'Crack-deflecting tubules guide impact-tolerant composite design for footwear and protective helmets.'
    },
    query: 'horse hoof wall keratin tubules crack deflection mechanics'
  },
  {
    id: 'toucan-beak-foam-keratin-shell',
    title: { zh: '巨嘴鳥喙外硬內泡的極輕樑', en: 'Toucan Beak Sandwich Beam' },
    sci: 'Ramphastos toco · Foam core',
    field: { zh: '三明治結構', en: 'Sandwich Structures' },
    tag: 'geometry',
    body: {
      zh: '巨嘴鳥嘴長占體長三分之一卻輕盈得不壓頭，外層是極薄重疊角質瓦片，內芯填入中空骨小樑泡棉，以典型「三明治夾芯結構」抵抗咬合力而幾乎無多餘重量。極輕大尺寸延伸物全賴夾芯幾何。',
      en: 'A toucan’s oversized bill stays astonishingly light by wrapping a paper-thin keratin tile skin around airy bony trabecular foam—a classic engineering sandwich beam resisting bending at minimal mass.'
    },
    note: {
      zh: 'Meyers et al., Acta Biomaterialia (2005) 量化其極高剛重比；同時喙部豐富血管也兼當散熱輻射器。',
      en: 'Both a lightweight sandwich structure (Seki et al. 2005) and a controllable thermal radiator (Tattersall 2009).'
    },
    query: 'toucan beak keratin foam sandwich structure Seki Meyers'
  },
  {
    id: 'bone-trabeculae-stress-truss',
    title: { zh: '股骨海綿骨順應應力軸線排', en: 'Trabecular Bone Stress Alignment' },
    sci: 'Wolff’s law · Cancellous lattice',
    field: { zh: '自適應結構', en: 'Adaptive Structures' },
    tag: 'geometry',
    body: {
      zh: '剖開人類大腿骨端可見內部海綿骨小樑幾乎完美對齊主拉應力與主壓應力曲線，與十九世紀結構工程師畫出的起重機桁架圖幾乎一模一樣。只沿實際受力軌道堆料，空餘空間全留作造血骨髓。',
      en: 'Inside the femur head, lacy trabecular struts align cleanly along principal tension and compression trajectories—eerily matching truss diagrams for curved cranes. Put mass only where forces actually travel.'
    },
    note: {
      zh: '1892 年 Julius Wolff 系統整理骨重塑定律；如今 3D 列印拓撲最佳化演算法正遵循同套原則。',
      en: 'Wolff’s law inspired modern structural topology optimization and lattice 3D printing.'
    },
    query: 'trabecular bone stress trajectories Wolff law Culmann crane'
  },
  {
    id: 'turtle-carapace-domed-suture',
    title: { zh: '龜殼骨縫波浪咬合減震抗壓', en: 'Turtle Shell Wavy-Suture Flex' },
    sci: 'Testudines · Collagen sutures',
    field: { zh: '殼體裝甲', en: 'Shell Armor' },
    tag: 'geometry',
    body: {
      zh: '烏龜穹頂背甲由肋骨與脊椎擴展癒合而成，相鄰骨板間不是平滑直線死黏，而做成帶軟組織的波浪鋸齒縫：平時微弱呼吸與輕負載能柔順微動，遭受掠食者狠咬時鋸齒瞬間互鎖變身剛性鐵盾。',
      en: 'Turtle shells fuse ribs across jagged wavy sutures lined with soft collagen: modest everyday loads flex comfortably, yet a sharp predator bite jams teeth shut into rigid armor. Wavy seams switch stiffness strictly under threat.'
    },
    note: {
      zh: 'Krauss et al., Advanced Materials (2009) 實測揭開龜殼骨縫的雙階段變剛度力學。',
      en: 'Krauss et al. (2009) demonstrated load-dependent stiffening across turtle carapace sutures.'
    },
    query: 'turtle carapace wavy sutures stiffness switching Krauss 2009'
  },
  {
    id: 'armadillo-banded-mobility-rings',
    title: { zh: '犰狳剛環與軟帶交替裝甲', en: 'Armadillo Banded Flexible Shell' },
    sci: 'Dasypus novemcinctus · Osteoderms',
    field: { zh: '關節幾何', en: 'Articulated Armor' },
    tag: 'geometry',
    body: {
      zh: '九帶犰狳將硬質皮骨板與柔性膠原帶分成前盾、活動帶與後盾，各硬板間保留微滑動角度，讓牠同時享有全甲防護又能蜷曲鑽洞。模組化切段與彈性鉸鏈能化解剛性包覆與行動自由的對立。',
      en: 'Armadillos embed bony osteoderms in tiled bands separated by pliable collagen belts, uniting rigid puncture protection with agile curling. Segmented armor resolves the ancient tension between shield and hinge.'
    },
    note: {
      zh: '即使單片六角骨板遭裂傷，周邊軟膠原纖維縫也能阻擋裂紋跨片蔓延。',
      en: 'Individual polygonal tiles break independently without shattering neighboring plates.'
    },
    query: 'armadillo osteoderm banded flexible armor collagen fibers'
  },
  {
    id: 'bivalve-scallop-rib-corrugation',
    title: { zh: '扇貝放射摺稜增剛兼抗壓', en: 'Scallop Radial Rib Shell' },
    sci: 'Pectinidae · Shell pleating',
    field: { zh: '薄殼構造', en: 'Thin-Shell Design' },
    tag: 'geometry',
    body: {
      zh: '扇貝必須靠自身拍合雙殼噴水逃命，不能揹著厚重笨殼，於是演化出放射狀深摺稜提升薄殼抗壓與抗咬合剛度，保持超輕質量。增加幾何褶皺深度，往往遠比增加殼壁厚度更省材料。',
      en: 'Swimming scallops must stay light enough to clap away from starfish, so radial corrugations stiffen razor-thin valves against crabs without hefty mass. Deep pleats beat thick plates for mobile armor.'
    },
    note: {
      zh: '其後緣平滑雙耳槽同時也幫噴水方向整流，兼具力學加強與推進噴嘴機能。',
      en: 'Posterior shell ears also shape directional water jets during rapid escape clapping.'
    },
    query: 'scallop shell radial ribs buckling stiffness jet swimming'
  },
  {
    id: 'sunflower-fermat-spiral-packing',
    title: { zh: '向日葵花盤的等面積費馬螺旋', en: 'Fermat Spiral Seed Packing' },
    sci: 'r = c√n · θ = n·137.508°',
    field: { zh: '最佳密排', en: 'Optimal Packing' },
    tag: 'geometry',
    body: {
      zh: '向日葵種子除了維持約 137.5° 的黃金發散角，第 n 顆種子距中心距離還大致與 √n 成正比，讓中心與外緣每一顆種子所佔面積幾乎完全等大且無空洞。平方根擴張律解決了圓盤邊緣稀鬆的浪費。',
      en: 'Sunflower seeds pair the golden angle with radius scaling roughly as √n (Fermat’s spiral), giving center and outer seeds near-identical packing area with zero radial gaps. Square-root spacing eliminates loose outer rims.'
    },
    note: {
      zh: '此等面積螺旋布置已被借用於聚光型太陽能熱電廠的定日鏡陣列排列，顯著縮小占地與遮蔭損失。',
      en: 'Noone et al., Solar Energy (2012) adapted Fermat spirals to heliostat solar fields, trimming shading losses.'
    },
    query: 'Fermat spiral sunflower seed packing heliostat solar field Noone'
  },
  {
    id: 'conifer-needle-cylindrical-pack',
    title: { zh: '松針半圓弧形簇生省體積', en: 'Conifer Needle Wedge Bundling' },
    sci: 'Pinus · Fascicle cross-section',
    field: { zh: '截面幾何', en: 'Cross-Section Packing' },
    tag: 'geometry',
    body: {
      zh: '五針松或二針松的細長松針橫截面並非正圓，而是像切披薩般的扇形或半圓：每根單獨看稜角分明，收合在一起時正好拼成緊實圓柱塞進葉鞘內防寒抗風。設計零件時先預想收納時的合體截面。',
      en: 'Pine needles in a bundle sport wedge-shaped cross-sections—pie slices that fold together inside their sheath into a sleek tight cylinder against frost and wind. Shape components for how they pack together, not only solo.'
    },
    note: {
      zh: '針數為兩針常呈半圓、三針呈 120° 扇形、五針則呈 72° 窄楔形完美密合。',
      en: 'Two-needle bundles form semicircles, three-needle form 120° wedges, and five-needle form 72° slices.'
    },
    query: 'pine needle fascicle cross-section wedge packing geometry'
  },
  {
    id: 'coral-brain-labyrinth-turing',
    title: { zh: '腦紋珊瑚的褶皺迷宮擴表面', en: 'Brain Coral Meandering Surface' },
    sci: 'Diploria labyrinthiformis',
    field: { zh: '表面積幾何', en: 'Surface Area' },
    tag: 'geometry',
    body: {
      zh: '腦紋珊瑚把平坦圓頂雕成曲折蜿蜒的溝壑迷宮，在不擴張礁盤底座占地的前提下大幅拉高表層珊瑚蟲面積與捕捉光線浮游生物的機會。有限投影底面積靠折疊起伏搶回立體產能。',
      en: 'Brain corals fold a spherical dome into meandering valleys, packing far more living polyps and light-catching area onto the same compact footprint. Folding surfaces reclaims capacity inside tight spatial budgets.'
    },
    note: {
      zh: '深凹溝槽同時也能截流微弱渦流，延長水流停留時間利於珊瑚蟲進食與氣體交換。',
      en: 'Valleys also trap gentle vortices, lengthening fluid dwell time for oxygen exchange and prey capture.'
    },
    query: 'brain coral meandering grooves surface area packing mass transfer'
  },
  {
    id: 'shark-tooth-serrated-angle',
    title: { zh: '鯊魚三角鋸齒牙的剪切幾何', en: 'Shark Serrated Blade Geometry' },
    sci: 'Carcharodon · Edge serration',
    field: { zh: '切割幾何', en: 'Cutting Geometry' },
    tag: 'geometry',
    body: {
      zh: '不同食性鯊魚牙形截然分明：吃滑溜魚類者呈細長錐針鎖定，切大型海豹者則帶寬三角扁刃配微鋸齒，把垂直咬力轉化為極低摩擦的拉鋸剪切。刃口幾何決定了用相同力氣能切入哪種介面。',
      en: 'Shark teeth mirror diet strictly: needle spikes pin slippery fish while broad serrated triangles slice dense blubber via sawing shear. Tuning edge geometry concentrates modest jaw force onto minimal contact lines.'
    },
    note: {
      zh: '鋸齒邊緣亦易磨損，因此鯊魚用傳送帶般終生替換齒列，避開維護單一永久刃口的難題。',
      en: 'Conveyor-belt tooth replacement bypasses the fragility of trying to maintain one lifelong razor.'
    },
    query: 'shark tooth morphology serrated cutting mechanics diet'
  },
  {
    id: 'cobra-hood-rib-geometry',
    title: { zh: '眼鏡蛇頸部肋骨撐展寬盾', en: 'Cobra Hood Cantilever Expansion' },
    sci: 'Naja · Cervical ribs',
    field: { zh: '形態放大', en: 'Profile Amplification' },
    tag: 'geometry',
    body: {
      zh: '眼鏡蛇平時細長利於鑽洞掠食，受威脅時旋轉前段可動頸肋瞬間撐起寬大扁平頸盾，在幾乎不增加真實體重下將視覺體積放大數倍。幾何變形放大存在感，能不戰而屈敵人省去打鬥傷害。',
      en: 'Cobras keep narrow profiles for burrowing yet flare hinged cervical ribs sideways to turn a slender neck into a broad intimidating shield with zero added mass. Foldable silhouette tricks resolve threats without costly combat.'
    },
    note: {
      zh: '摺傘、河豚充水鼓脹與傘蜥頸褶皆屬「低靜態負擔、高動態威懾體積」的同一幾何策略。',
      en: 'Shares the low-mass deployable bluff tactic with frilled lizards and pufferfish inflation.'
    },
    query: 'cobra hood cervical rib expansion threat display biomechanics'
  },
  {
    id: 'seed-maple-samara-autorotation',
    title: { zh: '楓樹翅果偏心葉翼自轉緩降', en: 'Maple Samara Autorotation' },
    sci: 'Acer · Leading-edge vortex',
    field: { zh: '飛行幾何', en: 'Flight Geometry' },
    tag: 'geometry',
    body: {
      zh: '楓樹翅果把重種子鎖在翼根一端，拋落空氣中立刻誘發穩定偏心自轉，在翼前緣產生緊附的穩定前緣渦流（LEV）大幅提高升力，下降速度減半讓微風吹得更遠。非對稱重心配置就能喚起免費氣動剎車。',
      en: 'Maple seeds lump mass at one tip of a dry wing to trigger steady spinning, pinning a stable leading-edge vortex aloft that doubles effective drag and lingers in light breezes. Asymmetric mass turns passive leaves into helicopters.'
    },
    note: {
      zh: 'Lentink et al., Science (2009) 用粒子影像測速儀（PIV）揭曉其高升力旋渦結構與蜂鳥懸停同源。',
      en: 'Lentink et al., Science (2009) measured stable leading-edge vortices identical in principle to hovering insect wings.'
    },
    query: 'maple seed samara leading edge vortex Lentink 2009 Science'
  },
  {
    id: 'dandelion-pappus-separated-vortex',
    title: { zh: '蒲公英冠毛多孔渦環懸浮', en: 'Dandelion Porous Vortex Flight' },
    sci: 'Taraxacum officinale',
    field: { zh: '多孔流體', en: 'Porous Aerodynamics' },
    tag: 'geometry',
    body: {
      zh: '蒲公英頂端傘狀冠毛逾九成是空隙，看似透風漏氣，實際上恰恰是這組精準孔隙率讓空氣穿流形成穩定的「分離渦環」掛在毛束上方，升力效率竟高達實心圓盤的四倍。有時留九成空隙比做實心壁更托得住重量。',
      en: 'Over 90% empty space, a dandelion’s bristled pappus lets just enough air bleed through to trap a hovering vortex ring safely detached overhead—yielding four times the drag efficiency of a solid parachute. Controlled porosity beats solid canopies.'
    },
    note: {
      zh: 'Cummins et al., Nature (2018) 證實這組由約百根細絲組成的天然透氣減速傘堪稱最小耗材氣動設計。',
      en: 'Cummins et al., Nature (2018) imaged the stabilized separated vortex ring above dandelion tufts.'
    },
    query: 'dandelion pappus separated vortex ring Cummins 2018 Nature'
  },
  {
    id: 'elsinoe-alsomitra-gliding-wing',
    title: { zh: '爪哇黃瓜種子寬翼滑翔曲線', en: 'Alsomitra Gliding Seed Airfoil' },
    sci: 'Alsomitra macrocarpa',
    field: { zh: '無尾翼滑翔', en: 'Tailless Airfoil' },
    tag: 'geometry',
    body: {
      zh: '爪哇黃瓜薄膜翅果翼展可達十多公分，後緣略微上翹且前緣居中配重，天然構成零尾翼也能穩定俯仰滑翔的飛翼幾何，能飄出數百公尺。適當的後緣反彎角（reflex）讓無尾翼飛行體自動回正。',
      en: 'Paper-thin Alsomitra seeds span ~13 cm with a slightly upturned trailing edge and forward seed weight, forming a self-stabilizing tailless flying wing that glides smoothly through quiet rainforest air. Subtle reflex curves tame pitch automatically.'
    },
    note: {
      zh: '奧地利航空先驅 Igo Etrich 曾直接描繪此種子輪廓來研發早期穩定無尾翼滑翔機 Taube。',
      en: 'Directly inspired aviation pioneer Igo Etrich’s early tailless aircraft wing designs.'
    },
    query: 'Alsomitra macrocarpa gliding seed reflex wing Igo Etrich'
  },
  {
    id: 'cat-righting-twist-geometry',
    title: { zh: '貓咪墜落轉體的雙段角動量', en: 'Cat Righting Split-Body Twist' },
    sci: 'Zero net angular momentum',
    field: { zh: '剛體幾何', en: 'Rigid-Body Geometry' },
    tag: 'geometry',
    body: {
      zh: '空中墜落的貓總角動量為零，卻能靠靈活脊椎將身體折成前後兩段各自調整轉動慣量：先收前爪轉前半身、伸前爪收後腿轉後半身，不到一秒便四腳朝地。改變自身幾何形狀即可在無外力矩下重新定向。',
      en: 'With zero net angular momentum in free fall, a cat bends its spine to decouple front and rear halves—tucking forelegs to spin the head fast while extending hindlegs as ballast, then reversing. Shape changes alone pivot orientation mid-air.'
    },
    note: {
      zh: '物理學家稱此幾何效應為「可變形體的規範勢」（gauge phase），同樣應用於太空站無推進劑姿態微調。',
      en: 'Classic example of non-holonomic shape change used in propellant-free satellite attitude maneuvers.'
    },
    query: 'falling cat problem zero angular momentum shape change physics'
  },
  {
    id: 'sandfish-oval-wedge-burrow',
    title: { zh: '沙魚蜥蜴楔形吻部切入流沙', en: 'Sandfish Wedge-Head Burrowing' },
    sci: 'Scincus scincus',
    field: { zh: '顆粒力學', en: 'Granular Mechanics' },
    tag: 'geometry',
    body: {
      zh: '撒哈拉沙魚蜥蜴俯衝鑽沙時平滑扁寬的吻部搭配光滑角質鱗片與收貼四肢，能將周遭鬆散沙粒瞬間推離為低阻「流化區」，讓身體如游水般正弦推進。光滑漸變的楔形截面是突破緻密阻礙的入場券。',
      en: 'Diving straight into dunes, the sandfish lizard sports a shovel-smooth wedge snout and slick scales that shear loose grains into a fluid pocket while it undulates limb-free inside. Gradual wedge shapes turn solid beds fluid.'
    },
    note: {
      zh: 'Maladen et al., Science (2009) 透過 X 光高速攝影確認牠完全收起四肢靠正弦波在沙下游泳。',
      en: 'X-ray imaging (Maladen et al. 2009) showed the lizard tucks limbs flush and swims via traveling body waves.'
    },
    query: 'sandfish lizard granular swimming wedge Maladen 2009 Science'
  },
  {
    id: 'pangolin-scroll-curl-sphere',
    title: { zh: '穿山甲蜷球將弱點鎖死球心', en: 'Pangolin Defensive Sphere Geometry' },
    sci: 'Pholidota · Minimum exposure',
    field: { zh: '防衛幾何', en: 'Defensive Geometry' },
    tag: 'geometry',
    body: {
      zh: '穿山甲遭受大型獅豹圍攻時立刻縮成緊實圓球，把無鱗柔軟腹部完全藏進球心、外部只露鋒利疊瓦硬鱗。在固定體積下球體表面積最小且無突角供下顎咬合抓力，是絕對防衛的最佳拓撲。',
      en: 'Facing big cats, pangolins tuck soft bellies inside a tight overlapping ball, leaving zero exposed edges or leverage angles for jaws to grip. Spheres minimize exposed vulnerability while denying predators a handle.'
    },
    note: {
      zh: '類似的捲球策略亦見於刺蝟與球潮蟲（conglobation），但各物種演化出的關節滑鎖各不相同。',
      en: 'Independent conglobation evolved across hedgehogs, armadillos, and pill millipedes alike.'
    },
    query: 'pangolin conglobation sphere defense overlapping scales mechanics'
  },
  {
    id: 'cactus-spine-conical-droplet',
    title: { zh: '仙人掌刺的錐形曲率拉水', en: 'Cactus Spine Laplace Water Pull' },
    sci: 'Opuntia microdasys · Laplace pressure',
    field: { zh: '表面幾何', en: 'Surface Geometry' },
    tag: 'geometry',
    body: {
      zh: '仙人掌細刺並非只用來嚇跑草食動物：微米級倒鉤與從尖到根漸粗的圓錐幾何產生拉普拉斯壓力差，將霧滴自發從尖端抽往粗根部的親水基座匯集。只靠形狀斜率即可在不耗能源下定向泵送液珠。',
      en: 'Tapered cactus spines carry directional micro-barbs whose conical curvature generates a Laplace pressure gradient, pulling mist droplets automatically from sharp tips toward absorbent stem bases. Geometry alone pumps water uphill against wind.'
    },
    note: {
      zh: 'Ju et al., Nature Communications (2012) 以高速攝影解析多層次刺面如何將微小霧珠持續拉向根端。',
      en: 'Ju et al. (2012) imaged continuous fog capture driven solely by spine taper and groove spacing.'
    },
    query: 'cactus spine Laplace pressure fog collection Ju 2012'
  },
  {
    id: 'leaf-curvature-buckling-stiff',
    title: { zh: '草葉 U 型微凹抗下垂', en: 'Grass Blade Curved Beam Stiffness' },
    sci: 'Gauss Theorema Egregium',
    field: { zh: '曲面幾何', en: 'Surface Geometry' },
    tag: 'geometry',
    body: {
      zh: '就像你必須微微折彎披薩片才不會垂塌一樣，單片平軟葉片與細長草莖會沿縱向彎成淡淡 U 型或 V 型槽，藉高斯絕妙定理強制彎折與拉伸耦合，讓超薄葉面穩穩挺向陽光。微弧曲率把軟皮轉成硬樑。',
      en: 'Just as folding a pizza slice lengthwise stops it from drooping, grass blades arch into subtle U- or V-grooves so bending cannot occur without stretching the tissue. Tiny transverse curvature turns flimsy strips into cantilevers.'
    },
    note: {
      zh: '源自高斯（1827）絕妙定理：非零高斯曲率限制片材在無拉伸條件下的自由彎曲方向。',
      en: 'Follows Gauss’s Theorema Egregium—the same curvature trick stiffening metal tape measures.'
    },
    query: 'grass blade transverse curvature Gauss Theorema Egregium pizza'
  },
  {
    id: 'heliconia-flower-curve-lock',
    title: { zh: '蠍尾蕉花冠精準鎖配鳥喙曲率', en: 'Heliconia Beak-Curve Lock' },
    sci: 'Heliconia · Co-fitted curvature',
    field: { zh: '形態鎖鑰', en: 'Morphological Fit' },
    tag: 'geometry',
    body: {
      zh: '熱帶蠍尾蕉花筒彎成陡峭弧度，恰好只匹配特定幾種長彎喙蜂鳥伸入吸蜜，既擋下偷蜜浪費的短喙訪客，也確保長喙鳥額頭精準沾上花粉帶往同種下一朵。專屬幾何介面大幅降低誤傳與雜交損耗。',
      en: 'Curved heliconia flower tubes mirror the exact arc of specialist hummingbird beaks, filtering out clumsy visitors while positioning pollen squarely onto the bird’s forehead. Tight geometric mating trims channel noise.'
    },
    note: {
      zh: '在少數物種甚至出現公母蜂鳥喙曲度分化，分別對應不同種花筒減少內部搶食。',
      en: 'Some hermit hummingbirds even show sex-specific beak curves tracking distinct flower shapes.'
    },
    query: 'Heliconia flower curvature hermit hummingbird coevolution fit'
  },
  {
    id: 'venus-flytrap-bistable-snap',
    title: { zh: '捕蠅草雙穩態曲面瞬時翻轉', en: 'Flytrap Bistable Shell Snap' },
    sci: 'Dionaea muscipula',
    field: { zh: '彈性幾何', en: 'Elastic Geometry' },
    tag: 'geometry',
    body: {
      zh: '捕蠅草葉瓣本身微向外凸，細胞局部吸水微調自然曲率逼過臨界點後，整片葉殼如壓癟的橡膠半球「啪」一聲瞬間反折合攏，速度遠超植物純滲透極限（僅約 0.1 秒）。預存幾何彈性可繞開慢速驅動器的瓶頸。',
      en: 'Flytrap lobes store elastic tension inside doubly curved shells; slight water shifts cross a snap-buckling threshold, flipping the trap shut in ~100 ms—far faster than osmosis alone. Bistable geometry unlocks rapid power output.'
    },
    note: {
      zh: 'Forterre et al., Nature (2005) 定量量測此由滲透膨壓誘導的雙穩態殼體翻轉相變。',
      en: 'Forterre et al., Nature (2005) characterized the geometric snap-buckling limit powering the snap.'
    },
    query: 'Venus flytrap snap buckling bistability Forterre 2005 Nature'
  },
  {
    id: 'snap-dragon-hinged-hinge',
    title: { zh: '金魚草花瓣彈簧門重量濾客', en: 'Snapdragon Weight-Gated Hinge' },
    sci: 'Antirrhinum majus',
    field: { zh: '機構幾何', en: 'Mechanism Geometry' },
    tag: 'geometry',
    body: {
      zh: '金魚草雙唇花冠閉合如保險箱門，微小昆蟲體重不夠根本壓不開門，唯獨體型與重量達標的大黃蜂降落踩下踏板才瞬時打開花喉並回彈關閉。用簡單的槓桿門檻幾何自動篩選合格合作夥伴。',
      en: 'Snapdragon blossoms latch shut like spring doors too stiff for tiny nectar thieves; only hefty bumblebees press the keel open to reach pollen before it snaps closed again. Simple mechanical thresholds automate partner filtering.'
    },
    note: {
      zh: '無須任何視覺或神經判斷，純憑彈力鉸鏈曲率設定受眾門檻。',
      en: 'Passive floral leverage filters effective pollinators purely by mass and landing angle.'
    },
    query: 'snapdragon flower keel lever bumblebee pollination threshold'
  },
  {
    id: 'pitcher-plant-peristome-microgroove',
    title: { zh: '豬籠草唇緣微溝槽水膜滑梯', en: 'Pitcher Plant Slippery Peristome' },
    sci: 'Nepenthes alata',
    field: { zh: '界面幾何', en: 'Surface Geometry' },
    tag: 'geometry',
    body: {
      zh: '豬籠草捕蟲籠口唇緣排列整齊的放射微溝槽，潮濕時毛細作用瞬間鋪開超薄連續水膜，讓螞蟻腳掌黏液無法接觸固體基底，直接「水漂」滑落籠底。單向微溝讓平面轉瞬變成零抓地力滑道。',
      en: 'The rim of a pitcher plant wears radial micro-grooves that wick rain into an unbroken water film, causing ants’ foot pads to aquaplane helplessly into the trap. Oriented micro-channels flip footing from safe to frictionless.'
    },
    note: {
      zh: 'Bohn & Federle, PNAS (2004) 發現此表面啟發了仿生超滑塗層 SLIPS（Wong et al. 2011）。',
      en: 'Bohn & Federle (2004) decoded the peristome, inspiring synthetic SLIPS liquid-infused coatings.'
    },
    query: 'Nepenthes peristome aquaplaning microgrooves Bohn Federle 2004'
  },
  {
    id: 'snake-scale-anisotropic-friction',
    title: { zh: '蛇腹鱗片的單向摩擦力各向異性', en: 'Snake Belly Directional Friction' },
    sci: 'Anisotropic tribology',
    field: { zh: '摩擦幾何', en: 'Tribology Geometry' },
    tag: 'geometry',
    body: {
      zh: '蛇類腹部重疊鱗片順向滑行時摩擦係數極低，但一旦逆向後滑便會微微翹起抓死地面粗糙紋理，將側向扭動全數轉化為前進推進力。在缺乏輪腳的情況下，只要造出不對稱摩擦即可穩定向前爬行。',
      en: 'Overlapping belly scales glide forward easily yet snag rearward micro-bumps, turning sideways body waves into steady forward drive. Directional friction transforms simple oscillation into travel without wheels or legs.'
    },
    note: {
      zh: 'Hu et al., PNAS (2009) 實測證實蛇類側滑與後滑摩擦力約為前滑的兩倍以上。',
      en: 'Hu et al., PNAS (2009) measured directional friction anisotropy powering limbless snake slithering.'
    },
    query: 'snake ventral scale anisotropic friction Hu 2009 PNAS'
  },
  {
    id: 'butterfly-wing-shingle-shed',
    title: { zh: '蝴蝶鱗片瓦排單向撥水防塵', en: 'Butterfly Directional Scale Shedding' },
    sci: 'Superhydrophobic anisotropy',
    field: { zh: '表面幾何', en: 'Surface Geometry' },
    tag: 'geometry',
    body: {
      zh: '閃蝶鱗片像屋頂瓦片一樣由內向外微傾疊排，雨珠沾附後會輕易順外側尖端滑飛，絕不輕易往身體根部逆流增重，確保翅面輕盈乾爽。表面微小傾斜角也能賦予被動方向性清運能力。',
      en: 'Morpho butterfly scales tile outward like tiny roof shingles studded with nano-ridges, steering raindrops briskly away from the body while resisting inward drag. Angled micro-tiles automate one-way runoff.'
    },
    note: {
      zh: '與蓮葉無方向性的滾珠自潔互補，屬於帶明確方向箭頭的疏水排流幾何。',
      en: 'Directional roll-off keeps fragile flight membranes balanced and free of asymmetric water weight.'
    },
    query: 'butterfly wing scales directional water roll-off anisotropy'
  },
  {
    id: 'shark-tooth-dermal-denticle-array',
    title: { zh: '鯊魚盾鱗微陣列抑制附著污損', en: 'Sharkskin Micro-Pattern Anti-Fouling' },
    sci: 'Sharklet · Biofouling deterrence',
    field: { zh: '表面拓撲', en: 'Surface Topology' },
    tag: 'geometry',
    body: {
      zh: '慢游鯨魚常長滿成堆藤壺與藻類，鯊魚卻幾乎永遠維持光潔表皮：除了滑動流場，其盾鱗菱形微肋的寬度與溝距剛好不利於藤壺幼體與細菌找到穩定落腳點。微米尺寸的不合拍能無毒驅離多數附著物。',
      en: 'Unlike barnacle-encrusted whales, sharks stay remarkably clean because microscopic ribbed denticles create awkward footholds that frustrate settling spores and bacteria. Pure physical texture replaces toxic biocides.'
    },
    note: {
      zh: '此物理抑菌幾何啟發了醫院觸控面板與船殼的無化學殺菌微紋理貼膜（Sharklet）。',
      en: 'Inspired non-chemical textured anti-fouling films studied on ship hulls and hospital surfaces.'
    },
    query: 'shark dermal denticles antifouling Sharklet microtopography'
  },
  {
    id: 'pelican-throat-fold-expansion',
    title: { zh: '鵜鶘喉囊摺疊擴容三倍於胃', en: 'Pelican Pouch Folding Geometry' },
    sci: 'Pelecanus · Elastic expansion',
    field: { zh: '可展幾何', en: 'Expandable Geometry' },
    tag: 'geometry',
    body: {
      zh: '鵜鶘平常飛行時下喙瘦長利落減少風阻，俯衝捕魚張口瞬間柔性喉囊如摺疊風琴般撐開容納遠超胃容量數倍的海水魚群，隨後再貼閉喙縫慢慢濾水。收合極簡流線、運作按需擴張是最佳兼顧。',
      en: 'In flight a pelican’s throat pouch folds sleekly along its lower bill; during a plunge it balloons to hold several times its stomach volume of water and fish before draining calmly. Streamline when cruising, balloon only on capture.'
    },
    note: {
      zh: '一旦濾乾海水後咽下漁獲，這份高彈性膜袋立刻回復原狀不拖累起飛。',
      en: 'Elastic gular tissue deflates immediately once water drains, cutting flight drag back to near zero.'
    },
    query: 'pelican gular pouch folding expansion hydrodynamics'
  },
  {
    id: 'coral-octocoral-pinnate-filter',
    title: { zh: '八放珊瑚羽狀觸手極大化濾網', en: 'Gorgonian Feather-Fan Filtering' },
    sci: 'Gorgonia ventalina · Planar fan',
    field: { zh: '平面捕流', en: 'Flow Capture Geometry' },
    tag: 'geometry',
    body: {
      zh: '海扇珊瑚會把整片細緻網狀扇面垂直擺向主海流方向，不費力擺動就靠流場本身把微細浮游生物均勻篩捕；太猛的颱風激流來襲時則順勢彎伏減少折斷。迎流佈網兼備柔韌卸力才能長期穩定採收。',
      en: 'Sea fans grow as flat lacy planes oriented squarely across prevailing currents to maximize passive plankton sieving, yet flex smoothly downstream during extreme surges. Align flat for normal harvests, bend flat for storms.'
    },
    note: {
      zh: '透過調節網格孔隙尺寸與粗細，海扇在過濾面積與阻力壓降之間取得平衡。',
      en: 'Fine mesh geometry balances particle interception rates against destructive hydrodynamic drag.'
    },
    query: 'sea fan gorgonian mesh orientation current flow drag flexibility'
  },
  {
    id: 'bryozoan-branch-flow-spirals',
    title: { zh: '螺紋海藻與苔蘚蟲微旋葉片', en: 'Spiral Filter-Feeding Towers' },
    sci: 'Archimedes · Helical colony',
    field: { zh: '螺旋流場', en: 'Helical Geometry' },
    tag: 'geometry',
    body: {
      zh: '部分古代與現生苔蘚蟲群體長成如阿基米德螺絲般的雙向螺旋柱，將上方流過的緩慢水層導入每一層過濾觸手並排開已過濾廢水避免回流重複吃。三維螺旋疊層解決了密集族群互相遮蔽的困境。',
      en: 'Helical bryozoan colonies rise like Archimedes screws, channeling fresh water past stacked tiers of feeding fans while ejecting filtered jets away from neighbors. Helical stacking defeats self-shading in dense communities.'
    },
    note: {
      zh: '如古生代著名的化石屬阿基米德螺蟲（Archimedes）即是螺旋軸柱濾食的經典地質記錄。',
      en: 'Fossil Archimedes colonies preserve these rigid calcified helical filtration cores across Paleozoic strata.'
    },
    query: 'Archimedes bryozoan helical colony filtration hydrodynamics'
  },
  {
    id: 'crinoid-cup-concave-filtration',
    title: { zh: '海百合迎流凹碗捕捉迴流', en: 'Crinoid Concave Dish Filtering' },
    sci: 'Crinoidea · Bowl posture',
    field: { zh: '流體捕獲', en: 'Flow-Capture Geometry' },
    tag: 'geometry',
    body: {
      zh: '深海羽星與海百合把羽毛狀腕足展開成微凹的扇碗並背向海流，因為背流面減速會生出低壓捲流，讓浮游屑粒被動黏落在碗內黏液溝中。逆轉朝向接住溫和背流漩渦，往往比迎頭硬接更捕得多。',
      en: 'Stalked crinoids orient their lacy fans convex-side into the current so the sheltered concave rear collects drifting particles slowed inside gentle wake eddies. Harvesting the calm wake outperforms facing the blast head-on.'
    },
    note: {
      zh: '與飛機減速或自然石後泥沙淤積同樣運用流體背風停滯區（lee eddy）沉降效應。',
      en: 'Takes advantage of gentle back-eddy deceleration rather than fighting high-velocity front impacts.'
    },
    query: 'crinoid filtration fan lee wake orientation suspension feeding'
  },
  {
    id: 'cuckoo-egg-aspect-mimicry',
    title: { zh: '杜鵑卵長寬比與斑紋幾何精配', en: 'Cuckoo Egg Geometric Mimicry' },
    sci: 'Cuculus canorus',
    field: { zh: '欺騙幾何', en: 'Deceptive Geometry' },
    tag: 'geometry',
    body: {
      zh: '大杜鵑把蛋生在體型小得多的宿巢內，但透過緊縮蛋殼比例與斑點分布逼近宿主自家蛋的曲率，成功瞞過宿主感官檢查；相反地，許多宿主亦演化出獨特「個人簽名斑點」來防範偽造。攻防雙方都在比拼圖形辨識解析度。',
      en: 'Brood-parasitic cuckoos lay remarkably small eggs matched precisely to host oval ratios and speckle layouts, while hosts evolve complex unique mottling as anti-counterfeit watermarks. Geometry hosts an endless forgery race.'
    },
    note: {
      zh: '不同母系杜鵑分支各自專攻不同宿主，其對應蛋色基因隨母系粒線體或 W 染色體穩定遺傳。',
      en: 'Host-specific cuckoo gentes pass distinct egg-pattern blueprints strictly down maternal lines.'
    },
    query: 'common cuckoo egg mimicry host signature speckle recognition'
  },
  {
    id: 'zebra-fin-optical-illusion',
    title: { zh: '貓科耳後白斑與偽眼幾何', en: 'Ocelli False-Eye Geometry' },
    sci: 'Batesian eyespots · Io moth',
    field: { zh: '防禦圖形', en: 'Defensive Graphics' },
    tag: 'geometry',
    body: {
      zh: '許多天蛾幼蟲與孔雀蛺蝶後翅演化出高對比同心圓「眼斑」，遇敵突然掀開能瞬間喚起掠食鳥類對貓頭鷹臉孔的先天迴避反應。用極低成本的同心圓幾何圖形借用天敵系統內建的警告模組。',
      en: 'Moths and butterflies flash concentric eyespots that abruptly hijack predators’ hardwired alarm circuits for large staring faces. Minimal high-contrast circles borrow fear from the attacker’s own visual wiring.'
    },
    note: {
      zh: '後續研究顯示「明顯度／高對比突然閃現」（deimatic display）有時與單純像不像眼睛同等重要。',
      en: 'Debate remains on whether exact eye likeness or startling contrast drives most predator hesitation.'
    },
    query: 'butterfly eyespots concentric circles startle defense Stevens'
  },
  {
    id: 'honeycomb-catenary-wax-drape',
    title: { zh: '垂掛蜂脾靠重力自然對齊垂直', en: 'Gravity-Plumb Comb Alignment' },
    sci: 'Apis mellifera · Geotropism',
    field: { zh: '自然對齊', en: 'Passive Alignment' },
    tag: 'geometry',
    body: {
      zh: '蜂群在黑暗洞穴頂端造巢時無須雷射水平儀，只需順著自身觸角與頸部重力感受器自然向下拉出筆直垂片，便能確保兩側蜂巢壁距均勻且不相互粘連碰撞。借用無處不在的全球重力向量作為唯一共同參考軸。',
      en: 'Building combs in total darkness, honeybees align vertical sheets cleanly using body-joint gravity sensors instead of a global map. Relying on one universal vertical reference prevents parallel layers from colliding.'
    },
    note: {
      zh: '太空微重力實驗中蜜蜂缺乏垂直重力參考軸後，築出的蜂巢片形狀便出現顯著紊亂彎折。',
      en: 'Bees flown in Space Shuttle microgravity built noticeably irregular, disoriented comb curves.'
    },
    query: 'honeybee comb building gravity microgravity space shuttle'
  },
  {
    id: 'bivalve-hinge-spiral-curve',
    title: { zh: '雙殼貝螺旋殼線避開自撞', en: 'Bivalve Hinge Growth Clearance' },
    sci: 'Equiangular valve curve',
    field: { zh: '生長干涉', en: 'Growth Clearance' },
    tag: 'geometry',
    body: {
      zh: '蛤蜊與貽貝兩片殼必須從毫釐幼體長到巴掌大而不在背部鉸鏈處互卡或裂開，因此殼緣始終沿穩定的對數螺旋向外偏轉增厚。挑選能避免幾何自我干涉的增長函數，成長過程才不必反覆打掉重練。',
      en: 'Clam and mussel valves curl outward along matched logarithmic arcs so their dorsal hinges stay clear of self-collision from speck to adult. Choosing collision-free growth curves avoids costly remodeling.'
    },
    note: {
      zh: 'Raup (1966) 僅用三個無因次幾何參數（擴張率、偏移、平移）就能繪出幾乎所有貝類形態的理論 morphospace。',
      en: 'David Raup (1966) captured nearly all mollusk shell shapes with three simple spiral parameters.'
    },
    query: 'David Raup 1966 theoretical morphology shell morphospace'
  },
  {
    id: 'kelp-blade-ruffled-vs-flat',
    title: { zh: '海帶邊緣荷葉波浪調控水流', en: 'Kelp Blade Ruffled vs Flat Forms' },
    sci: 'Nereocystis · Flow morphing',
    field: { zh: '形變適應', en: 'Plastic Geometry' },
    tag: 'geometry',
    body: {
      zh: '同種巨藻在平靜海灣長出寬闊荷葉波浪邊緣以製造小渦流加速養分擴散，在猛烈外海則自動切換成細長平滑帶狀並拉緊貼流以壓低阻力。讓單一基因組視外界流速即時微調幾何形貌。',
      en: 'In calm bays bull kelp grows wide ruffled blades that stir nutrient boundary layers, while surf-swept conspecifics stay narrow and strap-like to slash drag. One genotype tunes shape directly to ambient shear stress.'
    },
    note: {
      zh: 'Koehl 等人透過移植實驗證實把波浪邊移往急流處後新生組織即立刻變窄平滑。',
      en: 'Koehl and colleagues confirmed via transplants that wave stress directly cues morphological plasticity.'
    },
    query: 'kelp blade ruffled flat morphology drag Koehl'
  },
  {
    id: 'cactus-spherical-min-surface',
    title: { zh: '圓球仙人掌極小化體表蒸散', en: 'Spherical Cacti Surface Thrift' },
    sci: 'V/A maximized · Echinocactus',
    field: { zh: '體積面積比', en: 'Surface-Volume Ratio' },
    tag: 'geometry',
    body: {
      zh: '金琥等極旱地區仙人掌放棄伸展分枝的寬大葉片，把整株壓縮成接近正球體，在給定儲水量下將曝曬蒸散的體表面積壓至數學下限。極端稀缺期，縮小與惡劣外部環境的接觸面就是第一要務。',
      en: 'Desert barrel cacti abandon branching foliage to pack tissues into near-spheres, minimizing evaporating skin per drop of stored water. Under severe scarcity, trim every square millimeter of interface with harsh surroundings.'
    },
    note: {
      zh: '代價是光合作用面積大幅縮水，因而圓球仙人掌生長速率極為緩慢，動輒數十年方成熟。',
      en: 'Minimal skin slows carbon intake drastically, making barrel cacti extraordinarily slow-growing.'
    },
    query: 'barrel cactus spherical surface area volume ratio water conservation'
  },
  {
    id: 'bergmann-allen-surface-geometry',
    title: { zh: '寒冷動物體短耳小的幾何保溫', en: 'Allen & Bergmann Thermal Ratios' },
    sci: 'SA:V scaling · Thermoregulation',
    field: { zh: '生態幾何', en: 'Ecogeographic Rules' },
    tag: 'geometry',
    body: {
      zh: '相較非洲大耳狐的誇張散熱長耳，北極狐演化出短耳短吻與圓胖身軀，降低單位體重散熱表面積比。同一個簡單比例式 `SA/V`，只要在兩極拉向不同端點就能兼顧極冷保溫與酷熱散熱。',
      en: 'Desert fennec foxes carry huge heat-shedding ears while arctic foxes stay compact with stubby muzzles and ears to slash exposed surface area per gram. Adjusting basic aspect ratios covers extreme thermal worlds.'
    },
    note: {
      zh: '學界補充這兩條古典法則（Bergmann & Allen）在哺乳類與鳥類中僅屬統計趨勢，微棲地行為與毛皮絕熱會大幅干預結果。',
      en: 'Broad statistical ecogeographic trends rather than rigid laws; fur thickness and behavior often reshape outcomes.'
    },
    query: 'Bergmann rule Allen rule surface area volume ratio arctic fox'
  },
  {
    id: 'leaf-lobed-heat-dissipation',
    title: { zh: '楓葉與橡葉深裂切薄熱邊界層', en: 'Lobed Leaves Thin Boundary Layers' },
    sci: 'Convective boundary layer',
    field: { zh: '微氣候幾何', en: 'Boundary-Layer Geometry' },
    tag: 'geometry',
    body: {
      zh: '大而圓整的熱帶陰生葉容易在暴曬下過熱烤焦；許多高溫向陽樹葉切出深裂缺刻或複葉小片，破壞空氣黏滯停留的厚邊界層，讓微風瞬間帶走餘熱而不必浪費大量蒸散水分。把整塊面積切成細長條就能加速被動散熱。',
      en: 'Deeply lobed or compound sun leaves slice broad blades into slim segments, breaking up stagnant warm air blankets so breeze cools them passively without guzzling water. Breaking solid plates into fingers boosts heat exchange.'
    },
    note: {
      zh: '就像電腦 CPU 散熱鰭片一樣，細長分段幾何能大幅提升對流熱傳導係數。',
      en: 'Same boundary-layer physics behind finned heat sinks cooling electronics and motorcycle engines.'
    },
    query: 'lobed leaf shape thermal boundary layer convective cooling'
  },
  {
    id: 'pine-cone-spiral-seed-wing',
    title: { zh: '圓錐針葉樹冠避雪兼捕低光', en: 'Conical Crown Snow-Shedding' },
    sci: 'Picea · Steep pitch angle',
    field: { zh: '氣候幾何', en: 'Climatic Geometry' },
    tag: 'geometry',
    body: {
      zh: '高緯度雲杉與冷杉長成尖塔圓錐狀，讓沉重積雪順傾斜針葉層滑落而不壓折主幹，同時在太陽高度角偏低的冬日擴大側面受光截面積。高斜率外廓一口氣解決載雪排卸與斜射採光兩項難題。',
      en: 'High-latitude spruces taper into steep cones that shrug off heavy wet snow before limbs snap while exposing tall vertical flanks to low-angle winter sun. Crown geometry solves structural load and oblique light simultaneously.'
    },
    note: {
      zh: '相反地，熱帶赤道雨林樹冠多呈平頂傘狀，專攻正午垂直強光並彼此覆蓋競逐。',
      en: 'Equatorial rainforest crowns flatten into broad umbrellas tuned for overhead zenith sunlight.'
    },
    query: 'conical conifer crown snow shedding low angle sunlight'
  },
  {
    id: 'beaver-dam-arc-upstream',
    title: { zh: '水壩上游弧面將水壓轉入兩岸', en: 'Arch Geometry Against Loads' },
    sci: 'Load-to-abutment transfer',
    field: { zh: '結構幾何', en: 'Structural Geometry' },
    tag: 'geometry',
    body: {
      zh: '人類混凝土拱壩透過凸向上游的弧形把巨大水推力橫向導向兩岸岩壁；自然界中不少大型河狸壩與岩洞穹頂同樣藉弧面拱形讓材料處於耐受度遠高於受拉的「受壓狀態」。讓強大外力順弧線導向地基。',
      en: 'Convex upstream arches channel crushing hydrostatic pressure sideways into bank foundations, keeping brittle materials mostly in compression rather than tension. Curved geometry redirects brute forces into solid anchors.'
    },
    note: {
      zh: '自然界中真正河狸壩形狀常隨地形岩塊與樹幹交疊呈現不規則微弧而非完美圓弧。',
      en: 'Wild beaver dams vary from straight to gently bowed depending on anchored boulders and channel width.'
    },
    query: 'arch dam compression load transfer beaver dam geometry'
  },
  {
    id: 'soap-bubble-double-curv-saddle',
    title: { zh: '海馬尾方形骨環抗壓兼易彎', en: 'Seahorse Square-Prism Tail' },
    sci: 'Hippocampus · Square vs circular',
    field: { zh: '截面比較', en: 'Cross-Section Design' },
    tag: 'geometry',
    body: {
      zh: '自然界多數動物尾巴皆為圓柱形，海馬尾卻由一節節彼此咬合的「方形」骨環構成：遭遇掠食鳥壓扁時方形邊板滑動折疊保護中脊神經而不易裂傷，捲繞抓握海草時又比圓柱具備更多平坦接觸面防滑。',
      en: 'Unlike typical round animal tails, seahorses build grasping tails from sliding square armored prisms. Square plates absorb crushing pressure smoothly and press broader flat contact faces against seagrass stems for steadier grip.'
    },
    note: {
      zh: 'Porter et al., Science (2015) 以 3D 列印對比圓形與方形尾模型，證實方形截面在抗壓恢復與抓握表現雙雙勝出。',
      en: 'Porter et al., Science (2015) 3D-printed models showing square prisms beat round rings on crush resistance and grip.'
    },
    query: 'seahorse square tail prism mechanics Porter 2015 Science'
  },
  {
    id: 'boxfish-keel-vortex-stability',
    title: { zh: '箱魨硬稜角邊緣的微渦穩定', en: 'Boxfish Keeled Vortices Nuance' },
    sci: 'Ostracion cubicus',
    field: { zh: '水動力學', en: 'Hydrodynamics' },
    tag: 'geometry',
    body: {
      zh: '方方正正的箱魨雖然外觀不像典型流線鮪魚，但其四角銳稜在水中能誘發成對穩定的貼附渦流協助姿態自穩與敏捷轉向。自然外形往往在「最小阻力」以外還暗中優化了「抗側傾機動性」。',
      en: 'Boxfish look clunky beside sleek tuna, yet their ridged boxy keels stabilize swimming pitch and roll via neat corner vortices, aiding nimble reef turns. Designs sometimes sacrifice top-speed drag for rock-steady agility.'
    },
    note: {
      zh: '迷思補充：2015 年風洞與 CFD 研究（Van Wassenbergh et al.）修正了「箱魨阻力極低」的汽車行銷說法，指出其優勢在穩定性而非超低風阻係數。',
      en: 'Myth check: Van Wassenbergh et al. (2015) showed boxfish drag is actually quite high; keels boost stability over pure streamlining.'
    },
    query: 'boxfish hydrodynamics drag stability Van Wassenbergh 2015'
  },
  {
    id: 'nacre-seashell-logarithmic-rib',
    title: { zh: '菊石縫合線的分形防塌壓力鎖', en: 'Ammonite Fractal Suture Lines' },
    sci: 'Ammonoidea · Septal fluting',
    field: { zh: '古生物力學', en: 'Paleo-Biomechanics' },
    tag: 'geometry',
    body: {
      zh: '遠古菊石從簡單圓弧分隔室逐漸演化出高度複雜如樹枝般的分形縫合線，將內部輕量隔板緊密縫進外殼內壁，提升殼體承受深海靜水壓的抵抗力並減輕隔板材料質量。多折邊接縫能強化超薄隔板耐壓。',
      en: 'Extinct ammonites evolved increasingly fractal, crinkled septum edges anchoring thin chamber walls flush against outer shells, boosting resistance to ocean hydrostatic pressure without heavy bulk. Crinkled seams reinforce thin bulkheads.'
    },
    note: {
      zh: '學界亦討論複雜縫合線可能協助殼室殘水排出或強化抵禦掠食者的抗咬能力。',
      en: 'Alternative hypotheses include assisting buoyancy water drainage and resisting predator bites.'
    },
    query: 'ammonite fractal suture line shell strength hydrostatic pressure'
  },
  {
    id: 'coral-branch-spacing-diffusion',
    title: { zh: '分枝珊瑚保持臨界間距防缺氧', en: 'Branching Coral Diffusion Gaps' },
    sci: 'Acropora · Inter-branch spacing',
    field: { zh: '群體幾何', en: 'Colony Geometry' },
    tag: 'geometry',
    body: {
      zh: '鹿角珊瑚並非把分枝塞得越密越好，而須維持能讓海水對流穿透的最小縫隙，以免內部珊瑚蟲在悶滯死水層中窒息或白化加劇。在密排產出與氣體交換通透度之間，留白才是硬性幾何指標。',
      en: 'Staghorn corals leave calculated breathing gaps between branches so moving water flushes waste and brings oxygen to inner polyps. Spacing matters as much as branch count wherever diffusion limits growth.'
    },
    note: {
      zh: '高流速海區的珊瑚枝距較緊、較粗短；低流速礁湖則長出更開闊細長的分枝減少自遮蔽。',
      en: 'High-flow reefs form tight stubby crowns; sheltered lagoons grow open slender branches to invite circulation.'
    },
    query: 'branching coral spacing mass transfer boundary layer hydrodynamics'
  },
  {
    id: 'gecko-tail-landing-plane',
    title: { zh: '壁虎跳躍空中甩尾調校姿態', en: 'Gecko Tail Mid-Air Stabilization' },
    sci: 'Active tail pitch control',
    field: { zh: '姿態幾何', en: 'Attitude Geometry' },
    tag: 'geometry',
    body: {
      zh: '壁虎從垂直樹幹滑脫或跳躍碰撞翻滾時，只需在空中快速旋轉長尾就能利用角動量守恆瞬間把軀幹扭回正立並貼緊著陸點，不必靠空氣阻力或翅膀。帶一根高轉動慣量的可動附肢讓姿態修正零依賴外部環境。',
      en: 'Slipping off slick bark mid-leap, geckos whip their tails through controlled arcs to right their torso and stick landings via angular momentum exchange. One agile counterweight corrects pitch even in vacuum or calm air.'
    },
    note: {
      zh: 'Jusufi et al., PNAS (2008) 實測與機器人複製證實尾巴在跳躍控姿中的決定性角色。',
      en: 'Jusufi et al., PNAS (2008) validated tail-assisted self-righting on both live geckos and tail-equipped robots.'
    },
    query: 'gecko tail righting mid-air angular momentum Jusufi 2008'
  },
  {
    id: 'cilia-9-plus-2-symmetry',
    title: { zh: '真核纖毛與鞭毛 9+2 萬年幾何', en: 'Universal 9+2 Axoneme Symmetry' },
    sci: 'Nine outer doublets + central pair',
    field: { zh: '分子機械', en: 'Molecular Mechanics' },
    tag: 'geometry',
    body: {
      zh: '從人類呼吸道纖毛、精子鞭毛到單細胞綠藻鞭毛，絕大多數能主動擺動的細毛都守著「外圈九對微管環繞中央一對」的精密截面，使分子馬達只需沿外圈局部交替滑動就能生出流暢波形。一旦發現極度通用的圓筒驅動幾何，跨十億年演化也少有人推翻。',
      en: 'From pond algae to human lungs, motile cilia almost universally pack nine outer microtubule pairs around a central duo so dynein motors bend the shaft cleanly into waves. Well-balanced cross-sections survive a billion years of change.'
    },
    note: {
      zh: '例外是缺乏中央一對的「9+0」初級纖毛，多半不負責推進擺動而專任感測流體應力的天線。',
      en: 'Non-motile 9+0 primary cilia drop the center pair to act purely as chemical and flow-sensing antennas.'
    },
    query: '9+2 axoneme cilium flagellum evolutionary conservation dynein'
  },
  {
    id: 'honeybee-hexagon-cell-tilt',
    title: { zh: '蜜蜂儲蜜管上傾 13 度防外流', en: 'Honeycomb 13° Anti-Drip Tilt' },
    sci: 'Gravity-compensated pitch',
    field: { zh: '工程微角', en: 'Subtle Angles' },
    tag: 'geometry',
    body: {
      zh: '蜜蜂築造的六角儲蜜孔並不是絕對水平向外，而是悄悄略微向上傾斜約 9 至 14 度，借一點點重力下坡就能鎖住尚在蒸發濃縮的稀花蜜不滴出巢口。微小的傾角設計往往勝過後來補裝複雜防漏閘門。',
      en: 'Honeycomb cells slant roughly 9°–14° upward from the center wall rather than lying level, keeping unripened nectar from dribbling out before sealing. A gentle builtin pitch replaces extra lids or seals.'
    },
    note: {
      zh: '這項微小傾角也和花蜜黏稠度與表面張力協作，在熱浪下仍穩定託住液珠。',
      en: 'Works alongside honey surface tension to retain liquid loads safely across steep summer temperatures.'
    },
    query: 'honeycomb cell upward tilt 13 degrees nectar retention'
  },
  {
    id: 'leaf-stomata-elliptical-pore',
    title: { zh: '腎形保衛細胞非均勻壁厚開合', en: 'Guard-Cell Asymmetric Wall Opening' },
    sci: 'Radial cellulose hoops',
    field: { zh: '微機械幾何', en: 'Micromechanics' },
    tag: 'geometry',
    body: {
      zh: '植物氣孔沒有肌肉，而靠兩顆香腸狀保衛細胞內側壁厚、外側壁薄並繞以放射狀纖維束：吸水腫脹時外側拉長更多，自動向外弓起撕開中間橢圓氣孔。透過非均勻材料厚度分布，把單純膨壓變成開門幾何。',
      en: 'Plant stomata open without muscles: thick inner walls and radial cellulose hoops force turgid guard cells to bow apart symmetrically, cracking a central pore. Uneven wall stiffness converts scalar pressure into precise gate motion.'
    },
    note: {
      zh: '禾本科植物則使用更敏捷的「啞鈴型」保衛細胞，開合反應速度更勝雙子葉植物。',
      en: 'Grasses substitute dumbbell-shaped guard cells that open and snap shut noticeably faster during dappled light.'
    },
    query: 'stomata guard cell radial micellation uneven wall thickness'
  },
  {
    id: 'pine-bark-fissure-shield',
    title: { zh: '紅杉厚鬆樹皮縱溝隔絕山火', en: 'Redwood Fibrous Bark Shield' },
    sci: 'Sequoia sempervirens',
    field: { zh: '隔熱層幾何', en: 'Thermal Geometry' },
    tag: 'geometry',
    body: {
      zh: '加州巨型紅杉樹幹裹著厚達數十公分、滿布深縱溝且含大量單寧低油脂的纖維樹皮，像防火發泡建材般將表面低溫野火隔絕在脆嫩形成層之外。犧牲一層低活性多孔外皮換取核心生命模組百年長存。',
      en: 'Giant sequoias and redwoods armor trunks with up to half-meter-thick, low-resin fibrous bark laced with air pockets that char slowly without conducting heat inward. Sacrificial porous jackets keep living rings intact through fire.'
    },
    note: {
      zh: '低油脂且幾乎不含易燃松脂的特性使紅杉老皮難以持續劇烈燃燒。',
      en: 'Minimal flammable resin and high moisture retention allow charred outer layers to stall heat fronts.'
    },
    query: 'giant redwood Sequoia bark thickness fire insulation mechanics'
  },
  {
    id: 'spider-spiral-capture-droplet',
    title: { zh: '蛛網黏珠串珠拉普拉斯捲絲', en: 'Spider Silk Windlass Capstan' },
    sci: 'Uloborus / Araneus · Liquid wire',
    field: { zh: '毛細幾何', en: 'Capillary Mechanics' },
    tag: 'geometry',
    body: {
      zh: '圓網螺旋捕獲絲上的微黏珠其實兼作「奈米液體捲揚機」：風吹或獵物衝撞拉長絲線時它順暢伸展，放鬆後液滴表面張力立刻把多餘鬆弛的絲捲回液珠裡面保持緊繃。液態界面也能無磨損收納備長。',
      en: 'Glue droplets beading spider capture spirals act as frictionless liquid spools: stretched slack retracts neatly inside the bead under surface tension so the web never sags or tangles. Liquid cohesion creates self-tensioning wires.'
    },
    note: {
      zh: 'Elele et al. / Elettro et al., PNAS (2016) 揭示這套「液體繩索」機制能讓蛛絲大幅壓縮逾九成而不下垂。',
      en: 'Elettro et al., PNAS (2016) demonstrated how liquid-coated fibers absorb massive slack cleanly inside beads.'
    },
    query: 'spider silk capture droplet liquid wire windlass Elettro 2016'
  },
  {
    id: 'mussel-byssus-gradient-stiffness',
    title: { zh: '淡菜足絲由軟到硬漸變錨定', en: 'Mussel Byssus Stiffness Gradient' },
    sci: 'Mytilus · Gradient tether',
    field: { zh: '異質接合', en: 'Heterogeneous Joining' },
    tag: 'geometry',
    body: {
      zh: '若將軟肉直接黏在堅硬岩石上，介面剛度劇變會瞬間撕裂；淡菜用足絲巧妙把靠肉端做得很柔彈、靠岩端做得很剛硬，用平緩的剛度梯度消弭應力斷層。異質系統對接時最忌直角硬切，必須加裝過渡緩衝層。',
      en: 'Joining squishy flesh straight to hard rock causes tearing at the sharp stiffness cliff, so mussels grade collagenous byssus threads from elastic near muscle to rock-stiff at the plaque. Gradual stiffness transitions prevent seam failure.'
    },
    note: {
      zh: '人類身體肌腱接骨處（enthesis）同樣靠礦化梯度平緩銜接軟肌與硬骨。',
      en: 'Human tendon-to-bone entheses use the exact same graded mineralization strategy.'
    },
    query: 'mussel byssus thread stiffness gradient attachment Waite'
  },
  {
    id: 'whale-baleen-crossflow-comb',
    title: { zh: '鬚鯨鯨鬚板的交叉流濾篩幾何', en: 'Baleen Cross-Flow Filter Array' },
    sci: 'Mysticeti · Keratin plates',
    field: { zh: '過濾幾何', en: 'Filtration Geometry' },
    tag: 'geometry',
    body: {
      zh: '露脊鯨與藍鯨口腔兩側掛著數百片角質鯨鬚板，細毛織成不堵塞的傾斜篩網；水流沿濾面平行掠過將磷蝦滾向咽喉後端，大幅降低死堵停機風險。橫切面「切向交叉過濾」比垂直硬撞濾網耐操得多。',
      en: 'Baleen plates arrange keratin bristles in angled cross-flow screens: water shoots through the sides while krill tumble straight backward toward the throat without clogging pores. Tangential cross-flow filtering resists fouling far better than dead-end sieves.'
    },
    note: {
      zh: '工業淨水薄膜與血透系統亦廣泛借鑑交叉流過濾（cross-flow filtration）防止濾餅塞死。',
      en: 'Mirrors industrial cross-flow membrane filtration used to keep fine pores clear under heavy loads.'
    },
    query: 'baleen whale cross-flow filtration keratin comb Werth'
  },
  {
    id: 'jellyfish-bell-vortex-rim',
    title: { zh: '水母傘緣寬薄裙邊回抓渦環', en: 'Jellyfish Rim Vortex Recapture' },
    sci: 'Aurelia aurita · Suction thrust',
    field: { zh: '推進幾何', en: 'Propulsion Geometry' },
    tag: 'geometry',
    body: {
      zh: '水母每次收縮完放開傘緣回彈時，並不是傻傻等下一次劃水，而是藉由薄邊緣誘導的二次渦環在傘底形成短暫高壓區再推一把自己前進。連「復原回程」都能借用幾何渦流搾出額外推進。',
      en: 'During passive relaxation after each pulse, thin flexible bell margins shed a secondary vortex ring underneath that pushes the jellyfish forward even while inhaling. Clever edge geometry turns recovery strokes into bonus thrust.'
    },
    note: {
      zh: 'Gemmell et al., PNAS (2013) 證實這股被動再捕獲推力使水母成為地球已知「運耗能最低」的游動動物之一。',
      en: 'Gemmell et al., PNAS (2013) quantified how passive vortex recapture gives jellyfish record transport efficiency.'
    },
    query: 'moon jellyfish passive energy recapture vortex ring Gemmell 2013'
  },
  {
    id: 'flamingos-beak-inverted-filter',
    title: { zh: '紅鶴倒置喙型的梳齒逆流濾篩', en: 'Flamingo Inverted Filter Beak' },
    sci: 'Phoenicopterus · Piston tongue',
    field: { zh: '反向幾何', en: 'Inverted Geometry' },
    tag: 'geometry',
    body: {
      zh: '紅鶴把頭顛倒浸入鹹水湖，上喙反而在下承托細密角質櫛板，配合活塞般大舌頭高速抽吐泥水留下微小藻類與豐年蝦。偶爾翻轉常見組裝方向，就能在極淺濁水裏解鎖穩定產能。',
      en: 'Flamingos feed upside down so the slender upper bill rests below acting as a floating gutter while their fleshy piston tongue pumps brine through bristled lamellae. Inverting standard layout unlocks shallow hypersaline harvests.'
    },
    note: {
      zh: '其喙內微小細毛與深槽可依不同物種分別專濾小如數十微米的藍綠菌或較大的小蝦。',
      en: 'Fine fringe spacing separates blue-green algae specialists from larger brine-shrimp feeders.'
    },
    query: 'flamingo inverted beak filter feeding lamellae piston tongue'
  },
  {
    id: 'beetle-horn-beam-leverage',
    title: { zh: '獨角仙長角 T 字抗彎截面', en: 'Beetle Horn T-Beam Section' },
    sci: 'Trypoxylus dichotomus',
    field: { zh: '武器截面', en: 'Beam Geometry' },
    tag: 'geometry',
    body: {
      zh: '獨角仙頭角看似細長易斷，橫切面卻近似工字或凹槽加強的三角樑，專為抵抗把對手撬離樹幹時的極大縱向彎折應力。把材質拉成帶肋空槽樑，比實心圓柱更省幾丁質且堅固得多。',
      en: 'Rhinoceros beetle horns resist huge levered prying fights with hollow, T- and U-profile cross-sections molded precisely along bending planes. Shaped hollows easily outperform solid rods of identical shell weight.'
    },
    note: {
      zh: 'McCullough et al., PNAS (2014) 以有限元素分析比較不同甲蟲角形狀各自對準不同格鬥力學模式。',
      en: 'McCullough et al. (2014) used FEA to show diverse horn profiles match specific prying versus twisting duel styles.'
    },
    query: 'rhinoceros beetle horn cross section bending strength McCullough 2014'
  },
  {
    id: 'egg-pointed-cliff-roll',
    title: { zh: '崖壁海鷗蛋梨形偏滾防墜', en: 'Murre Piriform Egg Anti-Roll Nuance' },
    sci: 'Uria aalge · Pyriform egg',
    field: { zh: '滾動幾何', en: 'Rolling Geometry' },
    tag: 'geometry',
    body: {
      zh: '崖邊築巢的海鳩蛋呈現誇張上尖下圓的梨形：早年常說受撞只會原地轉小圈不掉下懸崖，但後續精密量測修正關鍵其實是「在傾斜窄石坡上摩擦貼合面較大且不易滑出起滾」。任何直覺幾何寓言都值得拿實驗複核。',
      en: 'Cliff-nesting common murres lay strikingly pointy pear-shaped eggs; classic lore claimed they spin safely in tight circles, yet measurements show the real primary edge is superior static stability on narrow sloped ledges. Classic geometry stories deserve empirical testing.'
    },
    note: {
      zh: 'Birkhead et al., Auk (2017) 系統重測證實斜面防滑穩定度與群集抗汙感染才是梨形幾何的主要貢獻。',
      en: 'Birkhead et al. (2017) showed slope stability against sliding beats tight circular rolling alone on crowded ledges.'
    },
    query: 'common murre pyriform egg rolling cliff myth Birkhead 2017'
  },
  {
    id: 'honeybee-oval-vs-circle-arch',
    title: { zh: '蜂蛹圓形蛻皮強化角偶強度', en: 'Cocoon Silk Rounded Corners' },
    sci: 'Stress-concentration smoothing',
    field: { zh: '應力圓角', en: 'Fillet Geometry' },
    tag: 'geometry',
    body: {
      zh: '蜜蜂幼蟲在尖銳六角蠟室內吐絲化蛹，反而將邊角填成平滑圓弧；同理人類飛機窗戶絕不敢做成直角正方形，而必須倒圓角免得應力集中爆裂。在剛性幾何接角處補一道溫柔圓角能大幅延壽。',
      en: 'Honeybee larvae round off sharp hexagonal cell corners with silk linings, smoothing stress just like rounded airplane windows prevent fuselage cracks. Adding quiet fillets at sharp corners drastically raises fatigue life.'
    },
    note: {
      zh: '二十世紀中葉彗星號（Comet）噴射客機連環空中解體事故，正是直角方窗引發疲勞裂縫的經典教材。',
      en: 'Sharp square window corners famously doomed early Comet jetliners via metal fatigue stress concentration.'
    },
    query: 'stress concentration fillet rounded corner aircraft window nature'
  },
  {
    id: 'diatom-centric-radial-symmetry',
    title: { zh: '中心矽藻放射紋理均勻抗壓', en: 'Centric Diatom Radial Symmetry' },
    sci: 'Arachnoidiscus · Wheel spokes',
    field: { zh: '微米結構', en: 'Microstructures' },
    tag: 'geometry',
    body: {
      zh: '漂浮於海洋上層的中心矽藻採圓盤放射輻條排列，無論哪個方向被浮游動物咬住，壓力都能沿輻條平均分散回整座圓環。無固定受力方向的小容器，選用徑向對稱輪輻是最保險的配置。',
      en: 'Drifting centric diatoms build microscopic wagon-wheel shells whose radial spokes disperse crunching attacks evenly from every direction around the rim. Radial symmetry shines whenever impact direction stays unpredictable.'
    },
    note: {
      zh: '許多矽藻雙片外殼更如精準培養皿上下套合，在細胞分裂時能快速滑動拆分成兩份。',
      en: 'Two overlapping petri-dish halves slide smoothly apart during cell division to rebuild daughters quickly.'
    },
    query: 'centric diatom Arachnoidiscus radial wheel strength frustule'
  },
  {
    id: 'kelp-holdfast-haptera-grip',
    title: { zh: '巨藻固著器錯綜抓附不規則礁', en: 'Kelp Holdfast Conforming Grip' },
    sci: 'Macrocystis · Haptera',
    field: { zh: '錨定幾何', en: 'Anchoring Geometry' },
    tag: 'geometry',
    body: {
      zh: '大型海帶沒有像陸樹扎入土壤的深根，而是靠分枝彎曲如爪的固著器緊緊包覆礁岩每個凹凸縫隙，靠機械咬合抗衡太平洋巨浪。面對難以鑽入的堅硬基底，順形抓扣比死硬打樁更實用。',
      en: 'Giant kelp cannot drill roots into solid granite, so knotted root-like haptera mold tightly into every crevice and bump for pure mechanical lock. Conforming clamps excel whenever substrates refuse penetration.'
    },
    note: {
      zh: '當巨藻老化脫落時常連同底下抓緊的石塊一起隨浪漂移，成為海藻搬運沉積物的一種機制。',
      en: 'Detached kelp rafts carry entangled pebbles and reef hitchhikers across entire ocean basins.'
    },
    query: 'giant kelp holdfast haptera mechanical rock attachment wave drag'
  },
  {
    id: 'pangolin-vs-pinecone-scale-phyllo',
    title: { zh: '穿山甲鱗片同遵葉序螺旋密排', en: 'Pangolin Scale Spiral Packing' },
    sci: 'Phyllotactic body armor',
    field: { zh: '統一幾何', en: 'Unified Geometry' },
    tag: 'geometry',
    body: {
      zh: '從松果鱗片、向日葵籽到哺乳類穿山甲的角質甲片，只要同質元件依序覆蓋曲面，幾乎都收斂於相鄰斐波那契螺旋數對。跨植物界與動物界反覆重現相同幾何，證明它來自物理空間限制而非共同祖先藍圖。',
      en: 'Pangolin armor tiles arrange along intersecting spirals just like pinecone scales and sunflower seeds. Converging on matching phyllotactic lattices across kingdoms proves geometry constrains solutions far beyond ancestry.'
    },
    note: {
      zh: '相同「局部互相推開密排」發育規則讓演化不必每次重新發明覆蓋曲面的方法。',
      en: 'Local inhibition rules during skin placode spacing converge effortlessly onto regular overlapping spirals.'
    },
    query: 'pangolin scale spiral phyllotaxis convergent geometry packing'
  },
  {
    id: 'snail-operculum-logarithmic-lid',
    title: { zh: '螺類口蓋的幾何旋門密封', en: 'Snail Operculum Spiral Lid' },
    sci: 'Calcified trapdoor fit',
    field: { zh: '密封幾何', en: 'Sealing Geometry' },
    tag: 'geometry',
    body: {
      zh: '海螺退入殼內時拉上的口蓋（厴）也跟著殼口同步螺旋增長，嚴絲合縫卡進錐口擋住蟹鉗與退潮蒸發。如果蓋子與門框遵循同一套成長幾何方程式，從幼年到老年都能保持氣密貼合。',
      en: 'As a sea snail’s aperture expands spirally, its calcified trapdoor (operculum) grows proportionally along the same rule to keep the fit watertight for life. Coupling lid and frame growth curves preserves seals across scaling.'
    },
    note: {
      zh: '許多物種如蠑螺的口蓋甚至演化成厚實光滑的鈣質半球體（貓眼石），防禦力極佳。',
      en: 'Turban snails reinforce opercula into thick domed calcite discs capable of blocking predatory crabs.'
    },
    query: 'gastropod operculum spiral seal growth aperture fit'
  },
  {
    id: 'plant-burr-hook-velcro',
    title: { zh: '牛蒡果刺倒鉤啟發魔鬼氈', en: 'Burdock Hook-and-Loop Fastener' },
    sci: 'Arctium · Flexible hooks',
    field: { zh: '扣合幾何', en: 'Fastening Geometry' },
    tag: 'geometry',
    body: {
      zh: '牛蒡果實表面密集排列具彈性的微倒鉤，勾住動物毛髮順帶免費搭便車播種，但拉扯力超過閾值時倒鉤會彈性伸直放開，下次還能繼續反覆使用。可逆微勾扣兼具牢固抓住與低損耗重複拆裝。',
      en: 'Burdock burrs wear tiny springy hooks that snag animal fur effortlessly for free dispersal, straightening safely under hard pulls instead of tearing free. Reversible flexible hooks beat permanent glues for repeatable docking.'
    },
    note: {
      zh: '1941 年瑞士工程師 George de Mestral 散步返家從愛犬毛上摘牛蒡時突發靈感發明 Velcro。',
      en: 'George de Mestral studied burdock burrs under a microscope in 1941, patenting Velcro (hook-and-loop) in 1955.'
    },
    query: 'burdock burr Arctium Velcro George de Mestral hook geometry'
  },
  {
    id: 'woodpecker-beak-hyoid-geometry',
    title: { zh: '啄木鳥舌骨繞腦減震迷思與真', en: 'Woodpecker Impact Geometry Nuance' },
    sci: 'Dryocopus · Stiff hammer skull',
    field: { zh: '衝擊幾何', en: 'Impact Mechanics' },
    tag: 'geometry',
    body: {
      zh: '長久以來我們以為啄木鳥頭骨像海綿頭盔吸收撞擊，但 2022 年高速攝影推翻此說：牠的頭骨反而像堅硬鐵錘將動能完整送往木頭，靠著腦袋夠小（低慣性）加上偏長下喙先卸一點衝力才免腦震盪。',
      en: 'Textbook lore pictured woodpecker skulls as spongy shock absorbers, yet high-speed video (Van Wassenbergh et al. 2022) revealed stiff hammer heads—tiny brain mass keeps deceleration forces safe below concussion thresholds.'
    },
    note: {
      zh: 'Van Wassenbergh et al., Current Biology (2022) 警告盲目仿生「海綿頭骨做安全帽」反而降低真實抗撞效能。',
      en: 'Myth check: Van Wassenbergh et al. (2022) showed squishy skulls would only waste pecking power; size scaling protects the brain.'
    },
    query: 'woodpecker stiff skull hammer myth Van Wassenbergh 2022'
  },
  {
    id: 'mussel-shell-domed-stress',
    title: { zh: '扇形貝殼同心生痕記錄節律', en: 'Bivalve Growth Rings & Curvature' },
    sci: 'Sclerochronology',
    field: { zh: '記錄幾何', en: 'Archival Geometry' },
    tag: 'geometry',
    body: {
      zh: '蛤蜊與雙殼貝每次長出新殼邊緣時順道留下一道微脊，將季節水溫、潮汐週期與食物豐欠刻寫在幾何曲率上，成為跨世紀的高解析度海洋環境記錄儀。只要維持累積式增量生長，結構本身即自帶時序日誌。',
      en: 'Mollusks lay down daily and seasonal growth ridges encoding past ocean temperatures, tides, and storms directly inside shell chemistry and spacing. Incremental growth turns structural hardware into an unbroken logbook.'
    },
    note: {
      zh: '冰島蛤（Arctica islandica）甚至可透過殼紋定年活逾 500 年，成為古海洋氣候學的天然年輪。',
      en: 'Ocean quahogs living over 500 years preserve century-scale Atlantic climate histories in shell rings.'
    },
    query: 'Arctica islandica sclerochronology shell growth rings climate'
  },
  {
    id: 'whale-eye-spherical-lens',
    title: { zh: '魚類球形水晶體消除水中失焦', en: 'Fish Spherical Lens Optics' },
    sci: 'Graded-index (GRIN) lens',
    field: { zh: '光學幾何', en: 'Optical Geometry' },
    tag: 'geometry',
    body: {
      zh: '海水折射率與人類角膜幾乎相等，使陸生扁平角膜下水立刻模糊失焦；硬骨魚於是演化出高屈光圓球形水晶體，並讓球心折射率高於外層（GRIN 鏡片），一次修正像差讓整片視野清晰。',
      en: 'Because seawater cancels corneal refraction, fish evolved round marble-like lenses whose refractive index rises smoothly toward the center (GRIN optics), cancelling spherical aberration across wide aquatic views.'
    },
    note: {
      zh: 'Matthiessen 比例指出魚眼水晶體焦距約為半徑的 2.55 倍，展現跨物種極度穩定的光學收斂。',
      en: 'Matthiessen’s ratio locks fish lens focal distance close to 2.55 radii across diverse lineages.'
    },
    query: 'fish spherical lens GRIN optics Matthiessen ratio spherical aberration'
  },
  {
    id: 'scallop-concave-mirror-eyes',
    title: { zh: '扇貝兩百隻凹面鏡微眼成像', en: 'Scallop Concave-Mirror Eyes' },
    sci: 'Pecten · Guanine crystal tiles',
    field: { zh: '反射光學', en: 'Catoptric Optics' },
    tag: 'geometry',
    body: {
      zh: '不同於脊椎動物用透鏡折射光線，扇貝外套膜邊緣長出上百隻微小雙視網膜眼睛，底部鋪滿整齊方形鳥嘌呤晶體拼成的凹面反射鏡，類似天文望遠鏡把光線折回視網膜成像。折射行不通時，換成反射幾何同樣解得出清晰的答案。',
      en: 'Rather than lenses, scallops line their mantle with ~200 tiny eyes using concave mirrors tiled from square guanine crystals—miniature reflecting telescopes focusing light back onto twin retinas. Mirror optics rival lenses cleanly.'
    },
    note: {
      zh: 'Palmer et al., Science (2017) 解析其近立方晶格鏡面的精密排列與雙焦成像分工。',
      en: 'Palmer et al., Science (2017) mapped the square guanine mosaic tiles mimicking segmented telescope mirrors.'
    },
    query: 'scallop eyes concave mirror guanine crystals Palmer 2017 Science'
  },
  {
    id: 'trilobite-calcite-doublet-lens',
    title: { zh: '三葉蟲雙層方解石消球差鏡', en: 'Trilobite Calcite Doublet Lenses' },
    sci: 'Schizochroal eye · Huygens/Descartes',
    field: { zh: '古光學幾何', en: 'Paleo-Optics' },
    tag: 'geometry',
    body: {
      zh: '已滅絕的遠古三葉蟲竟在五億年前獨立演化出光學雙合透鏡，把兩層折射率略異的礦物質貼合成非球面波浪介面，精準抵消水下球面像差。同一道經典幾何光學方程，比笛卡爾與惠更斯早數億年被自然求解。',
      en: 'Ancient trilobites packed twin-layer calcite eyes whose wavy internal boundary corrected underwater spherical aberration—closely echoing optical doublet equations written by Descartes and Huygens hundreds of millions of years later.'
    },
    note: {
      zh: '某些裂色眼三葉蟲（如 Phacops）單眼尺寸大得肉眼清晰可見，像極複數個並排的微型望遠鏡。',
      en: 'Large schizochroal facets in Phacops behaved like clusters of individual doublet lenses across wide arcs.'
    },
    query: 'trilobite schizochroal eye calcite doublet Descartes lens'
  },
  {
    id: 'pebble-beach-size-sorting',
    title: { zh: '礫石灘靠波浪往返自動分選', en: 'Wave-Driven Pebble Size Sorting' },
    sci: 'Kinetic sieving · Swash zone',
    field: { zh: '顆粒分類', en: 'Granular Sorting' },
    tag: 'geometry',
    body: {
      zh: '沒有人工篩網，海灘上的大小卵石卻會整齊依重量與圓度分層排開：巨礫留高處浪峰，細沙沉低平灘緣。反覆對稱的震盪搬運搭配摩擦力差異，自然能把混雜系統篩分整齊。',
      en: 'Without any mechanical sieve, ocean surf sorts mixed stones by size, weight, and roundness along crisp beach contours. Repeated rhythmic agitation lets small inertia differences separate chaotic mixtures effortlessly.'
    },
    note: {
      zh: '同樣原理亦導致堅果罐搖晃後大顆巴西堅果總浮在頂端（巴西堅果效應，Brazil nut effect）。',
      en: 'Mirrors granular convection in shaken mixes—the Brazil nut effect sorting large grains upward.'
    },
    query: 'beach pebble sorting wave swash Brazil nut effect granular'
  },
  {
    id: 'spider-web-debris-stabilimentum',
    title: { zh: '金蛛白絲帶強化視覺警示防撞', en: 'Argiope Web Stabilimentum Zigzags' },
    sci: 'Argiope · Silk zigzags',
    field: { zh: '結構信號', en: 'Structural Signals' },
    tag: 'geometry',
    body: {
      zh: '人面與橫帶金蛛常在網心織上醒目的白色 Z 字厚絲帶，既可能用來警示大型飛鳥避免誤撞毀網，亦或具反光誘蟲或遮掩蜘蛛輪廓效果。把高成本核心結構與低成本視覺邊界分離標記，降低外力意外破壞。',
      en: 'Argiope spiders decorate hub centers with bright white silk zigzags—hypothesized to warn flying birds off before tearing the delicate trap, though UV lure and camouflage roles also operate. High-visibility tape protects fragile frames.'
    },
    note: {
      zh: '學界對其主因（警示鳥類 vs 吸引昆蟲 vs 偽裝）至今仍認定屬於多功能折衝演化的實例。',
      en: 'Field experiments support multiple overlapping functions depending on lighting and predator guilds.'
    },
    query: 'Argiope spider web stabilimentum bird warning UV lure'
  },
  {
    id: 'corrugated-egg-tray-plant-pod',
    title: { zh: '果莢雙瓣扭裂如彈性彈簧片', en: 'Explosive Pod Helical Torsion' },
    sci: 'Bauhinia · Anisotropic twist',
    field: { zh: '彈射幾何', en: 'Ballistic Geometry' },
    tag: 'geometry',
    body: {
      zh: '羊蹄甲與豆科果莢成熟曬乾時，兩層傾斜約 45° 的纖維收縮產生相反方向的扭力，蓄力直至接縫啪地爆開並瞬間捲成雙螺旋，把種子甩飛數公尺外。利用斜交纖維雙層就能將緩慢曬乾轉成高速彈射。',
      en: 'Drying orchid-tree pods pair inner and outer fibers skewed ±45°; uniform shrinkage twists both halves in opposite helical directions until the seam splits and flings seeds far away. Skewed bilayers store slow drying energy as sudden spin.'
    },
    note: {
      zh: 'Armon et al., Science (2011) 以矽膠雙層膠條重現並定量解析此平轉螺旋的雙穩態相變圖。',
      en: 'Armon et al., Science (2011) reproduced the exact flat-to-helix geometric transition with stretched rubber sheets.'
    },
    query: 'Bauhinia seed pod helical twist bilayer Armon 2011 Science'
  },
  {
    id: 'cilia-cone-vortex-mixing',
    title: { zh: '海綿領細胞微領圓環高效攔截', en: 'Choanocyte Collar Sieve Geometry' },
    sci: 'Microvilli cone filter',
    field: { zh: '微米攔截', en: 'Micro-Capture' },
    tag: 'geometry',
    body: {
      zh: '海綿與領鞭毛蟲長著一圈幾十根微絨毛排成漏斗狀「微篩領」，中心鞭毛拍動抽水穿過細縫直接篩留細菌送至細胞基部吞噬。先用幾何流道集中微弱水流，再攔截極小訊號目標。',
      en: 'Sponges and choanoflagellates wave a central flagellum inside a tiny ring of microvilli shaped like a picket-fence funnel, drawing water radially across slits to snare bacteria cleanly. Directed miniature funnels magnify capture rates.'
    },
    note: {
      zh: '這項極簡微米抽水濾嘴結構更是跨單細胞領鞭毛蟲與全體多細胞動物的古老演化橋樑。',
      en: 'Shared collar geometry links single-celled choanoflagellates directly to the evolutionary root of animals.'
    },
    query: 'choanocyte collar microvilli filtration sponge fluid dynamics'
  },
  {
    id: 'banyan-aerial-vertical-plumb',
    title: { zh: '竹莖中空比率遵循抗挫屈極值', en: 'Optimal Hollow-Cylinder Ratio' },
    sci: 'r_in / r_out ≈ 0.7–0.8',
    field: { zh: '材料力學', en: 'Material Mechanics' },
    tag: 'geometry',
    body: {
      zh: '比較鳥類翅膀長骨、麥稈與竹莖的中空壁厚比，常收斂在輕量化抗彎與防止局部扁平折皺壓潰（local buckling）的甜蜜區間。管壁過厚太重、過薄一折就扁，自然幾何停在兩種失效模式的交界處。',
      en: 'Bird wing bones, wheat stalks, and bamboo culms converge on remarkably consistent hollow wall-thickness ratios—thick enough to stop thin-wall crimping yet thin enough to stay featherlight. Optima live right between twin failure modes.'
    },
    note: {
      zh: '若材料內部填有極輕量氣囊或海綿骨小樑（如鳥骨內部交叉拉桿），就能進一步將安全壁厚推向更薄極限。',
      en: 'Internal struts in bird wing bones and grass nodes push safe hollow ratios even thinner than empty tubes.'
    },
    query: 'bird wing bone bamboo hollow cylinder wall ratio buckling'
  },
  {
    id: 'coral-octahedral-calcium-crystal',
    title: { zh: '顆石藻微鈣盾的完美幾何裝甲', en: 'Coccolithophore Calcite Shields' },
    sci: 'Emiliania huxleyi · Coccoliths',
    field: { zh: '微米裝甲', en: 'Micro-Armor' },
    tag: 'geometry',
    body: {
      zh: '肉眼看不見的海洋顆石藻會組裝出如同齒輪般嚴絲合縫的碳酸鈣圓盾鋪滿全身，保護細胞同時讓光線順利穿透進行光合作用，死後沉降則疊成英格蘭多佛白色懸崖。透明耐壓微盾在億萬倍放大尺度下重塑了地質景觀。',
      en: 'Microscopic coccolithophores armor themselves in interlocking spoked calcite discs that block grazers yet pass sunlight for photosynthesis; their accumulated shields literally built the White Cliffs of Dover. Micro-design scales to geology.'
    },
    note: {
      zh: '海水酸化會直接破壞這些精密碳酸鈣圓盾的形成效率，威脅海洋碳泵穩定性。',
      en: 'Ocean acidification compromises coccolith assembly, putting marine biological carbon pumping at risk.'
    },
    query: 'Emiliania huxleyi coccolithophore calcite geometry White Cliffs'
  },

  // === Low-Energy Strategies (expanded) (+110) ===
  {
    id: 'c4-photosynthesis-carbon-pump',
    title: { zh: 'C4 植物空間分工抑止光呼吸', en: 'C4 Spatial Carbon Concentrating' },
    sci: 'Zea mays · Kranz anatomy',
    field: { zh: '光合節能', en: 'Photosynthetic Thrift' },
    tag: 'energy',
    body: {
      zh: '高溫烈日下 Rubisco 酶容易誤抓氧氣浪費能量；玉米與甘蔗把「抓碳」與「固碳」拆分在葉肉與維管束鞘兩層細胞，預先濃縮二氧化碳再加工。先擋住無效副反應，才能在酷熱乾燥中拉高能效上限。',
      en: 'In intense heat, Rubisco mistakenly binds oxygen and wastes energy; corn and sugarcane split capture from fixation across two cell layers to pump CO₂ high inside protected sheaths. Spatial separation stops costly side reactions.'
    },
    note: {
      zh: '全球植物僅約 3% 採 C4 途徑，卻貢獻超過兩成陸域初級生產力，並已於演化史上獨立出現逾六十次。',
      en: 'C4 photosynthesis accounts for ~3% of plant species yet >20% of terrestrial productivity, evolving independently over 60 times.'
    },
    query: 'C4 photosynthesis Kranz anatomy photorespiration efficiency'
  },
  {
    id: 'cam-photosynthesis-time-split',
    title: { zh: 'CAM 植物晝閉夜開錯峰換氣', en: 'CAM Night-Shift Gas Exchange' },
    sci: 'Crassulacean acid metabolism',
    field: { zh: '時序節能', en: 'Temporal Thrift' },
    tag: 'energy',
    body: {
      zh: '仙人掌與鳳梨白天炙熱時緊閉氣孔鎖水，等到涼爽夜晚才開門吸進二氧化碳存成蘋果酸，天亮關門再慢慢進行光合作用。把同一條高耗損輸入與核心加工錯開至不同時段，即可把蒸散水損砍掉八成以上。',
      en: 'Cacti and agaves lock stomata shut under desert sun and crack them open at cool midnight to bank CO₂ as malic acid for daytime processing. Time-shifting I/O away from peak load slashes evaporative loss sharply.'
    },
    note: {
      zh: '代價是夜間液泡儲酸容量有限，因此生長速度遠低於水分充沛的 C3 與 C4 作物。',
      en: 'Vacuole storage caps nightly intake, trading fast growth for unmatched water-use efficiency.'
    },
    query: 'CAM photosynthesis water use efficiency nocturnal CO2 malic acid'
  },
  {
    id: 'seals-dive-response-bradycardia',
    title: { zh: '海豹潛水反射主動降頻省氧', en: 'Seal Diving Bradycardia' },
    sci: 'Mirounga angustirostris',
    field: { zh: '深海節能', en: 'Diving Physiology' },
    tag: 'energy',
    body: {
      zh: '象鼻海豹深潛逾一公里前先吐氣減少肺部氮氣，隨即把心率壓低至每分鐘數次並收縮外圍血管，把寶貴血液全鎖給大腦與心臟。面對漫長斷供週期，立即啟動分級限電保護核心主機。',
      en: 'Deep-diving elephant seals drop heart rate to a handful of beats per minute while clamping peripheral vessels so precious oxygen serves mainly brain and heart. During prolonged outages, shed non-critical loads immediately.'
    },
    note: {
      zh: '象鼻海豹同時擁有超高血液容量與豐富肌肉肌紅蛋白，能在無換氣下持續深潛逾一小時。',
      en: 'Extreme myoglobin stores and vascular shunting sustain dives routinely past 60–90 minutes.'
    },
    query: 'elephant seal diving response bradycardia peripheral vasoconstriction'
  },
  {
    id: 'arctic-ground-squirrel-supercool',
    title: { zh: '北極地松鼠過冷低於冰點冬眠', en: 'Arctic Ground Squirrel Supercooling' },
    sci: 'Urocitellus parryii · −2.9°C',
    field: { zh: '極端休眠', en: 'Extreme Torpor' },
    tag: 'energy',
    body: {
      zh: '北極地松鼠冬眠時把核心體溫壓到攝氏零下兩三度卻靠清除體內冰核保持血液液態，代謝耗能暴跌逾九成，每隔幾週再顫抖回溫短暫修復大腦突觸。長期停機省電的同時，仍需排定週期性微醒巡檢。',
      en: 'Hibernating arctic ground squirrels supercool core tissues slightly below freezing without ice crystal formation, cutting metabolism >90%, then warm briefly every few weeks for cellular upkeep. Deep hibernation still budgets periodic maintenance boots.'
    },
    note: {
      zh: 'Barnes, Science (1989) 首度在野外測量記錄到哺乳類低於 0°C 的穩定體溫紀錄。',
      en: 'Barnes, Science (1989) documented core temperatures plunging to −2.9°C in wild hibernating squirrels.'
    },
    query: 'arctic ground squirrel supercooling hibernation Barnes 1989 Science'
  },
  {
    id: 'sloth-low-muscle-metabolic-floor',
    title: { zh: '樹懶極限降速換低風險長存', en: 'Sloth Low-Energy Lifestyle' },
    sci: 'Bradypus · Basal rate ~40%',
    field: { zh: '低耗生存', en: 'Frugal Ecology' },
    tag: 'energy',
    body: {
      zh: '只吃低熱量樹葉的三趾樹懶並不強行擴大進食量，而是把肌肉量、心率、體溫波動與移動速度全面下修到同體型哺乳類的四成，反而讓掠食者視覺難以察覺。在貧瘠賽道裡壓低燃燒率就是最高護城河。',
      en: 'Thriving on nutrient-poor leaves, three-toed sloths slash muscle mass and burn energy at less than half typical mammal rates, turning glacial stillness into stealth camouflage. Lower burn rate extends runway in scarce markets.'
    },
    note: {
      zh: '樹懶甚至演化出獨特肌腱與鎖定機制，倒掛睡覺幾乎無須消耗額外手臂肌力。',
      en: 'Specialized flexor tendon locks allow sloths to hang asleep upside down with minimal muscle effort.'
    },
    query: 'three-toed sloth field metabolic rate low energy Pauli 2016'
  },
  {
    id: 'tuna-thunniform-crescent-tail',
    title: { zh: '鮪魚新月尾鰭剛體省力巡航', en: 'Tuna Thunniform Propulsion' },
    sci: 'Thunnus · High-aspect caudal fin',
    field: { zh: '水動力學', en: 'Hydrodynamics' },
    tag: 'energy',
    body: {
      zh: '遠洋鮪魚幾乎固定大半流線軀幹，只靠窄細尾柄接一具高展弦比新月尾鰭如機翼般橫擺推進，將長途巡航拖曳阻力與能量損耗壓到最低。讓主體保持筆直安靜，把所有擺動濃縮到高效率末端執行器。',
      en: 'Bluefin tuna hold their torpedo body nearly rigid while sweeping a stiff crescent-shaped tail like an upright airfoil, slashing long-distance cruise drag. Freeze the payload hull and concentrate stroke energy at the propulsor.'
    },
    note: {
      zh: '尾柄旁的微小副鰭（finlets）進一步整理橫向水流減少能量散逸，媲美高速飛機翼梢小翼。',
      en: 'Rows of tiny finlets condition shed wake vortices straight onto the sweeping caudal blade.'
    },
    query: 'tuna thunniform locomotion high aspect ratio tail finlets'
  },
  {
    id: 'squid-jet-pulsed-vortex-ring',
    title: { zh: '烏賊間歇脈衝噴水高效率推進', en: 'Pulsed Vortex-Ring Jetting' },
    sci: 'Loligo · Stroke ratio L/D ≈ 4',
    field: { zh: '流體推進', en: 'Jet Propulsion' },
    tag: 'energy',
    body: {
      zh: '相比開著引擎不斷平穩噴出細水柱，烏賊間歇噴出短脈衝形成「最佳長徑比渦環」帶動周圍海水一起前移，推力效率可提升三成以上。適度採用脈衝爆發而非平庸連續輸出，在流體力學裡常更省力。',
      en: 'Instead of steady thin jets, squids pulse short slugs of water shaped to roll into clean vortex rings that entrain surrounding water for bonus thrust. Timed bursts often beat continuous steady output in fluid transport.'
    },
    note: {
      zh: 'Gharib et al. (1998) 定量發現脈衝噴柱長度除以孔徑約為 4 時（formation number）渦環推力效率達到極大值。',
      en: 'Gharib et al. (1998) discovered vortex formation numbers near 4 maximize momentum transfer per joule.'
    },
    query: 'squid pulsed jet propulsion optimal vortex formation number Gharib'
  },
  {
    id: 'horse-gait-transition-efficiency',
    title: { zh: '馬匹依速度自動切換步態省氧', en: 'Equine Gait-Switch Minimization' },
    sci: 'Walk · Trot · Gallop',
    field: { zh: '運動能效', en: 'Locomotion Energetics' },
    tag: 'energy',
    body: {
      zh: '馬在慢走、小跑與奔馳間並非隨意亂切，而總在舊步態耗氧量即將超越新步態的交叉點精準換檔，讓每單位距離的代謝成本始終貼著最低包絡線。別拿低速檔位硬踩高速油門。',
      en: 'Horses switch cleanly from walk to trot to gallop precisely where the oxygen cost of one gait overtakes the next, hugging the lowest energy envelope across speeds. Match operating mode strictly to workload band.'
    },
    note: {
      zh: 'Hoyt & Taylor, Nature (1981) 在跑步機實測確認三種步態各自的最低耗能 U 型曲線。',
      en: 'Hoyt & Taylor, Nature (1981) plotted distinct U-shaped oxygen curves explaining spontaneous gait shifts.'
    },
    query: 'horse gait transition metabolic cost Hoyt Taylor 1981 Nature'
  },
  {
    id: 'human-walking-inverted-pendulum',
    title: { zh: '人類雙足行走的倒單擺回能', en: 'Human Inverted-Pendulum Walk' },
    sci: 'Potential ⇄ kinetic recovery',
    field: { zh: '行走力學', en: 'Gait Mechanics' },
    tag: 'energy',
    body: {
      zh: '人走路時每一跨步就像倒單擺，向上升高儲存位能、向前落下釋放動能，機械能回收率高達六至七成，遠比持續彎腿屈膝潛行省力得多。設計節律動作時盡量讓位能與動能自動接力互換。',
      en: 'During normal human walking, each stiff-legged arc trades height (potential energy) for forward stride (kinetic energy) like an inverted pendulum, recycling ~65% of mechanical energy. Passive energy swap keeps long treks cheap.'
    },
    note: {
      zh: 'Cavagna et al. (1977) 比較雙足與多足行走發現倒單擺轉換與跑步彈簧質量模式各有最佳速域。',
      en: 'Contrasts cleanly with the spring-mass pogo mechanics dominating running above ~2 m/s.'
    },
    query: 'human walking inverted pendulum energy recovery Cavagna'
  },
  {
    id: 'swift-sleeping-in-flight',
    title: { zh: '雨燕連續十個月空中低耗巡航', en: 'Common Swift Nonstop Flight' },
    sci: 'Apus apus · 10 months aloft',
    field: { zh: '空中耐力', en: 'Aerial Endurance' },
    tag: 'energy',
    body: {
      zh: '普通雨燕離開歐洲繁殖地後可連續近十個月不落地，靠極高展弦比鐮刀翼滑翔省力並在黎明黃昏爬高滑降交替執行極短微睡眠。把硬體停泊成本降到零，靠持續微動力貼合大氣升流維生。',
      en: 'Common swifts stay aloft up to 10 months straight outside breeding season, riding twilight ascents followed by long energy-saving glides on slender scythe wings. Low-drag loitering replaces risky landing and takeoff cycles.'
    },
    note: {
      zh: 'Hedenström et al., Current Biology (2016) 以微型加速度記錄器實證多數個體整個非繁殖季未曾著陸。',
      en: 'Hedenström et al. (2016) logged 10-month uninterrupted airborne tracks via tiny glued data loggers.'
    },
    query: 'common swift nonstop flight 10 months Hedenstrom 2016'
  },
  {
    id: 'frigatebird-cloud-energy-ride',
    title: { zh: '軍艦鳥搭積雲上升流橫越洋面', en: 'Frigatebird Cloud-Thermal Hopping' },
    sci: 'Fregata minor · Extreme wing loading',
    field: { zh: '大氣借力', en: 'Atmospheric Harvesting' },
    tag: 'energy',
    body: {
      zh: '缺乏防水羽脂的軍艦鳥極忌落海，於是演化出鳥類最低翼載重比：借熱帶積雲底部的上升氣流爬高至數公里，再緩慢無聲滑翔逾百公里，每天拍翅時間竟不到一小時。善用天氣系統當免費電梯。',
      en: 'With tiny flight muscles and waterproof-free feathers, frigatebirds ride warm cumulus cloud updrafts high into cool air, then glide effortlessly for hours—flapping scarcely minutes per day across vast oceans.'
    },
    note: {
      zh: 'Weimerskirch et al., Science (2016) 追蹤證實牠們甚至在雲柱頂端滑翔時進行短暫單腦半球睡眠。',
      en: 'Weimerskirch et al., Science (2016) mapped thermal cloud-hopping over open tropical seas.'
    },
    query: 'frigatebird cumulus cloud thermal soaring Weimerskirch 2016 Science'
  },
  {
    id: 'pelican-ground-effect-skim',
    title: { zh: '鵜鶘貼水面飛行借地面效應', en: 'Brown Pelican Ground-Effect Skim' },
    sci: 'Pelecanus occidentalis',
    field: { zh: '空氣動力', en: 'Aerodynamics' },
    tag: 'energy',
    body: {
      zh: '成排鵜鶘常貼著浪峰不到一公尺平穩滑行，利用機翼下方受海面擠壓形成的高壓氣墊壓低誘導阻力，節省逾一成飛行體力。貼近物理邊界就能收割免費升力紅利。',
      en: 'Pelicans glide in tidy lines less than a wingspan over ocean swells, riding compressed air cushions that shrink wingtip vortex drag substantially. Hugging surface boundaries pays steady aerodynamic rent-free savings.'
    },
    note: {
      zh: 'Hainsworth (1988) 與後續研究證實貼地飛行合併斜線編隊尾流可顯著拉長巡航距離。',
      en: 'Ground effect combines with trailing V-drafting to slash flapping frequencies during coastal commutes.'
    },
    query: 'brown pelican ground effect wave skimming aerodynamics Hainsworth'
  },
  {
    id: 'dragonfly-gliding-tandem-wings',
    title: { zh: '蜻蜓雙翼相角調變省力懸停', en: 'Dragonfly Four-Wing Phase Tuning' },
    sci: 'Forewing–hindwing wake',
    field: { zh: '昆蟲氣動', en: 'Insect Aerodynamics' },
    tag: 'energy',
    body: {
      zh: '四翼蜻蜓能靈活切換前後翅拍打相位：高速俯衝轉向時反相抵消身體震盪提升升力，平穩滑翔時同相減少干擾降低阻力。兩套獨立馬達只需微調時間差就能涵蓋兩種極端操作需求。',
      en: 'Dragonflies shift phase between fore- and hindwings: out-of-phase beats stabilize hovering and capture extra lift, while in-phase beats maximize burst acceleration. Adjustable timing turns fixed wings into dual-mode propulsion.'
    },
    note: {
      zh: '同時也能把前後翅錯開滑翔，在不耗肌肉的瞬間乘熱氣流停駐半空偵察獵物。',
      en: 'Phase flexibility grants both abrupt ambush acceleration and calm, low-drain aerial hovering.'
    },
    query: 'dragonfly forewing hindwing phase angle aerodynamics'
  },
  {
    id: 'hummingbird-elastic-wing-snap',
    title: { zh: '蜂鳥懸停羽翼 8 字雙向生升', en: 'Hummingbird Symmetrical Lift Stroke' },
    sci: 'Trochilidae · Down- & up-stroke lift',
    field: { zh: '微翼氣動', en: 'Hovering Mechanics' },
    tag: 'energy',
    body: {
      zh: '一般鳥類只有下拍產生升力，蜂鳥把肩關節鎖轉成「8 字水平掃動」，前後來回兩趟都能維持穩定前緣渦流托起體重，消除無效空程回揮。消除閒置回程是在高負荷系統搾出效率的經典手法。',
      en: 'Most birds generate lift mainly on downstrokes; hummingbirds sweep rigid wings along tilted figure-eights that generate lift on both forward and back strokes with steady leading-edge vortices. Eliminating dead return strokes sustains hovering.'
    },
    note: {
      zh: 'Warrick et al., Nature (2005) 測得蜂鳥下拍貢獻約 75%、上拍反轉也穩穩扛下 25% 懸停升力。',
      en: 'Warrick et al., Nature (2005) quantified ~75%/25% lift splits across both stroke halves.'
    },
    query: 'hummingbird hovering figure-eight lift Warrick 2005 Nature'
  },
  {
    id: 'dolphin-bow-wave-surfing',
    title: { zh: '海豚借船首波與海浪免費滑行', en: 'Dolphin Bow-Wave Surfing' },
    sci: 'Hydrodynamic wave riding',
    field: { zh: '流體借力', en: 'Energy Harvesting' },
    tag: 'energy',
    body: {
      zh: '寬吻與飛旋海豚常緊貼大船艏部斜前方或湧浪內坡滑行，讓前推水壓頂著身體無須擺尾就能高速巡航，同時大幅壓低心率與耗氧。與其追趕環境變化，不如卡進推進坡面免費搭便車。',
      en: 'Dolphins slip into the pressure cushion just ahead of surging waves and ship bows, matching high cruising speed while barely flicking their flukes. Locking onto moving pressure gradients replaces active fuel burn.'
    },
    note: {
      zh: '實測顯示海豚衝船首波時的呼吸頻率與肌肉耗功遠低於平靜水中維持同速泳動。',
      en: 'Physiological tags reveal sharp drops in fluke-beat rate and energy burn during wave riding.'
    },
    query: 'dolphin bow riding hydrodynamic energy savings wave slope'
  },
  {
    id: 'salmon-karman-vortex-gait',
    title: { zh: '鱒魚在石後渦街借流幾乎不游', en: 'Trout Kármán-Street Slaloming' },
    sci: 'Oncorhynchus mykiss · Passive gait',
    field: { zh: '渦流借能', en: 'Vortex Extraction' },
    tag: 'energy',
    body: {
      zh: '急流中的鱒魚並非傻傻硬頂溪水，而會卡進岩石後方周期交替脫落的「卡門渦街」，讓身體如旗幟般被動隨旋渦左右擺動並逆流穩穩停駐，肌肉訊號近乎歸零。把敵人的亂流變成自己的定錨動能。',
      en: 'Behind river boulders, rainbow trout thread body bends smoothly between shedding Kármán vortices like a waving flag, holding station against swift current with near-silent muscles. Smart positioning extracts energy even from chaotic wakes.'
    },
    note: {
      zh: 'Liao et al., Science (2003) 透過肌電圖與雷射測速證實此被動「卡門步態」連死魚在合適角度下都能逆流微滑。',
      en: 'Liao et al., Science (2003) showed even dead trout placed in a vortex street briefly drift upstream passively.'
    },
    query: 'trout Karman gait vortex street energy extraction Liao 2003'
  },
  {
    id: 'herring-school-hydrodynamic-draft',
    title: { zh: '魚群菱形陣列回收尾渦降耗', en: 'Fish Schooling Draft Efficiency' },
    sci: 'Diamond wake harvesting',
    field: { zh: '群體節能', en: 'Group Energetics' },
    tag: 'energy',
    body: {
      zh: '游泳魚群偏愛交錯的菱形隊形，讓後魚游進前兩尾魚尾跡交會的減速回流區或反相尾渦，藉此壓低擺尾頻率與氧耗。只要排對相對座標，鄰居浪費掉的尾流就會變回你的動力。',
      en: 'Schooling fish favor staggered diamond grids so trailing swimmers slip into helpful eddies shed ahead, dropping tail-beat frequency and oxygen burn noticeably. Clever offset geometry harvests a crowd’s leftover wake.'
    },
    note: {
      zh: '實際田野魚群的節能幅度因間距、速度與魚種動態變換而浮動，但群集普遍伴隨呼吸率顯著下降。',
      en: 'Tank measurements verify lower oxygen consumption across swimming fish held in compact schools.'
    },
    query: 'fish school hydrodynamic wake energy savings diamond formation'
  },
  {
    id: 'remora-suction-disc-hitchhike',
    title: { zh: '鮣魚背鰭改裝吸盤零燃料長征', en: 'Remora Low-Drag Hitchhiking' },
    sci: 'Echeneis naucrates',
    field: { zh: '寄生節能', en: 'Passive Transport' },
    tag: 'energy',
    body: {
      zh: '鮣魚把第一背鰭演化成帶柔性鰭瓣與微棘的扁平吸盤，死扣住鯊魚或海龜平滑腹面免費橫渡大洋並撿食殘渣，且脫離時只需向前微推即可輕鬆卸壓。低阻力搭便車策略省下全部長途航行燃料。',
      en: 'Remoras flatten their first dorsal fin into a ridged passive suction pad gripping sharks and turtles for free ocean transit and scraps, peeling cleanly off whenever prey appears. Zero-fuel hitchhiking scales smoothly on bigger hosts.'
    },
    note: {
      zh: '吸盤內部邊緣肉唇被動維持真空壓差，水流越快甚至吸力越強而不易滑脫。',
      en: 'Flow shear engages micro-spinules along lamellae passively so suction stays strong without tiring muscle effort.'
    },
    query: 'remora suction disc adhesive mechanics host hitchhiking Flammang'
  },
  {
    id: 'duck-webbed-vs-albatross-glide',
    title: { zh: '鴨媽媽領雛鴨滑行省逾六成力', en: 'Duckling Wake-Riding Hydrodynamics' },
    sci: 'Anas platyrhynchos · Wave phase',
    field: { zh: '水波節能', en: 'Wave-Riding' },
    tag: 'energy',
    body: {
      zh: '一列小鴨子排隊跟在母鴨身後並非只是乖巧，而正好卡進母鴨尾波形成的上升推進波峰相位裡，使最後幾隻幼雛甚至只靠推力被動前滑而大幅省力。順序排對了，落後的弱者也能借用領航者的波浪。',
      en: 'Ducklings trailing strictly single-file behind their mother ride the exact constructive wave troughs she creates, cutting total swimming drag sharply for every bird down the line. Clean formation turns one leader’s wake into a tow rope.'
    },
    note: {
      zh: 'Yuan et al., J. Fluid Mech. (2021) 數值模擬證實單列排隊讓波浪阻力從負變正，帶來實質推力回收。',
      en: 'Yuan et al. (2021) calculated net drag reduction converting wave drag into gentle forward thrust down the queue.'
    },
    query: 'duckling swimming formation wave riding drag Yuan 2021'
  },
  {
    id: 'box-jelly-no-heat-metabolic',
    title: { zh: '水母超低體脂與被動漂浮省能', en: 'Jellyfish Water-Balloon Efficiency' },
    sci: 'Low-carbon biomass strategy',
    field: { zh: '輕量節能', en: 'Mass Thrift' },
    tag: 'energy',
    body: {
      zh: '水母身體逾九五％都是海水，幾乎不花成本養護昂貴肌肉與溫血內臟，以極少有機碳就能撐起巨大捕捉觸手面積，在貧瘠海域反而屢屢稱霸。砍掉高維修固定資產就能在低收益期活得最久。',
      en: 'At >95% seawater, jellyfish build sweeping drift nets out of minimal organic carbon and burn next to zero maintenance calories. Stripping out expensive fixed assets lets gelatinous drifters wait out barren oceans effortlessly.'
    },
    note: {
      zh: '也因此當漁業過度捕撈大型硬骨魚競爭者時，水母往往率先爆發佔滿空出的能量區位。',
      en: 'Low carbon overhead lets blooms surge rapidly whenever competitors vanish or waters warm.'
    },
    query: 'jellyfish low energy cost of transport biomass water content'
  },
  {
    id: 'tuna-retia-regional-endothermy',
    title: { zh: '鮪魚局部溫血而不全身耗熱', en: 'Tuna Regional Endothermy' },
    sci: 'Thunnus · Red-muscle heating',
    field: { zh: '局部控溫', en: 'Targeted Heating' },
    tag: 'energy',
    body: {
      zh: '不同於全身維持恆溫的高耗能哺乳類，藍鰭鮪魚與鼠鯊只利用逆流血管網把高活動紅肌、大腦與眼睛局部加溫至比冰冷海水高十度以上，其餘軀幹保持冷血。只對高ROI關鍵核心加熱，不替整棟倉庫開暖氣。',
      en: 'Instead of heating their entire body like mammals, bluefin tuna and lamnid sharks confine warmth strictly to deep swimming muscles, eyes, and brain using heat-exchanger vessels. Heat only the CPU, leave the warehouse cool.'
    },
    note: {
      zh: '局部溫血讓鮪魚同時擁有冷水魚的低維持成本與溫血掠食者的高衝刺力量與銳利視覺。',
      en: 'Grants sharp deep-cold vision and sprint muscle power at a fraction of whole-body endothermy bills.'
    },
    query: 'bluefin tuna regional endothermy rete mirabile red muscle'
  },
  {
    id: 'desert-ant-silver-passive-cool',
    title: { zh: '撒哈拉銀蟻三角銀毛輻射降溫', en: 'Saharan Silver Ant Passive Cooling' },
    sci: 'Cataglyphis bombycina',
    field: { zh: '輻射散熱', en: 'Radiative Cooling' },
    tag: 'energy',
    body: {
      zh: '地表攝氏七十度的沙漠正午，撒哈拉銀蟻披上截面為三角形的中空銀毛：一方面高比例反射致命陽光，另一方面在中紅外線波段強效把體熱輻射向冰冷天空，零耗水降溫數度。光學結構調控熱平衡比流汗更划算。',
      en: 'Foraging at noon on 70°C sand, Saharan silver ants wear triangular silver hairs that reflect fierce sunlight via total internal reflection while radiating body heat skyward in mid-infrared bands. Passive photonics replaces evaporative sweat.'
    },
    note: {
      zh: 'Shi et al., Science (2015) 揭曉其三角微毛雙波段熱調節物理，啟發零電力屋頂被動降溫塗料。',
      en: 'Shi et al., Science (2015) inspired electricity-free daytime radiative cooling coatings and textiles.'
    },
    query: 'Saharan silver ant triangular hairs radiative cooling Shi 2015'
  },
  {
    id: 'elephant-ear-vascular-radiator',
    title: { zh: '非洲象巨大耳廓主動血管散熱', en: 'Elephant Ears Thermal Radiators' },
    sci: 'Loxodonta africana · Thermal windows',
    field: { zh: '散熱調節', en: 'Thermal Windows' },
    tag: 'energy',
    body: {
      zh: '體積龐大的非洲象因體表比例過小難以排熱，於是在薄如扇葉的雙耳內密布可擴張表淺血管，悶熱時狂扇耳風充當外掛散熱排，寒夜則迅速收縮截斷血流。可調開關式散熱窗兼顧極熱與冷夜。',
      en: 'Bulk traps heat inside elephants, so huge thin ears carry dense surface blood vessels wired as adjustable cooling fins: dilated and flapping by day, pinched shut at chill dawn. Switchable radiators avoid wasting warmth overnight.'
    },
    note: {
      zh: '大巨嘴鳥的巨喙在紅外熱像儀下同樣能隨環境溫度在幾分鐘內從冰冷「關閉」切換為滾燙「排熱」。',
      en: 'Toco toucans similarly throttle blood flow to their oversized bills as variable-output thermal windows.'
    },
    query: 'African elephant ear thermoregulation vascular radiator thermal window'
  },
  {
    id: 'jackrabbit-ear-counter-radiator',
    title: { zh: '長耳野兔藉陰影天空低成本降溫', en: 'Jackrabbit Sky-Radiation Ears' },
    sci: 'Lepus californicus',
    field: { zh: '被動冷卻', en: 'Passive Cooling' },
    tag: 'energy',
    body: {
      zh: '沙漠野兔長耳不只拿來聽天敵，只要躲進灌木陰涼處並調整耳背朝向北方冷藍天空，血管內熱血即可藉長波熱輻射向太空散熱而一滴水都不必浪費。無需風扇或排汗，找對方向對著低溫熱沉即可降溫。',
      en: 'Shaded desert jackrabbits tilt richly vascularized ears toward the cool open sky dome so excess heat radiates away without spending a drop of sweat. Aim radiators at the coldest available sink before turning on water cooling.'
    },
    note: {
      zh: 'Hill & Veghte 等研究量化沙漠動物紅外熱交換常可在乾燥陰涼處抵消大量代謝熱負荷。',
      en: 'Passive radiative dumping cuts precious evaporative water budgets across arid lagomorph species.'
    },
    query: 'black-tailed jackrabbit ears radiative cooling desert water'
  },
  {
    id: 'termite-passive-thermal-mass',
    title: { zh: '白蟻高熱容厚土牆撫平晝夜溫差', en: 'Termite Thermal Mass Smoothing' },
    sci: 'Thermal inertia · Phase lag',
    field: { zh: '熱力儲能', en: 'Thermal Mass' },
    tag: 'energy',
    body: {
      zh: '沙漠與莽原晝夜溫差動輒超過三十度，白蟻丘厚重的多孔泥壁拉長熱波傳遞時間並衰減振幅，讓核心育幼區安穩停在平緩平均值。善用便宜高熱容緩衝層就能把劇烈震盪抹平成平穩直線。',
      en: 'Thick earthen termite mound walls introduce thermal lag and damping that flatten wild 30°C desert swings into gentle interior stability. Cheap high-capacity buffers smooth spikes far more reliably than reactive heaters.'
    },
    note: {
      zh: '與傳統泥磚建築、地下酒窖與被動式綠建築的熱慣性設計邏輯完全同源。',
      en: 'Mirrors traditional adobe architecture and passive-house thermal damping walls.'
    },
    query: 'termite mound thermal mass damping diurnal temperature swing'
  },
  {
    id: 'wood-frog-cryoprotectant-freeze',
    title: { zh: '林蛙主動結冰並以葡萄糖防凍', en: 'Wood Frog Freeze Tolerance' },
    sci: 'Lithobates sylvaticus',
    field: { zh: '冬季停機', en: 'Freeze Hibernation' },
    tag: 'energy',
    body: {
      zh: '北美洲林蛙不費勁長距離南遷，冬季主動容許體外六成以上水分結冰、心跳呼吸徹底停擺，同時讓肝臟灌注高濃度葡萄糖防止細胞內部結晶刺破膜，春暖解凍數小時內即重啟。順應凍結並保住細胞內核即可零耗能度冬。',
      en: 'Rather than migrating south, wood frogs freeze solid with stopped hearts, flooding cells with syrup-rich glucose so ice forms harmlessly outside membranes until spring thaw reboots life in hours. Controlled shutdown beats fighting winter.'
    },
    note: {
      zh: '其獨特防凍機轉至今仍是器官低溫長距保存（cryopreservation）醫學研究的重要線索。',
      en: 'Studied actively as a model for extended human organ banking and transplant viability.'
    },
    query: 'wood frog Lithobates sylvaticus glucose freeze tolerance'
  },
  {
    id: 'bear-hibernation-urea-recycle',
    title: { zh: '熊冬眠數月不尿而回收氮素', en: 'Bear Hibernation Urea Recycling' },
    sci: 'Ursus americanus · Protein sparing',
    field: { zh: '封閉代謝', en: 'Closed Metabolism' },
    tag: 'energy',
    body: {
      zh: '黑熊長達五六個月不吃不喝不排尿，不單壓低心率與耗氧，還把原本有毒的尿素送回腸道由細菌拆解回胺基酸再合成肌肉蛋白，開春幾乎零肌少症。在封閉長期離線中，把廢棄物直接再循環進原料線才是續命關鍵。',
      en: 'During months of fasting without urinating, hibernating bears route urea to gut microbes that convert nitrogen back into amino acids—emerging in spring with remarkably intact muscle. Closed-loop recycling prevents toxic buildup and decay.'
    },
    note: {
      zh: 'Regan et al., Science (2022) 透過同位素追蹤實測十三線地松鼠也具相同腸菌尿素回用機制。',
      en: 'Confirmed via isotope tracing in hibernators by Regan et al., Science (2022).'
    },
    query: 'bear hibernation urea nitrogen recycling gut microbiome Regan 2022'
  },
  {
    id: 'cactus-shallow-root-fast-sip',
    title: { zh: '仙人掌淺層廣幅根搶吸微雨', en: 'Cactus Shallow Fast-Sip Roots' },
    sci: 'Rain-pulse responsiveness',
    field: { zh: '採集節能', en: 'Capture Timing' },
    tag: 'energy',
    body: {
      zh: '多數沙漠仙人掌不浪費能量鑽入百公尺岩層，反而在地表十幾公分鋪出寬廣細根網；只要一場微雨潤濕沙皮，數小時內就能長出吸收絨毛狂喝存水，天晴即捨棄脫落止損。當資源罕見脈衝出現，就靠廣覆蓋與秒速啟動搶收。',
      en: 'Rather than drilling deep wells, desert cacti spread lacy root carpets inches below sand, sprouting fresh feeder hairs within hours of rare rain and shedding them as sand dries. Match bursty supply with instant-on shallow nets.'
    },
    note: {
      zh: '此「雨脈衝適應」避免乾燥表土反過來把莖內儲存的水分吸乾倒流（reverse osmosis loss）。',
      en: 'Shedding fine absorbing tips seals the skin against moisture leaking back out into parched dust.'
    },
    query: 'desert cactus shallow roots rain hairs shedding water loss'
  },
  {
    id: 'pine-resin-sealed-passive-wound',
    title: { zh: '針葉樹負壓樹脂自動封傷', en: 'Conifer Pressurized Resin Sealing' },
    sci: 'Pinus · Resin ducts',
    field: { zh: '被動防護', en: 'Passive Sealing' },
    tag: 'energy',
    body: {
      zh: '松樹皮層下埋滿加壓松脂微管，樹皮一旦被蟲啃破或擦傷，松脂不需神經指令便自動噴湧並遇空氣氧化固化封口，順便黏住入侵甲蟲。把預壓自癒材料埋進外牆就能將故障隔離延遲壓成零。',
      en: 'Conifers keep pressurized sticky resin piped beneath bark so any beetle bore automatically bursts a seal that traps invaders and hardens against fungi in open air. Pre-pressurized repair fluid acts instantly without waiting for sensors.'
    },
    note: {
      zh: '遠古琥珀化石正是這套植物自癒密封膠歷經數千萬年聚合固化留下的完美時光膠囊。',
      en: 'Ancient amber preserves this exact pressurized wound sealant polymerized across millions of years.'
    },
    query: 'conifer resin duct pressure bark beetle defense sealing'
  },
  {
    id: 'baobab-spongy-water-vault',
    title: { zh: '猴麵包樹軟木纖維儲水過旱季', en: 'Baobab Living Water Vault' },
    sci: 'Adansonia · Parenchyma tank',
    field: { zh: '本地快取', en: 'Local Caching' },
    tag: 'energy',
    body: {
      zh: '猴麵包樹放棄密實硬木，反而將巨大空膨樹幹填滿海綿狀薄壁含水組織，雨季猛灌儲存逾十萬公升清水撐過八個月酷旱。在供給極端不穩的氣候，犧牲最大剛性換取超大容量本地快取。',
      en: 'Instead of dense timber, giant baobabs swell trunks with fibrous spongy parenchyma holding tens of thousands of liters banked during brief wet spells. Oversized local buffers decouple steady survival from volatile supply.'
    },
    note: {
      zh: '幹身隨雨旱季含水量變化會真實膨縮數公分，宛如一顆慢節奏呼吸的水塔。',
      en: 'Trunk girth visibly swells and shrinks seasonally as internal water reserves rise and drain.'
    },
    query: 'baobab Adansonia trunk parenchyma water storage drought'
  },
  {
    id: 'moth-wing-acoustic-stealth-fur',
    title: { zh: '飛蛾絨毛微結構吸音躲避蝙蝠', en: 'Moth Acoustic Stealth Fur' },
    sci: 'Biston · Porous metamaterial',
    field: { zh: '寬頻吸音', en: 'Acoustic Damping' },
    tag: 'energy',
    body: {
      zh: '夜行飛蛾胸部厚實茸毛並非只為了保暖，還是極輕巧的多孔聲學超材料，把蝙蝠超聲波回音大幅吸收衰減，讓自己從聲納雷達螢幕上近乎淡出。極薄微孔纖維網可低重量吸收特定高頻訊號。',
      en: 'Nocturnal moths wear velvety thoracic coats acting as ultra-thin porous metamaterials that absorb incoming bat echolocation pings, shrinking radar reflection drastically. Featherlight fibrous mufflers damp targeted wavelengths silently.'
    },
    note: {
      zh: 'Neil et al., PNAS (2020) 量測其絨毛與鱗片層共振吸音效果遠薄於人類同效泡沫隔音棉。',
      en: 'Neil et al., PNAS (2020) measured moth wing scales absorbing ultrasound far thinner than synthetic foams.'
    },
    query: 'moth wing scale acoustic camouflage metamaterial Neil 2020'
  },
  {
    id: 'dolphin-echolocation-narrow-beam',
    title: { zh: '海豚額隆脂肪透鏡聚束省功率', en: 'Dolphin Melon Acoustic Lens' },
    sci: 'Tursiops · Lipid density gradient',
    field: { zh: '定向發射', en: 'Directed Beamforming' },
    tag: 'energy',
    body: {
      zh: '海豚額頭充滿分層不同密度的脂肪透鏡（額隆），把寬散聲波聚焦成極窄超聲波束精準掃描目標，避免朝不需要的 360 度水域浪費能量。能量預算緊繃時，精準波束賦形勝過盲目全向轟炸。',
      en: 'A dolphin’s forehead melon stacks lipids of tuned sound speeds like an acoustic lens, squeezing outgoing clicks into a tight spotlight rather than wasting power spherically. Beamforming saves vast energy over omnidirectional blasts.'
    },
    note: {
      zh: '連海洋接收回波也藉下顎內脂肪墊將振動低損耗導向內耳，完成發射與接收雙端阻抗匹配。',
      en: 'Specialized lower-jaw fats mirror the trick in reverse, funneling returning echoes straight to the inner ear.'
    },
    query: 'dolphin melon acoustic lens lipid gradient beamforming'
  },
  {
    id: 'leaf-paraheliotropism-noon-tilt',
    title: { zh: '沙漠植物正午自動側葉閃強光', en: 'Paraheliotropic Sun Avoidance' },
    sci: 'Larrea · Noon leaf folding',
    field: { zh: '光能調控', en: 'Solar Throttling' },
    tag: 'energy',
    body: {
      zh: '光太多有時反而會燒壞葉綠體造成光抑制；許多豆科與沙漠植物正午烈日時主動將葉片轉成平行於陽光角度「側身閃避」，早晚溫和時再攤平受光。適時主動節流，才不會在過載尖峰燒毀核心模組。',
      en: 'Too much midday sun bleaches chloroplasts; desert legumes and jojoba tilt leaves edge-on to fierce noon rays and open flat only in gentle morning and dusk light. Throttling peak intake shields delicate processing units.'
    },
    note: {
      zh: '這種背光傾葉行為稱作「避光傾性」（paraheliotropism），常在乾旱加劇時顯著增強。',
      en: 'Complements sun-tracking heliotropism used by cool-climate flowers chasing scarce morning warmth.'
    },
    query: 'paraheliotropism leaf angle photoinhibition drought cooling'
  },
  {
    id: 'sunflower-heliotropism-circadian',
    title: { zh: '向日葵幼苗追蹤太陽靠生理鐘', en: 'Young Sunflower Solar Tracking' },
    sci: 'Helianthus annuus',
    field: { zh: '光能最大化', en: 'Solar Yield' },
    tag: 'energy',
    body: {
      zh: '尚未開花的年輕向日葵白天由東轉西追光，夜晚不靠視覺卻能藉生理時鐘自動提前回頭面向東方等待日出，把總光合產量拉高約一成；成熟開花後則定格朝東以便晨陽快速曬暖吸引授粉蜂。',
      en: 'Juvenile sunflowers swing west across the day and reset east overnight by internal circadian clock to greet sunrise, boosting growth ~10%; mature blooms lock east so morning warmth lures early bees. Switch tracking off once payoff shifts.'
    },
    note: {
      zh: 'Atamian et al., Science (2016) 揭示追光來自莖部兩側生長素與生理時鐘控制的輪替拉長。',
      en: 'Atamian et al., Science (2016) proved circadian differential stem growth powers rhythmic tracking.'
    },
    query: 'sunflower heliotropism circadian east facing Atamian 2016'
  },
  {
    id: 'deciduous-vs-evergreen-energy-math',
    title: { zh: '落葉與常綠依生長季長短選型', en: 'Deciduous vs Evergreen Economics' },
    sci: 'Leaf lifespan payback time',
    field: { zh: '投資回本', en: 'Payback Modeling' },
    tag: 'energy',
    body: {
      zh: '闊葉落葉樹砸低成本造薄葉，趁溫暖長季快速回本後便丟棄避冬；常綠針葉樹則在貧瘠寒帶造厚蠟質耐用葉，雖然光合速度慢，卻拉長服役年限多年攤平成本。週轉快的景氣用輕資產，資源貧乏期用耐操重裝。',
      en: 'Deciduous trees build cheap, fast-earning leaves shed before winter; boreal conifers craft rugged costly needles amortized across many short summers. Fast cycles favor disposable agility; lean niches reward durable amortization.'
    },
    note: {
      zh: 'Wright et al., Nature (2004) 跨全球 2,500 物種整理出著名的「全球葉片經濟譜」（Leaf Economics Spectrum）。',
      en: 'Unified globally in the Leaf Economics Spectrum (Wright et al., Nature 2004).'
    },
    query: 'leaf economics spectrum deciduous evergreen Wright 2004 Nature'
  },
  {
    id: 'spider-re-eating-old-web',
    title: { zh: '圓網蜘蛛清晨吞回舊絲再紡新網', en: 'Spider Silk Protein Recycling' },
    sci: 'Araneus · High protein recovery',
    field: { zh: '循環節能', en: 'Material Recycling' },
    tag: 'energy',
    body: {
      zh: '許多結圓網的蜘蛛每晚捕獵完破爛不堪後，黎明會把舊絲整張捲吞回腹中分解胺基酸，幾乎回收八成以上珍貴蛋白重吐一張嶄新無黏塵的高效網。面對高單價原料，拆解回收遠比挖礦重煉划算。',
      en: 'Many orb weavers swallow their tattered morning webs to salvage amino acids straight back into fresh silk, reclaiming the vast majority of costly protein nightly. Rapid teardown-and-reuse cuts recurring feedstock bills.'
    },
    note: {
      zh: 'Peakall (1971) 以放射性同位素標記實測蛛網蛋白從攝入到重紡新絲僅需不到一天。',
      en: 'Peakall (1971) traced recycled amino acids moving straight back into fresh web silk within hours.'
    },
    query: 'orb weaver spider eats old web protein recycling Peakall'
  },
  {
    id: 'velvet-ant-slow-metabolic-shell',
    title: { zh: '植物氣生氣根被膜的海綿採水', en: 'Orchid Velamen Moisture Sponge' },
    sci: 'Epiphytic Orchidaceae · Velamen',
    field: { zh: '無泵吸濕', en: 'Passive Absorption' },
    tag: 'energy',
    body: {
      zh: '掛在熱帶大樹半空毫無土壤的蘭花，外層氣生根包裹一層海綿狀死細胞「根被」（velamen），雨滴掠過數秒內就被毛細力迅速吸滿封存供內層活細胞慢慢汲取，同時兼作紫外線護盾。死組織海綿層能無耗能攔截瞬時紅利。',
      en: 'Tree-perching orchids wrap aerial roots in spongy dead-cell jackets (velamen) that gulp passing rain flashes in seconds via capillary pull before sipping slowly inward. Dead sponge wrappers cache fleeting windfalls effortlessly.'
    },
    note: {
      zh: '吸飽水後原本灰白的根被瞬間轉為半透明，露出底層綠色進行弱微光合作業的根皮。',
      en: 'Dry silvery sheaths flash translucent emerald moments after rain wets through to photosynthetic cortex below.'
    },
    query: 'orchid aerial root velamen capillary water sponge epiphyte'
  },
  {
    id: 'frog-skin-capillary-belly-drink',
    title: { zh: '沙漠棘蜥與樹蛙皮溝毛細飲水', en: 'Thorny Devil Capillary Drinking' },
    sci: 'Moloch horridus',
    field: { zh: '微流採水', en: 'Capillary Harvesting' },
    tag: 'energy',
    body: {
      zh: '澳洲內陸的棘蜥連低下頭找水洼都不必：雙腳站在濕沙或露水草上，體表鱗片間縱橫交錯的奈米微溝靠純毛細力把清水一路逆重力拉進嘴角。零馬達微通道讓整張皮膚變身自動採集管網。',
      en: 'Australia’s thorny devil drinks by standing in damp sand: tiny interconnected skin channels wick moisture straight uphill across its body and directly into the corners of its mouth. Passive capillary grids turn contact into hydration.'
    },
    note: {
      zh: 'Comanns et al. (2015) 解析其微溝半封閉寬窄幾何，啟發無動力定向油水導流表面。',
      en: 'Comanns et al. (2015) modeled its semi-enclosed capillary channels for passive industrial lubrication.'
    },
    query: 'thorny devil Moloch horridus capillary skin drinking Comanns'
  },
  {
    id: 'camel-red-blood-cell-oval',
    title: { zh: '駱駝橢圓紅血球耐受極端脫水', en: 'Camel Oval Erythrocytes' },
    sci: 'Camelus · Non-bursting RBCs',
    field: { zh: '極端彈性', en: 'Fluid Tolerance' },
    tag: 'energy',
    body: {
      zh: '人類紅血球一旦狂喝水或嚴重脫水便易膨脹破裂或黏稠栓塞，駱駝卻將紅血球做成柔韌的橢圓形，即使脫水失重兩成仍能順滑鑽過細小微血管，且一次狂飲百公升淡水後體積膨脹逾倍仍不破裂。高彈性單元擴大整體安全操作窗。',
      en: 'Camel red blood cells are uniquely oval and tough, sliding through thickened blood at severe dehydration yet swelling over 200% without bursting when drinking 100 L at once. Resilient components widen a system’s safe operating envelope.'
    },
    note: {
      zh: '這種橢圓膜蛋白骨架結構也使駱駝血液在極端滲透壓急變時保持低黏滯流動。',
      en: 'Robust membrane spectrin cages withstand osmotic shocks lethal to round mammalian erythrocytes.'
    },
    query: 'camel oval red blood cells osmotic fragility dehydration'
  },
  {
    id: 'whale-fall-energy-recycling',
    title: { zh: '鯨落沉海分階段供養數十年', en: 'Whale-Fall Multi-Stage Cascade' },
    sci: 'Successional energy harvesting',
    field: { zh: '能量瀑布', en: 'Energy Cascades' },
    tag: 'energy',
    body: {
      zh: '一頭巨鯨死後沉入貧瘠深海，不會瞬間腐爛歸零，而依序被鯊魚盲鰻啃肉、骨蛆蟲溶脂、最後化能自營菌分解硫化物供養數十年甚至上百年。高密度資產退場時，若能交棒多層拆解者，餘溫能滋養整座生態系。',
      en: 'A sunken whale powers barren abyssal floors for decades across successive guilds: mobile scavengers strip flesh, bone-eating Osedax worms tap lipids, and sulfur microbes sustain communities for generations. Staged decomposition harvests maximum value from retirement.'
    },
    note: {
      zh: 'Craig Smith 等深海研究顯示大型鯨落亦充當熱泉與冷泉生物群落跨洋擴散的「能量跳島」。',
      en: 'Also serves as ecological stepping stones linking distant hydrothermal vent fauna across deep plains.'
    },
    query: 'whale fall ecosystem stages Osedax sulfide deep sea Smith'
  },
  {
    id: 'squid-neutral-buoyancy-ammonia',
    title: { zh: '深海大王烏賊用輕氯化銨換浮力', en: 'Squid Ammonium Buoyancy Thrift' },
    sci: 'Architeuthis · NH₄Cl density',
    field: { zh: '浮力節能', en: 'Buoyancy Thrift' },
    tag: 'energy',
    body: {
      zh: '一般魚類維持浮力要靠高壓氣鰾耗能抽氣，深海巨型烏賊直接把代謝廢物氯化銨積存在體腔液泡中，因銨離子比海水略輕，零耗能穩穩漂浮在千公尺黑暗中。把原本要丟棄的副產品轉作平衡配重。',
      en: 'Instead of energy-hungry gas bladders that crush under deep pressure, giant squids park metabolic waste ammonium chloride in tissue vacuoles slightly lighter than seawater, achieving free neutral buoyancy. Repurpose waste as counterweight.'
    },
    note: {
      zh: '類似地，深海鯊魚改以輕質高脂質角鯊烯（squalene）塞滿巨型肝臟維持無氣囊浮力。',
      en: 'Deep sharks solve the same problem using huge livers brimming with low-density squalene oil.'
    },
    query: 'giant squid ammonium chloride buoyancy deep sea shark squalene'
  },
  {
    id: 'seal-vibrissae-wavy-drag',
    title: { zh: '海豹波浪狀鬍鬚壓抑自身震動', en: 'Seal Wavy Whisker Noise Filter' },
    sci: 'Phoca vitulina · Undulated geometry',
    field: { zh: '流體感測', en: 'Sensory Thrift' },
    tag: 'energy',
    body: {
      zh: '圓柱形鬍鬚高速劃水會引發劇烈「渦激震動」雜訊蓋過獵物訊號；港海豹演化出起伏如串珠的扁橢圓波浪鬍鬚，自行打散自身尾渦雜訊，讓牠即使蒙眼也能追出十分鐘前游過的魚跡。先關掉自己的底噪，弱訊號自然跳出來。',
      en: 'Smooth cylindrical whiskers vibrate noisily through water; harbor seals evolved rippled oval vibrissae that suppress self-induced vortex chatter so vividly they track fish wakes minutes old in total darkness. Silence self-noise before amplifying sensors.'
    },
    note: {
      zh: 'Hanke et al., J. Exp. Biol. (2010) 確認波浪形截面將自身流體升力震盪壓低逾九成。',
      en: 'Hanke et al. (2010) measured dramatic suppression of vortex-induced vibration in wavy seal whiskers.'
    },
    query: 'harbor seal wavy whiskers vortex suppression Hanke 2010'
  },
  {
    id: 'bird-feather-barbs-self-zip',
    title: { zh: '鳥羽羽枝微鉤自拉鏈無膠修復', en: 'Feather Barbule Velcro Zip' },
    sci: 'Hamuli · Mechanical re-zip',
    field: { zh: '低耗修復', en: 'Cheap Repair' },
    tag: 'energy',
    body: {
      zh: '飛羽一旦在樹林裡擦散裂開，鳥類無須長出新羽毛，只需用喙順向一抿，羽小枝上的微勾立刻重新扣緊恢復完整氣動翼面。可重複拉合的純機械扣件讓高頻耗材擁有極低修復成本。',
      en: 'When forest brush splits a flight feather, birds do not replace it—one smooth swipe of the beak re-zips microscopic barbule hooks back into an airtight wing. Reversible mechanical snaps slash ongoing maintenance overhead.'
    },
    note: {
      zh: '鳥類每日理羽同時兼負重新掛鉤密封翼面與均勻塗覆尾脂腺防水油膜雙重任務。',
      en: 'Daily preening both restores airtight airfoil zips and spreads waterproofing preen oil across barbs.'
    },
    query: 'bird feather barbules hamuli hook zipper self repair'
  },
  {
    id: 'penguin-bubble-coat-drag-drop',
    title: { zh: '企鵝起跳前吐氣泡降阻力破水', en: 'Penguin Air-Bubble Drag Reduction' },
    sci: 'Aptenodytes · Feather air film',
    field: { zh: '界面減阻', en: 'Drag Reduction' },
    tag: 'energy',
    body: {
      zh: '皇帝企鵝從深海衝出水面跳上浮冰時，會主動壓縮羽毛排出一層細密氣泡膜貼裹全身，短暫將高黏滯水體替換為低摩擦空氣潤滑層，讓躍出速度倍增。跨出邊界前的短暫氣膜潤滑能壓低峰值功率需求。',
      en: 'Leaping onto icy shelves, emperor penguins vent trapped air through compressed plumage to wrap their bodies in a slick micro-bubble blanket, slashing drag enough to surge high above the waves. Temporary air lubrication eases tough sprints.'
    },
    note: {
      zh: 'Davenport et al., Marine Ecology Progress Series (2011) 以影片追蹤計算氣泡減阻可大幅提高躍出速度。',
      en: 'Observed and modeled by Davenport et al. (2011) as natural bubbly lubrication ahead of vertical exits.'
    },
    query: 'emperor penguin air bubbles feather drag reduction Davenport'
  },
  {
    id: 'cactus-spine-shade-crown',
    title: { zh: '沙漠仙人掌密刺自遮陰降溫', en: 'Cactus Spine Self-Shading' },
    sci: 'Radiative albedo canopy',
    field: { zh: '物理遮熱', en: 'Passive Shading' },
    tag: 'energy',
    body: {
      zh: '很多高海拔與強日照仙人掌周身裹覆密如毛氈的灰白長刺，既防啃咬又能攔截大量強烈紫外線與紅外光，將莖表溫度壓低數度且維持底層微濕氣層。在外層架設廉價透風遮陽棚能大幅延長核心設備壽命。',
      en: 'Dense white spine coats on exposed cacti act less like weapons alone than airy parasols reflecting scorching radiation while letting breeze circulate underneath. Cheap breathable sunshades trim thermal fatigue dramatically.'
    },
    note: {
      zh: '白色毛刺同時形成薄停滯空氣層減緩乾熱風直接吹乾表皮。',
      en: 'Light-colored spines lift reflectivity while trapping a calm micro-boundary layer over waxy skin.'
    },
    query: 'cactus dense white spines shading temperature reduction UV'
  },
  {
    id: 'hibernator-brown-fat-bypass',
    title: { zh: '棕色脂肪解偶聯產熱免顫抖', en: 'Brown-Fat Non-Shivering Heat' },
    sci: 'UCP1 · Proton-leak furnace',
    field: { zh: '產熱節能', en: 'Rapid Heating' },
    tag: 'energy',
    body: {
      zh: '冬眠動物與人類嬰兒藏有富含粒線體的棕色脂肪，靠解偶聯蛋白 UCP1 直接把質子梯度繞過 ATP 合成器轉化成純熱量，在無需痛苦顫抖消耗肌肉下迅速開機回溫。必要時設一條直通加熱捷徑能加快冷啟動。',
      en: 'Hibernators and newborn mammals bank brown adipose tissue packed with UCP1 channels that intentionally short-circuit proton gradients straight into clean heat without shivering. Dedicated fast-warm bypasses speed cold recovery.'
    },
    note: {
      zh: '高密度棕色脂肪也因此讓剛甦醒的蝙蝠與花栗鼠在短短數十分鐘內把體溫拉高二十多度。',
      en: 'Powers astonishing rewarming bursts exceeding 0.5°C per minute during hibernation arousal.'
    },
    query: 'brown adipose tissue UCP1 non-shivering thermogenesis hibernation'
  },
  {
    id: 'cheetah-sprint-thermal-myth',
    title: { zh: '獵豹停止追逐多因力竭非單因高燒', en: 'Cheetah Sprint Limit Myth Check' },
    sci: 'Acinonyx jubatus · Power vs heat',
    field: { zh: '能量邊界', en: 'Performance Limits' },
    tag: 'energy',
    body: {
      zh: '經典教科書常說獵豹追不超過半分鐘是因為大腦「過熱燒焦」，但野外植入溫度計實測顯示追逐終止時體溫幾乎未飆升，真正限制是極限無氧爆發後肌肉疲勞與風險收益判斷。先量測真實瓶頸再設防，免得解錯問題。',
      en: 'Old textbooks blamed cheetah sprint cutoffs on sudden overheating, yet bio-loggers on wild chases (Hetem et al. 2013) found heat rose little before stops—anaerobic depletion and hunt odds actually call the halt. Measure bottlenecks before engineering fixes.'
    },
    note: {
      zh: 'Hetem et al., Biology Letters (2013) 追蹤野生獵豹修正了流行近四十年的過熱假說。',
      en: 'Myth check: Hetem et al., Biology Letters (2013) overturned the classic overheating hypothesis using wild loggers.'
    },
    query: 'cheetah overheating myth sprint Hetem 2013 Biology Letters'
  },
  {
    id: 'elephant-slow-walking-no-run',
    title: { zh: '大象不真奔跑而用彈跳快走省關節', en: 'Elephant Groucho-Walk Compromise' },
    sci: 'Loxodonta · High duty factor',
    field: { zh: '重力折衝', en: 'Mass-Scaled Gait' },
    tag: 'energy',
    body: {
      zh: '體重五六噸的大象即使高速移動也不像馬那樣四腳全離地奔跑，而永遠保留至少一隻腳貼地分擔衝擊，以防脆弱骨骼承受過大落地應力。量級放大十倍後，必須捨棄極速爆發姿態以壓低峰值撞擊風險。',
      en: 'Multi-ton elephants never enter a true airborne gallop; keeping at least one foot planted limits peak skeletal shock even when hurrying fast. Scaling mass up tenfold forces safer load sharing over flashy leaps.'
    },
    note: {
      zh: 'Hutchinson et al., Nature (2003) 透過動力學分析證實大象高速移動兼有前腿倒單擺與後腿微彈跳的混合特性。',
      en: 'Hutchinson et al. (2003) tracked duty factors and hybrid walk-bounce mechanics in fast-moving elephants.'
    },
    query: 'elephant fast locomotion running myth Hutchinson 2003 Nature'
  },
  {
    id: 'bivalve-catch-muscle-lock',
    title: { zh: '雙殼貝閉鎖肌零耗能長鎖雙殼', en: 'Bivalve Catch-Muscle Lock' },
    sci: 'Twitchin · ATP-free lock',
    field: { zh: '靜態鎖定', en: 'Static Locking' },
    tag: 'energy',
    body: {
      zh: '貽貝與牡蠣面對海星長時間硬扯時，不靠持續狂燒 ATP 維持收縮，而是啟動「閉鎖肌」用蛋白連結物理扣死肌絲，花不到一成能量就能維持數天緊閉狀態。需要長時間靜態保持時，快裝一把機械卡榫。',
      en: 'When pried by starfish for hours, mussels engage specialized “catch” muscles that chemically latch actin and myosin fibers together, holding rock-hard tension on tiny sips of ATP. Use physical latches for static holding jobs.'
    },
    note: {
      zh: '與馬匹膝蓋「鎖定機構」（stay apparatus）站著睡覺的原理相同，都徹底把維持靜態交給被動結構。',
      en: 'Mirrors the passive ligament stay apparatus letting horses sleep comfortably standing upright.'
    },
    query: 'bivalve catch muscle twitchin ATP-free lock adductor'
  },
  {
    id: 'horse-stay-apparatus-standing-sleep',
    title: { zh: '馬匹站立打盹的被動韌帶鎖', en: 'Equine Stay-Apparatus Sleep' },
    sci: 'Passive ligament locking',
    field: { zh: '被動支承', en: 'Passive Support' },
    tag: 'energy',
    body: {
      zh: '草食馬匹為防隨時需要逃離掠食者不敢老是躺地深睡，於是演化出腿部韌帶滑輪鎖，將體重自然掛在骨骼與腱帶幾何上站立打盹幾乎不費肌力。高戰備待命系統最忌待機也在全功率燒油。',
      en: 'Prey-wary horses rest standing up by hooking kneecaps over bone ledges and letting elastic leg ligaments carry torso weight nearly muscle-free. Always-ready standbys must run passive low-power idle states.'
    },
    note: {
      zh: '不過馬匹仍須每日累積短暫側臥進入快速動眼期（REM）深眠，站立只能完成慢波淺休。',
      en: 'Standing locks cover light non-REM rest only; horses still need brief lie-downs daily for REM sleep.'
    },
    query: 'horse stay apparatus passive standing sleep ligament lock'
  },
  {
    id: 'ant-carrying-payload-stride',
    title: { zh: '切葉蟻依重量切換拖拉或高舉', en: 'Ant Load-Handling Mode Switch' },
    sci: 'Atta · Drag vs carry energy',
    field: { zh: '負載節能', en: 'Payload Switching' },
    tag: 'energy',
    body: {
      zh: '遇到遠超自身體重十倍的葉塊或獵物，螞蟻會依地面摩擦力自動在「高舉搬運」與「貼地拖行」間切換，避免過度耗損前傾平衡力。針對負載量級設明確換檔門檻，能防止小載具被大任務拖垮。',
      en: 'Workers switch seamlessly from hoisting loads aloft to dragging bulky food across smooth soil whenever torque threatens balance. Setting clear mode thresholds prevents small workers from stalling on oversized tasks.'
    },
    note: {
      zh: '葉塊尺寸也與搬運工蟻自身顎寬密切配比，避免最瘦小的工蟻花雙倍力氣搬大塊。',
      en: 'Leafcutter fragment sizes scale tightly to cutting worker body size to keep group transport brisk.'
    },
    query: 'ant foraging load carry drag energy biomechanics Atta'
  },
  {
    id: 'jellyfish-bell-elastic-snap-back',
    title: { zh: '水母中膠層彈性回彈省下擴張肌', en: 'Jellyfish Mesoglea Elastic Return' },
    sci: 'Passive umbrella recoil',
    field: { zh: '單向致動', en: 'One-Way Actuation' },
    tag: 'energy',
    body: {
      zh: '水母只有負責「收縮」噴水的環狀肌肉，完全沒有負責「撐開」雨傘的拮抗肌，全靠果凍狀中膠層纖維儲能自動彈回原狀。省去整組回程馬達，用材料固有彈性完成半個工作週期。',
      en: 'Jellyfish carry muscles solely to squeeze their bell shut; springy gelatinous mesoglea passively rebounds open to refill without a single opposing muscle. Built-in elasticity deletes half an actuator’s bill.'
    },
    note: {
      zh: '同樣無拮抗肌的還包含蜘蛛腿伸展（依賴液壓增壓）與捕蠅草彈簧殼回彈。',
      en: 'Spiders echo half-muscle actuation by extending legs with internal hydraulic blood pressure instead.'
    },
    query: 'jellyfish mesoglea elastic recoil passive expansion swimming'
  },
  {
    id: 'spider-hydraulic-leg-extension',
    title: { zh: '蜘蛛只用屈肌與液壓伸腿減體重', en: 'Spider Hydraulic Leg Extension' },
    sci: 'Prosoma fluid pressure',
    field: { zh: '輕量驅動', en: 'Compact Actuation' },
    tag: 'energy',
    body: {
      zh: '許多細腳蜘蛛腿內缺乏伸展肌肉，屈腿靠肌肉收縮、伸腿則瞬間提高頭胸部液壓泵灌血腔。將高能量密度的集中壓力源放在軀幹中樞，就能讓末梢關節做得極細極輕且敏捷靈活。',
      en: 'Spiders omit heavy extensor muscles inside slim distal leg joints, pulling inward with flexors while snapping legs straight via hydraulic pressure pumped from the torso. Centralizing power shrinks limb inertia.'
    },
    note: {
      zh: '這也是為何蜘蛛死後脫水失壓，八條長腿往往立刻自動向內蜷縮成一團。',
      en: 'Explains why dead spiders curl legs inward immediately once internal hydraulic pressure drops to zero.'
    },
    query: 'spider hydraulic leg extension prosoma pressure mechanism'
  },
  {
    id: 'gecko-water-repellent-micro-drop',
    title: { zh: '水黽超疏水長腿浮站水面零划功', en: 'Water Strider Superhydrophobic Support' },
    sci: 'Gerridae · Micro-hairs & wax',
    field: { zh: '表面張力', en: 'Surface Tension' },
    tag: 'energy',
    body: {
      zh: '水黽細腳密布數萬根奈米級傾斜蠟質絨毛，牢牢鎖住空氣膜排開液面，單靠水面張力撐起超過自身十五倍重量而不會沉沒。把微小界面力道放到極致，就能輕巧浮站於看似脆弱的動態邊界上。',
      en: 'Water strider legs sprout waxy grooved nano-hairs trapping air cushions that let surface tension carry fifteen times body weight passively. Exploit subtle boundary physics before powering heavy hulls.'
    },
    note: {
      zh: 'Gao & Jiang, Nature (2004) 量測其腿部接觸角高達 167°，劃水時甚至推起微型表面渦流高效滑行。',
      en: 'Gao & Jiang, Nature (2004) measured ~167° contact angles turning pond skin into a frictionless trampoline.'
    },
    query: 'water strider superhydrophobic legs Gao Jiang 2004 Nature'
  },
  {
    id: 'desert-tenebrionid-stilting',
    title: { zh: '沙漠甲蟲高腳抬身避開滾燙地溫', en: 'Desert Beetle Thermal Stilting' },
    sci: 'Onymacris · Boundary-layer escape',
    field: { zh: '微層避熱', en: 'Thermal Micro-Layers' },
    tag: 'energy',
    body: {
      zh: '沙漠地表數毫米內空氣可能比膝蓋高處炙熱超過二十度；長腿暗夜甲蟲刻意拉直高腳將軀幹撐離炙熱邊界層幾公分，不耗一滴水就降溫十餘度。垂直拉開微小距離就能跳脫最慘烈的環境峰值。',
      en: 'Desert air cools dramatically just centimeters above scorching sand; long-legged tenebrionid beetles simply stilt their bodies higher off the ground to escape the blistering thermal boundary layer water-free. Small height gains dodge brutal peaks.'
    },
    note: {
      zh: '同理很多非洲白羚羊或沙蜥也以踮腳抬身或交替抬腿策略避開傳導灼熱。',
      en: 'Shovel-snouted lizards alternate lifting opposite feet in a “thermal dance” for the same reason.'
    },
    query: 'desert beetle stilting thermal boundary layer sand temperature'
  },
  {
    id: 'moth-preheat-shiver-flight',
    title: { zh: '天蛾起飛前先閉翼顫抖暖機', en: 'Hawk Moth Pre-Flight Warm-Up' },
    sci: 'Manduca sexta · Thoracic ~38°C',
    field: { zh: '啟動節能', en: 'Warm-Up Control' },
    tag: 'energy',
    body: {
      zh: '變溫昆蟲無法長期維持昂貴的恆溫胸腔，天蛾卻會在起飛前將翅膀收起顫抖十幾秒，靠胸肌等長收縮把飛行引擎快速預熱至最適輸出溫區才離地。低頻待機、高功需求前精準短時暖機最划算。',
      en: 'Cold moths skip constant heating; before takeoff they uncouple wing hinges and vibrate thoracic muscles briefly until power output peaks near 38°C. Stay cool at idle and preheat strictly on demand.'
    },
    note: {
      zh: '起飛後反而是高產熱問題，天蛾藉血液把多餘熱量送往無毛腹部像散熱排般揮發。',
      en: 'Once flying, moths pump excess thoracic heat backward into the cooler abdomen acting as a radiator.'
    },
    query: 'hawk moth pre-flight warm-up shivering thermoregulation Heinrich'
  },
  {
    id: 'arctic-reindeer-nasal-save',
    title: { zh: '馴鹿鼻腔多摺暖氣回收熱與水', en: 'Reindeer Nasal Heat Recovery' },
    sci: 'Rangifer tarandus',
    field: { zh: '熱能回收', en: 'Heat Recovery' },
    tag: 'energy',
    body: {
      zh: '冰天雪地裡每一次呼氣都會白白丟失體熱與珍貴水分；馴鹿螺捲狀鼻甲在吸氣時把冷氣預熱至接近體溫，吐氣時又把熱氣與水氣冷凝留住，大幅砍掉呼吸散熱損耗。寒帶與沙漠共享完全相同的雙向逆流管。',
      en: 'Tightly scrolled nasal turbinates pre-warm Arctic air inward and recover water and heat back from exhaled breath before it escapes. Cold tundra and blistering desert converge on identical regenerative geometry.'
    },
    note: {
      zh: 'Blix & Johnsen 實測北極馴鹿藉此將呼吸熱損壓低逾七成，甚至連雙眼都在冬季轉為深藍提高暗光敏感度。',
      en: 'Reindeer recover the bulk of respiratory heat and moisture, conserving precious winter fat reserves.'
    },
    query: 'reindeer nasal turbinates heat water recovery Blix Johnsen'
  },
  {
    id: 'bird-leg-countercurrent-cold',
    title: { zh: '海鷗冰水久站腳不凍的熱封鎖', en: 'Gull Leg Thermal Isolation' },
    sci: 'Countercurrent leg exchange',
    field: { zh: '局部省溫', en: 'Heat Isolation' },
    tag: 'energy',
    body: {
      zh: '海鷗赤腳踩在結冰海面上毫無凍結失溫風險，秘訣在於腿部動靜脈交織把往下衝的暖血熱量先抽回體腔，讓腳掌安穩維持在略高於冰點的一兩度。降低末端工作溫度，就能急劇壓縮與外環境的溫差漏熱。',
      en: 'Gulls stand barefoot on ice because interwoven leg vessels shunt arterial warmth straight back into returning veins, keeping feet just above freezing while torsos stay cozy. Lowering rim temperature minimizes heat leakage.'
    },
    note: {
      zh: '同樣原理也防止北極狼與雪兔腳墊在雪地白白融冰弄濕毛皮加劇失溫。',
      en: 'Cold-adapted paws avoid melting snow beneath them, preventing wet conductive chill.'
    },
    query: 'gull duck leg countercurrent heat exchange ice standing'
  },
  {
    id: 'bat-wing-fold-energy-recovery',
    title: { zh: '蝙蝠拍翅上收摺疊砍低回程阻', en: 'Bat Upstroke Wing-Fold Thrift' },
    sci: 'Active wing tucking',
    field: { zh: '可變幾何', en: 'Morphing Airfoils' },
    tag: 'energy',
    body: {
      zh: '不像死板僵硬的昆蟲翅膀或固定機翼，蝙蝠每拍一次向上回程就主動微收手肘彎折彈性翼膜，大幅縮減無用阻力面積，緊接著再張滿寬膜猛烈下壓。把回程橫截面積壓到最小，讓每焦耳輸出幾乎全轉為前推。',
      en: 'During every upstroke recovery, bats tuck joints and slacken flexible wing membranes to slash parasitic drag, snapping wide open only for the power downstroke. Shrinking dead-stroke area boosts propulsion efficiency.'
    },
    note: {
      zh: 'Swartz 等透過風洞與紅外追蹤確認蝙蝠彈性皮膚微變形在低速敏捷飛行中有顯著節能優勢。',
      en: 'Wind-tunnel tests reveal bats modulate camber and span dynamically across every single wingbeat.'
    },
    query: 'bat flight wing folding upstroke drag reduction Swartz'
  },
  {
    id: 'fish-swim-bladder-fine-trim',
    title: { zh: '魚鰾微調浮力實現零消耗懸停', en: 'Swim-Bladder Neutral Trim' },
    sci: 'Actinopterygii · Buoyancy trim',
    field: { zh: '浮力控制', en: 'Buoyancy Control' },
    tag: 'energy',
    body: {
      zh: '硬骨魚在體內留一顆可調整充排氣量的魚鰾精準匹配所在水深密度，使牠無須像早期鯊魚那樣終生游動防沉，安靜停駐礁洞內待機省力。消除持續抵消重力的基線負荷，是長期駐留的關鍵。',
      en: 'Bony fish regulate swim-bladder gas to match ambient water density precisely, hovering motionless inside crevices without constantly paddling against gravity. Canceling baseline gravitational load slashes idle fuel burn.'
    },
    note: {
      zh: '深海魚則因壓力變化極大常改採富含油脂低密度肝臟取代易爆裂氣鰾。',
      en: 'Rapid vertical migrators face risky gas expansion, favoring fatty buoyancy instead of compressible bladders.'
    },
    query: 'fish swim bladder neutral buoyancy energy conservation'
  },
  {
    id: 'whale-lung-collapse-nitrogen',
    title: { zh: '鯨豚深潛順勢折疊肺泡擋減壓病', en: 'Cetacean Lung Collapse Safety' },
    sci: 'Physeter · Alveolar collapse',
    field: { zh: '被動防護', en: 'Passive Safety' },
    tag: 'energy',
    body: {
      zh: '深海鯨豚不硬撐氣壓抵抗千公尺重壓，反而刻意演化出柔順可塌陷的肋籠與強化氣管：下潛約百公尺後肺泡順勢壓扁把氣體全擠進不吸收氮氣的厚氣管內，從物理源頭阻斷氮氣溶血與減壓病。順應壓力退縮比硬抗安全百倍。',
      en: 'Rather than armoring rigid lungs against abyssal pressure, diving whales fold alveoli flat around 100 m down, pushing air into thick non-absorbing airways so deadly nitrogen stays out of blood. Yielding cleanly beats brute fortification.'
    },
    note: {
      zh: '這也避免了人類潛水夫常見的「潛水夫病」（decompression sickness）致命氣泡栓塞。',
      en: 'Protects whales from nitrogen narcosis and bends across dives plunging past 1–2 kilometers.'
    },
    query: 'whale deep dive lung collapse nitrogen decompression sickness'
  },
  {
    id: 'leaf-litter-slow-release-bank',
    title: { zh: '溫帶森林藉枯枝落葉控管養分庫', en: 'Forest Litter Slow-Release Bank' },
    sci: 'Humus · Organic buffering',
    field: { zh: '緩釋儲能', en: 'Slow-Release Banks' },
    tag: 'energy',
    body: {
      zh: '溫帶林地將大量氮磷暫存在厚實腐植層裡慢速釋放，避免暴雨把可溶肥料一次沖入河川；相對地，熱帶雨林分解過快，養分全鎖進活樹幹內部才不會流失。養分放在「活庫」還是「慢庫」，取決於外界流失速率。',
      en: 'Temperate woods park nutrients inside deep slowly decaying leaf litter to resist rain leaching, whereas soggy rainforests decompose so swiftly that nutrients live mostly inside standing trunks. Store buffers where turnover won’t rob them.'
    },
    note: {
      zh: '一旦砍光熱帶雨林樹木，裸露貧瘠土壤往往在幾場暴雨內失去絕大多數養分無法輕鬆復育。',
      en: 'Clearing rainforests liquidates the living bank immediately, leaving surprisingly infertile red soils behind.'
    },
    query: 'temperate vs tropical forest nutrient storage leaf litter humus'
  },
  {
    id: 'diatom-resting-spore-sink',
    title: { zh: '矽藻貧瘠季沉入深暗海底休眠', en: 'Diatom Sinking Resting Spores' },
    sci: 'Marine snow dormancy',
    field: { zh: '待機休眠', en: 'Seasonal Dormancy' },
    tag: 'energy',
    body: {
      zh: '表層海水耗盡營養鹽後，部分矽藻轉變成加厚沉重的休眠孢子主動沉進冰冷陰暗的海底泥層躲藏數年甚至數十年，等上升流再次捲動養分才甦醒爆發。環境無利可圖時果斷降頻沉底，等風起再浮出。',
      en: 'When surface nitrogen runs dry, bloom-forming diatoms forge dense resting spores that sink safely into dark mud, waiting years until upwelling sweeps them back toward sunlit fuel. Hibernate down low through barren cycles.'
    },
    note: {
      zh: '沉降過程同時也構成海洋「生物碳泵」，把大量大氣碳素封存進深海沉積物。',
      en: 'Sinking diatom mats power a large slice of the ocean’s long-term biological carbon pump.'
    },
    query: 'diatom resting spore dormancy upwelling bloom marine carbon'
  },
  {
    id: 'penguin-porpoising-energy-crossover',
    title: { zh: '企鵝高速躍出水面減少水阻', en: 'Penguin Porpoising Speed Crossover' },
    sci: 'Eudyptes · Air-water transition',
    field: { zh: '介質切換', en: 'Medium Switching' },
    tag: 'energy',
    body: {
      zh: '空氣密度僅為海水的八百分之一；研究計算當企鵝逃生或長途衝刺超過特定臨界速度時，短暫躍出水面換氣滑行所省下的水阻竟超越起跳耗能。當舊媒介阻力隨速度平方暴漲，果斷切入低阻層換氣前進。',
      en: 'Because air is ~800× thinner than seawater, penguins leaping cleanly above waves at high cruise speeds can save energy over plowing continuously underwater while grabbing breath mid-arc. Jump into cheaper media once speed drag spikes.'
    },
    note: {
      zh: '學界指出低速巡航時仍以持續水下潛游較省力，唯高速移動與急於換氣時才越過躍水門檻。',
      en: 'Au & Weihs (1980) predicted the crossover speed balancing jump cost against underwater surface drag.'
    },
    query: 'penguin dolphin porpoising crossover speed drag Au Weihs'
  },
  {
    id: 'wood-cell-lignin-passive-pump',
    title: { zh: '蒸散拉力讓巨木百米零幫浦抽水', en: 'Cohesion-Tension Tree Water Lift' },
    sci: 'Sequoia · Negative xylem pressure',
    field: { zh: '被動抽運', en: 'Passive Pumping' },
    tag: 'energy',
    body: {
      zh: '高逾百公尺的加州紅杉每天將數百公升清水送上雲端頂葉，樹幹裡完全沒有任何旋轉馬達，全靠太陽蒸發葉面水分拉動連續水柱的內聚張力一路被動拉起。善用相變蒸發驅動就能在零活動零件下扛起巨型物流。',
      en: 'Hundred-meter redwoods haul water skyward with zero mechanical pumps: solar evaporation at leaf pores pulls continuous water columns upward under negative tension via molecular cohesion. Harness ambient phase change instead of engines.'
    },
    note: {
      zh: '受限於氣柱極限拉力與自身重力，學界計算陸生樹木理論極限高度約停在 122–130 公尺（Koch et al. 2004）。',
      en: 'Koch et al., Nature (2004) calculated height ceilings near 122–130 m set by gravity and cavitation risk.'
    },
    query: 'cohesion tension theory tree water transport height limit Koch 2004'
  },
  {
    id: 'mussel-shell-passive-filter-flow',
    title: { zh: '貽貝利用微小潮汐流被動輔助濾水', en: 'Mussel Flow-Assisted Filtration' },
    sci: 'Bernoulli · Ambient pumping',
    field: { zh: '環境借力', en: 'Passive Extraction' },
    tag: 'energy',
    body: {
      zh: '多數固著濾食動物常把進水與出水口排在高低微差處，借用伯努利原理與邊界層流速差製造自然抽吸負壓，把體內泵浦耗能壓到更低。順著外界既有的流動差設計出口，能讓自備馬達長期跑在輕負載區。',
      en: 'Sessile sponges, clams, and worms orient intakes and chimneys across subtle ambient flow heights so Bernoulli pressure differences help siphon water passively. Borrow steady external gradients to shrink internal pumping power.'
    },
    note: {
      zh: '海綿與巨蚌甚至能藉此節省數成纖毛擺動耗能，讓微小電流撐起驚人濾量。',
      en: 'Classic field studies by Vogel (1977) proved passive induced flow supplements active ciliary pumps.'
    },
    query: 'Vogel 1977 sponge passive Bernoulli flow induced pumping'
  },
  {
    id: 'squirrel-tail-parasol-sunshade',
    title: { zh: '地松鼠翹尾成遮陽傘降溫五度', en: 'Ground Squirrel Tail Parasol' },
    sci: 'Xerus inauris',
    field: { zh: '隨身裝備', en: 'Portable Cooling' },
    tag: 'energy',
    body: {
      zh: '非洲開普地松鼠在烈日草原覓食時，把蓬鬆大尾巴豎起彎成遮陽傘罩住頭背，瞬間切斷直射太陽輻射將體感溫度降數度並延長外出時間。給自己裝一件輕巧隨身微遮罩，就能把環境工時窗口大幅拉長。',
      en: 'Cape ground squirrels hoist fluffy tails forward like parasols over their backs while digging on bare plains, lowering heat load enough to forage hours longer across scorching noon. Portable micro-shelter widens working windows.'
    },
    note: {
      zh: '這項行為屬於幾乎零結構代價的行為體溫調節，在乾燥無樹蔭地區格外關鍵。',
      en: 'Bennett et al. (1984) measured sharp operative temperature drops underneath upright shade tails.'
    },
    query: 'Cape ground squirrel tail parasol thermoregulation Bennett'
  },
  {
    id: 'snail-estivation-mucus-door',
    title: { zh: '旱蝸牛結乾膜封口停擺渡乾旱', en: 'Snail Epiphragm Dormancy Seal' },
    sci: 'Estivation · Mucus membrane',
    field: { zh: '低耗封裝', en: 'Dormancy Sealing' },
    tag: 'energy',
    body: {
      zh: '高溫無雨季來臨時，陸生蝸牛爬上遠離炙熱地表的植物高莖，分泌數層快乾鈣質黏液膜把殼口徹底糊死，代謝壓低九成進入「夏眠」（estivation）可撐數月不吃不動。低谷期封好介面、離開高溫地板，成本幾乎歸零。',
      en: 'Before blazing drought sets in, desert snails climb off hot sand up grass stalks, glaze their aperture shut with calcified mucus (epiphragm), and slash metabolism by ~90% for months. Seal ports and escape peak surfaces during downturns.'
    },
    note: {
      zh: '研究亦見部分非洲與地中海旱蝸牛在殼內靜止數年仍可在暴雨後一小時內迅速破膜甦醒。',
      en: 'Dormant land snails have revived cleanly after several years locked inside dry museum drawers.'
    },
    query: 'snail estivation epiphragm mucus seal metabolic depression'
  },
  {
    id: 'bat-hanging-upside-down-lock',
    title: { zh: '蝙蝠倒掛利用肌腱自重鎖抓牢', en: 'Bat Tendon-Lock Roosting' },
    sci: 'Passive hanging grip',
    field: { zh: '零耗抓握', en: 'Zero-Power Grip' },
    tag: 'energy',
    body: {
      zh: '蝙蝠倒掛洞穴睡覺一整天從不手痠掉落，秘訣在於足爪彎折處藏著微齒狀肌腱鎖，只要體重往下一垂就越拉越緊，完全不耗半點神經與肌肉能量；起飛時只需輕縮腳趾即解鎖滑落借重力加速。把重力從負擔轉為免費夾具。',
      en: 'Roosting bats hang upside down effortlessly because ratchet-like leg tendons lock claws tighter under pure body weight—zero muscle ATP spent even after death. Turning gravity into clamp force also yields instant launch drop speed.'
    },
    note: {
      zh: '因蝙蝠腿骨極細輕難以像鳥類主動彈跳起飛，倒掛自由落體借重力起飛正是最省力方案。',
      en: 'Weak hindlegs leave bats relying on gravity drops to build immediate lift speed from elevated roosts.'
    },
    query: 'bat hanging upside down tendon lock mechanism passive grip'
  },
  {
    id: 'gecko-sleeping-no-eyelid-clean',
    title: { zh: '壁虎舔眼清鏡免維持眨眼肌', en: 'Gecko Spectacle Lens Maintenance' },
    sci: 'Brille · Clear fused scale',
    field: { zh: '簡化機構', en: 'Hardware Thrift' },
    tag: 'energy',
    body: {
      zh: '多數壁虎捨棄複雜易乾裂的活動眼瞼，直接覆蓋一層透明光滑「眼鱗」護鏡，髒了就偶爾伸舌舔拭乾淨。面對暴露在外的感測窗，加一片耐磨平滑保護鏡加偶爾手動擦拭往往比複雜自動遮罩耐用。',
      en: 'Most geckos drop complex blinking eyelids in favor of a clear fused protective window scale wiped clean occasionally with their tongue. A tough passive visor plus rare wiping simplifies high-wear optical openings.'
    },
    note: {
      zh: '蛇類亦採相同透明眼鱗結構，每次蛻皮時連同保護鏡片整片換新，永久消除老化刮痕。',
      en: 'Snakes take it further, swapping scratched eye shields completely during every shed cycle.'
    },
    query: 'gecko snake brille spectacle eye scale transparent cleaning'
  },
  {
    id: 'fish-ram-ventilation-cruise',
    title: { zh: '鯊魚與鮪魚靠前游被動衝壓換氣', en: 'Ram Ventilation Dual Benefit' },
    sci: 'Obligate ram ventilators',
    field: { zh: '功能復用', en: 'Motion Reuse' },
    tag: 'energy',
    body: {
      zh: '大白鯊與遠洋鮪魚長途高速巡航時根本不費力開合鰓蓋抽水，只微張嘴巴讓前衝水流直接沖過鰓絲換氣。只要系統已經在高速前移，順道把環境迎面流復用給冷卻與呼吸子系統，就能砍掉一整台輔助風扇。',
      en: 'Fast sharks and tunas skip tiring gill-pumping while cruising; cracking the mouth slightly forces incoming slipstream cleanly across gills for free oxygen exchange. Reuse forward motion to drive auxiliary cooling and intake.'
    },
    note: {
      zh: '代價是這類「專性衝壓呼吸魚種」幾乎無法在無流靜水中長時間停泊靜止。',
      en: 'Trade-off: obligate ram ventilators can suffocate if immobilized inside stagnant traps or nets.'
    },
    query: 'shark tuna ram ventilation energy savings cruising'
  },
  {
    id: 'camel-body-temp-float-swing',
    title: { zh: '駱駝放寬體溫浮動省下流汗水', en: 'Camel Variable Core Thermostat' },
    sci: '34°C → 41°C daily drift',
    field: { zh: '彈性閾值', en: 'Relaxed Setpoints' },
    tag: 'energy',
    body: {
      zh: '缺水駱駝絕不死守 37°C 窄小恆溫目標，夜間任由體溫跌到 34°C 預存「冷量」，酷日下又容許升高到 41°C 才啟動排汗，一日省下高達五公升珍貴水分。把嚴格定值放寬成安全彈性頻帶，能劇降控溫系統能耗。',
      en: 'Dehydrated camels ditch strict fixed thermostats: they cool down to ~34°C overnight to bank cold capacity, then tolerate rising to ~41°C by afternoon before sweating. Widening control deadbands slashes actuator bills massively.'
    },
    note: {
      zh: 'Schmidt-Nielsen 等人經典野外量測證實此 6–7°C 日溫差緩衝大幅減少蒸散水耗。',
      en: 'Schmidt-Nielsen proved adaptive heterothermy saves ~5 L of evaporative water daily in summer deserts.'
    },
    query: 'camel body temperature fluctuation 34 41 Schmidt-Nielsen water'
  },
  {
    id: 'ant-solar-compass-polarization',
    title: { zh: '沙漠蟻看偏振光直線捷徑返巢', en: 'Desert Ant Sky-Compass Homing' },
    sci: 'Cataglyphis · Path integration',
    field: { zh: '捷徑省力', en: 'Direct Homing' },
    tag: 'energy',
    body: {
      zh: '撒哈拉沙漠蟻覓食繞出九曲十八彎尋找死蟲，回程卻絕不循舊路折返，而是用複眼辨識天空紫外線偏振方向搭配內部「步數器」直接走筆直斜邊飆回巢穴免於曬死。探索階段隨機彎繞，回程結算則永遠取向量捷徑。',
      en: 'Saharan desert ants wander wildly while scouting, then snap straight home across featureless sand by pairing sky-polarization compass eyes with an internal step odometer. Explore freely outward, compress straight back on return.'
    },
    note: {
      zh: 'Wittlinger et al., Science (2006) 以黏接迷你高蹺與截短腳實驗證實蟻類真的在「數步數」計算距離。',
      en: 'Stilt-and-stump experiments (Wittlinger et al. 2006) proved ants literally integrate step counts.'
    },
    query: 'Cataglyphis desert ant pedometer stilts Wittlinger 2006 Science'
  },
  {
    id: 'vulture-minimum-flap-soar',
    title: { zh: '安第斯神鷲滑翔逾百公里不拍翼', en: 'Andean Condor Near-Zero Flapping' },
    sci: 'Vultur gryphus · 1.3% flap time',
    field: { zh: '極致滑翔', en: 'Ultra-Low Power' },
    tag: 'energy',
    body: {
      zh: '體重十五公斤的安第斯神鷲是地球最重飛鳥之一，但野外儀器揭露牠平均拍翅時間只佔整趟飛行約百分之一，曾創下連續五小時、逾 170 公里完全不拍一下翅膀的紀錄。系統越笨重，越必須學會與氣流合作而非硬抗重力。',
      en: 'One of the heaviest soaring birds on Earth, wild Andean condors spend barely ~1% of flight time flapping—once gliding >170 km over five hours without a single flap. Heavy payloads must surf ambient energy, never overpower gravity.'
    },
    note: {
      zh: 'Williams et al., PNAS (2020) 以飛行紀錄器實證其起飛佔據了全天絕大多數耗能預算。',
      en: 'Williams et al., PNAS (2020) showed takeoffs alone consume disproportionate energy compared to hours aloft.'
    },
    query: 'Andean condor flapping 1 percent 170 km Williams 2020 PNAS'
  },
  {
    id: 'barn-owl-low-wing-loading',
    title: { zh: '倉鴞大翼輕體降下極限巡速', en: 'Low Wing-Loading Slow Cruise' },
    sci: 'Tyto alba · Quiet slow flight',
    field: { zh: '低速省能', en: 'Low-Speed Margin' },
    tag: 'energy',
    body: {
      zh: '因為風切噪聲隨速度的五六次方暴漲，倉鴞與貓頭鷹刻意將翅膀比例造得相對寬大、體重壓得極輕，得以慢速安靜滑翔精準聽見草叢鼠步。有時刻意壓低額定運作速度，就能同時解決噪音、精度與能耗三大難題。',
      en: 'Aerodynamic noise climbs fiercely with speed, so barn owls pair oversized broad wings with featherlight bodies to glide remarkably slowly right above prey. Deliberately lowering cruise speed slashes noise, power, and error together.'
    },
    note: {
      zh: '低速穩定也容許捕食瞬間擁有極高微調轉向容錯空間，一擊命中率遠高於俯衝蠻撞。',
      en: 'Gentle slow approaches afford extra reaction time and quiet listening right up to strike contact.'
    },
    query: 'barn owl low wing loading slow silent flight acoustics'
  },
  {
    id: 'bamboo-fast-shoot-pre-bank',
    title: { zh: '毛竹先蟄伏地底儲能再日長一米', en: 'Bamboo Underground Pre-Funding' },
    sci: 'Phyllostachys edulis',
    field: { zh: '爆發節能', en: 'Staged Funding' },
    tag: 'energy',
    body: {
      zh: '竹林新苗地面上沉寂數年看似毫無動靜，其實一直在暗地織密地下竹鞭網路累積巨大澱粉與養分庫，一旦春季發力便能以一天數十公分甚至逼近一公尺的增速直衝樹冠搶光。看似一夜奇蹟的爆發，往往建基於長期低調蓄能。',
      en: 'Before surging skyward tens of centimeters daily, bamboo groves spend years quietly charging sprawling underground rhizome banks of starch and water. Explosive breakthroughs rest on long, invisible pre-funded storage.'
    },
    note: {
      zh: '幼筍出土前已完成細胞數量分裂，破土後主要是細胞急速吸水膨脹拉長而非從頭造磚。',
      en: 'Emerging shoots mostly inflate pre-built compressed cells with pressurized water rather than dividing from scratch.'
    },
    query: 'bamboo rapid shoot growth rhizome carbohydrate pre-storage'
  },
  {
    id: 'eel-anguilliform-slip-cruise',
    title: { zh: '歐洲鰻鱺跨洋禁食靠脂肪低耗游動', en: 'Eel Ultra-Frugal Atlantic Swim' },
    sci: 'Anguilla anguilla · Sargasso trip',
    field: { zh: '極簡巡航', en: 'Long-Range Thrift' },
    tag: 'energy',
    body: {
      zh: '歐洲鰻鱺成熟後消化系統萎縮，靠儲存脂肪在幾乎不進食狀態下橫渡逾五千公里大西洋返馬尾藻海產卵，全身柔軟波浪推進的能量消耗竟遠低於同重量的鱒魚或鮭魚。長程任務靠大幅精簡輔助耗材與低頻順滑姿態達陣。',
      en: 'Migrating European eels shut down their gut and cross 5,000+ km to the Sargasso Sea strictly on stored fat, burning astonishingly little oxygen per kilometer via supple full-body waves. Low-overhead cruising wins marathon voyages.'
    },
    note: {
      zh: 'van Ginneken et al., J. Exp. Biol. (2005) 實測其長游耗能比鮭魚省下逾四至六倍。',
      en: 'Swim-tunnel trials showed eels use roughly four to six times less energy per km than swimming trout.'
    },
    query: 'European eel energy efficiency swimming Sargasso van Ginneken'
  },
  {
    id: 'butterfly-basking-dorsal-solar',
    title: { zh: '蝴蝶展翅借微角反射器快速曬暖', en: 'Butterfly Wing-Angle Solar Basking' },
    sci: 'Pieris · Reflectance basking',
    field: { zh: '集光節能', en: 'Solar Focusing' },
    tag: 'energy',
    body: {
      zh: '冷晨無法起飛的粉蝶將雙翅開成精準的 V 字淺角，利用白色高反射翅面把斜射陽光集中折射回黑色吸熱胸部肌肉，不燒一毫克花蜜便提前起飛搶佔花田。把環境免費光束微調聚焦至核心處，縮短閒置等待期。',
      en: 'Chilled cabbage-white butterflies angle bright wings into shallow V-reflectors bouncing sunlight straight onto dark furry flight muscles, launching early ahead of rivals. Passive reflectors shave costly idle warm-up waits.'
    },
    note: {
      zh: 'Kingsolver (1985) 證實這套「反射曬暖姿態」（reflectance basking）把升溫速率拉高數倍。',
      en: 'Kingsolver (1985) mapped exact wing-angle geometry powering morning solar warm-up across Pieris butterflies.'
    },
    query: 'butterfly reflectance basking V angle Kingsolver 1985'
  },
  {
    id: 'octopus-sleep-minimal-cost',
    title: { zh: '章魚利用短暫淺睡與深睡省下代謝', en: 'Octopus Quiet-Active Sleep Rhythm' },
    sci: 'Octopus insularis',
    field: { zh: '節律維護', en: 'Cyclic Maintenance' },
    tag: 'energy',
    body: {
      zh: '連無脊椎軟體動物章魚也保留了「平靜淺眠」搭配短促「動態深眠」（皮膚驟變色彩與腕足微顫）的雙階段週期，在安靜隱藏洞穴內定期重置神經狀態並極小化耗能。高度智慧的運算體似乎都逃不開週期性離線維護。',
      en: 'Even remote invertebrate octopuses cycle between pale quiet sleep and brief colorful active sleep bouts inside sheltered dens, pairing low baseline burn with periodic neural reset. Complex brains universally budget downtime.'
    },
    note: {
      zh: 'Medeiros et al., iScience (2021) 與 Pophale et al., Nature (2023) 記錄到類似哺乳類 REM 的動態腦波與色素閃變。',
      en: 'Documented by Medeiros et al. (2021) and Pophale et al., Nature (2023) across vivid chromatic sleep cycles.'
    },
    query: 'octopus quiet active sleep cycle Pophale 2023 Nature'
  },
  {
    id: 'mussel-tidal-valve-shut',
    title: { zh: '潮間帶藤壺與貽貝退潮關門鎖水', en: 'Intertidal Low-Tide Lock-Down' },
    sci: 'Aerial metabolic depression',
    field: { zh: '門控待機', en: 'Gated Idling' },
    tag: 'energy',
    body: {
      zh: '海水退去暴露在酷曬與乾燥風裡的幾個小時內，藤壺與貽貝立刻拉緊外殼止水，將耗氧速率降至水下的一小部分，轉入慢速無氧備援；漲潮一覆蓋便重新開啟。環境惡化時切換零輸入關機模式，撐過即恢復。',
      en: 'Twice daily when tides retreat into harsh air, barnacles and mussels seal shells airtight and throttle metabolism sharply until waves return. Hard-gating exposure windows beats burning reserves fighting hostile phases.'
    },
    note: {
      zh: '部分物種會偶爾留出一條極微小「呼吸裂隙」（gaping）吸氧，折衝蒸散失水與無氧乳酸累積風險。',
      en: 'Certain mussels gamble on hairline gaping to sip oxygen while guarding delicate moisture stores.'
    },
    query: 'intertidal mussel barnacle low tide metabolic depression gaping'
  },
  {
    id: 'termite-mud-evaporative-cool',
    title: { zh: '澳洲羅盤白蟻丘東西向扁平控溫', en: 'Compass Termite Solar Slab' },
    sci: 'Amitermes meridionalis',
    field: { zh: '朝向節能', en: 'Solar Orientation' },
    tag: 'energy',
    body: {
      zh: '澳洲北領地草原的羅盤白蟻把兩公尺高扁平土丘精準對準「南北軸線」：寬面迎向溫和早晨與傍晚斜陽升溫，窄刃對準正午赤道烈日減少曝曬吸收。無須一瓦冷氣，單靠擺對朝向方位角就能平衡全天熱曲線。',
      en: 'Australia’s compass termites flatten tall wedge mounds strictly north-south: wide flanks warm gently in sunrise and sunset while knife-thin edges slice scorching overhead noon sun. Orientation alone flattens thermal peaks free.'
    },
    note: {
      zh: '這座生物建築還避開地下積水淹沒，展現氣候方位、地磁感測與熱傳物理的完美融合。',
      en: 'Exact north-south alignments hold consistent within a few degrees across thousands of savanna mounds.'
    },
    query: 'compass termite mound Amitermes meridionalis north south orientation'
  },
  {
    id: 'pine-seed-wing-minimal-fuel',
    title: { zh: '冷杉種子藉風力遠播免養昂貴果肉', en: 'Wind-Seed Zero-Sugar Strategy' },
    sci: 'Anemochory vs Zoochory',
    field: { zh: '擴散經濟', en: 'Dispersal Thrift' },
    tag: 'energy',
    body: {
      zh: '不像桃子櫻桃投入大量糖分養厚果肉「賄賂」鳥獸搬運，針葉樹乾脆只在輕盈種子旁邊貼上一片薄木翼乘風而去。環境若有現成的高速自由動能（風或水流），就能大幅壓低物流補貼預算。',
      en: 'Instead of paying animals in sugary fleshy fruits like cherries, pines glue a wafer-thin dry wing onto tiny seeds and ride ambient wind free. Whenever reliable external energy exists, skip costly delivery bribes.'
    },
    note: {
      zh: '權衡在於風播方向無法鎖定肥沃微棲地，因此必須提高產量來抵消較高的落地損耗率。',
      en: 'Trade-off: wind scatters blindly, forcing much larger seed volumes than targeted animal-carried berries.'
    },
    query: 'anemochory vs zoochory seed dispersal energy trade-off'
  },
  {
    id: 'leaf-chloroplast-light-migration',
    title: { zh: '葉綠體在細胞內搬家追弱光躲強光', en: 'Chloroplast Intracellular Dance' },
    sci: 'Phototropin · Relocation',
    field: { zh: '微觀調光', en: 'Micro-Shading' },
    tag: 'energy',
    body: {
      zh: '單顆葉肉細胞裡的葉綠體並非固定不動：微光時全部排滿橫面盡量吸光；烈日暴曬時則沿細胞骨架閃躲貼齊垂直側壁排隊減曝，像天然自動遮光百葉窗一樣在幾分鐘內無損保護光合元件。',
      en: 'Inside leaf cells, chloroplasts slide onto wide horizontal floors during dim clouds, then retreat vertically along side walls under harsh sun like built-in living Venetian blinds. Repositioning shields hardware without discarding it.'
    },
    note: {
      zh: '此動態調光由藍光受體向光素（phototropin）直接控管肌動蛋白軌道，不需跨細胞傳訊。',
      en: 'Local phototropin receptors drive actin-based shuffling within minutes right inside each cell.'
    },
    query: 'chloroplast movement phototropin light avoidance accumulation'
  },
  {
    id: 'seed-pod-solar-crack-open',
    title: { zh: '油菜與大豆等乾莢靠太陽烘烤免驅動', en: 'Passive Sun-Dried Seed Release' },
    sci: 'Dehiscence · Solar actuation',
    field: { zh: '零電釋放', en: 'Solar Triggering' },
    tag: 'energy',
    body: {
      zh: '許多豆科植物不消耗半毫克動物性熱量，只等夏日太陽緩慢蒸發果莢水分製造纖維收縮應力，成熟當日順勢啪聲裂開彈射種子。把啟動步驟綁定在季節氣候變遷上，即可讓程序自動在準確窗期落地。',
      en: 'Many dry pods omit cellular energy altogether, relying on summer sun drying differently oriented fibers until stored elastic strain pops seams open right when weather favors spread. Couple triggers directly to seasonal energy.'
    },
    note: {
      zh: '農業育種則反其道選育「不裂莢」突變株，方便人類機械統一收割避免田間灑落損失。',
      en: 'Early farmers domesticated shatter-resistant mutants specifically to thwart this wild explosive release.'
    },
    query: 'plant seed pod dehiscence drying stress domestication shatter'
  },
  {
    id: 'seal-blubber-insulation-depth',
    title: { zh: '鯨豚皮下脂肪層兼當保溫與能量倉', en: 'Marine Blubber Dual-Purpose Layer' },
    sci: 'Acoustic/thermal adipose',
    field: { zh: '雙效儲能', en: 'Dual-Use Design' },
    tag: 'energy',
    body: {
      zh: '陸上狼與北極熊靠毛皮鎖空氣保暖，但潛入深海空氣被壓扁即失效；鯨豚改以厚實膠原增強型鯨脂包覆全身，同時兼負抗壓保溫、流線塑形、浮力調節與饑荒糧倉四大職務。一塊材料身兼四職大幅減少機構冗餘。',
      en: 'Air-trapping fur collapses under ocean depth, so marine mammals wrap bodies in dense collagen-laced blubber uniting thermal armor, hydrodynamic streamlining, buoyancy trim, and famine fuel in one coat. Multi-role layers erase clutter.'
    },
    note: {
      zh: '鯨脂內層血流亦可隨運動產熱劇增時開啟旁路直通皮膚表層排出過剩熱能。',
      en: 'Shunt vessels bypass blubber directly to skin flippers whenever vigorous swimming risks overheating.'
    },
    query: 'whale blubber multifunctional insulation buoyancy streamlining'
  },
  {
    id: 'squid-chromatic-transparency-cost',
    title: { zh: '深海浮游生物捨色素直接透明隱身', en: 'Pelagic Optical Transparency' },
    sci: 'Midwater open-ocean camouflage',
    field: { zh: '零料隱身', en: 'Zero-Cost Stealth' },
    tag: 'energy',
    body: {
      zh: '在無樹無礁的遠洋開闊水體裡無背景可模仿，玻璃烏賊與樽海鞘乾脆不造複雜偽裝色素，把組織成分調近海水折射率讓光線穿透全身。與其耗資源畫滿精細迷彩，不如盡量消除自身折射與存在感。',
      en: 'In featureless sunlit open sea with nowhere to hide, glass squids and salps ditch expensive camouflage pigments and turn nearly transparent—matching tissue to seawater so light slips right through. Remove contrast instead of repainting.'
    },
    note: {
      zh: '唯一難以隱形的眼睛與胃囊常另行演化銀鏡反射或深紅不透明膜層掩護（海洋中紅光迅速被吸收）。',
      en: 'Opaque eyes hide behind mirrors while guts tint crimson because red wavelengths vanish shallowly underwater.'
    },
    query: 'open ocean transparency camouflage refractive index glass squid'
  },
  {
    id: 'bat-passive-ear-horn-gain',
    title: { zh: '蝙蝠誇張耳廓純被動放大微回音', en: 'Bat Pinna Passive Acoustic Gain' },
    sci: 'Plecotus auritus',
    field: { zh: '被動增益', en: 'Passive Gain' },
    tag: 'energy',
    body: {
      zh: '長耳蝠不費勁狂飆發聲功率（否則容易暴露給有聽力的飛蛾），改在頭部掛上比身體還長的高增益巨大耳廓被動收集微弱葉面擦動聲與低語回音，同時安靜偷襲獵物。擴大接收端天線增益遠勝盲目拉高發射功率。',
      en: 'Instead of screaming louder echolocation pulses that alert savvy moths, long-eared bats bolt oversized parabolic ears overhead to harvest faint rustles and whispers quietly. Passive receiver gain beats cranking transmitter power.'
    },
    note: {
      zh: '飛行時耳廓可向後折貼減阻，甚至休息時塞進翼膜下防寒省水。',
      en: 'Bats fold oversized ears neatly under wing membranes while roosting to save heat and moisture.'
    },
    query: 'brown long-eared bat passive listening large pinnae whispering'
  },
  {
    id: 'mosquito-wing-micro-vortex-clap',
    title: { zh: '蚊蟲短幅超高頻拍翼的尾渦回收', en: 'Mosquito Wake-Capture Buzz' },
    sci: 'Culex · 800 Hz short arc',
    field: { zh: '微尺度氣動', en: 'Micro-Aerodynamics' },
    tag: 'energy',
    body: {
      zh: '蚊子拍翼幅度雖僅約 40° 卻高頻達每秒 800 次，藉反轉瞬間的「尾流捕捉」與旋轉升力穩穩吊住身體並避免大型翼面碰撞。受限於狹窄空間或微弱力矩時，短行程高頻回收尾渦也能造出穩定輸出。',
      en: 'Beating slender wings through tiny 40° arcs near 800 Hz, mosquitoes harvest wake-capture and rotational vortices every reversal to stay aloft cleanly inside tight spaces. Short rapid strokes unlock dense micro-scale lift.'
    },
    note: {
      zh: 'Bomphrey et al., Nature (2017) 透過煙流模擬與高速攝影解開長久以來蚊蟲高升力的非定常空氣動力學謎團。',
      en: 'Bomphrey et al., Nature (2017) resolved trailing-edge vortex suction behind mosquito buzzes.'
    },
    query: 'mosquito flight wake capture rotational lift Bomphrey 2017 Nature'
  },
  {
    id: 'beaver-fat-tail-winter-bank',
    title: { zh: '河狸冬前將肥尾變成高熱量電池', en: 'Beaver Tail Lipid Storage' },
    sci: 'Castor · Caudal fat bank',
    field: { zh: '緩衝電池', en: 'Energy Battery' },
    tag: 'energy',
    body: {
      zh: '冰封湖面阻斷陸上覓食長達數月前，河狸把夏秋累積的能量轉化進寬扁鱗尾內儲備脂肪並兼當冬季冰下泳動舵與體溫散熱器。把季節性盈餘集中轉存入高能量密度儲備槽，才能無痛熬過封凍低谷。',
      en: 'Ahead of frozen winters under ice, beavers swell flat scaly tails with high-density lipid reserves while repurposing the tail as rudder and summer radiator. Banking peak-season surplus bridges frozen lean quarters safely.'
    },
    note: {
      zh: '加上水下預存於洞口泥底的大量嫩枝「冰箱食物堆」，雙重保險安度冰封期。',
      en: 'Paired with submerged winter branch caches chilled right below lake ice as living refrigerators.'
    },
    query: 'beaver tail fat storage thermoregulation winter cache'
  },
  {
    id: 'desert-gerbil-concentrated-urine',
    title: { zh: '更格盧鼠終生不喝液態水只燒脂肪', en: 'Kangaroo Rat Metabolic Water' },
    sci: 'Dipodomys · Henle loop extreme',
    field: { zh: '回收節能', en: 'Metabolic Self-Water' },
    tag: 'energy',
    body: {
      zh: '北美更格盧鼠一輩子可以不喝一口水，全靠極長的腎臟亨利氏環將尿液濃縮至人類數倍稠度，並把乾種子代謝氧化過程自然副產的「代謝水」牢牢鎖住。把輸出端漏耗壓到極致後，副產資源竟然就夠養活全身。',
      en: 'Desert kangaroo rats survive entire lives without drinking liquid water by running super-long renal loops that concentrate urine fiercely while reclaiming metabolic water forged from dry seeds. Seal leaks tight enough and byproducts cover supply.'
    },
    note: {
      zh: '其呼氣同樣經過狹窄涼鼻甲冷凝回收水氣，且穴居白天避開酷暑乾風蒸散。',
      en: 'Stacked with nasal water recovery and cool burrow scheduling to zero out net water loss.'
    },
    query: 'kangaroo rat Dipodomys metabolic water concentrated urine Henle loop'
  },
  {
    id: 'caddisfly-silk-underwater-net',
    title: { zh: '紋石蛾織網靠溪流替牠送外賣', en: 'Net-Spinning Caddisfly Passive Trap' },
    sci: 'Hydropsychidae · Stream sieve',
    field: { zh: '低耗捕獵', en: 'Passive Foraging' },
    tag: 'energy',
    body: {
      zh: '紋石蛾幼蟲在激流岩石間張開微米絲網，整天安坐管穴裡等水流自動把上游漂來的有機屑與小昆蟲送到門口享用。當系統裡已有穩定流動介質，架設固定捕流濾網永遠比滿場奔波追獵更省耗能。',
      en: 'Hydropsychid caddisflies anchor fine silk nets across swift riffles and dine passively on passing drift without chasing a single meal. Where resources stream steadily past, stationary sieves crush active hunting on energy return.'
    },
    note: {
      zh: '網孔尺寸還精準隨所處河段流速調整：急流處織粗孔防撕破，緩流處織密網攔微粒。',
      en: 'Mesh size shifts strictly with current speed: wide durable weaves in rapids, fine sieves in calm pools.'
    },
    query: 'net-spinning caddisfly silk mesh size current velocity'
  },
  {
    id: 'algal-photoprotection-npq',
    title: { zh: '植物遇過強光照啟動安全散熱閥', en: 'Non-Photochemical Quenching Valve' },
    sci: 'NPQ · Xanthophyll cycle',
    field: { zh: '過載保護', en: 'Overload Bleed' },
    tag: 'energy',
    body: {
      zh: '雲層突然散開讓強光瞬間暴衝時，葉片光系統若硬吞過剩光子會產生劇毒自由基；植物葉綠體內建「非光化學猝滅」（NPQ）安全閥，幾秒內就把多餘激發能安全洩放為無害微熱。先保機器別過載燒毀，再論回收全部尖峰電力。',
      en: 'When sunlight slams past capacity after a cloud clears, chloroplasts open a non-photochemical quenching bleed valve within seconds to dump excess excitation harmlessly as heat before free radicals fry photosystems. Protect core gear ahead of chasing peak yield.'
    },
    note: {
      zh: 'Kromdijk et al., Science (2016) 加速植物在光暗切換間關閉 NPQ 的速度，成功讓煙草田間產量躍升約 15%。',
      en: 'Accelerating NPQ relaxation boosted field crop yields ~15% in tobacco (Kromdijk et al., Science 2016).'
    },
    query: 'non-photochemical quenching NPQ photoprotection Kromdijk 2016'
  },
  {
    id: 'whale-lunge-feed-gulp-cost',
    title: { zh: '藍鯨只挑高密度磷蝦群才開巨口', en: 'Blue Whale Prey-Density Threshold' },
    sci: 'Balaenoptera musculus',
    field: { zh: '門檻決策', en: 'Payoff Threshold' },
    tag: 'energy',
    body: {
      zh: '藍鯨張開喉囊吞咽數十噸海水的流體阻力極其龐大，所以絕不會看見零星磷蝦就盲目開口，而是耐心偵測濃度跨過收支平衡門檻的密集蝦群才啟動高成本衝刺吞噬。高固定動作成本的系統必須學會嚴格過濾低報酬機會。',
      en: 'Gulping a bus-sized volume of seawater carries crushing drag, so blue whales pass up sparse krill patches and lunge only once swarm density clears a sharp caloric threshold. High startup cost demands strict opportunity filtering.'
    },
    note: {
      zh: 'Goldbogen et al., Science (2011) 透過吸盤紀錄儀揭露每次衝刺耗能與獵物密度間的嚴苛收支平衡。',
      en: 'Goldbogen et al. (2011) logged drag penalties revealing why lunge feeders hunt dense aggregations strictly.'
    },
    query: 'blue whale lunge feeding energy cost krill density Goldbogen'
  },
  {
    id: 'seed-dormancy-low-oxygen',
    title: { zh: '植物種皮控氧讓胚芽處於低功耗待機', en: 'Seed Coat Oxygen-Gated Sleep' },
    sci: 'Hypoxic embryo dormancy',
    field: { zh: '低功待機', en: 'Standby Throttling' },
    tag: 'energy',
    body: {
      zh: '乾燥成熟種子內含有完整小植物藍圖，卻透過堅密種皮限制氧氣與水分進入，把呼吸率壓低至微弱維持狀態以靜待十年後的好氣候。只要把耗能開關鎖死在環境感測鍵後，一份備份便能低耗跨世代長存。',
      en: 'Mature dry seeds seal viable embryos behind tight oxygen-limiting coats, throttling metabolism to near zero until moisture, temperature, and light concur. Hard-locking wake switches lets compact backups outlast harsh decades.'
    },
    note: {
      zh: '以色列出土的兩千年椰棗種子（Judean date palm）經控溫復水後依舊成功發芽長成大樹。',
      en: 'Excavated 2,000-year-old Judean date palm seeds germinated intact once proper hydration unlocked sleep.'
    },
    query: 'seed coat dormancy metabolic arrest longevity date palm'
  },
  {
    id: 'manta-ray-ricochet-filter',
    title: { zh: '鬼蝠魟彈跳濾網不堵孔省反洗能', en: 'Manta Ray Ricochet Filtration' },
    sci: 'Mobula birostris',
    field: { zh: '零堵過濾', en: 'Clog-Free Filtering' },
    tag: 'energy',
    body: {
      zh: '鬼蝠魟口腔內排滿斜立弧形鰓葉片，細小浮游生物撞上葉片時不會卡進細縫，反而沿著流場漩渦彈跳向後滑進喉嚨，清水則無痛穿透葉隙離開。讓雜質自己彈離表面，就能徹底消除清濾網停機的成本。',
      en: 'Manta ray gill lobes angle into curved vanes that ricochet microscopic plankton cleanly backward toward the throat while clean water escapes between slots—almost never clogging. Non-stick rebound geometry eliminates filter backwashing.'
    },
    note: {
      zh: 'Divi et al., Science Advances (2018) 證實這組非堵塞彈性彈跳流道遠比傳統網眼篩網更耐汙。',
      en: 'Divi et al., Science Advances (2018) modeled ricochet filtration for clog-free industrial water recovery.'
    },
    query: 'manta ray ricochet filtration non-clogging Divi 2018'
  },
  {
    id: 'ant-thermal-refuge-shade',
    title: { zh: '樹葉切碎機般避暑與陰陽輪換覓食', en: 'Bimodal Desert Foraging Shifts' },
    sci: 'Crepuscular thermal niche',
    field: { zh: '排程避峰', en: 'Peak-Avoidance Scheduling' },
    tag: 'energy',
    body: {
      zh: '許多沙漠鼠類、毒蠍與鳥類根本不硬砸代謝去對抗正午 50°C 烈日，而是直接切換成清晨與黃昏「曙暮性」雙峰作息，酷熱午間鑽進恆溫地洞休眠。當硬體規格硬拼環境代價過高，改寫執行排程時間表永遠是最便宜的解方。',
      en: 'Desert mammals, snakes, and birds sidestep lethal 50°C midday heat entirely by splitting activity into dawn and dusk shifts inside cool burrows. Rescheduling runtime around peak stress beats over-engineering thermal hardware.'
    },
    note: {
      zh: '唯有少數如撒哈拉銀蟻反向利用正午高溫空窗，把「大家都不敢出門」變成零掠食者獨佔紅利。',
      en: 'Rare specialists like silver ants flip the script, treating lethal noon gaps as predator-free windows.'
    },
    query: 'crepuscular desert foraging peak temperature avoidance energetics'
  },
  {
    id: 'spider-ballooning-electric-lift',
    title: { zh: '幼蛛吐絲借靜電與微風跨洋飛行', en: 'Spider Electrostatic Ballooning' },
    sci: 'Atmospheric potential gradient',
    field: { zh: '環境驅動', en: 'Passive Lift' },
    tag: 'energy',
    body: {
      zh: '剛孵化的小蜘蛛站在高枝頂端朝天空噴出幾根超輕絲線，不只借助微弱熱氣流，更直接利用地球大氣電位差對帶負電蛛絲的靜電力將自己垂直拔起飛越數百公里海洋。無需內燃或翅膀，讀懂環境隱形場域也能遠行。',
      en: 'Young spiders release wispy silk threads from high perches to ride both subtle updrafts and Earth’s natural electric field gradient, vaulting across oceans without flapping wings. Tapping ambient forces opens free global reach.'
    },
    note: {
      zh: 'Morley & Robert, Current Biology (2018) 實驗證明即使在無風密封電場盒裡，蛛絲仍會受靜電托舉飄升。',
      en: 'Morley & Robert (2018) confirmed electrostatic lift launches ballooning spiders even inside still-air chambers.'
    },
    query: 'spider ballooning atmospheric electric field Morley Robert 2018'
  },
  {
    id: 'bird-feather-heat-color-balance',
    title: { zh: '深淺羽色在乾熱風下對流差異', en: 'Plumage Color Heat Trade-Off' },
    sci: 'Radiative penetration depth',
    field: { zh: '表面物理', en: 'Thermal Optics' },
    tag: 'energy',
    body: {
      zh: '一般直覺以為沙漠該穿白色，但貝都因黑袍與黑羽烏鴉的物理實驗揭露：強風吹拂下深色外層在表皮外吸熱後迅速被微風帶走，反而阻止紫外線與熱量穿透到底層皮膚。表層阻絕搭配外圍對流，常推翻直覺結論。',
      en: 'Intuition favors pale desert coats, yet dark feathers and loose black robes can absorb heat safely at the outer edge where desert breezes strip it away before radiation reaches bare skin. Outer absorption plus airflow flips naive intuition.'
    },
    note: {
      zh: 'Walsberg et al. (1978) 實測顯示深色與淺色羽衣的淨熱負荷會依風速高低直接逆轉勝負。',
      en: 'Walsberg et al. (1978) showed wind speed determines whether pale or dark plumage admits less heat to skin.'
    },
    query: 'dark plumage desert heat load wind speed Walsberg 1978'
  },
  {
    id: 'coral-fluorescent-screen-shield',
    title: { zh: '淺海珊瑚螢光蛋白把有害紫外降頻', en: 'Coral Fluorescent Sun-Screen Shift' },
    sci: 'GFP · Photoprotection',
    field: { zh: '光譜轉換', en: 'Spectral Shifting' },
    tag: 'energy',
    body: {
      zh: '烈日淺礁下的許多珊瑚發出迷人螢光並非為了炫目，而藉綠色螢光蛋白把灼傷組織的高能藍紫光吸收後轉換成溫和低能波長或導向陰影側共生藻利用。將有害過剩尖峰降頻轉換為安全副產品，一舉兩得。',
      en: 'Bright fluorescent proteins in sunlit reef corals soak up harsh high-energy wavelengths and re-emit gentler light downward to shaded symbiotic algae—turning damaging excess into usable feed while acting as reef sunscreen.'
    },
    note: {
      zh: 'Salih et al., Nature (2000) 證實高密度螢光色素分布與強光區珊瑚低白化率具顯著相關。',
      en: 'Salih et al., Nature (2000) linked bright fluorescent screens to superior thermal light resistance.'
    },
    query: 'coral fluorescent protein photoprotection Salih 2000 Nature'
  },
  {
    id: 'snake-infrared-pit-bolometer',
    title: { zh: '響尾蛇頰窩微熱像零光消費獵殺', en: 'Pit-Viper Infrared Bolometer' },
    sci: 'Crotalinae · Thermal pit membrane',
    field: { zh: '低功感測', en: 'Passive Thermal Vision' },
    tag: 'energy',
    body: {
      zh: '響尾蛇眼鼻間的頰窩只靠一片極薄無血管隔膜偵測獵物散發的微弱中紅外線熱輻射，能在伸手不見五指的夜裡直接拼出溫差輪廓鎖定溫血鼠類，毫無主動發光的暴露風險。借用對方洩漏的副產熱訊號即可精準定位。',
      en: 'Pit vipers hang paper-thin suspended membranes inside facial pits that register tiny infrared shifts from warm mice in pitch darkness—passive thermal imaging requiring zero emitted beacon. Read stray waste heat instead of broadcasting radar.'
    },
    note: {
      zh: '此感測膜敏感度可偵測約 0.003°C 的微小溫差，與人類工程微測輻射熱計原理幾乎重疊。',
      en: 'Detects millikelvin temperature shifts via heat-sensitive TRPA1 ion channels (Gracheva et al., Nature 2010).'
    },
    query: 'pit viper infrared thermal sensing TRPA1 Gracheva 2010 Nature'
  },
  {
    id: 'humpback-bubble-net-efficiency',
    title: { zh: '座頭鯨氣泡網低阻圍集節省追逐', en: 'Humpback Bubble-Net Herding' },
    sci: 'Megaptera · Acoustic/visual wall',
    field: { zh: '無形圍欄', en: 'Soft Containment' },
    tag: 'energy',
    body: {
      zh: '座頭鯨不去耗盡體力追散逃逸的鯡魚，而是吐出一圈上升氣泡幕配合低吼聲把魚群嚇縮進密實球體，再一口氣垂直上衝吞下數千條獵物。比起沉重實體柵欄，利用受眾恐懼心理拉起一道廉價「氣泡牆」省力百倍。',
      en: 'Rather than chasing frantic herring, humpback whales spiral upward blowing shimmering bubble rings that scare fish tightly together before one efficient vertical gulp. Soft perceptual barriers herd crowds far cheaper than brute chasing.'
    },
    note: {
      zh: '在阿拉斯加族群中更常見多頭非親緣座頭鯨高度協作分工：領唱聲牆、吐泡者與最後同步吞噬者。',
      en: 'Alaskan pods run cooperative bubble-net choreography mixing vocal herding with vertical lunging.'
    },
    query: 'humpback whale bubble-net feeding cooperative efficiency'
  },
  {
    id: 'fungi-extracellular-digest-external',
    title: { zh: '真菌體外分泌酵素省掉搬運消化囊', en: 'Fungal External Digestion' },
    sci: 'Saprotrophic exoenzymes',
    field: { zh: '就地加工', en: 'In-Situ Processing' },
    tag: 'energy',
    body: {
      zh: '動物必須耗能搬運整顆水果甚至吃進巨量無用木屑再靠胃酸腸道消化，真菌乾脆直接往木材表面噴出分解酵素，等木質素化為液態糖湯後再輕輕鬆鬆吸收。把笨重原料就地液化提純，比整坨搬回家消化省力得多。',
      en: 'Instead of hauling bulky logs inside a costly stomach, fungi secrete digestive enzymes straight onto solid wood and sip back only dissolved sugars. Processing raw bulk in place leaves useless ballast right where it lies.'
    },
    note: {
      zh: '這項「先消化後吸收」機制也讓真菌能拆解地球上多數動物完全束手無策的頑強木質素。',
      en: 'Extracellular oxidative enzymes let white-rot fungi crack stubborn lignin polymers few animals can touch.'
    },
    query: 'saprotrophic fungi extracellular digestion lignin exoenzymes'
  },
  {
    id: 'moss-desiccation-no-waste-switch',
    title: { zh: '苔蘚無根無管隨乾濕即時暫停重啟', en: 'Moss Poikilohydric Standby' },
    sci: 'Poikilohydry · Instant wake',
    field: { zh: '被動啟停', en: 'Passive Power Cycle' },
    tag: 'energy',
    body: {
      zh: '苔蘚懶得蓋高耗能根系、氣孔與導管，下雨就吸水翠綠光合，天旱就乾脆脫水枯黃休眠等待下場雨，完全不花力氣維持「乾燥時仍保持濕潤」的幻想。環境變化不可逆轉時，隨波啟停有時比硬扛更長壽。',
      en: 'Bryophytes skip roots, waterproof bark, and pumps altogether: wet air wakes metabolism immediately, dry spells trigger shriveled dormancy with minimal fuss. Yielding cleanly to dry cycles slashes structural overhead.'
    },
    note: {
      zh: '一些極端旱生齒肋赤蘚（Syntrichia caninervis）乾透數年後複水數分鐘即可重啟光合作用。',
      en: 'Desert mosses like Syntrichia caninervis revive photosynthetic activity minutes after years of dry sleep.'
    },
    query: 'moss poikilohydry desiccation tolerance instant reactivation'
  },
  {
    id: 'cilia-sperm-wave-drag-ratio',
    title: { zh: '微米泳動利用黏滯阻力差異前進', en: 'Low-Reynolds Swimming Asymmetry' },
    sci: 'Purcell Scallop Theorem',
    field: { zh: '微尺度物理', en: 'Micro-Locomotion' },
    tag: 'energy',
    body: {
      zh: '細菌處在極低雷諾數世界裡，水的感受黏如濃蜜，若只像扇貝單純開合擺動永遠原地踏步（扇貝定理）；於是演化改採單向旋轉螺旋鞭毛或行進波打破時間對稱性。換了尺度規律就徹底改寫，照搬巨型經驗必然原地空轉。',
      en: 'At bacterial scales water feels thick as honey, so symmetric back-and-forth strokes go nowhere (Purcell’s scallop theorem); microbes instead spin rigid corkscrews to break time-reversal symmetry. Physics flips across scales—don’t copy giant habits blindly.'
    },
    note: {
      zh: '物理學家 Edward Purcell 在 1977 年經典演講《Life at Low Reynolds Number》提出著名的扇貝定理。',
      en: 'Edward Purcell’s 1977 classic “Life at Low Reynolds Number” formalized why time-asymmetric strokes are mandatory.'
    },
    query: 'Purcell scallop theorem low Reynolds number bacterial flagellum'
  },
  {
    id: 'shark-oil-liver-no-energy',
    title: { zh: '魚類藉滑溜體表黏液降低瞬時阻力', en: 'Fish Mucus Polymer Drag Reduction' },
    sci: 'Toms effect · Bio-polymers',
    field: { zh: '界面減阻', en: 'Polymer Drag Drop' },
    tag: 'energy',
    body: {
      zh: '魚類體表薄滑黏液不只是防菌外衣，在高速逃命衝刺時，微量高聚物黏液溶入近壁水層能打斷微小渦旋生成（湯姆斯效應），降低表面摩擦阻力。少量柔軟添加劑即可改善高剪應力通道的輸送效率。',
      en: 'Slimy fish mucus doubles as a stealth drag-reducer: tiny polymer strands shed into boundary flow suppress small turbulent eddies (Toms effect), smoothing fast escape sprints. Minute slippery coatings tame turbulent pipe friction.'
    },
    note: {
      zh: '消防水帶與長距原油管線工程也採用極微量長鏈聚合物來壓抑泵送阻力。',
      en: 'Directly parallels trace polymer injection used inside pipelines and fire hoses to boost throughput.'
    },
    query: 'fish mucus Toms effect polymer drag reduction boundary layer'
  },
  {
    id: 'plant-night-starch-pacing',
    title: { zh: '植物精算整夜澱粉存量絕不斷糧', en: 'Arabidopsis Night Starch Arithmetic' },
    sci: 'Night-length linear pacing',
    field: { zh: '庫存節拍', en: 'Inventory Pacing' },
    tag: 'energy',
    body: {
      zh: '阿拉伯芥在日落時讀取白晝累積的澱粉存量，再對照內部生理鐘預測的剩餘黑夜長度，精準用「存量 ÷ 時間」得出等速燃燒率，讓澱粉在黎明剛好消耗至 95% 而不半夜餓停。會除法的簡單生物鐘避免黑天提前斷電。',
      en: 'At dusk, Arabidopsis effectively divides stored leaf starch by time remaining until dawn, pacing consumption cleanly so fuel lands near 95% spent right at sunrise—even after sudden schedule shifts. Dynamic burn-rate math stops midnight blackouts.'
    },
    note: {
      zh: 'Scialdone et al., eLife (2013) 建立分子濃度除法模型解釋植物如何即時修正提前入夜的消耗速度。',
      en: 'Scialdone et al., eLife (2013) modeled molecular division circuits balancing nightly starch reserves.'
    },
    query: 'Arabidopsis starch degradation night division Scialdone 2013 eLife'
  },
  {
    id: 'whale-deep-sleep-unihemispheric',
    title: { zh: '鯨豚海豚半腦輪睡兼顧換氣警戒', en: 'Unihemispheric Dolphin Sleep' },
    sci: 'Cetacean half-brain rest',
    field: { zh: '不停機維運', en: 'Zero-Downtime Rest' },
    tag: 'energy',
    body: {
      zh: '海豚與許多遷徙海鳥不能像陸地動物一樣徹底關閉大腦意識（否則淹死或撞崖），於是演化出左腦熟睡時右腦清醒監測呼吸與環境、過幾小時再換邊休息的熱備援排班。無法停機的系統必須靠雙機熱切換執行維修。',
      en: 'Unable to switch fully off without drowning, dolphins sleep one brain hemisphere at a time—keeping the opposite eye open and blowhole timing active before swapping shifts. High-availability services rely on rolling half-node rest.'
    },
    note: {
      zh: '部分軍艦鳥長途跨海飛行中也記錄到極短暫的單半球慢波睡眠現象（Rattenborg et al. 2016）。',
      en: 'Rattenborg et al. (2016) documented fleeting unihemispheric sleep mid-flight across ocean-crossing frigatebirds.'
    },
    query: 'unihemispheric slow wave sleep dolphin frigatebird Rattenborg'
  },
  {
    id: 'wood-frog-liver-sugar-dump',
    title: { zh: '跳蚤背墊彈性蛋白回能千倍加速免燒肌肉', en: 'Flea Resilin Catapult Jump' },
    sci: 'Siphonaptera · Resilin pad',
    field: { zh: '蓄能彈射', en: 'Elastic Catapult' },
    tag: 'energy',
    body: {
      zh: '跳蚤跳躍加速度超過太空火箭數十倍，單靠微小腿肌絕不可能辦到；牠提前慢慢壓縮關節旁的彈性蛋白軟墊蓄能，再一瞬間解扣把儲能全數轉化為動能彈飛自身體長逾百倍。當瞬時功率遠超引擎額定上限，裝一顆慢充快放的機械電容即可破關。',
      en: 'Tiny fleas accelerate faster than rockets not with super-muscles, but by slowly squeezing rubbery resilin pads behind knee latches and snapping them free at once to launch over 100 body lengths. Slow-charge, instant-release springs shatter raw motor ceilings.'
    },
    note: {
      zh: 'Sutton & Burrows, J. Exp. Biol. (2011) 以每秒數萬格攝影確認跳蚤是藉脛節轉軸槓桿與腳尖推地而非純膝部擠壓完成爆發。',
      en: 'High-speed films (Sutton & Burrows 2011) showed leverage transfers resilin power cleanly straight through toe tips.'
    },
    query: 'flea jump resilin catapult Sutton Burrows 2011'
  },
  {
    id: 'desert-roadrunner-sunbath-skin',
    title: { zh: '走鵑清晨露背裸黑皮曬太陽免燃脂肪暖機', en: 'Roadrunner Black-Skin Solar Warmth' },
    sci: 'Geococcyx californianus',
    field: { zh: '免費暖機', en: 'Passive Warm-Up' },
    tag: 'energy',
    body: {
      zh: '沙漠走鵑夜裡任由體溫略降省電，天一亮便飛上高處背對日出掀開雙翅露出底下吸熱極強的「黑色裸露背皮」，免費吸滿太陽輻射快速拉回運作溫度。善用外界週期性免費熱源，就不必拿昂貴存糧替冷啟動買單。',
      en: 'Desert roadrunners let core temperatures dip cool overnight to conserve fuel, then hitch wings outward at dawn to expose bare black solar-panel skin to free sunrise rays—recharging quickly without burning stored calories. Borrow morning energy before spending reserves.'
    },
    note: {
      zh: 'Ohmart & Lasiewski (1971) 實測證實黑背曬太陽幫走鵑省下高達四成的清晨回溫代謝開銷。',
      en: 'Measured savings trim morning rewarming metabolic costs dramatically across arid scrublands.'
    },
    query: 'roadrunner black skin sunbathing thermoregulation Ohmart Lasiewski'
  },
  {
    id: 'mussel-shell-passive-orientation',
    title: { zh: '鳥類高空遷徙精準挑選順風氣層把巡航速度翻倍', en: 'Migratory Tailwind Altitude Picking' },
    sci: 'Wind-layer selection',
    field: { zh: '氣層選道', en: 'Altitude Selection' },
    tag: 'energy',
    body: {
      zh: '高空不同海拔的風速與風向可能相差數十公里；跨洋遷徙雀鳥會爬升試探數公里高空並鎖定「順風層」飛行，就算路途遠一點也要借整股免費大氣推力翻倍航速。在立體多層的場域裡，挑對層級往往比埋頭加踩油門划算十倍。',
      en: 'Upper winds differ wildly across elevations, so migrating songbirds climb purposefully until sampling favorable tailwind bands aloft—even detouring upward to ride free speed across seas. Picking the right altitude crushes flooring the throttle inside headwinds.'
    },
    note: {
      zh: '雷達生態學（aeroecology）證實夜間遷徙鳥潮高度常精準貼合當晚風力向量最佳的薄層。',
      en: 'Weather-radar tracks reveal dense nightly bird streams packing precisely inside peak tailwind sheets.'
    },
    query: 'migratory bird tailwind altitude selection aeroecology radar'
  },

  // === Collective Intelligence (expanded) (+110) ===
  {
    id: 'boids-three-local-rules',
    title: { zh: '鳥群魚群極簡三規則湧現', en: 'Boids Three-Rule Flocking' },
    sci: 'Separation · Alignment · Cohesion',
    field: { zh: '湧現模擬', en: 'Emergent Simulation' },
    tag: 'collective',
    body: {
      zh: '不需要總指揮也不需要全域座標，電腦裡只需給每個虛擬個體寫進「避免撞鄰居、對齊鄰居方向、靠向鄰居中心」三條極簡法則，瞬間就會長出栩栩如生的鳥群與魚群轉向。簡單局部約束足以催生優雅宏觀秩序。',
      en: 'Craig Reynolds’ 1986 Boids simulation produces eerily lifelike flocking from three tiny local nudges: avoid crowding, match neighbors’ heading, and steer toward their center. Minimal local constraints conjure rich global choreography.'
    },
    note: {
      zh: '後續動物學研究補上拓撲鄰居數（約七隻）與視覺視野盲區修正，使模擬更貼近真實椋鳥與魚群。',
      en: 'Subsequent field studies refine pure metric radius with topological neighbor counts and field-of-view limits.'
    },
    query: 'Boids Craig Reynolds 1986 separation alignment cohesion'
  },
  {
    id: 'honeybee-swarm-heater-ball',
    title: { zh: '日本蜜蜂團球熱殺虎頭蜂', en: 'Japanese Honeybee Thermal Ball' },
    sci: 'Apis cerana japonica · 47°C',
    field: { zh: '群體防禦', en: 'Collective Defense' },
    tag: 'collective',
    body: {
      zh: '單隻工蜂無法刺穿大虎頭蜂硬殼，但數百隻日本蜜蜂會一擁而上將偵察蜂緊裹成密實蜂球並劇烈振動胸肌，將核心溫度精準推至 46–47°C 與高二氧化碳狀態把敵人悶熱致死，自己卻耐受到 48–50°C 安全脫身。把微弱個體功率疊加成精準溫差武器。',
      en: 'Outmatched individually, hundreds of Japanese honeybees smother giant hornet scouts in a living ball, vibrating wing muscles to hit ~47°C and high CO₂—just fatal to the hornet yet safely beneath the bees’ ~49°C limit. Tight teamwork exploits narrow thermal margins.'
    },
    note: {
      zh: 'Ono et al., Nature (1995) 實測證實僅約兩度溫差便成了這套集體防禦絕技的生死分界。',
      en: 'Ono et al., Nature (1995) documented exact lethal temperature margins dividing bees and hornets.'
    },
    query: 'Japanese honeybee heat ball Vespa mandarinia Ono 1995 Nature'
  },
  {
    id: 'honeybee-democratic-stop-crosscheck',
    title: { zh: '蜜蜂分蜂反對票壓制派系僵局', en: 'Bee Cross-Inhibition Deadlock Break' },
    sci: 'Apis mellifera · Stop signal',
    field: { zh: '群體決策', en: 'Collective Decision' },
    tag: 'collective',
    body: {
      zh: '如果兩組偵察蜂找到品質幾乎一樣好的兩個新樹洞，彼此會靠頭撞停止訊號互相減票，反而更快打破 50/50 僵局收斂到單一勝出選擇，不致讓蜂群分裂兩半挨凍而亡。適度交叉抑制能迅速清場避免無限猶豫。',
      en: 'When two equally nice tree cavities split a honeybee swarm, scouts advocating each site deliver vibratory stop signals against rival advocates, breaking deadlocks swiftly so the colony never splits in half. Cross-inhibition prevents analysis paralysis.'
    },
    note: {
      zh: 'Seeley et al., Science (2012) 將此機制與靈長類大腦皮質做二選一決策的相互抑制神經迴路相提並論。',
      en: 'Seeley et al., Science (2012) compared cross-inhibitory bee swarms straight to cortical decision circuits.'
    },
    query: 'honeybee cross inhibition stop signal deadlock Seeley 2012 Science'
  },
  {
    id: 'ant-collective-carrying-steer',
    title: { zh: '長角狂蟻抬重物採單一引導者', en: 'Crazy-Ant Cooperative Load Steering' },
    sci: 'Paratrechina longicornis',
    field: { zh: '集體搬運', en: 'Cooperative Transport' },
    tag: 'collective',
    body: {
      zh: '數十隻長角狂蟻齊力抬起一隻巨大蟋蟀穿越雜物時，不會靠民主表決吵成一團，而是暫時順從剛偵察過周圍地形的「最新知情個體」猛拉一側改道，幾秒後再交棒下一位探路者。集體發力搭配流動單點微調，效率遠超僵化開會。',
      en: 'Dozens of crazy ants hauling a giant cricket steer past obstacles by yielding steering control temporarily to any newly arriving ant carrying fresh route information. Pool brute force widely, but let fresh local insight steer the wheel briefly.'
    },
    note: {
      zh: 'Gelblum et al., Nature Communications (2015) 實測證實新加入知情者擁有短暫幾秒鐘引導權即足以破解 U 型陷阱。',
      en: 'Gelblum et al. (2015) revealed brief alternating steering leadership escapes dead-end traps smoothly.'
    },
    query: 'Paratrechina longicornis cooperative transport Gelblum 2015'
  },
  {
    id: 'ant-raft-flood-weaving',
    title: { zh: '紅火蟻遇洪抱團織成防水浮筏', en: 'Fire Ant Waterproof Flood Rafts' },
    sci: 'Solenopsis invicta',
    field: { zh: '動態自組', en: 'Self-Assembly' },
    tag: 'collective',
    body: {
      zh: '洪水淹沒巢穴數分鐘內，數十萬隻紅火蟻用下顎與足爪彼此扣鎖成一張能漂浮數週的活體排筏：底層工蟻被壓入水下時靠體表細毛困住微氣膜保持呼吸，並與上層同伴緩慢輪替。團結的疏水微結構讓散沙瞬間變救生艇。',
      en: 'During flash floods, fire ants link legs and jaws within minutes into buoyant woven mats that float for weeks, trapping breathable air pockets inside hydrophobic hairs around submerged workers. Cooperative tessellation turns tiny individuals into waterproof hulls.'
    },
    note: {
      zh: 'Mlot et al., PNAS (2011) 量測活體蟻筏具有黏彈性與自癒特性，撕開後能瞬間再編織癒合。',
      en: 'Mlot et al., PNAS (2011) quantified self-healing viscoelastic mechanics across floating fire-ant rafts.'
    },
    query: 'fire ant floating raft hydrophobic air film Mlot 2011 PNAS'
  },
  {
    id: 'ant-bivouac-living-shelter',
    title: { zh: '行軍蟻用自身軀體搭動態露營塔', en: 'Army Ant Living Bivouac' },
    sci: 'Eciton burchellii · Thermoregulated',
    field: { zh: '活體建築', en: 'Living Architecture' },
    tag: 'collective',
    body: {
      zh: '遊牧行軍蟻不挖固定巢穴，每晚在倒木下互鉤肢體堆起一公尺寬的「活體帳篷」把蟻后與幼蟲護在中央，並靠天氣變冷縮緊、變熱打開通風道即時恆溫。沒有牆壁也能用模組化參與者即時拼出溫控避難所。',
      en: 'Nomadic army ants hook legs into meter-wide living bivouac nests sheltering queen and brood every night, opening or sealing air channels as temperatures swing. Flexible participants become both bricks and smart HVAC.'
    },
    note: {
      zh: '這座臨時活體基地能在數小時內徹底解散遷移，使行軍蟻得以橫掃森林不同獵場而不耗盡單區。',
      en: 'Entire living fortresses disassemble in minutes to march onto fresh foraging territory.'
    },
    query: 'army ant living bivouac nest thermoregulation architecture'
  },
  {
    id: 'termite-stigmergy-arch-build',
    title: { zh: '白蟻靠沾費洛蒙泥球無圖建拱門', en: 'Termite Stigmergic Arch Building' },
    sci: 'Macrotermes · Mud pellets',
    field: { zh: '間接協作', en: 'Stigmergic Design' },
    tag: 'collective',
    body: {
      zh: '白蟻築拱從沒繪製工程圖：先隨意吐出含氣味的濕泥球，聞到氣味濃處便傾向繼續往上堆高成兩根土柱，當兩柱近到氣味場彼此拉偏時就順勢朝彼此彎折合攏成拱門。把進度狀態寫回實體作品本身，就能協調數百萬盲目工人。',
      en: 'Blind termites erect sweeping arches without plans: pellets carry attractive pheromones that pull piling upward into twin pillars until nearby scent fields bend both tips inward to kiss into an arch. Let the artifact itself broadcast what comes next.'
    },
    note: {
      zh: '法國生物學家 Pierre-Paul Grassé (1959) 觀察白蟻築巢首度提出影響深遠的「痕跡協同」（Stigmergy）概念。',
      en: 'Pierre-Paul Grassé (1959) coined stigmergy directly from studying termite mound construction.'
    },
    query: 'termite arch building stigmergy Grasse 1959 pheromone pellets'
  },
  {
    id: 'weaver-ant-leaf-chain-stitch',
    title: { zh: '織葉蟻拉鏈牽葉用幼蟲絲線縫巢', en: 'Weaver Ant Chain-Stitching' },
    sci: 'Oecophylla smaragdina',
    field: { zh: '協作施工', en: 'Cooperative Assembly' },
    tag: 'collective',
    body: {
      zh: '織葉蟻群會彼此咬住腰部拉成懸空活體鏈條把兩片距離甚遠的樹葉用力拽合，另組隊伍則輕捧會吐絲的幼蟲來回像縫紉機般黏死葉緣。將高力量牽拉隊與精密膠合隊並行串接，即可憑微小個體築起大屋。',
      en: 'Weaver ants chain body-to-body across wide canopy gaps to haul tough leaves together while nestmates squeeze silk-spinning larvae along seams like living glue guns. Splitting pulling and sealing scales small bodies into treetop engineering.'
    },
    note: {
      zh: '成蟲吐不出絲，幼蟲把原本用來結繭的絲腺轉借給整個群體蓋防雨空中堡壘。',
      en: 'Silk sacrificed from individual pupation cocoons becomes communal housing material for thousands.'
    },
    query: 'weaver ant Oecophylla living chain leaf nest larval silk'
  },
  {
    id: 'ant-division-task-threshold',
    title: { zh: '蟻群動態反應門檻自動補位分工', en: 'Ant Response-Threshold Division' },
    sci: 'Threshold heterogeneity',
    field: { zh: '分散排班', en: 'Task Allocation' },
    tag: 'collective',
    body: {
      zh: '螞蟻社會沒有人事部長排班，只是每隻個體對「幼蟲餓叫、垃圾堆積、巢牆破損」的敏感門檻各不相同；某項需求一旦堆高越過最敏感者的忍耐線，牠就立刻出手清理降低需求，若持續缺人則會自動驚動次敏感者支援。',
      en: 'No ant HR department writes rosters: workers vary in trigger thresholds for hunger, debris, or breaches. Rising backlog first mobilizes eager specialists; only worsening emergencies spill over to higher-threshold backups.'
    },
    note: {
      zh: 'Bonabeau et al. (1996) 以反應門檻數學模型證明僅靠個體異質敏感度就能維持平滑的勞動自動平衡。',
      en: 'Formalized by Bonabeau et al. (1996), explaining smooth self-correcting labor pools without managers.'
    },
    query: 'ant response threshold model task allocation Bonabeau 1996'
  },
  {
    id: 'honeybee-age-polyethism-pipeline',
    title: { zh: '蜜蜂依日齡由內而外平滑輪調', en: 'Honeybee Age-Based Pipeline' },
    sci: 'Temporal polyethism',
    field: { zh: '風險分層', en: 'Risk-Tiered Rotation' },
    tag: 'collective',
    body: {
      zh: '年輕工蜂先待在最安全的巢心清理育兒與造蠟，隨著年齡漸長才逐步外調至守衛巢口與高風險外出採蜜。把易損且尚具剩餘價值的資源留內圈、把折舊最接近尾聲的個體排最前線，能最大化群體總壽命產能。',
      en: 'Young honeybees take safe indoor jobs—cleaning and nursing—graduating outward to guarding and dangerous foraging only later in life. Placing fresh assets safely inside and veteran labor at high-attrition rims maximizes lifetime output.'
    },
    note: {
      zh: '更妙的是若外出採蜜蜂意外折損暴增，年輕蜂會提前切換角色補缺，展現高度雙向彈性。',
      en: 'If field losses spike, juvenile hormones accelerate nurses into foraging early—and older bees can even reverse back.'
    },
    query: 'honeybee temporal polyethism age division juvenile hormone'
  },
  {
    id: 'bacteriophage-collective-kill-lysis',
    title: { zh: '細菌抗衡噬菌體的群體自殺防線', en: 'Bacterial Abortive Infection Defense' },
    sci: 'Abi · Altruistic cell death',
    field: { zh: '群體衛生', en: 'Colony Immunity' },
    tag: 'collective',
    body: {
      zh: '當單顆細菌偵測到噬菌體入侵已無力回天時，部分菌株會主動啟動自我毀滅程序，連同體內尚在複製中的病毒一併銷毀以保住周圍基因相同的同袍菌群。犧牲單一失陷節點阻斷橫向感染，是群落級別的斷尾止血。',
      en: 'When infected beyond rescue by a phage, some bacteria trigger programmed self-destruction before viral particles mature, halting contagion across clonal kin. Sacrificing one compromised node saves the surrounding cluster.'
    },
    note: {
      zh: '此「中止性感染」（abortive infection）只在高度親緣聚居且傳播極快的生物膜環境中具演化優勢。',
      en: 'Evolutionarily favored inside tight clonal biofilms where neighbors carry identical copies of the defense gene.'
    },
    query: 'bacterial abortive infection altruistic suicide phage defense'
  },
  {
    id: 'bacterial-biofilm-metabolic-osc',
    title: { zh: '細菌生物膜邊緣與核心交替進食', en: 'Biofilm Metabolic Time-Sharing' },
    sci: 'Bacillus subtilis · K+ waves',
    field: { zh: '資源排程', en: 'Resource Sharing' },
    tag: 'collective',
    body: {
      zh: '龐大細菌生物膜的外層若貪心吃光所有麩胺酸，內層會餓死並害外層失去防禦；枯草桿菌於是靠鉀離子電位波定期同步叫停外層生長，讓養分順勢滲入中心輪流吃飽。群體透過週期暫停強勢前緣，守住整體根基穩定。',
      en: 'Hungry outer edges of bacterial biofilms could starve protected cores to death, so Bacillus subtilis fires potassium electrical waves that periodically pause outer growth so food diffuses inward. Taking turns keeps core backups alive.'
    },
    note: {
      zh: 'Liu et al., Nature (2015) 與 Prindle et al., Nature (2015) 揭露此跨細菌類神經電位脈衝協調機制。',
      en: 'Liu et al. & Prindle et al., Nature (2015) documented electrical potassium oscillations inside biofilms.'
    },
    query: 'Bacillus subtilis biofilm potassium wave Liu Prindle 2015 Nature'
  },
  {
    id: 'penguin-huddle-random-packing',
    title: { zh: '帝王企鵝擁擠緊密自發退火排列', en: 'Penguin Huddle Annealing Fluidity' },
    sci: 'Jamming vs unjamming',
    field: { zh: '群體物理', en: 'Collective Physics' },
    tag: 'collective',
    body: {
      zh: '受凍企鵝團若硬擠鎖死便會造成外圈凍僵、內圈過熱缺氧；透過每隔幾十秒的小幅踏步解鎖，整個群體呈現宛如過熱液體或振動沙堆般的「臨界流態」，既有高密度保溫又不致死鎖失衡。',
      en: 'If freezing penguins froze rigid, outer birds would perish while centers suffocate; tiny synchronized steps periodically unjam the crowd so it behaves like gently fluid glass, balancing tight insulation with fair circulation.'
    },
    note: {
      zh: '物理學家發現此微震盪臨界態極像顆粒物理的「塞住—解塞」（jamming transition）相變調控。',
      en: 'Gerum et al. (2013) modeled huddle wave propagation straight from minimal attraction-and-shove physics.'
    },
    query: 'emperor penguin huddle jamming wave dynamics Gerum 2013'
  },
  {
    id: 'sheep-herd-self-driven-motion',
    title: { zh: '綿羊逃生與擠門自發形成半圓拱', en: 'Sheep Bottleneck Arch Jamming' },
    sci: 'Granular clogging physics',
    field: { zh: '擁塞物理', en: 'Crowd Physics' },
    tag: 'collective',
    body: {
      zh: '群羊穿過窄門遇驚嚇加速推進時，不但沒有變快，反而像穀倉漏斗裡的沙粒般在門框前卡出壓力拱橋引發嚴重「快即是慢」效應。高急迫壓力下唯有加入適度分散障礙柱或降低速度，才能疏通瓶頸總流量。',
      en: 'Panicked sheep rushing a narrow gate jam into rigid arches just like sand grains clogging a silo—moving faster slows everyone down. Under extreme bottleneck pressure, spacing barriers or slower pacing beats raw haste.'
    },
    note: {
      zh: 'Helbing 等人在人類疏散模擬與動物群實驗中多次驗證門前放根偏心柱子反而能打破壓力拱加速通過。',
      en: 'Known in crowd physics as the faster-is-slower effect; off-center baffles can unexpectedly speed exits.'
    },
    query: 'faster is slower sheep bottleneck jamming Zuriguel Helbing'
  },
  {
    id: 'musk-ox-defensive-circle',
    title: { zh: '麝牛面臨狼群擺出銳角外向圓陣', en: 'Musk Ox Defensive Ring' },
    sci: 'Ovibos moschatus',
    field: { zh: '防禦陣型', en: 'Defensive Formation' },
    tag: 'collective',
    body: {
      zh: '在毫無樹林掩護的極地苔原上遭遇狼群圍剿，麝牛不分散狂奔（那只會讓幼弱被逐一挑殺），而迅速背對背圍成圓陣把幼牛藏在圓心、銳利牛角與厚額骨一律朝外。把散兵游勇重組成無背面的封閉殼體就能壓倒掠食者算計。',
      en: 'On open Arctic tundra, musk oxen resist wolf packs not by fleeing apart—which exposes stragglers—but by backing into a horned ring shielding calves inside. Eliminating soft exposed flanks neutralizes ambush hunting.'
    },
    note: {
      zh: '但這套對付狼群的完美圓陣遇見人類遠距火器卻反而成為毫無還手力的固定標靶。',
      en: 'A lesson in context shifts: an unbeatable ring against wolves became catastrophic vulnerability against rifles.'
    },
    query: 'musk ox defensive circle wolves tundra cooperative defense'
  },
  {
    id: 'elephant-matriarch-memory-bank',
    title: { zh: '象群仰賴老母象長期記憶跨旱災', en: 'Elephant Matriarch Archive' },
    sci: 'Loxodonta · Social memory',
    field: { zh: '分散記憶', en: 'Distributed Memory' },
    tag: 'collective',
    body: {
      zh: '數十年才爆發一次的毀滅性大旱中，年輕母象毫無線索，但經歷過上次災難的年邁女族長仍記得百公里外隱密乾河床滲水源，帶領整群奇蹟存活。保留少數高齡「冷門長尾經驗節點」，是應對黑天鵝災難的廉價保險。',
      en: 'When rare decades-apart droughts strike, surviving herds often follow elderly matriarchs who still recall distant hidden waterholes from childhood. Retaining low-turnover veteran memory pays off richly during rare tail events.'
    },
    note: {
      zh: 'McComb et al., Science (2001) 與後續乾旱追蹤證實高齡女族長直接提升全象群的繁殖與存活率。',
      en: 'McComb et al. (2001) also showed older matriarchs identify rival unfamiliar calls far more accurately.'
    },
    query: 'elephant matriarch social memory drought survival McComb 2001'
  },
  {
    id: 'orca-menopause-grandmother-effect',
    title: { zh: '虎鯨雌性停經轉職專任生態領袖', en: 'Orca Post-Reproductive Leadership' },
    sci: 'Orcinus orca · Grandmother effect',
    field: { zh: '世代知識', en: 'Intergenerational Value' },
    tag: 'collective',
    body: {
      zh: '自然界只有極少數哺乳類（人類、虎鯨、短肢領航鯨等）存在漫長更年期；停經後的年長雌虎鯨不再耗能生育競爭資源，反而憑數十年記憶帶隊在鮭魚荒年尋獲罕見魚場大幅拉高兒孫存活率。適時從第一線產出退位轉任情報領航，創造的群體價值反而更高。',
      en: 'Orcas are among the rare mammals with long post-reproductive lifespans: older females stop breeding and shift to leading starved pods toward scarce salmon grounds, lifting kin survival sharply. Stepping back from production unlocks wisdom-scale leverage.'
    },
    note: {
      zh: 'Brent et al., Current Biology (2015) 分析數十年太平洋虎鯨族譜證實老祖母在鮭魚匱乏年扮演決定性領航者。',
      en: 'Brent et al. (2015) showed post-reproductive females lead hunts most prominently during lean salmon years.'
    },
    query: 'killer whale menopause grandmother leadership Brent 2015'
  },
  {
    id: 'african-wild-dog-sneeze-vote',
    title: { zh: '非洲野犬靠打噴嚏進行起獵表決', en: 'Wild Dog Sneeze Quorum Vote' },
    sci: 'Lycaon pictus',
    field: { zh: '群體投票', en: 'Quorum Voting' },
    tag: 'collective',
    body: {
      zh: '群居非洲野犬集結準備出發打獵時，成員以一連串清脆「打噴嚏聲」當作投票訊號；若由高階領袖起頭只需少數附和即可成行，由低階發起則須更大多數噴嚏越過門檻。加權動態法定人數能同時顧及權威效率與共識安全。',
      en: 'Before rallying a hunt, African wild dogs vote audibly with sharp snort-sneezes: dominant starters need only a few seconds to depart, whereas lower-ranked hopefuls need broad backing to hit quorum. Weighted thresholds blend speed with broad buy-in.'
    },
    note: {
      zh: 'Walker et al., Proc. R. Soc. B (2017) 記錄到噴嚏數越高，群體起身出發打獵的機率幾乎呈階梯跳升。',
      en: 'Walker et al. (2017) mapped how dominance status lowers the sneeze count required for departure.'
    },
    query: 'African wild dog sneeze voting quorum Walker 2017'
  },
  {
    id: 'baboon-shared-majority-direction',
    title: { zh: '狒狒行進方向靠多數共識非獨裁', en: 'Baboon Democratic Movement Votes' },
    sci: 'Papio anubis · Majority rule',
    field: { zh: '共識演算法', en: 'Consensus Algorithm' },
    tag: 'collective',
    body: {
      zh: '過去以為狒狒群體總聽從最強壯的阿爾法雄猴指使方向，但 GPS 衛星項圈全群追蹤揭露：遇到路線分歧時，狒狒幾乎完全追隨多數個體移動方向，即使領袖想硬往另一邊走也被多數票拉回。分散式投票往往比迷信強人更能避免單點誤判。',
      en: 'GPS collars across an entire wild baboon troop (Strandburg-Peshkin et al., Science 2015) overturned alpha-tyrant lore: when paths fork, the majority’s tilt wins regardless of rank. Collective compromises keep whole groups aligned accurately.'
    },
    note: {
      zh: '若兩派勢力角度差異不大則折衷取中間值；差異過大時才會隨機決選倒向其一防止隊伍扯裂。',
      en: 'Small angular splits yield averaging; wide forks trigger clean random tie-breaks so troops never fracture.'
    },
    query: 'baboon GPS democratic consensus movement Strandburg-Peshkin 2015'
  },
  {
    id: 'bison-herd-voting-compass',
    title: { zh: '草原野牛起身前先用體態朝向投票', en: 'Red Deer & Bison Posture Voting' },
    sci: 'Pre-departure orientation',
    field: { zh: '低訊號投票', en: 'Silent Voting' },
    tag: 'collective',
    body: {
      zh: '多數草原蹄類動物群體在動身遷徙前，歇息中的成員會陸續起身並把頭部轉向自己偏好的去向；等朝某方向的比例跨過臨界門檻，整群才會同時開拔。連言語與複雜計算都免了，姿勢本身就能承載清晰意向表決。',
      en: 'Before shifting pastures, resting bison and red deer stand and align their noses toward preferred bearings; once enough bodies point the same way, everyone moves together. Body orientation doubles as zero-bandwidth silent polling.'
    },
    note: {
      zh: 'Conradt & Roper (2003) 數學證明此民主共享決策幾乎永遠優於由單一領袖專斷的群體長期平均成本。',
      en: 'Conradt & Roper, Nature (2003) proved shared consensus slashes extreme error costs versus despotic leaders.'
    },
    query: 'shared consensus decision making animal groups Conradt Roper 2003'
  },
  {
    id: 'pigeon-hierarchy-leader-lag',
    title: { zh: '鴿群飛行兼具階梯領導與即時微調', en: 'Pigeon Hierarchical Follow-Lag' },
    sci: 'Columba livia · Directed graph',
    field: { zh: '分層追蹤', en: 'Layered Following' },
    tag: 'collective',
    body: {
      zh: 'GPS 精準量測顯示信鴿群並非完全平坦無序，也非一人發號施令，而是排成微幅遞延的「多層級有向跟隨網」：前方略具經驗的領航者決定大方向，後方個體在百毫秒延遲內順滑跟隨修正。適度階層化能消除平權圓環的震盪猶豫。',
      en: 'Millimeter-accurate GPS logs show homing pigeon flocks wire into flexible hierarchies with millisecond reaction lags rather than flat peer ties or lone dictators. Light layered authority cuts aimless wobble while tolerating lost leaders.'
    },
    note: {
      zh: 'Nagy et al., Nature (2010) 揭示鴿群的飛行領導順位高度穩定，甚至能從左眼側優先觀察鄰鳥中預測。',
      en: 'Nagy et al., Nature (2010) mapped directed delay graphs inside wild pigeon flocks.'
    },
    query: 'homing pigeon flock hierarchy Nagy 2010 Nature'
  },
  {
    id: 'midge-swarm-metric-sound-lock',
    title: { zh: '蚊蚋群舞不撞且靠嗡聲維持邊界', en: 'Midge Swarm Acoustic Cohesion' },
    sci: 'Chironomus · Virtual spring net',
    field: { zh: '聲學群聚', en: 'Acoustic Swarming' },
    tag: 'collective',
    body: {
      zh: '黃昏水邊飄浮的成千上萬隻搖蚊群看起來雜亂無章，其實整群表現得宛如具備表面張力與彈性模量的穩定「雲團」：牠們透過聽覺監測鄰近嗡嗡聲向群心拉回，即使強風吹扯也不輕易四分五裂。無視覺幾何座標時，音量強度梯度就是最好錨點。',
      en: 'Hovering midge clouds stay remarkably cohesive even in gusty wind, drifting like elastic bubbles rather than scattering. Tracking neighbor buzz gradients replaces vision with simple acoustic tether forces.'
    },
    note: {
      zh: 'Ouellette 等物理學家發現蚊蚋群不像鳥群對齊飛行方向，卻具有強勁的「位置束縛」物理凝聚特徵。',
      en: 'Swarms mimic weakly bound gases without global velocity alignment—cohesion without rigid formation.'
    },
    query: 'midge swarm collective behavior statistical physics Ouellette'
  },
  {
    id: 'fiddler-crab-wave-synchrony',
    title: { zh: '招潮蟹雄蟹群起揮螯借波搶視線', en: 'Fiddler Crab Synchronous Waving' },
    sci: 'Uca mjoebergi · Leading flash',
    field: { zh: '訊號競爭', en: 'Signal Synchrony' },
    tag: 'collective',
    body: {
      zh: '數十隻雄招潮蟹聚集泥灘揮舞巨大彩螯求偶，雌蟹偏愛目光落向「稍微搶先半拍」的那一隻，造成整片灘地像人浪一樣輪流爆發高度同步的波狀齊揮。同步現象未必都是合作利他，有時純粹是同儕彼此搶快競爭湧現的副產物。',
      en: 'Male fiddler crabs wave oversized claws synchronously across mudflats—not out of teamwork, but because females favor males leading a flash by a split second, triggering competitive wave cascades. Apparent harmony often hides pure individual rivalry.'
    },
    note: {
      zh: 'Backwell et al. (1998) 與同步螢火蟲不同案例提醒：同樣「齊閃齊揮」的宏觀韻律，背後演化動機可能南轅北轍。',
      en: 'Contrasts instructive cooperative models with rivalrous “precedence effect” synchrony (Backwell et al. 1998).'
    },
    query: 'fiddler crab synchronous claw waving competition Backwell'
  },
  {
    id: 'crow-funeral-threat-learning',
    title: { zh: '烏鴉聚悼同伴其實在集體更新危險地圖', en: 'Corvid Mobbing Threat Broadcast' },
    sci: 'Corvus brachyrhynchos',
    field: { zh: '社會學習', en: 'Social Learning' },
    tag: 'collective',
    body: {
      zh: '烏鴉群聚集在同伴屍體旁吵雜鳴叫並非純粹哀悼，而是藉「群聚示警」迅速教導所有在場鄰居與幼鳥記住該危險地點與特定人類面孔特徵，甚至能跨世代口耳相傳數年。高成本警報聚會能低失誤把一次血淚換成全網免疫。',
      en: 'Gatherings around dead crows double as community intelligence briefings: birds learn dangerous locations and memorize specific threatening faces, passing warnings even to juveniles who never saw the event. Turn one fatal accident into durable herd memory.'
    },
    note: {
      zh: 'Marzluff et al. (2010) 著名的面具實驗證明被捕獲過的區域，數年後戴同張面具的路人仍會遭未曾見過當事鳥的後代圍剿。',
      en: 'Mask experiments (Marzluff et al. 2010) tracked learned face recognition passing across generations.'
    },
    query: 'American crow face recognition social learning Marzluff mask'
  },
  {
    id: 'bird-mobbing-predator-exposure',
    title: { zh: '小鳥集體騷擾猛禽消弭伏擊紅利', en: 'Songbird Mobbing Transparency' },
    sci: 'Antipredator mobbing',
    field: { zh: '資訊公開', en: 'Forced Transparency' },
    tag: 'collective',
    body: {
      zh: '一旦貓頭鷹或蛇被單隻小鳥發現，附近各種鳥類會暫停敵意齊聚高聲呱叫騷擾，逼迫原本仰賴隱蔽偷襲的掠食者不得不移駕他處。對於擅長暗算的威脅，把牠的座標公開廣播給全區就是最廉價的驅逐令。',
      en: 'When a lone bird spots a camouflaged owl or snake, neighboring species converge to shriek and harass it until the ambusher surrenders stealth and moves elsewhere. Exposing a threat’s position destroys its entire advantage.'
    },
    note: {
      zh: '跨物種集體圍剿同時也充當幼鳥免費安全教科書，認識究竟誰是真正威脅。',
      en: 'Doubles as low-risk predator identification training for inexperienced juveniles watching safely from branches.'
    },
    query: 'bird mobbing behavior owl snake predator deterrence cross species'
  },
  {
    id: 'pelican-horseshoe-herd-scoop',
    title: { zh: '白鵜鶘馬蹄隊形齊頭趕魚入淺袋', en: 'Pelican Horseshoe Fish Drive' },
    sci: 'Pelecanus onocrotalus',
    field: { zh: '同步包抄', en: 'Synchronized Herding' },
    tag: 'collective',
    body: {
      zh: '大白鵜鶘並不各自分散亂扎魚，而是自動排成寬闊馬蹄陣列一起拍水向前推進，把魚群逼進淺灘死角後再整排同時把頭埋入水底齊撈。單兵隨機狩獵不如同步推進製造局部高密度收割場。',
      en: 'Great white pelicans paddle together in wide horseshoe fronts beating wings to herd panicked fish into shallow cul-de-sacs before plunging bills in unison. Coordinated sweeps build dense harvests out of scattered targets.'
    },
    note: {
      zh: '相較單獨捕食，馬蹄圍捕顯著拉高每隻個體的單次入喉捕魚量與成功率。',
      en: 'Markedly raises capture rates per plunge compared with solo random foraging.'
    },
    query: 'great white pelican cooperative horseshoe fishing coordination'
  },
  {
    id: 'harris-hawk-relay-pack-hunt',
    title: { zh: '栗翅鷹群體接力輪追耗竭野兔', en: 'Harris Hawk Cooperative Hunting' },
    sci: 'Parabuteo unicinctus',
    field: { zh: '角色輪替', en: 'Relay Hunting' },
    tag: 'collective',
    body: {
      zh: '罕見的社會性猛禽栗翅鷹常以三至六隻家族成員分組：部分成員貼地逼趕鑽入仙人掌的野兔出來，高處同伴俯衝攔截輪替消耗獵物體力，最後均分戰利品。即使在高孤獨度的空中猛禽界，分工接力也大幅突破單兵捕獵上限。',
      en: 'Rare among raptors, Harris’s hawks hunt in family teams: some flush jackrabbits from thorny brush while high perches rotate dives until prey tires, sharing the kill afterwards. Team relays unlock prey impossible for lone hunters.'
    },
    note: {
      zh: 'Bednarz, Science (1988) 證實只有在合作獵捕下栗翅鷹捕獲大型野兔的熱量報酬才能穩定超過單飛。',
      en: 'Bednarz, Science (1988) measured net energetic payoffs explaining why sociality evolved in arid scrub.'
    },
    query: 'Harris hawk cooperative pack hunting Bednarz 1988 Science'
  },
  {
    id: 'bee-shimmer-mexican-wave',
    title: { zh: '巨蜜蜂集體舉腹掀起墨西哥人浪嚇敵', en: 'Giant Honeybee Defensive Shimmer' },
    sci: 'Apis dorsata · Mexican wave',
    field: { zh: '視覺波紋', en: 'Visual Wave Defense' },
    tag: 'collective',
    body: {
      zh: '露天掛巢的亞洲巨蜜蜂遇見大型胡蜂盤旋逼近，數百隻工蜂會毫秒級依序掀翹腹部形成快速掃過的銀亮「人浪」，把整座靜止蜂脾瞬間變身為閃爍移動巨獸嚇跑天敵。極簡視覺連鎖波能壓制高成本搏鬥。',
      en: 'Open-nesting giant honeybees repel hovering hornets by flipping abdomens upward in split-second rippling “Mexican waves” across the comb, scrambling predator focus without launching stinging raids. Cascading visual pulses deter attacks cheaply.'
    },
    note: {
      zh: 'Kastberger et al., PLoS ONE (2008) 記錄波浪傳播速遠超單隻蜜蜂飛翔反應，逼使胡蜂保持安全距離不敢俯衝。',
      en: 'Kastberger et al. (2008) filmed shimmering waves repelling hornets consistently beyond safe strike range.'
    },
    query: 'giant honeybee Apis dorsata shimmering Mexican wave Kastberger'
  },
  {
    id: 'locust-visual-avoid-cannibalism',
    title: { zh: '蝗蟲成群竟是被身後同類啃咬推著跑', en: 'Locust March Driven by Bite Risk' },
    sci: 'Locusta / Schistocerca · Protein hunger',
    field: { zh: '反直覺驅動', en: 'Perverse Incentive' },
    tag: 'collective',
    body: {
      zh: '漫天席捲農田的蝗蟲大軍曾被視為高度合作的集體行軍，實驗卻揭示殘酷真相：由於極度缺乏鹽分與蛋白質，前方個體拚命往前衝竟是為了逃避身後飢餓同伴啃咬自己的腹部，同時又追咬更前方的同伴。看似整齊劃一的紀律，有時竟源於互相牽制與逃避壓力。',
      en: 'Marching locust bands look like disciplined armies yet run largely on survival fear: starved for salt and protein, rear locusts bite those ahead—pushing everyone forward to escape becoming lunch while chasing leaders ahead. Neat global order can spring from mutual friction.'
    },
    note: {
      zh: 'Bazazi et al., Current Biology (2008) 遮蔽或麻痺後視感官後，蝗蟲成群同步行軍比例即驟降。',
      en: 'Bazazi et al. (2008) halted collective marching simply by masking visual sensors spotting approaching cannibals.'
    },
    query: 'locust marching cannibalism salt protein Bazazi 2008'
  },
  {
    id: 'fish-school-decision-speed-accuracy',
    title: { zh: '魚群越大越能同時又快又準避敵', en: 'School Size Speed–Accuracy Lift' },
    sci: 'Pooled noisy sensors',
    field: { zh: '雜訊平均', en: 'Noise Averaging' },
    tag: 'collective',
    body: {
      zh: '單條小魚面對模擬掠食者很容易把晃動水草誤認成敵人或反應慢半拍；集結成大群後，每隻的微弱隨機錯誤互相抵消，真實威脅訊號反而相加放大，同時突破「速度」與「準確度」雙重瓶頸。',
      en: 'Alone, a small fish misreads drifting weeds as threats or reacts sluggishly; in large schools, random personal errors cancel out while real looming shadows reinforce, escaping the classic speed-accuracy trade-off. Crowds filter noisy individual sensors cleanly.'
    },
    note: {
      zh: 'Ward et al., PNAS (2011) 實測證實三棘刺魚群體規模從 2 隻擴增至 60 隻時，判斷正確率與決策速度雙雙陡升。',
      en: 'Ward et al. (2011) demonstrated larger stickleback shoals detect true predators both faster and more accurately.'
    },
    query: 'fish school speed accuracy trade-off predator detection Ward 2011'
  },
  {
    id: 'fish-bold-shy-mixed-team',
    title: { zh: '大膽與謹慎混編群體表現勝過純隊', en: 'Personality Diversity in Animal Groups' },
    sci: 'Bold–shy behavioral types',
    field: { zh: '異質互補', en: 'Heterogeneous Teams' },
    tag: 'collective',
    body: {
      zh: '全由魯莽大膽魚組成的魚群常衝進陷阱滅團，全由膽小魚組成的又不敢開拓新糧區餓肚子；自然族群普遍保留個性異質混編，由大膽先鋒探險、謹慎多數評估收斂，平均存活與覓食表現反勝純一精英隊。',
      en: 'All-bold fish groups rush into ambushes while all-shy groups starve waiting; wild shoals retain a mix of temperaments so bold scouts unlock patches while cautious followers filter reckless blunders. Cognitive diversity outperforms uniform clone squads.'
    },
    note: {
      zh: '許多社群動物甚至在單一蜂巢或蟻窩內也透過父系多樣性（多雄交配）刻意拉高行為閾值光譜。',
      en: 'Polyandry in honeybees boosts genetic diversity directly enhancing hive disease resistance and task balance.'
    },
    query: 'animal personality diversity bold shy collective foraging'
  },
  {
    id: 'honeybee-polyandry-temp-stability',
    title: { zh: '蜂后與多雄交配換來巢內穩溫', en: 'Honeybee Genetic Diversity Stability' },
    sci: 'Apis mellifera · Polyandry',
    field: { zh: '多樣穩態', en: 'Diversity Buffering' },
    tag: 'collective',
    body: {
      zh: '蜜蜂育幼室要求維持在極窄的 34–35°C，若全巢姐妹基因過於雷同，往往在同一瞬間全體狂扇降溫又在同一刻全體停手引發溫度震盪；蜂后刻意與十餘隻雄蜂交配引入不同感溫閾值，讓回應平順如精密 PID 控溫器。',
      en: 'Honeybee brood needs rock-steady ~34.5°C; if genetically identical sisters shared one heat threshold, every bee would fan or pause simultaneously and thrash temperature wildly. Diverse paternal thresholds smooth control like staggered PID bands.'
    },
    note: {
      zh: 'Jones et al., Science (2004) 透過單雄與多雄授精對比蜂群實驗，證實高遺傳多樣性直接將巢溫震盪幅度壓低逾半。',
      en: 'Jones et al., Science (2004) proved multi-father hives hold markedly tighter brood temperatures under swings.'
    },
    query: 'honeybee polyandry thermoregulation stability Jones 2004 Science'
  },
  {
    id: 'slime-mold-voting-compromise',
    title: { zh: '多頭絨泡菌同時權衡多維營養配方', en: 'Slime Mold Nutritional Balancing' },
    sci: 'Physarum · 2:1 protein-to-carb',
    field: { zh: '多目標平衡', en: 'Multi-Objective Balance' },
    tag: 'collective',
    body: {
      zh: '沒有舌頭也沒有腸胃的單細胞黏菌，在擺滿不同比例蛋白質與碳水化合物的培養皿裡，竟然能透過管網同時接觸多個來源精準拼出 2:1 最適營養配方。分散式同步取樣讓極簡系統輕鬆解出多維線性配比問題。',
      en: 'Facing dishes loaded with unequal ratios of protein and carbs, brainless Physarum stretches branches simultaneously across multiple blocks to harvest an exact 2:1 nutrient target. Parallel local intake balances multi-factor constraints naturally.'
    },
    note: {
      zh: 'Dussutour et al., PNAS (2010) 驗證此無腦最佳化營養調控能力媲美蝗蟲與哺乳類等高等生物。',
      en: 'Dussutour et al., PNAS (2010) matched slime mold dietary targeting directly against insect nutrition geometry.'
    },
    query: 'Physarum nutritional geometry protein carbohydrate Dussutour 2010'
  },
  {
    id: 'starling-wave-escape-shimmer',
    title: { zh: '椋鳥群體「暗波」橫掃嚇退游隼', en: 'Starling Escape Shimmer Waves' },
    sci: 'Sturnus vulgaris · Density wave',
    field: { zh: '防禦傳播', en: 'Wave Propagation' },
    tag: 'collective',
    body: {
      zh: '游隼俯衝切入數萬隻椋鳥群時，受驚個體瞬間收緊間距引發一道如黑墨擴散的高速「密度暗波」遠遠甩開游隼飛行速度，既通知後方預備避讓也干擾掠食者單點鎖定。讓訊息跑得比威脅快十倍，整體就不易崩盤。',
      en: 'As a peregrine falcon dives into dense starling flocks, compressed dark bands ripple away faster than the hawk can fly—alerting distant flanks while scrambling target lock. Information propagating faster than danger saves crowds.'
    },
    note: {
      zh: 'Procaccini et al. (2011) 實測鳥群「壓縮暗波」在遠端尚未看清老鷹前就能提前引導翻轉。',
      en: 'Tracked dark compression pulses act as fast crowd alerts ahead of actual visual attack contact.'
    },
    query: 'starling murmuration dark agitation escape wave Procaccini'
  },
  {
    id: 'harvester-ant-queue-feedback',
    title: { zh: '收穫蟻依同伴歸巢速率決定出動量', en: 'Harvester Ant Return-Rate Pacing' },
    sci: 'Pogonomyrmex barbatus',
    field: { zh: '流量控制', en: 'TCP-Like Control' },
    tag: 'collective',
    body: {
      zh: '沙漠收穫蟻不會盲目傾巢而出曬死荒漠，只有在外出工蟻帶著種子迅速順利歸巢、與洞口待機者頻頻觸角碰面時，新工蟻才會接續放行；一旦外部過熱無人歸來，出勤閥門自動關緊。與網際網路 TCP 擁塞控制驚人神似。',
      en: 'Desert harvester ants dispatch new foragers strictly in proportion to the rate returning workers stream back bearing seeds—auto-throttling down to zero whenever scorching sand slows round trips. Exact biological mirror of TCP ACK-clocked flow control.'
    },
    note: {
      zh: 'Prabhakar et al., PLoS Comput. Biol. (2012) 將這套「歸巢確認驅動發派機制」正式命名為「Anternet」。',
      en: 'Dubbed “Anternet” by Prabhakar & Gordon (2012) for its exact parallel to internet congestion control.'
    },
    query: 'harvester ant foraging TCP Anternet Gordon Prabhakar 2012'
  },
  {
    id: 'chimpanzee-alliance-coalition',
    title: { zh: '黑猩猩弱者結盟制衡強權寡頭', en: 'Chimpanzee Leveling Coalitions' },
    sci: 'Pan troglodytes · Coalition politics',
    field: { zh: '權力制衡', en: 'Balancing Coalitions' },
    tag: 'collective',
    body: {
      zh: '單挑最兇悍的雄黑猩猩未必能坐穩群主寶座；實地觀察常見兩三位次級雄性結合雌性聯盟，透過長期理毛與支援聯手制衡過度霸道的強者。當個體實力懸殊時，跨節點聯防協議就能改寫原本的硬體勝負。',
      en: 'Brawniest male chimps seldom rule purely by muscle: coalitions of lower-ranked allies backed by discerning females regularly unseat abusive bullies. Mutual-defense pacts override raw individual strength ratings.'
    },
    note: {
      zh: '荷蘭靈長類學家 Frans de Waal 經典田野紀錄揭示政治聯盟維護往往比直接打鬥更頻繁且持久。',
      en: 'Documented richly by Frans de Waal’s long-term Arnhem colony studies of political coalition swaps.'
    },
    query: 'chimpanzee coalition politics de Waal alpha balancing'
  },
  {
    id: 'whale-song-cultural-revolution',
    title: { zh: '座頭鯨流行歌跨洋翻新與群體擴散', en: 'Humpback Song Cultural Waves' },
    sci: 'Megaptera · Song turnover',
    field: { zh: '文化傳播', en: 'Cultural Diffusion' },
    tag: 'collective',
    body: {
      zh: '南太平洋各地雄性座頭鯨竟然每隔兩年便同步捨棄舊曲，由西向東集體翻唱由澳洲海岸傳來的一首全新複雜旋律，連邊陲海域也全面更新。非基因的橫向模仿學習能讓群體在單一世代內完成全域協定升級。',
      en: 'Across the South Pacific, male humpbacks periodically scrap old ballads together and adopt a brand-new complex song sweeping eastward from western stocks within two years. Horizontal cultural copying upgrades whole-ocean protocols fast.'
    },
    note: {
      zh: 'Garland et al., Current Biology (2011) 連續十一年錄音追蹤證實這場跨數千公里的「鯨魚流行歌革命」。',
      en: 'Garland et al. (2011) logged decade-long waves of complete song replacement spanning 6,000 km.'
    },
    query: 'humpback whale song cultural revolution Garland 2011'
  },
  {
    id: 'bee-scout-dance-damping',
    title: { zh: '蜜蜂靠重複衰減自動汰換過時情報', en: 'Honeybee Information Decay' },
    sci: 'Waggle repeat evaporation',
    field: { zh: '自動過期', en: 'Auto-Expiring Cache' },
    tag: 'collective',
    body: {
      zh: '花叢盛開時偵察蜂可能連跳幾十次搖擺舞拉人，每過幾趟花蜜變稀便自動遞減舞次直至歸零，絕不會像人類舊公文一樣永遠掛在牆上誤導後人。好的情報快取內建自然衰減 TTL，免除人工清廢料。',
      en: 'Honeybees trim dance repeats steadily as flower patches thin out until recruitment vanishes completely—leaving zero stale billboards misrouting tomorrow’s crew. Built-in TTL decay clears obsolete recommendations automatically.'
    },
    note: {
      zh: '與螞蟻費洛蒙蒸發同樣利用「衰減速度匹配環境變化節拍」的黃金設計法則。',
      en: 'Mirrors pheromone evaporation: tune decay half-life right to how fast resources actually shift.'
    },
    query: 'honeybee waggle dance decay rate patch depletion Seeley'
  },
  {
    id: 'leafcutter-fungus-antibiotic-team',
    title: { zh: '切葉蟻體表養菌製造動態抗生素', en: 'Ant–Actinobacteria Antibiotic Team' },
    sci: 'Pseudonocardia · Escovopsis',
    field: { zh: '協作防禦', en: 'Symbiotic Defense' },
    tag: 'collective',
    body: {
      zh: '單一作物農場最怕毀滅性黴菌；切葉蟻卻把鏈黴菌養在自家胸腹凹槽當作活體藥廠，分泌專一抗生素壓制偷襲真菌圃的寄生黴菌，免於整群斷糧。把專屬防毒引擎綁在維護人員身上就能即時更新抗藥配方。',
      en: 'Monoculture fungus farms risk wiping out to parasitic Escovopsis molds, so leafcutter ants cultivate antibiotic-making Pseudonocardia bacteria right inside body crypts to keep fields clean. Co-evolving living defenses stay ahead of resistance.'
    },
    note: {
      zh: 'Currie et al., Nature (1999) 揭露此橫跨五千萬年演化的蟻—菌—藥三重穩定生態聯盟。',
      en: 'Currie et al. (1999) mapped this multi-kingdom defense triangle operating for ~50 million years.'
    },
    query: 'leafcutter ant Pseudonocardia Escovopsis antibiotic Currie 1999'
  },
  {
    id: 'starling-noisy-neighbor-limit',
    title: { zh: '鳥群維持適度雜訊避免死鎖局部極值', en: 'Optimal Noise in Collective Motion' },
    sci: 'Stochastic alignment drift',
    field: { zh: '雜訊收益', en: 'Beneficial Noise' },
    tag: 'collective',
    body: {
      zh: '理論與實驗皆發現群體模仿鄰居若過度完美（零雜訊），反而容易鎖死在平庸錯誤方向；保留些微隨機偏角干擾，反而幫整群跳脫僵局更敏感捕捉真實新機會。在動態世界，一絲可控雜訊往往是系統靈活的潤滑劑。',
      en: 'Flocks that copy neighbors rigidly with zero error lock easily into dull or flawed paths; modest angular wobble acts like simulated annealing, freeing crowds to pivot cleanly onto fresh opportunities. Tiny noise fuels adaptability.'
    },
    note: {
      zh: 'Vicsek 模型（1995）揭示粒子方向一致性與隨機雜訊強度間存在銳利的有序／無序二級相變臨界點。',
      en: 'Vicsek et al. (1995) mapped sharp order-disorder transitions driven strictly by angular noise intensity.'
    },
    query: 'Vicsek model collective motion noise phase transition 1995'
  },
  {
    id: 'emperor-penguin-nest-queue',
    title: { zh: '阿德利企鵝排隊跳海由群壓探測天敵', en: 'Penguin Sea-Edge Risk Standoff' },
    sci: 'Pygoscelis adeliae · Waiting game',
    field: { zh: '賽局張力', en: 'Coordination Dilemma' },
    tag: 'collective',
    body: {
      zh: '豹斑海豹潛伏在冰緣下時，岸邊數百隻企鵝擠成一團誰也不肯第一個跳水當先鋒，直到擁擠壓力或飢餓越過臨界點把一隻推下去試水溫，安全了其餘才傾巢湧入。即使高度群居物種，群體利益與先鋒成本衝突仍會催生集體僵持。',
      en: 'When leopard seals lurk beneath ice shelves, hundreds of penguins crowd the ledge stalling until impatience or jostling drops one involuntary scout in; only if it survives does the flock pour after. First-mover risk stalls groups routinely.'
    },
    note: {
      zh: '提醒我們別把所有群聚行為浪漫化為無私奉獻，許多群體動態其實同時包含自利避險的博弈均衡。',
      en: 'A sober reminder that dense flocks mix safety-in-numbers perks with sharp self-interested free-riding.'
    },
    query: 'penguin ice edge jump leopard seal waiting game risk'
  },
  {
    id: 'ant-bridge-safety-no-fall',
    title: { zh: '火蟻搭橋與隧道依空間窄度自限施工', en: 'Fire Ant Excavation Labor Skew' },
    sci: 'Solenopsis · 30% active diggers',
    field: { zh: '勞力均衡', en: 'Idle-Backup Split' },
    tag: 'collective',
    body: {
      zh: '紅火蟻挖地底通道時如果全部工蟻擠進去只會互相擋死塞車，實驗追蹤竟發現「只有約三成工蟻拼命幹活、七成閒著輪候」！這組看似懶散的冗餘配額反而在窄道塌方或塞車時穩住最高持續吞吐量。',
      en: 'When digging narrow tunnels, cramming every ant in causes paralysis; tracking showed only ~30% of fire ants dig actively while ~70% hang back ready to swap in. Intentional idle slack beats chasing 100% frantic utilization.'
    },
    note: {
      zh: 'Gravish et al., Science (2015) 與 Aguilar et al. (2018) 揭露「少數輪班＋多數待機」避免狹窄瓶頸交通崩潰。',
      en: 'Aguilar et al., Science (2018) proved unequal “lazy majority” splits prevent fatal tunnel clogging.'
    },
    query: 'fire ant tunnel digging 30 percent lazy ants Aguilar 2018 Science'
  },
  {
    id: 'social-wasp-face-recognition',
    title: { zh: '紙黃蜂辨識同伴臉紋建立穩定階序', en: 'Paper Wasp Facial Recognition' },
    sci: 'Polistes fuscatus',
    field: { zh: '身份治理', en: 'Identity Governance' },
    tag: 'collective',
    body: {
      zh: '群居北紙黃蜂雖然只有不到百萬顆神經元的小腦袋，卻能牢記每位同伴臉上的獨特黃黑斑紋並維持穩定社會地位，大幅免除每次見面就重打一架確認老大的耗損。低成本個體身分記憶能把衝突費壓成零。',
      en: 'With tiny insect brains, northern paper wasps memorize distinct yellow-black facial markings of every nestmate, enforcing quiet pecking orders without endlessly re-fighting to prove rank. Persistent IDs slash dispute overhead.'
    },
    note: {
      zh: 'Sheehan & Tibbetts, Science (2011) 實測證實牠們處理同伴臉孔比處理一般圖案快速準確得多。',
      en: 'Sheehan & Tibbetts (2011) discovered specialized facial learning rivaling mammalian visual expertise.'
    },
    query: 'paper wasp Polistes fuscatus facial recognition Sheehan 2011'
  },
  {
    id: 'meerkat-babysitter-sacrifice',
    title: { zh: '狐獴保姆留守減輕外出組負荷', en: 'Meerkat Rotating Nursery Guard' },
    sci: 'Suricata suricatta · Helpers',
    field: { zh: '分工減負', en: 'Role Offloading' },
    tag: 'collective',
    body: {
      zh: '繁殖季節裡狐獴群會留下少數非父母幫手專責在洞口照顧幼崽一整天，好讓其他成體毫無後顧之憂外出高效採集。集中託育雖然讓當班保姆挨一天餓，卻能把全群的總覓食半徑與幼崽存活率推向新高。',
      en: 'During breeding season, one or two helper meerkats stay behind fasting all day to guard pups so the rest of the mob ranges wide unhindered. Centralizing childcare unlocks productivity far beyond every parent splitting shifts solo.'
    },
    note: {
      zh: '通常由親緣較近的年輕成員輪流擔任，符合漢彌頓親緣選擇與長期互助的平衡。',
      en: 'Helpers share shifts across lean and fat days, spreading fasting fatigue evenly across kin.'
    },
    query: 'meerkat babysitter helper cooperative breeding Clutton-Brock'
  },
  {
    id: 'bee-propolis-collective-envelope',
    title: { zh: '蜜蜂採集樹膠塗滿內壁當集體免疫', en: 'Bee Propolis Hive Envelope' },
    sci: 'Apis mellifera · Antimicrobial seal',
    field: { zh: '環境免疫', en: 'External Immunity' },
    tag: 'collective',
    body: {
      zh: '野生蜜蜂總會把整座樹洞內牆塗抹一層厚實樹脂蜂膠（propolis），把原本粗糙易藏菌的木紋封成抗菌防濕殼層，顯著減輕每隻個體體內免疫系統的日常戰損。先加固共同環境邊界，就能卸下個體一半防禦負擔。',
      en: 'Wild honeybees varnish rough tree-hollow walls completely in antimicrobial plant resin (propolis), lowering baseline pathogen pressure so individual bees burn less energy running frantic immune defenses. Harden the shared perimeter first.'
    },
    note: {
      zh: 'Simone-Finstrom & Spivak 等研究發現人工蜂箱過度平滑少塗蜂膠反而使現代養殖蜂較易受疾病侵襲。',
      en: 'Modern smooth wooden hives often curb natural propolis lining, leaving colonies with higher immune strain.'
    },
    query: 'honeybee propolis envelope social immunity Simone-Finstrom Spivak'
  },
  {
    id: 'ant-social-stomach-immunity',
    title: { zh: '螞蟻藉互相舔拭傳遞抗體疫苗效應', en: 'Ant Social Immunization' },
    sci: 'Lasius neglectus · Grooming dose',
    field: { zh: '群體疫苗', en: 'Social Vaccination' },
    tag: 'collective',
    body: {
      zh: '遇見少量黴菌孢子威脅時，健康工蟻會主動舔拭染菌同伴的體表，吞下極微量未致死的滅活病原片段並經口對口分享，刺激全巢提早啟動溫和防禦記憶。受控低劑量試煉能以極低代價換取全體抵抗力。',
      en: 'Exposed to trace fungal spores, garden ants groom contaminated nestmates carefully—picking up sub-lethal hints that gently prime immune resistance across the colony. Controlled low-dose exposure inoculates crowds safely.'
    },
    note: {
      zh: 'Tragust et al., Current Biology (2013) 與 Ugelvig & Cremer (2007) 確認此「社會免疫」（social immunity）機制。',
      en: 'Termed social immunity by Cremer and colleagues across ants, bees, and termites.'
    },
    query: 'ant social immunization grooming spores Cremer Ugelvig'
  },
  {
    id: 'dolphin-sponging-tool-culture',
    title: { zh: '海豚戴海綿護嘴的文化次群體', en: 'Dolphin Sponge-Tool Culture' },
    sci: 'Tursiops · Matrilineal tool use',
    field: { zh: '工具傳承', en: 'Cultural Tool Use' },
    tag: 'collective',
    body: {
      zh: '澳洲鯊魚灣只有少數母系海豚懂得撕下錐形海綿套在吻尖翻攪刺石海底趕魚護皮，這項技巧純靠女兒觀察母親學得，讓牠們解鎖其他同伴避開的富饒淺灘。區域性極簡小工具文化能幫弱勢亞群開闢無競爭藍海。',
      en: 'In Australia’s Shark Bay, certain matrilines tear basket sponges over their snouts like leather gloves to rummage spiky seafloors safely—passing the hack strictly mother-to-daughter. Tiny tool habits open empty niches rivals skip.'
    },
    note: {
      zh: 'Krützen et al., PNAS (2005) 排除基因決定，確認為野生鯨豚中最經典的非基因文化遺傳證據。',
      en: 'Krützen et al. (2005) ruled out genetics, proving cultural transmission of marine tool use.'
    },
    query: 'Shark Bay dolphin sponging cultural transmission Krutzen 2005'
  },
  {
    id: 'bird-flocking-head-dip-vigilance',
    title: { zh: '麻雀結群讓單隻警覺時間砍半多吃', en: 'Many-Eyes Vigilance Effect' },
    sci: 'Pulliam (1973) · Dilution',
    field: { zh: '警戒分攤', en: 'Shared Vigilance' },
    tag: 'collective',
    body: {
      zh: '單隻麻雀低頭啄米每隔兩秒就得抬頭張望防貓；湊成十幾隻群體後，只要輪流總有幾雙眼睛盯住天空，每隻低頭專注覓食的比例立刻翻倍。把監視任務分散給群體，就能讓每個個體多出大段深度產出時間。',
      en: 'A lone sparrow jerks its head constantly watching for hawks; joining a dozen flockmates ensures someone is always scanning, letting each bird double uninterrupted feeding time. Pooling watch duty multiplies everyone’s deep-work window.'
    },
    note: {
      zh: 'H. R. Pulliam (1973) 數學推導此「多眼效應」（many-eyes effect），但學界也提醒群越大越容易引發「搭便車」偷懶。',
      en: 'Pulliam (1973) balanced vigilance gains against dilution benefits and potential sneaky free-riding.'
    },
    query: 'many eyes effect group vigilance Pulliam 1973 foraging'
  },
  {
    id: 'ant-cemetery-pile-sorting',
    title: { zh: '螞蟻不靠幾何公式把屍體堆整齊', en: 'Ant Emergent Cemetery Sorting' },
    sci: 'Pick-and-drop clustering',
    field: { zh: '分散聚類', en: 'Emergent Clustering' },
    tag: 'collective',
    body: {
      zh: '螞蟻把分散在巢內的屍體搬進整齊墳堆其實毫無「中央垃圾場」規劃，每隻只守兩條傻規則：遇見孤零零屍體就撿起來走，遇見一堆同類就放下。只要「聚在一起時更易放手」，混沌很快自動分群。',
      en: 'Ants tidy scattered corpses into neat piles using two tiny rules: pick up lone bodies, drop bodies near bigger clusters. Asymmetric pickup-and-drop probabilities sort chaotic heaps automatically without spatial maps.'
    },
    note: {
      zh: 'Deneubourg et al. (1991) 模擬此法則成為機器人群體分散分揀（swarm clustering）的啟蒙範本。',
      en: 'Inspired decentralized robot-sorting algorithms mapped by Deneubourg et al. (1991).'
    },
    query: 'ant cemetery corpse clustering Deneubourg 1991 swarm robotics'
  },
  {
    id: 'bacteria-horizontal-gene-swap',
    title: { zh: '細菌靠質體跨物種「共享補丁庫」', en: 'Bacterial Plasmid Patch Network' },
    sci: 'Horizontal gene transfer (HGT)',
    field: { zh: '社群更新', en: 'Horizontal Updates' },
    tag: 'collective',
    body: {
      zh: '高等生物只能苦等垂直遺傳把新能力傳給下一代；細菌遇見抗生素危機時，直接透過質體接合管跨物種即時交換「抗藥熱修補程式」，幾年內橫掃全球醫院。橫向點對點分享能把演化疊代週期壓縮數百萬倍。',
      en: 'Unlike multicellular lineages stuck with slow parent-to-child inheritance, bacteria swap antibiotic-resistance plasmids horizontally—even across species—spreading live hotfixes globally in months. Peer-to-peer patching dwarfs slow vertical releases.'
    },
    note: {
      zh: '這也是現代濫用抗生素為何能如此迅速誘發多重抗藥超級細菌的底層網路動力。',
      en: 'Horizontal transfer turns isolated hospital resistance mutations into rapid global outbreaks.'
    },
    query: 'bacterial plasmid horizontal gene transfer antibiotic resistance'
  },
  {
    id: 'termite-vibration-emergency-drum',
    title: { zh: '白蟻敲頭撞擊地面傳遞全巢震動警報', en: 'Termite Substrate Alarm Drumming' },
    sci: 'Head-banging biotremology',
    field: { zh: '固體通訊', en: 'Seismic Alerting' },
    tag: 'collective',
    body: {
      zh: '黑暗迷宮裡的兵蟻發現牆面被食蟻獸抓破，立刻高頻率用硬頭猛敲泥壁發出低頻震波，透過固體巢牆一傳十迅速召集周邊戰士補缺口。在光線隔絕、氣味太慢的地下環境，固體結構震動才是最低延遲廣播線。',
      en: 'When a wall breaches in pitch darkness, soldier termites drum hard heads rapidly against mound clay so vibrations race through solid tunnels summoning repair crews fast. Structural acoustics beat slow scent plumes during acute crises.'
    },
    note: {
      zh: '白蟻腳部膝下器（subgenual organ）對數百赫茲的微小固體位移靈敏異常。',
      en: 'Sensitive leg subgenual organs pick up substrate drumming pulses meters down twisting tunnels.'
    },
    query: 'termite soldier head banging alarm vibration substrate communication'
  },
  {
    id: 'whale-singing-synchrony-chorus',
    title: { zh: '藍鯨與座頭鯨避開船噪動態變頻', en: 'Marine Mammal Lombard Shift' },
    sci: 'Lombard effect · Frequency shift',
    field: { zh: '噪聲避讓', en: 'Noise Adaptation' },
    tag: 'collective',
    body: {
      zh: '現代商船低頻螺旋槳轟鳴蓋住海洋通訊頻段時，露脊鯨與長鬚鯨會本能地把歌聲提高音量或挪動基準音高（隆巴德效應）避開干擾帶。共享媒介越擁擠，越需要持續監測背景雜訊並即時頻移閃避。',
      en: 'As roaring container ships flood low-frequency waters, right and fin whales pitch calls upward or boost volume (Lombard effect) to pierce masking clamor. Crowded channels demand continuous noise monitoring and dynamic band-shifting.'
    },
    note: {
      zh: '同樣效應亦見於都市喧囂馬路旁的夜鶯與大山雀，牠們被迫提高鳴唱基頻避開引擎轟鳴。',
      en: 'Urban great tits and nightingales shift songs higher above city traffic rumble via the same reflex.'
    },
    query: 'whale Lombard effect shipping noise frequency shift urban birds'
  },
  {
    id: 'ant-tandem-carry-scout-scout',
    title: { zh: '蟻群探索與搬運角色依回饋動態切換', en: 'Scout-to-Recruit Hysteresis' },
    sci: 'Adaptive role switching',
    field: { zh: '角色滯後', en: 'Role Hysteresis' },
    tag: 'collective',
    body: {
      zh: '好食物出現時，若所有探索者瞬間都轉行當搬運工，一旦該花源枯竭全群便立刻變瞎；成熟社會昆蟲始終保留一部分頑固「不聽話探索者」持續亂晃，確保新機會與備援退路永遠不斷線。',
      en: 'If every scout flipped into hauling whenever one rich food patch opened, colonies would go blind the instant it ran dry. Retaining a stubborn sliver of wanderers hedges against sudden supply cliffs.'
    },
    note: {
      zh: 'Deneubourg 與後續研究證實「不完美跟隨率」反而提升動態環境中蟻群尋找更好替代糧源的效率。',
      en: 'Imperfect trail loyalty prevents colonies from locking permanently onto suboptimal legacy patches.'
    },
    query: 'ant trail fidelity imperfect following dynamic environment Deneubourg'
  },
  {
    id: 'cormorant-flock-surface-herd',
    title: { zh: '鸕鶿上百隻結隊潛游同步驚魚', en: 'Cormorant Coordinated Driving' },
    sci: 'Phalacrocorax · Line sweeping',
    field: { zh: '掃蕩推進', en: 'Sweep Tactics' },
    tag: 'collective',
    body: {
      zh: '在濁水河口單獨潛水視野不到半公尺，鸕鶿往往聚成上百隻橫排寬陣同步下潛推進，把魚群逼向河岸混戰中撿食。低能見度環境靠橫排掃蕩網補回單體感測盲區，效率遠勝單兵亂撞。',
      en: 'In murky estuaries where sight drops below a meter, hundreds of cormorants swim abreast in sweeping fronts diving together to funnel fish into chaotic shallow catches. Sweeping lines compensate cleanly for blind individual fields.'
    },
    note: {
      zh: '類似同步水面推進捕魚亦出現在雙冠鸕鶿與澳洲鵜鶘等群棲水鳥。',
      en: 'Echoes classic line-sweeping search tactics whenever individual sensor range collapses.'
    },
    query: 'cormorant cooperative group fishing sweeping line murky water'
  },
  {
    id: 'slime-mold-social-cheat-lock',
    title: { zh: '細胞黏菌防範搭便車的親緣識別', en: 'Dictyostelium Cheater Defense' },
    sci: 'tgrB1 / tgrC1 recognition',
    field: { zh: '防弊機制', en: 'Anti-Cheat Locks' },
    tag: 'collective',
    body: {
      zh: '饑荒聚合時部分黏菌「作弊突變株」只願變身頂端可繁殖孢子而不肯犧牲變成底座死莖；野生黏菌演化出高度變異的細胞表面黏附蛋白（tgr 鎖鑰），讓同親緣個體只跟同樣誠實的夥伴抱團。群體合作系統必須內建廉價身份驗偽鎖。',
      en: 'During starvation fruiting, mutant “cheater” amoebae try dodging selfless stalk duty to hog fertile spores; wild Dictyostelium pairs polymorphic cell-surface keys (tgrB1/C1) to aggregate preferentially with honest kin. Cooperation survives only with cheap identity locks.'
    },
    note: {
      zh: 'Hirose et al., Science (2011) 揭示這對高度多態性受體如同微生物世界的「群體防偽護照」。',
      en: 'Hirose et al., Science (2011) mapped the molecular lock-and-key segregating kin from freeloaders.'
    },
    query: 'Dictyostelium cheater kin recognition tgrB1 tgrC1 Hirose 2011'
  },
  {
    id: 'leafcutter-ant-traffic-jam-avoid',
    title: { zh: '切葉蟻高速幹道不塞車靠主動緩衝', en: 'Leafcutter No-Gridlock Spacing' },
    sci: 'Atta · Constant speed under load',
    field: { zh: '交通韌性', en: 'Traffic Stability' },
    tag: 'collective',
    body: {
      zh: '人類高速公路車流密度一旦過高便瞬間崩潰塞死；實驗追蹤發現切葉蟻在交通量飆升逾十倍時依舊保持穩定流暢速動，秘訣在於牠們主動放慢一點速度並統一放棄超車、偶爾靠邊留出短暫間隙。壓抑個體搶快衝動反而保住全域高吞吐。',
      en: 'Human highways collapse into stop-and-go waves once dense; leafcutter ant columns stay remarkably jam-free even under surging loads because ants refuse frantic passing and maintain steady group pace. Curbing reckless overtaking preserves total throughput.'
    },
    note: {
      zh: 'John et al., Phys. Rev. Lett. (2009) 實測證實蟻道流量—密度圖沒有出現人類常見的崩潰折返區。',
      en: 'John et al. (2009) measured ant platoon flow staying smooth without jamming breakdown.'
    },
    query: 'ant traffic no jam steady velocity John 2009 PRL'
  },
  {
    id: 'mole-rat-queen-growth-suppression',
    title: { zh: '裸鼴鼠女王用壓力費洛蒙統一節育', en: 'Naked Mole-Rat Reproductive Skew' },
    sci: 'Heterocephalus glaber',
    field: { zh: '資源集中', en: 'Resource Focus' },
    tag: 'collective',
    body: {
      zh: '在極度貧瘠的地下硬土荒漠，若每隻裸鼴鼠都各自搶生後代必將全巢餓死；族群透過女王行為壓制讓九成以上成員專心挖洞搬根，集中全部營養只供養唯一繁殖核心。貧瘠環境裡過度平均分散資源反而容易團滅。',
      en: 'In harsh barren soil where feeding dozens of litters would starve all, a single naked mole-rat queen suppresses breeding in workers via dominance, pooling colony digging energy onto one secure nursery. Scarcity sometimes rewards extreme specialization.'
    },
    note: {
      zh: '一旦女王死亡，原本停育的雌工鼠會在數週內透過激烈競逐甚至重新拉長脊椎骨轉身為新女王。',
      en: 'Upon the queen’s death, top workers compete fiercely—physically lengthening spines to become fertile.'
    },
    query: 'naked mole rat eusocial reproduction suppression queen'
  },
  {
    id: 'lion-pride-defense-not-just-hunt',
    title: { zh: '獅群聚居關鍵常在守地盤非純打獵', en: 'Lion Pride Territory Equilibrium' },
    sci: 'Panthera leo · Cooperative defense',
    field: { zh: '群體動機', en: 'Group Payoffs' },
    tag: 'collective',
    body: {
      zh: '單純計算平均每人分到多少肉，很多時候一兩隻雌獅單獵反而更划算；但實地長期統計揭示牠們聚合成群的決定性利益在於「聯手抵禦鄰群篡奪與雄獅殺嬰」，守住穩固好水源與產子據點。群體規模有時優化的是「風險防線」而非「日常產出」。',
      en: 'Per-capita meat return often favors solo or paired hunting, yet wild lion prides stick together largely to defend prime territory, protect cubs from infanticide, and hold off rival coalitions. Groups often optimize security over average daily yield.'
    },
    note: {
      zh: 'Packer et al., Science (1990) 統計賽倫蓋提數十年資料修正了「合作捕獵必定提高人均值」的簡化印象。',
      en: 'Packer et al., Science (1990) tied pride size tightly to territory defense and cub survival over raw kill share.'
    },
    query: 'lion pride group size territory defense Packer 1990 Science'
  },
  {
    id: 'meerkat-cooperative-dig-dust',
    title: { zh: '狐獴多隻接力挖洞清理土堆免塌陷', en: 'Social Excavation Safety' },
    sci: 'Suricata · Shared burrow upkeep',
    field: { zh: '共有設施', en: 'Shared Commons' },
    tag: 'collective',
    body: {
      zh: '單隻動物挖建龐大地下逃生網耗費太高且遇雨易塌，狐獴群維持多個共同避難洞口與排班清理，讓整片領地隨處都離安全避難所不到十秒衝刺距離。把基礎避難設施共有化，壓低每位成員的邊際風險成本。',
      en: 'Building sprawling bolt-hole networks solo is ruinously expensive, so meerkat mobs share maintenance duties keeping escape burrows densely spread within seconds of every foraging patch. Pooled infrastructure lowers survival risk per head.'
    },
    note: {
      zh: '類似共享避難網也見於土撥鼠大型地下城（prairie dog towns）與兔穴群。',
      en: 'Prairie dog towns mirror this shared multi-exit underground transit and refuge grid.'
    },
    query: 'meerkat cooperative burrow network predator escape distance'
  },
  {
    id: 'social-spider-synchronized-ambush',
    title: { zh: '群居蜘蛛協力拖垮十倍大獵物', en: 'Social Spider Giant-Prey Scaling' },
    sci: 'Anelosimus eximius',
    field: { zh: '門檻突破', en: 'Scale Breakthrough' },
    tag: 'collective',
    body: {
      zh: '體長不到半公分的群居蜘蛛共同張開數公尺寬大網，一旦大型蝗蟲撞上便成百隻齊聲同步震動衝刺合力注入毒液拖垮巨物，單隻絕不可能享用同等盛宴。跨越力量門檻的合作能解鎖原本完全無緣的高階資源池。',
      en: 'Tiny social spiders weave blanket webs spanning meters and rush trapped giant beetles together in synchronized bouts, unlocking prey orders of magnitude beyond solo reach. Joint thresholds grant access to richer resource tiers.'
    },
    note: {
      zh: 'Avilés 等人發現群居蜘蛛存在最佳群體規模上限，過大群體反而因內部分贓不均與蟲害導致繁殖力下滑。',
      en: 'Avilés showed overly large colonies suffer dipping per-capita yield and skewed resource fights.'
    },
    query: 'social spider Anelosimus eximius cooperative hunting group size'
  },
  {
    id: 'cleaner-wrasse-client-punish',
    title: { zh: '裂唇魚咬傷客戶會被旁觀者集體退訂', en: 'Reef Cleaner Audience Effect' },
    sci: 'Labroides dimidiatus',
    field: { zh: '聲譽約束', en: 'Reputation Markets' },
    tag: 'collective',
    body: {
      zh: '礁岩清潔魚有時忍不住偷咬客戶身上鮮美黏液，一旦被旁邊排隊等清潔的其他大魚「看見」違規，旁觀者就會立刻轉頭遊去別家清潔站。透明可見的公開口碑市場，讓微小服務者不敢為了短期小利毀掉長期客源。',
      en: 'Cleaner wrasses temptingly nip nutritious host mucus instead of parasites—yet cut back sharply whenever waiting client fish watch from the sidelines, since witnesses boycott cheaters. Transparent audience visibility keeps tiny vendors honest.'
    },
    note: {
      zh: 'Bshary & Grutter, Nature (2006) 證實這套「旁觀者效應」（image scoring）無須人類語言契約也能自發運作。',
      en: 'Bshary & Grutter (2006) proved pure visual eavesdropping enforces honest reef market behavior.'
    },
    query: 'cleaner wrasse image scoring reputation Bshary Grutter 2006'
  },
  {
    id: 'guppy-predator-inspection-pairs',
    title: { zh: '孔雀魚成雙成對靠近掠食者互相監督', en: 'Guppy Predator-Inspection Tit-for-Tat' },
    sci: 'Poecilia reticulata',
    field: { zh: '合作試探', en: 'Co-Risk Verification' },
    tag: 'collective',
    body: {
      zh: '面對水裡未知威脅，兩尾孔雀魚常並肩游前偵察確認對方是否是真敵人；一旦身旁同伴臨陣退縮，前鋒就會立刻跟進退後以免單獨送死，展現近似經典「一報還一報」（Tit-for-Tat）的動態互信試探。把風險拆成小步雙人推進並隨時校驗對方誠意。',
      en: 'Pairs of guppies advance stepwise to inspect looming predators, aborting instantly if their partner hangs back to shirk risk—echoing Tit-for-Tat reciprocity in real time. Split scary recon into tiny verifiable steps with responsive exit clauses.'
    },
    note: {
      zh: 'Milinski (1987) 與 Dugatkin (1988) 以鏡子實驗驗證只要看見「倒影夥伴同步跟進」，孔雀魚才願意更靠近確認。',
      en: 'Milinski (1987) used side mirrors mimicking loyal or retreating partners to verify conditional boldness.'
    },
    query: 'guppy predator inspection tit for tat Milinski 1987'
  },
  {
    id: 'capuchin-inequity-aversion',
    title: { zh: '捲尾猴遇見同工不同酬立刻罷工拒收', en: 'Capuchin Inequity Aversion' },
    sci: 'Cebus apella · Fairness cue',
    field: { zh: '信任維護', en: 'Fairness Safeguards' },
    tag: 'collective',
    body: {
      zh: '實驗中兩隻捲尾猴原本樂意拿石頭換小黃瓜；一旦親眼看見隔壁做相同動作卻獲得更甜美的葡萄，只拿黃瓜的一方立刻氣憤扔回酬勞罷工。表面不理性的「拒領損失」其實是長期防範合作聯盟被不公榨乾的防火牆。',
      en: 'Capuchin monkeys happily trade pebbles for cucumber until spotting a neighbor earn sweet grapes for identical effort—then promptly hurl their own cucumber back. Rejecting unfair gains defends long-term cooperative leverage against exploitation.'
    },
    note: {
      zh: 'Brosnan & de Waal, Nature (2003)；後續學界也細膩辨析實驗中「預期落差」與「純社會公平感」各自所占比例。',
      en: 'Brosnan & de Waal (2003); debate continues parsing social inequity from frustrated reward expectations.'
    },
    query: 'capuchin monkey cucumber grape inequity Brosnan de Waal 2003'
  },
  {
    id: 'vampire-bat-reciprocal-groom-ramp',
    title: { zh: '吸血蝠由小成本理毛逐步試探到供血', en: 'Vampire Bat Raising-the-Stakes' },
    sci: 'Desmodus rotundus',
    field: { zh: '信任爬坡', en: 'Trust Ramping' },
    tag: 'collective',
    body: {
      zh: '吸血蝠從不一下子對剛認識的陌生夥伴傾囊嘔血救急，而是先用幾乎零風險的「互相理毛」建立穩定互動紀錄，測試可靠度後才逐步拉高協助額度至生死供血。面對陌生關係，以低成本試錯漸進加碼才能過濾搭便車者。',
      en: 'Unrelated vampire bats never jump straight to risky life-saving blood sharing; they start with cheap reciprocal grooming, escalating stakes gradually only as partners prove reliable. Gradual onboarding screens out opportunists cheaply.'
    },
    note: {
      zh: 'Carter et al., Current Biology (2020) 實測證實這種「逐步提高賭注」（raising the stakes）的陌生破冰曲線。',
      en: 'Carter et al. (2020) traced newly introduced bats scaling cleanly from grooming to food donations.'
    },
    query: 'vampire bat raising the stakes grooming blood sharing Carter 2020'
  },
  {
    id: 'hyena-clan-coalition-matriarchy',
    title: { zh: '斑鬣狗母系聯盟逆轉單體優勢', en: 'Spotted Hyena Matrilineal Rank' },
    sci: 'Crocuta crocuta',
    field: { zh: '繼承網路', en: 'Inherited Ties' },
    tag: 'collective',
    body: {
      zh: '斑鬣狗雌性體型較大且具強烈母系階層，幼獸的社會排名並非靠自己從零打拚，而是繼承母親所處的聯盟支援網路，一旦衝突發生整個家族一起馳援壓陣。誰的身後接通更穩定的同盟支援網，誰的穩定度就高人一等。',
      en: 'Spotted hyena cubs inherit social rank straight from maternal alliance backing rather than solo prowess—clans rally predictably behind established matriarchal kin. Network leverage routinely trumps raw isolated horsepower.'
    },
    note: {
      zh: '洞穴周邊與大型獵場的爭奪戰往往取決於「這一次哪邊能叫來更多支援隊友」而非單隻咬合力。',
      en: 'Holekamp’s multi-decade field studies mapped social inheritance reshaping survival and feeding priority.'
    },
    query: 'spotted hyena matrilineal coalition alliance Holekamp'
  },
  {
    id: 'raven-recruit-peers-against-pairs',
    title: { zh: '未成年渡鴉結幫破除霸王成鴉獨佔', en: 'Juvenile Raven Mobbing Access' },
    sci: 'Corvus corax · Recruitment yells',
    field: { zh: '群體破局', en: 'Anti-Monopoly Calls' },
    tag: 'collective',
    body: {
      zh: '發現大塊鹿屍的年輕渡鴉絕不會悄悄獨吞——因為馬上會被體型強壯的在地成鳥夫妻驅逐——於是牠乾脆大聲呼叫引來數十隻流浪少年鴉，用人數優勢攤薄防禦讓大家都能吃飽。分享情報換取破除壟斷，有時比秘密獨佔獲益更多。',
      en: 'A lone juvenile raven stumbling on a carcass cannot defend it against dominant resident adults, so it broadcasts loud yells drawing crowds of peers that overwhelm defense until everyone feeds. Openly sharing intel cracks entrenched monopolies.'
    },
    note: {
      zh: 'Heinrich (1988) 經典新英格蘭森林實驗證實年輕渡鴉「無私叫喚分享」背後精準的戰術盤算。',
      en: 'Bernd Heinrich (1988) cracked the apparent paradox of food-sharing recruitment calls in ravens.'
    },
    query: 'juvenile raven carcass recruitment yells Bernd Heinrich 1988'
  },
  {
    id: 'ant-slave-making-chemical-hack',
    title: { zh: '奴役蟻用費洛蒙干擾劫持敵巢防禦', en: 'Propaganda Pheromone Hijack' },
    sci: 'Formica subintegra',
    field: { zh: '訊號劫持', en: 'Signal Spoofing' },
    tag: 'collective',
    body: {
      zh: '部分掠奪型螞蟻攻入目標巢時不硬拚消耗戰，而是噴灑過量高濃度混亂警報費洛蒙（propaganda substance），讓防守工蟻瞬間感官過載彼此推擠亂竄，趁亂輕鬆抱走幼蟲。一旦群體過度信賴單一廣播通道，假訊號就能輕易癱瘓組織。',
      en: 'Raiding slave-making ants flood defender nests with concentrated panic pheromones that jam coordination and turn defenders frantic while raiders slip away with brood. Single-channel collective trust creates stark spoofing risk.'
    },
    note: {
      zh: 'Wilson & Regnier (1971) 記錄此天然資訊戰與「阻斷服務攻擊」（DoS）案例。',
      en: 'A textbook evolutionary precedent for radio jamming and denial-of-service floods on trust networks.'
    },
    query: 'slave making ant propaganda pheromone jamming Regnier Wilson'
  },
  {
    id: 'leafcutter-leaf-size-tradeoff',
    title: { zh: '切葉蟻搬葉團隊犧牲極速換穩健總量', en: 'Leafcutter Load Throughput Balance' },
    sci: 'Atta · Sub-optimal individual load',
    field: { zh: '全域最佳', en: 'Global Throughput' },
    tag: 'collective',
    body: {
      zh: '實驗測量單隻切葉蟻搬運的葉片重量其實「小於」牠個人理論最大效率值，卻因此將雙向狹窄道路上的碰撞卡死與翻落機率大幅拉低，使整群總進料速率反而達到巔峰。刻意略微降載每個節點，才能讓系統總流暢度最大化。',
      en: 'Individual leafcutters carry smaller fragments than peak solo payoff predicts, yet trimming unit bulk slashes road collisions and drops so colony-wide delivery peaks. Slightly under-loading workers accelerates the whole factory.'
    },
    note: {
      zh: 'Burd & Howard (2005) 定量揭示「個人局部最佳」與「群體總吞吐最佳」之間的明確錯位。',
      en: 'Burd & Howard (2005) quantified why solo load optima miss whole-colony delivery maxima.'
    },
    query: 'leafcutter ant leaf fragment size colony throughput Burd Howard'
  },
  {
    id: 'honeybee-heater-brood-gap',
    title: { zh: '育幼區預留空巢格充當恆溫暖爐座位', en: 'Honeybee Empty-Cell Heaters' },
    sci: 'Apis mellifera · Brood radiators',
    field: { zh: '嵌合架構', en: 'Embedded Heaters' },
    tag: 'collective',
    body: {
      zh: '蜂巢育幼板中偶爾刻意留出幾個空無一卵的空洞並不是空間浪費，而是專供「發熱工蜂」鑽進去把胸肌緊貼四周壁面加熱周圍六隻蛹，像微型暖爐般穩定發育溫度。高密度排產中預留少量維護插槽能保住全域良率。',
      en: 'Blank empty cells scattered across brood combs are not missed opportunities—heater bees crawl inside and press hot thoraxes directly against thin walls warming six surrounding pupae at once. Sparse maintenance slots protect dense yields.'
    },
    note: {
      zh: 'Kleinhenz et al. (2003) 透過紅外熱像儀清晰拍下鑽洞發熱蜂讓鄰居蜂房瞬間升溫近五度的畫面。',
      en: 'Thermal imaging (Kleinhenz et al. 2003) revealed dedicated bees heating neighbors through shared wax walls.'
    },
    query: 'honeybee heater bees empty brood cells Kleinhenz 2003'
  },
  {
    id: 'termite-vent-wall-diffusive',
    title: { zh: '白蟻丘無風時仍靠晝夜溫差呼吸', en: 'Termite Diurnal Buoyancy Lungs' },
    sci: 'Odontotermes · Thermal convection',
    field: { zh: '無風備援', en: 'Passive Backup' },
    tag: 'collective',
    body: {
      zh: '先前大家以為白蟻丘全靠外風驅動換氣，後續感測器埋入測量發現：即使完全無風，白天太陽烘熱外殼窄通道形成上升熱煙囪、夜間外殼比核心冷卻又反轉為向下冷沉對流。雙機制無聲交替讓系統永不窒息。',
      en: 'Even on windless days, termite mounds breathe via solar reversals: sunlit outer flutes rise by day drawing central air outward, while cooled flutes sink at night pulling fresh oxygen down. Daily thermal swings power silent backup lungs.'
    },
    note: {
      zh: 'King et al., PNAS (2015) 在印度長達數月實測證實晝夜溫差熱對流才是許多白蟻丘的主要排氣馬達。',
      en: 'King et al., PNAS (2015) overturned wind-only assumptions by logging diurnal reversal inside living mounds.'
    },
    query: 'termite mound diurnal thermal convection King 2015 PNAS'
  },
  {
    id: 'wildebeest-river-mass-cross',
    title: { zh: '牛羚渡河的集體臨界盲動與稀釋存活', en: 'Wildebeest Crossing Dilution' },
    sci: 'Connochaetes taurinus',
    field: { zh: '集體權衡', en: 'Safety vs Stampede' },
    tag: 'collective',
    body: {
      zh: '百萬頭角馬橫越鱷魚密布的馬拉河時，靠龐大同步流量把單隻遇襲機率稀釋到極低；代價是盲從搶渡偶爾造成數千隻溺斃於陡峭泥岸。極端稀釋能保住多數基因，但缺乏煞車協調也暴露了群體行動的陰暗面。',
      en: 'Massive synchronized wildebeest river crossings dilute each individual’s odds against crocodiles sharply, yet blind momentum can drown thousands against slick cliffs. Sheer swarm volume protects averages while magnifying stampede tolls.'
    },
    note: {
      zh: '諷刺的是，大量溺斃遺骸數年後卻成了滋養當地河川食物網、禿鷲與微生物群的周期性養分脈衝（Subalusky et al. 2017）。',
      en: 'Subalusky et al. (2017) found annual drowned carcasses sustain river food webs for years afterward.'
    },
    query: 'wildebeest Mara river crossing drowning nutrient pulse Subalusky'
  },
  {
    id: 'sardine-vs-sailfish-swarm-tactic',
    title: { zh: '旗魚輪番衝切逼散魚球降低混淆', en: 'Sailfish Alternating Slash Attacks' },
    sci: 'Istiophorus platypterus',
    field: { zh: '破群策略', en: 'Swarm Breaking' },
    tag: 'collective',
    body: {
      zh: '面對靠混淆效應護身的沙丁魚球，大西洋旗魚絕不亂衝耗力，而是由多條夥伴排隊輪流切入，各自把喙插入魚球高速揮劈切出傷魚與缺口，瓦解整體密度再逐一收割。要拆解嚴密防禦陣型，就靠高頻小切口反覆製造失序。',
      en: 'Against dazzling sardine bait balls, sailfish take turns slicing rapidly inside with slender bills—isolating stunned outliers and steadily eroding school cohesion until defenses collapse. Repeated targeted cuts unravel tight crowd shields.'
    },
    note: {
      zh: 'Herbert-Read et al. (2016) 實拍揭露多數旗魚先側劈傷魚再聯手逐一補捉的輪替高效率策略。',
      en: 'Filmed by Herbert-Read et al. (2016): bill slashes disable agility far more reliably than blunt chases.'
    },
    query: 'sailfish cooperative bait ball bill slash Herbert-Read 2016'
  },
  {
    id: 'ants-defensive-circle-larvae',
    title: { zh: '多數蟻種遇危機立刻撤回核心孵化室', en: 'Colony Core Evacuation Priority' },
    sci: 'Brood rescue prioritization',
    field: { zh: '資產分級', en: 'Triage Hierarchy' },
    tag: 'collective',
    body: {
      zh: '巢穴遭遇淹水或外敵入侵時，工蟻不先搶搬糧食也不死守前門，第一順位永遠是叼起卵與幼蟲撤往安全高處，必要時工蟻墊底成活牆。災難當下清晰不可動搖的資產優先級排序，比全員慌亂搶救更保命。',
      en: 'During sudden floods or raids, ants follow ruthless triage: brood and queen evacuate first to safe ground, food waits behind, and replaceable adult workers plug breaches last. Unambiguous priority lists slash panic losses.'
    },
    note: {
      zh: '這也映照演化中「不可再生未來產能」（卵與幼蟲／母后）高於「易補回當期消耗資產」（工蟻）的價值秩序。',
      en: 'Reflects evolutionary calculus placing irreplaceable reproductive cores squarely above expendable labor.'
    },
    query: 'ant colony emergency evacuation brood priority triage'
  },
  {
    id: 'honeybee-queen-piping-contest',
    title: { zh: '蜂后出房前鳴叫確認避免兩王同時決鬥', en: 'Virgin Queen Tooting & Quacking' },
    sci: 'Apis mellifera · Acoustic standoff',
    field: { zh: '錯峰出世', en: 'Staggered Rollout' },
    tag: 'collective',
    body: {
      zh: '舊蜂后分飛後留有多枚王台，最先羽化的處女蜂后會趴在巢脾上高頻震鳴（tooting），尚未出殼的妹妹則在蠟封裡沉悶應答（quacking）；工蜂聽聲立刻鎖門扣押後者防止混戰兩敗俱傷，等贏家決定去留再分批放行。',
      en: 'After swarming leaves spare queen cells, the first virgin queen “toots” while unhatched rivals “quack” back from sealed wax; workers pin rivals safely inside until the winner settles, preventing mutual slaughter. Serialized handoffs beat chaotic parallel launches.'
    },
    note: {
      zh: '若偵測到族群已無法再分蜂，工蜂便放行首任蜂后咬破所有尚未出殼的競爭王台只留唯一核心。',
      en: 'Worker arbitration determines whether rivals exit to lead secondary swarms or are eliminated cleanly.'
    },
    query: 'honeybee virgin queen piping tooting quacking worker gating'
  },
  {
    id: 'social-amoeba-macrocyst-fusion',
    title: { zh: '環境惡化到極點才啟動高風險性別重組', en: 'Facultative Sex Under Stress' },
    sci: 'Stress-induced genetic mixing',
    field: { zh: '風險切換', en: 'Conditional Mixing' },
    tag: 'collective',
    body: {
      zh: '蚜蟲、水蚤與許多藻類在風調雨順時全速行無性生殖快速複製勝出版本，絕不浪費時間找配偶重洗牌；唯有遇見酷旱、寒冬或病原爆發時，才緊急啟動有性生殖洗牌產生多樣後代賭一把新環境。安穩期重複製擴張，危機期重多樣變異。',
      en: 'Aphids, daphnia, and pond algae skip costly sex entirely while conditions stay favorable, cloning winning formulas at full speed; only looming frost, drought, or parasites trigger genetic shuffling. Scale clones in calm seas, remix bets when storms roll in.'
    },
    note: {
      zh: '此「兼性有性生殖」（facultative sexuality）是自然界回答「何時該開發已知、何時該探索未知」的生動示範。',
      en: 'Mirrors the exploration–exploitation pivot embedded across optimization and portfolio planning.'
    },
    query: 'facultative sex aphid daphnia stress genetic shuffling'
  },
  {
    id: 'whale-singing-synchrony-chorus-gap',
    title: { zh: '鯨群與青蛙鳴唱避重疊防止彼此淹沒', en: 'Frog Chorus Anti-Masking Shift' },
    sci: 'Acoustic temporal spacing',
    field: { zh: '時分避撞', en: 'Time-Slot Sharing' },
    tag: 'collective',
    body: {
      zh: '池塘夏夜成百上千隻雄蛙齊鳴時，許多物種懂得微調起拍讓自己與最吵的鄰居「錯開半拍」發聲，避免大家聲音撞在一起誰也聽不清誰。共享同一頻道時，稍微禮讓交錯插空反而讓每個人的訊號更容易穿透。',
      en: 'Inside booming summer choruses, competing male frogs slightly delay calls to slot cleanly into quiet gaps between neighbors rather than shouting simultaneously into white noise. Slight staggering improves everyone’s clarity.'
    },
    note: {
      zh: '部分樹蛙甚至藉此演化出精準的「反相交替二重唱」（alternating antiphonal calling）。',
      en: 'Alternating antiphonal calls emerge from simple phase-resetting neural clocks listening to close rivals.'
    },
    query: 'frog chorus antiphonal calling temporal gap avoidance acoustic'
  },
  {
    id: 'starfish-urchin-mass-spawn-cue',
    title: { zh: '海膽集體排精卵靠化學連鎖一觸即發', en: 'Sea Urchin Spawning Cascade' },
    sci: 'Chemical epidemic trigger',
    field: { zh: '連鎖觸發', en: 'Cascading Sync' },
    tag: 'collective',
    body: {
      zh: '散居岩礁的海膽視力極弱，但只要最先感受到浮游藻類暴增的一隻釋出配子，隨水飄散的化學訊息會在幾分鐘內點燃整片礁區連鎖反應同時排卵受精。極簡單點偵測加上全域正回饋傳染，即可達成低誤差跨個體同步。',
      en: 'Scattered sea urchins need no calendar conference: once one senses surging spring phytoplankton and spawns, drifting chemical cues ignite a domino wave releasing millions of gametes simultaneously across the reef. Local triggers plus cascade turn one cue into consensus.'
    },
    note: {
      zh: '如果過度捕撈導致海膽密度低於「阿利效應」（Allee effect）門檻，就算剩數百隻也可能因受精率崩盤而難以為繼。',
      en: 'Overharvesting below the Allee threshold breaks dilution dynamics, collapsing fertilization even while adults remain.'
    },
    query: 'sea urchin spawning cascade Allee effect fertilization reef'
  },
  {
    id: 'termite-queen-extended-life-sync',
    title: { zh: '高階社會昆蟲把工兵壽命與繁殖脫鉤', en: 'Eusocial Queen Lifespan Paradox' },
    sci: 'Termite queen >30 yrs',
    field: { zh: '風險解耦', en: 'Risk Decoupling' },
    tag: 'collective',
    body: {
      zh: '一般昆蟲壽命不過數週至一年，而深埋安全堡壘、免除覓食風險且專司產卵的蟻后與白蟻后卻能存活二三十年，比同基因組工蟻長壽十倍以上。只要把脆弱核心徹底移離高壓外線戰場，同套硬體的使用壽命便能暴增十倍。',
      en: 'Ordinary insects live months, yet queens carrying the exact same DNA inside armored chambers live 20–30 years—orders of magnitude beyond exposed sisters. Insulating core assets from everyday wear multiplies structural longevity dramatically.'
    },
    note: {
      zh: '這也證明老化速率並非單純由基因時鐘寫死，而是受到「外部死亡風險率」強力塑形的動態投資結果。',
      en: 'Dramatic proof of Williams’ aging insight: safe low-mortality niches reward long-horizon somatic repair.'
    },
    query: 'ant termite queen longevity paradox same DNA aging'
  },
  {
    id: 'ant-nest-moving-tandem-recruit',
    title: { zh: '搬家時蟻群會先靠少數人評分試住', en: 'Rock Ant Serial Site Sampling' },
    sci: 'Temnothorax · House hunting',
    field: { zh: '評估流程', en: 'Evaluation Pipeline' },
    tag: 'collective',
    body: {
      zh: '岩石縫裡的橡果蟻搬家時，偵察員不會看都不看就宣傳，而是親自進去繞圈用自身移動步數與體寬測量黑暗度、門洞寬度與面積，打分數滿意後才會回去拉人。真實物理量測後才啟動擴散，遠勝憑空轉發未查證的傳聞。',
      en: 'Scout rock ants walk crisscross paths measuring nest area, darkness, and doorway narrowness before recruiting a single sister—adjusting pause delays smoothly with measured score. Verify specs first before spinning up group hype.'
    },
    note: {
      zh: 'Mallon et al. (2001) 發現牠們靠「先前與這次遇見自己留下氣味的交叉次數」推估洞穴面積大小（Buffon’s needle 效應）。',
      en: 'Uses crossing frequency with personal scent trails—a living twist on Buffon’s needle area estimation.'
    },
    query: 'Temnothorax nest area estimation Buffon needle Mallon 2001'
  },
  {
    id: 'wasp-swarm-nest-repair-fast',
    title: { zh: '社會胡蜂藉紙漿分區修補防禦漏洞', en: 'Paper Wasp Rapid Patch Protocol' },
    sci: 'Vespula · Parallel patchwork',
    field: { zh: '平行修復', en: 'Parallel Repair' },
    tag: 'collective',
    body: {
      zh: '蜂巢外紙殼遭鳥啄或樹枝刮破後，數十隻工蜂各自咀嚼木質纖維變成防水紙漿，無須排長隊等指示就從裂口四周同時向中心收口縫補。把修復工作切細為獨立小單位，才能在幾小時內恢復整座巢溫穩定。',
      en: 'When predators tear a paper wasp shell, dozens of workers independently chew wood fibers into paste and patch inward simultaneously from every rim edge until sealed. Granular parallel edits close critical breaches in hours.'
    },
    note: {
      zh: '巢壁更保留數層夾有空氣的多孔波紋紙層，極輕量化卻能提供卓越隔熱防水性能。',
      en: 'Multi-layered scalloped paper envelopes trap insulating air pockets matching thin cardboard packaging.'
    },
    query: 'paper wasp nest repair parallel wood fiber insulation'
  },
  {
    id: 'dolphin-wave-synchronized-breath',
    title: { zh: '海豚群體並游同步換氣降低孤立', en: 'Dolphin Synchronized Surfacing' },
    sci: 'Social synchrony cues',
    field: { zh: '節奏綁定', en: 'Rhythmic Bonding' },
    tag: 'collective',
    body: {
      zh: '關係緊密的雄性海豚聯盟即使在高速移動或追逐中也會保持毫秒級同步浮出水面換氣，向對手清楚展示聯盟默契與健康協調能力。整齊劃一的呼吸動作本身就能傳遞高度信任的「不可偽造訊號」。',
      en: 'Allied male bottlenose dolphins surface and breathe within fractions of a second together, broadcasting unity and physical fitness visibly to rival coalitions. Costly synchronized cadence acts as a hard-to-fake team credential.'
    },
    note: {
      zh: 'Connor et al., Proc. R. Soc. B (2006) 記錄到鯊魚灣海豚雄性聯盟的同步率與結盟長久度直接正相關。',
      en: 'Connor et al. (2006) linked tight breath synchrony directly to stronger cooperative mating alliances.'
    },
    query: 'dolphin synchronous surfacing alliance signaling Connor 2006'
  },
  {
    id: 'firefly-flash-entrainment-math',
    title: { zh: '螢火蟲偶發加速脈衝達百萬點齊閃', en: 'Pulse-Coupled Firefly Sync' },
    sci: 'Pteroptyx malaccae · Kuramoto',
    field: { zh: '同步理論', en: 'Sync Mathematics' },
    tag: 'collective',
    body: {
      zh: '東南亞紅樹林整片數公里河岸的上百萬隻螢火蟲能在幾分鐘內鎖定同拍齊明齊暗，秘訣只在一條規則：只要看到鄰居亮起，就把自己內部倒數時鐘略微往前撥一點。無需中央指揮官或全域網路，簡單相位微調便催生壯闊共振。',
      en: 'Along Southeast Asian riverbanks, thousands of Pteroptyx fireflies lock into sweeping synchronized flashes using one nudge: seeing a neighbor light bumps your own countdown slightly forward. Tiny local phase resets tame vast oscillator arrays.'
    },
    note: {
      zh: 'Mirollo & Strogatz (1990) 數學證明在幾乎所有初始隨機條件下，這類脈衝耦合振盪器最終都必然收斂為完全同步。',
      en: 'Mirollo & Strogatz (1990) proved pulse-coupled oscillators achieve near-universal spontaneous synchronization.'
    },
    query: 'firefly synchronization Mirollo Strogatz 1990 Kuramoto'
  },
  {
    id: 'bee-fan-wave-temp-gradient',
    title: { zh: '無翅幼蟲受熱吐水靠成蜂蒸發空調', en: 'Honeybee Evaporative Relay' },
    sci: 'Water-carrying + fanning split',
    field: { zh: '協作控溫', en: 'Split-Loop Cooling' },
    tag: 'collective',
    body: {
      zh: '巢溫失控上升時蜜蜂立刻分化為「取水工」與「扇風工」雙隊：前者將清水鋪抹成薄水膜掛在蠟口，後者狂扇空氣加速蒸發帶走潛熱，直到巢內氣味訊號回報降溫達標才雙雙解散。把不同子任務拆給專職隊伍，遠比每人樣樣兼做有效率。',
      en: 'During heatwaves, honeybees split cleanly into water-carriers laying thin wet films across combs and entrance fanners pulling air to evaporate it, standing down once internal heat cues fade. Parallel role splits stabilize acute spikes swiftly.'
    },
    note: {
      zh: 'Lindauer (1955) 經典實驗證實巢溫驟升甚至會誘發平時不喝水的內勤蜂緊急徵調外出運水。',
      en: 'Martin Lindauer (1955) tracked how urgent colony water demands rapidly shift internal labor pools.'
    },
    query: 'honeybee evaporative cooling water carrier Lindauer 1955'
  },
  {
    id: 'ant-raft-edge-repair-bias',
    title: { zh: '紅火蟻活筏只靠邊緣螞蟻往中心填洞', en: 'Fire Ant Edge-Walk Repair' },
    sci: 'Treadmill self-repair',
    field: { zh: '自癒機制', en: 'Edge Self-Healing' },
    tag: 'collective',
    body: {
      zh: '活體蟻筏漂流遇見尖石擦破或被水流沖寬時，被鎖在底層的不動；只有頂層自由走動的螞蟻一旦走到無處落腳的邊緣「懸崖」便立刻抓緊向下塞入填補缺口。只需給自由節點一條規則「遇邊緣停下填補」，整塊結構就能自發擴張修補。',
      en: 'Free-roaming fire ants strolling atop a living raft stop and grip fast the instant they step off a solid floor edge, spontaneously patching gaps and weaving flat pancakes with zero blueprint. Local edge-stopping rules heal shifting meshes cleanly.'
    },
    note: {
      zh: 'Foster et al., Nature Physics (2014) 以數學模擬證實單純「邊緣停駐機率」就能完美解釋蟻筏的形狀擴散動力學。',
      en: 'Foster et al. (2014) explained raft spreading dynamics cleanly via random walks stopping at voids.'
    },
    query: 'fire ant raft self assembly edge treadmill Foster 2014'
  },
  {
    id: 'zebra-striped-swarm-dazzle',
    title: { zh: '斑馬成群條紋干擾吸血蠅視覺定位', en: 'Zebra Stripes Fly-Landing Confusion' },
    sci: 'Equus quagga · Optical dazzle',
    field: { zh: '光學干擾', en: 'Optical Dazzling' },
    tag: 'collective',
    body: {
      zh: '黑白條紋斑馬常被誤以為躲避草原獅子，但長期野外與馬衣實測揭示最強保護對象反而是「致命吸血馬蠅（tse-tse / tabanids）」：高對比斑紋擾亂飛蠅降落時所需的連續光流減速計算，讓牠直接撞偏彈飛。打亂對手演算法的關鍵輸入訊號，遠比增厚裝甲省力。',
      en: 'Despite classic lion-camouflage myths, field trials with striped horse blankets show zebra stripes chiefly baffle blood-sucking horseflies—disrupting landing optic flow so flies overshoot and bounce away. Poisoning a rival sensor’s math beats thicker armor.'
    },
    note: {
      zh: 'Caro et al., Nature Communications (2014) 與 PLoS ONE (2019) 多組實驗驗證條紋明確大幅削減吸血蠅成功著陸率。',
      en: 'Caro et al. (2014, 2019) linked stripe prevalence globally to biting-fly disease pressure over big-cat habitat.'
    },
    query: 'zebra stripes biting flies optic flow Caro 2014 2019'
  },
  {
    id: 'army-ant-raid-fan-shape',
    title: { zh: '行軍蟻扇形推進陣最大化捕獵掃幅', en: 'Army Ant Fan-Front Raiding' },
    sci: 'Eciton · Blind broad sweep',
    field: { zh: '搜尋陣型', en: 'Search Topology' },
    tag: 'collective',
    body: {
      zh: '幾近全盲的南美行軍蟻每次外出打獵並非單列直線闖蕩，而先以密集幹道伸出，前鋒瞬間展開成數十公尺寬的新月扇面如推土機般掃過枯葉層，逼出所有躲藏昆蟲無處可逃。細長補給幹道配寬闊前線扇面，兼顧運輸速度與覆蓋寬度。',
      en: 'Nearly blind army ants march out along sleek supply trunks before fanning violently into sweeping multi-meter fronts that flush hidden insects from leaf litter. Pair narrow highways behind with broad sweeping nets ahead.'
    },
    note: {
      zh: '數十種隨行的蟻鳥（antbirds）甚至專靠追蹤行軍蟻推進扇面撿食逃命驚起的昆蟲維生。',
      en: 'Dozens of specialist antbird species trail the moving fan front, snapping up fleeing invertebrates.'
    },
    query: 'Eciton burchellii army ant swarm raid fan front antbirds'
  },
  {
    id: 'prairie-dog-dialect-spatial',
    title: { zh: '土撥鼠警報能區分衣著顏色與高度', en: 'Prairie Dog Descriptive Alarms' },
    sci: 'Cynomys gunnisoni',
    field: { zh: '壓縮語意', en: 'Rich Compression' },
    tag: 'collective',
    body: {
      zh: '草原土撥鼠面對不同掠食者時，單一短促吠叫裡居然能同時編碼「物種（人/郊狼/老鷹）、高矮體型、甚至入侵者衣服顏色與逼近速度」，讓群體不必抬頭就能精準決定鑽深洞還是原地觀望。高資訊密度警報能節省寶貴的集體誤動作成本。',
      en: 'Gunnison’s prairie dogs pack astonishing detail inside crisp alarm barks—encoding predator species, height, speed, and even human shirt color—so listeners match escape depth without peeking. Rich concise alerts slash wasteful false panic.'
    },
    note: {
      zh: 'Slobodchikoff 等實驗透過頻譜分析與錄音回放確認同種警報在不同顏色衣著條件下呈現可重複頻率偏移。',
      en: 'Acoustic playback confirmed distinct escaping stances triggered by species-specific frequency patterns.'
    },
    query: 'Gunnison prairie dog alarm call color size Slobodchikoff'
  },
  {
    id: 'dolphin-signature-alliance-share',
    title: { zh: '海豚雄性結成多層次二三級幫派聯盟', en: 'Dolphin Nested Multi-Level Alliances' },
    sci: 'Tursiops · First/second/third order',
    field: { zh: '多層協作', en: 'Nested Coalitions' },
    tag: 'collective',
    body: {
      zh: '澳洲鯊魚灣雄性海豚不單有兩三隻的親密小隊，還能進一步將小隊併入十四隻以上的二級陣線，甚至跨陣線形成三級政治合作網路對抗外敵。在人類以外的動物界，把信任關係編排為巢狀多層結構能同時享有彈性與規模力量。',
      en: 'Shark Bay male dolphins nest alliances three tiers deep: tight pairs or trios form larger battle teams that themselves join overarching multi-group coalitions. Nested trust tiers reconcile tight personal reliability with large-scale force.'
    },
    note: {
      zh: 'Connor et al., PNAS (2022) 記錄逾百隻海豚三十年社交追蹤，證實其聯盟層級複雜度媲美靈長類。',
      en: 'Connor et al., PNAS (2022) documented the richest non-human multi-level alliance web ever mapped.'
    },
    query: 'Shark Bay dolphin multi-level alliance Connor 2022 PNAS'
  },
  {
    id: 'leafcutter-fungus-crop-rotation',
    title: { zh: '切葉蟻依菌圃回饋決定採哪片葉子', en: 'Leafcutter Fungus-Guided Harvest' },
    sci: 'Atta · Delayed negative feedback',
    field: { zh: '需求拉動', en: 'Pull-Based Supply' },
    tag: 'collective',
    body: {
      zh: '切葉蟻採的樹葉根本不是給自己吃，而是拿去餵養地下真菌；一旦某種樹葉裡含防禦毒素害真菌稍微「不舒服」釋放拒絕訊號，外出採葉隊伍在數小時內就會全面拉黑該樹種改採別株。用下游產線的健康回饋動態過濾上游採購清單。',
      en: 'Leafcutters do not eat leaves—their underground fungus does; if toxic leaves stress the crop, faint fungal warning cues prompt ants within hours to blacklist that exact tree species across the whole colony. Wire upstream intake directly to downstream health signals.'
    },
    note: {
      zh: 'Herz et al. 與 Ridley et al. 實驗證明就算給葉片塗上無害痕跡但令真菌不適的殺菌劑，工蟻也會在 24 小時內記住拒採。',
      en: 'Ridley et al. (1996) tracked rapid colony-wide rejection of toxic host trees signaled purely by fungal stress.'
    },
    query: 'leafcutter ant fungus garden feedback avoid plant toxicity Ridley'
  },
  {
    id: 'penguin-huddle-merge-defrost',
    title: { zh: '南極企鵝團在嚴風下依表面積比例收縮', en: 'Huddle Packing Surface Scaling' },
    sci: 'Aptenodytes · Min perimeter',
    field: { zh: '幾何防禦', en: 'Perimeter Defense' },
    tag: 'collective',
    body: {
      zh: '體溫散熱取決於暴露在風雪裡的「邊界長度」，人數越多的企鵝群體人均散熱周長便按 1/√N 急劇下降。這也是為何小型孤立團隊最容易失溫崩潰，而匯聚達一定臨界人數後抗寒效率會產生質變跳升。',
      en: 'Exposed windchill tracks perimeter length rather than headcount, so per-bird heat loss shrinks roughly as 1/√N as huddles grow. Small isolated groups freeze fast; crossing critical cluster mass unlocks dramatic per-capita margin.'
    },
    note: {
      zh: 'Gilbert et al. (2006) 記錄帝王企鵝大團核心區溫度甚至比外部零下氣溫高出逾五十度。',
      en: 'Core huddle pockets reach surprisingly balmy temperatures exceeding 20°C–30°C even in roaring blizzards.'
    },
    query: 'emperor penguin huddle thermal savings perimeter Gilbert 2006'
  },
  {
    id: 'bee-comb-wax-team-festoon',
    title: { zh: '蜜蜂互相拉手結「花綵簾」控溫分泌蠟', en: 'Honeybee Wax-Building Festoons' },
    sci: 'Apis mellifera · Festoon chains',
    field: { zh: '臨時鷹架', en: 'Temp Scaffolding' },
    tag: 'collective',
    body: {
      zh: '開始擴建新蜂脾前，成百上千隻年輕工蜂會互扣腿足在半空中吊出垂簾狀「蜂鏈」，一方面穩定內部局地熱溫讓腹部分泌出軟蠟片，另一方面順道當成測量巢距與垂準線的活體鷹架。準備環境條件往往比強行施工更關鍵。',
      en: 'Before laying new comb, honeybees hang together in living draped chains (festoons) warming the air just right for wax glands to secrete fresh scales while forming instant geometric scaffolding. Condition the workspace right before fabrication starts.'
    },
    note: {
      zh: '蜜蜂每生產一公斤蜂蠟約需消耗六至八公斤蜂蜜，因此對建屋環境溫度與結構精省要求極為苛刻。',
      en: 'Bees burn ~6–8 kg of honey per kg of wax forged, making thermal conditioning vital for thrift.'
    },
    query: 'honeybee festooning wax building temperature scaffolding'
  },
  {
    id: 'meerkat-teaching-live-scorpion',
    title: { zh: '狐獴分階段遞給幼崽卸毒與活蠍子', en: 'Meerkat Scaffolded Teaching' },
    sci: 'Suricata · Progressive difficulty',
    field: { zh: '漸進訓練', en: 'Scaffolded Learning' },
    tag: 'collective',
    body: {
      zh: '成年狐獴教幼崽吃劇毒蠍子從不直接塞給牠一隻猛獸，也不自己永遠代勞：最先拔掉尾刺弄死、長大些給卸毒活蠍、最後才讓牠面對完整活體。依學員當前熟練度動態調整挑戰難度，才是真正高效率的能力轉移。',
      en: 'Adult meerkats teach pups to handle venomous scorpions along a tailored curriculum: dead ones first, then live defanged prey, and finally fully armed threats once older. Scaffolding challenge strictly to readiness builds competence safely.'
    },
    note: {
      zh: 'Thornton & McAuliffe, Science (2006) 透過剪刺實驗證實成獸是根據幼崽的叫聲成熟度即時決定是否卸除蠍刺。',
      en: 'Thornton & McAuliffe (2006) proved adults dynamically adjust prey danger based on pup age cues.'
    },
    query: 'meerkat teaching scorpion stinger Thornton McAuliffe 2006 Science'
  },
  {
    id: 'wasp-swarm-trail-mark',
    title: { zh: '無蜂后社會蜂群藉短距標記同步搬遷', en: 'Swarm Trail-Marking Handoff' },
    sci: 'Apis · Nasonov scent plume',
    field: { zh: '群體導航', en: 'Guided Migration' },
    tag: 'collective',
    body: {
      zh: '整團上萬隻離巢分蜂在空中亂飛搬往新樹洞時，其中知道路線的偵察蜂只佔不到百分之五；牠們一面沿著飛道高頻往復「高速穿行」領飛，抵達入口後更集體翹腹釋放納氏腺引導費洛蒙。只要少數知情領袖訊號夠明確，就能穩穩牽引整團盲目群眾抵達新家。',
      en: 'As 10,000 honeybees lift off to relocate, fewer than 5% know the destination: scouts streak repeatedly forward through the airborne cloud as visible guides, then release Nasonov homing scent right at the doorway. Clear cues from a tiny informed slice steer vast crowds reliably.'
    },
    note: {
      zh: 'Beekman et al. (2006) 與 Schultz et al. (2008) 追蹤證實僅 3–5% 飛速穿行偵察蜂就能精準導航整座蜂群飛行數公里。',
      en: 'Only ~3–5% streaking scouts keep the entire airborne swarm cleanly on course across kilometers.'
    },
    query: 'honeybee swarm airborne guidance streaking scouts Nasonov'
  },
  {
    id: 'ant-nest-plug-night-shift',
    title: { zh: '部分沙漠蟻日落集體石塞巢門防夜盜', en: 'Ant Nighttime Door Sealing' },
    sci: 'Forelius pusillus · Sacrifice shift',
    field: { zh: '封鎖安全', en: 'Perimeter Lockdown' },
    tag: 'collective',
    body: {
      zh: '黃昏結束覓食後，部分巴西沙蟻會在巢口用沙粒封門隔絕外敵與冷風，但總有最後幾隻負責把最後幾粒外沙撫平的工蟻被刻意「鎖在門外」過夜，換取全巢整夜安穩零侵入。極端脆弱邊界有時需付出少數守夜人代價封死通道。',
      en: 'Every dusk Forelius ants plug nest holes flush against predators, leaving a handful of workers outside smoothing the final sand grains overnight so the entire nest sleeps airtight. Hard airlock discipline sacrifices margin at the outer gate to save the core.'
    },
    note: {
      zh: 'Tofilski et al., American Naturalist (2008) 觀察許多留守外門工蟻翌晨便已冷斃失蹤，展現罕見的單夜終局崗位。',
      en: 'Tofilski et al. (2008) documented the final exterior smoothing shift—many workers perish before dawn.'
    },
    query: 'Forelius pusillus ant door closing sacrifice Tofilski 2008'
  },
  {
    id: 'starling-flock-turn-edge-first',
    title: { zh: '椋鳥急轉先從邊緣個體開始發動', en: 'Starling Turn Initiation at Edges' },
    sci: 'Attagna et al. · Boundary steering',
    field: { zh: '邊緣響應', en: 'Edge Triggering' },
    tag: 'collective',
    body: {
      zh: '高速影像重建證實椋鳥群空中大轉彎通常並非從胖大的中心發起，而是由離威脅最近、視野最清朗的外緣幾隻鳥先啟動，隨後幾十毫秒內以恆定轉向波橫掃全團。讓最前線感官節點擁有即刻發起權，才能壓低整體閃避延遲。',
      en: 'High-speed stereo reconstruction shows sharp murmuration turns launch near outer perimeter birds spotting danger first, propagating across the entire flock at constant wave speeds. Grant frontline observers immediate trigger rights to kill lag.'
    },
    note: {
      zh: 'Attanasi et al., Nature Physics (2014) 發現轉向資訊傳播並未隨距離快速衰減，反而呈無阻尼線性波速擴散。',
      en: 'Attanasi et al. (2014) measured nearly lossless directional wave transfer sweeping across entire flocks.'
    },
    query: 'starling flock turn wave propagation Attanasi 2014 Nature Physics'
  },
  {
    id: 'chimpanzee-drum-tree-buttress',
    title: { zh: '黑猩猩敲打空心板根發遠距個人簽名', en: 'Chimpanzee Buttress-Root Drumming' },
    sci: 'Pan troglodytes · Low-frequency thump',
    field: { zh: '低頻通訊', en: 'Acoustic Signatures' },
    tag: 'collective',
    body: {
      zh: '茂密雨林視距極短，雄性黑猩猩特意挑選共振絕佳的熱帶巨木薄板根猛烈拍敲出獨特個人節奏，藉低頻繞射穿越樹木傳送逾一公里向分散同伴報平安與位置。借用天然環境共鳴器能大幅放大自身訊號覆蓋半徑。',
      en: 'Where rainforest vines choke sightlines, male chimpanzees select resonant thin buttress roots as wooden drums—beating personal rhythmic signatures heard over a kilometer away. Tapping ambient resonators multiplies modest signal power.'
    },
    note: {
      zh: 'Eleuteri et al. (2022) 確認每隻成年雄猩猩具有高度辨識度且隨移動狀態微調的專屬鼓點。',
      en: 'Acoustic analysis revealed distinct individual drumming styles carrying real-time context through forests.'
    },
    query: 'chimpanzee buttress root drumming individual signature Eleuteri'
  },
  {
    id: 'bee-scout-unbiased-error-check',
    title: { zh: '蜂群依多次重複驗證而非單次好消息', en: 'Honeybee Repeated-Visit Verification' },
    sci: 'Threshold consensus filter',
    field: { zh: '二次驗收', en: 'Multi-Pass Checks' },
    tag: 'collective',
    body: {
      zh: '偵察蜂第一次發現疑似好樹洞時不會盲目拉全群遷徙，往往先自己多返還複檢並帶幾位獨立同伴親眼驗貨，唯有夠多獨立樣本都越過滿意線才進入搬家程序。用獨立二次複查把單一感測器幻覺擋在門外。',
      en: 'No single honeybee scout sparks a move after one glance: scouts re-inspect candidates and bring fresh peers to evaluate independently before quorum builds. Multi-pass independent checks filter lucky flukes and bad reads.'
    },
    note: {
      zh: 'Seeley 指出這項繁複共識機制把誤搬進潮濕漏水爛洞的災難機率壓到趨近於零。',
      en: 'Thomas Seeley’s decade of swarm studies showed false-positive nest picks drop near zero under quorum gates.'
    },
    query: 'honeybee nest quorum independent inspection Seeley Honeybee Democracy'
  },
  {
    id: 'dolphin-signature-help-rescue',
    title: { zh: '群居鯨豚托舉受傷呼吸失能同伴上浮', en: 'Cetacean Epimeletic Rescue' },
    sci: 'Epimeletic helping behavior',
    field: { zh: '互助保險', en: 'Mutual Rescue' },
    tag: 'collective',
    body: {
      zh: '海豚與抹香鯨遇見重傷失能或剛出生呼吸困難的同伴時，常有夥伴潛入下方合力將牠頂托至海面換氣，即使短期拉低全隊航速也不急著離去。在長期互動緊密的互助小圈內，救回一名高價值老隊友遠比丟棄他划算。',
      en: 'Dolphins and whales sometimes buoy wounded or newborn podmates to the surface for air—holding them aloft at real speed and stamina cost. Inside tight high-trust pods, salvaging an experienced ally pays back over decades.'
    },
    note: {
      zh: '相關照護行為（epimeletic behavior）亦偶爾溢出延伸向人類泳客或其他物種，顯示同盟辨識採取較寬鬆保守策略。',
      en: 'Because failing to rescue kin hurts deeply, generous rescue heuristics occasionally spill over to strangers.'
    },
    query: 'dolphin epimeletic helping behavior lifting injured surface'
  },
  {
    id: 'fish-school-split-rejoin-flash',
    title: { zh: '魚群遇突襲上演「噴泉效應」分合躲避', en: 'Fish Fountain-Effect Split' },
    sci: 'Flash expansion · Re-merge',
    field: { zh: '分合閃避', en: 'Split-and-Merge' },
    tag: 'collective',
    body: {
      zh: '大魚衝穿魚群中心時，魚群並不傻傻朝單一方向死擠，而是瞬間裂開成左右兩股弧流繞回捕食者身後重新縫合（噴泉效應）。面對無法正面擋住的巨型衝擊，從中裂開讓它撲空再重聚無損最安全。',
      en: 'When a shark lunges straight through a bait ball, fish snap open cleanly into two sweeping arcs that curl around behind the attacker and rejoin intact (fountain effect). Parting gracefully beats resisting unstoppable momentum.'
    },
    note: {
      zh: '搭配瞬時銀閃「爆裂擴張」（flash expansion），讓掠食者大腦視覺預測系統瞬間喪失鎖定目標。',
      en: 'Paired with blinding silver flash expansions that briefly overload predator target-tracking loops.'
    },
    query: 'fish school fountain effect flash expansion predator avoidance'
  },
  {
    id: 'ant-bridge-no-ego-turnover',
    title: { zh: '火蟻浮筏上層下層角色持續流動輪換', en: 'Fire Ant Raft Vertical Churn' },
    sci: 'Dynamic layer rotation',
    field: { zh: '壓力分攤', en: 'Churn Equity' },
    tag: 'collective',
    body: {
      zh: '在漂流浮筏裡，若同一批螞蟻永遠當底盤浸水便會抽筋窒息；實驗追蹤揭示底層與上層個體其實不斷悄悄交換層位，分擔淹水與日曬兩種苦差。讓高風險底層位子動態流動，才能避免關鍵基石提前崩壞。',
      en: 'Bottom-layer fire ants bracing a floating raft do not stay pinned forever—steady upward cycling rotates soaked ants dry while fresh teammates shoulder wave duty. Fluid role rotation keeps foundational layers from burning out early.'
    },
    note: {
      zh: '有趣的是實驗也發現卵與幼蟲總是被穩穩護在最乾燥舒適的頂層中央不受水流沖刷。',
      en: 'While adult roles cycle continuously, queen and fragile brood remain carefully shielded high and dry.'
    },
    query: 'fire ant floating raft layer rotation buoyancy Vernerey'
  },
  {
    id: 'social-spider-caste-bias',
    title: { zh: '部分群居動物依飢餓程度調整共享容忍', en: 'Hunger-Gated Sharing Tolerance' },
    sci: 'Resource-dependent generosity',
    field: { zh: '情境倫理', en: 'Context-Bound Sharing' },
    tag: 'collective',
    body: {
      zh: '即使高度合作的群體，分享意願也不是寫死的無條件美德，而高度綁定在族群當下的資源盈餘與未來預期上：豐年大方分享鞏固聯盟，連續大荒時則優先保護自身核心繁殖單元。把規則設計成資源敏感曲線，系統才不會在冬天一起餓死。',
      en: 'Even remarkably cooperative species flex generosity dynamically against scarcity: flush seasons widen open sharing to cement ties, whereas prolonged famines tighten circles onto core survival units. Adaptive rules outlast rigid idealism.'
    },
    note: {
      zh: '這也呼應許多田野生態學對互助群體「豐年互惠、荒年邊界縮緊」的普遍觀察。',
      en: 'Observed broadly across cooperative mammals, birds, and social insects during extreme droughts.'
    },
    query: 'resource scarcity cooperation generosity threshold animal ecology'
  },
  {
    id: 'bird-formation-leader-rotation',
    title: { zh: '隱䴉 V 字領飛者與追隨者精準互換時間', en: 'Ibis Fair Turn-Taking Leaders' },
    sci: 'Geronticus eremita · Pairwise swap',
    field: { zh: '對稱輪班', en: 'Exact Reciprocity' },
    tag: 'collective',
    body: {
      zh: '追蹤長途遷徙隱䴉發現，領頭破風最累的位置並非一直由同一位倒楣鬼承擔，而是兩兩配對「我幫你破風一分鐘、你回報我一分鐘」維持驚人等價交換，有效防止有人永遠搭便車。公平雙向輪替才能撐住超長程耐力戰。',
      en: 'Migrating northern bald ibises swap exhausting lead slots directly in strict tit-for-tat pairs—matching time spent trailing in free upwash nearly minute-for-minute with time spent breaking wind up front. Balanced pacing beats hero burnout.'
    },
    note: {
      zh: 'Voelkl et al., PNAS (2015) 用 GPS 秒級記錄確認雙向對稱破風輪替是鳥群克服搭便車難題的關鍵。',
      en: 'Voelkl et al., PNAS (2015) documented direct reciprocal turn-taking inside real flying flocks.'
    },
    query: 'northern bald ibis turn taking reciprocity V formation Voelkl 2015'
  },
  {
    id: 'bacteria-swarming-surfactant',
    title: { zh: '細菌同步分泌滑潤劑擴張群體版圖', en: 'Swarming Bacteria Surfactant Push' },
    sci: 'Pseudomonas · Rhamnolipids',
    field: { zh: '共創通道', en: 'Shared Infrastructure' },
    tag: 'collective',
    body: {
      zh: '單顆細菌無法跨越乾硬洋菜盤表面，但數百萬隻聚在一起便齊力分泌鼠李糖脂降低表面張力並拉來水分，鋪開一道高速滑水毯帶大家齊步向外擴張。個體造不出的新環境，靠集體同步貢獻微小介面投資就能開路。',
      en: 'Lone bacteria stall on dry agar, yet dense crowds collectively secrete soapy surfactants that lower surface tension and summon moisture films so everyone surges outward together. Shared micro-investments unlock otherwise impassable terrain.'
    },
    note: {
      zh: '若群體中混入太多只享受滑潤劑卻拒絕分泌的「偷懶突變株」，整片擴張前線反而會減速卡死。',
      en: 'Excessive non-producing cheaters slow whole-colony swarming, showcasing classic public-goods trade-offs.'
    },
    query: 'swarming bacteria surfactant collective motility public goods'
  },
  {
    id: 'slime-mold-fusion-memory-transfer',
    title: { zh: '黏菌融合成一體可直接合併學習記憶', en: 'Physarum Memory Fusion Sharing' },
    sci: 'Physarum · Habituation transfer',
    field: { zh: '知識融合', en: 'Direct State Merge' },
    tag: 'collective',
    body: {
      zh: '實驗訓練一隻黏菌「習慣並不再害怕」低濃度奎寧苦味障礙後，只要讓牠與未受訓的另一隻黏菌融合接通管網，未受訓者瞬間就「學會」了無視障礙。當系統允許直接合併共享狀態快取，整體經驗傳播就能繞過緩慢教學。',
      en: 'After one slime mold habituates to cross harmless bitter quinine, fusing its body briefly with a naive peer transfers that calm habit directly into the newcomer. Direct shared-state sync leaps far past slow step-by-step tutoring.'
    },
    note: {
      zh: 'Vogel & Dussutour, Proc. R. Soc. B (2016) 證實無神經系統的多頭絨泡菌也能藉由物質融合跨個體移轉習慣化行為。',
      en: 'Vogel & Dussutour (2016) demonstrated habituation transfer straight through fused aneural tubes.'
    },
    query: 'Physarum habituation transfer fusion Vogel Dussutour 2016'
  },
  {
    id: 'leafcutter-ant-traffic-mirror',
    title: { zh: '蟻巢窄門依交通方向交替脈衝放行', en: 'Ant Alternation at Pinch Points' },
    sci: 'Bidirectional burst waves',
    field: { zh: '交替放行', en: 'Burst Alternation' },
    tag: 'collective',
    body: {
      zh: '狹窄樹枝或窄道只容單隻通過時，往返行軍蟻並不會迎面硬撞，反而自發形成「十幾隻進、十幾隻出」的交替脈衝波浪通行，像極無電子燈號卻自動協調的單線道交通燈。簡單碰撞退讓即可湧現高效時分多工。',
      en: 'Across narrow twig bridges too tight for passing, two-way ant streams naturally flip into alternating clusters—a dozen inbound, then a dozen outbound—like self-timed traffic signals with zero controllers. Simple yield delays create smooth turn-taking.'
    },
    note: {
      zh: '與通訊系統的半雙工（half-duplex）動態輪流發言邏輯如出一轍。',
      en: 'Physical counterpart to half-duplex burst arbitration on constrained single-wire links.'
    },
    query: 'ant narrow bridge alternating burst traffic bidirectional flow'
  },
  {
    id: 'honeybee-winter-cluster-contract',
    title: { zh: '蜜蜂冬團隨氣溫反比收縮保核心 30°C', en: 'Honeybee Dynamic Thermal Cluster' },
    sci: 'Variable cluster radius',
    field: { zh: '彈性打包', en: 'Elastic Clustering' },
    tag: 'collective',
    body: {
      zh: '深冬缺乏蜜源也不開空調，蜜蜂聚集形成空心球殼狀「越冬團」：氣溫越驟降外殼工蜂越往裡收縮壓密降低散熱表面積，暖陽露臉便鬆開透氣，讓蜂后穩安於溫暖球心度冬。隨外部威脅強度連續收放邊界密度，比硬蓋死牆節能得多。',
      en: 'Through freezing winters honeybees tighten or expand living clusters continuously as mercury falls or climbs—dense insulating shell outside, gently buzzing core around the queen inside. Breathing density tracks stress smoothly without rigid masonry.'
    },
    note: {
      zh: '即使外界跌至零下二十度，蜂團中心依舊能維持約 20–30°C 以上的穩定存活區間。',
      en: 'Central zones stay surprisingly warm while outer insulation bees rotate inward slowly before chilling fatally.'
    },
    query: 'honeybee winter cluster thermoregulation shrinking surface area'
  },
  {
    id: 'orca-beach-wave-wash-hunt',
    title: { zh: '虎鯨齊頭擺尾掀浪沖落冰上獵物', en: 'Orca Wave-Wash Teamwork' },
    sci: 'Orcinus orca · Type B pack',
    field: { zh: '同步放大', en: 'Constructive Surge' },
    tag: 'collective',
    body: {
      zh: '南極冰緣的特定虎鯨家族並肩齊游猛然拍尾製造同相巨浪，把單獨一條鯨魚根本無法碰觸的浮冰海豹整隻沖下海面。四份分開的力道只是小水花，相位嚴格對齊疊加後便足以突破原本穩如磐石的防線。',
      en: 'Antarctic pack-ice orcas swim shoulder-to-shoulder pitching flukes together to build one towering constructive wave that sweeps seals cleanly off heavy floes. Phase-aligned teamwork breaks defenses impervious to solo force.'
    },
    note: {
      zh: 'Pitman & Durban (2012) 長期記錄此需經過長年訓練與母教子的高難度合作獵技文化。',
      en: 'Filmed and analyzed by Pitman & Durban (2012) as a culturally taught precision hunting sequence.'
    },
    query: 'Antarctic orca wave washing seal Pitman Durban 2012'
  },
  {
    id: 'starling-murmuration-dusk-safety',
    title: { zh: '鳥群集結不是尋美食常為夜間抗敵兼保溫', en: 'Roost Aggregation Multi-Payoff' },
    sci: 'Communal roost trade-offs',
    field: { zh: '多重收益', en: 'Stacked Payoffs' },
    tag: 'collective',
    body: {
      zh: '傍晚數萬隻八哥與椋鳥從四面八方飛往同一座樹林或橋樑共眠，看似增加暴露與糞便傳病風險，卻能一口氣換取夜間防禦、情報交換與微氣候升溫三重好處。當多項低門檻紅利疊加超過邊際擁塞成本，大型節點就會自發凝聚。',
      en: 'Thousands of starlings and swallows pack into loud communal roosts every sunset despite crowding costs—reaping stacked predator defense, foraging cues, and micro-climate warmth together. Hubs persist wherever pooled perks outweigh congestion drag.'
    },
    note: {
      zh: '但現代過度集中也常使都市高燈光建築區成為候鳥夜間碰撞與噪音爭議熱點。',
      en: 'Artificial night light now pulls migrating birds fatally into bright urban glass towers around roosts.'
    },
    query: 'communal bird roost benefits dilution thermal information center'
  },
  {
    id: 'honeybee-waggle-noise-averaging',
    title: { zh: '蜂群同時聽多位偵察員回報平均後消除個人飛行誤差', en: 'Waggle-Dance Error Averaging' },
    sci: 'Apis mellifera · Angle pooling',
    field: { zh: '多源校準', en: 'Sensor Averaging' },
    tag: 'collective',
    body: {
      zh: '單隻蜜蜂在側風中飛行偶爾會把花源方向記偏幾度；但新出勤工蜂常常同時觀摩好幾位不同偵察蜂的搖擺舞取折衷平均角度，意外把個別噪訊抵消讓整群精準直落花叢。彙整多條獨立且微偏的觀測，比盲信單一精英報告穩健得多。',
      en: 'Individual bees return slightly skewed by gusty crosswinds, so waiting recruits often sample multiple dancers together and average angles—washing out noisy outliers into crisp flight bearings. Pooled modest reads beat worshipping one lone scout.'
    },
    note: {
      zh: 'Couzin 等與 Tanner & Visscher (2006) 分析驗證多舞者取樣大幅壓低集體尋花偏航方差。',
      en: 'Averaging noisy vector estimates turns imperfect workers into a remarkably sharp compass crowd.'
    },
    query: 'honeybee waggle dance averaging directional error pooling'
  },
  {
    id: 'jackdaw-roost-takeoff-quorum',
    title: { zh: '寒鴉清晨集體起飛前靠鳴叫音量當投票表決器', en: 'Jackdaw Chorus Takeoff Quorum' },
    sci: 'Corvus monedula · Acoustic vote',
    field: { zh: '聲量表決', en: 'Chorus Consensus' },
    tag: 'collective',
    body: {
      zh: '冬天數百隻寒鴉擠在樹梢準備齊飛去覓食，誰也不想單獨先飛成為游隼靶心；於是牠們開始互相叫喊拉高合唱音量，唯有總叫聲強度與增長斜率越過共識門檻時整群才在三秒內同時炸空起飛。用低成本疊加音量作為即時表決條，讓群體零延遲同步出發。',
      en: 'Hundreds of roosting jackdaws avoid launching solo into waiting hawks by ramping collective chatter until total chorus volume crosses a consensus cliff—erupting skyward together seconds later. Aggregate sound meters real-time readiness across big crowds effortlessly.'
    },
    note: {
      zh: 'Dibnah et al., Current Biology (2022) 以高靈敏麥克風陣列錄音證實「叫聲增速」直接預言幾秒後的集體起飛瞬間。',
      en: 'Dibnah et al. (2022) proved chorus volume acceleration—not random leaders—launches winter departures.'
    },
    query: 'jackdaw chorus takeoff quorum voting Dibnah 2022 Current Biology'
  },

  // === Ecology & Cascades (expanded) (+110) ===
  {
    id: 'mangrove-blue-carbon-vault',
    title: { zh: '紅樹林缺氧泥層封存百年藍碳', en: 'Mangrove Anoxic Blue-Carbon Sink' },
    sci: 'Coastal organic burial',
    field: { zh: '碳循環', en: 'Carbon Cycling' },
    tag: 'ecology',
    body: {
      zh: '紅樹林雖然面積不到全球陸域的百分之一，卻憑潮水浸淹製造缺氧泥層壓慢腐爛速度，封存的單位面積有機碳竟可達熱帶雨林數倍。減慢輸出端衰減率，比單靠盲目拉高輸入端產能更能長期累積儲備。',
      en: 'Covering a tiny sliver of coastlines, mangrove swamps pack astonishing carbon per hectare because tidal waterlogging starves decay microbes of oxygen. Slowing leakage out of storage often dwarfs boosting raw inflow.'
    },
    note: {
      zh: '與海草床、鹽沼並列全球三大「藍碳生態系」；一旦抽乾圍墾，封存千年的有機碳會在數年內重新氧化排入大氣。',
      en: 'Draining tidal soils re-exposes centuries of locked carbon to oxygen, flipping sinks straight into emitters.'
    },
    query: 'mangrove blue carbon sequestration anoxic soil Donato 2011'
  },
  {
    id: 'sahara-dust-amazon-phosphorus',
    title: { zh: '撒哈拉塵暴跨越洋面餵養亞馬遜', en: 'Sahara Dust Fertilizing the Amazon' },
    sci: 'Bodelé Depression → P flux',
    field: { zh: '跨洲輸送', en: 'Telecoupled Flux' },
    tag: 'ecology',
    body: {
      zh: '遠在非洲的古乾湖盆地每年被強風捲起數千萬噸含磷沙塵，橫渡大西洋精準補回亞馬遜雨林遭暴雨沖刷流失的關鍵礦質。世上毫無真正孤立的系統，一邊荒漠的風蝕常是另一邊雨林的遠端補給線。',
      en: 'Winds scoop phosphorus-rich ancient lake dust off Africa’s Bodélé Depression and sweep it across the Atlantic, replacing mineral losses leached from Amazon rainforests by relentless rain. Barren deserts silently subsidize distant jungles.'
    },
    note: {
      zh: 'Yu et al., Geophys. Res. Lett. (2015) 以衛星雷射雷達量化每年跨洋落塵量與雨林磷流失量大致在同一數量級。',
      en: 'CALIPSO satellite tracks (Yu et al. 2015) linked Saharan dust pulses directly to Amazon phosphorus balance.'
    },
    query: 'Sahara dust Amazon phosphorus Bodele Depression Yu 2015'
  },
  {
    id: 'shark-reef-landscape-of-fear',
    title: { zh: '鯊魚不靠吃光獵物而靠「恐懼地圖」護草', en: 'Shark Landscape of Fear Seagrass' },
    sci: 'Galeocerdo cuvier · Fear cascade',
    field: { zh: '行為級聯', en: 'Behavioral Cascade' },
    tag: 'ecology',
    body: {
      zh: '澳大利亞鯊魚灣裡，虎鯊光靠存在就能把海龜與儒艮嚇離視野不佳的淺海草中心，讓海草床避免被連根啃光而維持生物棲地與碳匯。高階威懾者不必出手擊殺太多對象，只要改變風險地圖就能保護底層基建。',
      en: 'In Shark Bay, tiger sharks protect seagrass meadows mostly by presence—scaring dugongs and turtles out of blind dense zones before roots are grazed bare. Shifting perceived risk preserves infrastructure far cheaper than constant culling.'
    },
    note: {
      zh: 'Heithaus et al. 長期研究證實「恐懼景觀」（landscape of fear）在海洋與陸域食物網皆具深遠塑造力。',
      en: 'Heithaus et al. tracked seasonal turtle avoidance matching tiger shark abundance strictly across habitat edges.'
    },
    query: 'tiger shark landscape of fear seagrass dugong Heithaus'
  },
  {
    id: 'ant-acacia-bodyguard-mutualism',
    title: { zh: '金合歡樹供糖宿換來螞蟻貼身保安', en: 'Acacia–Ant Guard Symbiosis' },
    sci: 'Vachellia · Pseudomyrmex',
    field: { zh: '防禦外包', en: 'Outsourced Defense' },
    tag: 'ecology',
    body: {
      zh: '中美洲金合歡放棄自行合成大量昂貴苦毒生物鹼，改用空心大刺當宿舍、分泌含糖花外蜜腺與營養粒雇傭兇猛樹蟻，替自己驅逐鹿象啃食與周邊藤蔓競爭。核心專注光合產能，安全防護外包給專業夥伴。',
      en: 'Swollen-thorn acacias house fierce Pseudomyrmex ants inside hollow thorns and pay them in nectar and protein nodules to patrol bark, biting browsers and clipping rival vines. Outsource specialized security to stay lean at core production.'
    },
    note: {
      zh: 'Janzen (1966) 實驗移除螞蟻後，金合歡幾個月內便迅速遭蟲啃光並被鄰近植物纏蓋枯死。',
      en: 'When Janzen (1966) removed ants, unprotected acacias quickly collapsed under herbivores and shading vines.'
    },
    query: 'swollen thorn acacia Pseudomyrmex ant mutualism Janzen 1966'
  },
  {
    id: 'sea-grass-sand-trapping-water',
    title: { zh: '海草減緩流速沉砂反向改善自家透光', en: 'Seagrass Positive Optical Feedback' },
    sci: 'Zostera marina · Self-facilitation',
    field: { zh: '生態回饋', en: 'Self-Reinforcing' },
    tag: 'ecology',
    body: {
      zh: '濁水本來淹死海草，但只要海草長出足夠密度的叢林，柔韌葉片便壓緩水流讓泥沙沉落、水質轉清澈，反而迎來更多陽光讓自己長得更茂密。許多好系統必須先跨過一段「臨界規模門檻」，才能啟動正向飛輪。',
      en: 'Turbid water chokes sparse shoots, yet once seagrass beds pass critical density they brake currents, trap silt, and clarify the water column—inviting bright sunlight to fuel faster expansion. Systems often need a startup mass to ignite helpful loops.'
    },
    note: {
      zh: '但也代表一旦水汙染或船錨挖破臨界點，反過來會迅速墮入「混濁無草」的難逆低谷態（alternative stable state）。',
      en: 'Crossing back below density thresholds flips bays sharply into persistent bare-mud states.'
    },
    query: 'seagrass turbidity positive feedback alternative stable state'
  },
  {
    id: 'oyster-reef-biofilter-clarity',
    title: { zh: '牡蠣礁消波護岸兼濾淨整座河口', en: 'Oyster Reef Ecosystem Multi-Role' },
    sci: 'Crassostrea virginica',
    field: { zh: '多元基建', en: 'Stacked Functions' },
    tag: 'ecology',
    body: {
      zh: '活生生的牡蠣礁不但自己層疊膠結長高抵禦海平面微升，更能將沿岸海浪能量削弱並讓每顆成年牡蠣每天濾清數十公升混濁河水。好的基礎設施同時承擔防波、濾水、育魚與固定沉積四重回報。',
      en: 'Living oyster reefs self-cement upward against gentle sea-level rise, soften storm wave energy, nurse juvenile fish, and filter tens of liters of murky estuary water per adult daily. Regenerative infrastructure compounds stacked returns.'
    },
    note: {
      zh: '美國切薩皮克灣歷史上牡蠣礁尚未遭過度開採前，估算數天即可把整座海灣水體循環過濾一遍。',
      en: 'Historical Chesapeake oyster beds once filtered the bay’s entire water volume within days rather than months.'
    },
    query: 'oyster reef filtration ecosystem services Chesapeake shoreline'
  },
  {
    id: 'hippo-grass-silica-silicon-pump',
    title: { zh: '河馬夜食陸草晝排河道牽動河海矽流', en: 'Hippo Grass-to-River Silicon Pump' },
    sci: 'Hippopotamus amphibius',
    field: { zh: '跨界耦合', en: 'Cross-Boundary Flux' },
    tag: 'ecology',
    body: {
      zh: '非洲河馬夜間在草原吃下富含二氧化矽的禾本科牧草，白天泡回河裡排泄，將陸地大量矽素灌進河川並一路送入湖海滋養關鍵浮游矽藻。看似毫無關聯的巨獸日常作息，卻是串連陸地與遠海的隱形輸送帶。',
      en: 'Grazing silica-rich savannah grasses at night and defecating in rivers by day, hippos ferry massive silicon pulses from plains straight into African waterways sustaining diatom webs. Daily habitat commuting links distant ecosystems invisibly.'
    },
    note: {
      zh: 'Schoelynck et al., Science Advances (2019) 實測證實河馬貢獻了馬拉河高達七成以上的生源矽輸送量。',
      en: 'Schoelynck et al. (2019) showed hippos supply >70% of riverine silicon flux along Mara stretches.'
    },
    query: 'hippopotamus silicon pump river diatoms Schoelynck 2019'
  },
  {
    id: 'seabird-guano-coral-reef-boost',
    title: { zh: '海鳥糞肥讓零老鼠島嶼珊瑚長得更快', en: 'Seabird Guano Boosting Coral Reefs' },
    sci: 'Rattus erasure → Reef boost',
    field: { zh: '跨生態連動', en: 'Ridge-to-Reef' },
    tag: 'ecology',
    body: {
      zh: '印度洋查戈斯群島中，沒有外來入侵老鼠的小島滿布海鳥，海量鳥糞氮肥流入淺海，竟讓鄰近礁岩珊瑚生長速度與魚群生物量顯著勝過有鼠荒島。解決海岸水下危機的鑰匙，有時竟藏在陸地上清掉老鼠這件事。',
      en: 'Around Chagos islands kept free of invasive rats, booming seabird colonies drop nitrogen-rich guano that feeds surrounding shallow reefs—lifting coral growth and fish biomass markedly above rat-infested neighbors. Root fixes hide upstream across borders.'
    },
    note: {
      zh: 'Graham et al., Nature (2018) 證實陸地清除入侵鼠類能在數十年尺幅上顯著強化珊瑚礁氣候韌性。',
      en: 'Graham et al., Nature (2018) tied rat eradication straight to boosted coral fish productivity.'
    },
    query: 'seabird guano coral reef rat eradication Graham 2018 Nature'
  },
  {
    id: 'amazon-flying-rivers-transpiration',
    title: { zh: '亞馬遜森林自己造雲形成空中河流', en: 'Amazon Flying Rivers Recycling' },
    sci: 'Biotic moisture recycling',
    field: { zh: '水文循環', en: 'Climate Feedback' },
    tag: 'ecology',
    body: {
      zh: '亞馬遜巨木蒸散的水氣佔了當地總降雨量將近一半，讓水分子像接力一樣從大西洋吹進來落下、蒸發再往安第斯山腳重落數回。足夠龐大的生態體系不再只是氣候的被動消費者，而是自身微氣候的生產者。',
      en: 'Trees across the Amazon transpire moisture back aloft to rain down again five or six times inland—forming sky-borne rivers that rival the Amazon River’s discharge. Healthy scale shifts systems from passive users to climate generators.'
    },
    note: {
      zh: 'Nobre 等人警告當雨林累積砍伐逼近臨界比例時，空中水氣循環斷裂可能加速林地轉化為乾燥莽原。',
      en: 'Deforestation nearing critical thresholds risks breaking moisture recycling toward dry savannah tipping points.'
    },
    query: 'Amazon flying rivers transpiration moisture recycling Nobre'
  },
  {
    id: 'whale-fall-sulfide-oasis',
    title: { zh: '無光深海靠化能細菌繞開陽光建綠洲', en: 'Deep-Sea Chemosynthetic Oases' },
    sci: 'Riftia pachyptila · H₂S symbiosis',
    field: { zh: '能源替代', en: 'Alternative Fuels' },
    tag: 'ecology',
    body: {
      zh: '在陽光絲毫照不到的海平面下三公里，巨型管蟲徹底放棄嘴巴與腸胃，體內裝滿化能合成細菌直接氧化熱泉湧出的硫化氫產糖。沒有陽光就改吃地球地熱化學梯度，任何穩定能量差都能滋養一整套生態圈。',
      en: 'Three kilometers down in pitch blackness, giant tubeworms discard mouths and guts to farm sulfur-oxidizing bacteria fueled by volcanic hydrogen sulfide. Whenever steady chemical gradients exist, life bypasses sunlight entirely.'
    },
    note: {
      zh: '1977 年阿爾文號深潛艇於加拉巴哥海脊首度目擊熱泉生態系，徹底重寫「地球生命全賴太陽能」的舊框架。',
      en: 'Discovered in 1977 aboard Alvin, shattering dogma that all complex ecosystems rely strictly on sunlight.'
    },
    query: 'Riftia pachyptila hydrothermal vent chemosynthesis symbiosis'
  },
  {
    id: 'coral-parrotfish-sand-beach',
    title: { zh: '鸚鵡魚啃藻產砂默默鋪出白色珊瑚灘', en: 'Parrotfish Bioerosion Beach Builder' },
    sci: 'Chlorurus · Reef sediment flux',
    field: { zh: '副產建基', en: 'Byproduct Geology' },
    tag: 'ecology',
    body: {
      zh: '鸚鵡魚啃食礁岩表面藻類時順帶咬下石灰質珊瑚骨，經咽頭齒磨細排泄為潔白珊瑚砂，竟成為許多熱帶珊瑚環礁與渡假白沙灘的主要造島沙源。看似破壞性的日常消化副產，累積千年就疊出一整座海島。',
      en: 'Scraping microalgae off dead coral skeletons, parrotfish grind calcium carbonate into bright sand grains—supplying the lion’s share of white sediment building tropical reef islands. Quiet routine byproducts literally manufacture terrain over centuries.'
    },
    note: {
      zh: '單尾大型隆頭鸚鵡魚一年即可排泄出超過數百公斤至近一公噸的細白珊瑚砂。',
      en: 'A single large parrotfish generates hundreds of kilograms of fresh carbonate beach sand annually.'
    },
    query: 'parrotfish white sand production reef island sediment Perry'
  },
  {
    id: 'lichen-rock-weathering-soil-pioneer',
    title: { zh: '地衣酸蝕裸岩啟動零土壤生態演替', en: 'Lichen First-Soil Weathering' },
    sci: 'Primary ecological succession',
    field: { zh: '拓荒演替', en: 'Pioneer Mechanics' },
    tag: 'ecology',
    body: {
      zh: '冰河退去或火山噴發留下毫無生機的光禿玄武岩後，耐旱地衣率先分泌有機酸溶解岩表礦物並攔截塵埃，死後腐植層替苔蘚、草本與未來森林鋪下第一毫米泥土。最艱難的開拓往往先由低產值卻耐受極限的先鋒默默墊底。',
      en: 'On freshly cooled lava or scraped granite, hardy lichens secrete weak acids and snare windblown dust to etch the first thin crust of soil for mosses and future forests. Fragile empires rest on humble pioneers rewriting raw stone.'
    },
    note: {
      zh: '例如 1963 年海底火山爆發冒出的冰島敘爾特塞島（Surtsey）成為觀察完整初級演替的自然實驗室。',
      en: 'Iceland’s volcanic island Surtsey (born 1963) serves as a living timeline of pioneer colonization.'
    },
    query: 'primary succession lichen rock weathering soil Surtsey'
  },
  {
    id: 'myrmecochory-ant-seed-planting',
    title: { zh: '春花替種子掛油質體請螞蟻送進地下', en: 'Ant Seed-Planting Mutualism' },
    sci: 'Elaiosome · Myrmecochory',
    field: { zh: '精準播種', en: 'Targeted Dispersal' },
    tag: 'ecology',
    body: {
      zh: '紫羅蘭與血根草在種子旁附掛一小塊富含脂肪的油質體當作搬運費，螞蟻興沖沖扛回地下吃掉油塊後，把完好硬殼種子丟在肥沃又避開山火與老鼠的廢料坑裡精準發芽。一點點精準酬勞就能買到地下防空洞級播種服務。',
      en: 'Forest wildflowers glue lipid-rich snacks (elaiosomes) onto seeds so ants haul them safely below ground, nibble the reward, and discard tough seeds inside nutrient-rich fireproof waste pits. Small smart fees purchase precision logistics.'
    },
    note: {
      zh: '全球超過一萬一千種被子植物獨立演化出蟻播種子機制（myrmecochory）。',
      en: 'Evolved independently more than a hundred times across over 11,000 flowering plant species.'
    },
    query: 'myrmecochory ant seed dispersal elaiosome mutualism'
  },
  {
    id: 'masting-oak-predator-satiation',
    title: { zh: '橡樹隔幾年齊步狂結果實撐爆松鼠胃', en: 'Oak Masting Predator Satiation' },
    sci: 'Quercus · Mast seeding cycle',
    field: { zh: '脈衝防禦', en: 'Pulse Saturation' },
    tag: 'ecology',
    body: {
      zh: '如果每年穩定結一樣多橡實，松鼠與象鼻蟲族群就會穩定膨脹吃個精光；橡樹乾脆跨整片森林同步「幾年極荒、一年爆量」，荒年餓瘦食客、豐年用海量種子塞爆牠們食量讓剩餘順利發芽。穩定勻速反而養肥掠食者，脈衝節奏才能突破攔截。',
      en: 'Steady annual acorns simply breed bloated squirrel populations that eat nearly every seed; oaks synchronize lean years to starve consumers before unleashing bumper crops that swamp appetites so survivors sprout. Pulsed delivery beats flat predictability.'
    },
    note: {
      zh: '有趣的是橡樹爆量年隔年也常引發小型鼠類與帶萊姆病壁蝨數量的跨層波動（Ostfeld et al. 1996）。',
      en: 'Mast years ripple cleanly up food webs into mice, ticks, and regional Lyme disease swings (Ostfeld et al. 1996).'
    },
    query: 'oak masting predator satiation synchronization Lyme Ostfeld'
  },
  {
    id: 'janzen-connell-diversity-rule',
    title: { zh: '母樹周圍專一病蟲壓抑讓雨林維持高多樣', en: 'Janzen–Connell Spacing Law' },
    sci: 'Density-dependent mortality',
    field: { zh: '多樣性維持', en: 'Diversity Engine' },
    tag: 'ecology',
    body: {
      zh: '熱帶雨林為何不像溫帶容易出現單一優勢樹種？關鍵在於母樹底下累積大量專一真菌與食葉蟲，讓離父母太近的同種幼苗特別容易陣亡，意外把空位讓給其他不同物種進駐。專一敵害抑制過度集中，竟成了維持百花齊放的隱形守護神。',
      en: 'Why doesn’t one super-tree take over a rainforest? Host-specific pathogens and insects build up fiercely beneath parent crowns, killing nearby lookalike seedlings and handing openings to strangers. Specialized foes guard landscape diversity.'
    },
    note: {
      zh: '由 Daniel Janzen (1970) 與 Joseph Connell (1971) 獨立提出，解釋熱帶超高樹種多樣性的基石理論之一。',
      en: 'Proposed independently by Janzen (1970) and Connell (1971) as a keystone driver of tropical diversity.'
    },
    query: 'Janzen Connell hypothesis tropical tree diversity pathogens'
  },
  {
    id: 'intermediate-disturbance-hypothesis',
    title: { zh: '適度幹擾反而比絕對安靜維持更多物種', en: 'Intermediate Disturbance Balance' },
    sci: 'Connell (1978) · IDH nuance',
    field: { zh: '擾動生態', en: 'Disturbance Balance' },
    tag: 'ecology',
    body: {
      zh: '毫無擾動的棲地常被少數強勢霸主獨佔清場，災難太頻繁又只剩極少數速生雜草存活；適度間隔的小火、落樹或浪蝕反而不斷清出舞台讓多樣性維持高點。絕對平穩不一定最健康，可控小洗牌才能抑制僵化壟斷。',
      en: 'Zero disturbance lets dominant bullies monopolize space while relentless chaos leaves only weeds; modest spaced disruptions keep niches rotating among richer mixes. Controlled turnover prevents brittle stasis.'
    },
    note: {
      zh: '後續綜合分析（Fox 2013）提醒此曲線並非全球萬靈丹，實際形狀仍取決於競爭速率與擾動型態差異。',
      en: 'Meta-analyses (Fox 2013) note intermediate peaks depend heavily on competition mechanics—a useful heuristic, not a rigid law.'
    },
    query: 'intermediate disturbance hypothesis Connell 1978 Fox 2013 critique'
  },
  {
    id: 'competitive-exclusion-gause',
    title: { zh: '完全重疊的兩競爭者終究無法長期共存', en: 'Gause Competitive Exclusion' },
    sci: 'Gause (1934) · Niche partitioning',
    field: { zh: '競爭原則', en: 'Niche Theory' },
    tag: 'ecology',
    body: {
      zh: '將兩種吃完全一樣糧食且佔據同一微空間的草履蟲養在封閉瓶裡，總有一種稍快一點的物種會最終清空對手；自然界物種得以並存，往往是把覓食高度、作息時間或糧食尺寸錯開分化。想共存於有限資源，必須找出差異化區位。',
      en: 'Put two Paramecium species chasing the exact same resource inside one sealed jar and the slight edge always drives one out; nature coexists by slicing habits across height, timing, or prey size. Without differentiation, overlap breeds displacement.'
    },
    note: {
      zh: '生態學著名的「高塞法則」；但真實水域浮游生物為何能高度共存也被稱為「浮游生物悖論」（Hutchinson 1961）。',
      en: 'Real oceans soften exclusion via shifting seasons and chaos—Hutchinson’s classic “paradox of the plankton” (1961).'
    },
    query: 'Gause competitive exclusion principle paradox of the plankton'
  },
  {
    id: 'macarthur-warbler-vertical-niche',
    title: { zh: '五種林鶯靠拆解同一棵樹高度層共存', en: 'MacArthur’s Five-Warbler Partition' },
    sci: 'Setophaga · Micro-vertical zoning',
    field: { zh: '生態分工', en: 'Niche Partitioning' },
    tag: 'ecology',
    body: {
      zh: '五種體型食性幾乎相同的森鶯卻能安然住在同一片雲杉林：一隻專吃樹梢新芽、一隻搜中層外緣、一隻貼主幹深處啃蟲。與其正面廝殺搶整棵大樹，不如把同一個資源空間垂直切成五個互不踩踏的微樓層。',
      en: 'Five near-identical warbler species thrive side by side in the same spruce forest by dividing each tree into distinct floors—crowntops, outer tips, inner trunks, and lower skirts. Partitioning territory vertically beats brawling over the whole tower.'
    },
    note: {
      zh: 'Robert MacArthur (1958) 這篇經典博士論文徹底奠定了現代生態位劃分實地觀察範式。',
      en: 'MacArthur’s 1958 spruce-warbler study remains a foundational textbook pillar of resource partitioning.'
    },
    query: 'MacArthur 1958 five warblers spruce niche partitioning'
  },
  {
    id: 'nitrogen-fixation-legume-rhizobia',
    title: { zh: '豆科用根瘤換取細菌免費捕捉空氣氮', en: 'Legume–Rhizobia Nitrogen Pact' },
    sci: 'Rhizobium · Nitrogenase nodules',
    field: { zh: '養分結盟', en: 'Nutrient Alliance' },
    tag: 'ecology',
    body: {
      zh: '空氣近八成都是氮氣，多數植物卻因三鍵太硬根本吸不動；豆科植物乾脆在根部築起缺氧安全屋（根瘤）供養根瘤菌並供應糖分，換取細菌把氮氣還原成氨態氮。碰到自己搞不定的硬壁壘，直接結盟具備專屬酵素的工具專家。',
      en: 'Despite bathing in 78% nitrogen air, plants cannot snap its triple bond; legumes build oxygen-buffered root nodules feeding Rhizobia sugars in exchange for steady ammonia fertilizer. Ally with specialists holding the tool you lack.'
    },
    note: {
      zh: '固氮酶遇氧即失效，豆科甚至合成「豆血紅蛋白」吸收自由氧保持根瘤內微厭氧工作環境。',
      en: 'Leghemoglobin dyes cut root nodules pink while guarding oxygen-sensitive nitrogenase enzymes inside.'
    },
    query: 'legume rhizobium root nodule leghemoglobin nitrogen fixation'
  },
  {
    id: 'azolla-fern-nitrogen-revolution',
    title: { zh: '滿江紅水蕨攜藍綠菌化身稻田天然氮廠', en: 'Azolla Floating Nitrogen Factory' },
    sci: 'Azolla · Anabaena azollae',
    field: { zh: '農業生態', en: 'Agro-Ecology' },
    tag: 'ecology',
    body: {
      zh: '指甲大小的滿江紅水蕨在葉腔裡長期供養固氮藍綠菌，能在溫熱水面上以兩三天倍增的速度鋪滿稻田，既遮蔽雜草又能作為免費綠肥。精巧小型共生組件疊加指數增長，就能改造整個地表物質流。',
      en: 'Thumbnail-sized Azolla ferns harbor nitrogen-fixing cyanobacteria inside tiny leaf pockets, doubling biomass every few days to shade weeds and enrich flooded rice paddies naturally. Tiny symbiotic engines reshape continental chemistry.'
    },
    note: {
      zh: '約四千九百萬年前始新世北極「滿江紅事件」疑似在數十萬年間狂吸大氣二氧化碳助推全球降溫。',
      en: 'Eocene Arctic blooms (“Azolla event”) likely helped cool Earth by burying vast carbon on calm stratified seas.'
    },
    query: 'Azolla fern cyanobacteria nitrogen fixation Eocene Arctic event'
  },
  {
    id: 'termite-savanna-fertility-islands',
    title: { zh: '白蟻丘在貧瘠莽原創造高肥力「綠島」', en: 'Termite Savanna Nutrient Islands' },
    sci: 'Macrotermes · Bioturbation',
    field: { zh: '土壤工程', en: 'Soil Engineering' },
    tag: 'ecology',
    body: {
      zh: '白蟻把深層黏土與礦物質翻上表層築丘並匯集排泄有機質，讓非洲稀樹草原上每隔幾十公尺就長出一座植物更翠綠茂密、含氮磷更高的「肥沃小島」，還意外提高全區耐旱力。微觀土壤搬運工能打破均質貧瘠高原。',
      en: 'Excavating clay and banking organic waste, termite mounds dot arid African savannas with evenly spaced islands of lush soil richer in nitrogen, phosphorus, and moisture—buffering entire landscapes against drought collapse.'
    },
    note: {
      zh: 'Pringle et al., PLoS Biol. (2010) 與 Bonachela et al., Science (2015) 證實這組網格節點大幅提升乾旱草原抗沙漠化門檻。',
      en: 'Bonachela et al. (2015) linked regular termite-mound spacing straight to heightened ecosystem drought resilience.'
    },
    query: 'termite mounds savanna fertility islands Bonachela 2015 Science'
  },
  {
    id: 'earthworm-bioturbation-soil-engine',
    title: { zh: '蚯蚓垂直鑽孔讓表土變成透氣排水海綿', en: 'Earthworm Soil-Pore Engineering' },
    sci: 'Lumbricus terrestris · Casts',
    field: { zh: '地底翻耕', en: 'Subsurface Tilling' },
    tag: 'ecology',
    body: {
      zh: '達爾文晚年最後一本書竟專寫蚯蚓：牠們夜間拖曳落葉入洞、吞土排糞成穩定團粒並鑽通無數毛細垂直孔隙，讓雨水滲入地下而非地表流失。默默無聞的低調維護者決定了一整片陸域的基礎吞吐品質。',
      en: 'Darwin devoted his final book to humble earthworms: dragging litter downward and casting crumbly aggregates laced with drainage pores, they turn hard dirt into living rainfall sponges. Unsung maintenance builds every thriving topsoil.'
    },
    note: {
      zh: '有趣的是在最後一次冰期後原無本地蚯蚓的北美北緯闊葉林，外來歐洲蚯蚓反而過快吃光落葉墊造成林下原生植物萎縮。',
      en: 'Context matters: invasive European worms harm formerly worm-free northern forests by stripping protective leaf litter too fast.'
    },
    query: 'earthworm bioturbation soil Darwin invasive northern forest'
  },
  {
    id: 'wasp-pollinator-orchid-deception',
    title: { zh: '角蜂蘭不產一滴蜜卻靠假雌性氣味騙授粉', en: 'Orchid Sexual-Deception Pollination' },
    sci: 'Ophrys · Pseudocopulation',
    field: { zh: '欺騙互作', en: 'Deceptive Systems' },
    tag: 'ecology',
    body: {
      zh: '許多歐亞角蜂蘭完全放棄生產高耗能花蜜，改為精準合成雌蜂求偶費洛蒙並把花瓣長得毛茸茸宛如雌蜂背面，誘騙雄蜂前來「假交配」順手帶走花粉囊。精準鎖定對手先天驅力，甚至能零酬勞撬動傳播網路。',
      en: 'Mirror orchids spend zero energy making nectar; instead, fuzzy petals mimic female wasp markings and exact sex pheromones so eager males attempt mating and carry pollen away unpaid. Hijacking hardwired instincts skips supply costs.'
    },
    note: {
      zh: '代價是若雄蜂學乖記住騙局會迅速轉移，因此這類蘭花多半演化出稀有散生且香氣個體略異的反學習機制。',
      en: 'To thwart learned avoidance, deceptive orchids vary scent cocktails slightly between blooms and grow sparsely.'
    },
    query: 'Ophrys orchid sexual deception pseudocopulation pollination'
  },
  {
    id: 'pollination-buzz-frequency-unlock',
    title: { zh: '番茄與藍莓花鎖住花粉唯震動解鎖', en: 'Buzz-Pollination Acoustic Lock' },
    sci: 'Solanum · Sonication frequency',
    field: { zh: '頻率鎖鑰', en: 'Acoustic Gating' },
    tag: 'ecology',
    body: {
      zh: '番茄、茄子與藍莓的花藥像鹽罐般只在頂端開一小孔，普通蜜蜂爬再久也沾不到多少花粉；只有熊蜂等能抓緊花朵並將胸肌解耦高頻震動（200–400 Hz）抖出花粉雲。裝上一道共振門檻就能把花粉留給高效專用傳粉客。',
      en: 'Tomato and blueberry anthers hide pollen inside tiny pepper-shaker tubes that ordinary bees leave full; only bumblebees latch on and vibrate flight muscles fiercely to shower pollen loose. Resonance gates reserve cargo for dedicated couriers.'
    },
    note: {
      zh: '這也是溫室種番茄若缺少熊蜂往往需人工手持震動棒協助「震花授粉」的原因。',
      en: 'Greenhouse growers import bumblebees or vibrate blossoms with tuned wands to mimic bee sonication.'
    },
    query: 'buzz pollination sonication bumblebee tomato blueberry frequency'
  },
  {
    id: 'sea-grass-dugong-cultivation',
    title: { zh: '儒艮與海龜溫和啃食反讓嫩草更營養', en: 'Marine Megagrazer Lawn Renewal' },
    sci: 'Dugong dugon · Halophila',
    field: { zh: '牧場更新', en: 'Grazing Renewal' },
    tag: 'ecology',
    body: {
      zh: '適度啃食的儒艮群會把高纖維老硬海草維持在低矮茂盛狀態，刺激植物萌發高氮低纖維嫩芽，就像修剪草坪一樣提高整片牧場營養品質。克制的採收節律有時反能養出持續高產的生態銀行。',
      en: 'Steady moderate grazing by dugongs trims tough aging blades back so seagrass meadows sprout nitrogen-rich tender shoots repeatedly. Measured harvesting maintains vitality better than hoarding stale overgrowth.'
    },
    note: {
      zh: '反之若因過度集中或掠食者消失導致啃食失控，則會翻出草根毀滅整片棲地。',
      en: 'Works only when predator cues or migration keep grazers moving before roots are uprooted bare.'
    },
    query: 'dugong seagrass grazing cultivation nutrient quality meadow'
  },
  {
    id: 'mycorrhizal-carbon-nitrogen-tradeoff',
    title: { zh: '高氮土壤讓樹木反過來解除對菌根投資', en: 'Nutrient Plenty Loosens Symbiosis' },
    sci: 'Context-dependent mutualism',
    field: { zh: '關係動態', en: 'Dynamic Alliances' },
    tag: 'ecology',
    body: {
      zh: '貧瘠森林裡樹木砸重金供養地下菌根菌以換取磷氮，但一旦人類施撒大量化學氮肥讓土壤突然富裕，許多樹木會立刻減少往地下輸送糖分轉而自力吸收。合作並不是恆久誓言，而是依外部稀缺度浮動的動態議價。',
      en: 'In lean soils trees pour sugars into fungal networks to obtain nitrogen and phosphorus, yet heavy fertilizer windfalls prompt roots to throttle fungal payouts swiftly. Symbioses relax naturally once scarce inputs turn abundant.'
    },
    note: {
      zh: 'Johnson et al. (1997) 與後續全球氮沉降實驗證明這項「互利向寄生或解除滑移」的普適規則。',
      en: 'Johnson et al. (1997) framed nutrient-driven shifts along the mutualism–commensalism spectrum.'
    },
    query: 'mycorrhizal symbiosis nitrogen fertilization carbon allocation'
  },
  {
    id: 'frugivore-gut-scarification-seed',
    title: { zh: '種子借鳥獸胃酸削皮兼附送現成堆肥', en: 'Gut-Passage Germination Priming' },
    sci: 'Endozoochory · Scarification',
    field: { zh: '雙效物流', en: 'Transit Conditioning' },
    tag: 'ecology',
    body: {
      zh: '許多堅硬種子平時包著發芽抑制物與厚殼，經過果蝠、犀鳥或大象腸道溫柔摩蝕兼移除果肉後，落地時既打開吸水開關又順道躺在溫熱營養糞團上搶跑發芽。把運輸過程順便升級成預處理加工線。',
      en: 'Tough seeds coat themselves against premature sprouting until passage through hornbill, bat, or elephant guts strips inhibitory pulp and scours coats cleanly—dropping them straight into rich starter fertilizer. Combine shipping with preprocessing.'
    },
    note: {
      zh: '經典迷思澄清：關於「模里西斯大顱欖樹完全依賴渡渡鳥胃磨才能發芽」的說法已遭後續實驗證實過度誇大，它亦能被其他物種處理或天然磨蝕發芽。',
      en: 'Myth check: Temple’s dodo-tree absolute dependency claim proved overstated; seeds also sprout after gentle abrasion or other animals.'
    },
    query: 'endozoochory gut scarification seed germination dodo tree myth'
  },
  {
    id: 'whale-carcass-marine-nitrogen-loop',
    title: { zh: '鯨魚跨緯度遷徙帶回高緯度營養紅利', en: 'Great Whale Conveyor Belt' },
    sci: 'Baleen whale seasonal flux',
    field: { zh: '全球輸送', en: 'Latitudinal Flux' },
    tag: 'ecology',
    body: {
      zh: '大型鬚鯨夏季在富含養分的極地大吃磷蝦，冬季游往貧瘠熱帶海域產子排泄與脫皮（加上死後鯨落），把高緯度生產力橫向搬運到溫暖淺海滋養珊瑚礁生態。龐大移動群體同時是地球尺度的營養物流卡車。',
      en: 'Baleen whales gorge across nutrient-rich polar summers then migrate to sterile tropical nurseries where sloughed skin, placentas, and waste deliver precious nitrogen horizontally. Seasonal migrations stir planetary logistics.'
    },
    note: {
      zh: 'Roman et al., Frontiers in Ecology and the Environment (2014) 估計捕鯨時代前海洋垂直與橫向輸送效率遠高於今日。',
      en: 'Roman et al. (2014) dubbed this global conveyor alongside vertical pumping the Great Whale Conveyor Belt.'
    },
    query: 'great whale conveyor belt lateral nutrient flux Roman 2014'
  },
  {
    id: 'coral-damselfish-algae-garden',
    title: { zh: '雀鯛細心拔除雜草經營專屬微藻菜園', en: 'Damselfish Territorial Algal Farms' },
    sci: 'Stegastes · Reef farming',
    field: { zh: '非人農業', en: 'Non-Human Farming' },
    tag: 'ecology',
    body: {
      zh: '珊瑚礁小巧的雀鯛會霸佔一小塊死珊瑚平台，兇猛驅離所有啃食大魚並主動啄除不好消化的粗糙海藻，只留下營養高又柔軟的單一絲藻當專屬農場。低等脊椎動物在海底早已獨立演化出「除草護田」的農業雛形。',
      en: 'Tiny reef damselfish defend personal dead-coral plots, chasing off giant herbivores and weeding tough unpalatable algae so tender edible turf dominates. Basic farming—weeding plus fencing—predates humans underwater.'
    },
    note: {
      zh: 'Hata & Kato (2006) 證實特定絲藻（Polysiphonia）甚至幾乎只依賴雀鯛除草護持才能在礁岩持續存活。',
      en: 'Hata & Kato (2006) documented obligate farming ties where specific algae vanish once fish vanish.'
    },
    query: 'damselfish algae farming reef weeding Hata Kato 2006'
  },
  {
    id: 'ant-plant-epiphyte-garden',
    title: { zh: '樹蟻搬種子播種空中花園打造防雨高樓', en: 'Amazonian Ant-Garden Epiphytes' },
    sci: 'Camponotus · Parahabitat',
    field: { zh: '互利建築', en: 'Co-Built Habitat' },
    tag: 'ecology',
    body: {
      zh: '亞馬遜樹冠層的螞蟻會刻意挑選特定鳳梨科與胡椒科植物種子塞進樹枝分叉處堆出的泥球裡，讓纏繞根系牢牢鎖緊巢穴免遭暴雨沖垮，植物則免費獲得高處陽光與養分。雙方互相把對方的產出變成自己的地基。',
      en: 'Canopy ants deliberately plant epiphyte seeds into arboreal mud nests so sturdy roots weave rainproof walls aloft, paying plants back with sunny perches and waste fertilizer. Mutual foundation building anchors both lives.'
    },
    note: {
      zh: '與切葉蟻地下蘑菇園、雀鯛藻園並列自然界多樣跨物種共築基建的典範。',
      en: 'Echoes classic niche construction where partners engineer each other’s primary physical shelter.'
    },
    query: 'ant garden epiphytes Amazon Camponotus mutualism seed planting'
  },
  {
    id: 'soil-mycorrhiza-phosphorus-mining',
    title: { zh: '菌絲微管鑽入微米礦孔開採植物夠不到的磷', en: 'Hyphal Sub-Micron Mineral Mining' },
    sci: 'Hyphal width ~2–5 µm',
    field: { zh: '尺度互補', en: 'Scale Complement' },
    tag: 'ecology',
    body: {
      zh: '植物細根直徑動輒數百微米，根本擠不進岩石細縫與土壤微孔；共生真菌纖細菌絲僅兩三微米寬，能像探針般鑽進極狹窄礦縫溶解難以流動的磷肥送回大樹。把廣闊總面積交給大結構，極微隙縫交給細專員。',
      en: 'Tree roots span hundreds of micrometers, too chunky to slip inside tiny soil pores; fungal hyphae just a few micrometers wide thread deep into locked mineral crevices to mine immobile phosphorus. Pair coarse trunks with fine scouts.'
    },
    note: {
      zh: '菌絲覆蓋的有效吸收表面積常是裸樹根單獨運作的數十甚至上百倍。',
      en: 'Hyphal exploration stretches effective mineral foraging area orders of magnitude past root surfaces alone.'
    },
    query: 'mycorrhizal hyphae width soil pore phosphorus uptake surface area'
  },
  {
    id: 'mangrove-crab-litter-burial',
    title: { zh: '紅樹林相手蟹急著拖葉入洞留住有機質', en: 'Mangrove Crab Litter Retention' },
    sci: 'Sesarmidae · Organic burial',
    field: { zh: '防漏工程', en: 'Retention Loop' },
    tag: 'ecology',
    body: {
      zh: '潮水每日來回衝刷紅樹林，若落葉任由漂走，林地便會迅速失去氮碳；林底密布的相手蟹趁退潮飛快把大半落葉拖進泥洞儲存消化，意外替整座紅樹林守住了生態肥力並替缺氧根部鑽出通氣孔。',
      en: 'Without help, daily tides would wash mangrove litter straight out to sea; sesarmid crabs dash out at low tide dragging leaves down burrows, locking organic fuel on-site while ventilating buried roots. Stop leaks before chasing new intake.'
    },
    note: {
      zh: 'Robertson & Daniel (1989) 估計澳洲與印太紅樹林中螃蟹可截留處理超過三分之一至七成的地面落葉產量。',
      en: 'Crabs retain and recycle a huge share of daily leaf fall inside Indo-Pacific mangrove flats.'
    },
    query: 'mangrove sesarmid crab leaf litter burial retention Robertson'
  },
  {
    id: 'lichen-cyanobacteria-pulse-n',
    title: { zh: '森林高枝掛著的藍綠菌地衣替老林補氮', en: 'Canopy Lichen Nitrogen Rain' },
    sci: 'Lobaria oregana · Epiphytic N₂',
    field: { zh: '高空補給', en: 'Aerial Input' },
    tag: 'ecology',
    body: {
      zh: '北美太平洋沿岸數百歲古老溫帶雨林地面土壤長期貧氮，卻靠掛在樹冠高達五十公尺處的巨型地衣持續捕捉空氣氮素，遇風雨掉落枯葉時順便替全森林淋下一場免費緩釋氮肥雨。核心補給源有時高高懸在系統邊角。',
      en: 'Towering old-growth temperate rainforests rely heavily on leafy canopy lichens dangling overhead to fix airborne nitrogen, shedding natural slow-release fertilizer onto soils during storms. Key inflows sometimes sit off in quiet rafters.'
    },
    note: {
      zh: '這類慢速定殖地衣在年輕人工林中極為罕見，顯現老齡成熟林無法靠單純「重種樹苗」立刻恢復的隱性機能。',
      en: 'Slow colonization explains why clear-cut young plantations lack nitrogen inputs inherent to old forests.'
    },
    query: 'Lobaria oregana canopy lichen nitrogen fixation old growth forest'
  },
  {
    id: 'keystone-pisaster-starfish',
    title: { zh: '海星吃掉強勢貽貝才留得出礁岩多元層', en: 'Pisaster Keystone Starfish' },
    sci: 'Pisaster ochraceus · Paine (1966)',
    field: { zh: '關鍵物種', en: 'Keystone Species' },
    tag: 'ecology',
    body: {
      zh: '生態學家羅伯特・佩恩把潮間帶裡數量不多的赭色海星逐一抓離礁岸，短短一年內毫無天敵的加州貽貝立刻瘋長霸佔整片岩面，讓原本超過十五種藻類藤壺藤蔓驟降至單調荒漠。移除極少數制衡核心，就能讓整個多樣體系瞬間坍縮。',
      en: 'Robert Paine tossed modest numbers of predatory sea stars off a rocky shore; within a year unchecked mussels smothered the entire rock, slashing richness from 15 species down to a monoculture. Tiny regulators quietly prevent monopolistic collapse.'
    },
    note: {
      zh: '此經典實驗誕生了生態學最重要術語之一：「關鍵種」（keystone species），提醒重要性從不等同於數量占比。',
      en: 'Paine (1966) coined “keystone species”—proving outsized leverage bears little tie to raw biomass.'
    },
    query: 'Pisaster ochraceus keystone species Robert Paine 1966'
  },
  {
    id: 'otter-kelp-carbon-feedback',
    title: { zh: '巨藻林在海獺護持下壓低海膽暴增風險', en: 'Kelp Forest Alternative States' },
    sci: 'Strongylocentrotus · Urchin barrens',
    field: { zh: '雙穩態相變', en: 'Regime Shifts' },
    tag: 'ecology',
    body: {
      zh: '海膽數量失控時會把整座生機勃勃的巨藻森林啃成毫無生氣的白色光禿海底（海膽荒原）；一旦海獺回歸壓住海膽，森林便重新湧回但有時因飢餓海膽極度頑強而難以瞬間逆轉。生態系統存在明顯「滯後效應」，毀壞容易復原難。',
      en: 'When predators vanish, booming urchins mow lush kelp canopies into bare stone barrens—and once locked in, gaunt starved urchins persist stubbornly, resisting recovery even after predators return. Ecological flips run easy downhill and steep uphill.'
    },
    note: {
      zh: '此「替代穩態」（alternative stable states）現象在珊瑚轉藻礁與森林轉草原同樣常見。',
      en: 'Hysteresis warns against assuming damage reverses smoothly by simply restoring one removed variable.'
    },
    query: 'kelp forest urchin barren hysteresis alternative stable state'
  },
  {
    id: 'river-beaver-wildfire-refuge',
    title: { zh: '河狸打造的濕地竟然成為野火超級防火牆', en: 'Beaver Wetlands as Firebreaks' },
    sci: 'Castor · Wildfire refugia',
    field: { zh: '災難避難', en: 'Fire Refugia' },
    tag: 'ecology',
    body: {
      zh: '衛星照片對比乾旱北美山林火災現場發現：野火橫掃乾枯針葉林把山坡燒得焦黑，唯獨河狸築壩截水泡濕的寬闊河谷廊道依舊蒼翠完好，成為鹿群、蛙類與鳥類的絕佳逃生堡壘。平常積蓄的低窪濕潤節點，災時就是最佳隔離帶。',
      en: 'Satellite imagery across raging western wildfires reveals stark green ribbons winding straight through charred hills wherever beaver dams held water high—sheltering wildlife inside living firebreaks. Everyday hydrological buffering pays off hugely in rare disasters.'
    },
    note: {
      zh: 'Fairfax & Whittle, Ecological Applications (2020) 量化河狸池塘周邊植被燒灼度比對照河段低了近三倍。',
      en: 'Fairfax & Whittle (2020) dubbed the striking resilience effect “smokey the beaver.”'
    },
    query: 'beaver dam wetland wildfire refuge Fairfax Whittle 2020'
  },
  {
    id: 'peatland-sphagnum-acid-engineer',
    title: { zh: '泥炭蘚酸化積水凍住腐爛替自己留天下', en: 'Sphagnum Acidifying Engineer' },
    sci: 'Sphagnum · Carbon lockbox',
    field: { zh: '環境改造', en: 'Niche Engineering' },
    tag: 'ecology',
    body: {
      zh: '高緯度泥炭蘚主動分泌有機酸把沼澤水壓到極酸且鎖死氧氣，抑制競爭樹木與腐敗細菌存活，只讓自己越疊越厚並鎖住全球土壤近三分之一有機碳。巧妙微調環境底層化學條件，就能同時趕走競爭者與封存資源。',
      en: 'Sphagnum mosses leach acids that push bogs strongly acidic and waterlogged, stifling rival trees and decay bacteria alike—building vast peat carpets locking a huge slice of Earth’s soil carbon. Altering baseline rules reshapes who can compete.'
    },
    note: {
      zh: '泥炭地僅占全球陸地約 3%，卻儲存比全地球所有森林樹木加起來還多的碳素。',
      en: 'Just ~3% of land area, peatlands bank more carbon than all of Earth’s standing forests combined.'
    },
    query: 'Sphagnum moss peatland acidification carbon storage bog'
  },
  {
    id: 'mangrove-mudskipper-burrow-pump',
    title: { zh: '彈塗魚與招潮蟹翻攪泥灘氧氣層', en: 'Mudflat Burrow Bio-Irrigation' },
    sci: 'Benthic bio-irrigation',
    field: { zh: '底泥換氣', en: 'Substrate Aeration' },
    tag: 'ecology',
    body: {
      zh: '泥灘底下幾公釐就徹底缺氧充滿劇毒硫化氫；彈塗魚與蟹類挖掘的 U 型與 J 型巢洞在退潮時灌滿空氣、漲潮時循環海水，把深層有毒黑泥轉化為適合根系與微生物呼吸的立體通道。小尺度孔隙擾動維持整體地層代謝健康。',
      en: 'Mudflats turn anoxic and sulfidic millimeters below the surface until mudskippers and fiddler crabs dig U-shaped burrows that flush fresh oxygen down deep during every tide. Small local tunneling keeps entire substrates breathable.'
    },
    note: {
      zh: '此生物灌注（bio-irrigation）作用明顯壓低有害硫化物毒害並加速紅樹林幼苗生長。',
      en: 'Burrow walls act as vibrant aerobic micro-oases accelerating organic breakdown safely.'
    },
    query: 'mangrove mudflat crab burrow bio-irrigation oxygenation'
  },
  {
    id: 'vulture-dog-rabies-india-shock',
    title: { zh: '印度禿鷲暴減竟引發野狗狂犬病連鎖爆發', en: 'India Vulture Crash Disease Cascade' },
    sci: 'Gyps · Diclofenac poisoning',
    field: { zh: '級聯警示', en: 'Cascade Warning' },
    tag: 'ecology',
    body: {
      zh: '1990 年代獸用消炎藥「雙氯芬酸」意外讓印度逾九成五禿鷲暴斃；缺乏天然清道夫後腐屍堆積引來野狗數量暴衝，進而引發致命狂犬病病例急增造成數萬人額外死亡。默默無聞的低成本清道夫消失，代價往往遠在另一條完全沒想過的帳本上爆開。',
      en: 'An anti-inflammatory cattle drug accidentally wiped out >95% of India’s Gyps vultures in the 1990s; rotting carcasses fed booming feral dog packs, sparking surges in fatal human rabies deaths. Losing quiet sanitation workers detonates costly hidden failures.'
    },
    note: {
      zh: 'Markandya et al. (2008) 與 Frank & Sudarshan, AER (2024) 量化禿鷲消失對人類死亡率與公共衛生支出的驚人經濟衝擊。',
      en: 'Frank & Sudarshan (2024) documented immense human mortality ripples following silent scavenger collapse.'
    },
    query: 'India vulture decline diclofenac rabies Frank Sudarshan 2024'
  },
  {
    id: 'sea-grass-blue-carbon-sulfide',
    title: { zh: '海草藉根部送氧給貝類聯手解毒硫化物', en: 'Lucinid Clam–Seagrass Sulfur Pact' },
    sci: 'Loripes orbiculatus',
    field: { zh: '三方互利', en: 'Three-Way Pact' },
    tag: 'ecology',
    body: {
      zh: '海草沉泥中常累積致命硫化氫；海草從葉子把氧氣泵進根際泥土，潛伏根旁的滿月蛤體內則養著吃硫磺產能的細菌，聯手把劇毒硫化物清除掉。三方跨界各取所需，把原本致命的垃圾變成另一方的高能燃料。',
      en: 'Toxic hydrogen sulfide builds beneath seagrass roots until buried lucinid clams—packed with sulfur-eating bacteria—mop it clean using oxygen leaked from the grass itself. Three partners convert one member’s poison into another’s meal.'
    },
    note: {
      zh: 'van der Heide et al., Science (2012) 證實這套植物—貝類—細菌三方互利顯著支撐全球熱帶海草床穩定性。',
      en: 'van der Heide et al., Science (2012) mapped this sulfide-detoxifying triangle across tropical seagrass meadows.'
    },
    query: 'seagrass lucinid clam sulfur bacteria van der Heide 2012 Science'
  },
  {
    id: 'coral-bleaching-heat-memory',
    title: { zh: '少數經歷輕微暖波的珊瑚反而耐受下場酷暑', en: 'Coral Mild-Stress Acclimation' },
    sci: 'Thermal preconditioning',
    field: { zh: '適應訓練', en: 'Stress Priming' },
    tag: 'ecology',
    body: {
      zh: '追蹤大堡礁多次暖化事件發現：曾經遭遇過適度次致死溫升而未死亡的珊瑚，在下一波更猛烈海洋熱浪時白化率竟低於從未遇過壓力的新手。前提是兩波災難間須有足夠喘息修復期，否則累積疲勞反而加速崩盤。',
      en: 'Reef surveys show corals surviving modest sub-lethal warm spells often bleach less heavily during subsequent stronger heatwaves—provided adequate recovery time sits between shocks. Gentle conditioning fortifies systems, nonstop blows break them.'
    },
    note: {
      zh: 'Ainsworth et al., Science (2016) 揭示這道「溫和預熱保護窗」近年正被頻率過快的氣候極端高溫無情抹平。',
      en: 'Ainsworth et al. (2016) warned escalating wave frequency is erasing this natural protective buffer.'
    },
    query: 'coral thermal preconditioning stress hardening Ainsworth 2016'
  },
  {
    id: 'whale-noise-scavenging-void',
    title: { zh: '深海盲鰻藉黏液塞住鯊魚鰓逼退爭食者', en: 'Hagfish Instant Slime Exclusion' },
    sci: 'Myxinidae · Instant hydrogel',
    field: { zh: '排除競爭', en: 'Instant Defense' },
    tag: 'ecology',
    body: {
      zh: '深海食物極稀缺，盲鰻鑽進魚屍遇見鯊魚爭搶時，能在不到半秒內將極微量分泌蛋白瞬間吸水擴張成整桶黏稠滑膩水凝膠塞滿鯊魚鰓縫，逼得龐然大物咳吐撤退。低物質成本的界面擴容能在搶奪戰中瞬間逆轉體型劣勢。',
      en: 'Against hungry sharks, blind hagfish blast tiny droplets of protein thread that expand instantly in seawater into liters of slippery gel clogging gills within half a second, chasing giants away unscathed. Ultra-fast volume leverage offsets tiny mass.'
    },
    note: {
      zh: '其黏液蛋白纖維直徑比蛛絲更細，遇水膨脹倍率高達上萬倍卻能維持結構不崩解。',
      en: 'Protein skeins unspool across thousands of times their secreted volume as shock-absorbing elastic hydrogels.'
    },
    query: 'hagfish slime instant hydrogel gill clogging shark defense'
  },
  {
    id: 'river-logjam-habitat-mosaic',
    title: { zh: '天然倒木堵流反而造出鮭魚深潭與慢水帶', en: 'River Logjams Build Nursery Pools' },
    sci: 'Large woody debris (LWD)',
    field: { zh: '結構棲地', en: 'Roughness Value' },
    tag: 'ecology',
    body: {
      zh: '過去工程師總急著清光溪流裡的倒木免得妨礙排水，結果溪水變直加速沖刷卵礫、水潭消失導致鮭魚幼魚暴跌；天然適度倒木創造出深潭、緩流、產卵淺灘與落葉攔截網，把平滑排水溝變回立體豐富社區。',
      en: 'Clearing every fallen log to “tidy” streams accelerates scouring currents and erases calm pools young salmon desperately need. Strategic roughness traps nutrients, sculpts deep cool pockets, and transforms bare gutters into bustling nurseries.'
    },
    note: {
      zh: '現代生態復育（stage-0 restoration）反而刻意往河道重新投放綁固大型漂木以重建溪流健康層次。',
      en: 'Modern stream restoration intentionally re-adds anchored woody debris to restore braided pool diversity.'
    },
    query: 'large woody debris river logjam salmon habitat pools'
  },
  {
    id: 'sea-grass-wave-damping-belt',
    title: { zh: '海草柔韌搖擺把湧浪能量化為無害阻尼', en: 'Seagrass Flexible Wave Attenuation' },
    sci: 'Viscous drag damping',
    field: { zh: '柔順消能', en: 'Flexible Damping' },
    tag: 'ecology',
    body: {
      zh: '僵硬混凝土防波堤硬碰巨浪時常把能量反射回去掏空自己腳跟；柔軟搖擺的海草床與鹽沼卻靠數百萬葉片跟著水波搖曳摩擦，將高能衝擊緩緩耗散於無形。順勢彎曲的萬千小阻尼，往往比單塊死硬高牆活得更久。',
      en: 'Rigid seawalls slam waves backward, scouring out their own footings; supple seagrass blades sway continuously with incoming surge to bleed wave energy smoothly into gentle turbulence. Millions of flexible dampers outlast brittle walls.'
    },
    note: {
      zh: '同時也能截留沿岸懸浮砂粒促進岸灘淤長，是許多天然低海拔海岸抵禦侵蝕的第一道柔性緩衝。',
      en: 'Combined flexible damping plus sand trapping creates dynamic shorelines that adapt to modest sea shifts.'
    },
    query: 'seagrass salt marsh wave attenuation coastal protection'
  },
  {
    id: 'ant-garden-aphid-protection',
    title: { zh: '螞蟻圈養蚜蟲換蜜露並驅逐瓢蟲天敵', en: 'Ant–Aphid Herding Symbiosis' },
    sci: 'Lasius niger · Honeydew dairy',
    field: { zh: '牧業共生', en: 'Trophic Farming' },
    tag: 'ecology',
    body: {
      zh: '黑花園蟻不只採蜜，更主動替軟弱無力的蚜蟲驅逐瓢蟲、甚至將牠們搬到最嫩枝梢過冬庇護，換取蚜蟲排出的高糖分蜜露。建立穩定雙贏的「收費保護關係」，比一次性獵殺吃光更有利於長期持續產能。',
      en: 'Black garden ants shield helpless aphids from ladybugs and ferry them onto tender shoots overnight—harvesting sweet honeydew safely rather than eating them outright. Recurring cooperative yields outperform one-shot predation.'
    },
    note: {
      zh: '部分螞蟻甚至分泌微量抑翅資訊素壓抑蚜蟲長翅膀飛走，揭開合作表象下依然潛藏著強烈掌控權衡。',
      en: 'Some ants emit chemical cues slowing aphid wing growth—showing farm alliances still carry asymmetric control.'
    },
    query: 'ant aphid honeydew mutualism wing suppression herding'
  },
  {
    id: 'pine-beetle-fungal-partner',
    title: { zh: '樹皮小蠹攜藍變菌聯手攻破巨松防線', en: 'Bark Beetle–Fungus Siege' },
    sci: 'Dendroctonus · Blue-stain fungus',
    field: { zh: '跨界破防', en: 'Combined Siege' },
    tag: 'ecology',
    body: {
      zh: '單隻小蠹甲蟲很容易被健康松樹的高壓樹脂淹死；牠們一方面群聚壓垮樹木防禦預算，一方面攜帶共生藍變菌堵塞樹木導水導管，讓百歲巨樹在幾週內脫水喪命。把數量衝擊搭配針對管線的專一武器，能以極小體型撬動龐大目標。',
      en: 'Lone bark beetles drown easily in pine resin; swarming hordes inject symbiotic blue-stain fungi that choke xylem plumbing from inside, toppling century-old giants within weeks. Pairing scale rushes with targeted logistics sabotage cracks mighty defenses.'
    },
    note: {
      zh: '氣候暖化減少極寒冬季凍死幼蟲，讓北美西岸近年爆發史上罕見的大面積松林死亡潮。',
      en: 'Warmer winters let beetle populations surge past natural cold checks across western North America.'
    },
    query: 'bark beetle blue-stain fungus conifer xylem defense collapse'
  },
  {
    id: 'mycorrhiza-saprotroph-competition',
    title: { zh: '外生菌根菌抑壓腐生菌搶緩碳釋放速度', en: 'Gadgil Effect Forest Carbon Lock' },
    sci: 'Gadgil & Gadgil (1971)',
    field: { zh: '競爭副產', en: 'Competition Lock' },
    tag: 'ecology',
    body: {
      zh: '與樹木共生的外生菌根菌為了搶奪有限土壤氮素，反而會壓抑自由分解落葉的腐生真菌，意外讓北方森林落葉堆積變慢並鎖住大量土壤有機碳。系統中的兩派競爭對手互相牽制，常意外幫整座地球穩定了慢速庫存。',
      en: 'Ectomycorrhizal fungi tied to trees aggressively pull nitrogen out of litter, starving free-living decomposers and slowing rot down enough to lock huge carbon stocks under boreal pines. Rival factions restraining each other accidentally stabilize global reserves.'
    },
    note: {
      zh: '此現象稱作「加吉爾效應」（Gadgil effect），近年研究指出實際強度會因森林樹種與氮沉降量劇烈變化。',
      en: 'Named the Gadgil effect (1971); modern field work maps how drought and nitrogen dictate its real strength.'
    },
    query: 'Gadgil effect mycorrhizal saprotrophic carbon storage forest'
  },
  {
    id: 'salmon-bear-eagle-web',
    title: { zh: '一場鮭魚洄游同時牽動熊、鷹、昆蟲與樹林', en: 'Salmon Cross-Ecosystem Pulse' },
    sci: 'Oncorhynchus · Marine nitrogen',
    field: { zh: '脈衝擴散', en: 'Resource Pulse' },
    tag: 'ecology',
    body: {
      zh: '每年秋季百萬條太平洋鮭魚洄游內陸河流產卵死亡，棕熊把一半沒吃完的魚身拖入深林、水生蒼蠅幼蟲吃魚肉變羽化餵鳥、連溪畔西加雲杉的年輪氮同位素都大幅躍升。單一大型定期能量脈衝能順著移動生物一路滲進數十層看似遙遠的網路。',
      en: 'Annual Pacific salmon runs pump marine energy deep inland: bears haul carcasses under trees, flies blossom into songbird food, and riparian spruce growth rings record spikes in ocean-derived nitrogen. One predictable surge ripples widely across habitats.'
    },
    note: {
      zh: 'Reimchen 與 Helfield & Naiman (2001) 以 ¹⁵N 穩定同位素追蹤實測證實森林河岸巨木相當比例的氮確實來自海洋鮭魚。',
      en: 'Helfield & Naiman (2001) traced marine ¹⁵N signatures directly inside riverside spruce foliage and rings.'
    },
    query: 'salmon marine nitrogen isotope bears riparian forest Helfield Naiman'
  },
  {
    id: 'whale-barnacle-commensal-ride',
    title: { zh: '鯨魚藤壺免費搭遠洋快車兼任生物紀錄簿', en: 'Whale Barnacle Living Passports' },
    sci: 'Coronula diadema · δ¹⁸O',
    field: { zh: '附生指標', en: 'Bio-Telemetry' },
    tag: 'ecology',
    body: {
      zh: '大翅鯨身上長滿的藤壺無需自備動力，藉宿主跨緯度洄游濾食沿途浮游生物，更奇妙的是藤壺鈣殼層層記錄當時海水氧同位素，讓古生物學家反推出史前百萬年前古鯨魚的遷徙地圖。寄生與共棲物體常常無意中充當宿主最忠實的黑盒子。',
      en: 'Whale barnacles ride humpbacks free across ocean basins filtering rich waters—and stamp shifting ocean chemistry straight into calcium layers, leaving paleontologists ancient GPS logs of prehistoric whale migrations. Unassuming hitchhikers double as faithful recorders.'
    },
    note: {
      zh: 'Taylor et al., PNAS (2019) 透過化石鯨魚藤壺同位素成功重繪冰河時期古鯨魚洄游路線。',
      en: 'Taylor et al., PNAS (2019) reconstructed Ice Age whale migration tracks straight from fossil barnacle shells.'
    },
    query: 'whale barnacle oxygen isotope migration reconstruction Taylor 2019'
  },
  {
    id: 'sea-grass-dugong-seed-dispersal',
    title: { zh: '儒艮與綠蠵龜消化道竟然替海草做跨灣播種', en: 'Megagrazer Marine Seed Couriers' },
    sci: 'Dugong · Thalassia transport',
    field: { zh: '海上播種', en: 'Aquatic Dispersal' },
    tag: 'ecology',
    body: {
      zh: '陸地果樹靠鳥獸傳種子，海底開花海草同樣利用啃食的儒艮與海龜將耐酸種子一路帶過深海溝，在數十公里外的乾淨砂地排泄安家。把難以自行跨越障礙的種子託付給活動半徑百倍大的常客，是弱移動者的破局之道。',
      en: 'Just like terrestrial berries rely on birds, underwater flowering seagrasses hitch viable seeds inside wide-ranging dugongs and sea turtles to vault across bare sandy straits. Partnering with far-ranging locals overcomes tight mobility limits.'
    },
    note: {
      zh: 'Tol et al. (2017) 實驗證實通過綠蠵龜與儒艮腸道後的海草種子仍保有高發芽率，且擴散距離大幅超越純海流漂送。',
      en: 'Tol et al. (2017) showed marine grazers extend seagrass dispersal distances dramatically past passive drift.'
    },
    query: 'dugong green sea turtle seagrass seed dispersal Tol 2017'
  },
  {
    id: 'bat-seed-rain-degraded-pasture',
    title: { zh: '果蝠夜越廢耕牧場糞播先鋒種子重造雨林', en: 'Fruit Bats Re-Seeding Pastures' },
    sci: 'Artibeus · Deforested flight',
    field: { zh: '復育先鋒', en: 'Restoration Couriers' },
    tag: 'ecology',
    body: {
      zh: '許多林鳥不敢飛越毫無遮蔽的開闊退化牧場，導致荒地長不出樹；果蝠卻習慣夜空直穿開闊地並邊飛邊排泄先鋒樹種，默默為廢耕地播下第一代庇蔭樹苗引回鳥類接力。克服跨區恐懼的先行者最先啟動停滯的生態修復。',
      en: 'Shy forest birds refuse to cross exposed cattle pastures, leaving degraded land treeless; fruit bats glide straight across open night skies dropping hardy pioneer seeds that sprout shade perches welcoming birds back. Bold boundary-crossers break restoration stalls.'
    },
    note: {
      zh: 'Muscarella & Fleming (2007) 比較熱帶草原種子雨指出蝙蝠遠比鳥類貢獻更多開闊荒地的初始木本復育。',
      en: 'Muscarella & Fleming (2007) proved fruit bats kickstart woody succession across empty cleared gaps.'
    },
    query: 'fruit bat seed dispersal degraded pasture rainforest restoration'
  },
  {
    id: 'ecosystem-memory-legacy-wood',
    title: { zh: '森林災後殘留的焦木與種子庫加快重啟速度', en: 'Biological Legacies Speed Recovery' },
    sci: 'Franklin · Disturbance legacy',
    field: { zh: '災後遺產', en: 'Recovery Memory' },
    tag: 'ecology',
    body: {
      zh: '聖海倫火山 1980 年大爆發夷平周邊森林，學者原以為要苦等百年才會慢慢爬回綠意，結果靠殘留雪下小囊鼠挖鬆火山灰、倒木庇蔭與地下舊根莖「生物遺產」，幾年內便奇蹟復甦。重建速率高度取決於災難裡還留下了多少可復用的歷史底座。',
      en: 'After Mount St. Helens flattened forests in 1980, unexpected survivors—pocket gophers churning ash under snow, sheltering logs, and intact rootstocks—reignited recovery decades ahead of forecasts. Preserved remnants speed rebirth far past starting cold.'
    },
    note: {
      zh: 'Jerry Franklin 系統提出「生物遺產」（biological legacies）成為現代災後生態保留枯木與微庇護的核心依據。',
      en: 'Jerry Franklin’s Mount St. Helens surveys reshaped post-wildfire forestry around preserving natural legacies.'
    },
    query: 'Mount St Helens biological legacies recovery Jerry Franklin'
  },
  {
    id: 'reef-soundscape-larvae-homing',
    title: { zh: '珊瑚礁魚苗在黑暗外海靠礁聲找回家門', en: 'Reef Acoustic Homing Beacons' },
    sci: 'Snapping shrimp crackle',
    field: { zh: '聲音路標', en: 'Habitat Beacons' },
    tag: 'ecology',
    body: {
      zh: '剛孵化數周的微小珊瑚魚苗與珊瑚幼體漂浮在漆黑遠海，完全靠聽見健康珊瑚礁裡鼓蝦咔嗒聲與魚叫交織的豐富聲景導航回巢安家；一旦白化退化成死寂荒礁，新幼體也不願靠近形成惡性循環。熱鬧健康的訊號場能磁吸新血。',
      en: 'Tiny reef fish larvae drifting kilometers offshore home in on healthy reefs by listening for the loud crackle of snapping shrimp and reef choruses; silent bleached rubble fails to draw recruits back. Vibrant signaling loops sustain fresh immigration.'
    },
    note: {
      zh: 'Gordon et al., Nature Communications (2019) 在大堡礁死珊瑚區放置水下喇叭重播健康礁聲，成功把魚群定殖率拉升逾倍。',
      en: 'Gordon et al. (2019) played healthy reef audio over dead rubble, doubling fish recruitment within weeks.'
    },
    query: 'coral reef acoustic enrichment fish larvae Gordon 2019'
  },
  {
    id: 'dung-beetle-methane-cut',
    title: { zh: '糞金龜火速埋糞大幅砍低溫室氣體逸散', en: 'Dung Beetle Greenhouse Reduction' },
    sci: 'Scarabaeinae · Aerobic aeration',
    field: { zh: '副產抑損', en: 'Emission Reduction' },
    tag: 'ecology',
    body: {
      zh: '牛糞直接留在地面發酵會迅速產生大量甲烷並吸引寄生蠅；糞金龜在幾小時內將糞便切滾埋入地下翻混空氣，既阻斷厭氧產甲烷、殺滅蠅卵，又把養分送回草根。加速「封口與通氣處理」能從源頭消除連鎖髒亂副產。',
      en: 'Untouched cattle pats fester anaerobically, spewing methane and breeding parasitic flies; dung beetles bury and aerate pats swiftly, chopping emissions while fertilizing grass roots directly below. Rapid clean turnover prevents compounding waste liabilities.'
    },
    note: {
      zh: 'Slade et al., Scientific Reports (2016) 實驗測得有糞金龜運作的牧場糞堆短期甲烷逸散率大幅下降。',
      en: 'Slade et al. (2016) measured clear methane drops whenever active beetles aerated pasture dung quickly.'
    },
    query: 'dung beetle methane emissions cattle dung aeration Slade 2016'
  },
  {
    id: 'trophic-downgrading-global',
    title: { zh: '移除頂級掠食者往往引爆遠超預期的連鎖失衡', en: 'Global Trophic Downgrading' },
    sci: 'Estes et al. (2011) · Top-down',
    field: { zh: '系統失衡', en: 'Top-Down Risk' },
    tag: 'ecology',
    body: {
      zh: '從大西洋鯊魚銳減造成貝類漁業崩盤，到非洲大型掠食獸衰退引發狒狒暴衝寄生蟲散播，全球跨陸海數十個案例顯示：拔除頂級調節者從來不只影響牠的獵物，而是沿著食物鏈一路翻亂疾病、火災、碳匯與水文。別輕易砍掉看似少數的煞車片。',
      en: 'From crashing shellfish stocks after shark loss to soaring crop pests once big cats vanish, removing apex predators unleashes wild ripples across fire, disease, carbon, and river banks. Rarely prune scarce high-level brakes blindly.'
    },
    note: {
      zh: 'Estes et al., Science (2011) 總結二十世紀人類史上規模最大的無意生態實驗——全球營養級降階。',
      en: 'Estes et al., Science (2011) synthesized top-down collapse patterns spanning oceans, forests, and tundras.'
    },
    query: 'trophic downgrading planet earth Estes 2011 Science'
  },
  {
    id: 'nutrient-spiraling-river-retention',
    title: { zh: '健康河川讓養分反覆「螺旋停留」而非直沖入海', en: 'River Nutrient Spiraling Length' },
    sci: 'Stream spiraling length (S_w)',
    field: { zh: '流速滯留', en: 'Retention Physics' },
    tag: 'ecology',
    body: {
      zh: '不同於靜止湖泊原地循環，奔騰河川裡的每一分子氮磷都在「吸收—釋放—被沖走—再吸收」間劃出拉長的螺旋軌跡；健康溪流靠豐富石塊、藻膜與濕地把單圈螺旋壓短以榨乾再利用，截彎取直水泥溝卻讓肥料直衝出海空耗。',
      en: 'Because rivers flow continuously downhill, nutrients loop in stretched spirals—shorter in boulder-rich wooded streams that snag and reuse elements repeatedly, stretched wastefully across sterile concrete channels. Slow down leak speeds to capture real yield.'
    },
    note: {
      zh: 'Newbold et al. (1981) 提出「養分螺旋長度」（spiraling length）定量衡量河川自淨與肥力保留效率。',
      en: 'Quantified by Newbold et al. (1981) as a core metric guiding modern river restoration design.'
    },
    query: 'river nutrient spiraling length Newbold 1981 stream retention'
  },
  {
    id: 'coral-clean-fish-station-health',
    title: { zh: '拿走礁岩小小清潔魚竟讓附近魚種多樣性暴跌', en: 'Cleaner Wrasse Diversity Anchor' },
    sci: 'Labroides dimidiatus · Reef hub',
    field: { zh: '服務樞紐', en: 'Service Hubs' },
    tag: 'ecology',
    body: {
      zh: '紐西蘭與大堡礁長期圍隔實驗將體長不到十公分、總量微不足道的裂唇魚移出礁岩後，結果附近大型魚類紛紛拒留搬家、整片礁區物種數明顯下挫。維持關鍵基礎衛生與維護服務的小節點，常比顯眼的明星大戶更能聚攏人氣。',
      en: 'When researchers removed tiny cleaner wrasses from patch reefs for years, visiting fishes abandoned the zone and local species richness slid steeply. Unflashy hygiene and repair hubs anchor whole communities around them.'
    },
    note: {
      zh: 'Bshary (2003) 與 Waldie et al. (2011) 實測證實微小的清潔站服務網絡具備關鍵空間吸引力。',
      en: 'Waldie et al. (2011) confirmed chronic loss of tiny cleaners reshapes whole-reef fish abundance.'
    },
    query: 'cleaner wrasse removal reef fish diversity Waldie 2011'
  },
  {
    id: 'whale-pump-phytoplankton-carbon',
    title: { zh: '抹香鯨潛深吃魷魚上浮排鐵養活表層碳泵', en: 'Sperm Whale Iron Pump' },
    sci: 'Physeter · Southern Ocean iron',
    field: { zh: '垂直施肥', en: 'Vertical Fertilization' },
    tag: 'ecology',
    body: {
      zh: '南大洋海表富含氮磷卻嚴重缺鐵導致浮游植物停滯；抹香鯨下潛千米捕食後必須浮回表層換氣排泄，順道把深水富含的鐵質免費噴回陽光層刺激藻類固碳。垂直連接被密度分層隔開的兩座庫房就能解放停擺產能。',
      en: 'Iron scarcity stalls phytoplankton across vast Southern Ocean flats until deep-diving sperm whales haul iron upward inside fecal plumes at the sunlit surface—sparking blooms that pull carbon down again. Bridging stratified layers unlocks dormant yield.'
    },
    note: {
      zh: 'Lavery et al., Proc. R. Soc. B (2010) 估計南大洋抹香鯨對表層固碳與自身呼吸排放比具有驚人淨正向貢獻。',
      en: 'Lavery et al. (2010) calculated whale-driven iron plumes draw far more carbon than whales exhale.'
    },
    query: 'sperm whale Southern Ocean iron pump carbon Lavery 2010'
  },
  {
    id: 'seagrass-epiphyte-snail-shield',
    title: { zh: '海草藉海蛞蝓吃掉遮光附生藻類避免悶死', en: 'Mesograzer Epibiont Weeders' },
    sci: 'Trophic grazing shield',
    field: { zh: '外包清潔', en: 'Outsourced Cleaning' },
    tag: 'ecology',
    body: {
      zh: '高營養鹽汙水容易讓微小附生藻狂蓋在海草葉面阻斷陽光，但只要海灣裡仍保留小蝦與海螺等吃藻生物（受健康大魚與海獺保護），就能持續替海草擦拭葉片撐過富營養危機。保護小清潔隊就能減輕系統對外部髒污的脆弱度。',
      en: 'Nutrient runoff smothers seagrass leaves under shading slime, yet bustling armies of tiny grazing snails and amphipods scrub blades sparkling clean—buying meadows time through polluted spells. Small maintenance crews raise pollution tolerance.'
    },
    note: {
      zh: 'Hughes et al., PNAS (2013) 在加州埃爾克霍恩沼澤證實海獺→螃蟹→海螺→海草四級連鎖的護草奇效。',
      en: 'Hughes et al. (2013) traced sea otters boosting tiny snail weeders to rescue dying seagrass beds.'
    },
    query: 'seagrass epiphytes mesograzer sea otter cascade Hughes 2013'
  },
  {
    id: 'fungal-endophyte-grass-armor',
    title: { zh: '牧草體內養內生真菌用生物鹼驅蟲防草食', en: 'Grass Endophyte Chemical Bodyguard' },
    sci: 'Epichloë · Alkaloid shield',
    field: { zh: '內部護衛', en: 'Internal Guards' },
    tag: 'ecology',
    body: {
      zh: '高羊茅等溫帶草類不靠硬刺，而邀真菌終生住進葉梢與種子細胞隙內分泌苦澀麥角生物鹼，讓昆蟲與草食獸啃了不適遠離，同時增強草株耐旱力。把小型專長搭檔直接編進內部生命週期，甚至可透過種子垂直傳承。',
      en: 'Tall fescue grass hosts benign Epichloë fungi inside leaf tissues and seeds; the hitchhikers emit distasteful alkaloids deterring pests and boosting drought grit across generations. Vertical symbiotic bundling ships built-in armor with every seed.'
    },
    note: {
      zh: 'Clay (1988) 解開這套植物內生真菌共生防禦，但有時生物鹼濃度過高也會導致放牧牛羊罹患牧草中毒。',
      en: 'Overly potent strains can sicken domestic cattle, illustrating tight ecological balance costs.'
    },
    query: 'grass Epichloe fungal endophyte herbivore defense Clay'
  },
  {
    id: 'mangrove-sponge-root-symbiosis',
    title: { zh: '紅樹林淹水根養海綿換取珍貴有機氮', en: 'Mangrove–Sponge Root Trade' },
    sci: 'Rhizophora · Tedania',
    field: { zh: '介面互利', en: 'Boundary Exchange' },
    tag: 'ecology',
    body: {
      zh: '常淹於海水中的紅樹林支柱根密覆鮮豔海綿：海綿借堅固木根免於埋入軟泥窒息，根部則趁機吸取海綿代謝排泄的氮素並受護避免蛀木等足蟲鑽洞。讓兩側邊界正好填補對方的短板，雙雙獲得遠超獨活的成長率。',
      en: 'Submerged mangrove prop roots cloak themselves in colorful sponges that borrow solid perches above suffocating silt while paying roots back in nitrogen waste and blocking boring wood isopods. Complementary handicaps weave tidy partnerships.'
    },
    note: {
      zh: 'Ellison et al., Ecology (1996) 實驗移植證實兩者彼此提升生長速率與抗蛀蝕存活率，屬典型兼性互利。',
      en: 'Ellison et al. (1996) quantified faster root growth and higher sponge survival in tandem.'
    },
    query: 'mangrove root sponge mutualism Ellison 1996 nitrogen isopod'
  },
  {
    id: 'prairie-bison-fire-patch-mosaic',
    title: { zh: '野牛追著剛燒過的新嫩綠草自然輪牧免過牧', en: 'Pyric Herbivory Patch Rotation' },
    sci: 'Fire–grazing interaction',
    field: { zh: '空間輪牧', en: 'Self-Rotating Use' },
    tag: 'ecology',
    body: {
      zh: '北美大草原歷來靠自然野火局部燒出一片嫩綠火燒跡地，引吸數萬頭野牛集中啃食剛冒的鮮草，讓其他未燒地帶休養累積高度與燃料直到數年後輪到它燒。把「消費熱點」綁在「輪轉更新訊號」上，實現無人牧場的永續輪耕。',
      en: 'Patchy lightning fires sprout lush new grass magnets that lure bison herds straight onto freshly burned scars—resting unburned zones for years until dry fuel sets up the next rotation. Rotating attractors prevents permanent over-exploitation.'
    },
    note: {
      zh: 'Fuhlendorf & Engle (2001) 定名此機制為「火牧耦合」（pyric herbivory），廣泛指導現代草原保育復育。',
      en: 'Modern prairie managers replicate pyric herbivory deliberately to restore biodiversity mosaics.'
    },
    query: 'pyric herbivory bison fire patch grazing Fuhlendorf Engle'
  },
  {
    id: 'ants-dispersed-plant-richness-fire',
    title: { zh: '澳洲桉樹林灌木靠螞蟻搬深避野火烘烤', en: 'Ant Burial Shields Fire Lands' },
    sci: 'Seed burial depth',
    field: { zh: '避難互利', en: 'Fire-Safe Caching' },
    tag: 'ecology',
    body: {
      zh: '澳大利亞與南非高頻山火灌木叢裡上千種植物將種子埋入蟻穴深處數公分：地表烈火掠過時土壤隔熱效果絕佳，災後地表競爭全空且灑滿草木灰，正好喚醒深藏種子破土搶灘。利用低導熱地層建立災難安全保險箱。',
      en: 'Across fire-prone Australian and South African fynbos, thousands of shrubs pay ants to tuck seeds centimeters beneath insulating soil—surviving roaring flames to sprout smoothly onto ash-rich open ground. Shallow insulation outsmarts fierce surface spikes.'
    },
    note: {
      zh: '土壤表層三到五公分就能將表面數百度火焰瞬熱衰減至種子可耐受的溫和區間。',
      en: 'A few centimeters of dry sand damp extreme radiant flame temperatures remarkably fast.'
    },
    query: 'myrmecochory fire protection seed burial Australia fynbos'
  },
  {
    id: 'kelp-reef-urchin-disease-balance',
    title: { zh: '珊瑚與巨藻仰賴掠食者與微病菌共守動態穩態', en: 'Multiple Checks Stabilize Reefs' },
    sci: 'Redundant predation & disease',
    field: { zh: '多重剎車', en: 'Redundant Brakes' },
    tag: 'ecology',
    body: {
      zh: '在加勒比海珊瑚礁歷史上，大魚被捕光後曾單靠海膽吃藻撐住平衡，結果 1983 年一場神秘流行病抹平九成海膽後，失去雙重備援的整座珊瑚礁便立刻全面翻盤轉為厚藻荒原。把整個系統的煞車寄託在單一物種身上極其危險。',
      en: 'When overfishing emptied Caribbean herbivorous fish, reefs leaned solely on one sea urchin species to graze algae; when disease killed >90% of urchins in 1983, entire reefs flipped rapidly into algae blankets. Never run an entire ecosystem on one brake.'
    },
    note: {
      zh: 'Hughes, Science (1994) 完整記錄這起「功能冗餘喪失導致突發翻盤」的海洋保育警世案例。',
      en: 'Hughes (1994) charted how loss of functional redundancy set up abrupt Caribbean coral collapse.'
    },
    query: 'Caribbean coral reef Diadema die-off 1983 Hughes 1994 Science'
  },
  {
    id: 'peat-bog-bog-bodies-preservation',
    title: { zh: '泥炭沼澤三重抑菌物理化學鎖保存數千年', en: 'Peat Bog Preservation Triad' },
    sci: 'Low O₂ · Low pH · Sphagnan',
    field: { zh: '封存機制', en: 'Storage Triad' },
    tag: 'ecology',
    body: {
      zh: '北歐泥炭沼澤裡連兩千年前的人體皮膚與毛髮都能奇蹟般保存，全靠缺氧、強酸與泥炭蘚分泌的多醣物質（sphagnan）三重併聯封鎖所有微生物分解酶。要極致延長保存壽命，單靠一道防線太脆弱，須讓物理與化學多重鎖並聯。',
      en: 'Iron Age bodies pulled from northern peat bogs keep skin and hair intact across millennia thanks to stacked barriers: near-zero oxygen, sharp acidity, and enzyme-locking sphagnan sugars. Triple orthogonal locks stifle decay thoroughly.'
    },
    note: {
      zh: '也因此泥炭地成為過去萬年花粉、火山灰與人類古代飲食習慣的無敵時間膠囊。',
      en: 'Turns ancient wetlands into high-resolution archives of pollen, climate, and ancient crops.'
    },
    query: 'peat bog preservation sphagnan low oxygen acidic chemistry'
  },
  {
    id: 'deep-sea-marine-snow-coupling',
    title: { zh: '海表微小屍屑「海雪」餵養四千米暗海', en: 'Marine Snow Vertical Conveyor' },
    sci: 'Pelagic–benthic coupling',
    field: { zh: '垂直補給', en: 'Vertical Supply' },
    tag: 'ecology',
    body: {
      zh: '終年漆黑的深海平原仰賴表層陽光區不斷沉落的浮游藻團、糞粒與褪皮碎屑（海雪），如慢速下雪般供養全球最大棲地內的無數生物並封存碳素。看似微不足道的緩慢漏失屑粒，卻可能是底層龐大生態唯一的生命線。',
      en: 'Pitch-black abyssal plains run almost wholly on “marine snow”—slow blizzards of dead plankton, fecal pellets, and cast molt drifting down kilometers from sunlit surface seas. Subtle everyday runoff builds the base of Earth’s largest biome.'
    },
    note: {
      zh: '僅約不到 1% 的海表初級產量最終能避開沿途被攔截吃完，真正抵達深海泥底完成百年封存。',
      en: 'Less than ~1% of sunlit surface carbon reaches abyssal mud past hungry midwater interceptors.'
    },
    query: 'marine snow biological carbon pump deep sea benthic coupling'
  },
  {
    id: 'wood-wide-web-fungi-myth-check',
    title: { zh: '溫帶森林「母樹偏愛自家幼苗」仍具強烈爭議', en: 'Wood-Wide Web Evidence Check' },
    sci: 'Karst, Jones & Hoeksema (2023)',
    field: { zh: '科學求真', en: 'Citation Audit' },
    tag: 'ecology',
    body: {
      zh: '科普媒體熱愛描繪老母樹透過菌根網路無私「認出並哺育自家孩子、警告病災」；然而 2023 年學界系統盤點現有野外實驗後提醒，目前並無足夠證據支持跨林擬人化利他，多數資源流動仍更符合濃度梯度與真菌自身收益。越動人的比喻越要回到實驗證據檢驗。',
      en: 'Popular stories cast old “mother trees” deliberately nursing their own kids via fungal cables, yet a systematic audit (Karst et al. 2023) cautioned wild-forest evidence remains thin—many fluxes fit simple source-sink gradients and fungal profit. Keep poetry checked against field data.'
    },
    note: {
      zh: '自然確實存在緊密菌根共生網，但把交換現象直接翻譯成人類溫情寓言往往會掩蓋真正的選擇壓力。',
      en: 'Real mycorrhizal webs flourish underground, yet anthropomorphic altruism claims exceed published forest data.'
    },
    query: 'common mycorrhizal network mother tree critique Karst 2023'
  },
  {
    id: 'estuary-salinity-mixing-nursery',
    title: { zh: '河口半鹹水交界處是海洋幼體避敵溫床', en: 'Estuary Transition Nursery Zone' },
    sci: 'Brackish salinity filter',
    field: { zh: '過渡緩衝', en: 'Ecotone Nurseries' },
    tag: 'ecology',
    body: {
      zh: '淡水與海水交替混合的河口生態系看似鹽度震盪劇烈苛刻，正因多數遠洋大型掠食魚難以忍受低鹽渾水，反而為耐受度較高的蝦蟹與魚苗擋出絕佳避風港。帶有一點環境摩擦門檻的邊界區，常自然充當幼苗保護傘。',
      en: 'Shifting brackish estuaries look punishing—yet harsh salinity swings keep big marine predators out while sheltered muddy roots feed hardy shrimp and juvenile fish. Moderate boundary friction doubles as a free protective nursery.'
    },
    note: {
      zh: '全球逾半數商業捕撈魚貝類的早期生命階段都高度仰賴紅樹林、鹽沼與河口潮間帶。',
      en: 'Coastal ecotones disproportionately fuel global fisheries despite occupying a sliver of ocean surface.'
    },
    query: 'estuary nursery habitat hypothesis salinity turbidity juveniles'
  },
  {
    id: 'ecotone-edge-richness-rule',
    title: { zh: '森林與草原交界「生態交會帶」物種最豐', en: 'Ecotone Edge-Effect Richness' },
    sci: 'Ecotone biodiversity peak',
    field: { zh: '跨界紅利', en: 'Interface Bonus' },
    tag: 'ecology',
    body: {
      zh: '兩個迥異生態系碰面的交錯帶（如林緣草地、濕地湖濱）往往同時匯聚兩側物種加上專司邊緣的過渡物種，資源互補度最高；但若人為切割把核心森林切得太碎，又會害怕邊緣干擾的深林物種滅絕。跨界交匯好處與深度庇護需保持平衡。',
      en: 'Where forests meet meadows or tides meet land, overlapping ecotones often surge with species tapping both worlds—yet over-fragmenting woods creates excessive edge exposure that wipes out shy interior specialists. Balance cross-border energy with calm core retreats.'
    },
    note: {
      zh: 'Leopold (1933) 早期譽之為野生動物「邊緣效應」，現代景觀保育則並重保留完整大核心斑塊。',
      en: 'Edges spark richness until fragmentation destroys deep quiet interior habitats entirely.'
    },
    query: 'ecotone edge effect biodiversity fragmentation balance'
  },
  {
    id: 'fig-keystone-year-round-fruit',
    title: { zh: '熱帶榕樹錯開非同步結果充當全年救命糧', en: 'Asynchronous Figs as Famine Food' },
    sci: 'Ficus · All-season fruiting',
    field: { zh: '錯峰供給', en: 'Staggered Buffer' },
    tag: 'ecology',
    body: {
      zh: '多數果樹集中在特定季節統一開花，一過旺季整座雨林便陷入果荒；熱帶榕樹卻讓群體裡不同單株隨機錯開掛果時間，保證一年 365 天林子裡都有幾棵熟果餵養犀鳥、果蝠與靈長類。刻意打散更新週期，能平抑全域淡季斷糧風險。',
      en: 'Unlike seasonal trees that feast-and-famine together, wild figs stagger fruiting across individuals year-round so hornbills, monkeys, and bats never starve during lean months. Desynchronized schedules smooth system-wide supply cliffs.'
    },
    note: {
      zh: '這項錯峰特性也讓榕屬（Ficus）成為全球熱帶雨林最重要的「維生關鍵種」之一，支撐逾千種食果脊椎動物。',
      en: 'Over a thousand vertebrate species lean on asynchronous fig fruiting across tropical dry gaps.'
    },
    query: 'Ficus figs asynchronous fruiting keystone tropical forest'
  },
  {
    id: 'whale-shark-remora-ecosystem',
    title: { zh: '漂浮馬尾藻團在無岸大洋自成流動孤島', en: 'Sargasso Floating Oasis Web' },
    sci: 'Sargassum natans',
    field: { zh: '流動棲地', en: 'Mobile Habitats' },
    tag: 'ecology',
    body: {
      zh: '深藍空曠大西洋中心飄蕩著無須扎根海底的巨型馬尾藻浮島，自備氣囊浮力並養活專屬偽裝魚、小海龜幼苗與蟹類組成獨立小生態。當固定地基無法抵達，可隨波漂移的輕量微平台一樣能撐出完整社會。',
      en: 'In miles-deep mid-Atlantic blue devoid of anchors, drifting gas-filled Sargassum mats assemble mobile miniature ecosystems sheltering hatchling turtles, camouflaged frogfish, and crabs. Rootless buoyant platforms thrive far from shore.'
    },
    note: {
      zh: '然而近十年受營養鹽輸入與暖化影響，失控暴增的馬尾藻帶沖刷加勒比海岸亦演變成棘手環境難題。',
      en: 'Recent nutrient and warming surges have driven massive mats ashore, showing unchecked blooms flip assets to burdens.'
    },
    query: 'Sargassum sea floating ecosystem Sargasso nursery turtles'
  },
  {
    id: 'lichen-air-pollution-sentinel',
    title: { zh: '毫無蠟皮保護的地衣直接化身天然空氣測站', en: 'Lichen Zero-Filter Bioindicators' },
    sci: 'No cuticle · Direct uptake',
    field: { zh: '敏感哨兵', en: 'Passive Sentinels' },
    tag: 'ecology',
    body: {
      zh: '地衣沒有根系也不長保護角質層，直接全身吸收雨水與大氣所有物質，因此對二氧化硫、重金屬與氮汙染極端敏感，往往比大型樹林早幾十年消失示警。在複雜系統邊緣保留幾個無濾網高敏感指標節點，能提早捉住緩慢累積的毒素。',
      en: 'Lacking roots or waxy shields, lichens soak up rain and air straight into living tissues—vanishing rapidly wherever sulfur dioxide or heavy metals creep upward. Unshielded sensitive nodes catch silent systemic drift far earlier than armored giants.'
    },
    note: {
      zh: '歐洲自十九世紀起就已藉觀察工業城鎮石牆地衣種類消長精準繪出空氣污染等值圖。',
      en: 'Used widely across Europe and North America for low-cost atmospheric sulfur and nitrogen mapping.'
    },
    query: 'lichen bioindicator air pollution sulfur dioxide sentinel'
  },
  {
    id: 'desert-cryptobiotic-soil-crust',
    title: { zh: '荒漠地表不起眼的藍綠菌結皮鎖住整片沙丘', en: 'Desert Biocrust Erosion Armor' },
    sci: 'Biological soil crust (BSC)',
    field: { zh: '微型護膜', en: 'Microbial Skin' },
    tag: 'ecology',
    body: {
      zh: '看似光禿荒涼的沙漠土表常覆蓋一層厚僅幾毫米、由藍綠菌、苔蘚與地衣編織的黑色「生物土壤結皮」，既能固氮吸水、抑制揚塵沙暴又能擋住外來雜草入侵——卻只需一腳越野車輪碾過就得花數十年才復原。表皮最薄一層往往扛著最關鍵的防侵蝕擔子。',
      en: 'Thin bumpy biological crusts woven by cyanobacteria, lichens, and mosses lock shifting desert sands against dust storms while fixing nitrogen and curbing invasive weeds—yet one tire track takes decades to heal. Fragile skins guard whole landscapes.'
    },
    note: {
      zh: '美國科羅拉多高原與內陸半荒漠保育區特別立牌警示遊客務必走在步道上，避免踏碎這層隱形護甲。',
      en: 'Protecting millimeter-thin crusts slash regional dust fallout and preserves scarce rainwater infiltration.'
    },
    query: 'biological soil crust desert erosion nitrogen dust restoration'
  },
  {
    id: 'bird-feather-seed-hitch-mud',
    title: { zh: '水鳥腳趾沾泥帶動跨洲湖泊植物基因交流', en: 'Waterbird Mud-Carried Dispersal' },
    sci: 'Epizoochory · Wetland links',
    field: { zh: '跨區搭便', en: 'Hidden Vectors' },
    tag: 'ecology',
    body: {
      zh: '內陸湖泊彼此隔絕看似毫無通道，達爾文早在 1859 年就在實驗裡從幾克鴨腳沾泥孵出數百株水生植物幼苗。主系統之外的日常摩擦附帶物（腳上泥土、鞋底草籽），常無聲串聯原本看似零互動的孤島網路。',
      en: 'Darwin sprouted hundreds of aquatic seedlings from a pinch of mud scraped off duck feet, explaining how isolated ponds share matching flora across continents. Unintended trace residue quietly wires disconnected islands together.'
    },
    note: {
      zh: '同時這套高效搭便車通道也意外成為現代福壽螺、外來藻類與兩棲類壺菌跨洲擴散的幫兇。',
      en: 'Today ships’ ballast water and hikers’ boots exploit the exact same hitchhiking pathway for invasive species.'
    },
    query: 'Darwin duck feet mud seed dispersal wetland connectivity'
  },
  {
    id: 'wolf-scavenger-winter-subsidy',
    title: { zh: '狼群獵殺讓冬季渡鴉與禿鷹得以免挨餓', en: 'Predator Carrion Subsidy Loop' },
    sci: 'Spatial carrion provisioning',
    field: { zh: '穩定供糧', en: 'Smoothed Supply' },
    tag: 'ecology',
    body: {
      zh: '在沒有大狼群的冬季黃石高原，腐食鳥獸必須苦等暴風雪集中凍死大群麋鹿才能飽餐一頓；有狼群定時獵殺後，剩餘殘骸便化為整季均勻穩定供應的食物溪流，養活渡鴉、狐狸與灰熊。把「偶發集中災難」轉化為「平穩微幅流動」，能顯著托住周邊夥伴存活率。',
      en: 'Without wolves, scavengers wait for harsh winter die-offs that dump food in erratic pulses; regular wolf kills smooth carcasses into a reliable all-winter stream feeding ravens, foxes, and eagles. Regular small payouts outperform erratic windfalls.'
    },
    note: {
      zh: 'Wilmers et al., J. Anim. Ecol. (2003) 實測證實狼群將腐食供給由晚冬脈衝平滑化為跨季均勻曲線。',
      en: 'Wilmers et al. (2003) quantified how wolves damp boom-and-bust starvation across winter scavenger guilds.'
    },
    query: 'wolf carrion scavenger winter subsidy Wilmers 2003'
  },
  {
    id: 'mangrove-coral-nursery-relay',
    title: { zh: '紅樹林—海草床—珊瑚礁三站接力育魚鏈', en: 'Coastal Three-Habitat Fish Relay' },
    sci: 'Ontogenetic habitat shift',
    field: { zh: '分齡接力', en: 'Staged Nurseries' },
    tag: 'ecology',
    body: {
      zh: '許多大型珊瑚礁魚類並非一生待在同一處：幼魚先躲進淺窄紅樹林氣根迷宮避敵，長大點移居海草床飽食成長，成年後才搬往開闊珊瑚礁繁殖。將成長不同階段交給最合適的專門環境接棒，遠比在單一棲地硬塞所有年齡需求效率更高。',
      en: 'Many reef fishes commute sequentially through three distinct ecosystems: shelter-rich mangrove roots as fry, food-packed seagrass meadows as teens, and wave-swept coral reefs as adults. Staged ecosystems tune protection and fuel to each life phase.'
    },
    note: {
      zh: 'Mumby et al., Nature (2004) 證實擁有相鄰健康紅樹林的珊瑚礁區，魚群生物量顯著翻倍勝過孤立礁盤。',
      en: 'Mumby et al., Nature (2004) proved linked mangrove corridors double nearby reef fish biomass.'
    },
    query: 'mangrove seagrass coral reef nursery relay Mumby 2004 Nature'
  },
  {
    id: 'fire-grass-savanna-feedback',
    title: { zh: '熱帶草類刻意易燃以燒光遮陽競爭樹木', en: 'Savanna Grass Fire Feedback' },
    sci: 'C4 flammable biomass loop',
    field: { zh: '環境鎖定', en: 'Regime Locking' },
    tag: 'ecology',
    body: {
      zh: '非洲莽原上的熱帶草幹季乾枯快且極度易燃，燒光周圍年輕樹苗後自家地下生長點卻安然無恙並立刻趁空冒新芽。透過拉高自己可承受、對手卻難以承受的擾動頻率，系統能把環境穩穩鎖在對己有利的平衡態。',
      en: 'Dry tropical grasses cure into brisk tinder whose fast surface fires torch rival saplings while leaving underground grass crowns unharmed to rebound first. Raising disturbances you tolerate above rivals’ limits locks habitat dominance.'
    },
    note: {
      zh: '此「可燃性假說」（flammability feedback）解釋了為何降水量相同的熱帶區有時穩定維持森林、有時卻穩居草原。',
      en: 'Bond & Midgley framed how grass fires trap whole regions in open savanna even where rainfall supports forest.'
    },
    query: 'savanna grass fire feedback flammability Bond Midgley'
  },
  {
    id: 'hummingbird-flower-mite-taxi',
    title: { zh: '專食花蜜的小蟎蟲搭蜂鳥鼻孔轉場搬家', en: 'Flower Mites Hitching Bird Beaks' },
    sci: 'Rhinoseius · Host-switching ride',
    field: { zh: '精準便車', en: 'Precision Hitching' },
    tag: 'ecology',
    body: {
      zh: '寄生在蠍尾蕉花裡的花蟎爬行極慢，一朵花謝了就得死；於是牠們趁蜂鳥俯身吸蜜短短兩秒內衝進鼻孔，坐著跨花專車精準降落同種下一朵盛開新花。找到「移動軌跡正好重疊自己目的地」的高速載具就能解鎖跨島存續。',
      en: 'Slow flower mites die when blossoms fade, so they sprint up hummingbirds’ nostrils during brief two-second sips and hop off inside the next matching flower. Riding couriers whose route already aligns with your map solves travel free.'
    },
    note: {
      zh: 'Colwell (1973) 研究揭示這些蟎蟲居然能辨識花香與蜂鳥物種，避免搭錯航班飛到異種花叢。',
      en: 'Colwell tracked mite loyalty ensuring passengers disembark strictly at compatible host species.'
    },
    query: 'hummingbird flower mites nostril hitchhiking Colwell'
  },
  {
    id: 'plant-carnivory-bog-nitrogen',
    title: { zh: '豬籠草與毛氈苔在貧瘠酸沼轉行吃蟲補氮', en: 'Carnivory Pays Only in Lean Bogs' },
    sci: 'Givnish cost-benefit model',
    field: { zh: '跨界轉型', en: 'Pivot Economics' },
    tag: 'ecology',
    body: {
      zh: '食肉葉片光合效率差且建造昂貴，在肥沃花園裡完全競爭不過普通雜草；但只要進入強酸積水極度缺氮的陽光沼澤，花點光合成本抓蟲補氮的報酬率便瞬間翻正。反常識商業模式總在邊緣貧瘠且高光的特異區間勝出。',
      en: 'Carnivorous traps photosynthesize poorly and cost dearly—losing out in rich gardens—yet thrive inside sunny, waterlogged, nitrogen-starved bogs where bug nitrogen flips payoffs positive. Unorthodox models win strictly inside tight resource gaps.'
    },
    note: {
      zh: 'Givnish et al. (1984) 經典成本效益模型預測為何食蟲植物幾乎只分布在陽光足、水分飽、養分極低之地。',
      en: 'Givnish’s cost-benefit rule explains why carnivorous plants stay rare everywhere nutrients turn abundant.'
    },
    query: 'carnivorous plants Givnish cost benefit sunny nutrient poor bog'
  },
  {
    id: 'kelp-floating-bladder-solar',
    title: { zh: '巨藻浮囊舉葉貼海面爭奪稀薄陽光層', en: 'Kelp Pneumatocyst Canopy Lift' },
    sci: 'Macrocystis · Gas floats',
    field: { zh: '搶光懸浮', en: 'Buoyant Canopies' },
    tag: 'ecology',
    body: {
      zh: '海藻不像陸地樹林願意花費百年長出昂貴沉重木質樹幹抗地心引力；巨藻只需在每片葉基留一顆充氣小泡（浮囊），就能零結構木材把長達幾十公尺的柔軟葉群舉上海面搶佔第一手陽光。換一個密度較高的介質，最廉價的支柱從不是鋼筋而是氣泡。',
      en: 'Giant kelp skips costly solid trunks completely: tiny gas-filled bulbs lift flexible 40-meter fronds straight into bright ocean surface layers while water carries the load. High-density media let cheap bubbles substitute for timber.'
    },
    note: {
      zh: '代價是暴風雨季沒有木幹支撐易整束扯斷，但巨藻憑一天可長數十公分的驚人成長速迅速補回。',
      en: 'Rapid blade growth (up to ~30–60 cm/day in spring) offsets occasional storm losses cheaply.'
    },
    query: 'giant kelp pneumatocyst buoyancy sunlight canopy Macrocystis'
  },
  {
    id: 'parasite-biomass-ecosystem-weight',
    title: { zh: '健康生態系中寄生蟲總重量竟媲美頂級猛獸', en: 'Hidden Biomass of Healthy Parasites' },
    sci: 'Kuris et al., Nature (2008)',
    field: { zh: '隱性份量', en: 'Hidden Weight' },
    tag: 'ecology',
    body: {
      zh: '人們總把寄生蟲當成噁心噪音，但量化加州河口生態系卻驚訝發現：所有寄生生物總重量竟然超過所有飛鳥總和，且種類極其繁多。牠們暗中調控宿主族群爆發並反映完整食物網健康度。看不見的底層組件未必微不足道。',
      en: 'Dissecting coastal estuaries revealed total parasite biomass rivals—or exceeds—all resident birds and top predators combined. Unseen regulatory networks carry real structural weight and signal intact trophic diversity.'
    },
    note: {
      zh: 'Kuris et al., Nature (2008) 徹底刷新生態學對「健康河口長什麼樣」的量化基準。',
      en: 'Kuris et al. (2008) showed richer, cleaner estuaries harbor paradoxically richer parasite diversity.'
    },
    query: 'parasite biomass estuary Kuris 2008 Nature healthy ecosystem'
  },
  {
    id: 'tree-nurse-shade-desert-cactus',
    title: { zh: '沙漠老灌木充當「保姆植物」護住幼仙人掌', en: 'Desert Nurse-Plant Facilitation' },
    sci: 'Carnegiea · Prosopis shade',
    field: { zh: '初期庇護', en: 'Startup Facilitation' },
    tag: 'ecology',
    body: {
      zh: '剛萌芽的巨人柱仙人掌極為嬌嫩，直接暴曬空沙地多半夭折，唯獨長在低矮沙漠牧豆樹陰影下才躲過酷暑霜凍安然長大；有趣的是幾十年後高大仙人掌反過來奪走水分壓縮老保姆生存空間。先借庇護長大再逐漸替換，是常見的生態接力節律。',
      en: 'Young saguaro cacti rarely survive bare blistering flats—they sprout beneath cool desert mesquite “nurse” trees before towering overhead decades later to slowly outcompete their original hosts. Facilitation early shifts smoothly into rivalry later.'
    },
    note: {
      zh: '這種「先助後競」的動態反轉（ontogenetic shift）提醒合作關係本身也隨生命階段改變平衡。',
      en: 'Common across arid ecosystems: shade lowers mortality first before root competition takes over.'
    },
    query: 'saguaro cactus nurse plant mesquite facilitation competition'
  },
  {
    id: 'river-beaver-salmon-temp-buffer',
    title: { zh: '深層地下湧泉與潭池替冷水魚留住夏暑避風港', en: 'Thermal Refugia in Warming Streams' },
    sci: 'Hyporheic cold patches',
    field: { zh: '微溫庇護', en: 'Thermal Refugia' },
    tag: 'ecology',
    body: {
      zh: '熱浪襲捲河川水溫逼近致死線時，整條溪的鱒魚與鮭魚並不會平均受熱死亡，而會紛紛擠進支流交匯處或地下潛流湧出的幾處冰冷「熱避難潭」。保留少量異質低溫微空間，就能幫整群度過短暫氣候尖峰。',
      en: 'During scorching summer peaks, cold-water trout abandon warm mainstems entirely to crowd sparse cold-water pockets fed by groundwater seeps and shaded tributaries. Small diverse refugia rescue entire populations past brief extremes.'
    },
    note: {
      zh: '現代溪流保育重視保護地下水潛流交換區（hyporheic zone），避免水泥護岸切斷這道天然降溫脈衝。',
      en: 'Hard armored streambeds sever hyporheic seepage, deleting vital cold refuges during heatwaves.'
    },
    query: 'cold water thermal refugia salmon trout hyporheic groundwater'
  },
  {
    id: 'frugivore-large-seed-megafauna',
    title: { zh: '大象滅絕讓大果實古樹失去唯一長距搬運客', en: 'Megafauna Ghost-Tree Dispersal' },
    sci: 'Janzen & Martin (1982) · Anachronisms',
    field: { zh: '失去夥伴', en: 'Lost Couriers' },
    tag: 'ecology',
    body: {
      zh: '美洲至今還活著酪梨、桑橙等過大厚皮、現代鹿松鼠根本咬不開吃不下的果實，那是過去為已滅絕的大地懶與乳齒象設計的「演化時代遺產」（anachronism）。環境巨變奪走舊基礎設施後，龐大遺產可能默默困在原地縮水。',
      en: 'Avocados and Osage oranges seem absurdly oversized for squirrels because they co-evolved to ride inside extinct giant ground sloths and mastodons across continents. When key distribution networks vanish, once-optimal designs strand in place.'
    },
    note: {
      zh: 'Janzen & Martin, Science (1982) 提出此令人拍案的「新熱帶演化時代錯誤」假說，強調歷史夥伴的長尾回響。',
      en: 'Janzen & Martin (1982) framed overgrown fruits as ecological ghosts awaiting vanished megafauna.'
    },
    query: 'evolutionary anachronism avocado megafauna Janzen Martin 1982'
  },
  {
    id: 'seabird-nutrient-upwelling-feedback',
    title: { zh: '上升流孕育魚群→海鳥→鳥糞再反哺沿岸微生態', en: 'Upwelling-to-Island Nutrient Loop' },
    sci: 'Marine–terrestrial subsidy',
    field: { zh: '循環閉環', en: 'Cross-Realm Loops' },
    tag: 'ecology',
    body: {
      zh: '冰冷深海上升流養肥表層沙丁魚與鯷魚，海鳥俯衝抓魚回荒島築巢排糞，讓原本寸草不生的火山礁石奇蹟長出昆蟲、蜥蜴與耐鹽植群。當兩大系統形成高強度雙向或單向溢流，邊界區常比內地富饒數倍。',
      en: 'Cold ocean upwelling feeds dense anchovy schools harvested by nesting seabirds whose guano turns barren desert rock islands into buzzing webs of insects, lizards, and hardy scrub. High-volume boundary spillover enriches arid edges dramatically.'
    },
    note: {
      zh: 'Polis et al. (1997) 以加州灣乾燥島嶼數據建立經典「跨界生態補貼」（spatial subsidy）理論框架。',
      en: 'Polis et al. (1997) codified spatial subsidies linking rich oceans straight onto arid coastlines.'
    },
    query: 'Polis 1997 spatial subsidy seabird guano arid island food web'
  },
  {
    id: 'soil-biochar-dark-earth-loop',
    title: { zh: '低氧悶燒木炭孔隙長期留住熱帶農土肥力', en: 'Terra Preta Charcoal Matrix' },
    sci: 'Porous carbon adsorption',
    field: { zh: '長效吸附', en: 'Long-Term Matrix' },
    tag: 'ecology',
    body: {
      zh: '亞馬遜原住民數百年前混合低溫悶燒炭屑、魚骨與廚餘造出比周邊紅土黑肥得多的「亞馬遜黑土」（Terra Preta）：多孔炭骨架鎖住雨水、離子與有益菌群不遭暴雨洗劫，至今仍肥沃不衰。給流動易流失的系統裝上一層穩定多孔載體。',
      en: 'Ancient Amazonians turned leached red dirt into rich lasting Terra Preta by blending porous charcoal, bone, and scraps; fine carbon pores keep water, minerals, and microbes anchored through tropical downpours centuries later. Stable porous scaffolds curb leaching.'
    },
    note: {
      zh: '類似自然森林火災後留下的微細黑炭，也長期作為北方針葉林地保留養分與吸附毒素的關鍵載體。',
      en: 'Wildfire charcoal serves the same slow adsorption role naturally across boreal conifer floors.'
    },
    query: 'Terra Preta biochar soil nutrient retention Amazon'
  },
  {
    id: 'coral-macroalgae-allelopathy',
    title: { zh: '海藻分泌脂溶性毒素擦傷鄰居珊瑚搶領地', en: 'Algal Allelopathy Turf War' },
    sci: 'Chemical warfare · Contact',
    field: { zh: '化學領域', en: 'Chemical Borders' },
    tag: 'ecology',
    body: {
      zh: '健康海草與大型海藻有時並非單純長太快蓋住珊瑚，而是表皮攜帶脂溶性化學毒素直接在接觸瞬間破壞珊瑚組織與共生藻，連帶嚇跑前來定居的小珊瑚幼體。在擁擠競爭環境裡，微小的接觸毒害即可鎖死長期領土優勢。',
      en: 'Competing seaweeds on stressed reefs deploy lipid-soluble surface toxins that bleach corals on contact and repel settling coral larvae—locking territory even without out-shading rivals. Tiny contact barriers preserve won turf fiercely.'
    },
    note: {
      zh: 'Rasher & Hay, PNAS (2010) 實測證實珊瑚礁「他感作用」（allelopathy）在魚群過度捕撈海域大幅加劇藻化失衡。',
      en: 'Rasher & Hay (2010) isolated specific surface terpenes driving coral decline after grazing fish vanish.'
    },
    query: 'coral reef seaweed allelopathy chemical defense Rasher Hay 2010'
  },
  {
    id: 'river-beaver-sediment-trap',
    title: { zh: '河狸壩沉降懸浮泥沙與重金屬淨化下游', en: 'Beaver Ponds as Sediment Sinks' },
    sci: 'Fluvial settling basin',
    field: { zh: '沉降緩衝', en: 'Settling Basins' },
    tag: 'ecology',
    body: {
      zh: '湍急山洪原本將泥沙與農業殘餘直沖下游水庫塞滿；層層階梯狀河狸塘突然放慢水流，讓粗細泥沙沉積在低洼谷底重建肥沃濕地草甸並緩衝極端洪峰。串聯多座小緩流沉降池，比單靠末端一座巨型濾水廠更抗衝擊。',
      en: 'Stepped series of beaver ponds suddenly decelerate rushing runoff, settling silt and nutrients upstream into fertile meadows while trimming flash-flood peaks downstream. Distributed settling basins cushion upstream surges before terminals flood.'
    },
    note: {
      zh: '這套天然階梯蓄洪策略已被美國西部多州納為低成本溪流復育與農村抗旱工具（Beaver Dam Analogs）。',
      en: 'Restorers now build low-tech wooden “beaver dam analogs” specifically to mimic this buffering cascade.'
    },
    query: 'beaver dam analog sediment retention flood attenuation'
  },
  {
    id: 'island-trophic-cascade-goats',
    title: { zh: '孤島移除外來山羊後幾十年內雲霧林自動復活', en: 'Island Recovery After Goat Removal' },
    sci: 'Passive rewilding resilience',
    field: { zh: '解除壓制', en: 'Release Recovery' },
    tag: 'ecology',
    body: {
      zh: '在加拉巴哥群島等脆弱孤島，僅需撤除過度啃食的入侵山羊並未刻意人工補種，土壤深處休眠數十年的原生灌木種子庫與樹林便迅速反彈並重新攔截海霧增加水源。很多病態系統並不缺設計好的藥方，只缺先挪走持續施暴的壓力源。',
      en: 'Clearing feral goats from ravaged Galapagos islets triggered explosive passive rebounds from hidden native seed banks—rebuilding misty canopy layers without massive tree planting. Sometimes fixing a broken system starts simply by stopping ongoing damage.'
    },
    note: {
      zh: '類似大規模被動復原成功案例還包括紐西蘭小離島清除鼠類後的夜間海鳥與昆蟲暴增。',
      en: 'Removing chronic stressors unlocks stored evolutionary capacity far cheaper than brute reconstruction.'
    },
    query: 'Galapagos invasive goat eradication passive forest recovery'
  },
  {
    id: 'kelp-drift-subsidy-beach',
    title: { zh: '衝上海灘的腐爛海帶餵活陸地沙蚤與海鳥', en: 'Beached Kelp Subsidizing Shore Webs' },
    sci: 'Wrack-line ecology',
    field: { zh: '漂流補貼', en: 'Drift Subsidies' },
    tag: 'ecology',
    body: {
      zh: '旅遊海灘常把衝上岸的褐藻當作髒亂垃圾清光，但天然「藻線帶」（wrack line）卻養活整套沙蚤、海鳥與陸生甲蟲，同時替沙丘留住種子與水分穩固海岸線。盲目把視線內的不整齊全部掃空，往往連同隱藏地基一併鏟平。',
      en: 'Groomed tourist beaches rake away washed-up kelp wrack as trash, unknowingly starving amphipods, shorebirds, and dune plants whose roots anchor the shoreline against storms. Scrubbing messy-looking borders strips vital hidden fuel.'
    },
    note: {
      zh: 'Polis & Hurd (1996) 量化墨西哥沿岸沙丘島嶼生態網中有相當大比例能量直接源於海浪送上的漂流海藻。',
      en: 'Beach wrack transfers marine productivity directly inland, stabilizing embryonic dunes passively.'
    },
    query: 'kelp wrack beach ecosystem subsidy shorebirds dune erosion'
  },
  {
    id: 'freshwater-mussel-water-polish',
    title: { zh: '淡水蚌把魚苗掛上鰓片借宿順帶淨化溪底', en: 'Freshwater Mussel Fish-Taxi Lifecycle' },
    sci: 'Unionida · Glochidia lure',
    field: { zh: '搭車演化', en: 'Host-Taxi Cycle' },
    tag: 'ecology',
    body: {
      zh: '緩慢爬行的淡水河蚌想把後代逆流送到上游極其困難，於是演化出像逼真小魚般的肉質誘餌吸引掠食魚張口，瞬間把微小鉤介幼蟲噴進魚鰓免費搭快車逆流旅行數周再脫落。利用他方剛性需求搭便車，化解自身低移動力死局。',
      en: 'Sluggish freshwater mussels cannot crawl upstream, so mothers ripple uncanny fleshy lures shaped like minnows; when bass bite, microscopic larvae hitch a harmless ride on fish gills upstream before dropping into clean gravel. Hijack stronger couriers’ daily routes.'
    },
    note: {
      zh: '代價是只要河川水壩切斷宿主洄游魚類路徑，原本能活百年的淡水蚌群便會失去繁殖能力逐漸老化滅絕。',
      en: 'Damming rivers severs host fish corridors, silently turning long-lived mussel beds functionally extinct.'
    },
    query: 'freshwater mussel glochidia fish lure Lampsilis dispersal'
  },
  {
    id: 'soil-nematode-trophic-release',
    title: { zh: '土壤原蟲與線蟲啃細菌反而加速植物吸氮', en: 'Microbial Loop Mineral Release' },
    sci: 'Clarholm microbial loop',
    field: { zh: '加速週轉', en: 'Turnover Unlock' },
    tag: 'ecology',
    body: {
      zh: '細菌雖然很會抓土裡的氮，卻把養分牢牢鎖在自己低碳氮比身體裡不放給植物；土壤線蟲與變形蟲透過不斷吃掉部分細菌並排出多餘氨態氮，反而幫大樹迅速解鎖庫存肥料。適度的捕食與週轉能避免資源卡死在靜止中介裡。',
      en: 'Soil bacteria hoard scarce nitrogen tightly inside living cells until grazing amoebae and nematodes eat them and excrete excess ammonia straight back to plant roots. Healthy predation keeps trapped capital flowing smoothly instead of stalling.'
    },
    note: {
      zh: 'Clarholm (1985) 證明無菌土壤加了細菌仍長不佳，唯有引入啃食細菌的原蟲後植物氮吸收才劇增。',
      en: 'Demonstrates why grazing links act as release valves inside closed soil nutrient loops.'
    },
    query: 'soil microbial loop protozoa nematode nitrogen mineralization Clarholm'
  },
  {
    id: 'ant-myrmecophyte-trash-feed',
    title: { zh: '豬籠草與食蟲鳳梨乾脆直接把樹鼩或螞蟻當廁所', en: 'Pitcher-Plant Lavatory Mutualisms' },
    sci: 'Nepenthes lowii · Tupaia montana',
    field: { zh: '轉化共生', en: 'Mutualism Pivot' },
    tag: 'ecology',
    body: {
      zh: '高海拔山區昆蟲稀少捕不到獵物，勞氏豬籠草乾脆把籠蓋長成寬平馬桶蓋並塗滿香甜果糖引來山地樹鼩站著邊舔邊排便，吸收極高含氮糞肥取代辛苦捕蟲。舊工具在原場景失效時，順勢改裝介面就能開出全新的低耗能生態位。',
      en: 'Where cold mountain peaks lack insects, Nepenthes lowii evolved flat sugary lids matching tree-shrew seating—trading sweet nectar snacks straight for nitrogen-rich droppings. Rewiring an old trap into a service station beats starving on legacy habits.'
    },
    note: {
      zh: 'Clarke et al., Biology Letters (2009) 實測發現此樹種五成至百分百的葉片氮素來源直接來自樹鼩糞肥。',
      en: 'Clarke et al. (2009) showed tree-shrew droppings supply most of this pitcher plant’s nitrogen budget.'
    },
    query: 'Nepenthes lowii tree shrew toilet mutualism Clarke 2009'
  },
  {
    id: 'mangrove-salt-leaf-sacrifice',
    title: { zh: '紅樹林把過量毒素全集中送入幾片即將掉落老葉', en: 'Mangrove Sacrificial Salt Leaves' },
    sci: 'Excoecaria · Senescent dumping',
    field: { zh: '棄葉排毒', en: 'Targeted Purge' },
    tag: 'ecology',
    body: {
      zh: '長期浸在鹹海水裡的植物若無力逐分子泵鹽，乾脆把滲進來的過量鈉離子集中塞進少數幾片泛黃老葉，再整片脫落丟回大海清帳。把長期累積的廢料集中打包進單一即將報廢的模組，就能保住其餘健康系統永不超載。',
      en: 'Unable to exclude every trace of seawater salt, certain mangroves shunt surplus sodium steadily into a handful of aging yellow leaves before dropping them overboard to flush toxic buildup clean. Pack waste into expiring modules and eject cleanly.'
    },
    note: {
      zh: '這也正是紅樹林葉叢裡偶爾可見單獨一兩片亮黃或轉紅「犧牲葉」的生理由來。',
      en: 'Classic low-cost garbage collection strategy bypassing expensive whole-body desalination pumps.'
    },
    query: 'mangrove sacrificial leaf salt accumulation shedding'
  },
  {
    id: 'seabird-burrow-aeration-forest',
    title: { zh: '海燕挖洞築巢兼排糞竟然替沿海雨林翻土施肥', en: 'Shearwater Burrows Driving Forest' },
    sci: 'Ardenna · Soil disturbance',
    field: { zh: '翻土供養', en: 'Burrow Engineering' },
    tag: 'ecology',
    body: {
      zh: '澳洲與紐西蘭外海數百萬隻鸌鳥與海燕每晚從海洋捕食歸島，鑽進深達一公尺的土洞睡覺順帶把泥土翻鬆通氣並灌滿高磷鳥糞，造就沿岸森林比無鳥島茂密許多。日常起居的副產行為往往遠勝刻意經營的單點干預。',
      en: 'Millions of burrowing shearwaters return nightly from ocean harvests to churn topsoil meters deep while dumping rich guano underground—supercharging forest density across coastal islets. Routine habits double as monumental tillage engines.'
    },
    note: {
      zh: '一旦野貓或外來鼠類襲擊造成海鳥撤離，整片沿海植物群與無脊椎泥土結構也會迅速劣化萎縮。',
      en: 'Predator invasions trigger cascading drops in soil moisture, oxygen, and seedling survival inland.'
    },
    query: 'shearwater seabird burrow soil aeration forest nutrients'
  },
  {
    id: 'whale-fish-nursery-carcass-bone',
    title: { zh: '海洋浮游矽藻爆發後養活深海與極地食物網', en: 'Polar Upwelling Spring Bloom' },
    sci: 'Spring critical depth trigger',
    field: { zh: '時機點火', en: 'Seasonal Ignition' },
    tag: 'ecology',
    body: {
      zh: '冬天極地海洋深水被風暴攪拌補充滿額養分，只缺日照與表層分層；春天陽光一強、表層融冰穩定下來，沉默整冬的矽藻便在一週內爆發千倍指數級綠潮，點火整座極地生態旺季。事前默默備滿原料，等邊界條件一轉就能瞬間起飛。',
      en: 'Winter storms mix rich deep nutrients up to polar surfaces where darkness stalls growth; the moment spring light stabilizes a shallow sunlit layer, diatoms ignite booming blooms powering whales and fisheries alike. Pre-staged stock explodes once one switch flips.'
    },
    note: {
      zh: 'Sverdrup (1953) 提出的「臨界深度假說」解釋了表層混合層變淺如何一鍵點燃春季藻華。',
      en: 'Sverdrup’s critical depth model (1953) captures the sharp ignition switch behind ocean spring blooms.'
    },
    query: 'Sverdrup critical depth hypothesis spring phytoplankton bloom'
  },
  {
    id: 'coral-parrotfish-space-clearing',
    title: { zh: '野火或颱風清出空岩才給慢生珊瑚重新安家機會', en: 'Clean Substrate Resets Growth' },
    sci: 'Clearing biofilms & space',
    field: { zh: '清盤重啟', en: 'Substrate Reset' },
    tag: 'ecology',
    body: {
      zh: '珊瑚幼蟲在長滿滑膩老藻與泥膜的舊礁面上極難著床；定期強浪、颶風或啃藻魚群刮除舊覆蓋層露出的乾淨白色礦岩，反而成為新世代珊瑚最搶手的落腳點。長壽生態系需要定期的「清盤抹平」才能迎來下一代更新。',
      en: 'Tiny coral larvae struggle to glue onto slimy overgrown rubble; periodic storms and intense herbivory scrape old crusts back to clean bare rock ready for fresh colonization. Periodic slate-clearing keeps slow builders regenerating.'
    },
    note: {
      zh: '若沒有健康草食魚群持續守住這片剛清出的白岩，速生絲藻便會在幾週內永久搶佔主權。',
      en: 'Clearing space works only when grazers hold down fast weeds long enough for slow corals to establish.'
    },
    query: 'coral larva settlement bare substrate parrotfish grazing reef'
  },
  {
    id: 'ecosystem-engineer-gopher-ash',
    title: { zh: '囊鼠挖土把地下良土翻蓋在死灰層上方救活草原', en: 'Pocket Gopher Ash-Flipping' },
    sci: 'Thomomys · Bioturbation',
    field: { zh: '翻層救災', en: 'Layer Mixing' },
    tag: 'ecology',
    body: {
      zh: '火山灰蓋滿大地隔絕氧氣種子難以突破；地下存活的囊鼠依舊每天挖洞，意外把火山灰底層富含微生物與礦質的舊好土翻到表層鋪開，啟動荒蕪高原最關鍵的植物復育基地。微小底部擾動能撕破看似死寂的封鎖硬殼。',
      en: 'When sterile volcanic ash sealed soil under suffocating blankets at Mount St. Helens, surviving pocket gophers tunneled upward dumping microbe-rich old soil back onto the surface—sparking oases of life. Bottom-up mixing cracks hard dead crusts.'
    },
    note: {
      zh: 'Crisafulli 等長期生態學家記錄顯示在有囊鼠土堆的樣區，植物萌芽物種數與密度遠勝無囊鼠空白區。',
      en: 'Decades of field plots confirm gopher mounds act as living fertility beacons atop barren volcanic plains.'
    },
    query: 'pocket gopher Mount St Helens ash recovery soil mixing'
  },
  {
    id: 'forest-understory-sunfleck-harvest',
    title: { zh: '雨林底層耐陰草專靠數秒鐘移動「光斑」活下去', en: 'Understory Sunfleck Harvesting' },
    sci: 'Transient canopy light gaps',
    field: { zh: '碎片紅利', en: 'Micro-Pulse Intake' },
    tag: 'ecology',
    body: {
      zh: '熱帶雨林地面全年平均陽光不足樹冠百分之二，但隨風搖晃樹葉偶爾漏下幾秒至幾分鐘的亮光斑（sunflecks），卻佔底層耐陰植物整日總光合碳收入的四至八成。在極度貧瘠區間，迅速捕捉稍縱即逝的微小脈衝遠勝空等穩定大補給。',
      en: 'Rainforest floors receive barely ~1–2% average sunlight, yet flickering seconds-long sunflecks sliding across leaves supply 40–80% of daily carbon income for shade-adapted herbs. Rapid response to fleeting scraps feeds quiet survivors.'
    },
    note: {
      zh: 'Pearcy (1990) 實測證實耐陰植物即使在光斑掠過後幾秒仍能維持高「誘導後光合作用」榨乾餘輝。',
      en: 'Pearcy (1990) showed shade leaves remain primed to extract extra carbon seconds after brief flashes vanish.'
    },
    query: 'forest understory sunflecks photosynthesis Pearcy 1990'
  },
  {
    id: 'river-clam-invasive-warning',
    title: { zh: '過濾速度太快的外來斑馬貽貝竟徹底抽乾湖面養分', en: 'Zebra Mussel Clear-Water Shock' },
    sci: 'Dreissena polymorpha',
    field: { zh: '過度最佳化', en: 'Over-Optimization' },
    tag: 'ecology',
    body: {
      zh: '歐洲入侵的斑馬貽貝塞滿五大湖後把濁水濾成驚人的藍水晶，表面看似「水變乾淨了」，實則抽光了整座湖泊表層浮游生物讓底層原住民餓死、毒藻趁光穿透暴增。某項指標「越乾淨越極致」未必對整座生態系統是好事。',
      en: 'Invasive zebra mussels cleared murky Great Lakes water to breathtaking transparency—yet stripped out the edible plankton base supporting native fisheries while lighting deeper floors for toxic blooms. Pushing one crisp metric to extremes wrecks hidden balances.'
    },
    note: {
      zh: '經典生態警示案例：單一功能效率爆表常伴隨未預期系統級資源飢荒。',
      en: 'Shows why crystal-clear water signals ecosystem imbalance just as often as murky eutrophication.'
    },
    query: 'zebra mussel Great Lakes water clarity trophic shift ecology'
  },
  {
    id: 'mangrove-crab-carbon-balance',
    title: { zh: '高溫乾季草原植物透過落葉保留根部微環境', en: 'Savanna Dry-Season Self-Mulch' },
    sci: 'Dry litter thermal blanket',
    field: { zh: '地表覆蓋', en: 'Self-Mulching' },
    tag: 'ecology',
    body: {
      zh: '溫帶與乾季森林落下的枯葉並非無用垃圾，而是幫土壤擋住正午高溫、減少蒸散並緩和雨水敲擊板結的天然保護膜，慢慢化為黑土養活來年新根。不急著掃除所有陳舊痕跡，留一層適度保護毯更能護住核心資產。',
      en: 'Fallen dry leaves shield soil against direct midday scorching, pounding raindrops, and runaway evaporation while feeding tomorrow’s roots slowly. Leaving sensible natural residue insulates underlying capital far better than scrubbing dirt bare.'
    },
    note: {
      zh: '現代生態農法與都市微公園愈來愈強調「保留落葉覆蓋」（leave the leaves）而非全數清運焚燒。',
      en: 'Conservation agriculture replicates natural leaf blankets via no-till crop residue mulching.'
    },
    query: 'forest leaf litter mulch soil moisture retention microbial'
  },
  {
    id: 'reef-fish-nocturnal-diurnal-shift',
    title: { zh: '珊瑚礁採「早晚兩班制」把同一棟住宅用兩次', en: 'Coral Reef Day–Night Shift Swap' },
    sci: 'Diurnal–nocturnal turnover',
    field: { zh: '時分複用', en: 'Time-Sharing Space' },
    tag: 'ecology',
    body: {
      zh: '空間寸土寸金的珊瑚礁在黃昏上演精準換班：白天熱鬧的鸚鵡魚與雀鯛鑽進洞穴沉睡，夜間專吃浮游動物的大眼鯛與松毬魚隨即游出接管同一片水域。把高價硬體按晝夜拆給兩組需求互補的族群共用，瞬間讓承載量翻倍。',
      en: 'Crowded coral reefs run double shifts: daytime grazers tuck into rocky crevices at sunset just as wide-eyed nocturnal feeders surge out over identical turf. Time-sharing premium real estate cleanly doubles capacity without building extra reef.'
    },
    note: {
      zh: 'Helfman (1986) 詳細記錄黃昏約三十分鐘的靜謐換班空窗（quiet period），恰是掠食者最活躍的襲擊時段。',
      en: 'A brief dusk “quiet period” marks the transition window when ambush predators strike hardest.'
    },
    query: 'coral reef diurnal nocturnal changeover quiet period Helfman'
  },
  {
    id: 'soil-mycorrhiza-water-lift',
    title: { zh: '深根巨樹夜晚把地下水「泵」上乾涸表土分享', en: 'Hydraulic Lift Soil Redistribution' },
    sci: 'Hydraulic redistribution',
    field: { zh: '夜間均勻', en: 'Nighttime Redistribution' },
    tag: 'ecology',
    body: {
      zh: '白晝氣孔大開蒸散時大樹全速抽水；入夜氣孔關閉後，深根卻把潮濕底層地下水順著水勢差「倒灌」湧出在乾涸表層土壤，讓細根與周圍淺根草本隔晨受惠。無需幫浦，只靠壓差平衡就完成跨深度水份平滑調配。',
      en: 'At night when leaf pores shut, deep-rooted desert and forest trees passively leak groundwater upward into parched shallow topsoil along pressure gradients, keeping fine feeder roots and neighboring herbs moist. Passive equalization balances vertical supply cliffs.'
    },
    note: {
      zh: 'Richards & Caldwell (1987) 首度以熱電偶測得「水力提升」（hydraulic lift）；後來證實某些雨季甚至會逆向執行「水力下輸」。',
      en: 'Bidirectional hydraulic redistribution can also push excess rain straight downward into dry deep reserves.'
    },
    query: 'hydraulic lift redistribution deep tree roots Richards Caldwell 1987'
  },
  {
    id: 'river-beaver-amphibian-nursery',
    title: { zh: '河狸打造的靜水淺池大幅推高兩棲與蜻蜓多樣性', en: 'Beaver Ponds Boost Amphibian Grids' },
    sci: 'Lentic habitat creation',
    field: { zh: '補齊異質', en: 'Habitat Diversity' },
    tag: 'ecology',
    body: {
      zh: '單調快速的山間溪流原本只適合極少數急流水生昆蟲；河狸稍微截出幾池溫熱靜水，瞬間讓青蛙、蠑螈、蜻蜓與水鳥的棲地多樣性飆升。在均質快速流動的世界裡，安插幾處緩慢停駐的池塘就能孵化全新物種組合。',
      en: 'Swift rocky mountain streams host only specialists adapted to rushing drag; modest beaver dams tuck calm sunlit ponds inside narrow valleys, igniting explosions in frogs, dragonflies, and waterfowl. Adding quiet slow pools enriches fast-paced landscapes.'
    },
    note: {
      zh: 'Wright et al., Oikos (2002) 實測證實河狸工程可將單一河谷的草本植物總物種數拉升逾兩成五至三成以上。',
      en: 'Wright et al. (2002) measured substantial landscape-scale plant diversity jumps across beaver-engineered valleys.'
    },
    query: 'beaver pond biodiversity amphibians dragonflies Wright 2002'
  },
  {
    id: 'deep-ocean-whale-fall-succession',
    title: { zh: '沒有陽光的海底連沉木也能撐起專屬分解社群', en: 'Wood-Fall Deep-Sea Communities' },
    sci: 'Xylophaga wood-boring clams',
    field: { zh: '隨機綠洲', en: 'Random Oases' },
    tag: 'ecology',
    body: {
      zh: '隨颱風洪水沖入深海的巨樹幹沈落泥底，雖極其罕見卻迅速引來專吃木頭的鑿木蛤與化能微生物建起微型村落，成為深海物種跨洋遷徙的中繼跳板。任何隨機掉入荒漠的高濃度資源，都能孕育專精拾荒的獨特生態鏈。',
      en: 'Storm-swept tree trunks sinking onto muddy abyssal plains host specialized wood-boring clams and sulfur microbes that linger for decades as miniature islands. Rare concentrated windfalls sustain niche specialist chains even in barren voids.'
    },
    note: {
      zh: 'Distel 等人揭示沉木社群與熱泉生物共享部分演化親緣，證實「腐木與鯨骨」曾替深海生命鋪設遷移階梯。',
      en: 'Wooden stepping-stone hypothesis links ancient wood falls directly to vent-dwelling mussel ancestors.'
    },
    query: 'deep sea wood fall ecosystem Xylophaga stepping stone Distel'
  },
  {
    id: 'mangrove-eelgrass-carbonate-buffer',
    title: { zh: '海草床行光合作用時局部拉高海水酸鹼值替鄰近珊瑚緩衝酸化', en: 'Seagrass Local Acid-Buffering Halo' },
    sci: 'CO₂ drawdown · pH halo',
    field: { zh: '微域緩衝', en: 'pH Buffering' },
    tag: 'ecology',
    body: {
      zh: '海洋酸化正腐蝕珊瑚骨骼，但生長在珊瑚礁旁的大型海草床白天強力吸收水中二氧化碳，能把周圍海域酸鹼值微幅抬高並延長珊瑚鈣化作業窗口。替脆弱核心旁邊擺一塊具反向調節機能的鄰居模組，就能創造局部穩定的庇護微氣候。',
      en: 'Photosynthesizing seagrass beds beside coral reefs draw down dissolved CO₂ each afternoon, locally nudging pH gentler to ease skeleton building during acidifying tides. Pairing sensitive assets alongside offsetting neighbors carves gentle micro-buffers.'
    },
    note: {
      zh: '學界補充此緩解僅局限於淺水靜流周邊數公尺內的日間窗期，仍須結合全球減排治理。',
      en: 'Local daytime buffering helps immediate reef edges yet cannot replace planetary emissions cuts.'
    },
    query: 'seagrass ocean acidification pH buffering halo coral reef'
  },
  {
    id: 'fungal-lichen-nitrogen-fix-moss',
    title: { zh: '北方苔原羽狀苔蘚背著藍綠菌當行動氮肥廠撐起整片寒林', en: 'Feather Moss Nitrogen Symbiosis' },
    sci: 'Pleurozium schreberi · Nostoc',
    field: { zh: '寒帶供養', en: 'Boreal Fertilizer' },
    tag: 'ecology',
    body: {
      zh: '北美與北歐針葉林土壤冰冷貧瘠、幾乎毫無豆科植物存活，卻靠鋪滿地表的羽狀苔蘚葉片寄宿固氮藍綠菌默默生產該區高達一半的新鮮氮素。不起眼的底層地毯往往默默扛住整片巨木森林的基礎糧草線。',
      en: 'Frigid boreal soils lack legumes, yet humble woodland feather mosses harbor nitrogen-fixing cyanobacteria inside tiny leaf crevices—supplying up to half of all fresh forest nitrogen input silently. Unflashy carpet layers often underpin towering giants.'
    },
    note: {
      zh: 'DeLuca et al., Nature (2002) 揭示這座長久被遺忘在寒林腳底的全球關鍵隱形固氮引擎。',
      en: 'DeLuca et al., Nature (2002) revealed mosses drive major nitrogen flows across vast northern forests.'
    },
    query: 'feather moss cyanobacteria nitrogen fixation boreal DeLuca 2002'
  },
  {
    id: 'beaver-pond-groundwater-recharge',
    title: { zh: '河狸築起的連串小水池像漏斗般慢慢把洪水補灌回乾涸地下含水層', en: 'Beaver Ponds Recharge Aquifers' },
    sci: 'Hyporheic infiltration',
    field: { zh: '蓄水補庫', en: 'Aquifer Recharge' },
    tag: 'ecology',
    body: {
      zh: '平滑水泥河槽把暴雨數小時內轟出大海一滴不留；河狸階梯池塘則把急流鋪寬放慢，讓清水安靜滲進兩岸礫石層補滿地下含水庫，等到夏季無雨時再緩緩吐回溪谷保持水流不斷。慢下來鋪開接觸面，才能將短暫暴富存進長期穩定帳戶。',
      en: 'Concrete ditches blast storm runoff out to sea in hours; stepped beaver ponds slow floods across wide gravel beds, sinking water gently back into groundwater aquifers that seep clear flow all summer long. Slow spread banks fleeting windfalls steadily.'
    },
    note: {
      zh: 'Westbrook et al. (2006) 在洛磯山脈實測證實河狸壩可把周邊谷地地下水位穩定墊高並擴大濕地面積。',
      en: 'Westbrook et al. (2006) tracked broad water-table lift radiating far laterally past single dams.'
    },
    query: 'beaver dam groundwater recharge aquifer summer baseflow Westbrook'
  },
  {
    id: 'coral-parrotfish-sleeping-cocoon',
    title: { zh: '鸚鵡魚每晚吐出透明「氣味睡袋」隔絕體味避開夜間海鰻嗅探', en: 'Parrotfish Odor-Blocking Cocoon' },
    sci: 'Scarus · Mucus sleeping bag',
    field: { zh: '夜宿隱匿', en: 'Scent Stealth' },
    tag: 'ecology',
    body: {
      zh: '白晝悠哉啃藻的鸚鵡魚一到黃昏就鑽進礁縫，花上一小時分泌透明黏液膜將全身包成隔離睡袋，一方面擋住吸血等足寄生蟲，一方面鎖死自身氣味免被夜行海鰻聞出來。休息維修期間若失去動態警戒，記得拉起一層被動氣味防火牆。',
      en: 'At dusk parrotfish weave translucent mucus sleeping bags over themselves inside coral nooks, masking body scents from prowling moray eels while blocking biting night parasites. Idle sleeping gear deserves cheap passive privacy shrouds.'
    },
    note: {
      zh: 'Grutter et al., Biology Letters (2011) 證實這層睡袋顯著減少夜間寄生蟲叮咬次數。',
      en: 'Grutter et al. (2011) confirmed sealed mucus envelopes slash nocturnal ectoparasite attacks sharply.'
    },
    query: 'parrotfish mucus cocoon night parasites moray eel Grutter 2011'
  },
  {
    id: 'whale-fall-bone-worms-acid',
    title: { zh: '食骨蠕蟲沒有嘴卻派綠色「根毛」滴酸溶開鯨骨吃盡深海殘存脂肪', en: 'Bone-Eating Worm Acid Mining' },
    sci: 'Osedax · Symbiotic roots',
    field: { zh: '深度榨取', en: 'Asset Deconstruction' },
    tag: 'ecology',
    body: {
      zh: '一般清道夫啃光鯨肉後便散去，以為剩下堅硬骨頭毫無油水；但無口無胃的食骨蠕蟲立刻扎進骨孔分泌酸液溶解磷灰石，交給體內共生菌吃盡骨髓膠原與脂質，連殘渣都不浪費。懂得深入處理別人嫌棄的頑強廢料，便獨佔毫無對手的利基藍海。',
      en: 'Once sharks strip meat from sunken whales, mouthless Osedax worms send green acid-dripping roots straight into dense bones to feed internal bacteria on trapped collagen and fat. Cracking stubborn overlooked waste opens wide uncontested niches.'
    },
    note: {
      zh: 'Rouse et al., Science (2004) 揭曉這群曾被譽為深海奇蹟的「食骨花」蠕蟲居然全數雌大雄微（微小雄蟲寄生雌體管鞘內）。',
      en: 'Discovered by Rouse et al. (2004); tiny dwarf males dwell hidden inside giant female tubes.'
    },
    query: 'Osedax bone eating worm whale fall acid Rouse 2004 Science'
  },

  // === Evolutionary Game & Mechanisms (expanded) (+109) ===
  {
    id: 'batesian-mimicry-freeload',
    title: { zh: '貝氏擬態借強者招牌省下造毒成本', en: 'Batesian Mimicry Free-Riding' },
    sci: 'Henry Walter Bates (1862)',
    field: { zh: '擬態博弈', en: 'Mimicry Strategy' },
    tag: 'evolution',
    body: {
      zh: '食蚜蠅毫無螫針與毒囊，卻穿起黃黑相間制服模仿兇猛黃蜂嚇跑掠食鳥，白白享受警戒色紅利。但一旦無毒模仿者比例膨脹超過真正有毒本尊，掠食者試錯拆穿後整個共享招牌便會一起貶值。搭便車策略永遠有明確的容量上限。',
      en: 'Harmless hoverflies sport yellow-black wasp stripes to bluff birds free of venom costs—until freeloaders outnumber true wasps, eroding trust in the warning label for everyone. Copycat leverage survives only while genuine signals stay credible.'
    },
    note: {
      zh: '與雙方皆有毒、共同分攤教學成本的「穆勒擬態」互補，構成經典的頻率依賴選擇賽局。',
      en: 'Classic negative frequency-dependent selection: rare mimics profit, abundant mimics spoil the brand.'
    },
    query: 'Batesian mimicry hoverfly wasp frequency dependent selection'
  },
  {
    id: 'rock-paper-scissors-lizard',
    title: { zh: '三策略循環互剋打破贏家通吃僵局', en: 'Side-Blotched Lizard RPS Cycle' },
    sci: 'Uta stansburiana · Sinervo (1996)',
    field: { zh: '循環均衡', en: 'Cyclic Stability' },
    tag: 'evolution',
    body: {
      zh: '美國側斑蜥蜴的三種喉色雄性竟上演真人版「剪刀石頭布」：強勢橙喉擊潰溫和藍喉、藍喉守妻防住潛行黃喉、黃喉卻又趁橙喉地盤過大溜進去偷渡。非遞移的環狀制衡讓三種截然不同的策略得以長期並存而不歸一。',
      en: 'Three throat colors in male side-blotched lizards lock into living rock-paper-scissors: aggressive orange beats loyal blue, blue guards against sneaky yellow, and yellow slips behind distracted orange. Intransitive loops block single monopolies.'
    },
    note: {
      zh: 'Sinervo & Lively, Nature (1996) 以多年野外追蹤完整拍到三種色型每隔約 4–6 年輪流稱王又回落的週期波。',
      en: 'Sinervo & Lively (1996) tracked real multi-year oscillation waves across wild lizard populations.'
    },
    query: 'side blotched lizard rock paper scissors Sinervo Lively 1996'
  },
  {
    id: 'hawk-dove-ess-equilibrium',
    title: { zh: '鷹鴿賽局揭示「偶爾退讓」才是演化穩定解', en: 'Hawk–Dove Evolutionarily Stable Mix' },
    sci: 'Maynard Smith & Price (1973)',
    field: { zh: '演化賽局', en: 'Evolutionary Game Theory' },
    tag: 'evolution',
    body: {
      zh: '遇見衝突永遠死戰到底的「鷹」在全都是「鴿」的世界大殺四方，一旦族群裡鷹變多、重傷成本飆過戰利品價值時，懂得適時避讓止損的鴿反而開始穩賺。當代價高於獎賞，混合比例或先試探再退讓才是長壽穩定策略。',
      en: 'Pure fighters dominate peaceful crowds until rivals are mostly fighters too, when severe injury costs overtake prize value and cautious doves thrive again. Whenever escalation wrecks both sides, mixed restraint beats blind aggression.'
    },
    note: {
      zh: '此模型同時誕生了演化生物學與經濟學共用基石概念：「演化穩定策略」（ESS）。',
      en: 'Introduced Evolutionarily Stable Strategy (ESS), explaining ritualized antler clashing without deadly stabs.'
    },
    query: 'hawk dove game ESS Maynard Smith Price 1973'
  },
  {
    id: 'peacock-tail-runaway-selection',
    title: { zh: '費雪失控選擇能推高華而不實的奢侈特徵', en: 'Fisherian Runaway Ornamentation' },
    sci: 'Positive mating preference loop',
    field: { zh: '性擇理論', en: 'Sexual Selection' },
    tag: 'evolution',
    body: {
      zh: '如果某群雌性剛好微微偏愛長尾雄性，就算長尾妨礙逃跑，只要生下「一樣被偏好」的性感兒子就足以抵消存活折損，形成自我強化的偏好—特徵正回饋飛輪。表面看似荒謬的奢華裝備，常由純內部預期自我實現推高。',
      en: 'Even traits hindering survival can explode when female preference and male ornament become genetically linked: picking flashy mates yields “sexy sons” favored by the next generation too. Self-reinforcing tastes propel extravagant extremes.'
    },
    note: {
      zh: '由 Ronald Fisher (1930) 提出；實務上仍常與誠實健康訊號（Zahavi）及寄生蟲抗性並存作用。',
      en: 'Balanced continuously in wild nature once physical handicap kills ornaments exceeding survival ceilings.'
    },
    query: 'Fisherian runaway sexual selection sexy son hypothesis'
  },
  {
    id: 'mullers-ratchet-asexual-decay',
    title: { zh: '純無性繁殖難逃有害突變單向累積棘輪', en: 'Muller’s Ratchet Mutation Decay' },
    sci: 'Hermann Muller (1964)',
    field: { zh: '遺傳代價', en: 'Genetic Load' },
    tag: 'evolution',
    body: {
      zh: '完全靠複製貼上、不進行基因重組的小族群裡，只要偶發隨機漂變弄丟了「最健康零突變那一代」，就再也拼不回完美原版，錯誤只能像棘輪齒一樣單向越積越多。偶爾打散重組洗牌是長期系統避免技術債崩盤的必付保費。',
      en: 'In small asexual lineages without recombination, chance loss of the least-mutated clone is irreversible—harmful errors click upward like a one-way ratchet until fitness falters. Occasional shuffling pays vital premiums against creeping decay.'
    },
    note: {
      zh: '但如蛭形輪蟲（bdelloid rotifers）卻罕見打破規則存活數千萬年，靠的是大量吸收外源基因（HGT）與頻繁乾旱重組修復。',
      en: 'Bdelloid rotifers famously sidestep the ratchet partly by stealing alien DNA during drought repairs.'
    },
    query: 'Muller ratchet asexual mutation accumulation bdelloid rotifer'
  },
  {
    id: 'dollo-law-irreversibility',
    title: { zh: '失去的複雜器官極難照原路徑完整長回來', en: 'Dollo’s Law of Irreversibility' },
    sci: 'Louis Dollo (1893)',
    field: { zh: '路徑依賴', en: 'Path Dependence' },
    tag: 'evolution',
    body: {
      zh: '一旦物種徹底丟棄眼睛、牙齒或翅膀轉入新環境，相關基因組失去維持壓力就會迅速突變爛光，日後就算環境重返當年也難以原樣復原，往往只能拿別的零件湊合重造。拆除易、原樣重建難，退場舊基礎設施前務必審慎。',
      en: 'Complex organs abandoned long enough accumulate unmaintained decay until going back along the exact same blueprint becomes statistically impossible; returning lineages cobble workarounds instead. Demolition runs cheap, true rollback rarely exists.'
    },
    note: {
      zh: '學界偶爾記錄到極少數短期「返祖」（如竹節蟲重獲翅脈爭議）例子，多數發生在關鍵調控開關尚未徹底崩毀前。',
      en: 'Rare seeming reversals occur mainly when silent regulatory modules survive briefly before mutational rot.'
    },
    query: 'Dollo law irreversibility evolution loss of complex traits'
  },
  {
    id: 'allopatric-speciation-isolation',
    title: { zh: '物理隔離切斷雜交才能讓實驗分支獨立成型', en: 'Allopatric Isolation Speciation' },
    sci: 'Geographic barrier divergence',
    field: { zh: '物種分化', en: 'Speciation Mechanics' },
    tag: 'evolution',
    body: {
      zh: '只要群體持續高頻混雜互通，任何微小的激進新嘗試都會被主流多數派瞬間稀釋拉回平均；唯有當海峽、山脈或裂谷暫時隔開兩個子群，獨特適應與新架構才能安心發芽演化成全新物種。真正突破常需要先有一間不被主流干擾的隔離沙盒。',
      en: 'Constant mixing washes bold innovations back into the population average; when rivers, straits, or mountains temporarily isolate subsets, divergent ideas incubate safely into distinct species. Radical experiments thrive inside quiet sandboxes.'
    },
    note: {
      zh: '巴拿馬地峽於三百萬年前升起切斷太平洋與加勒比海後，即在兩側催生出大量成對的姊妹槍蝦物種。',
      en: 'Closing the Isthmus of Panama forged dozens of matched snapping-shrimp sister pairs split across twin seas.'
    },
    query: 'allopatric speciation snapping shrimp Isthmus of Panama'
  },
  {
    id: 'sympatric-speciation-apple-maggot',
    title: { zh: '不必隔開山海光靠改換作息時間也能分裂物種', en: 'Sympatric Timing Divergence' },
    sci: 'Rhagoletis pomonella',
    field: { zh: '快速分化', en: 'Timing Speciation' },
    tag: 'evolution',
    body: {
      zh: '原本只寄生北美野山楂的果實蠅，在歐洲蘋果引進短短兩百年內便有亞群改到較早熟的蘋果樹產卵交配，因為兩邊結果季節錯開減少彼此見面，就在同一座果園裡走上分化成兩物種的快車道。時區錯開本身就能造出隱形圍牆。',
      en: 'Within two centuries of apples reaching North America, some hawthorn flies shifted onto earlier-ripening apples; mismatched calendars curbed cross-mating inside the exact same orchard, sparking live divergence. Shifting schedules erects invisible borders.'
    },
    note: {
      zh: '這是現代演化生物學於人類眼皮底下即時捕捉到的經典同域分化（sympatric speciation）進行式。',
      en: 'Textbook live case of ecological host-shifting splitting populations without geographic walls.'
    },
    query: 'Rhagoletis pomonella apple maggot sympatric speciation'
  },
  {
    id: 'ring-species-gradual-drift',
    title: { zh: '環形物種證明微小漸進差異累積後也能斷成兩邊', en: 'Ring Species Continuum Proof' },
    sci: 'Ensatina · Larus continuum',
    field: { zh: '連續分化', en: 'Continuum Splitting' },
    tag: 'evolution',
    body: {
      zh: '加州無肺蠑螈沿著中央山谷東西兩側一路繞行擴散，每相鄰兩站都能自由雜交，唯獨在最南端兩路繞回相見時差異已大到彼此不相容。每一步微調都完全相容無痛，累積一圈後卻意外裂變成不相通的兩個體系。',
      en: 'Ensatina salamanders spread down both flanks of California’s Central Valley, interbreeding smoothly with neighbors at every link—yet meeting endpoints in the south refuse to mix. Tiny compatible steps compound quietly into hard incompatibilities.'
    },
    note: {
      zh: '類似現象曾用來展示「微演化」與「巨演化」間並無神秘鴻溝，儘管現代 DNA 檢驗顯示部分環形歷史曾有短暫隔離插曲。',
      en: 'Genomic tests add nuance showing historic breaks in some rings, yet the core gradual-drift lesson holds vivid.'
    },
    query: 'Ensatina salamander ring species speciation genomics'
  },
  {
    id: 'evo-devo-hox-toolkit-reuse',
    title: { zh: '果蠅與人類共用同一套「總開關基因工具箱」', en: 'Deep Homology Hox Toolkit' },
    sci: 'Hox genes · Evo-devo',
    field: { zh: '模組重組', en: 'Module Reuse' },
    tag: 'evolution',
    body: {
      zh: '無論昆蟲觸角、鳥翅還是人類脊椎骨，決定「哪一段長頭、哪一段長肢」的其實都是同組跨五億年幾乎不變的 Hox 調控基因。演化高明處從不在每次重寫整套代碼，而在重新排程老舊工具箱元件的啟停時機與位置。',
      en: 'Flies, fish, and humans sculpt wildly different bodies using the exact same ancient Hox master-switch genes conserved half a billion years. Grand innovation rearranges timing and placement of reliable old subroutines instead of coding from scratch.'
    },
    note: {
      zh: '這項發現揭開演化發育生物學（Evo-Devo）核心震撼：「基因變化多發生在開關（順式調控），少破壞核心蛋白」。',
      en: 'Switches (cis-regulatory enhancers) mutate far more freely than fragile core developmental proteins.'
    },
    query: 'Hox genes deep homology evo-devo cis-regulatory evolution'
  },
  {
    id: 'founder-effect-bottleneck-drift',
    title: { zh: '極少數開拓者帶走什麼基因便決定未來千秋', en: 'Founder Effect Path Bias' },
    sci: 'Genetic bottleneck · Drift',
    field: { zh: '初始偏誤', en: 'Startup Sampling' },
    tag: 'evolution',
    body: {
      zh: '少數幾隻動物意外漂流到無人荒島繁衍成大族群後，族群內稀有特徵的頻率往往劇烈偏離大陸原版——並非因為那些特徵更優秀，純粹是首批登陸者隨機剛好帶著它。早期極小團隊的偶然習慣，常在放大百倍後僵化成難改的基因底色。',
      en: 'When a tiny stranded band seeds an entire island population, quirks they carried purely by luck swell into widespread defaults—not because they outperform rivals, just from startup sampling noise. Early accidents harden easily into permanent legacy.'
    },
    note: {
      zh: '像太平洋平格拉普島（Pingelap）因 1775 年颱風後僅餘約二十名倖存者，導致後裔色盲（achromatopsia）比例遠超全球千倍。',
      en: 'Pingelap Island’s post-typhoon bottleneck left inherited color blindness vastly higher than anywhere else.'
    },
    query: 'founder effect genetic bottleneck Pingelap Island achromatopsia'
  },
  {
    id: 'epistasis-rugged-fitness-landscape',
    title: { zh: '基因互動造出崎嶇山谷讓局部最佳難以跳越', en: 'Fitness Landscape Valley Traps' },
    sci: 'Sewall Wright (1932) · Epistasis',
    field: { zh: '搜尋地形', en: 'Landscape Topology' },
    tag: 'evolution',
    body: {
      zh: '改變單一零件的效果往往取決於其他零件怎麼搭（上位性），使適應度地形充滿高峰與深谷；純貪心逐小步往上爬的演化常會卡在次佳小山頭，永遠跨不進對面更高峰。當系統高度耦合，有時須先容忍短暫退步或一次跳雙步才能脫困。',
      en: 'Because genes interact steeply (epistasis), payoff maps sprout jagged peaks split by deep valleys where strict step-by-step climbing strands populations on modest hills. Tightly coupled systems sometimes need neutral drift or brief dips to reach higher summits.'
    },
    note: {
      zh: '賴特（Sewall Wright）提出「動態平衡論」，建議透過小亞群隔離漂變偶爾跳出局部最適陷阱。',
      en: 'Mirrors simulated annealing and random restarts used in modern optimization algorithms.'
    },
    query: 'Sewall Wright fitness landscape epistasis local optimum'
  },
  {
    id: 'hitchhiking-selective-sweep',
    title: { zh: '搭上強勢更新順風車的平庸缺點也能橫掃全網', en: 'Genetic Hitchhiking Sweeps' },
    sci: 'Maynard Smith & Haigh (1974)',
    field: { zh: '捆綁效應', en: 'Bundled Side-Effects' },
    tag: 'evolution',
    body: {
      zh: '每當染色體某處誕生一個超級有利新突變並快速霸佔族群，緊鄰它旁邊的中性甚至略帶瑕疵的舊基因也會因來不及切割而「連帶打包」暴紅全場。看到某項流行特色席捲市場時，先別急著讚美每個細節，說不定它只是搭對了便車。',
      en: 'When one blockbuster mutation sweeps fast through a population, mediocre or mildly buggy neighbor genes linked right beside it ride the wave to ubiquity too. Popular bundles often shelter unnoticed junk along for the ride.'
    },
    note: {
      zh: '基因組掃描正是利用這些「周圍多樣性被瞬間抹平的長條痕跡」來倒推近期發生的強選擇歷史。',
      en: 'Leaves telltale diversity troughs across chromosomes signaling recent rapid sweeps.'
    },
    query: 'genetic hitchhiking selective sweep linked mutation diversity'
  },
  {
    id: 'pleiotropy-mutation-constraint',
    title: { zh: '一個關鍵模組牽動太多下游會讓它幾乎改不動', en: 'Pleiotropy Freezes Core Hubs' },
    sci: 'One gene → many traits',
    field: { zh: '耦合僵化', en: 'Coupling Lock-In' },
    tag: 'evolution',
    body: {
      zh: '某顆基因若同時控制胚胎神經、骨骼與心臟發育（多效性），幾乎任何結構性修改都會惹出連環災難，結果演化乾脆徹底凍結它幾億年不動。高度共用的底層模組雖然省開發費，代價卻是未來創新自由度急遽縮水。',
      en: 'Genes wiring eyes, fingers, and kidneys all at once (pleiotropy) can rarely change without breaking something else, freezing them solidly across eons. Heavy reuse slashes upfront cost while welding down future maneuverability.'
    },
    note: {
      zh: '這也是為什麼高階演化的創新多轉往「周邊模組複製一份再微調」而非直接硬改共用核心。',
      en: 'Explains why evolution leans on gene duplication before daring to tinker with vital shared code.'
    },
    query: 'pleiotropy evolutionary constraint gene conservation core module'
  },
  {
    id: 'gene-duplication-neofunction',
    title: { zh: '先複製備份一份再大膽魔改出全新功能', en: 'Gene Duplication & Innovation' },
    sci: 'Ohno (1970) · Copy then edit',
    field: { zh: '備份創新', en: 'Copy-Then-Innovate' },
    tag: 'evolution',
    body: {
      zh: '直接修改唯一維持生計的核心蛋白風險極高；演化的標準突破劇本是意外發生「基因複製」後，由原版繼續老實扛住舊任務，拷貝版則獲得免死金牌自由突變探索新本領。先留一份穩定主線，再在分支上盡情試錯重塑。',
      en: 'Editing your sole working blueprint risks fatal collapse; evolution breaks stalemates by duplicating a gene so one copy guards legacy duties while the spare explores wild mutations safely. Branching frees innovation without breaking production.'
    },
    note: {
      zh: 'Susumu Ohno 於 1970 年名著《Evolution by Gene Duplication》預測此為複雜新基因爆發的核心引擎，如人類三色視覺紅綠視蛋白。',
      en: 'Human trichromatic color vision arose precisely from duplicating one ancestral cone-opsin gene.'
    },
    query: 'Susumu Ohno gene duplication neofunctionalization color vision'
  },
  {
    id: 'sexual-conflict-arms-race',
    title: { zh: '雌雄利益並不完全一致反而催生內部軍備競賽', en: 'Sexual Conflict Coevolution' },
    sci: 'Water strider · Grasping vs shield',
    field: { zh: '內部博弈', en: 'Internal Arms Race' },
    tag: 'evolution',
    body: {
      zh: '即便同一物種的伴侶間也存在目標衝突：如水黽雄蟲演化出強壯鉤爪強迫交配，雌蟲隨即長出倒刺保護蓋板抗拒，雙方你來我往不斷升級裝備。即使同坐一條船的成員，局部獎勵函數不齊依然會點燃消耗性內耗螺旋。',
      en: 'Even mates inside one species chase diverging payoffs: water-strider males sprout clasping hooks to enforce mating while females evolve spiny shields resisting harassment, locking both in endless escalation. Misaligned incentives spark races even inside one team.'
    },
    note: {
      zh: 'Arnqvist & Rowe (2002) 跨多種水黽物種定量對比證實雌雄武裝強度呈現驚人同步拉升曲線。',
      en: 'Arnqvist & Rowe (2002) mapped matched male-female armament escalation across water strider lineages.'
    },
    query: 'sexual conflict water strider arms race Arnqvist Rowe 2002'
  },
  {
    id: 'parent-offspring-weaning-conflict',
    title: { zh: '父母想均攤資源生下一胎，幼崽卻想獨佔更多', en: 'Parent–Offspring Resource Conflict' },
    sci: 'Trivers (1974) · Asymmetry',
    field: { zh: '跨代權衡', en: 'Allocation Tension' },
    tag: 'evolution',
    body: {
      zh: '母親與每個孩子共享一半基因，對所有胎次平等看待；但孩子眼裡自己卻值百分之百，於是在斷奶期天然總想多討一點照護。就算最具溫情的組織裡，總監與單一專案負責人之間對資源配額的最佳值也天生無法百分百重合。',
      en: 'A mother values all her offspring equally, whereas each individual pup naturally values itself twice as much as a sibling—driving friction right around weaning time. Resource managers and single project leads rarely share identical optimum budgets.'
    },
    note: {
      zh: 'Robert Trivers (1974) 揭示這道跨代利益裂隙，甚至延伸解讀人類胎盤與母體血糖調控間的微拉鋸（Haig 1993）。',
      en: 'David Haig (1993) extended the same genetic asymmetry inside placental blood-sugar tug-of-wars.'
    },
    query: 'parent offspring conflict Trivers 1974 Haig placenta'
  },
  {
    id: 'brood-parasite-cuckoo-mafia',
    title: { zh: '部分寄生鳥對拒絕養蛋的宿主施加毀巢報復', en: 'Cuckoo Mafia Retaliation' },
    sci: 'Clamator glandarius · Mafiosi',
    field: { zh: '脅迫博弈', en: 'Retaliation Game' },
    tag: 'evolution',
    body: {
      zh: '西班牙大斑鳳頭鵑遇見敢把寄生蛋踢出巢的喜鵲宿主時，有時會直接飛回來搗毀對方所有親生蛋。當拒絕合作的懲罰遠高於隱忍養育，宿主反而被迫在演化壓力下接受長期虧本妥協。規則能否守住取決於誰扛得起報復成本。',
      en: 'When magpies eject great spotted cuckoo eggs, adult cuckoos sometimes raid back and smash the magpies’ native clutch—coercing acceptance because defiance costs even more than fostering. Unchecked retaliation tilts equilibrium away from fairness.'
    },
    note: {
      zh: 'Soler et al. (1995) 與 Hoover & Robinson (2007) 在西班牙喜鵲與北美牛鸝研究中各自實證此「黑手黨假說」。',
      en: 'Documented independently in great spotted cuckoos and brown-headed cowbirds (Hoover & Robinson 2007).'
    },
    query: 'brood parasite mafia hypothesis cuckoo cowbird retaliation'
  },
  {
    id: 'coevolution-pollinator-long-tongue',
    title: { zh: '長距彗星蘭與極長喙天蛾互相拉高專屬門檻', en: 'Co-Evolved Extreme Spur & Tongue' },
    sci: 'Angraecum sesquipedale',
    field: { zh: '雙向升級', en: 'Bilateral Escalation' },
    tag: 'evolution',
    body: {
      zh: '達爾文看見馬達加斯加彗星蘭長達三十公分的細長花距，大膽預測島上必有對應超長口器的飛蛾；數十年後學界果真捕獲吻長逼近三十公分的天蛾。為了避免花粉被他人白偷，雙方一路把專屬介面的規格推向極致。',
      en: 'Seeing a Madagascar orchid hiding nectar 30 cm down a narrow spur, Darwin bet a giant moth existed to match it—confirmed decades later by Xanthopan’s matching tongue. Exclusivity races drive bespoke interface specs to breathtaking extremes.'
    },
    note: {
      zh: '代價是一旦環境變遷奪走唯一對應搭檔，這類極端特化的合作鏈便缺乏替補方案容易雙雙滅絕。',
      en: 'Hyper-specialization raises efficiency yet leaves zero fallback partner if one lineage stumbles.'
    },
    query: 'Darwin orchid Angraecum sesquipedale Xanthopan moth coevolution'
  },
  {
    id: 'convergent-echolocation-bat-whale',
    title: { zh: '蝙蝠與齒鯨隔絕億年卻改到同幾顆聽覺蛋白', en: 'Convergent Acoustic Protein Edits' },
    sci: 'Prestin · Bat & dolphin convergence',
    field: { zh: '分子趨同', en: 'Molecular Convergence' },
    tag: 'evolution',
    body: {
      zh: '遠古祖先完全不會聲納的蝙蝠與齒鯨，在獨立演化出回聲定位後，竟不約而同在負責內耳高頻放大的 Prestin 蛋白上出現多處「完全相同」的胺基酸置換。嚴苛物理定律把解答收束到極窄窗口，迫使不同路徑撞進同一個答案。',
      en: 'Bats and toothed whales split tens of millions of years before evolving sonar, yet independently landed on matching amino-acid edits inside the Prestin hearing protein. Tight physical bottlenecks channel separate journeys onto identical solutions.'
    },
    note: {
      zh: 'Li et al. (2010) 與 Liu et al. (2010) 報告 Prestin 跨物種序列趨同，成為分子演化最震撼的實證之一。',
      en: 'Classic textbook case demonstrating physics-constrained sequence convergence (Li et al. 2010).'
    },
    query: 'Prestin gene convergent evolution bat dolphin echolocation'
  },
  {
    id: 'convergent-marsupial-placental',
    title: { zh: '澳洲袋狼與北美灰狼雖分道億年卻長出相似頭骨', en: 'Marsupial–Placental Shape Mirrors' },
    sci: 'Thylacinus · Canis convergence',
    field: { zh: '生態趨同', en: 'Morphological Mirror' },
    tag: 'evolution',
    body: {
      zh: '隔離在澳洲的有袋類與歐亞美胎盤類分家超過一億年，卻平行雕刻出袋狼／灰狼、袋飛鼠／飛鼠、袋鼴鼠／金鼴鼠等幾乎一模一樣的角色對應。相同生態問題反覆雕塑出相似解法，驗證功能需求對外形強烈的約束力。',
      en: 'Separated for >100 million years, Australian marsupials and northern placentals independently sculpted matched pairs: thylacine vs wolf, sugar glider vs flying squirrel, marsupial mole vs golden mole. Recurring niches summon recurring hardware templates.'
    },
    note: {
      zh: '這種平行演化的對應證明「你今天怎麼長」高度反映「你每天必須解哪道題」。',
      en: 'Form follows recurring ecological jobs far more tightly than distant shared ancestry alone.'
    },
    query: 'marsupial placental convergent evolution thylacine wolf sugar glider'
  },
  {
    id: 'neoteny-axolotl-juvenile-keep',
    title: { zh: '墨西哥鈍口螈保留幼態腮羽跳過高風險變態', en: 'Axolotl Paedomorphosis Shortcut' },
    sci: 'Ambystoma mexicanum',
    field: { zh: '跳躍簡化', en: 'Developmental Skip' },
    tag: 'evolution',
    body: {
      zh: '若周遭湖水終年穩定豐饒而陸上乾燥危險，蠑螈乾脆關閉上陸變態開關，一輩子保持水棲幼體外腮並直接成熟繁殖，省掉變形期的龐大重塑成本。舊環境若依舊優渥，保留彈性幼態有時比硬逼升級更划算。',
      en: 'Living in permanent cool Mexican lakes ringed by harsh dry terrain, axolotls simply skip terrestrial metamorphosis—breeding permanently with feathery gills and saving massive remodeling costs. When home stays rich, cancel unnecessary migrations.'
    },
    note: {
      zh: '若在實驗室刻意注射甲狀腺素，鈍口螈仍保有隱藏切換成陸上成體蠑螈的潛力，可見關鍵基因尚未完全失落。',
      en: 'Hormone triggers still awake dormant adult forms, proving neoteny hinges mainly on one delayed switch.'
    },
    query: 'axolotl neoteny paedomorphosis thyroid hormone metamorphosis'
  },
  {
    id: 'domestication-syndrome-neural-crest',
    title: { zh: '馴化狐狸只挑溫馴個性卻連帶長出垂耳與捲尾', en: 'Fox Domestication Side-Effects' },
    sci: 'Belyaev · Vulpes vulpes',
    field: { zh: '連帶效應', en: 'Bundled Traits' },
    tag: 'evolution',
    body: {
      zh: '蘇聯遺傳學家只根據「親人溫馴不咬人」一項指標選育銀狐，短短幾十代竟自動湧現花斑毛、垂耳、短吻、搖尾巴與延長發情期。看似獨立的整組外觀變化，可能全綁在同一個早年遷移的神經脊細胞調控閥門後。',
      en: 'Breeding wild silver foxes purely for friendliness unexpectedly produced floppy ears, curly tails, piebald coats, and youthful barks inside decades. Selecting one overarching temperament lever can ripple wildly across seemingly unrelated specs.'
    },
    note: {
      zh: 'Wilkins et al. (2014) 提出「神經脊假說」連結溫馴馴化症候群；但近年學界也積極討論證據細節與犬貓各別差異。',
      en: 'Wilkins et al. (2014) linked these bundled traits to neural crest shifts; ongoing debate tests nuance across species.'
    },
    query: 'Belyaev silver fox domestication syndrome neural crest Wilkins'
  },
  {
    id: 'frequency-dependent-left-handed-fish',
    title: { zh: '左歪嘴與右歪嘴慈鯛靠稀有優勢永遠維持 50/50', en: 'Scale-Eating Fish Parity Cycle' },
    sci: 'Perissodus microlepis',
    field: { zh: '平衡選擇', en: 'Negative Frequency' },
    tag: 'evolution',
    body: {
      zh: '專偷咬他魚鱗片的慈鯛分為「左歪嘴（襲右）」與「右歪嘴（襲左）」：一旦左歪嘴數量變多，獵物便只防右側使右歪嘴突然得手暴賺，來回擺盪讓兩種形態長久釘在接近一半一半。稀有本身就是最穩固的防禦護照。',
      en: 'Scale-eating cichlids come in left- and right-mouthed morphs: whichever grows too common alerts prey to guard that flank, handing surprise advantages straight back to the rare opposite side. Scarcity constantly rescues minority playbooks.'
    },
    note: {
      zh: 'Hori, Science (1993) 連續十一年追蹤坦干伊喀湖族群記錄到此清晰的負頻率依賴震盪波形。',
      en: 'Hori, Science (1993) recorded oscillating 50:50 equilibrium waves across Lake Tanganyika cichlids.'
    },
    query: 'Perissodus microlepis scale eating fish asymmetry Hori 1993'
  },
  {
    id: 'peppered-moth-industrial-melanism',
    title: { zh: '煤煙燻黑樹皮翻轉白蛾與黑蛾的生死比例', en: 'Peppered Moth Selection Flip' },
    sci: 'Biston betularia · Rapid shift',
    field: { zh: '環境翻轉', en: 'Rapid Selection' },
    tag: 'evolution',
    body: {
      zh: '工業革命黑煙染黑英國白樺樹皮後，原本罕見的黑蛾突變株瞬間隱身稱王；數十年後環保法案讓樹皮重新變淡，白蛾又火速翻盤奪回主流。昨天的致命缺陷只要環境指標反轉，明天就變成無可替代的救命優勢。',
      en: 'Soot-darkened British bark turned rare black peppered moths nearly invisible overnight; clean-air laws decades later bleached bark back and flipped advantage right back to pale morphs. Yesterday’s bug becomes tomorrow’s moat when conditions invert.'
    },
    note: {
      zh: 'Cook et al., Biology Letters (2012) 歷經六年以上大規模標放複查，徹底補足並鞏固經典鳥類選擇捕食證據。',
      en: 'Cook et al. (2012) locked in rock-solid bird-predation proof across large-scale British field tests.'
    },
    query: 'peppered moth industrial melanism Biston betularia Cook 2012'
  },
  {
    id: 'stickleback-armored-freshwater-loss',
    title: { zh: '海生棘魚搬進安靜淡水湖後很快丟掉沉重骨甲', en: 'Stickleback Armor Shedding' },
    sci: 'Gasterosteus aculeatus · Pitx1',
    field: { zh: '減重卸甲', en: 'Shedding Overhead' },
    tag: 'evolution',
    body: {
      zh: '海洋棘魚穿著厚實骨板抵禦大魚，被冰期隔離進少了掠食者與鈣質的淡水湖後，僅數十代便透過單一調控區突變卸下骨盆刺與大半側甲，改把能量全砸去加速生長搶繁殖。搬離戰場之後還死背重型舊裝甲，只會拖垮自己跑速。',
      en: 'Armored marine sticklebacks swept into predator-light, calcium-poor lakes shed heavy pelvic spines and side plates within decades by silencing a single enhancer switch, boosting growth speed. Strip obsolete armor once the battlefield shifts.'
    },
    note: {
      zh: 'Schluter 與 Kingsley 等研究團隊將其打造成觀察平行快速演化的頂尖脊椎動物模式系統。',
      en: 'Independent freshwater lakes repeatedly reuse the exact same Pitx1 regulatory deletion to shed weight.'
    },
    query: 'threespine stickleback armor loss Pitx1 rapid evolution'
  },
  {
    id: 'cavefish-eye-loss-energy-savings',
    title: { zh: '盲眼洞魚關掉眼睛不只是退化更是省下高額電費', en: 'Cavefish Eye Loss Saves Energy' },
    sci: 'Astyanax mexicanus',
    field: { zh: '剪除冗餘', en: 'Deleting Unused Load' },
    tag: 'evolution',
    body: {
      zh: '視覺系統在大腦與視網膜消耗的能量高得驚人：住進伸手不見五指黑暗洞穴的墨西哥脂鯉，主動停止發育雙眼並將大腦資源改撥給味覺與側線壓力感官。在貧瘠漆黑的新環境，果斷拔掉用不到的高耗電設備才是贏家。',
      en: 'Brains and retinas burn astonishing energy; blind Mexican cavefish abandon eyes in pitch darkness, banking ~15% metabolic savings while expanding taste and pressure sensors instead. Unplug idle power hogs whenever payoff drops to zero.'
    },
    note: {
      zh: 'Moran et al., Science Advances (2015) 量測顯示失明洞魚的靜息視覺耗能大幅減免，直接在暗河飢荒中換取存活優勢。',
      en: 'Moran et al. (2015) measured steep metabolic discounts fueling cavefish endurance under scarcity.'
    },
    query: 'blind cavefish eye loss metabolic cost Moran 2015 Science Advances'
  },
  {
    id: 'antibiotic-resistance-cost-reversion',
    title: { zh: '抗藥突變常帶平常運作成本但後續會被補償修掉', en: 'Resistance Cost & Compensation' },
    sci: 'Compensatory mutations',
    field: { zh: '演化債償', en: 'Debt Compensation' },
    tag: 'evolution',
    body: {
      zh: '細菌剛獲得抗藥能力時多半跑得比正常菌慢（適應度代價），理論上停藥後似乎會自然淘汰回正常；遺憾的是繼續演化一陣後，牠們很快補上「補償突變」保留抗藥同時追平跑速。別指望單純停用舊壓力就能讓棘手問題自動回滾歸零。',
      en: 'Early drug-resistant microbes often divide sluggishly—tempting hope that pausing drugs restores fragile wild strains—yet secondary compensatory edits quickly restore full speed while keeping resistance intact. Never assume halting pressure cleanly rolls adaptations back.'
    },
    note: {
      zh: 'Levin et al. (2000) 與 Andersson & Hughes (2010) 證實這項補償演化解釋了為何抗藥株即使多年停藥仍難以根除。',
      en: 'Compensatory mutations lock traits in permanently long past initial trade-off penalties.'
    },
    query: 'antibiotic resistance fitness cost compensatory mutation Andersson'
  },
  {
    id: 'endosymbiosis-mitochondria-merger',
    title: { zh: '真核大飛躍源於兩個單細胞合併而非單打獨鬥', en: 'Mitochondrial Endosymbiosis Leap' },
    sci: 'Lynn Margulis (1967)',
    field: { zh: '併購躍升', en: 'Merger Leap' },
    tag: 'evolution',
    body: {
      zh: '單靠慢速突變等幾億年也難生出複雜動物：約二十億年前一隻古菌吞下一顆擅長耗氧產能的細菌卻沒有消化掉，反而把它收編成內部電池（粒線體），讓細胞可用能量暴增數萬倍解鎖多細胞革命。關鍵世代躍遷常來自跨界併購而非閉門造車。',
      en: 'Complex life erupted only after an archaeon kept an engulfed oxygen-burning bacterium alive inside—forging mitochondria that vaulted usable energy budgets skyward enough to afford big multicellular genomes. Breakthroughs sometimes hinge on mergers over lone tinkering.'
    },
    note: {
      zh: 'Lynn Margulis (1967) 當年投稿被拒逾十餘次，如今內共生理論已是現代生物學最穩固的基石之一。',
      en: 'Championed fiercely by Lynn Margulis; mitochondrial DNA and double membranes preserve ancient clues.'
    },
    query: 'endosymbiosis mitochondria Lynn Margulis Lane Martin energetics'
  },
  {
    id: 'lizard-rapid-italian-island',
    title: { zh: '移置荒島僅三十六年壁蜥便長出全新消化瓣膜', en: '36-Year Lizard Gut Evolution' },
    sci: 'Podarcis siculus · Cecal valves',
    field: { zh: '急速改版', en: 'Fast Evolution' },
    tag: 'evolution',
    body: {
      zh: '1971 年學者在克羅埃西亞小島丟下五對吃蟲壁蜥；僅僅三十六年重訪，牠們竟為消化島上豐富的粗糙草葉獨立長出強大咬肌與全新的腸道「盲腸瓣膜」。重大環境壓力足以在人類有生之年就撬動實質硬體改裝。',
      en: 'Five insect-eating lizard pairs left on a Croatian islet in 1971 turned mostly vegetarian by 2007—evolving larger heads, heavier bite force, and brand-new gut cecal valves inside just 36 years. Intense dietary shifts rewrite hardware astonishingly fast.'
    },
    note: {
      zh: 'Herrel et al., PNAS (2008) 實測證實微演化無須總等數百萬年化石尺度，亦可發生在單一人類職涯窗內。',
      en: 'Herrel et al., PNAS (2008) documented rapid anatomical transformation across roughly 30 generations.'
    },
    query: 'Podarcis siculus cecal valves 36 years Herrel 2008 PNAS'
  },
  {
    id: 'darwins-finches-drought-beak-shift',
    title: { zh: '一場乾旱就能在單一年度拉升整座島鳥喙厚度', en: 'One Drought Shifts Beak Specs' },
    sci: 'Geospiza fortis · Grants (1977)',
    field: { zh: '即時篩選', en: 'Real-Time Selection' },
    tag: 'evolution',
    body: {
      zh: '1977 年加拉巴哥群島大旱殺光容易咬開的小軟種子，迫使地雀只能硬啃堅硬刺果，結果存活並繁衍出的下一代平均喙深短短一年就明顯變粗；數年後暴雨回來，方向又再度反轉。演化並非溫吞直線，而是跟著脈衝環境劇烈擺盪的即時評分表。',
      en: 'A single 1977 drought wiped out soft tiny seeds on Daphne Major, favoring heavy-billed finches strong enough to crack tough burrs—shifting average beak depth sharply within one season before wet years swung it back. Selection rides weather pulses live.'
    },
    note: {
      zh: 'Peter 與 Rosemary Grant 夫婦連續數十年追蹤每隻鳥腳環，留下現代野外演化最強大的實測日誌。',
      en: 'Decades of beak tracking by the Grants turned theory into unmistakable year-by-year field records.'
    },
    query: 'Darwin finches drought beak shift Daphne Major Grant 1977'
  },
  {
    id: 'peacock-mantis-weapon-speed-limit',
    title: { zh: '大刀與重槌兩派競爭逼出極端彈簧蓄能', en: 'Power Amplification Springs' },
    sci: 'Latch-mediated spring (LaMSA)',
    field: { zh: '彈射突破', en: 'Latch Amplification' },
    tag: 'evolution',
    body: {
      zh: '肌肉收縮速度受限於肌球蛋白分子極限；無論螳螂蝦出拳、跳蚤起跳還是彈尾蟲翻身，演化都獨立裝上「慢速蓄力拉筋→棘輪卡鎖→瞬時解扣爆發」三步機構（LaMSA），把功率輸出硬生生放大幾十倍。卡住硬體瓶頸時，改用「蓄能＋快拆」突破瞬間峰值。',
      en: 'Muscle fibers hit hard speed ceilings, so fleas, mantis shrimp, and trap-jaw ants all independently bolt on latch-mediated springs: load slowly, lock mechanically, release instantly for explosive power far above raw muscle limits. Time-compression beats bigger motors.'
    },
    note: {
      zh: 'Patek 等力學家統一整理出此跨動植物界共通的「閂鎖介導彈簧致動」（LaMSA）設計圖譜。',
      en: 'Formalized across jumping insects, snapping plants, and shrimp by Sheila Patek’s biomechanics group.'
    },
    query: 'latch mediated spring actuation LaMSA Patek mantis shrimp'
  },
  {
    id: 'kin-recognition-greenbeard-effect',
    title: { zh: '「綠鬍子基因」靠單一標籤精準互利但易遭偽裝', en: 'Green-Beard Gene Self-Tagging' },
    sci: 'Richard Dawkins · Flo1/csA',
    field: { zh: '標籤博弈', en: 'Tag-Based Trust' },
    tag: 'evolution',
    body: {
      zh: '理論上單一基因若能同時長出顯眼標籤、辨識同款標籤並優待對方，無須共同祖先也能快速結成互助團；但在真實界如酵母菌絮凝基因 Flo1，它極易被「只長標籤不付代價」的假貨混入瓦解。靠表面徽章維繫的信託終究怕遇上精明偽造者。',
      en: 'In theory a “green-beard” gene gives carriers a badge, scans for matching badges, and helps holders cooperate—found rarely in sticky yeast Flo1 cells—yet cheaters that wear the badge without paying costs swiftly erode it. Visible badges invite counterfeiting.'
    },
    note: {
      zh: '因此真實世界仍以「全基因組共享血緣」與「反覆長期互動信譽」遠比單一徽章更加穩固。',
      en: 'Most real cooperation relies on holistic kin overlap or repeated track records instead of single badges.'
    },
    query: 'green beard effect gene Flo1 yeast cooperation Dawkins'
  },
  {
    id: 'life-history-r-vs-k-selection',
    title: { zh: '動盪荒原偏愛快生快散，穩定滿員偏愛精養長存', en: 'Fast-vs-Slow Life-History Spectrum' },
    sci: 'r / K continuum (MacArthur)',
    field: { zh: '世代策略', en: 'Pace-of-Life' },
    tag: 'evolution',
    body: {
      zh: '剛被火災刮平的新空地屬於蒲公英與蝗蟲等「高週轉快試錯型」的天下；一旦擁擠滿載接近環境承載上限，大象、紅杉與鯨魚這類「低產高投精細維護型」便接手稱霸。在動盪早期別造昂貴慢艦，在成熟擁擠期別靠粗製濫造量產。',
      en: 'Empty disturbed terrain crowns rapid-breeding dandelions and weeds; crowded mature habitats crown long-lived, heavy-investing oaks and whales. Match burn rate and product polish cleanly to whether the arena sits wide open or saturated.'
    },
    note: {
      zh: '後續學者提醒實際物種光譜比單純二分法豐富，並受幼年與成年各自死亡率曲線劇烈塑形。',
      en: 'Modern demography refines simple r/K labels using stage-specific mortality and trade-off schedules.'
    },
    query: 'r K selection life history trade-off fast slow continuum'
  },
  {
    id: 'senescence-selection-shadow',
    title: { zh: '演化對繁殖期之後出現的缺陷幾乎視而不見', en: 'Medawar Selection Shadow' },
    sci: 'Declining force of selection',
    field: { zh: '老化根源', en: 'Selection Shadow' },
    tag: 'evolution',
    body: {
      zh: '哪怕一個會在七十歲發病致死的基因突變，只要它在二三十歲育齡前乖乖靜默，在多數野生動物早已死於意外與飢餓前便毫無機會被淘汰，於是晚年零件自然越堆越脆弱。檢查系統維護預算時，要留意哪些後期債務被早期績效遮蔽。',
      en: 'Harmful mutations that strike only well past prime reproduction slip right under evolution’s radar because wild accidents claim most individuals earlier anyway. Deferred bugs hide effortlessly behind strong short-term returns.'
    },
    note: {
      zh: '由 Peter Medawar (1952) 提出「突變累積論」，與 George Williams (1957)「拮抗多效性」並列現代老化理論雙支柱。',
      en: 'Medawar’s mutation accumulation explains why long-term maintenance fades strictly where survival odds dwindle.'
    },
    query: 'Medawar mutation accumulation selection shadow aging evolution'
  },
  {
    id: 'peto-paradox-whale-cancer',
    title: { zh: '藍鯨細胞數是人類千倍卻幾乎不比人類易罹癌', en: 'Peto’s Paradox Cancer Scaling' },
    sci: 'TP53 · Elephants & whales',
    field: { zh: '規模防禦', en: 'Scale-Proofing' },
    tag: 'evolution',
    body: {
      zh: '理論上細胞越多、壽命越長，隨機突變致癌機率應飆高千倍，然而大象與鯨魚卻極少死於癌症；解開基因組發現非洲象居然備份了高達二十對抑癌基因 TP53，讓出錯細胞更早啟動自殺淘汰。規模放大千倍的系統，必得同步倍增底層監測保險絲。',
      en: 'With vastly more cells dividing over decades, elephants and whales ought to drown in cancer—yet rarely do. Elephants pack ~20 copies of tumor-suppressor TP53, triggering stricter apoptosis upon DNA dents. Scaling mass demands multiplying error fuses proportionally.'
    },
    note: {
      zh: 'Abegglen et al., JAMA (2015) 與 Sulak et al. (2016) 揭露大象重複複製 TP53 假基因與靈敏細胞凋亡機制。',
      en: 'Whales meanwhile curb mutation rates and tweak distinct repair paths rather than simply cloning TP53.'
    },
    query: 'Peto paradox elephant TP53 whale cancer suppression Abegglen'
  },
  {
    id: 'altruism-price-equation-sorting',
    title: { zh: '合作能否存續關鍵看「好夥伴是否更常遇見同好」', en: 'Assortment Drives Cooperation' },
    sci: 'Price equation · rB > C',
    field: { zh: '群體數學', en: 'Assortment Rule' },
    tag: 'evolution',
    body: {
      zh: '無論是靠親緣關係、地域隔離還是信譽挑選，所有解釋利他合作得以抵禦自私剝削的數理機制，剝開外殼都收斂至同一條規則：合作者遇見另一個合作者的機率，必須顯著高於自私者遇見合作者的機率。想守護友善文化，核心在於精準分流配對而非空喊口號。',
      en: 'Kin selection, clustering, reciprocity, and green beards all boil down to one core math truth: cooperation thrives only when cooperators reliably interact more often with fellow cooperators than cheaters do. Positive assortment guards goodwill far better than preaching.'
    },
    note: {
      zh: 'George Price (1970) 推導出的普萊斯方程將這層跨尺度排序條件統一在極簡協方差公式內。',
      en: 'George Price’s covariance equation unifies kin, spatial, and reputational cooperation under one roof.'
    },
    query: 'Price equation positive assortment cooperation evolution'
  },
  {
    id: 'bet-hedging-annual-flower',
    title: { zh: '沙漠一年生植物刻意分散開花日期抗災變', en: 'Desert Annual Germination Spread' },
    sci: 'Geometric mean fitness',
    field: { zh: '幾何均值', en: 'Geometric Optimization' },
    tag: 'evolution',
    body: {
      zh: '某種最佳溫度若三年平均報酬最高但偶爾遇一次極端乾旱就歸零，長線演化反而淘汰這類「算術平均冠軍」，轉而偏愛把種子分散在不同年份萌芽的保守派。乘法連乘的世界裡，先避免出現一次「×0 歸零」，遠勝每次追求單季滿分。',
      en: 'In wildly erratic deserts, a strategy peaking on arithmetic averages yet crashing to zero in one harsh drought loses swiftly to cautious lines staggering sprouting across seasons. Over compounding generations, dodging zero always crushes chasing highs.'
    },
    note: {
      zh: 'Cohen (1966) 與後續生態數理將「最大化幾何平均適應度」立為風險管理與凱利公式（Kelly criterion）的演化雙生兄弟。',
      en: 'Exact biological twin of the Kelly criterion maximizing long-term compounded growth under ruin risk.'
    },
    query: 'desert annual bet hedging geometric mean fitness Cohen 1966'
  },
  {
    id: 'genetic-assimilation-waddington',
    title: { zh: '先靠彈性適應撐過去，久而久之再固化成預設寫死', en: 'Waddington Genetic Assimilation' },
    sci: 'Plasticity → hardwired trait',
    field: { zh: '從軟到硬', en: 'Soft-to-Hard Path' },
    tag: 'evolution',
    body: {
      zh: '面對全新熱壓力或掠食威脅時，有機體先靠後天可塑性變身硬撐過關；若該壓力世世代代反覆出現，演化就會挑出能省下偵測步驟、直接預設生出該性狀的突變株把機制寫死。先用手動彈性頂住陌生風浪，等方向真確定了再寫死自動化。',
      en: 'Faced with novel heat or shock, organisms first survive via temporary plasticity; if pressure repeats relentlessly, selection favors mutations that bake the winning response straight into default growth without waiting for triggers. Prototype flexibly, harden only once stable.'
    },
    note: {
      zh: 'Waddington (1953) 於果蠅熱休克誘導「無翅脈」實驗中首度實證原本須靠刺激才能出現的形狀可漸漸變為先天遺傳。',
      en: 'Waddington’s classic fruit-fly heat-shock experiment demonstrated canalization and assimilation live.'
    },
    query: 'Waddington genetic assimilation phenotypic plasticity heat shock'
  },
  {
    id: 'maternal-effect-transgenerational',
    title: { zh: '母體承受飢荒會提前替尚未出生後代「寫入預警標籤」', en: 'Maternal Predictive Conditioning' },
    sci: 'Epigenetic priming',
    field: { zh: '跨代預警', en: 'Intergenerational Cue' },
    tag: 'evolution',
    body: {
      zh: '當母親懷孕時處在食物匱乏或高天敵警報環境下，常透過蛋黃激素或表觀遺傳微調讓後代一出生就走「低耗省電節儉型」或「高警戒防禦型」預設設定。把近期環境摘要直接傳給下一代做啟動預設，但若環境突然好轉反而容易錯配。',
      en: 'Stressed mothers in lean or predator-rich seasons tune offspring metabolism and caution preemptively via yolk hormones and epigenetic tags—handing newcomers useful forecasts that can backfire if weather swings suddenly benign.'
    },
    note: {
      zh: '人類戰時荷蘭飢荒研究亦觀測到胎兒期嚴重營養匱乏與數十年後較高代謝慢性病風險間的錯配相關性。',
      en: 'Matches the predictive adaptive response (mismatch) hypothesis studied in Dutch Hunger Winter cohorts.'
    },
    query: 'maternal effect epigenetic priming mismatch Dutch Hunger Winter'
  },
  {
    id: 'host-switch-spillover-bottleneck',
    title: { zh: '病毒跨物種成功流行必須連闖暴露、適配與傳播三道窄門', en: 'Spillover Triad Bottleneck' },
    sci: 'Exposure · Compatibility · Spread',
    field: { zh: '多閘門模型', en: 'Multi-Gate Filter' },
    tag: 'evolution',
    body: {
      zh: '每天都有無數動物病毒跳到人類身上，但絕大多數卡在無法結合細胞受體或無法有效人傳人就立刻熄火。一場重大事件之所以極罕見，正因為必須同時打通整串獨立風險閘門；反之防線只要緊守其中任何一環，就能攔住大半災難。',
      en: 'Countless animal viruses brush past humans daily yet die out lacking receptor fit or efficient peer-to-peer spread. Rare breakthroughs must thread multiple independent locks—meaning reinforcing any single gate sharply shrinks odds.'
    },
    note: {
      zh: '如同風險工程著名的「瑞士起司模型」（Swiss Cheese Model），重點在於別讓所有漏洞同時對齊成一直線。',
      en: 'Mirrors James Reason’s Swiss Cheese Model of layered system defense against rare cascades.'
    },
    query: 'zoonotic spillover bottleneck transmission evolution Lloyd-Smith'
  },
  {
    id: 'evolvability-modular-bodyplan',
    title: { zh: '體節分段架構讓演化不必重造全身也能魔改單一關節', en: 'Modular Body-Plan Evolvability' },
    sci: 'Arthropod tagmosis · Segments',
    field: { zh: '模組架構', en: 'Modular Design' },
    tag: 'evolution',
    body: {
      zh: '蝦蟹與昆蟲把身體切成一串相似標準體節，後來有的體節改當觸角、有的變大鉗、有的化作泳足或口器，單改其中一節幾乎不會波及隔壁運作。能長期演進稱霸地球五億年的冠軍架構，全靠乾淨低耦合的標準介面切分。',
      en: 'Arthropods stacked repeatable body segments and customized them independently—antennae, crushing claws, swimming paddles, mandibles—without crashing neighbors. Clean low-coupling modularity unlocked explosive adaptability across half a billion years.'
    },
    note: {
      zh: '相較單一巨塊難以切分的功能器官，體節重複讓節肢動物成為地球已知物種數量最多的一門動物。',
      en: 'Modular segmentation helped propel arthropods past a million described living species.'
    },
    query: 'arthropod modularity tagmosis evolvability body plan'
  },
  {
    id: 'coevolution-brood-mimic-escalation',
    title: { zh: '宿主把蛋色變成個人密碼防偽逼迫寄生鳥反覆升級', en: 'Anti-Counterfeit Egg Signatures' },
    sci: 'Signature vs forgery arms race',
    field: { zh: '密碼升級', en: 'Identity Race' },
    tag: 'evolution',
    body: {
      zh: '遭受杜鵑寄生的宿主若每一窩蛋都長同一個普通素色，寄生者只要抄一次就能萬用騙透；於是多數非洲織布鳥與葦鶯演化出「每隻母鳥各具獨特亂數斑紋」的專屬防偽水印，提高偽造成本。分散且隨機化的簽章永遠比全體共用一組密碼難破。',
      en: 'Uniform white eggs invite universal forgery; heavily parasitized weaverbirds evolve wildly variable maternal patterns so each clutch wears an unguessable personal watermark. Randomized individual signatures raise spoofing overhead sharply.'
    },
    note: {
      zh: 'Spottiswoode & Stevens, Science (2012) 在尚比亞實地紀錄宿主與杜鵑間逾百年的精準顏色花紋追蹤軍備賽。',
      en: 'Spottiswoode & Stevens (2012) measured real-time escalating egg-signature complexity in African hosts.'
    },
    query: 'host egg signature pattern anti-counterfeit Spottiswoode Stevens 2012'
  },
  {
    id: 'island-loss-of-flight-thrift',
    title: { zh: '沒有陸生猛獸的孤島上連飛鳥也會迅速卸除飛行肌', en: 'Island Birds Drop Flight Costs' },
    sci: 'Dodo · Rallidae flightlessness',
    field: { zh: '卸載減費', en: 'Dropping Heavy Assets' },
    tag: 'evolution',
    body: {
      zh: '飛行肌肉佔鳥類體重與能耗驚人比例，當秧雞或鴿子漂到毫無貓狗天敵的孤島上後，演化常在短短數萬年內讓翅膀萎縮退化轉作省能陸行。安全環境會誘發系統主動砍掉昂貴保險設備，但若外來威脅突襲也因此最易慘遭滅頂。',
      en: 'Flight muscles devour massive caloric budgets; once rails reach predator-free oceanic islands, evolution rapidly trims bulky wings away to bank energy. Safe stretches tempt systems into stripping expensive escape gear—creating acute shock risk later.'
    },
    note: {
      zh: '全球海洋孤島歷史上曾獨立演化出數百種不會飛的秧雞，卻多在人類與老鼠登陸後數百年內迅速滅絕。',
      en: 'Hundreds of flightless island rails evolved independently—and vanished swiftly once humans brought rats and cats.'
    },
    query: 'island rail flightlessness energy savings rapid evolution'
  },
  {
    id: 'cryptic-species-invisible-split',
    title: { zh: '外觀一模一樣的物種其實可能早已分化成兩條孤線', en: 'Cryptic Species Under Uniformity' },
    sci: 'Morphological stasis · Genetic split',
    field: { zh: '表面假象', en: 'Hidden Divergence' },
    tag: 'evolution',
    body: {
      zh: '很多青蛙、蛾類甚至非洲草原象與森林象肉眼看起來幾乎相同，直到 DNA 測序與超音波叫聲揭曉牠們早已彼此生殖隔離數百萬年。外表一致有時只是嚴苛環境鎖住了外廓規格（穩定選擇），別拿表面雷同誤以為內部邏輯互通。',
      en: 'Frogs, moths, and even African savanna vs forest elephants look strikingly similar yet stay genetically split for millions of years, kept identical outside by unforgiving ecological constraints. Surface resemblance often conceals incompatible engines.'
    },
    note: {
      zh: '保育上若把兩個隱性物種誤算作單一普遍物種，可能無意間令其中較稀有脆弱的一支默默絕種。',
      en: 'DNA barcoding routinely reveals hidden species requiring tailored habitat conservation plans.'
    },
    query: 'cryptic species morphological stasis DNA barcoding conservation'
  },
  {
    id: 'tradeoff-brain-vs-gut-expensive',
    title: { zh: '人類大腦耗能暴衝可能仰賴熟食縮短高耗能腸道', en: 'Expensive-Tissue Brain Trade-Off' },
    sci: 'Aiello & Wheeler (1995) nuance',
    field: { zh: '預算轉移', en: 'Budget Reallocation' },
    tag: 'evolution',
    body: {
      zh: '大腦重量僅佔人體約百分之二，卻吞掉靜息總能量高達兩成；古人類學猜想當早期人類學會用火熟食並吃肉提高消化效率後，才得以把原本花在沉重長腸道的熱量撥給大腦擴容。固定總預算下想做強一個超級模組，常須先簡化另一個耗能大戶。',
      en: 'A brain weighing ~2% of body mass devours ~20% of resting fuel; anthropologists proposed cooked, energy-dense diets trimmed bulky gut overhead to fund cognitive leaps. Within tight total energy caps, upgrading one flagship demands trimming another.'
    },
    note: {
      zh: 'Navarrete et al., Nature (2011) 補充指出人類也可能透過「增加脂肪貯藏與雙足節能」並舉來支付腦部高額帳單，而非單靠腸腦一換一。',
      en: 'Navarrete et al. (2011) broadened the budget sheet: fat stores and efficient bipedalism also helped foot the brain bill.'
    },
    query: 'expensive tissue hypothesis brain gut Aiello Wheeler Navarrete 2011'
  },
  {
    id: 'epigenetic-rapid-adaptation-weed',
    title: { zh: '基因序列一字不改仍靠甲基化開關應付環境驟變', en: 'Epigenetic Tuning Without Edits' },
    sci: 'DNA methylation · Histone shift',
    field: { zh: '參數微調', en: 'Config Over Rewrite' },
    tag: 'evolution',
    body: {
      zh: '比起慢吞吞等隨機突變改寫核心 DNA 程式碼，植物與動物遇到乾旱、高鹽或壓迫時會先在染色體上掛卸甲基「便條紙」快速開關特定段落。先靠調整執行期組態檔適應急流，遠比每次動輒重新編譯核心二進位檔敏捷得多。',
      en: 'Before waiting ages for fresh DNA mutations, organisms toggle gene expression rapidly via reversible methylation tags responding to salt, drought, or cold. Updating runtime config flags beats rewriting compiled source code on every swing.'
    },
    note: {
      zh: '植物中這類表觀標記偶爾能跨幾代短暫遺傳；但在哺乳類多半於精卵形成時歷經徹底重置（reprogramming）。',
      en: 'Mammals largely wipe epigenetic marks during reproduction, keeping rapid tweaks scoped mostly inside one lifetime.'
    },
    query: 'epigenetic DNA methylation rapid acclimation plant stress memory'
  },
  {
    id: 'convergent-sugar-gliding-folds',
    title: { zh: '跨越有袋類、囓齒類與蜥蜴竟反覆長出類似滑翔膜', en: 'Multiple Evolutions of Gliding Skin' },
    sci: 'Petaurus · Pteromys · Draco',
    field: { zh: '滑翔趨同', en: 'Gliding Convergence' },
    tag: 'evolution',
    body: {
      zh: '從飛鼠、袋鼯、飛狐猴到東南亞利用肋骨撐翼的飛蜥，只要搬進高聳疏離的熱帶巨樹林，不同血緣竟至少獨立六七次發明出滑翔皮膜來避開危險地面並省力跨樹。同一條高能跨距成本曲線總會把答案拉向相同解。',
      en: 'Flying squirrels, sugar gliders, colugos, and rib-flaring Draco lizards independently invented gliding membranes whenever towering forest canopies rewarded skipping dangerous forest floors. Shared spatial math keeps summoning the same shortcut.'
    },
    note: {
      zh: '有趣的補充是東南亞雨林高度極高、攀爬果樹稀少，讓該區滑翔生物多樣性遙遙領先南美藤蔓密連的亞馬遜。',
      en: 'Tall, vine-sparse Asian dipterocarp forests favor gliding markedly over heavily bridged Amazon crowns.'
    },
    query: 'gliding animals convergent evolution canopy gaps Southeast Asia'
  },
  {
    id: 'runaway-arms-race-coiled-duck',
    title: { zh: '性擇衝突將水鳥生殖構造演化出反向螺旋防鎖', en: 'Antagonistic Spiral Coevolution' },
    sci: 'Brennan et al. (2007)',
    field: { zh: '逆向解耦', en: 'Anti-Lock Geometry' },
    tag: 'evolution',
    body: {
      zh: '部分強制交配比例較高的鴨種裡，雄性演化出左旋螺旋陰莖搶快侵入，雌性隨即反其道演化出帶盲囊袋與「右旋反向螺旋」的生殖道，確保只有在自願放鬆配合下才可能順暢授精。用相反幾何手性當安全鎖，能在強制壓力下保住最終選擇權。',
      en: 'In duck species with fierce forced copulation, males evolved counterclockwise corkscrews while females countered with clockwise winding tracts laced with dead-end pockets—ensuring voluntary alignment governs fertilization. Opposing geometry protects consent control.'
    },
    note: {
      zh: 'Brennan et al., PLoS ONE (2007) 與 Proc. R. Soc. B (2010) 透過高速攝影與玻璃管模型證實這套罕見幾何抗衡賽局。',
      en: 'Demonstrated directly in glass-tube morphology trials by Brennan and colleagues (2007, 2010).'
    },
    query: 'duck genital coevolution spiral dead end pocket Brennan 2007'
  },
  {
    id: 'convergent-crab-carcinization',
    title: { zh: '甲殼類至少五度獨立把細長身體壓扁進化成「螃蟹」', en: 'Carcinization: Why Nature Crabs' },
    sci: 'Borradaile (1916) · Decapoda',
    field: { zh: '形態收斂', en: 'Canonical Form' },
    tag: 'evolution',
    body: {
      zh: '寄居蟹、帝王蟹與瓷蟹根本不是真正的真螃蟹，卻跨越數千萬年分別五次獨立把長尾巴折到腹下、壓扁寬大背甲、騰出雙螯，活脫脫趨同演化成同款「螃蟹外型」。一旦某套外殼布局在避敵與爬行間達到極致平衡，多條支線都會反覆撞向同一終點。',
      en: 'King crabs, porcelain crabs, and hermit relatives are not true crabs yet evolved flattened shells, tucked tails, and twin claws at least five independent times. Some balanced layouts sit so deeply in design space that evolution keeps rediscovering them.'
    },
    note: {
      zh: '這項趣現象被稱為「蟹化」（carcinization），同時甲殼界也存在相反「去蟹化」（decarcinization）拉長尾巴游回開闊水域的反例。',
      en: 'Evolution even reverses the trend occasionally (“decarcinization”) when open swimming beats rocky tucking.'
    },
    query: 'carcinization why everything evolves into crabs Borradaile Keiler'
  },
  {
    id: 'neutral-mutation-cryptic-reserve',
    title: { zh: '看似冗餘的中性變異其實在暗中儲存明日翻盤籌碼', en: 'Neutral Variation Enables Future Shifts' },
    sci: 'Wagner · Neutral networks',
    field: { zh: '暗中儲備', en: 'Hidden Option Value' },
    tag: 'evolution',
    body: {
      zh: '當下毫無表現差異的基因變異常被當成沒用贅餘，但在網路空間裡它們連成廣闊「中性高原」，讓族群靜悄悄平移探索不同可能配方而不跌落懸崖，直到新環境來臨瞬間點亮破局解。維持適度多餘的彈性緩衝，是在平靜期免費購買未來選擇權。',
      en: 'Mutations making zero difference today link silently into vast “neutral networks,” letting populations drift widely across alternative designs without crashing until sudden shifts make one variant shine. Quiet redundancy banks priceless future option value.'
    },
    note: {
      zh: 'Andreas Wagner 透過 RNA 摺疊與代謝網數值實驗證明中性連通性是創新能力（innovability）不可或缺的土壤。',
      en: 'Andreas Wagner mapped neutral networks as launchpads driving rapid biological discovery.'
    },
    query: 'neutral network evolvability Andreas Wagner cryptic variation'
  },
  {
    id: 'cheater-suppression-policing-bee',
    title: { zh: '工蜂集體巡邏吞掉其他工蜂偷產的私生卵維持公義', en: 'Worker Policing Curbs Internal Cheats' },
    sci: 'Apis mellifera · Egg policing',
    field: { zh: '內部稽核', en: 'Internal Policing' },
    tag: 'evolution',
    body: {
      zh: '蜜蜂工蜂其實保留產下未受精雄卵的能力，但若大家都偷偷搶生自家小孩就會讓整巢混亂停工；於是在多雄交配蜂群裡，工蜂寧可彼此監督巡邏，把非蜂后所產的私生卵吃光光（氣味辨識）。當個人利益容易腐蝕公共運作，建立廉價透明的互審機制才能守住大局。',
      en: 'Honeybee workers stay able to lay rogue male eggs, yet in multi-father hives nestmates patrol combs ruthlessly and eat illicit worker eggs lacking the queen’s scent badge. Cheap peer auditing stops private side-hustles from draining the commons.'
    },
    note: {
      zh: 'Ratnieks & Visscher, Nature (1989) 實測證實工蜂高達 99% 以上會準確吞除非法同伴卵而保留合法蜂后卵。',
      en: 'Ratnieks & Visscher (1989) showed worker policing removes almost every unauthorized egg promptly.'
    },
    query: 'honeybee worker policing Ratnieks Visscher 1989 Nature'
  },
  {
    id: 'red-queen-sex-parasite-armor',
    title: { zh: '為什麼耗能又風險高的「有性生殖」沒被淘汰？靠寄生蟲', en: 'Parasites Drive Costly Sex' },
    sci: 'Hamilton · Potamopyrgus snails',
    field: { zh: '動態防禦', en: 'Moving-Target Armor' },
    tag: 'evolution',
    body: {
      zh: '無性複製明明速度翻倍、不必浪費一半體力養雄性；但紐西蘭泥蝸長期追蹤發現，越是寄生蟲猖獗的湖泊，有性生殖比例就越高。持續每代隨機重組密碼鎖，才不會讓演化極快的寄生蟲抄出一把萬用鑰匙捅光整個純種複製族。',
      en: 'Cloning doubles reproductive speed free of mating costs—yet across New Zealand lakes teeming with trematode parasites, sexual mud snails consistently beat clones by reshuffling locks every generation. Rotating encryption frustrates fast-moving attackers.'
    },
    note: {
      zh: 'Lively (1987) 與 Morran et al., Science (2011) 在蝸牛與線蟲共同演化實驗中雙雙印證「寄生壓力鎖住有性繁殖」。',
      en: 'Morran et al. (2011) proved live parasites force worms straight out of selfing back into outcrossing.'
    },
    query: 'Red Queen parasite sex New Zealand mud snail Lively Morran 2011'
  },
  {
    id: 'evolutionary-mismatch-light-moth',
    title: { zh: '百萬年磨出的精準導航遇到人造街燈瞬間失靈', en: 'Evolutionary Mismatch Traps' },
    sci: 'Artificial light at night (ALAN)',
    field: { zh: '規則過期', en: 'Stale Heuristics' },
    tag: 'evolution',
    body: {
      zh: '夜行飛蛾並不是真的「渴望撲火」，高速攝影揭示牠們只是試圖維持「背部朝向天頂最亮處」的古老飛行姿態鎖，碰上人造點光源時就永無止境螺旋繞圈自耗；海龜幼苗誤向霓虹燈爬行亦然。曾經百分之百準確的經驗法則，在邊界規則驟變後可能轉眼變成致命陷阱。',
      en: 'Moths aren’t fatally drawn to fire—high-speed tracks (Fabian et al. 2024) reveal they simply tilt their backs toward what looks like bright sky, spiraling endlessly around nearby porch bulbs. Once environment rules shift, bulletproof heuristics turn lethal.'
    },
    note: {
      zh: 'Fabian et al., Nature Communications (2024) 以高速紅外追蹤徹底修正長久以來飛蛾撲火的直覺解釋。',
      en: 'Fabian et al. (2024) confirmed the dorsal-light-response loop trapping insects around artificial lights.'
    },
    query: 'moth artificial light dorsal light response Fabian 2024'
  },
  {
    id: 'domino-coevolution-plant-toxins',
    title: { zh: '十字花科芥子油毒彈反而成了白粉蝶專享識別證', en: 'Toxin Shield Turns Into Beacon' },
    sci: 'Glucosinolates · Pieris rapae',
    field: { zh: '攻守反轉', en: 'Defense Inversion' },
    tag: 'evolution',
    body: {
      zh: '高麗菜與花椰菜合成辛辣芥子油原本用來驅逐萬千昆蟲，但紋白蝶卻演化出解毒蛋白徹底免疫，甚至反向把這道警訊當作「找到我家專用產房」的精準香水座標。任何強大防火牆一旦遭單一對手破解，常反而替對方清空周邊所有競爭者。',
      en: 'Mustards forged sharp glucosinolate toxins to keep bugs away—until cabbage-white butterflies evolved detox enzymes, hijacking the exact alarm chemical as a neon homing sign guiding mothers straight to competitor-free nurseries. Cracked defenses invite specialists home.'
    },
    note: {
      zh: 'Ehrlich & Raven (1964) 據此提出經典「逃逸與輻射」（escape and radiate）植物—昆蟲共同演化模式。',
      en: 'Textbook exemplar of Ehrlich & Raven’s escape-and-radiate coevolutionary leap.'
    },
    query: 'glucosinolate Pieris rapae coevolution detox escape radiate'
  },
  {
    id: 'adaptive-radiation-cichlid-lakes',
    title: { zh: '單一空曠大湖幾十萬年內分化出數百種專屬口器魚', en: 'Cichlid Explosion in Empty Lakes' },
    sci: 'Lake Victoria · Pharyngeal jaws',
    field: { zh: '爆量分化', en: 'Adaptive Radiation' },
    tag: 'evolution',
    body: {
      zh: '非洲維多利亞湖從乾涸重新注滿的短短數萬年間，少數慈鯛祖先一口氣裂變出超過五百個物種，靠額外一套「喉顎」拆解運動自由專攻刮藻、吃螺、剪鱗甚至偷襲他魚眼睛。一旦把基礎作業跟專精工具介面解耦，就能以極高速度填滿空白市場。',
      en: 'Refilled scarcely tens of thousands of years ago, Lake Victoria exploded into ~500 distinct cichlid species partly thanks to decoupled throat jaws freeing mouth lips to morph wildly for snails, algae, scales, or fry. Separating grip from chewing accelerates specialization.'
    },
    note: {
      zh: '古老雜交帶來的豐富「現成舊基因拼裝」遠快於苦等全新的隨機單點突變累積。',
      en: 'Historic hybridization provided ready-made genetic Lego fueling astonishing speciation speed.'
    },
    query: 'Lake Victoria cichlid adaptive radiation pharyngeal jaw hybridization'
  },
  {
    id: 'coyne-haldane-hybrid-rule',
    title: { zh: '雜交後代總是「異形配子性別」最先失能不育', en: 'Haldane’s Hybrid Rule' },
    sci: 'J. B. S. Haldane (1922)',
    field: { zh: '邊界相容', en: 'Hybrid Fragility' },
    tag: 'evolution',
    body: {
      zh: '跨物種強行混配時（如公獅母虎、公馬母驢），只要其中有一性別不育或夭折，幾乎總落在擁有兩條不同性染色體（如哺乳類 XY 雄性或鳥類 ZW 雌性）那一方，因為缺乏另一條同源備份能遮掩隱性不相容錯誤。缺乏對稱冗餘備援的介面最先暴露跨界錯誤。',
      en: 'When closely related species crossbreed, sterility hits the heterogametic sex first (XY males in mammals, ZW females in birds) because recessive genetic clashes lack a matching backup copy to mask them. Redundancy cushions integration glitches longest.'
    },
    note: {
      zh: '霍爾丹於 1922 年歸納的這項模式至今仍是演化遺傳學中最具普適性的跨類群實證通則之一。',
      en: 'Remains one of the widest-verified empirical rules spanning insects, birds, mammals, and plants.'
    },
    query: 'Haldane rule hybrid sterility heterogametic sex dominance'
  },
  {
    id: 'genetic-conflict-meiotic-drive',
    title: { zh: '連減數分裂的 50/50 公平硬幣都會出現自私作弊基因', en: 'Selfish Meiotic-Drive Genes' },
    sci: 'Segregation distorter · t-haplotype',
    field: { zh: '底層作弊', en: 'Core Exploits' },
    tag: 'evolution',
    body: {
      zh: '教科書說每個基因各有 50% 機會傳給下一代，但偶爾會有「作弊基因」毒死帶正常對偶的精子好讓自己獨吞 90% 遺傳份額，哪怕代價是害整群動物繁殖力崩盤。越神聖不可動搖的分配規則，越會誘發針對底層實作漏洞的隱蔽套利。',
      en: 'Even Mendel’s fair 50:50 coin flip gets hacked: selfish meiotic-drive genes sabotage rival sperm carrying the normal allele to win >90% transmission, risking whole-population crash. Any fixed distribution law breeds bottom-layer gaming attempts.'
    },
    note: {
      zh: '為了自保，基因組其餘部位大多演化出抑制子（suppressors）聯手壓制這類內生盜竊基因。',
      en: 'The rest of the genome constantly evolves policing suppressors to force division back to fair odds.'
    },
    query: 'meiotic drive selfish genetic element segregation distorter'
  },
  {
    id: 'bacteriophage-arm-race-crispr',
    title: { zh: '細菌把病毒 DNA 碎塊貼進「通緝簿」形成可遺傳免疫', en: 'CRISPR Heritable Virus Archive' },
    sci: 'CRISPR–Cas adaptive archive',
    field: { zh: '共享防毒庫', en: 'Viral Blacklist' },
    tag: 'evolution',
    body: {
      zh: '細菌存活下噬菌體襲擊後，立刻剪下一小段敵人基因簽章貼進自家基因組 CRISPR 陣列當作黑名單，往後遇見同款入侵秒速切碎並能直接傳承給下一代子孫。把每次血淚踩坑壓縮成標準特徵碼寫進免疫庫，系統才不用反覆交同樣的學費。',
      en: 'Bacteria surviving phage attacks snip short viral fingerprints straight into a CRISPR archive, slicing matching invaders on sight—and passing the blacklist cleanly to offspring. Log past incident signatures once so generations never relearn painful bugs.'
    },
    note: {
      zh: '人類後來把這套細菌適應性防毒機制改造成顛覆二十一世紀生技的精準基因編輯工具 CRISPR-Cas9。',
      en: 'Repurposed by scientists into programmable gene editing earning the 2020 Nobel Prize in Chemistry.'
    },
    query: 'CRISPR Cas adaptive bacterial immunity spacer archive phage'
  },
  {
    id: 'evolution-evolves-mutation-rate',
    title: { zh: '危機當頭連「錯誤率本身」都會被推高加快尋解', en: 'Stress-Induced Hypermutation' },
    sci: 'SOS response · Error-prone pol',
    field: { zh: '探索升檔', en: 'Dynamic Error Rate' },
    tag: 'evolution',
    body: {
      zh: '一般情況下細胞竭力將複製錯誤率壓到十億分之一，但大腸桿菌遇見致命飢荒或抗生素逼迫時，卻主動啟動 SOS 反應換上粗糙 DNA 聚合酶刻意拉高突變率賭一把奇蹟活路。安穩營運追求零錯誤，瀕臨絕境則放寬探索換取翻盤機率。',
      en: 'Normally bacteria guard DNA near perfection, yet lethal starvation or antibiotics spark SOS switches that summon sloppy polymerases to raise mutation rates briefly—betting on lucky escapes. Tighten discipline in calm times, widen variance when cornered.'
    },
    note: {
      zh: 'Radman 與 Rosenberg 等研究顯示這項「受壓加速試錯」在抗藥菌株迅速萌發上扮演推手。',
      en: 'Balanced sharply so hypermutation bursts switch off fast once survival stabilizes again.'
    },
    query: 'bacterial SOS response stress induced mutagenesis Rosenberg'
  },
  {
    id: 'convergent-caffeine-nicotine-plants',
    title: { zh: '咖啡、茶樹與可可獨立發明一模一樣的咖啡因防蟲', en: 'Caffeine Converged Three Times' },
    sci: 'Coffea · Camellia · Theobroma',
    field: { zh: '化學趨同', en: 'Chemical Convergence' },
    tag: 'evolution',
    body: {
      zh: '咖啡豆、茶葉與可可樹在親緣樹上相距甚遠，卻分別用不同的酵素路徑不約而同合成出同一分子「咖啡因」當作麻痺害蟲並吸引蜜蜂上癮記住花香的利器。真正直擊生理底層的優秀解方，總會在不同分支反覆被獨立重造。',
      en: 'Coffee, tea, and cacao share distant ancestors yet independently built caffeine through distinct enzymatic steps—paralyzing hungry bugs while spiking honeybee memory so pollinators return loyally. Killer ideas emerge independently across rival branches.'
    },
    note: {
      zh: 'Wright et al., Science (2013) 證實低劑量咖啡因花蜜竟真的能顯著強化蜜蜂對該花氣味的長期記憶。',
      en: 'Denoeud et al. (2014) mapped independent evolution; Wright et al. (2013) proved caffeine boosts bee recall.'
    },
    query: 'caffeine convergent evolution coffee tea cacao Denoeud Wright'
  },
  {
    id: 'kleptoplasty-sea-slug-steal',
    title: { zh: '綠葉海蛞蝓把吃下的海藻葉綠體整顆偷來當太陽能板', en: 'Sea Slug Solar-Cell Theft' },
    sci: 'Elysia chlorotica · Kleptoplasty',
    field: { zh: '借用模組', en: 'Borrowed Hardware' },
    tag: 'evolution',
    body: {
      zh: '海蛞蝓既懶得花億萬年重新進化光合作用，也不想養整套藻類細胞，乾脆嚼碎海藻只保留完整的葉綠體嵌進消化道表皮曬太陽供電幾個月。與其從零造發電機，不如想辦法無損拆裝別人的成熟元件接進自己系統。',
      en: 'Instead of evolving photosynthesis from scratch, emerald sea slugs gently extract intact chloroplasts from eaten algae and tuck them into translucent skin cells to harvest sunlight for months. Salvaging mature third-party modules beats reinventing power plants.'
    },
    note: {
      zh: '迷思核對：早年認為海蛞蝓大量把藻類核基因橫向搬入自己基因組維持葉綠體；後續研究修正其實主要靠原本葉綠體極度耐操且仍會隨時間衰退。',
      en: 'Myth check: later sequencing revised claims of sweeping gene theft; stolen plastids survive mostly by raw durability and fade eventually.'
    },
    query: 'Elysia chlorotica kleptoplasty gene transfer debate chloroplast'
  },
  {
    id: 'evolution-of-cooking-soft-jaw',
    title: { zh: '外置前處理技術（如用火）直接卸除自身硬體負擔', en: 'External Tools Shrink Body Specs' },
    sci: 'Thermal processing · Jaw gracilization',
    field: { zh: '卸載硬體', en: 'Tool Offloading' },
    tag: 'evolution',
    body: {
      zh: '黑猩猩每天得花五小時猛力咀嚼堅硬生食；自從早期人類發明切碎、砸爛與火烤熟食把消化移到體外爐灶後，強健下顎與巨牙便開始迅速退化精簡省下空間。每次成功的外部工具革命，都會讓舊內部冗餘硬體自然瘦身。',
      en: 'Wild chimps spend hours daily chewing tough raw fiber; shifting breakdown outside the body via stone blades and campfires let human jaws, teeth, and guts shrink steadily. Externalizing heavy preprocessing slims onboard hardware everywhere.'
    },
    note: {
      zh: 'Richard Wrangham 提出熟食假說，Zink & Lieberman (2016) 則補充指出光是石器切肉打漿已先大幅壓低早期咀嚼時間。',
      en: 'Both pounding/slicing tools and later fire slashed mechanical load across early Homo lineages.'
    },
    query: 'human jaw reduction cooking slicing tools Wrangham Lieberman'
  },
  {
    id: 'character-displacement-finches',
    title: { zh: '兩近緣種住在一起被逼分化，分開住反而長一樣', en: 'Living Together Sharpens Differences' },
    sci: 'Brown & Wilson (1956)',
    field: { zh: '差異放大', en: 'Forced Separation' },
    tag: 'evolution',
    body: {
      zh: '同屬的兩種雀鳥若各自住在孤島上，鳥喙大小往往停在差不多的舒適中間值；一旦搬進同一座島硬擠同一食堂，為了少流血就迅速一個往大喙跑、一個往小喙縮。直接的擁擠衝突往往比空白藍海更能逼出鮮明的差異化定位。',
      en: 'Isolated alone on separate islands, two related finches converge on similar middle-sized beaks; dropped onto the same island together, fierce overlap pushes one large and one small swiftly. Friction forces sharper differentiation than empty space.'
    },
    note: {
      zh: 'Grant & Grant (2006) 在達夫涅大島親眼記錄大喙地雀入侵後僅二十二年即讓原生中地雀鳥喙急劇縮小避開搶食。',
      en: 'Grant & Grant (2006) caught live displacement over just 22 years on Daphne Major.'
    },
    query: 'character displacement Daphne Major finches Grant 2006 Science'
  },
  {
    id: 'evo-constraint-giraffes-neck-larynx',
    title: { zh: '長頸鹿那條繞心臟五公尺的喉神經見證歷史技術債', en: 'Giraffe Laryngeal Nerve Detour' },
    sci: 'Recurrent laryngeal nerve',
    field: { zh: '歷史包袱', en: 'Legacy Detours' },
    tag: 'evolution',
    body: {
      zh: '大腦下達喉部發聲的指令原本只要跨過幾公分距離，長頸鹿的左喉返神經卻荒謬地向下一路鑽到心臟主動脈彎回來再爬四公尺回咽喉。這不是笨設計，而是魚類祖先原本把血管跟神經串在同位置，後來脖子越拉長越不敢斷線重接。真實系統總帶著不可逆的歷史技術債。',
      en: 'Instead of bridging a few inches from brain to larynx, a giraffe’s left recurrent laryngeal nerve plunges meters down around its aorta and climbs back up—an ancient detour inherited straight from fish ancestors before necks stretched. Incremental evolution locks in comical legacy wiring.'
    },
    note: {
      zh: '與現代大型軟體架構裡無人敢重構的二十年前遺留中介層完全如出一轍。',
      en: 'Bio-mechanical mirror of brittle legacy shims retained because rewriting core connections risks fatal crashes.'
    },
    query: 'giraffe recurrent laryngeal nerve evolutionary baggage detour'
  },
  {
    id: 'human-blind-spot-vs-octopus',
    title: { zh: '章魚視網膜沒盲點，人類倒接線路卻靠大腦後製補洞', en: 'Blind Spot vs Software Patch' },
    sci: 'Inverted vertebrate retina',
    field: { zh: '補丁哲學', en: 'Post-Processing Fix' },
    tag: 'evolution',
    body: {
      zh: '脊椎動物視神經穿過感光面導致每隻眼天然破一個盲點，但大腦即時拿周圍紋理填平縫隙使你毫無察覺；章魚獨立演化的相機眼線路藏在背後乾乾淨淨零盲點。遇到遺留架構硬傷時，若重做硬體太昂貴，補上一層無縫軟體修正同樣能交出頂尖體驗。',
      en: 'Vertebrate eyes wire nerves across the front leaving literal blind spots seamlessly painted over by visual cortex software, whereas octopus eyes neatly route cables behind. Whenever hardware rewrites cost too much, smart compensation masks legacy flaws effortlessly.'
    },
    note: {
      zh: '後續研究補充：脊椎動物「倒裝視網膜」其實意外把代謝極旺盛的感光細胞貼緊後側供血脈絡膜，並可能藉米勒細胞充當導光纖改善部分成像細節。',
      en: 'Nuance: inverted retinas press oxygen-hungry rods tightly against rich blood beds, turning a bug into hidden thermal/metabolic perks.'
    },
    query: 'vertebrate inverted retina blind spot Muller cell fiber optic'
  },
  {
    id: 'pseudogene-olfaction-swap',
    title: { zh: '靈長類獲得三色視覺後默默報廢了大半嗅覺基因', en: 'Color Vision Traded Off Scent Genes' },
    sci: 'Olfactory receptor pseudogenes',
    field: { zh: '感官替換', en: 'Sensory Trade-Off' },
    tag: 'evolution',
    body: {
      zh: '老鼠擁有超過一千個活生生的嗅覺受體基因，人類卻超過半數淪為失活「假基因」；演化時序恰好對應靈長類演化出能精準辨別紅熟果實的三色視覺後，對暗夜嗅聞的依賴大幅降低。升級高頻新感官常默默淘汰舊感官的保養預算。',
      en: 'Mice maintain over a thousand working scent genes while humans let more than half decay into quiet pseudogenes—dropping maintenance right after primate color vision unlocked spotting ripe red fruit from afar. Upgrading one flagship sense retires legacy channels.'
    },
    note: {
      zh: '不過後續心理實驗也修正「人類嗅覺極差」的刻板印象（McGann 2017），指出我們大腦對少數關鍵氣味依舊異常靈敏。',
      en: 'McGann (2017) pushed back on “poor human smell” myths, highlighting vivid sensitivity to select ecologically relevant scents.'
    },
    query: 'primate trichromatic vision olfactory gene loss McGann 2017'
  },
  {
    id: 'ant-supergene-social-layout',
    title: { zh: '把一整群相關行為基因鎖成「不拆分包裹」同步遺傳', en: 'Supergene Bundled Morphologies' },
    sci: 'Solenopsis invicta · Sb/SB',
    field: { zh: '套組封裝', en: 'Bundled Configs' },
    tag: 'evolution',
    body: {
      zh: '紅火蟻決定整個社會採「單一蟻后制」還是「多蟻后共存制」，並非由單一基因控制，而是靠染色體倒位把數百顆基因鎖成不許拆分的「超級基因包」，避免混配產出不上不下的失能混合體。高度相依的一組策略參數必須整包鎖死成單一版本號切換。',
      en: 'Whether fire ants run single-queen or multi-queen societies hinges on hundreds of linked genes trapped inside an inverted “supergene” so recombination never scrambles incompatible traits. Bundle tightly dependent settings into atomic profiles.'
    },
    note: {
      zh: '類似超級基因亦控制了流蘇鷸三種雄鳥求偶外觀／策略，以及袖蝶的整套擬態翅紋。',
      en: 'Supergenes similarly lock wing-pattern mimicry in Heliconius butterflies and morphs in ruff sandpipers.'
    },
    query: 'fire ant social chromosome supergene inversion Wang 2013 Nature'
  },
  {
    id: 'domestication-lactase-persistence',
    title: { zh: '畜牧文化反過來推動人類成人消化乳糖基因突變擴散', en: 'Gene–Culture Coevolution: Dairy' },
    sci: 'LCT gene · Niche construction',
    field: { zh: '文化改基因', en: 'Culture Drives Genes' },
    tag: 'evolution',
    body: {
      zh: '絕大多數哺乳類斷奶後即關閉分解乳糖的酵素節省耗能；但在歐亞與東非牧民馴化牛羊造出發酵乳業後，具備成人乳糖耐受突變的後代獲得絕佳安全熱量水源優勢，數千年內飆成族群主流。人類不只受環境篩選，還會用自己發明的新習慣反向改寫硬體演化。',
      en: 'Most mammals switch off milk-digesting lactase at weaning—until pastoralist dairy cultures flipped adult tolerance into a prized drought survival edge across Europe and East Africa inside millennia. Self-built habits steer physical evolution backward.'
    },
    note: {
      zh: '2022 年古 DNA 研究補充顯示歐洲乳糖耐受高頻率爆發更常緊密貼合「飢荒與傳染病浪潮」而非飲奶最初起步期。',
      en: 'Evershed et al. (2022) tied rapid spread straight to famine and pathogen stress driving raw milk risk-payoffs.'
    },
    query: 'lactase persistence gene culture coevolution Evershed 2022 Nature'
  },
  {
    id: 'epigenetic-hybrid-vigor-heterosis',
    title: { zh: '兩個不同純系雜交出的第一代往往同時勝過雙方父母', en: 'Heterosis Hybrid-Vigor Boost' },
    sci: 'Heterosis · Complementing defects',
    field: { zh: '異質補強', en: 'Cross-Pollination Lift' },
    tag: 'evolution',
    body: {
      zh: '兩株長期自交的純種玉米各自可能累積了一堆隱性小毛病且表現平庸，但只要彼此跨界雜交，各自健康的顯性基因立刻替對方遮掉暗傷並互補優點，使第一代產量與抗病力暴衝（雜種優勢）。跨異質團隊互補能一瞬間抹平單一團隊的盲點。',
      en: 'Inbred corn lines carry distinct hidden weaknesses that shrink yields; crossing two unrelated lineages lets each side’s healthy copies mask the other’s flaws, roaring past both parents immediately. Complementary cross-breeding unlocks sudden jumps in robustness.'
    },
    note: {
      zh: '這也是現代雜交玉米種業必須年年重新親本配對，而無法直接留種期待下一代維持同等高產的原因。',
      en: 'Second generations segregate defects back apart, resetting peak performance toward the average.'
    },
    query: 'heterosis hybrid vigor dominance overdominance maize genetics'
  },
  {
    id: 'island-tameness-naivete',
    title: { zh: '長久沒有掠食者的孤島住民會喪失警覺演成「島嶼溫馴」', en: 'Island Tameness Vulnerability' },
    sci: 'Predator-free naivety',
    field: { zh: '鬆弛脆弱', en: 'Complacency Trap' },
    tag: 'evolution',
    body: {
      zh: '加拉巴哥群島的海鬣蜥與海獅長久未遇陸地巨獸，早已關閉昂貴的「隨時準備逃命」神經警戒，讓人可以蹲在身旁數公分靜看；卻也使牠們遇見外來貓狗與人類時最先慘敗。長期安逸環境會悄悄卸下警覺防線，換取低耗能日常同時放大黑天鵝滅絕風險。',
      en: 'Isolated from land predators for eons, Galapagos iguanas and island birds shed costly fight-or-flight vigilance until humans stroll right alongside—turning paradise poise into instant ruin when cats arrive. Calm dynasties quietly forget threat reflexes.'
    },
    note: {
      zh: 'Blumstein 等人定量證明防禦行為隨隔離時間衰減，有時比翅膀等硬體構造消失得更快。',
      en: 'Behavioral anti-predator reflexes decay fast once danger vanishes, faster than bony armor.'
    },
    query: 'island tameness predator naivety Cooper Blumstein 2014'
  },
  {
    id: 'horizontal-transfer-sweet-potato',
    title: { zh: '農桿菌幾千年前竟默默替地瓜植入細菌基因變成天然轉基因', en: 'Sweet Potato Natural GMO' },
    sci: 'Ipomoea batatas · Agrobacterium',
    field: { zh: '自然借碼', en: 'Natural Gene Import' },
    tag: 'evolution',
    body: {
      zh: '基因定序讓科學家嚇一大跳：地球上人類栽種了數千年的每一株紫薯地瓜，基因組內竟穩穩鑲嵌著源自土壤農桿菌的數段外來 DNA，很可能正促成膨大可食塊根的演化。大自然從不潔癖，任何能提高存活率的外來模組都能拿來整合進主幹。',
      en: 'Every cultivated sweet potato carries ancient bacterial DNA pasted naturally by soil Agrobacterium millennia ago—likely aiding the lush edible tubers humans prize today. Evolution skips purity tests whenever borrowed code adds clear edge.'
    },
    note: {
      zh: 'Kyndt et al., PNAS (2015) 揭露此跨界「天然基因轉殖」事件，讓跨界基因流動成為日常演化一環。',
      en: 'Kyndt et al., PNAS (2015) shocked debates by tracing ancient T-DNA across all 291 sweet potato varieties tested.'
    },
    query: 'sweet potato Agrobacterium natural transgenic Kyndt 2015 PNAS'
  },
  {
    id: 'parasite-manipulation-zombie-ant',
    title: { zh: '寄生菌劫持宿主神經系統逼牠爬上高枝替自己播孢子', en: 'Extended-Phenotype Host Hijack' },
    sci: 'Ophiocordyceps · Camponotus',
    field: { zh: '延伸表型', en: 'Extended Phenotype' },
    tag: 'evolution',
    body: {
      zh: '偏側蛇蟲草菌鑽入木蟻體內後精準操控肌纖維（甚至不必破壞大腦），驅使工蟻離巢爬到離地二十五公分、濕度剛好的葉背咬死固定，方便真菌破頭長出子實體灑落孢子雨。表型從不限於自身皮膚之內，強大策略往往懂得徵調對手硬體來完成自己目標。',
      en: 'Zombie-ant fungi hijack carpenter-ant leg muscles straight to clamp dead hosts onto damp leaves precisely ~25 cm high—ideal microclimate for raining fungal spores over trails below. Winning blueprints treat outside hardware as programmable substrate.'
    },
    note: {
      zh: 'Richard Dawkins 稱此現象為「延伸表型」（extended phenotype）；Fredericksen et al. (2017) 發現菌絲形成網包裹肌肉而不直接佔領腦核心。',
      en: 'Fredericksen et al. (2017) imaged dense fungal networks commanding muscle fibers directly outside an intact brain.'
    },
    query: 'Ophiocordyceps zombie ant muscles extended phenotype Fredericksen'
  },
  {
    id: 'vampire-bird-beak-tool-shift',
    title: { zh: '加拉巴哥仙人掌雀靠折仙人掌刺挑蟲彌補欠缺啄木鳥長舌', en: 'Tool Use Replaces Missing Anatomy' },
    sci: 'Camarhynchus pallidus',
    field: { zh: '工具補償', en: 'Tool Substitution' },
    tag: 'evolution',
    body: {
      zh: '孤島生態系缺乏真正的啄木鳥，鴷雀就乾脆折斷細長仙人掌刺銜在嘴裡捅出樹皮深處天牛幼蟲。當硬體演化還沒跟上新機會時，靈活搭配輕量外接工具能瞬間跨過解剖結構的先天限制。',
      en: 'Lacking true woodpeckers, Galapagos woodpecker finches snap off cactus spines to probe deep bark crevices for hidden grubs—matching barbed tongue power with external sticks. Simple external tools leapfrog slow anatomical redesign.'
    },
    note: {
      zh: 'Tebbich 等實驗證明這類挑蟲技巧兼具遺傳傾向與幼年期試錯學習雙重成分。',
      en: 'Blend of innate probing predisposition refined by youthful trial-and-error practice.'
    },
    query: 'woodpecker finch cactus spine tool use Galapagos Tebbich'
  },
  {
    id: 'mutual-coevolution-cleaner-mimic',
    title: { zh: '偽裝清潔魚假裝免費看診卻猛偷咬一塊魚肉跑路', en: 'Sabre-Tooth Blenny Impostor' },
    sci: 'Aspidontus taeniatus',
    field: { zh: '仿冒攻擊', en: 'Trust Exploitation' },
    tag: 'evolution',
    body: {
      zh: '劍齒鳚模仿無害裂唇魚的藍黑條紋與搖擺招牌舞步，騙大型魚類放鬆張開脆弱魚鰓，隨即猛然一口咬下鰭肉逃之夭夭。高度信任且開放的介面只要缺乏二次驗證，遲早會養出專門收割信任紅利的仿冒寄生者。',
      en: 'Mimicking both the stripe uniform and inviting dance of friendly cleaner wrasses, sabre-toothed blennies lull client fish into exposing tender fins before darting in to bite chunks away. High-trust open protocols inevitably attract clever spoofers.'
    },
    note: {
      zh: '受騙過一次的大型魚會迅速學乖並強化警惕，迫使仿冒者必須維持低於真清潔魚的稀有比例才能存活。',
      en: 'Victims grow wary fast, pinning impostor numbers tightly below honest cleaner density.'
    },
    query: 'sabre-toothed blenny aggressive mimicry cleaner wrasse'
  },
  {
    id: 'polyploid-plant-instant-speciation',
    title: { zh: '植物允許整套染色體直接加倍瞬間彈出全新巨型物種', en: 'Plant Polyploidy Instant Speciation' },
    sci: 'Allopolyploidy · Triticum wheat',
    field: { zh: '全套翻倍', en: 'Whole-Genome Leap' },
    tag: 'evolution',
    body: {
      zh: '動物一旦多出一整套染色體多半立刻夭折，許多植物（包括小麥、香蕉、草莓與棉花）卻能直接把不同物種基因組翻倍拼在一起，一夜間跳升為耐寒大果且與雙親生殖隔離的新物種。保留完整多副本容錯空間有時可一口氣解鎖全新規格級距。',
      en: 'Fatal in most animals, doubling whole genomes instantly birthed giant hearty bread wheat, cotton, and strawberries—forging fertile new species isolated from both parents overnight. Extra full-stack backups buffer bold architectural jumps.'
    },
    note: {
      zh: '現代麵包小麥即是由三種野生草經歷兩次天然全基因組加倍雜交而成的六倍體奇蹟。',
      en: 'Modern bread wheat fuses three distinct ancestral grass genomes into one resilient hexaploid toolkit.'
    },
    query: 'plant polyploidy instant speciation bread wheat allopolyploidy'
  },
  {
    id: 'evolution-of-sleep-brain-reset',
    title: { zh: '從水母到人類都保留睡眠證明「離線停機整理」無法繞開', en: 'Universal Sleep Across Animals' },
    sci: 'Cassiopea · Brainless sleep',
    field: { zh: '共通底層', en: 'Mandatory Reset' },
    tag: 'evolution',
    body: {
      zh: '睡眠讓動物毫無防備極易遇襲，卻連完全沒有大腦的倒立水母每晚都會減少拍傘頻率並出現延遲喚醒的類睡眠狀態。既然全動物界甘冒死亡風險保留這段停機窗，代表任何連續運作的複雜感知系統都逃不過定期離線校準維護。',
      en: 'Sleep leaves animals blind to predators yet even brainless upside-down jellyfish pulse slower nightly and recover sluggishly when woken—a sleep-like reboot. Any continuous complex system eventually pays mandatory downtime to clear accumulated drift.'
    },
    note: {
      zh: 'Nath et al., Current Biology (2017) 首度在無中樞神經的仙后水母中驗證符合行為學三大準則的睡眠現象。',
      en: 'Nath et al. (2017) confirmed reversible circadian sleep cues inside brainless Cassiopea jellyfish.'
    },
    query: 'Cassiopea jellyfish sleep without a brain Nath 2017'
  },
  {
    id: 'gould-contingency-tape-of-life',
    title: { zh: '倒轉地球生命錄影帶重播，微小的隨機偶然能改寫整條主線', en: 'Contingency & Replaying Life’s Tape' },
    sci: 'Stephen Jay Gould (1989)',
    field: { zh: '偶發歷史', en: 'Historical Contingency' },
    tag: 'evolution',
    body: {
      zh: '小行星撞擊抹平稱霸一億六千萬年的恐龍，才讓陰暗地底小如老鼠的哺乳類撿到空白舞台躍升主角；古生物學家提醒，我們今天眼裡的「必然演化進步」，往往只是龐大偶發連鎖裡的倖存者路徑。別把昨日的幸運勝果誤讀成絕對唯一解。',
      en: 'One stray asteroid erased mighty dinosaurs and cleared room for tiny nocturnal mammals to blossom; replaying history slightly altered might yield wholly different winners. Treat reigning incumbents as contingent survivors, never inevitable perfection.'
    },
    note: {
      zh: '與主張「物理約束必然讓結果收斂重演」（Conway Morris）形成現代演化論最精彩的哲學對談：偶然性＋趨同性並存。',
      en: 'Balanced cleanly alongside convergence: physics narrows destinations, accidents pick which traveler arrives.'
    },
    query: 'Gould Wonderful Life contingency vs Conway Morris convergence'
  },
  {
    id: 'evo-stasis-horseshoe-crab',
    title: { zh: '穩定適配環境的基礎架構能跨越四億年幾乎零改版', en: 'Evolutionary Stasis & Good-Enough' },
    sci: 'Limulus polyphemus · Stabilizing',
    field: { zh: '穩定選擇', en: 'Long-Term Fit' },
    tag: 'evolution',
    body: {
      zh: '馬蹄蟹（鱟）與銀杏看起來與數億年前祖先化石極度神似，並非「停止進化」，而是早已在特定海灣與生態位卡死高適配區間，加上基因持續遭受「穩定選擇」淘汰偏離者。找到真的好用又耐操的基礎構型後，克制無意義追新改版反而能跨世紀長青。',
      en: 'Horseshoe crabs and ginkgos resemble prehistoric fossils not because evolution broke, but because stabilizing selection trims risky edits away from durable winning formulas. Once a rugged design nails its niche, resist pointless churn.'
    },
    note: {
      zh: '「活化石」其實分子層面依舊持續演化，只是宏觀體態因環境限制長期停駐在狹窄高點。',
      en: 'Molecular sequences keep ticking silently even while external anatomy stays tightly conserved.'
    },
    query: 'horseshoe crab evolutionary stasis stabilizing selection living fossil'
  },
  {
    id: 'ant-fungus-domestication-trap',
    title: { zh: '五千萬年前馴化真菌後切葉蟻也回不去野外採集生活', en: 'Mutual Domestication Lock-In' },
    sci: 'Attine ants · Co-dependency',
    field: { zh: '深度鎖定', en: 'Lock-In Dynamics' },
    tag: 'evolution',
    body: {
      zh: '經過五千萬年精細培育，切葉蟻養出的共生真菌早已喪失自由生活能力，而切葉蟻也失去消化普通食物的酵素——雙方誰離開誰都得死。深度整合的供應鏈雖然大幅推高巔峰產能，也默默關上了未來獨立退出的逃生門。',
      en: 'Fifty million years of shared agriculture rendered attine fungus unable to grow wild and ants unable to survive without their crop. Deep tight integration skyrockets peak efficiency while quietly bricking up independent exit doors.'
    },
    note: {
      zh: '這項雙向馴化（reciprocal domestication）甚至在人類與玉米、稻米之間短短一萬年內便快速重演。',
      en: 'Mirrors how humans and high-yield domesticated maize now depend reciprocally on each other to survive.'
    },
    query: 'attine ant fungus co-domestication lock-in evolution Schultz'
  },
  {
    id: 'evolution-cooperative-cancer-lesson',
    title: { zh: '多細胞生命本質是細胞簽訂「不搶跑分裂」和平契約', en: 'Multicellularity as Anti-Cheat Pact' },
    sci: 'Cancer as evolutionary reversion',
    field: { zh: '演化契約', en: 'Social Contract' },
    tag: 'evolution',
    body: {
      zh: '每顆人體細胞原本都具備單細胞時代的獨立瘋長潛能，多細胞生物之所以能撐起大象與人類，全靠層層抑癌監控、端粒計數與凋亡懲罰遏止自私分裂；癌症從演化角度看，就是少數細胞違約退回單細胞競速模式。系統越龐大，守住共同利益就越需內建剛性防作弊閘門。',
      en: 'Every body cell retains ancestral urges to divide greedily; animals work only because layered checkpoints, telomeres, and self-destruct switches restrain defectors. Cancer represents evolution snapping back to selfish single-cell races inside a fragile commons.'
    },
    note: {
      zh: 'Aktipis et al. (2015) 指出植物與動物都獨立發明截然不同的多細胞防作弊檢驗系統（如剛性細胞壁鎖死癌細胞轉移）。',
      en: 'Rigid cellulose cell walls largely block metastatic spread across plants compared to mobile animals.'
    },
    query: 'multicellularity cheating cancer evolution Aktipis 2015'
  },
  {
    id: 'mimicry-ring-bates-muller-blend',
    title: { zh: '看似二分的擬態其實存在從「微毒到劇毒」的連續譜系', en: 'Quasi-Batesian Mimicry Spectrum' },
    sci: 'Gradient toxicity rings',
    field: { zh: '連續譜系', en: 'Spectrum Thinking' },
    tag: 'evolution',
    body: {
      zh: '自然界很少像教科書切得一刀兩斷：「全無毒（貝氏）」對「全劇毒（穆勒）」；許多蝴蝶身上毒性隨童年寄主植物波動，甚至微毒者一樣稀釋了劇毒同伴的警戒效果。面對複雜真實世界，改用連續濃度光譜取代非黑即白二分法更貼近真相。',
      en: 'Real warning rings blur textbook neatness: mildly distasteful butterflies sit partway between honest partners and freeloaders, diluting vivid dread whenever diet leaves them weaker. Swap tidy binaries for graded spectrums in real ecology.'
    },
    note: {
      zh: 'Speed (1993) 提出「類貝氏擬態」（quasi-Batesian mimicry）補充雙邊互助理論的灰階區間。',
      en: 'Speed (1993) mapped how unequal toxin doses tug cooperative warning clubs toward parasitism.'
    },
    query: 'quasi Batesian mimicry toxicity spectrum Speed 1993'
  },
  {
    id: 'sperm-competition-testes-ratio',
    title: { zh: '動物的硬體投資比例直接誠實反映背後的競爭賽制', en: 'Anatomy Reveals Incentive Rules' },
    sci: 'Relative testes size · Mating system',
    field: { zh: '激勵映射', en: 'Incentive Forensics' },
    tag: 'evolution',
    body: {
      zh: '觀察靈長類不用偷看私生活，光比較睪丸佔體重比就能精準反推社會結構：高度一夫一妻或由單一雄性壟斷的大猩猩投入極小，群交競爭激烈的黑猩猩則投資極巨。看系統實際把資源砸在哪個環節，就能立刻看穿真正的遊戲獎懲規則。',
      en: 'Primate anatomy leaks mating economics silently: harem-guarding gorillas carry tiny testes, while multi-mate chimpanzees invest disproportionately heavily to win sperm races. Follow resource footprints to diagnose any arena’s real rules.'
    },
    note: {
      zh: 'Harcourt et al., Nature (1981) 首度建立跨靈長類相對睪丸體積與交配競爭強度的清晰定量關係。',
      en: 'Harcourt et al., Nature (1981) cracked mating systems straight from proportional investment budgets.'
    },
    query: 'primate testes size sperm competition Harcourt 1981 Nature'
  },
  {
    id: 'guppy-life-history-predation',
    title: { zh: '高死亡風險水池讓孔雀魚迅速轉向早熟多生策略', en: 'High Risk Shifts Pace-of-Life' },
    sci: 'Reznick & Endler (1982)',
    field: { zh: '風險定價', en: 'Risk Repricing' },
    tag: 'evolution',
    body: {
      zh: '千里達島溪流裡，瀑布下方有大魚猛吃的孔雀魚偏愛幼小早熟生一堆小胎；科學家把牠們搬到瀑布上方無天敵清池後，短短幾年便自動演化轉成晚熟長大、體色更鮮豔且少而精養的長線佈局。外部存活預期直接改寫資源的折現率。',
      en: 'Below waterfalls teeming with pike cichlids, guppies breed tiny and young before getting eaten; moved safely upstream without predators, lineages shifted rapidly into larger, slower, fancier long-term investors. Mortality rates reprice discount curves fast.'
    },
    note: {
      zh: 'Reznick et al., Nature (1990) 以野外移置對照實驗驗證整套生活史轉折在十年內即可清晰顯現。',
      en: 'Reznick et al. (1990) recorded fast heritable shifts spanning fewer than a dozen generations.'
    },
    query: 'Trinidad guppy life history evolution predation Reznick 1990'
  },
  {
    id: 'cuckoo-host-nest-desertion',
    title: { zh: '分不清假蛋的小鳥有時乾脆整巢放棄重來止損', en: 'Host Clutch Abandonment Exit' },
    sci: 'Sunk-cost rejection',
    field: { zh: '捨棄沉沒', en: 'Sunk-Cost Exit' },
    tag: 'evolution',
    body: {
      zh: '某些體型太小的宿主鳥嘴力根本叼不走巨大杜鵑假蛋，若硬要孵到底等於整季白忙；聰明者寧可瞬間承認損失放棄整窩重新築巢再產一輪（避開沉沒成本謬誤）。當舊局已被徹底毒化且無力修補，果斷清盤重開才是最省時的止損。',
      en: 'Tiny hosts unable to grip giant parasite eggs cut losses entirely by deserting the poisoned nest immediately to rebuild fresh elsewhere. Ignoring sunk costs saves a whole breeding season from fueling someone else’s hijack.'
    },
    note: {
      zh: 'Hosoi & Rothstein (2000) 統計分析顯示在被寄生風險極高的物種中，果斷棄巢重來的適應效益遠勝硬忍養育。',
      en: 'Strategic desertion beats raising a parasite that murders your entire brood anyway.'
    },
    query: 'brood parasitism nest desertion sunk cost Hosoi Rothstein'
  },
  {
    id: 'peacock-train-dual-signal',
    title: { zh: '鳥類多重裝飾各自通報「免疫、營養與年齡」不同欄位', en: 'Multi-Trait Redundant Signaling' },
    sci: 'Multiple-message hypothesis',
    field: { zh: '多元驗證', en: 'Multi-Channel Checks' },
    tag: 'evolution',
    body: {
      zh: '許多雄鳥同時保有豔麗羽冠、複雜歌喉與賣力舞蹈，並非重複浪費：羽色反映當下胡蘿蔔素營養、歌聲曲目數累積跨年學習記憶、求偶舞則驗證心肺耐力與無病。面對關鍵合作決策時，交叉核對多個不易同時偽造的獨立指標更安心。',
      en: 'Showy males stack vivid plumage, tricky songs, and frantic dances because each signal audits something distinct—nutrition, years of memory, or lung stamina. Cross-checking orthogonal signals beats betting everything on one flashy résumé line.'
    },
    note: {
      zh: 'Johnstone (1996) 整理出著名的「多重訊息假說」（multiple messages）與「備援訊息假說」兩大訊號演化框架。',
      en: 'Møller & Pomiankowski paired plumage reliability against acoustic and dynamic vigor audits.'
    },
    query: 'multiple sexual ornaments signal reliability Johnstone 1996'
  },
  {
    id: 'coevolution-milkweed-monarch',
    title: { zh: '帝王斑蝶把植物劇毒轉存自家翅膀反向武裝', en: 'Monarch Sequesters Host Poison' },
    sci: 'Danaus plexippus · Cardenolides',
    field: { zh: '轉毒為盾', en: 'Weapon Recycling' },
    tag: 'evolution',
    body: {
      zh: '馬利筋汁液充滿足以令鳥類嘔吐的心臟配糖體，帝王斑蝶幼蟲卻改裝體內離子幫浦耐受毒性，並將毒物一路保留進成蟲鮮橘翅膀嚇退天敵。最高竿的防禦不只是擋掉對手的攻擊，而是無損接收對手的資源並改裝成自己的護盾。',
      en: 'Monarch caterpillars modify a cellular pump to tolerate toxic milkweed sap, hoarding those exact cardiac poisons inside vivid orange adult wings to repel birds. Reclaiming an attacker’s weapon builds elite low-cost armor.'
    },
    note: {
      zh: '連這套對心臟配糖體免疫的極精準離子幫浦突變（ATPα），也在甲蟲與部分捕食蛙類中獨立趨同發生過數次。',
      en: 'Zhen et al. (2012) found matching ATPα pump edits recurring across distant milkweed-eating insects.'
    },
    query: 'monarch butterfly milkweed cardenolide ATPalpha sequestration'
  },
  {
    id: 'evolution-cooperation-spatial-grid',
    title: { zh: '即使零記憶零親緣，只要留在原鄰居旁就足以扶起合作', en: 'Spatial Viscosity Fosters Trust' },
    sci: 'Nowak & May (1992) · Spatial PD',
    field: { zh: '在地凝聚', en: 'Spatial Clustering' },
    tag: 'evolution',
    body: {
      zh: '在隨機亂湊配對的囚徒困境賽局裡，自私背叛者總是屠殺合作者；然而一旦改在固定網格地圖上只跟左鄰右舍互動，合作者就能自然抱成小區塊內部互相加分並抵禦外圍背叛者蠶食。只要把互動關係留出連續性與地緣邊界，友善就會自發找到棲身地。',
      en: 'In well-mixed Prisoner’s Dilemma soups, defectors wipe cooperators out cleanly; simply pinning players onto a fixed neighbor grid lets cooperators huddle into mutually reinforcing clusters defending their own borders. Stable neighborhoods grow trust spontaneously.'
    },
    note: {
      zh: 'Nowak & May, Nature (1992) 以極簡二維網格模擬畫出迷人動態「演化萬花筒」，證明結構本身足以改寫賽局結局。',
      en: 'Nowak & May (1992) showed interaction topology alone rescues altruism without memory or laws.'
    },
    query: 'Nowak May 1992 spatial prisoner dilemma cooperation grid'
  },
  {
    id: 'convergent-shark-ichthyosaur-dolphin',
    title: { zh: '魚類、爬蟲與哺乳類進軍遠洋追速皆壓出同款魚雷身', en: 'Hydrodynamics Shapes Three Lineages' },
    sci: 'Shark · Ichthyosaur · Dolphin',
    field: { zh: '物理收斂', en: 'Physics Convergence' },
    tag: 'evolution',
    body: {
      zh: '鯊魚（軟骨魚）、魚龍（爬蟲類）與海豚（哺乳類）出身南轅北轍，卻隔著億年時光被海水密度與拖曳阻力雕出幾乎重疊的紡錘體、背鰭與流線尾葉。一旦進入同一物理場域比拚極限效能，品牌包裝會全部剝落，最終只留流體力學的答案。',
      en: 'Sharks, extinct ichthyosaurs, and dolphins hail from utterly distinct vertebrate classes yet converge on near-identical torpedoes, dorsal fins, and wing-like flippers. Unforgiving fluid physics strips stylistic fluff straight down to shared optimal curves.'
    },
    note: {
      zh: '唯獨推進拍打軸線保留祖傳痕跡：魚類左右橫擺、海豚則沿用陸生哺乳類奔跑脊椎而上下拍擊。',
      en: 'Subtle ancestry peeks through locomotion: fish sweep side-to-side while dolphins flex vertically like running mammals.'
    },
    query: 'shark ichthyosaur dolphin convergent evolution hydrodynamics'
  },
  {
    id: 'selection-efficiency-ne-size',
    title: { zh: '族群太小時隨機噪訊會蓋過天擇，讓壞決策隨波定居', en: 'Small Populations Obey Noise' },
    sci: 'Effective population size (N_e)',
    field: { zh: '雜訊支配', en: 'Drift Dominates Small N' },
    tag: 'evolution',
    body: {
      zh: '演化的精密淘汰力取決於有效族群大小：當樣本數夠龐大時，微弱優勢都會穩定勝出；當樣本數萎縮過小，純運氣抽樣誤差（遺傳漂變）便會碾壓真實優劣讓平庸甚至微壞基因意外奪冠。評估品質機制是否生效，先問當下參與母數夠不夠壓過隨機雜訊。',
      en: 'Natural selection shines only when effective population size is large enough to catch faint edges; inside tiny groups, random luck (drift) swamps subtle merits and locks mediocre errors in firmly. Small sample pools chase noise over signal.'
    },
    note: {
      zh: 'Ohta (1973) 「近中性演化理論」精緻描述了這條選擇門檻 `|s| ≈ 1/N_e` 的數學分界線。',
      en: 'Tomoko Ohta’s nearly neutral theory pins the noise boundary directly at population-size inverse scaling.'
    },
    query: 'effective population size genetic drift nearly neutral theory Ohta'
  },
  {
    id: 'convergent-electric-organs',
    title: { zh: '放電魚類至少六次獨立把肌肉改裝成水下發電電池', en: 'Six Independent Electric Muscles' },
    sci: 'Electrocyte stacking',
    field: { zh: '電池改裝', en: 'Muscle-to-Battery' },
    tag: 'evolution',
    body: {
      zh: '南美電鰻、非洲象鼻魚與電鰩彼此無親緣關聯，卻不約而同停用肌肉收縮纖維、將扁平細胞串聯成高壓電堆放生電力用於導航或暈敵。既有的「收縮致動單元」微調後竟能一鍵轉業成「能源電池」。',
      en: 'Electric eels, elephantnose fish, and torpedo rays separately converted ordinary muscle fibers into stacked living batteries firing volts for navigation or stunning prey. Repurposing existing mass-produced units unlocks startling new capabilities fast.'
    },
    note: {
      zh: 'Gallant et al., Science (2014) 定序比較跨洲電魚揭露牠們改動了極度相似的離子通道與肌肉調控轉錄因子。',
      en: 'Gallant et al. (2014) tracked shared genetic switches reused across six independent electric origins.'
    },
    query: 'electric fish convergent evolution muscle electrocyte Gallant 2014'
  },
  {
    id: 'human-cooperative-eye-white',
    title: { zh: '人類比黑猩猩露出顯眼眼白，犧牲隱蔽換取團隊目光協作', en: 'Cooperative Eye-White Signal' },
    sci: 'Sclera contrast · Tomasello (2007)',
    field: { zh: '透明協作', en: 'Legible Intent' },
    tag: 'evolution',
    body: {
      zh: '多數靈長類擁有深色鞏膜藏住視線防止敵人猜中意圖；人類罕見把眼白拉寬成高對比指標，讓遠方同伴一眼看出你在盯著什麼共同目標。刻意放棄部分隱匿性換取極低延遲的意圖同步，是大型高度協作團體的基礎賭注。',
      en: 'Most apes shade eye whites dark to hide where they glance from rivals; humans sport bright contrasting sclera broadcasting gaze direction clearly to allies. Trading stealth for instant shared attention turbocharges high-trust teamwork.'
    },
    note: {
      zh: '「合作眼假說」（Tomasello et al. 2007）近年亦有研究（Caspar et al. 2021）補充顯示部分大猿鞏膜色差並未如早年所想那樣非黑即白。',
      en: 'Nuance: later comparative checks find overlapping sclera variation across apes, refining pure binary claims.'
    },
    query: 'cooperative eye hypothesis human sclera Tomasello Caspar 2021'
  },
  {
    id: 'coevolution-cleaner-mutual-trust',
    title: { zh: '寄生與共生並非固定標籤而是隨時隨資源拉鋸的動態線', en: 'Alliances Drift With Context' },
    sci: 'Parasitism ↔ Mutualism shift',
    field: { zh: '關係演變', en: 'Contract Drift' },
    tag: 'evolution',
    body: {
      zh: '當環境突然出現免費替代水源或宿主失去監視力時，原本看似完美的共生菌與清潔鳥常瞬間滑向偷懶甚至剝削。演化告訴我們：世上少有「永遠定型的忠誠夥伴」，真正穩定來自持續對齊彼此的即時邊際收益。',
      en: 'Reliable symbionts slide smoothly toward quiet freeloading the moment external abundance drops their payoff for helping or surveillance weakens. Durable alliances rest on aligned current margins, never assumed eternal loyalty.'
    },
    note: {
      zh: '如內生菌根菌在高肥農業區、或啄牛鳥偶爾故意啄開牛隻傷口吸鮮血等皆是即時漂移範例。',
      en: 'Explains why shifting conditions nudge oxpeckers, fungi, and gut microbes smoothly across helpful/harmful lines.'
    },
    query: 'mutualism parasitism continuum evolutionary drift context dependence'
  },
  {
    id: 'adaptive-plasticity-daphnia-helmet',
    title: { zh: '水蚤聞到掠食者氣味才現場長出尖頭盔，免平時白扛重量', en: 'Daphnia On-Demand Armor Helmet' },
    sci: 'Inducible defenses · Kairomones',
    field: { zh: '按需武裝', en: 'Just-in-Time Armor' },
    tag: 'evolution',
    body: {
      zh: '在和平池塘裡渾身圓滑省力的水蚤，一旦偵測到幽蚊幼蟲分泌的化學氣味（利他素），下一蛻皮就會迅速長出長長的防禦頸刺與尖銳頭盔讓對手咬不下口；威脅撤離便默默收回。把笨重防禦做成「見證威脅再掛載」的外掛模組最省油。',
      en: 'Water fleas stay sleek and lightweight in safe ponds, growing spiky helmets and tail spines solely after sniffing chemical traces leaked by hungry predators. On-demand deployable defenses dodge dragging permanent armor bills everywhere.'
    },
    note: {
      zh: '這種「誘導性防禦」（inducible defense）廣泛存在於海藻增厚毒素、橡樹受咬後拉高單寧與淡水輪蟲長棘。',
      en: 'Appears across kingdoms whenever attack risk fluctuates predictably and armor incurs real drag or growth costs.'
    },
    query: 'Daphnia inducible defense helmet kairomone predator cue'
  },
  {
    id: 'neutral-drift-protein-stability',
    title: { zh: '蛋白質多半保有「冗餘熱穩定度」好替下一次創新買緩衝', en: 'Protein Stability Buffers Innovation' },
    sci: 'Thermodynamic margin (Bloom 2006)',
    field: { zh: '餘裕創新', en: 'Margin Fuels Change' },
    tag: 'evolution',
    body: {
      zh: '大多數能解鎖新功能的基因突變會先稍微破壞蛋白質摺疊穩定度；實驗證實唯有原本就「過度穩定、留有充裕安全餘裕」的蛋白質才扛得住新突變而不解體。系統如果長期把每項指標壓榨到緊貼崩潰紅線，便再也沒空間孕育任何真正創新。',
      en: 'Most mutations sparking exciting new functions slightly destabilize protein folds first; only proteins banked with extra stability margin absorb those dents without melting. Systems squeezed razor-close to breaking point starve their own capacity to evolve.'
    },
    note: {
      zh: 'Bloom et al., PNAS (2006) 透過數千株細胞色素 P450 實驗定量證實額外穩定度直接拉升演化潛力（evolvability）。',
      en: 'Bloom et al. (2006) proved extra thermodynamic headroom directly multiplies discovery of new enzyme functions.'
    },
    query: 'protein stability promotes evolvability Bloom 2006 PNAS'
  },
  {
    id: 'epigenetic-cancer-elephant-lif',
    title: { zh: '大象除複製抑癌基因外還復活了已報廢的「殭屍基因」殺癌', en: 'Elephant Resurrected Zombie Gene' },
    sci: 'LIF6 · Pseudogene reboot',
    field: { zh: '舊碼重啟', en: 'Archive Reboot' },
    tag: 'evolution',
    body: {
      zh: '先前報廢成為假基因的白血病抑制因子 LIF6 在非洲象祖先脈絡中竟意外重新接通開關，一旦偵測 DNA 受損便立刻炸開粒線體觸發病細胞自殺。留存在垃圾區裡的歷史舊檔案，偶爾會在全新危機場景中奇蹟重組復活救命。',
      en: 'An old retired pseudogene (LIF6) rebooted inside elephant ancestors to act as a ruthless executioner—shattering mitochondria in DNA-damaged cells before tumors form. Mothballed legacy archives occasionally revive as killer patches in fresh crises.'
    },
    note: {
      zh: 'Vazquez et al., Cell Reports (2018) 發現這顆「復活殭屍基因」受大象多重 TP53 直接點火啟用。',
      en: 'Vazquez et al. (2018) revealed elephants weaponized a resurrected pseudogene straight inside tumor defense.'
    },
    query: 'elephant LIF6 zombie gene cancer suppression Vazquez 2018'
  },
  {
    id: 'social-evolution-fair-division',
    title: { zh: '細菌與真菌會主動對「不肯分攤成本者」斷水斷電維護公地', en: 'Microbial Sanctions Stop Shirkers' },
    sci: 'Partner choice & sanctions',
    field: { zh: '獎懲明確', en: 'Targeted Sanctions' },
    tag: 'evolution',
    body: {
      zh: '豆科植物如果遇到只住在根瘤裡狂吸糖分卻偷懶不固氮的根瘤菌，會立刻截斷對「那幾顆劣質根瘤」的氧氣與養分供應讓其餓萎（Kiers et al. 2003）。對個別失職節點精準實施斷供而非懲罰全系統，是維持龐大聯盟清廉的核心紀律。',
      en: 'When rogue Rhizobia bacteria dwell inside soybean nodules stealing sugar while dodging nitrogen fixation, plants selectively throttle oxygen strictly to those shirking rooms. Surgical node-level sanctions keep huge cooperatives honest without shutting the whole plant down.'
    },
    note: {
      zh: 'Kiers et al., Nature (2003) 實驗強制讓部分根瘤處於純氬氣無氮環境，大豆果斷單獨餓縮這批「假固氮」根瘤。',
      en: 'Kiers et al., Nature (2003) flipped nitrogen off inside target nodules, watching soybeans cut off oxygen promptly.'
    },
    query: 'soybean rhizobia sanctions cheating Kiers 2003 Nature'
  },
  {
    id: 'convergent-eyes-independent-times',
    title: { zh: '視覺器官在動物界獨立誕生數十次，證明感測訊號投資回報最高', en: 'Eyes Evolved Over Forty Times' },
    sci: 'Pax6 · Convergent optics',
    field: { zh: '高回報感官', en: 'High-ROI Sensing' },
    tag: 'evolution',
    body: {
      zh: '從昆虫複眼、章魚相機眼到扇貝凹面鏡眼，動物演化史上獨立造出光學器官逾四十次——一旦有辦法提前幾公尺偵測光影，就幾乎瞬間碾壓瞎摸世界。提高對周遭環境的「遠距解析度」永遠是槓桿率最高的核心升級之一。',
      en: 'Image-forming eyes evolved independently dozens of times—compound fly facets, cephalopod cameras, scallop concave mirrors—because seeing threats from afar obliterates blind guesswork. Sharpening remote visibility pays unmatched strategic leverage.'
    },
    note: {
      zh: '更令人著迷的是它們底層卻常重用同一套古老啟動總開關 Pax6 與視蛋白（opsin）光化學分子。',
      en: 'Diverse optical hardware sits atop a shockingly conserved ancient Pax6/opsin starter toolkit.'
    },
    query: 'eye evolution 40 times independent Pax6 opsin Nilsson'
  },
  {
    id: 'convergent-vultures-old-new-world',
    title: { zh: '舊大陸禿鷲與美洲神鷲不同祖卻同走高空滑翔禿頭路線', en: 'Convergent Scavenger Blueprints' },
    sci: 'Accipitridae vs Cathartidae',
    field: { zh: '職業趨同', en: 'Role Convergence' },
    tag: 'evolution',
    body: {
      zh: '歐亞禿鷲是老鷹親戚、美洲火雞禿鷲則與鸛鳥較近，兩者完全不相干卻都演化出光禿少毛頭頸（防屍血污黏）、超強胃酸（殺盡炭疽肉毒桿菌）與無動力高滑翔寬翼。極致嚴苛的工作環境自然會雕刻出跨血緣一致的專業制服。',
      en: 'Old World vultures descend from hawks while New World condors share ancestors with storks—yet both shed messy head feathers, brew battery-strength stomach acid killing anthrax, and hang broad soaring wings aloft. Extreme jobs demand identical uniforms.'
    },
    note: {
      zh: '禿鷲胃酸 pH 值可逼近 1.0，成為自然界最徹底的高危屍體生技無害化處理廠。',
      en: 'Extreme gastric acidity (~pH 1) neutralizes lethal carcass pathogens completely before waste exits.'
    },
    query: 'Old World New World vultures convergent evolution stomach acid'
  },
  {
    id: 'parasite-virulence-transmission-tradeoff',
    title: { zh: '病毒並非越致命越好，讓宿主還走得動才傳得遠', en: 'Virulence–Transmission Balance' },
    sci: 'Anderson & May (1982)',
    field: { zh: '致命折衝', en: 'Spread Optimization' },
    tag: 'evolution',
    body: {
      zh: '透過咳嗽飛沫傳播的病原如果太猛烈瞬間把人放倒床上，反而沒機會傳給下一個；反之透過蚊子或污染水源傳播的病原就算讓宿主徹底癱瘓，依舊能坐等載具送客。破壞力是否自我收斂，取決於系統「是否仰賴宿主繼續活動」。',
      en: 'Airborne pathogens generally temper extreme lethality because bedridden hosts meet fewer newcomers, whereas water- or mosquito-borne microbes stay vicious because vectors haul them onward regardless. Restraint tracks whether killers need their hosts mobile.'
    },
    note: {
      zh: 'Paul Ewald 據此指出改善飲水衛生與蚊帳不僅救命，長期更能逼迫霍亂等病原朝較溫和方向演化；同時學界也提醒不可盲目迷信「病原最後一定會變溫和」。',
      en: 'Caveat: pathogens do not inevitably evolve benign—if transmission fires before symptoms, extreme harm incurs zero penalty.'
    },
    query: 'virulence transmission trade-off hypothesis Anderson May Ewald'
  },
  {
    id: 'evolution-of-pain-nociception',
    title: { zh: '痛覺並非折磨缺陷而是保護脆弱肉身的強優先中斷信號', en: 'Pain as Protective Hardware Interrupt' },
    sci: 'Congenital insensitivity lesson',
    field: { zh: '保護中斷', en: 'Safety Interrupts' },
    tag: 'evolution',
    body: {
      zh: '罕見天生無痛症（CIP）患者看似過著沒有痛苦的美好生活，實則幾乎都在童年就因沒察覺骨折、燙傷或咬破舌頭而累積嚴重感染與殘缺。令人不舒服的負回饋警報系統，其實是維持複雜硬體長期存活不可缺少的最高優先中斷訊號。',
      en: 'People born without pain receptors (CIP) rack up unnoticed fractures, burns, and deep infections rapidly from childhood onward. Uncomfortable alarms serve as indispensable high-priority interrupts halting cumulative damage before failure strikes.'
    },
    note: {
      zh: '相較單純急煞痛覺，真正困擾高階生物的是失去實際保護意義卻持續迴圈空轉的慢性神經痛。',
      en: 'Acute pain safeguards flesh; chronic misfiring alarms mirror jammed sensors stuck buzzing long after fires pass.'
    },
    query: 'congenital insensitivity to pain SCN9A evolutionary protective'
  },
  {
    id: 'evolutionary-medicine-fever-benefit',
    title: { zh: '適度發燒不是機體失靈而是主動調升鍋爐阻礙病菌複製', en: 'Fever as Controlled Defense' },
    sci: 'Kluger · Optimal fever zone',
    field: { zh: '適應反應', en: 'Purposeful Discomfort' },
    tag: 'evolution',
    body: {
      zh: '變溫蜥蜴與金魚感染細菌後竟然會主動爬向高溫陽光處「故意發燒」好拉高存活率；適度升溫能同時減緩部分病菌複製並幫免疫細胞加速反應。排錯時先區分眼前這個異常讀數到底是「損壞症狀」，還是「正在執行的防禦程序」。',
      en: 'Infected lizards crawl purposefully toward hotter rocks to run behavioral fevers, lifting survival sharply—modest heat curbs microbes while accelerating immune crews. Before silencing an alarming spike, check whether it’s damage or active defense.'
    },
    note: {
      zh: '當然過高燒（如超過危險閾值）仍可能損害中樞神經，因此自然體溫調控亦內建頂端安全上限。',
      en: 'Clinical nuance applies: extreme hyperpyrexia damages organs and warrants cooling despite low-fever perks.'
    },
    query: 'behavioral fever lizard infection Kluger evolutionary medicine'
  },
  {
    id: 'evolution-forgetting-memory-prune',
    title: { zh: '適度遺忘不是大腦退化而是定期清掉過期雜訊快取', en: 'Adaptive Forgetting Frees Recall' },
    sci: 'Richards & Frankland (2017)',
    field: { zh: '主動清快取', en: 'Active Cache Pruning' },
    tag: 'evolution',
    body: {
      zh: '記住十年前每頓午餐並不會讓人更聰明，反而讓即時環境判斷淹沒在陳年雜訊裡。神經生物學指出大腦積極透過微膠細胞與記憶抹除程序汰除低用度瑣事，讓有限神經頻寬留給真正攸關當下決策的抽象規律。',
      en: 'Perfect photographic hoarding buries useful patterns under mountains of stale clutter; brains actively purge low-value specifics to keep recall nimble and generalize smoothly across shifting realities. Curated forgetting fuels agility.'
    },
    note: {
      zh: 'Richards & Frankland, Neuron (2017) 系統主張記憶核心目標從非「完美錄影」，而是「最適化未來決策」。',
      en: 'Richards & Frankland (2017): memory exists to guide tomorrow’s choices, not archive raw yesterday.'
    },
    query: 'adaptive forgetting optimal decision making Richards Frankland 2017'
  },
  {
    id: 'convergent-echolocation-oilbird-swift',
    title: { zh: '南美油鴟與金絲燕在漆黑洞穴裡獨立造出可聽音階聲納', en: 'Cave Birds Reinvent Audible Sonar' },
    sci: 'Steatornis · Aerodramus',
    field: { zh: '低規替代', en: 'Low-Tech Sonar' },
    tag: 'evolution',
    body: {
      zh: '蝙蝠靠超音波精準抓飛蛾；棲息深黑洞穴的油鴟與燕窩金絲燕雖然不會發射超音波，卻在人類都聽得見的 2–7 kHz 頻段吐出清脆咔嗒音，足以順利避開鐘乳石岩壁返巢。即使達不到頂尖硬體規格，把低一階方案用透也能解開九成核心難題。',
      en: 'Unlike ultrasonic bats hunting tiny moths, cave-dwelling oilbirds and swiftlets click inside plain human-audible bands—far coarser resolution, yet plenty clear to dodge rocky walls in pitch dark. Good-enough specs solve core hurdles cleanly.'
    },
    note: {
      zh: '金絲燕甚至曾被部分實驗證實其咔嗒聲雙脈衝間隔可區分狹窄洞道寬度。',
      en: 'Lower-frequency pings sacrifice tiny bug imaging yet require zero specialized high-frequency ears.'
    },
    query: 'oilbird swiftlet audible echolocation cave navigation'
  },
  {
    id: 'coevolution-mutual-diversity-escape',
    title: { zh: '越強的寄生壓力越逼使多數宿主群落維持極高「個體差異性」', en: 'Immune Polymorphism Race (MHC)' },
    sci: 'Major histocompatibility complex',
    field: { zh: '異質防火牆', en: 'Polymorphic Shields' },
    tag: 'evolution',
    body: {
      zh: '人類與脊椎動物免疫系統裡的 MHC 基因群是全基因組多樣性最高的一區：讓每個人體內的抗原展示窗口各不相同，保證沒有任何單一變種瘟疫能用同一組偷渡密碼放倒全人類。統一規格利於生產，但核心安全層永遠需要最大化的異質亂數。',
      en: 'MHC immune genes stand among the most wildly diverse regions in vertebrate DNA—ensuring every neighbor exposes slightly different viral clues so no single plague sweeps everyone identically. Standardize plumbing, randomize security locks.'
    },
    note: {
      zh: '許多脊椎動物甚至被觀察到傾向選擇 MHC 差異較大的伴侶（如氣味偏好研究），替下一代湊出更寬防毒網。',
      en: 'Diverse immune profiles across populations act as natural circuit breakers halting pandemic sweeps.'
    },
    query: 'MHC gene polymorphism balancing selection pathogen diversity'
  },
  {
    id: 'evolution-cooperative-domestication-dog',
    title: { zh: '浪犬藉吃人類垃圾堆溫馴化並演化出專對人眨眼的「小狗眼神」', en: 'Dogs Evolved Eyebrow Empathy' },
    sci: 'Canis familiaris · AU101 muscle',
    field: { zh: '介面親和', en: 'Social Interface' },
    tag: 'evolution',
    body: {
      zh: '比較狼與家犬臉部解剖發現，犬類演化出一塊狼幾乎沒有的「內眉上提肌」（AU101），專門做出像人類嬰兒般無辜惹憐的揚眉眼神瞬間拉近信任距離。與更龐大生態主體共生時，優化高共鳴微介面往往勝過拚硬體實力。',
      en: 'Domestic dogs evolved an inner-eyebrow lifting muscle almost absent in wolves, letting them spark infant-like expressions that hijack human caregiving reflexes instantly. Sharpening empathic interfaces beats competing on raw muscle.'
    },
    note: {
      zh: 'Kaminski et al., PNAS (2019) 解剖對比確認這項由一兩萬年共同生活精準雕刻的微肌肉適應。',
      en: 'Kaminski et al., PNAS (2019) linked the tiny eyebrow muscle straight to human adoption bias.'
    },
    query: 'dog eyebrow muscle wolf domestication Kaminski 2019 PNAS'
  },
  {
    id: 'evolutionary-trap-turtle-plastic',
    title: { zh: '當假訊號比真訊號更鮮豔亮麗便會誘發致命「演化陷阱」', en: 'Supernormal Stimuli & Traps' },
    sci: 'Tinbergen (1951) · Plastic/glass',
    field: { zh: '假指標陷阱', en: 'Supernormal Traps' },
    tag: 'evolution',
    body: {
      zh: '澳洲寶石甲蟲雄蟲看到棕褐色反光啤酒瓶誤當成「史上最巨型光亮雌蟲」拚命交配直到曬乾斃命；海龜把半透明塑膠袋當成嫩滑水母誤吞喪命。當外界出現比自然更誇張耀眼的超常刺激，依舊沿用舊規則的系統便會直接衝進陷阱。',
      en: 'Australian jewel beetles mate hopelessly with glossy brown beer bottles mistaken for giant gleaming females, while turtles swallow glowing plastic bags resembling jellyfish. Supernormal fake cues hijack once-reliable heuristics fatally.'
    },
    note: {
      zh: '行為學大師 Tinbergen 稱此為「超常刺激」（supernormal stimulus）—亦貼切映照現代人類演算法與高糖加工飲食的成癮弱點。',
      en: 'Exact biological twin of hyper-palatable junk food and endless notification feeds exploiting old appetites.'
    },
    query: 'supernormal stimulus jewel beetle beer bottle plastic Tinbergen'
  },
  {
    id: 'darwin-red-queen-ecological-ghost',
    title: { zh: '適應的終點從不是絕對完美，而是剛剛好比隔壁對手快半拍', en: 'Relative Fitness Beats Perfection' },
    sci: 'Competitive shifting bar',
    field: { zh: '相對優勢', en: 'Relative Bar' },
    tag: 'evolution',
    body: {
      zh: '羚羊不需要跑出物理極限音速，牠只需跑得比同群最慢那幾隻快半步即可逃離獵豹；演化評分的從不是孤立絕對成績單，而是當下同場競爭者之間的相對落差。別拿虛幻滿分拖延上市，先建立比對手韌性更高半階的穩定差距。',
      en: 'An antelope never has to outrun physics or match light speed—merely outpace the slowest neighbor when cheetahs lunge. Evolution grades on a dynamic relative curve, never an isolated abstract textbook perfection score.'
    },
    note: {
      zh: '這也說明為何在缺乏外來壓力時「足夠好用」的舊設計往往得以延續千萬年直到對手突然改版。',
      en: 'Good-enough incumbents persist until a faster rival quietly shifts the local curve upward.'
    },
    query: 'relative fitness natural selection local optimum competition'
  },
  {
    id: 'domestication-plant-non-shatter',
    title: { zh: '水稻與小麥單一落粒基因突變，讓野生撒種習慣瞬間翻轉成農業基礎', en: 'Single-Gene Shatter Switch in Crops' },
    sci: 'Sh4 / Brittle rachis locus',
    field: { zh: '槓桿單點', en: 'Keystone Mutation' },
    tag: 'evolution',
    body: {
      zh: '野生麥穗一熟就自動炸開灑向泥地播種，令採集者頭痛不已；早期農民無意間只選育了「成熟後不脫落」的極少數突變單株，竟撬動整場一萬年前的農業文明革命。高度複雜的行為轉型，偶爾只卡在一個微小的開關基因或流程關鍵點上。',
      en: 'Wild grasses scatter ripe seeds automatically across dirt; early farmers picked rare single-gene mutants that held grains quietly on stalks until threshed—igniting agriculture worldwide. Occasionally one tiny hinge flip transforms an entire industry.'
    },
    note: {
      zh: 'Doebley, Gaut & Smith, Cell (2006) 系統歸納跨小麥、水稻與玉米馴化歷程中令人驚嘆的少數「主控基因」平行演變。',
      en: 'Similar tiny genetic switches drove parallel domestication across wheat, rice, barley, and maize.'
    },
    query: 'crop domestication non-shattering gene Doebley 2006 Cell'
  },

  // === Resilience & Repair (expanded) (+110) ===
  {
    id: 'deinococcus-radiodurans-dna-puzzle',
    title: { zh: '耐輻射奇球菌備份四套基因組秒速拼回碎碼', en: 'Radiodurans Redundant DNA Repair' },
    sci: 'Deinococcus radiodurans',
    field: { zh: '極端容錯', en: 'Radiation Repair' },
    tag: 'resilience',
    body: {
      zh: '能承受人類致死劑量上千倍的伽瑪射線，奇球菌並非擋得住輻射——它的 DNA 同樣會被炸成數百段——而是隨時保留四至十份完整基因組拷貝並用錳離子保護修復蛋白，數小時內精準拼回原貌。與其幻想永不出錯，不如備妥多副本與未損毀的自動重組機。',
      en: 'Surviving thousands of times lethal radiation doses, Deinococcus does not block blasts—its genome shatters into fragments, then stitches itself spotless within hours using 4–10 spare genome copies and manganese-shielded repair enzymes. Backup copies plus protected restorers beat brittle shields.'
    },
    note: {
      zh: 'Zahradka et al., Nature (2006) 完整解碼其「延長合成依賴股退火」（ESDSA）重組修復步驟。',
      en: 'Zahradka et al. (2006) tracked error-free reassembly across hundreds of double-strand breaks.'
    },
    query: 'Deinococcus radiodurans DNA repair multiple genome copies manganese'
  },
  {
    id: 'axolotl-scarless-limb-regeneration',
    title: { zh: '蠑螈斷肢先組軟骨鷹架無疤原樣重建', en: 'Axolotl Scarless Limb Rebuild' },
    sci: 'Ambystoma · Blastema',
    field: { zh: '無疤再生', en: 'Blastema Regeneration' },
    tag: 'resilience',
    body: {
      zh: '人類受傷急著拉起纖維疤痕堵血卻喪失原本機能；墨西哥蠑螈斷肢後讓傷口邊緣細胞退回未分化狀態組成「再生芽基」，按既有位置記憶重新長出骨骼、血管、肌肉與神經。急診先止血，但真正復原要靠保留原始空間座標記憶。',
      en: 'Human wounds rush out stiff scar patches that seal holes yet cripple function; axolotls roll stump cells backward into a regenerative blastema holding positional maps, rebuilding full bones, nerves, and digits cleanly. Retain spatial blueprints to rebuild instead of merely patching.'
    },
    note: {
      zh: '巨噬細胞在早期若遭移除，蠑螈也會失去再生能力並改長人類式疤痕（Godwin et al., PNAS 2013）。',
      en: 'Godwin et al. (2013) showed macrophages actively orchestrate scar-free regeneration cues.'
    },
    query: 'axolotl limb regeneration blastema positional memory macrophages'
  },
  {
    id: 'turritopsis-reverse-lifecycle',
    title: { zh: '燈塔水母重傷老去能「倒帶回幼年」重新啟動', en: 'Immortal Jellyfish Reverse Reboot' },
    sci: 'Turritopsis dohrnii',
    field: { zh: '狀態回滾', en: 'Lifecycle Rollback' },
    tag: 'resilience',
    body: {
      zh: '面臨飢餓、溫度劇變或物理傷殘時，成年的燈塔水母不硬撐等死，反而將已分化成體細胞轉分化退回幼年水螅體階段，等危險過後再重新發育上線。若系統處在死胡同卻仍完好無損，保留一鍵安全回滾出廠狀態能大幅延壽。',
      en: 'Hit by injury, starvation, or shock, adult Turritopsis jellyfish revert differentiated tissues straight back into tiny youthful polyps, restarting life once conditions recover. Clean rollback escapes fatal dead ends completely.'
    },
    note: {
      zh: '科學家稱此現象為「轉分化」（transdifferentiation）；當然牠在海洋裡仍會被掠食者吃掉或病死，並非真正不會死。',
      en: 'Still vulnerable to fish and disease—biologically immortal describes cellular reset capacity, not invincibility.'
    },
    query: 'Turritopsis dohrnii transdifferentiation reverse lifecycle jellyfish'
  },
  {
    id: 'resurrection-plant-glass-leaves',
    title: { zh: '卷柏與復活草流失九成五水分仍以糖漿態活十年', en: 'Resurrection Plant Dry Vitrification' },
    sci: 'Selaginella · Trehalose glass',
    field: { zh: '耐旱鎖態', en: 'Vitrified Dormancy' },
    tag: 'resilience',
    body: {
      zh: '極端沙漠的卷柏科植物脫水捲成一團枯褐球體、失去 95% 以上水分仍未死亡，秘密在於把細胞液濃縮成極高黏滯「海藻糖玻璃態」鎖死蛋白質結構不崩塌，遇雨一天即展開翠綠。當環境停擺不可避免，把易碎元件固定進堅硬惰性狀態最安全。',
      en: 'Desert resurrection plants curl brown and shed >95% of water, packing membranes inside glassy sugar matrices that freeze delicate proteins upright without snapping until rain rehydrates them green inside hours. Lock active state cleanly into inert glass during droughts.'
    },
    note: {
      zh: '與水熊蟲的玻璃態蛋白質（TDPs）屬跨植物與動物界異曲同工的分子穩定解方。',
      en: 'Mirrors tardigrade glassy survival chemistry using sucrose/trehalose sugar lattices.'
    },
    query: 'resurrection plant Selaginella vitrification trehalose desiccation'
  },
  {
    id: 'bdelloid-rotifer-horizontal-repair',
    title: { zh: '蛭形輪蟲乾旱脫水修復時順手吸收環境外來基因', en: 'Rotifer Drought Repair & DNA Theft' },
    sci: 'Bdelloidea · Cryptobiosis',
    field: { zh: '修復借碼', en: 'Repair + Import' },
    tag: 'resilience',
    body: {
      zh: '顯微蛭形輪蟲無須有性生殖卻生存數千萬年，每次乾旱使 DNA 斷裂復水修補時，都會讓外圍細胞膜短暫敞開，順道吸納周邊細菌與真菌的優良片段補缺抗病。把每次故障復原窗期變成小心挑選外援補丁的契機。',
      en: 'Microscopic bdelloid rotifers survived millions of years without sex: every drought cracks cell walls and genomes alike, letting rehydrating survivors patch gaps with borrowed fungal and bacterial stress genes. Recovery windows invite careful external upgrades.'
    },
    note: {
      zh: 'Gladyshev et al., Science (2008) 揭露蛭形輪蟲是動物界已知外來基因佔比極高（近一成表達基因）的奇蹟案例。',
      en: 'Nowell et al. confirmed massive horizontal transfers supplying fresh antifungal and stress defenses.'
    },
    query: 'bdelloid rotifer horizontal gene transfer desiccation DNA repair'
  },
  {
    id: 'sea-cucumber-evisceration-reset',
    title: { zh: '海參遇險吐出整副內臟換命再花數週重新長齊', en: 'Sea Cucumber Sacrificial Evisceration' },
    sci: 'Holothuroidea · Autotomy',
    field: { zh: '棄重換生', en: 'Sacrificial Shed' },
    tag: 'resilience',
    body: {
      zh: '遇見強大掠食者或毒水時，海參會果斷切斷肌肉把黏稠內臟甚至呼吸樹整個噴出分散敵人注意，趁空逃脫後再用幾週時間從體壁幹細胞重新長出全新器官。寧可忍痛拋掉次要可重建資產，也決不讓主體被一把拽住全滅。',
      en: 'Cornered by predators or fouled mud, sea cucumbers eject sticky guts as decoys and crawl safely away—regrowing brand-new digestive and breathing tracts inside weeks. Jettisoning rebuildable gear preserves the irreplaceable core chassis.'
    },
    note: {
      zh: '相較壁虎斷尾，海參的「自割棄臟」把模組化可替換防線直接推向內部器官級別。',
      en: 'Extreme vertebrate-rivaling visceral regeneration powered by flexible body-wall progenitor pools.'
    },
    query: 'sea cucumber evisceration regeneration decoy defense'
  },
  {
    id: 'shark-tooth-conveyor-redundancy',
    title: { zh: '鯊魚排隊備份數排牙齒掉一顆立刻前推補位', en: 'Shark Tooth Conveyor Backup' },
    sci: 'Polyphyodonty · Infinite swap',
    field: { zh: '熱備替換', en: 'Hot-Swap Spares' },
    tag: 'resilience',
    body: {
      zh: '人類恆牙壞一顆便少一顆，一生得小心呵護；大白鯊口中排著五到七排待命牙齒如子彈鏈般持續向前滑動替換，前線一崩裂幾天內便有嶄新鋒利備胎頂上，一生汰換高達數萬顆。高磨耗前線零件不應追求永不損毀，而應做成低價熱插拔耗材。',
      en: 'Instead of coddling one fragile lifelong set of teeth, sharks line up conveyor belts of waiting blades moving smoothly forward so chipped teeth swap out within days—tens of thousands over a lifetime. Make high-wear blades cheap hot-swap consumables.'
    },
    note: {
      zh: '鯊魚口腔上皮幹細胞終生保有再生牙蕾基因開關（SOX2），正是人類成年後關閉的關鍵遺產。',
      en: 'Sharks keep dental stem-cell ribbons active permanently rather than silencing them after childhood.'
    },
    query: 'shark tooth conveyor belt regeneration polyphyodonty SOX2'
  },
  {
    id: 'starfish-arm-regeneration-disc',
    title: { zh: '海星只要保住中央圓盤就能從殘骸重塑五臂', en: 'Starfish Central-Disc Recovery' },
    sci: 'Linckia · Modular disc',
    field: { zh: '核心錨點', en: 'Core Preservation' },
    tag: 'resilience',
    body: {
      zh: '大部分海星斷掉四條腕足依舊能活，只要最核心的「中央口環神經盤」完好，就能憑體內儲備重新萌發新腕；彗星海星甚至能靠單條帶一點邊緣的斷臂整隻複製重生。保護好極小關鍵種子核心，再大的外圍創傷都能慢慢長回。',
      en: 'Many sea stars bounce back cleanly from losing four arms provided their compact central disc stays intact; Linckia species even sprout whole bodies from one severed tip. Guard a tiny vital seed kernel and wide limbs remain recoverable.'
    },
    note: {
      zh: '早期捕撈漁民痛恨海星吃牡蠣而把它剁半丟回海裡，結果反而不小心幫海星完成了人工分裂增殖。',
      en: 'Angry fishermen once chopped oyster-eating stars in half and tossed them back—accidentally doubling them.'
    },
    query: 'starfish regeneration central disc Linckia fragmentation'
  },
  {
    id: 'lungfish-mud-cocoon-drought',
    title: { zh: '非洲肺魚在乾河床掘繭休眠長達四五年等雨季', en: 'Lungfish Dry-Mud Cocoon Vault' },
    sci: 'Protopterus · Mucus cocoon',
    field: { zh: '封存休眠', en: 'Long-Term Vault' },
    tag: 'resilience',
    body: {
      zh: '河水乾涸前肺魚鑽入泥底分泌黏液裹成只留一顆小氣孔的密封乾繭，靠簡易肺呼吸並把代謝率壓低至平時百分之一，就這樣安靜躺在地底等上四年直至大雨來臨破繭而出。長週期寒冬來臨時，縮小消耗並封口保命遠勝瞎撞耗盡存糧。',
      en: 'Before rivers bake solid, African lungfish dig down inside hardened mucus cocoons pierced by one tiny breathing straw, slashing metabolism drastically for up to four dry years until storms unlock them. Seal tight and wait out deep freezes cleanly.'
    },
    note: {
      zh: '休眠期間肺魚還會把氨氣轉化成毒性低得多的尿素安全暫存體內直到復水才一次排清。',
      en: 'Switching nitrogen waste from toxic ammonia to milder urea avoids self-poisoning during multi-year sleep.'
    },
    query: 'African lungfish estivation mucus cocoon drought metabolism'
  },
  {
    id: 'bristlecone-pine-partial-dieback',
    title: { zh: '千年狐尾松刻意讓九成樹幹枯死只養活一條生脈', en: 'Bristlecone Strip-Bark Survival' },
    sci: 'Pinus longaeva · Strip bark',
    field: { zh: '降規求活', en: 'Graceful Shedding' },
    tag: 'resilience',
    body: {
      zh: '海拔三千多公尺強風乾旱的美國白山上，近五千歲狐尾松多數看起來像枯骨，實則主動切斷對受損側樹枝的水分供應，把僅剩養分全集中在背風側一條狹窄活樹皮上熬過千年嚴冬。資源跌破底線時，果斷瘦身保住最小活脈就能熬過極端紀元。',
      en: 'High on windswept peaks, 4,800-year-old bristlecone pines survive by sacrificing up to 90% of their trunk to dead dry wood, funneling scarce water strictly up one sheltered strip of living bark. Graceful shedding beats spreading misery across the whole frame.'
    },
    note: {
      zh: '同時極端慢生導致木材異常緻密高脂，連真菌與蛀蟲都難以啃食，成為活著的千年木雕化石。',
      en: 'Dense resin-packed wood resists rot and beetles for centuries even after portions die back.'
    },
    query: 'bristlecone pine strip bark longevity Pinus longaeva'
  },
  {
    id: 'eucalyptus-epicormic-bud-bank',
    title: { zh: '桉樹把備份發芽點深藏厚樹皮下，大火一過立刻重抽綠葉', en: 'Eucalypt Hidden Epicormic Buds' },
    sci: 'Eucalyptus · Sub-bark backups',
    field: { zh: '離線備份', en: 'Buried Backups' },
    tag: 'resilience',
    body: {
      zh: '一般森林遇見樹冠烈火焚毀往往直接滅頂；澳洲尤加利樹卻把數千顆受壓抑休眠的「不定芽」深埋在隔熱樹皮與木質部深處，葉冠一旦全燒光反而解除抑制激素，幾週內就從焦黑樹幹直接炸出新葉。核心備份必須放在主戰場隔熱層後面。',
      en: 'Crown fires kill ordinary trees outright, yet eucalypts tuck thousands of dormant epicormic buds deep beneath thick insulating bark; losing charred leaves lifts chemical suppression so trunks explode green within weeks. Stash cold backups behind fireproof walls.'
    },
    note: {
      zh: 'Burrows (2002) 解開這類桉樹特異的「芽帶」（bud strands）如何跟著樹幹長粗同步向外延伸卻不露於火線前。',
      en: 'Burrows (2002) mapped radial bud strands stretching continuously behind protective cambium layers.'
    },
    query: 'eucalyptus epicormic buds bark fire recovery Burrows 2002'
  },
  {
    id: 'redwood-lignotuber-burl-backup',
    title: { zh: '紅杉與灌木把地下再生節瘤藏進土層防火防鋸', en: 'Subterranean Lignotuber Vaults' },
    sci: 'Burls · Underground root crowns',
    field: { zh: '地底備援', en: 'Root-Vault Restart' },
    tag: 'resilience',
    body: {
      zh: '加州海岸紅杉與地中海灌木常在土表以下長滿腫大木質再生瘤（lignotuber），內含巨量澱粉與芽點；無論上方樹幹是被山火焚毀還是強風折斷，地下保險庫都能在幾個月內湧出整圈新芽重啟大樹生命。地表越狂暴，重啟鍵越要埋進安穩地底。',
      en: 'Coast redwoods and chaparral shrubs bank starch and spare shoot buds inside underground lignotuber burls: whenever blazes or gales topple trunks, fresh rings surge right back from buried vaults. Anchor restart buttons safely below surface hazards.'
    },
    note: {
      zh: '部分地中海與澳洲灌木（mallee eucalypts）的單一地下木瘤甚至已重複萌發延續逾千年歷史。',
      en: 'Single mallee root crowns can cycle through dozens of wildfires across more than a millennium.'
    },
    query: 'lignotuber burl fire resprouting coast redwood chaparral'
  },
  {
    id: 'plant-abscission-layer-clean-drop',
    title: { zh: '缺水時植物在葉柄預設乾淨切線「無傷斷捨」保主幹', en: 'Plant Abscission Fuse Line' },
    sci: 'Abscission zone · Seal first',
    field: { zh: '預埋斷線', en: 'Clean Ejection' },
    tag: 'resilience',
    body: {
      zh: '嚴重乾旱或寒霜逼近前，植物不任由葉片硬生生撕裂留下大傷口引來黴菌，而是在葉柄底部預設「離層帶」：先築好一層防水軟木封口再主動溶斷接合面讓葉子輕飄掉落。事先設計乾淨的卸載介面，才能把局部撤退的風險降到零。',
      en: 'Before frost or severe drought strikes, deciduous plants activate a pre-scored abscission zone at each leaf base—laying a protective cork seal first before gently dissolving the seam cleanly. Pre-engineered ejection joints prevent messy fatal tears.'
    },
    note: {
      zh: '與飛機緊急拋油閥及壁虎尾巴預設骨折面同源，皆屬「先封邊、再斷開」的安全熔斷哲學。',
      en: 'Follows the universal rule of graceful degradation: seal internal circuits first, then drop the limb.'
    },
    query: 'plant leaf abscission zone cork seal hormone auxin ethylene'
  },
  {
    id: 'ant-amputation-lifesaving-surgery',
    title: { zh: '木蟻會為受傷同伴執行「截肢手術」或舔傷抗菌救活九成', en: 'Ant Selective Amputation Triage' },
    sci: 'Camponotus floridanus · Triage',
    field: { zh: '分級處置', en: 'Surgical Triage' },
    tag: 'resilience',
    body: {
      zh: '2024 年研究震驚學界：佛羅里達木蟻見同伴大腿（股節）受傷易引發致命感染時，會果斷啃咬「截肢」保命讓存活率從不到四成躍升至九成以上；若傷在離軀幹遠且血流較快的小腿（脛節），反而不切改為細心舔拭殺菌。先看感染風險路徑再決定止血法，不搞一刀切。',
      en: 'Florida carpenter ants perform selective field surgery: they cleanly amputate thigh wounds (where slow lymph lets germs linger) to lift survival above 90%, yet nurse lower-leg scrapes gently without cutting when amputation arrives too late. Match intervention tightly to anatomy and timing.'
    },
    note: {
      zh: 'Frank et al., Current Biology (2024) 證實木蟻是除人類外極少數能依傷口位置差異決定截肢與否的非人動物。',
      en: 'Frank et al., Current Biology (2024) verified injury-location-specific surgical triage in ants.'
    },
    query: 'Florida carpenter ant amputation surgery Frank 2024 Current Biology'
  },
  {
    id: 'horse-shoe-crab-lal-blood-clot',
    title: { zh: '鱟的藍色血液遇見極微內毒素便瞬間凝膠封鎖傷口', en: 'Horseshoe Crab Endotoxin Gel Lock' },
    sci: 'Limulus amebocyte lysate (LAL)',
    field: { zh: '極敏隔離', en: 'Instant Containment' },
    tag: 'resilience',
    body: {
      zh: '沒有適應性抗體系統的古老馬蹄蟹，靠血液變形細胞偵測革蘭氏陰性菌微克級內毒素，瞬間啟動蛋白質瀑布凝結成膠凍將細菌連同破口一併封死。與其花數週辨識病原身分，超高速物理封場能先把擴散風險壓在原點。',
      en: 'Lacking modern antibody armies, horseshoe crabs flood breaches with ultra-sensitive blood cells that snap into solid gel around minuscule traces of bacterial toxin—trapping germs instantly in place. Fast dumb quarantine beats slow clever diagnosis during leaks.'
    },
    note: {
      zh: '現代疫苗與靜脈注射醫材的無菌檢驗（LAL 試驗）數十年來即仰賴此靈敏反應，如今也已積極推進重組合成替代法以保育野生鱟群。',
      en: 'Synthetic recombinant Factor C tests are steadily replacing wild crab harvesting for vaccine safety checks.'
    },
    query: 'horseshoe crab LAL endotoxin clotting recombinant factor C'
  },
  {
    id: 'human-hemostasis-clot-cascade',
    title: { zh: '血液凝血採用多道「放大瀑布＋對抗溶解」防誤爆', en: 'Coagulation Cascade & Fibrinolysis' },
    sci: 'Platelets · Thrombin · Plasmin',
    field: { zh: '雙向制衡', en: 'Safe Amplification' },
    tag: 'resilience',
    body: {
      zh: '小血管一破必須秒速放大百萬倍訊號結成血塊止血，但若放大失控就會把全身血管塞爆；因此凝血瀑布旁立刻配了蛋白 C 與胞漿素反向消融多餘血栓。任何高倍數正回饋緊急救火系統，出廠都必須綁死一條同步監控的煞車閥。',
      en: 'Pinpoint bleeds demand explosive clotting amplification within seconds, yet unchecked clots trigger lethal strokes—so anticoagulant brakes and plasmin dissolvers run continuously beside the trigger. Pair every high-gain amplifier with an opposing damper.'
    },
    note: {
      zh: '單一凝血因子缺損即釀成血友病，反向抑制劑失靈則誘發深層靜脈栓塞，足見雙向平衡多麼精準。',
      en: 'Both under-clotting and runaway thrombosis arise when either arm slips slightly off threshold.'
    },
    query: 'blood coagulation cascade fibrinolysis negative feedback plasmin'
  },
  {
    id: 'fever-iron-withholding-nutrition',
    title: { zh: '發炎時身體主動把鐵質藏進肝臟「餓死」入侵細菌', en: 'Nutritional Immunity Iron Lock' },
    sci: 'Hepcidin · Ferritin sequestration',
    field: { zh: '斷糧防禦', en: 'Supply Denial' },
    tag: 'resilience',
    body: {
      zh: '幾乎所有致病細菌複製都需要游離鐵離子；一旦偵測感染，人體肝臟立刻分泌鐵調素把血流裡的鐵全部回收鎖進細胞倉庫，寧可暫時冒輕微貧血風險也不讓敵人拿來擴軍。與其耗血力硬拚，先切斷關鍵資源供應鏈往往更省兵力。',
      en: 'Invading bacteria crave free blood iron to divide, so infected hosts release hepcidin to slam iron stores shut behind ferritin vaults—tolerating brief scarcity to starve multiplying foes. Cut an enemy’s fuel line before spending heavy ammo.'
    },
    note: {
      zh: '此「營養免疫」（nutritional immunity）同樣適用於螯合鋅離子與錳離子來扼殺黴菌與細菌生長。',
      en: 'Calprotectin similarly locks away zinc and manganese inside inflamed tissues to choke microbes.'
    },
    query: 'nutritional immunity iron sequestration hepcidin bacterial infection'
  },
  {
    id: 'crispr-phage-anti-crispr-dance',
    title: { zh: '病毒亦演化反制剪刀逼出防禦層絕不能單一依賴', en: 'Defense-in-Depth Microbial Shields' },
    sci: 'RM · CRISPR · Abi · Thoeris',
    field: { zh: '多層縱深', en: 'Layered Defense' },
    tag: 'resilience',
    body: {
      zh: '研究顯示單一細菌往往同時配備「限制酶＋CRISPR＋自殺中止系統」等多套正交防毒機制，因為任何單一防火牆都會被噬菌體的反制蛋白破解。真正的安全性從不存在萬能銀彈，而在堆疊失效模式互不重疊的多層防線。',
      en: 'Single bacteria stack unrelated anti-phage layers—restriction enzymes, CRISPR archives, and abortive suicide switches—because viruses rapidly crack isolated shields. Stack orthogonal defenses so one exploit never compromises the whole cell.'
    },
    note: {
      zh: 'Sorek 等研究團隊近年在海洋與土壤細菌中挖掘出逾百種全新「抗噬菌體防禦島」基因家族。',
      en: 'Doron et al., Science (2018) revealed bustling microbial defense islands housing dozens of modular tools.'
    },
    query: 'bacterial defense island multiple phage shields CRISPR Doron 2018'
  },
  {
    id: 'mammal-liver-regeneration-hyperplasia',
    title: { zh: '肝臟切掉七成竟然能在數週內靠代償增生補回原重', en: 'Liver Functional-Mass Recovery' },
    sci: 'Hepatocyte compensatory growth',
    field: { zh: '彈性擴容', en: 'Capacity Recovery' },
    tag: 'resilience',
    body: {
      zh: '哺乳類大多數內臟受損都不可逆，唯獨身為化學解毒核心的肝臟即使切除七成，剩餘肝細胞會立刻暫停休眠並同步分裂至回復原本所需重量即自動叫停（依人體體型比例鎖定）。掌握「總需求目標值」才能在縮減後自動回彈又不致瘋長成腫瘤。',
      en: 'Unique among human organs, livers stripped of 70% mass wake dormant cells together to multiply cleanly back to body-matched capacity before halting on cue. Knowing the right target setpoint lets systems bounce back without spiraling out of bounds.'
    },
    note: {
      zh: '這種精準「肝重／體重比例剎車」（hepatostat）若在移植時將小肝植入大體型患者，它也會自行成長至合身尺寸。',
      en: 'Transplanted liver lobes automatically scale up or down to match the recipient’s metabolic size.'
    },
    query: 'liver regeneration hepatostat 70 percent compensatory hyperplasia'
  },
  {
    id: 'immune-tolerance-regulatory-t',
    title: { zh: '免疫系統花大量資源養「煞車細胞」避免錯殺自己與有益菌', en: 'Regulatory T-Cell Peacekeepers' },
    sci: 'FOXP3 · Treg tolerance',
    field: { zh: '抑制誤殺', en: 'Anti-Autoimmunity' },
    tag: 'resilience',
    body: {
      zh: '攻擊力極強的免疫 T 細胞若沒有制衡，幾天內就能把人體自己組織與腸道益菌咬爛；因此免疫系統專設 FOXP3 調控 T 細胞（Treg）四處按住誤擊與過度發炎。強大清除系統的真正成熟度，取決於精準煞車而非盲目火力。',
      en: 'Aggressive immune cells would shred healthy organs and gut allies without FOXP3 regulatory T-cells patrolling nonstop to calm false alarms and autoimmune flare-ups. Mature defense networks invest just as deeply in brakes as weapons.'
    },
    note: {
      zh: 'Sakaguchi 等人發現與確立 Treg 外周免疫耐受機制（亦獲高度醫學肯定），揭開過敏與自體免疫失衡的核心鎖鑰。',
      en: 'Loss of FOXP3 peacekeepers triggers lethal multi-organ autoimmunity despite intact pathogen fighters.'
    },
    query: 'regulatory T cell FOXP3 immune tolerance Sakaguchi autoimmunity'
  },
  {
    id: 'coral-assisted-migration-acclimation',
    title: { zh: '熱帶魚類與珊瑚靠漂流幼體逐步往兩極移動避開過熱老家', en: 'Poleward Range Shifts Under Heat' },
    sci: 'Marine isotherm tracking',
    field: { zh: '空間遷移', en: 'Dynamic Relocation' },
    tag: 'resilience',
    body: {
      zh: '面對緩慢升溫，不靠單點硬扛，許多海洋魚群、昆蟲與樹種會藉幼苗與遷徙者往更涼爽的高緯度與高海拔逐步搬遷追蹤適溫帶。把物種命運壓在「能動態跟隨適合邊界移動」而非死守過期座標上。',
      en: 'Rather than trying to endure blistering legacy climates in place, countless fish, trees, and butterflies track cool isotherms steadily poleward or upslope generation by generation. Stay loyal to viable conditions, not obsolete addresses.'
    },
    note: {
      zh: '但若遭遇城市開發、公路切斷或孤島海洋阻隔，許多陸生慢速移動物種便可能被困死在過熱邊界裡。',
      en: 'Habitat fragmentation acts as a wall blocking natural range-shift escape valves during fast warming.'
    },
    query: 'species range shift climate isotherm tracking elevation poleward'
  },
  {
    id: 'arctic-char-landlocked-dwarf',
    title: { zh: '資源驟降的封閉湖泊中魚類縮減體型壓低個體生存門檻', en: 'Stunted Dwarf Morph Survival' },
    sci: 'Salvelinus alpinus · Plasticity',
    field: { zh: '降規存活', en: 'Downscaling Grit' },
    tag: 'resilience',
    body: {
      zh: '被困在高海拔寒冷貧瘠冰河湖裡的北極紅點鮭，不執著於長出海洋同類那般巨大體格，而自動切換為僅十幾公分的微型繁殖形態熬過漫長寒冬。當市場池子縮小，縮小單機尺寸才能壓低損益兩平線長久活著。',
      en: 'Trapped inside tiny nutrient-poor alpine ponds, arctic char skip giant ocean sizing to mature as nimble pocket-sized adults on meager plankton. Shrinking unit overhead lowers breakeven thresholds during lean eras.'
    },
    note: {
      zh: '一旦重新放回食物充沛的開闊水域，相同基因庫後代又能迅速回復大型形態，展現強大表型彈性。',
      en: 'Identical genotypes rebound rapidly to full oceanic stature once food volume expands again.'
    },
    query: 'arctic char dwarf morph phenotypic plasticity resource limitation'
  },
  {
    id: 'mammal-lung-surfactant-collapse',
    title: { zh: '肺泡內壁表面活性劑把微小泡囊拉回穩定不致互吞崩塌', en: 'Lung Surfactant Bubble Physics' },
    sci: 'Laplace law · P = 2γ/r',
    field: { zh: '壓差均衡', en: 'Laplace Stabilization' },
    tag: 'resilience',
    body: {
      zh: '依拉普拉斯定律，小氣泡內部氣壓比大氣泡高，理應互相推擠讓所有小肺泡全部塌進大肺泡窒息；人體特別分泌會隨壓縮自動降低張力的「表面活性劑」，把大小肺泡穩穩護住同步開合。異質尺寸並聯系統常需非線性緩衝膜來壓平馬太效應。',
      en: 'By Laplace’s law, tiny alveoli should deflate straight into bigger neighbors under higher pressure; pulmonary surfactant drops surface tension strictly as sacs shrink, keeping tiny and wide sacs inflated together. Non-linear cushions restrain runaway winner-take-all collapse.'
    },
    note: {
      zh: '早產兒因尚缺足夠肺泡表面活性劑常患新生兒呼吸窘迫症候群，現代醫療補入天然或合成介面活性劑即可奇蹟救活。',
      en: 'Replacing missing surfactant saves premature infants from fatal alveolar collapse worldwide.'
    },
    query: 'pulmonary surfactant Laplace law alveoli stability premature'
  },
  {
    id: 'bird-crop-buffer-feast-famine',
    title: { zh: '鳥類食道「嗉囊」與駱駝胃袋充當分離進食與消化的暫存佇列', en: 'Crop & Rumen Input Queues' },
    sci: 'Buffering burst intake',
    field: { zh: '輸入佇列', en: 'Ingestion Queues' },
    tag: 'resilience',
    body: {
      zh: '在開闊地暴露易遭偷襲的小鳥快速啄滿整袋穀子塞進「嗉囊」就立刻飛回樹冠安全處慢慢消化；反芻牛羊亦然。當外界取料窗口極短又危險，先設一個零消化高速暫存緩衝區（Queue），才能把「搶收」與「慢嚼加工」解耦保命。',
      en: 'Exposed songbirds stuff frantic seeds straight into a throat pouch (crop) before flying up to safe branches for leisurely grinding—just as cattle gulp grass swiftly to chew cud safely shaded. Buffering queues decouple risky intake from calm processing.'
    },
    note: {
      zh: '軟體架構裡的訊息佇列（message queue）在面對尖峰脈衝與慢速後端寫入時解決的是完全相同的解耦問題。',
      en: 'Identical systems trick behind asynchronous message queues cushioning bursty traffic spikes.'
    },
    query: 'bird crop rumen buffering intake digestion decoupling'
  },
  {
    id: 'beech-mast-fungus-soil-legacy',
    title: { zh: '極地地衣遇強烈紫外線立刻分泌黑色素替光合搭檔遮陽', en: 'Fungal Melanin UV Armor' },
    sci: 'Radiotrophic fungi · Melanin',
    field: { zh: '吸害轉盾', en: 'Radiation Shield' },
    tag: 'resilience',
    body: {
      zh: '在車諾比核災反應爐壁上發現的黑色真菌竟能憑厚重黑色素吸收強烈游離輻射而不死，並維持穩定生長；一般高山地衣亦以黑色素外層阻擋強烈 UV 護住內部藻類。當毀滅性能量避無可避，在最外圈築一層便宜高吸收犧牲殼。',
      en: 'Dark melanin-packed fungi colonizing Chernobyl walls and alpine rock crusts intercept intense radiation safely before delicate internal enzymes break. Wrap sensitive machinery in cheap dark sacrificial absorbing jackets whenever shocks can’t be dodged.'
    },
    note: {
      zh: '學界審慎補充：「真菌是否真的把伽瑪射線高效轉換為化學代謝能（radiosynthesis）」尚待更嚴格實測確認，但抗輻射保護盾作用無庸置疑。',
      en: 'Nuance: shielding is indisputable; true metabolic harvesting of gamma rays remains actively studied (Dadachova et al.).'
    },
    query: 'Chernobyl melanin fungi radiotrophic radiation shield Dadachova'
  },
  {
    id: 'antarctic-fish-antifreeze-glyco',
    title: { zh: '南極冰魚把血液中的「防凍蛋白」貼死微冰晶止漲防爆', en: 'Antarctic Antifreeze Blood Proteins' },
    sci: 'AFGP · Ice-crystal pinning',
    field: { zh: '抑制擴散', en: 'Early Pinning' },
    tag: 'resilience',
    body: {
      zh: '南冰洋海水低於零下 1.9°C 足以凍僵普通溫帶魚，但南極魚演化出糖蛋白「防凍劑」，精準貼附在剛剛誕生的奈米冰晶尖端阻止後續水分子堆疊長大，把凍結臨界溫度壓至安全線外。與其等災害長成冰山再爆破，不如在剛冒出微粒萌芽期就卡死擴張角。',
      en: 'South Ocean seawater chills below normal fish freezing points, yet Antarctic notothenioids secrete antifreeze glycoproteins that hug nascent ice specks early, halting crystal lattices before needles puncture cells. Pin flaws down at nucleation size.'
    },
    note: {
      zh: '更神奇的是同家族某些「冰魚」（Channichthyidae）甚至完全失去紅血球與血紅素，改靠低溫高溶氧海水與超大心臟撐住生存。',
      en: 'Some white-blooded icefish even discarded hemoglobin altogether, riding cold oxygen-rich polar seas.'
    },
    query: 'Antarctic fish antifreeze glycoprotein ice crystal pinning DeVries'
  },
  {
    id: 'extremophile-thermophile-taq-pol',
    title: { zh: '溫泉嗜熱菌替蛋白質多打幾道「內部鹽橋鎖」免於沸水散架', en: 'Thermophilic Protein Cross-Locks' },
    sci: 'Thermus aquaticus · Salt bridges',
    field: { zh: '高溫穩構', en: 'Compact Rigidity' },
    tag: 'resilience',
    body: {
      zh: '沸騰溫泉裡的古菌與嗜熱菌蛋白質之所以不在 80–100°C 變性解開，靠的是縮小鬆軟迴圈長度並塞滿額外離子鹽橋與疏水核心拉緊結構。高動盪高壓環境裡，少留鬆散垂吊結構、增加內部關鍵交聯能維持不解體。',
      en: 'Enzymes inside boiling hot-spring microbes stay folded past 80°C by tightening floppy surface loops and packing dense internal salt bridges plus hydrophobic cores. Stiffening loose joints protects delicate tools inside harsh agitated arenas.'
    },
    note: {
      zh: '這項來自黃石公園熱泉細菌的耐熱聚合酶（Taq polymerase）意外點燃了現代醫學 PCR 核酸檢測革命。',
      en: 'Yellowstone’s Thermus aquaticus yielded Taq polymerase—enabling the entire modern PCR revolution.'
    },
    query: 'Thermus aquaticus Taq polymerase thermophile protein stability'
  },
  {
    id: 'halophile-salt-in-balance',
    title: { zh: '嗜鹽古菌不耗巨力抽乾鹽水而是直接讓體內同樣變鹹抵消壓差', en: 'Halophile Salt-In Balance' },
    sci: 'Halobacterium · KCl match',
    field: { zh: '等壓順應', en: 'Gradient Matching' },
    tag: 'resilience',
    body: {
      zh: '多數生物落入死海濃鹽水會瞬間脫水乾癟；嗜鹽古菌卻反其道而行，主動把高濃度氯化鉀灌滿細胞內部使內外滲透壓完美歸零，連酵素也改寫為愛鹽結構。面對壓倒性的外部環境壓差，硬擋不如讓內部參數直接對齊平衡。',
      en: 'Rather than exhausting ATP fighting brutal dead-sea osmotic pull, halophilic archaea flood interiors with matching potassium chloride so net pressure vanishes—tuning proteins specifically to adore brine. Equalizing huge external gradients kills maintenance drag.'
    },
    note: {
      zh: '代價是一旦突然把牠們丟進溫和淡水裡，高鹽酵素反而失穩崩解，顯示極端適應伴隨反向鎖定。',
      en: 'Trade-off: dropping salt-loving enzymes back into plain fresh water immediately unravels them.'
    },
    query: 'halophile archaea salt-in strategy KCl osmotic balance'
  },
  {
    id: 'spruce-budworm-periodic-reset',
    title: { zh: '北方雲杉林受周期蛾災清盤看似災難卻阻斷百年死水老化', en: 'Spruce Budworm Aging Reset' },
    sci: 'Choristoneura · Cycle ~35 yr',
    field: { zh: '週期更新', en: 'Cyclic Purge' },
    tag: 'resilience',
    body: {
      zh: '在加拿大廣大針葉林裡，每數十年爆發一次的雲杉捲葉蛾常大面積啃死老化高密雲杉，看似慘烈，實則阻止森林過度僵化並給白樺、楊樹與幼苗重新登場機會。生態學家 Holling 因此察覺真正的韌性不在死守靜止，而在容許週期性崩解再重組。',
      en: 'Decades-apart spruce budworm outbreaks wipe across aging dense conifers—devastating in short snapshots yet reopening light and diversity across whole northern landscapes. Resilience preserves renewal cycles instead of freezing stasis forever.'
    },
    note: {
      zh: 'C. S. Holling (1973) 據此奠定了著名的「生態韌性」與「適應循環」（adaptive cycle / panarchy）框架。',
      en: 'Inspired Holling’s classic 1973 distinction between brittle engineering efficiency and true ecological resilience.'
    },
    query: 'Holling 1973 ecological resilience spruce budworm adaptive cycle'
  },
  {
    id: 'plant-allelopathy-walnut-buffer',
    title: { zh: '極端冷暖交替的植物用「分層休眠期」避免單一暖冬誤騙開花', en: 'Double-Trigger Bud Break Safety' },
    sci: 'Chilling + GDD degree days',
    field: { zh: '雙重驗證', en: 'Dual-Key Trigger' },
    tag: 'resilience',
    body: {
      zh: '蘋果樹與櫻花絕不會因為一月偶然連出兩天暖陽就笨笨開花，否則下週寒流就毀掉一整年收成；牠們必須同時驗過「夠長的低溫累積（春化計數器）」與「足夠溫暖日積溫」兩把鎖才准許放行芽苞。不可逆的高成本動作務必掛上雙重確認閘。',
      en: 'Temperate fruit trees ignore fleeting January warm snaps because bud break enforces two-factor authentication: enough cumulative winter chill hours plus sustained spring warmth. Gate irreversible rollouts behind independent double locks.'
    },
    note: {
      zh: '但全球暖化使冬季低溫時數不足，反而開始擾亂許多溫帶果樹原本精準的雙鑰開花計時。',
      en: 'Shrinking chill hours now scramble orchard bloom timing across warming subtropical fringes.'
    },
    query: 'tree chilling requirement growing degree days false spring'
  },
  {
    id: 'octopus-rna-editing-cold-adapt',
    title: { zh: '章魚與烏賊少靠改 DNA 而大量在執行期「熱修補 RNA 轉錄」', en: 'Cephalopod Live RNA Editing' },
    sci: 'ADAR · Cold acclimation',
    field: { zh: '熱修韌體', en: 'Runtime Hotfix' },
    tag: 'resilience',
    body: {
      zh: '多數脊椎動物極少大規模竄改 RNA 訊息以免錯亂；頭足類卻把這招練成絕活，遇見水溫驟變時不必苦等幾百年突變，直接在神經元執行期透過 ADAR 酵素即時重編譯數萬處離子通道參數適應低溫。保有安全沙盒的「熱更新層」能救命於季節急凍。',
      en: 'Instead of rewriting permanent DNA slowly across millennia, octopuses and squids recode tens of thousands of RNA instructions on the fly to re-tune neural speed cleanly for cold snaps. Safe live runtime patches outrun rigid static binaries.'
    },
    note: {
      zh: 'Liscovitch-Brauer et al., Cell (2017) 與 Birk et al., Cell (2023) 揭示代價是基因本身演化速度因此被壓慢以避免破壞 RNA 編輯錨點。',
      en: 'Birk et al. (2023) confirmed rapid cold-triggered RNA recoding across octopus nervous systems within days.'
    },
    query: 'octopus RNA editing cold adaptation Birk 2023 Cell'
  },
  {
    id: 'sponge-single-cell-reassembly',
    title: { zh: '海綿過篩被打散成單細胞泥漿竟仍能彼此認親重新拼回原體', en: 'Sponge Reaggregation From Mash' },
    sci: 'Microciona · Cell adhesion',
    field: { zh: '模組重聚', en: 'Self-Reassembly' },
    tag: 'resilience',
    body: {
      zh: '把活海綿用力擠過細絲網搗碎成互不相連的單細胞懸浮液，放在靜止海水裡幾天後，原本散亂的細胞竟然憑表面特異醣蛋白彼此辨識聚集，重新組裝出具備完整過濾管道的新海綿。高度標準化且自帶介面標籤的微模組，在徹底被打散後依然具備自癒重組能力。',
      en: 'Squeeze a living sponge straight through fine cloth into a cloudy soup of loose cells and days later survivors crawl back together, matching identity glycoproteins to rebuild working water canals. Self-describing modular parts rebuild after catastrophic shredding.'
    },
    note: {
      zh: 'H. V. Wilson (1907) 這項驚人經典實驗甚至混合兩色海綿細胞，發現牠們會自動依物種顏色分堆重新組回兩隻獨立海綿。',
      en: 'Wilson (1907) mixed red and yellow species mash—watching them sort neatly back into separate organisms.'
    },
    query: 'sponge cell reaggregation Wilson 1907 self assembly'
  },
  {
    id: 'zebra-finch-neurogenesis-repair',
    title: { zh: '鳴禽每年換季大腦海馬與歌聲區主動更新一批全新神經元', en: 'Songbird Seasonal Neurogenesis' },
    sci: 'Nottebohm · Adult neurons',
    field: { zh: '定期煥新', en: 'Rolling Replacement' },
    tag: 'resilience',
    body: {
      zh: '過去教科書斷言哺乳類成年後絕不再長新神經元；Nottebohm 在金絲雀大腦驚訝發現牠每年繁殖季過後會淘汰舊歌聲迴路並補進全新神經元學習新曲。對於高度受季節或領域變化影響的記憶區，保留局部「滾動汰換」機制比死守舊回路更靈活。',
      en: 'Canaries clear and rebuild batches of song-control brain neurons every seasonal cycle to learn fresh tunes while keeping survival reflexes safe—upending dogma that adult brains never grow fresh cells. Rolling localized replacement refreshes stale capacity.'
    },
    note: {
      zh: '人類成年腦部除少數嗅球／海馬區域爭論外多採低汰換模式，偏好穩定保留長期跨年記憶而非大幅覆寫。',
      en: 'Highlights evolution’s trade-off between plastic seasonal renewal and preserving stable lifelong memory.'
    },
    query: 'canary adult neurogenesis song learning Nottebohm seasonal'
  },
  {
    id: 'liverwort-gemmae-clone-backup',
    title: { zh: '地錢等苔蘚同時保留孢子遠征與無性「胞芽杯」原地快備份', en: 'Dual Reproduction Risk Split' },
    sci: 'Marchantia · Gemma cups',
    field: { zh: '雙軌備份', en: 'Dual-Track Backup' },
    tag: 'resilience',
    body: {
      zh: '陰濕岩壁上的地錢一面用慢速有性生殖撒出變異孢子賭未知遠方，一面在葉片上擺滿微型小碗裝著大量與母體完全相同的無性「胞芽」，一滴雨打進去就能原地濺開迅速補洞佔地。成熟系統兼具「穩定本地快複製」與「探索型跨代變異」雙軌。',
      en: 'Humble liverworts balance both bets: splash-ready clonal gemmae replicate proven winning formulas instantly nearby, while sexual spores gamble shuffled genetics on distant strange soils. Never force one engine to cover local speed and novel leaps together.'
    },
    note: {
      zh: '草莓走莖＋種子、馬鈴薯塊莖＋花果皆屬同款動靜雙軌備份架構。',
      en: 'Mirrored across strawberries, potatoes, and coral fragmentation combined with annual mass spawning.'
    },
    query: 'Marchantia liverwort gemma cup asexual sexual bet hedging'
  },
  {
    id: 'bone-fracture-callus-temporary',
    title: { zh: '骨折先架設快乾膨大軟骨鷹架穩住，再慢慢雕回原本精瘦骨形', en: 'Bone Callus Temporary Cast' },
    sci: 'Endochondral ossification',
    field: { zh: '先穩後精', en: 'Scaffold-Then-Refine' },
    tag: 'resilience',
    body: {
      zh: '大腿骨斷裂後身體並沒有慢慢等精細鈣質一磚一瓦原樣拼齊，而是火速堆起一坨粗笨龐大的纖維軟骨「骨痂」先當天然石膏鎖死錯位，之後幾個月才由破骨與成骨細胞慢慢削回苗條原始輪廓。急性修復永遠分兩階段：先粗暴恢復穩定，再從容雕刻美觀。',
      en: 'After a break, bone never waits months laying pristine slim cortex; it slaps on a chunky emergency callus cast fast to stop shifting, then slowly trims excess bulk back down over months. Stabilize crudely first, optimize gracefully second.'
    },
    note: {
      zh: '與緊急事故先打熱補丁止血、事後再排程重構清債遵循一模一樣的工程節拍。',
      en: 'Exact biological template for emergency hotfix stabilization followed by deliberate cleanup.'
    },
    query: 'bone fracture healing soft callus remodeling osteoclast'
  },
  {
    id: 'gut-epithelium-5day-flush',
    title: { zh: '腸道內壁乾脆每三到五天整層換皮一次，直接把受傷細胞衝掉', en: 'Rapid 5-Day Gut Wall Swap' },
    sci: 'Lgr5+ intestinal crypts',
    field: { zh: '快速替換', en: 'Scheduled Turnover' },
    tag: 'resilience',
    body: {
      zh: '人體腸胃每天承受強酸、摩擦力與億萬細菌衝刷，演化懶得把單一上皮細胞做成金剛不壞之身，乾脆讓隱窩幹細胞不停生產新細胞往絨毛頂端推移，三五天就把舊受損皮整層報廢沖掉。極端高磨損邊界靠「超短生命週期汰舊換新」維持無菌強韌。',
      en: 'Pounded constantly by acid, grit, and microbes, intestinal linings don’t strive to make cells indestructible—stem crypts swap out the entire wall every 3–5 days, tossing worn layers overboard before mutations linger. High-attrition walls survive via fast rotation.'
    },
    note: {
      zh: '如此高頻分裂也意味著一旦防線基因（如 APC）受損，腸道更容易成為體內癌症高發地之一。',
      en: 'Trade-off: intense cell turnover leaves rapid-cycle tissues prone to replication errors if brakes slip.'
    },
    query: 'intestinal epithelium turnover 5 days Lgr5 crypt stem cells'
  },
  {
    id: 'antifreeze-wood-supercool-trees',
    title: { zh: '北方落葉闊葉樹把水分抽離細胞內只留深過冷態避開冰晶刺膜', en: 'Deep Supercooling in Tree Wood' },
    sci: 'Extracellular freezing',
    field: { zh: '分離傷害', en: 'Damage Isolation' },
    tag: 'resilience',
    body: {
      zh: '溫帶橡樹與楓樹度過零下三十度寒冬不是靠發熱，而是主動把細胞內自由水引導到無活性的細胞間隙去結冰，再讓細胞質維持濃縮不結冰狀態以免尖銳冰刀刺破膜。無法杜絕危險發生的時候，就把破壞強行隔離進沒有精密儀器的走廊外。',
      en: 'Northern maples and birches dodge fatal winter ice by nudging water gently into empty spaces between cells where harmless crystals grow, while keeping fragile interiors unfrozen and syrupy. Channel inevitable damage strictly into safe buffer corridors.'
    },
    note: {
      zh: '不同緯度樹種能耐受的極限過冷溫度（常逼近均相成核點 −38°C 至 −40°C）也決定了全球山地森林的樹線邊界。',
      en: 'Pure-water homogeneous nucleation near −40°C sets hard geographic ceiling limits for many hardwoods.'
    },
    query: 'woody plant deep supercooling extracellular freezing −40C'
  },
  {
    id: 'seed-serotiny-dual-risk',
    title: { zh: '部分松樹在同一枝頭同時留著「自動開」與「遇火才開」兩種松果', en: 'Mixed Serotiny Portfolio' },
    sci: 'Pinus banksiana · Dual cones',
    field: { zh: '混合配置', en: 'Mixed Portfolio' },
    tag: 'resilience',
    body: {
      zh: '北美班克松與部分黑松不把賭注全壓在「一定會失火」或「永遠不失火」任何一邊：同株樹上同時結出正常自然掉落的松果與必須靠野火熔化樹脂才會打開的遲開松果。預測不了極端事件的到來節拍時，就把兩組相反賭注混寫進同一座資產包。',
      en: 'Jack pines refuse all-or-nothing bets on wildfire timing: one tree hangs both ordinary annual cones and wax-sealed cones waiting strictly for flame heat. Whenever storm intervals turn erratic, split portfolios across opposing scenarios.'
    },
    note: {
      zh: 'Schwilk & Ackerly (2001) 發現「混合遲開率」在火災頻率高度波動的氣候帶具有最高長期存續率。',
      en: 'Dynamic bet-hedging buffers pines against both unusually long fire droughts and sudden megafires.'
    },
    query: 'mixed serotiny pine cones fire frequency bet hedging'
  },
  {
    id: 'coral-fragmentation-clone-reset',
    title: { zh: '颱風扯斷的鹿角珊瑚碎枝滾進沙地竟然各自長成全新分礁', en: 'Storm Breakage as Propagation' },
    sci: 'Acropora · Asexual fragmentation',
    field: { zh: '逆轉損耗', en: 'Loss to Growth' },
    tag: 'resilience',
    body: {
      zh: '颶風看似毀滅性地把脆弱鹿角珊瑚擊成滿地碎片，實則健康礁區上這些活珊瑚斷枝只要落在穩固石面，不到數月就能附著重長成獨立新分礁。把本來視為「災難毀損的碎屑」重新接軌為「低成本橫向擴張的種子」。',
      en: 'Tropical storms shatter brittle staghorn branches wildly across reef slopes—yet healthy fragments landing on bare rock simply glue down and bud into entire fresh colonies. Antifragile designs convert breakage debris into fresh expansion seeds.'
    },
    note: {
      zh: '如今全球珊瑚復育團隊正是模仿這套天然碎枝再生特性建立「海底珊瑚苗圃」（coral gardening）。',
      en: 'Direct foundation of modern reef-restoration “coral nursery” fragmentation programs.'
    },
    query: 'staghorn coral fragmentation storm asexual propagation restoration'
  },
  {
    id: 'blood-clot-hemophilia-backup',
    title: { zh: '植物遇害蟲咬破葉片會先用胼胝質塞住篩管斷開擴散', en: 'Phloem Callose Rapid Plug' },
    sci: 'Callose sieve-plate plugging',
    field: { zh: '瞬時隔離', en: 'Rapid Bulkhead' },
    tag: 'resilience',
    body: {
      zh: '植物糖分輸送主管（韌皮部篩管）處於高壓且裝滿營養，一旦被蚜蟲戳破或折斷便極易大量漏糖招來真菌入侵；植物數秒內就沉積「胼胝質」與 P-蛋白像潛水艇防水閘般塞死鄰近篩板切斷流失，危機過後再慢慢溶解通車。',
      en: 'Pressurized sugary phloem pipes risk fatal bleeding when aphids drill in, so plants snap protein and callose plugs across nearby sieve plates within seconds—like submarine bulkheads—before clearing passages gently later. Isolate breaches instantaneously.'
    },
    note: {
      zh: '有趣的是許多專精蚜蟲也進化出能分泌鈣結合蛋白偷解植物篩板防漏閥的唾液分子。',
      en: 'Sap-sucking aphids counter by injecting calcium-binding saliva that stalls bulkhead sealing.'
    },
    query: 'phloem callose sieve plate plugging wound sealing aphid'
  },
  {
    id: 'red-blood-cell-no-nucleus-risk',
    title: { zh: '哺乳類紅血球丟棄細胞核換更高載氧容量但註定無法自修', en: 'Enucleated RBC Space Trade-Off' },
    sci: '120-day disposable carrier',
    field: { zh: '棄核換量', en: 'Disposable Efficiency' },
    tag: 'resilience',
    body: {
      zh: '人類成熟紅血球把細胞核與粒線體通通拋棄，換取極致扁凹表面積塞滿血紅蛋白並擠過微米窄縫；代價是牠從此喪失修復自己蛋白的能力，約 120 天磨損後便統一送往脾臟拆解回收鐵質。放棄長期自修能力換取極限密度，前提是搭配強大的回收替換廠。',
      en: 'Mammalian red blood cells jettison nuclei and organelles to squeeze extra hemoglobin through razor-thin capillaries—accepting zero self-repair and automatic spleen recycling every ~120 days. Strip local upkeep only when rapid factory replacement hums reliably behind.'
    },
    note: {
      zh: '相較之下鳥類與爬蟲類的紅血球依舊保留細胞核，各自代表不同的載氧效率與單體壽命折衝。',
      en: 'Birds and reptiles retain nucleated blood cells, choosing longevity over maximal squeeze capacity.'
    },
    query: 'mammalian red blood cell enucleation lifespan spleen recycling'
  },
  {
    id: 'hibernation-neuroprotection-tau',
    title: { zh: '冬眠動物腦神經每年大幅退縮修剪卻能在春天零損傷重連', en: 'Reversible Hibernation Pruning' },
    sci: 'Tau phosphorylation reversal',
    field: { zh: '可逆降載', en: 'Reversible Scaling' },
    tag: 'resilience',
    body: {
      zh: '為熬過漫長低溫飢荒，地松鼠與敘利亞倉鼠冬眠期間竟然主動撤回三四成大腦突觸連結並出現類似人類阿茲海默症的磷酸化 Tau 蛋白，但開春回溫幾小時內卻神奇完全復原無傷。把「退縮與重連」分離成可逆開關，能激發驚人的醫學修復啟示。',
      en: 'Dormant ground squirrels dismantle huge slices of brain synapses during deep winter chill—temporarily accumulating Alzheimer-like tau tags—before snapping wiring seamlessly back intact upon warming. Reversible scaling protects fragile hardware through starvation.'
    },
    note: {
      zh: '科學家正剖析這套天然「可逆蛋白沉積保護開關」，尋找治療人類神經退化疾病的線索。',
      en: 'Studied keenly for natural molecular safeguards dissolving dangerous protein tangles safely.'
    },
    query: 'hibernation synaptic retraction reversible tau phosphorylation squirrel'
  },
  {
    id: 'fish-otolith-redundancy-balance',
    title: { zh: '魚類雙耳石與側線搭配眼睛維持多源冗餘平衡防單點失明', en: 'Multi-Sensor Balance Redundancy' },
    sci: 'Vestibular · Visual · Lateral line',
    field: { zh: '感官備援', en: 'Sensor Fusion' },
    tag: 'resilience',
    body: {
      zh: '在混濁翻滾浪區若只靠眼睛一定暈頭轉向，魚類同時融合視覺、內耳耳石加速度計與體側水流壓差側線三套原理完全不同的感官，任何一套受干擾時自動加權其餘兩路。關鍵狀態估計永遠不要壓在單一物理感測原理上。',
      en: 'In churning muddy rapids where eyes fail, fish fuse vision, inner-ear gravity stones, and lateral-line pressure ripples across three totally independent physics channels—leaning harder on whichever stays clean. Critical navigation requires orthogonal sensor fusion.'
    },
    note: {
      zh: '人類內耳前庭與本體感覺同樣構成這套防眩平衡備援；缺了其中兩路才易出現迷航失衡。',
      en: 'Aviation autopilots similarly cross-vote gyroscopes, accelerometers, and barometers against single failures.'
    },
    query: 'fish lateral line vestibular visual sensor fusion balance'
  },
  {
    id: 'plant-root-cap-sacrifice-lubricant',
    title: { zh: '植物根尖戴著「拋棄式安全帽」邊磨損邊分泌潤滑黏液鑽硬土', en: 'Root Cap Sacrificial Shield' },
    sci: 'Border cells · Mucilage sheath',
    field: { zh: '犧牲護頭', en: 'Sacrificial Nosecone' },
    tag: 'resilience',
    body: {
      zh: '嬌嫩的根尖分生區每天必須硬生生頂開鋒利砂礫往下鑽；於是植物最前端長出一頂專司磨損的「根冠」，不斷脫落死細胞搭配膠質黏液把摩擦力壓低並誘捕阻隔病原。保護最脆弱核心推進點，最實惠的做法就是套上一層廉價可換護盾。',
      en: 'Delicate dividing root tips bulldoze razor-sharp grit wearing replaceable cap helmets whose sloughing cells smear slick lubricant forward and decoy soil microbes away. Cheap sacrificial shields guard fragile advancing cores indefinitely.'
    },
    note: {
      zh: '脫落的「根邊細胞」（border cells）甚至在脫離母體後還能繼續存活幾天並分泌誘餌蛋白保護根系遠離線蟲與真菌。',
      en: 'Detached border cells keep neutralizing aluminum ions and trapping pathogens around the advancing tip.'
    },
    query: 'plant root cap mucilage border cells sacrificial protection'
  },
  {
    id: 'ant-mycelium-backup-colony-sat',
    title: { zh: '許多蟻種採用「多巢穴衛星分部」防單一場址遭暴雨或天敵端掉', en: 'Polydomous Multi-Nest Hedging' },
    sci: 'Polydomy · Risk dispersion',
    field: { zh: '異地備援', en: 'Geo-Redundancy' },
    tag: 'resilience',
    body: {
      zh: '阿根廷蟻與許多林地木蟻絕不把全家族卵、幼蟲與母后全鎖進同一棵朽木或同個土洞，而是分散設點在數個彼此連通的衛星巢室之間。任何一窩遇見洪水、食蟻獸或開發破壞，其餘異地節點都能立即承接重起爐灶。',
      en: 'Polydomous ant colonies split brood, food, and queens across multiple linked satellite nests instead of one prized bunker—so floods or anteaters wiping out one mound never erase the lineage. Simple geographic sharding neutralizes single-site ruin.'
    },
    note: {
      zh: 'Lanan et al. 與 Robinson (2014) 總結多巢結構兼顧環境波動風險分散與擴張領土覓食距離縮短雙重優勢。',
      en: 'Also trims foraging travel distances by parking local depots closer to fresh resource clusters.'
    },
    query: 'ant polydomy multiple satellite nests risk dispersion Robinson'
  },
  {
    id: 'dormant-viral-prophage-alliance',
    title: { zh: '部分休眠噬菌體竟轉而替細菌宿主提供抗他毒與毒素武器庫', en: 'Lysogenic Phage Backup Arms' },
    sci: 'Prophage · Moron genes',
    field: { zh: '敵轉盟友', en: 'Integrated Threat' },
    tag: 'resilience',
    body: {
      zh: '某些病毒感染細菌後並未立刻撕裂宿主，反而低調插入染色體變成潛伏「原噬菌體」，甚至順手替宿主帶來外來防禦蛋白阻斷其他更兇狠病毒搶地盤。系統邊界有時能將無法根除的舊侵入者轉化為護城河裡的新傭兵。',
      en: 'Certain phages pause destruction to tuck silently inside bacterial DNA as prophages, often delivering protective armor genes that block rival viruses from invading. Sometimes integrating persistent outsiders builds tougher local security than endless expulsion.'
    },
    note: {
      zh: '當然一旦宿主陷入嚴重瀕死壓力，潛伏原噬菌體多半會立刻翻臉重啟裂解逃生，呈現經典的「搭檔風險條款」。',
      en: 'Emergency DNA damage flips latent allies back to escape mode instantly—reminding hosts alliances carry fine print.'
    },
    query: 'lysogenic prophage host protection superinfection exclusion'
  },
  {
    id: 'lichen-cryo-space-survival',
    title: { zh: '地衣外皮防禦網讓牠裸露太空中十八個月仍存活復甦', en: 'Lichen Open-Space Survival' },
    sci: 'Rhizocarpon geographicum · UV/Vacuum',
    field: { zh: '極端護殼', en: 'Multi-Stress Shield' },
    tag: 'resilience',
    body: {
      zh: '歐洲太空總署把高山地圖地衣直接裸露掛在國際太空站外殼面對真空、劇烈溫差與宇宙射線長達一年半，返回地面澆水後絕大部分光合與修復機能依舊正常運轉。低代謝休眠加上高抗紫外線緻密皮層能撐過難以想像的極端過渡期。',
      en: 'Mounted bare outside the International Space Station through vacuum, hard radiation, and wild thermal whips for 18 months, hardy alpine lichens revived cleanly back on Earth after gentle wetting. Compact dormancy paired with dark shielding bridges brutal voids.'
    },
    note: {
      zh: 'Sancho et al., Astrobiology (2007) 與後續 EXPOSE 實驗皆印證地衣是地球已知最強韌的多重極端複合生存體之一。',
      en: 'Validated directly during ESA’s BIOPAN and EXPOSE orbital exposure campaigns.'
    },
    query: 'lichen Rhizocarpon space vacuum survival ESA Sancho 2007'
  },
  {
    id: 'camel-thick-eyelash-nostril-valve',
    title: { zh: '沙暴來襲時駱駝直接鎖緊雙排睫毛、瞬膜與鼻孔肌肉擋砂', en: 'Camel Mechanical Sand Airlocks' },
    sci: 'Triple mechanical sealing',
    field: { zh: '多道閘門', en: 'Layered Seals' },
    tag: 'resilience',
    body: {
      zh: '駱駝在撒哈拉沙塵暴中不靠流淚猛衝清洗，而直接在入口備好雙排交錯長睫毛、透明第三眼瞼（瞬膜）與可自主完全壓扁密合的狹縫鼻孔，物理把砂塵擋在系統門外。防範微小異物癱瘓精密系統，物理密封永遠優先於事後清潔。',
      en: 'Desert camels seal sensory ports against roaring sandstorms via twin interlocking eyelash screens, translucent wiper lids, and muscle-pinched slit nostrils. Hard perimeter seals prevent abrasive clutter from entering delicate internal bays.'
    },
    note: {
      zh: '第三眼瞼同時保留半透明透光率，讓駱駝在閉眼防沙的瞬間仍能模糊辨別前方地平線障礙。',
      en: 'Translucent nictitating lids filter blinding dust while preserving basic horizon awareness.'
    },
    query: 'camel nostril closure sandstorm nictitating membrane adaptation'
  },
  {
    id: 'mammal-placental-immune-shield',
    title: { zh: '妊娠母體刻意調降局部排斥反應免得自家免疫誤殺半外來胎兒', en: 'Pregnancy Localized Immune Truce' },
    sci: 'HLA-G · Localized tolerance',
    field: { zh: '例外白名單', en: 'Scoped Whitelist' },
    tag: 'resilience',
    body: {
      zh: '胎兒攜帶一半來自父親的外來基因，理應遭母體免疫系統當作異物迅速清除；演化在胎盤邊界部署特化訊號（如 HLA-G）只針對局部建立「免死停火區」，同時保留全身其餘抗病戰力。遇到必須容納異質夥伴的核心區，應設精準範圍的局部例外而非關閉全域防火牆。',
      en: 'Carrying half-foreign paternal DNA, a fetus should trigger instant rejection—so placentas deploy local ceasefire signals (e.g., HLA-G) silencing attack strictly at the border while maternal immunity keeps fighting flu elsewhere. Carve scoped exceptions instead of dropping whole firewalls.'
    },
    note: {
      zh: '這套精細邊界停火協定也是現代器官移植排斥與腫瘤如何「偷用停火碼逃避追殺」的重要線索。',
      en: 'Tumors eerily hijack matching localized checkpoint signals to dodge immune surveillance.'
    },
    query: 'maternal fetal immune tolerance placenta HLA-G localized'
  },
  {
    id: 'snake-shed-parasite-reset',
    title: { zh: '蛇與甲殼類定期整套脫換外殼，順便一次清掉磨損刮痕與體表寄生蟲', en: 'Periodic Molting Full Reset' },
    sci: 'Ecdysis · Clean slate',
    field: { zh: '整包換新', en: 'Full Skin Swap' },
    tag: 'resilience',
    body: {
      zh: '單點修補外皮刮痕、藤壺與蟎蟲既麻煩又留疤；蛇類與螃蟹乾脆定期連皮帶透明護眼膜整張脫掉換新，甚至連剛開始長大就卡緊的舊限制框架一併卸除。對於磨損難以局部挽回的介質層，定期乾淨「全換新」最徹底。',
      en: 'Instead of patching scratches and scraping off stubborn mites piece by piece, snakes and crabs periodically slip out of their entire worn coat—shedding damage, hitchhikers, and cramped old size bounds all at once. Clean wholesale refreshes beat endless micro-patches.'
    },
    note: {
      zh: '代價是脫皮剛結束外殼尚未硬化前（如軟殼蟹）是最容易遭掠食者襲擊的脆弱交接空窗期。',
      en: 'Risk window: fresh soft replacements leave animals briefly defenseless until new armor hardens.'
    },
    query: 'snake crab ecdysis molting parasite shedding growth reset'
  },
  {
    id: 'bee-brood-hygienic-uncap',
    title: { zh: '健康蜂群嗅出微弱死蛹臭味立刻掀蓋清出阻斷傳染病', en: 'Hygienic Bees Early Fault Removal' },
    sci: 'Uncapping infected brood',
    field: { zh: '早期剔除', en: 'Fast Quarantine' },
    tag: 'resilience',
    body: {
      zh: '部分抗病品系蜜蜂不等幼蟲徹底爛成傳染源，只要隔著蠟蓋嗅到極早期異常氣味（如受傷死蛹或蟎蟲入侵），便果斷咬開蠟蓋直接將病體丟出巢外。早期寧可誤判清掉極少數壞塊，也不讓潛在壞死在密閉系統內引爆雪崩。',
      en: 'Hygienic honeybee lines sniff subtle distress chemicals right through closed wax lids, swiftly uncapping and hauling sick pupae outside before spores erupt across the nursery. Rapid ruthless isolation saves dense colonies from sweeping epidemics.'
    },
    note: {
      zh: '現代養蜂育種（如 VSH 抗瓦蟎品系）正積極選拔強化這種高敏感早期清污基因，以降低農藥依賴。',
      en: 'Breeding Varroa-sensitive hygiene traits replaces heavy chemical treatments inside commercial apiaries.'
    },
    query: 'honeybee hygienic behavior uncapping brood disease Varroa VSH'
  },
  {
    id: 'elephant-molar-conveyor-finite',
    title: { zh: '大象六次換牙用完即面臨自然壽命終點，展示有限耗材的節律天花板', en: 'Elephant Six-Set Tooth Horizon' },
    sci: 'Horizontal molar progression',
    field: { zh: '耗材定壽', en: 'Wear Horizon' },
    tag: 'resilience',
    body: {
      zh: '大象一生只有六組巨型臼齒從後方輪流前推替換，磨損殆盡的老年象大約在六十多歲便難再咀嚼粗草而自然衰弱。當一個強大系統的關鍵零件備胎庫存屬於「有限不可再生」，系統真實生命上限就被磨耗最快的瓶頸鎖死。',
      en: 'Elephants roll out exactly six successive molar sets across a lifetime; once the sixth grinds flat near sixty, aging titans starve smoothly despite sturdy hearts. Finite unrenewable wear parts silently set a system’s absolute lifespan cap.'
    },
    note: {
      zh: '反觀終生磨不停卻終生不斷生長的囓齒類門牙，則展示另一條透過「持續補充」突破上限的路徑。',
      en: 'Contrasts neatly against ever-growing beaver incisors tuned precisely to grind against constant wear.'
    },
    query: 'elephant six sets molars lifespan tooth wear limitation'
  },
  {
    id: 'seed-hard-coat-physical-dormancy',
    title: { zh: '部分灌木種皮完全不透水，非靠洪水砂石撞裂或高溫烘乾不准開工', en: 'Hard-Coat Abrasion Unlock' },
    sci: 'Physical seed dormancy',
    field: { zh: '真實信號', en: 'Abrasion Gate' },
    tag: 'resilience',
    body: {
      zh: '沙漠荒溪旁的植物怕一場毛毛雨騙種子誤發芽，把種皮封到滴水不進；唯有真正的山洪暴發把種子順砂礫衝滾磨破外皮、或大火烤裂縫隙，才證明土壤水量與環境空間已足以支撐成樹。選用「極難偽造的高門檻物理事件」當啟動訊號，杜絕虛假開工。',
      en: 'Wary of teasing desert drizzles, certain legumes seal seeds inside waterproof armor that yields only when roaring flash floods tumble coats raw against gravel or fire cracks wax open. Gate costly launches behind physical events too steep to fake.'
    },
    note: {
      zh: '這項極致保守策略讓部分硬殼豆科種子即使沉睡地下數十年也幾乎保持滿血存活率。',
      en: 'Physical coats buy decades of shelf-stable patience across wildly erratic arid regions.'
    },
    query: 'physical seed dormancy hard seed coat flash flood scarification'
  },
  {
    id: 'dna-error-proofread-three-tier',
    title: { zh: 'DNA 複製靠「校對＋錯配修補＋事後修復」把錯誤壓到十億分之一', en: 'Three-Layer DNA Proofreading' },
    sci: '10⁻⁵ → 10⁻⁷ → 10⁻⁹ error rate',
    field: { zh: '層層壓錯', en: 'Cascaded Accuracy' },
    tag: 'resilience',
    body: {
      zh: '單靠聚合酶挑選鹼基的準確率其實只有十萬分之一，直接複製很快就會讓所有物種變異崩盤；生命疊加「邊寫邊倒退校對」與「寫完再巡檢錯配」三道關卡，層層相乘把錯誤率壓低至十億分之一。極致可靠性來自多層普通濾網串聯相乘，而非幻想單一完美神匠。',
      en: 'Raw base selection errs once every ~100,000 letters—fatal for big genomes—so cells stack immediate proofreading plus post-copy mismatch checks to multiply fidelity down to ~1 in a billion. Cascade modest filters to earn near-perfection.'
    },
    note: {
      zh: '2015 年諾貝爾化學獎即表彰解開錯配修復、鹼基切除與核苷酸切除三大防線的關鍵學者。',
      en: 'Error cascades balance accuracy tightly against retaining just enough occasional mutation to evolve.'
    },
    query: 'DNA replication proofreading mismatch repair error rate billion'
  },
  {
    id: 'mammal-hibernation-telomere-pause',
    title: { zh: '冬眠或低溫低代謝動物常同步減緩端粒磨損與細胞衰老鐘', en: 'Dormancy Slows Aging Clocks' },
    sci: 'Metabolic pause · Telomere care',
    field: { zh: '凍結損耗', en: 'Wear-Rate Pause' },
    tag: 'resilience',
    body: {
      zh: '同樣大小的蝙蝠能活三四十年，壽命幾乎是同體型倉鼠的十倍；除飛行避開地面天敵外，研究亦觀測到定期低溫休眠期間牠們的染色體端粒磨損大幅減緩。生命年齡未必隨日曆等速流逝，更緊密貼合你累積燃燒了多少代謝磨耗。',
      en: 'Tiny hibernating bats outlive equal-sized mice roughly tenfold—helped by safe flight plus seasonal slowdowns pausing cellular telomere erosion across long winters. True structural aging ticks more closely with cumulative wear than wall-clock calendars.'
    },
    note: {
      zh: 'Hoelzl et al. (2016) 在睡鼠與蝙蝠實測顯示部分個體在食物極豐沛或冬眠後甚至能觀察到端粒長度回穩現象。',
      en: 'Active low-stress dormancy shifts somatic maintenance far higher than frantic short-lived rodents.'
    },
    query: 'hibernating bat longevity telomere maintenance aging clock'
  },
  {
    id: 'beaver-dam-patch-sound-cue',
    title: { zh: '河狸一聽見漏水潺潺聲就本能衝過去拿泥巴堵住缺口', en: 'Beaver Leak-Sound Repair Reflex' },
    sci: 'Castor · Acoustic patching',
    field: { zh: '聲控補漏', en: 'Threshold Reflex' },
    tag: 'resilience',
    body: {
      zh: '實驗只要在乾燥草地上放一台音響播放「水流滲漏聲」，河狸就會認真地把音響整台用泥巴與樹枝埋起來。不需要昂貴視覺掃描整座百米大壩，把關鍵指標直接壓縮成單一異常特徵訊號（漏水聲），即可秒速自動補漏防崩塌。',
      en: 'Play running-water audio through a dry loudspeaker near a beaver lodge and beavers dutifully bury the speaker under sticks and mud. Pinpointing one crisp anomaly signature (leak noise) replaces exhaustive manual inspections across long barriers.'
    },
    note: {
      zh: 'Richard (1967) 與後續聲學實驗證實「流水聲」足以當作修復迴路的核心觸發器，即便水根本不在那裡。',
      en: 'Shows both the efficiency and occasional blind spots of ultra-simple anomaly triggers.'
    },
    query: 'beaver running water sound speaker dam repair reflex Richard'
  },
  {
    id: 'mammal-fever-mitochondria-stress',
    title: { zh: '微弱壓力預處理讓細胞提前造滿防護盾迎接真正大衝擊（毒物興奮效應）', en: 'Hormesis: Mild Stress Builds Shield' },
    sci: 'Hormesis · Nrf2 pathway',
    field: { zh: '抗壓鍛鍊', en: 'Hormetic Priming' },
    tag: 'resilience',
    body: {
      zh: '適量運動、短時低氧或少量植物苦素雖會造成輕微細胞氧化壓力，卻剛好喚醒 Nrf2 抗氧化修復總開關，把防禦能力墊高遠超過平靜無壓狀態（毒物興奮效應）。完全無菌零波動的溫室反而養出遇風即倒的脆弱系統。',
      en: 'Short bursts of exertion, mild cold, or bitter plant compounds nudge Nrf2 cleanup switches awake, leaving defenses markedly tougher than serene comfort achieves (hormesis). Absolute zero-stress sanctuaries quietly breed brittle fragilities.'
    },
    note: {
      zh: '但切忌誤解為「越毒越補」：任何有益刺激皆停在窄低劑量窗，越過上限即直接轉為實質中毒損傷。',
      en: 'Crucial caveat: biphasic dose curves flip sharply harmful once intensity exceeds safe recovery margins.'
    },
    query: 'hormesis Nrf2 mild stress resilience adaptive response Mattson'
  },
  {
    id: 'coral-mucus-heat-hardening',
    title: { zh: '部分礁岩硬珊瑚擁有高密度熱休克蛋白預先緩衝短期潮池高溫', en: 'Tide-Pool Coral Heat Hardening' },
    sci: 'Acropora hyacinthus · Front-loading',
    field: { zh: '預載緩衝', en: 'Pre-Loaded Buffers' },
    tag: 'resilience',
    body: {
      zh: '長在淺水潮池每天經歷劇烈退潮暴曬的珊瑚，其熱防護基因平常就處在微開啟「預載」（front-loading）狀態，比起深水溫室同伴更扛得住突發熱浪襲擊。若系統長期面對劇烈尖峰，就把常用防禦模組預先熱機常駐記憶體。',
      en: 'Corals toughened inside daily-baking tide pools keep protective stress genes permanently “front-loaded” at modest standby—shrugging off sharp heatwaves that bleach sheltered lagoon neighbors swiftly. Pre-warm defense crews wherever shocks arrive unannounced.'
    },
    note: {
      zh: 'Barshis et al., PNAS (2013) 揭示薩摩亞潮池珊瑚的這項常駐防熱表現基因策略。',
      en: 'Barshis et al. (2013) tied innate heat resilience to pre-primed baseline transcript profiles.'
    },
    query: 'coral frontloading heat tolerance tide pool Barshis 2013 PNAS'
  },
  {
    id: 'plant-wilting-reversible-turgor',
    title: { zh: '葉片午間微垂其實是聰明的「暫時斷電求援」而非真的壞死', en: 'Midday Wilt Reversible Signal' },
    sci: 'Turgor loss point (TLP)',
    field: { zh: '早期限流', en: 'Soft Load-Shed' },
    tag: 'resilience',
    body: {
      zh: '高溫下午許多草花暫時軟垂貼地，不僅縮小曝曬受熱投影面積減少蒸散，更充當清晰的可逆狀態警示燈提醒內部水勢逼近安全線；傍晚降溫吸水便立刻恢復挺立。比等到管路直接爆裂才發現故障，早一步柔順洩壓降載安全得多。',
      en: 'Afternoon leaves temporarily drooping flatten their sunlit angle to brake evaporation while signaling mounting water tension gently before irreversible vessel cavitation strikes—bouncing upright once cool dusk returns. Early soft throttling beats hard snaps.'
    },
    note: {
      zh: '植物生理學將「膨壓喪失點」（TLP）列為預測跨物種乾旱耐受門檻最可靠的核心指標之一。',
      en: 'Leaf turgor loss point tightly predicts which trees endure intensifying arid climates (Bartlett et al. 2012).'
    },
    query: 'plant turgor loss point midday wilting drought tolerance Bartlett'
  },
  {
    id: 'mammal-muscle-satellite-repair',
    title: { zh: '骨骼肌把專用維修幹細胞貼在肌纖維外膜待機，隨撕裂即時喚醒', en: 'Dormant Muscle Satellite Reserves' },
    sci: 'PAX7+ satellite cells',
    field: { zh: '就地待命', en: 'Local Standby Crew' },
    tag: 'resilience',
    body: {
      zh: '劇烈運動拉傷肌纖維時，身體不需從遙遠骨髓呼叫大軍遠程奔波，因為肌纖維膜下原本就散佈著靜靜休眠的衛星幹細胞，受壓訊號一到立刻就地分裂貼補更粗壯。高衝擊現場旁就該埋著輕量靜默待命維修包。',
      en: 'Rather than shipping repair crews from distant bone marrow after every sprint tear, skeletal muscle parks dormant PAX7+ satellite cells snug right along each fiber membrane to wake, patch, and thicken on site. Embed standby reserves beside heavy load zones.'
    },
    note: {
      zh: '適度負荷撕裂喚醒修復後會產生超量補償（肌肥大），但過度累積未休期微傷則反而耗竭幹細胞庫。',
      en: 'Balanced rest between heavy micro-tears preserves local regenerative pools for decades.'
    },
    query: 'muscle satellite cells PAX7 repair regeneration hypertrophy'
  },
  {
    id: 'bird-feather-molt-staggered',
    title: { zh: '雀鳥換羽左右對稱一根根慢慢換，確保換新裝備時仍能天天正常飛', en: 'Staggered Symmetrical Bird Molt' },
    sci: 'No-downtime flight upgrade',
    field: { zh: '滾動升級', en: 'Rolling Upgrade' },
    tag: 'resilience',
    body: {
      zh: '為了不喪失飛翔躲天敵的能力，多數歌鳥絕不一次脫光所有飛羽，而是左右兩翅對稱、每次只換掉一兩根舊羽，等新羽長齊再換相鄰下一根。高可用系統升級硬體永遠採「小批次對稱滾動發布」，絕不整機停擺裸奔。',
      en: 'Most songbirds stay airborne throughout annual feather swaps by dropping just one matched pair symmetrically per wing at a time—replacing worn blades slowly without losing balance or escape flight. Rolling symmetric upgrades eliminate downtime risk.'
    },
    note: {
      zh: '唯有躲在安全廣闊水域且不急於飛逃的天鵝與鴨類，才敢一次全部換光所有飛羽進入數周無飛期。',
      en: 'Waterfowl enjoying safe lakes afford risky simultaneous drops; woodland birds rarely can.'
    },
    query: 'bird flight feather molt staggered symmetrical flight maintenance'
  },
  {
    id: 'bamboo-synchronous-mast-gamble',
    title: { zh: '整片竹林隔數十年集體開花死亡，是一場極端跨代重啟賭注', en: 'Bamboo Century Flowering Reset' },
    sci: 'Gregarious semelparity · 60–120 yr',
    field: { zh: '高險重置', en: 'Synchronized Reset' },
    tag: 'resilience',
    body: {
      zh: '許多竹種能默默無性蔓延逾一世紀，一旦內部生理時鐘敲響，全球同批竹株甚至跨洲隔海同步開花結籽後全數枯死，用海量種子撐爆鼠鳥食慾以完成極少見的基因洗牌。有時長壽系統仍得面臨難以避開的週期性大重啟。',
      en: 'Even separated across continents, clonal bamboo siblings flower and die simultaneously every 60–120 years—flooding seed predators to sneak fresh genetic mixes ashore. Long-running monocultures eventually cash out for sweeping generational resets.'
    },
    note: {
      zh: '代價是若周圍棲地已遭人為切割縮小（如大熊貓孤立竹林），整片同步枯萎可能瞬間斷糧引爆生態危機。',
      en: 'Historic resets turn lethal whenever modern land clearing traps wildlife with no alternate patch nearby.'
    },
    query: 'bamboo gregarious flowering synchronization death cycle panda'
  },
  {
    id: 'gecko-foot-self-clean-shed',
    title: { zh: '壁虎腳掌不需肥皂洗腳，只要多走幾步路灰塵就會自動抖落', en: 'Gecko Self-Cleaning Dry Steps' },
    sci: 'Contact self-cleaning · Uneven pull',
    field: { zh: '走動自潔', en: 'Dynamic Self-Clean' },
    tag: 'resilience',
    body: {
      zh: '黏性膠帶粘幾粒灰就徹底失效，壁虎腳底的微剛毛卻完全不需舔洗或泡水，只要每邁一步自然滾動撕離，灰塵顆粒與地面的凡得瓦吸力就會比與細小毛尖的吸力更大，使腳底越走越乾淨。讓日常動作本身兼負清除積垢機能。',
      en: 'Tape quits after picking up dust once, yet gecko toes shrug dirt cleanly onto floors simply by walking—particle contact grips wide surfaces harder than spiky seta tips. Self-cleaning motion keeps delicate traction fresh forever with zero washdowns.'
    },
    note: {
      zh: 'Hansen & Autumn, PNAS (2005) 實測就算沾滿微球灰塵的壁虎腳，走完短短數步即恢復近八成原始抓附力。',
      en: 'Hansen & Autumn (2005) showed dirty gecko feet reclaim peak grip naturally inside four rolling steps.'
    },
    query: 'gecko self cleaning dry adhesion Hansen Autumn 2005 PNAS'
  },
  {
    id: 'mammal-sleep-glymphatic-wash',
    title: { zh: '深層睡眠時腦細胞悄悄縮小讓腦脊髓液沖洗白天累積的蛋白垃圾', en: 'Sleep Glymphatic Waste Wash' },
    sci: 'Nedergaard · Interstitial expansion',
    field: { zh: '夜間清洗', en: 'Nightly Flush Cycle' },
    tag: 'resilience',
    body: {
      zh: '小鼠實驗揭露一旦進入深度睡眠，大腦細胞間隙會悄悄張寬逾六成，放進腦脊髓液如夜間清潔車般把清醒時代謝堆積的 β-類澱粉蛋白等廢料沖進淋巴排出。日夜分班跑「高強度產能」與「低壓清污排廢」，是長壽腦袋不阻塞的秘密。',
      en: 'During deep sleep, brain cells shrink slightly to widen interstitial alleys by ~60%, letting cerebrospinal fluid flush out toxic metabolic buildup left behind by waking thought. Separate active compute shifts cleanly from deep rinsing shifts.'
    },
    note: {
      zh: 'Xie et al., Science (2013) 發表「類淋巴系統」發現；後續學界持續精確檢驗人類與小鼠睡眠清除率的測量方法與幅度。',
      en: 'Xie et al. (2013) sparked major research refining exact sleep-clearance fluxes across mammals.'
    },
    query: 'glymphatic system sleep beta amyloid clearance Xie Nedergaard 2013'
  },
  {
    id: 'lobster-molt-endless-growth-risk',
    title: { zh: '龍蝦沒有明確「老死時鐘」，卻最終敗在越長越大後的換殼耗竭', en: 'Lobster Growth–Molt Scaling Trap' },
    sci: 'Negligible senescence limits',
    field: { zh: '規模瓶頸', en: 'Scaling Exhaustion' },
    tag: 'resilience',
    body: {
      zh: '龍蝦與部分龜類在生理上極少隨年齡急劇衰弱（端粒酶持續活躍），理論上似乎長生不老；實情是牠們每年必須脫下變硬的舊殼，體型越大耗能與卡殼失敗率便越高，最終往往死於「升級成本超過體力負荷」。真正拖垮老巨頭的常是擴張摩擦本身。',
      en: 'Lobsters keep cellular telomerase active and age astonishingly slowly—yet endless sizing makes every hard-shell molt exponentially costlier until giant veterans stall mid-upgrade. Giant incumbents perish more often from scaling overhead than rust.'
    },
    note: {
      zh: '許多研究提醒龍蝦並非真的完全不會老化，僅屬「極緩慢老化」（negligible senescence）典型代表。',
      en: 'Exact lifespan remains capped by exponential molt strain, shell disease, and predation rather than pure immortality.'
    },
    query: 'lobster negligible senescence telomerase molt exhaustion aging'
  },
  {
    id: 'octopus-arm-independent-reflex',
    title: { zh: '就算腦部失去聯絡，切下來的章魚觸手依然能自動抓取食物塞向口方向', en: 'Autonomous Arm Reflex Safety' },
    sci: 'Sub-brained peripheral wiring',
    field: { zh: '斷線自治', en: 'Offline Autonomy' },
    tag: 'resilience',
    body: {
      zh: '章魚八隻腕足塞滿全身三分之二的神經元，就算偶爾遭遇斷線失去中樞控制，局部迴路依舊具備精巧抓握、探知毒物與防誤吸自家皮膚（化學辨識）能力。把高頻基礎安全反射下放至末梢，即使母艦失聯邊緣節點也不會癱瘓自傷。',
      en: 'Packing two-thirds of all neurons directly inside arms, detached octopus limbs still crawl, identify edible prey, and refuse to stick to their own skin chemistry. Edge autonomy prevents local chaos whenever central links cut out.'
    },
    note: {
      zh: 'Nesher et al., Current Biology (2014) 發現章魚吸盤能靠自身皮膚特殊化學信號避免在黑暗纏鬥中互相打結黏死。',
      en: 'Self-recognition cues on octopus skin prevent writhing limbs from tangling or biting themselves.'
    },
    query: 'octopus arm self recognition autonomy Nesher 2014 Current Biology'
  },
  {
    id: 'mangrove-propagule-float-month',
    title: { zh: '紅樹林胎生苗還沒脫離母樹就長成耐鹽魚雷，掉進海能漂一年才著陸', en: 'Mangrove Torpedo Seedling Survival' },
    sci: 'Vivipary · Floating propagule',
    field: { zh: '長航耐受', en: 'Extended Transit' },
    tag: 'resilience',
    body: {
      zh: '海邊環境嚴酷，普通小種子落進鹹浪多半淹斃；紅樹林乾脆讓種子留在母體內提前發育成厚實蓄能的綠色小棒（胎生苗），落水後可水平低耗漂流數月不爛，一碰到淺灘泥底便豎直扎根搶灘。面對惡劣冷啟動環境，先在溫室預先充電到半成品再出海。',
      en: 'Bare seeds drown in salty surf, so mangroves pre-grow sturdy starch-loaded seedlings right on parent twigs before launch—drifting horizontally for months across oceans before tipping upright onto shallow mud. Pre-charge assets fully before brutal deployments.'
    },
    note: {
      zh: '一旦前端重端沾觸泥地便會快速抽根固定，同時把剩餘淡水能量迅速拉起第一對葉片。',
      en: 'Gravity balance flips horizontal travelers upright smoothly as soon as shallow water cools root tips.'
    },
    query: 'mangrove viviparous propagule floating dispersal longevity'
  },
  {
    id: 'plant-soil-seed-viability-depth',
    title: { zh: '越小的種子反而能越長久休眠於黑暗土庫靜待開墾', en: 'Small Seeds Last Longer in Soil' },
    sci: 'Seed size vs persistence',
    field: { zh: '低調長存', en: 'Stealth Persistence' },
    tag: 'resilience',
    body: {
      zh: '生態調查發現相較容易被老鼠聞香挖光的巨型核桃與橡實，微細平滑的小草籽反而能無聲滾進深土縫隙躲過啃食，沉眠數十年甚至百年等一次土翻開重見天日。極端長周期潛伏裡，體積小且低存在感反而是最高安全護甲。',
      en: 'Fat acorns attract hungry jays and rodents swiftly, whereas smooth tiny wildflower seeds slip effortlessly down soil cracks to sleep hidden decades until a plow or storm flips them into light. Low-profile modesty stretches survival horizons longest.'
    },
    note: {
      zh: 'Thompson et al. (1993) 跨數十種溫帶草本實測確認「圓滑微小種子」與「持久土壤種子庫壽命」呈高度正相關。',
      en: 'Small compact shapes minimize predation visibility and slip easily below disturbance fronts.'
    },
    query: 'seed size shape soil seed bank persistence Thompson 1993'
  },
  {
    id: 'shark-liver-wound-healing-clean',
    title: { zh: '鯊魚與海豚在充滿細菌海水中遭受巨口撕咬卻極少致命敗血', en: 'Marine Predator Fast Clean Healing' },
    sci: 'Cetacean deep-bite recovery',
    field: { zh: '污境癒合', en: 'Dirty-Zone Healing' },
    tag: 'resilience',
    body: {
      zh: '大白鯊撕扯海豚背部留下臉盆大血洞後，野生海豚沒有無菌繃帶與抗生素卻在數周內奇蹟收口再生平整脂肪層且極少嚴重感染，背後仰賴皮膚黏液與皮下油脂內建抗菌勝肽與極快組織閉合。高污染惡劣場域必須內建自動消毒外衣而非只依賴無菌環境。',
      en: 'Wild dolphins survive basketball-sized shark bites in microbe-rich seawater without sterile stitches or pills—closing massive gaps cleanly inside weeks via antimicrobial skin compounds and tough collagenous fat. Hostile environments require intrinsic sanitation built in.'
    },
    note: {
      zh: 'Zasloff 等免疫學家觀察海豚傷口癒合幾乎缺乏劇烈化膿與神經劇痛反應，顯示海洋脊椎動物獨特防感染演化。',
      en: 'Zasloff (2011) highlighted swift pain-dampened regeneration patterns across wild bottlenose dolphins.'
    },
    query: 'dolphin shark bite wound healing antimicrobial Zasloff 2011'
  },
  {
    id: 'penguin-fasting-lipid-protein-shift',
    title: { zh: '帝王企鵝孵蛋禁食四個月嚴守「先燒肥油再動肌肉」防提早癱瘓', en: 'Fasting Fuel-Phase Protection' },
    sci: 'Phase I/II/III starvation triage',
    field: { zh: '燃料排程', en: 'Fuel Triage' },
    tag: 'resilience',
    body: {
      zh: '雄帝王企鵝頂著零下暴風雪不吃不喝孵蛋逾百天，體內代謝自動切入三段控管：極速消耗醣類後穩穩鎖住蛋白肌肉不動、九成五能量改燒厚實脂肪（Phase II）；唯有脂肪快耗盡前才緊急啟動蛋白分解警訊迫使牠棄蛋返海覓食。嚴格排定消耗先後順序才能熬過超長寒冬。',
      en: 'Fasting four months over ice, emperor penguin dads spare muscle strictly while drawing ~95% of power off thick fat reserves—aborting back to sea only when a looming Phase III protein-burn alarm fires. Consume expendable caches strictly ahead of structural hardware.'
    },
    note: {
      zh: 'Robin et al. (1998) 記錄企鵝如何在體重摔破臨界安全門檻時精準觸發「放棄孵蛋救自身性命」的生理止損信號。',
      en: 'Clear physiological threshold forces departure before starvation ruins future breeding capacity permanently.'
    },
    query: 'emperor penguin fasting phase II III lipid protein Robin'
  },
  {
    id: 'cactus-cam-water-loss-guard',
    title: { zh: '沙漠多肉植物靠厚角質蠟膜把非氣孔蒸散壓近絕對零值', en: 'Zero-Leak Cuticle Sealing' },
    sci: 'Suberin & cuticular wax',
    field: { zh: '封漏優先', en: 'Plug Passive Leaks' },
    tag: 'resilience',
    body: {
      zh: '研究證明許多旱生仙人掌在氣孔緊閉後，表皮總失水速度只有熱帶觀賞植物的數十分之一，全靠數微米厚的晶體蠟質角質層徹底塞死微細漏洞。資源吃緊時第一優先從來不是拚命找新開源，而是把原本漏水的牆壁封到滴水不漏。',
      en: 'Thick crystal-packed waxes coat cactus skins so tightly that passive leak rates plunge orders of magnitude below houseplants—banking every captured drop cleanly inside. Under scarcity, sealing invisible leaks out-earns scrambling for fresh supply.'
    },
    note: {
      zh: '同樣原理也讓植物木栓層（cork / suberin）保護傷口、根系與馬鈴薯塊莖免遭乾涸腐爛。',
      en: 'Same waterproof suberin wax keeps bruised potatoes and aging tree bark intact through winter.'
    },
    query: 'cactus cuticular wax water loss resistance drought adaptation'
  },
  {
    id: 'coral-spawn-cross-depth-hedge',
    title: { zh: '深海暗礁成為淺礁遭受白化災難時的種源避風港（深礁避難假說）', en: 'Mesophotic Deep-Reef Refugia' },
    sci: '30–100 m dimmer cooler belt',
    field: { zh: '深層備援', en: 'Vertical Refugia' },
    tag: 'resilience',
    body: {
      zh: '當海面異常熱浪把十公尺內的淺水珊瑚整片烤白時，水深三十至一百公尺的「中光帶珊瑚礁」因較涼且避開強紫外線暴曬，往往躲過滅頂災難並可能提供部分跨深度幼苗補血。把冷備援藏進環境震盪衰減的深層區域，能撐住表層意外災變。',
      en: 'When surface heatwaves roast shallow reefs snow-white, dimmer cooler mesophotic reefs 30–100 m deeper sometimes dodge peak stress and seed gradual recovery upward. Stash calm secondary reserves away from volatile shallow exposure.'
    },
    note: {
      zh: 'Rocha et al., Science (2018) 謹慎補充：中光帶物種組成與淺礁差異甚大，因此僅能協助「部分共有物種」而非當成忽略淺礁保育的萬靈丹。',
      en: 'Nuance (Rocha et al. 2018): distinct deep-species rosters limit deep rescue capacity—safeguard shallow reefs directly too.'
    },
    query: 'mesophotic coral reef refuge hypothesis Rocha 2018 Science'
  },
  {
    id: 'mammal-fever-sick-behavior',
    title: { zh: '生病時不想動、不想吃、躲起來並非懶惰而是精準的「資源重配」', en: 'Sickness Behavior Reallocation' },
    sci: 'Hart (1988) · Cytokine shift',
    field: { zh: '停工止耗', en: 'Emergency Freeze' },
    tag: 'resilience',
    body: {
      zh: '動物感染後迅速變得嗜睡、沒胃口、拒絕社交，早年被當成病毒拖垮的慘狀，演化醫學揭開這其實是大腦主動下令關閉所有次要耗能專案（覓食、社交、消化）並避開群聚傳染，把全身預算 100% 集中支援發燒與免疫作戰。危機爆發時勇於拉下非核心開關才能早日康復。',
      en: 'Lethargy, appetite loss, and retreat during illness look like passive weakness, yet cytokine alarms purposefully freeze secondary tasks—foraging, mating, socializing—so full energy fuels immune defense while halting contagion. Ruthless prioritization shortens recovery crashes.'
    },
    note: {
      zh: 'Benjamin Hart (1988) 首度系統論證「生病行為」（sickness behavior）是一套跨物種高度保守的適應性應變腳本。',
      en: 'Cross-species program ensuring bodies never waste crucial calories digesting steaks mid-battle.'
    },
    query: 'sickness behavior evolutionary adaptation Benjamin Hart 1988'
  },
  {
    id: 'shark-cartilage-no-fracture',
    title: { zh: '鯊魚以彈性軟骨取代硬脆骨骼，扭彎碰撞後不易脆斷難癒', en: 'Flexible Cartilage Over Brittle Bone' },
    sci: 'Chondrichthyes · Tessellated',
    field: { zh: '柔韌代剛', en: 'Flex Over Snap' },
    tag: 'resilience',
    body: {
      zh: '硬骨雖然剛性高但遭受猛烈扭衝容易斷成兩截失去機能；鯊魚與鰩魚寧可保留輕量柔韌的軟骨骨架並在關鍵承力處鋪上微鈣化方片裝甲（鑲嵌軟骨），既降密度省浮力又能吸收深彎曲不脆裂。在水下衝擊環境，「彎得過且彈性回彈」有時比死硬更安全。',
      en: 'Rigid bones shatter cleanly under sharp shocks; sharks keep flexible cartilage skeletons jacketed in tiny calcified tiles that bend wide and absorb blows while saving weight for buoyancy. Yielding elasticity beats brittle hardness inside fluid jolts.'
    },
    note: {
      zh: '現代防彈插板與柔性運動護具同樣借鑑「柔性基底鋪貼獨立微硬瓷片」的抗碎裂架構。',
      en: 'Tessellated tile jackets mimic flexible composite armor plates across engineering.'
    },
    query: 'shark tessellated cartilage skeleton flexible fracture resistance'
  },
  {
    id: 'seed-dispersal-heteromorphism',
    title: { zh: '同一朵菊科花竟然長出「帶傘飛遠」與「無傘留原地」兩款截然不同種子', en: 'Dimorphic Seeds Hedge Distances' },
    sci: 'Asteraceae · Heterocarpy',
    field: { zh: '遠近雙押', en: 'Local & Far Split' },
    tag: 'resilience',
    body: {
      zh: '許多耐旱菊科雜草既不敢全押本地也不敢全吹向未知遠方：同一個花托邊緣結無翅厚殼種子乖乖留在已知好家園（低風險保底），中央結帶冠毛輕盈種子隨風賭遠方荒地（高報酬探索）。用同一套總部產出兩款風險光譜截然不同的配置。',
      en: 'Many dryland weeds pack twin seed models inside one blossom: heavy wingless outer seeds drop safely into proven parent soil while feathery inner seeds ride gusts chasing virgin ground. Split portfolios cleanly between safe retention and wild bets.'
    },
    note: {
      zh: '這種稱為「異果性」（heterocarpy）的雙保險在沙漠與高度波動地中海氣候植物間特別普遍。',
      en: 'Especially common across variable Mediterranean and steppe annual floras hedging uncertain seasons.'
    },
    query: 'seed heterocarpy heteromorphism dispersal bet hedging Asteraceae'
  },
  {
    id: 'fungal-melanin-spore-longevity',
    title: { zh: '真菌孢子厚壁耐極端乾旱凍結，一等就是數十年伺機萌發', en: 'Fungal Spore Endurance Vault' },
    sci: 'Chlamydospores · Thick wall',
    field: { zh: '極簡包裝', en: 'Hardened Packets' },
    tag: 'resilience',
    body: {
      zh: '環境食物耗盡時，真菌不繼續維持昂貴延伸菌絲，立刻將重要基因與微量糧食收束打包成極厚壁休眠孢子隨風漂蕩等待濕熱窗口。當環境進入長期冷場，把整間工廠折疊壓縮成最輕巧耐磨的「種子壓縮包」靜待解壓。',
      en: 'As nutrients dry out, sprawling fungi fold essential DNA plus tiny rations inside tough, armor-walled spores built to drift unharmed across frost and desert for decades. Pack fragile operations into tiny hardened zip files whenever arenas freeze.'
    },
    note: {
      zh: '炭疽桿菌與枯草桿菌的內孢子（endospores）更是把這種壓縮封裝推升至可扛住沸水與數十萬年沉積的極限。',
      en: 'Bacterial endospores take compression further still—surviving boiling baths and deep geological strata.'
    },
    query: 'bacterial endospore fungal spore dormancy stress survival'
  },
  {
    id: 'plant-systemic-heat-memory',
    title: { zh: '植物會留存短暫幾天的「高溫壓力記憶」讓第二波熱浪少受傷', en: 'Plant Short-Term Heat Memory' },
    sci: 'HSFA2 · Chromatin priming',
    field: { zh: '短期快取', en: 'Short-Term Priming' },
    tag: 'resilience',
    body: {
      zh: '歷經一場略猛的初夏暖波後，阿拉伯芥會在細胞染色質留下可維持數天的記憶標記，讓下次高溫來襲時防禦蛋白開機速度快上好幾倍；但若連續好幾週不再發熱就自動清除免得拖慢平常生長。只給高機率連發危機保留短期熱記憶快取，過期自動釋放。',
      en: 'A sharp early warm spell leaves chromatin bookmarks in Arabidopsis priming faster heat-shield startup for several days—then clears cleanly if cool weather persists so growth rebounds unimpeded. Keep fast-response caches hot briefly, expire gracefully later.'
    },
    note: {
      zh: 'Lämke et al., EMBO J. (2016) 解碼了負責維持這道約五至七天熱記憶窗的關鍵分子鎖 HSFA2。',
      en: 'Lämke et al. (2016) mapped HSFA2 chromatin tags storing transient heat priming windows.'
    },
    query: 'plant heat stress memory HSFA2 chromatin priming Lamke 2016'
  },
  {
    id: 'ecosystem-insurance-portfolio',
    title: { zh: '「多樣性保險效應」：不同物種對壞天氣反應錯開讓總產量更穩', en: 'Biodiversity Portfolio Effect' },
    sci: 'Tilman · Insurance hypothesis',
    field: { zh: '資產分散', en: 'Portfolio Smoothing' },
    tag: 'resilience',
    body: {
      zh: '明尼蘇達草原十年大田實驗證明：混種十六種牧草的樣區，總產量在酷旱年波動幅度遠低於單一種植明星草種，因總有幾種耐旱草在別種枯黃時挺身補位。這與金融投資組合完全同構：低相關的多元元件組隊能大幅壓低整體崩潰標準差。',
      en: 'Decade-long Minnesota prairie trials proved diverse 16-species plots shrug off scorching droughts vastly better than top single-crop monocultures because dry-loving species peak right as moisture lovers stall. Low-correlated diversity stabilizes aggregate yield.'
    },
    note: {
      zh: 'Yachi & Loreau (1999) 與 Tilman et al., Nature (1996) 以嚴謹統計將「生態保險假說」寫進現代保育與農法教材。',
      en: 'Tilman et al. (1996) and Yachi & Loreau (1999) cemented ecology’s exact match to portfolio variance math.'
    },
    query: 'biodiversity insurance hypothesis portfolio effect Tilman 1996'
  },
  {
    id: 'marine-coral-bleach-shade-clouds',
    title: { zh: '自然海洋氣膠雲層遮蔭偶爾替過熱珊瑚爭取到關鍵救命兩度', en: 'Atmospheric Cooling Shields' },
    sci: 'DMS cloud feedback',
    field: { zh: '微幅降溫', en: 'Ambient Buffering' },
    tag: 'resilience',
    body: {
      zh: '部分健康珊瑚礁在強陽光壓力下會釋放二甲基硫（DMS）氣體飄升至海面上方充當雲凝結核，微幅增加局部低雲反射率替自己稍微遮陰降溫。在複雜生態裡，極端高壓往往觸發微妙跨尺度負回饋幫自己拉出一點喘息緩衝。',
      en: 'Sun-stressed reef corals exhale tiny pulses of dimethyl sulfide (DMS) that seed low cloud droplets overhead, slightly dimming lethal rays across shallow beds. Complex coupled habitats occasionally spin faint negative feedbacks softening sharp peaks.'
    },
    note: {
      zh: '學界補充提醒此局部冷卻效應微弱且受全球暖化壓倒，絕無法單靠雲霧自癒替代減碳治理。',
      en: 'Nuance: subtle DMS shading offers modest cushioning yet cannot offset rapid planetary heat surges.'
    },
    query: 'coral reef DMS cloud aerosol shading stress feedback'
  },
  {
    id: 'tree-wind-thigmomorphogenesis',
    title: { zh: '常受強風吹晃的樹苗會主動把樹幹加粗縮矮（觸碰形態發生）', en: 'Wind-Shaken Trees Build Thicker' },
    sci: 'Thigmomorphogenesis · Biosphere 2',
    field: { zh: '抗風鍛鍊', en: 'Stress Calibration' },
    tag: 'resilience',
    body: {
      zh: '亞利桑那州「生物圈二號」封閉玻璃溫室裡沒有風吹，結果種出的樹木雖然長得又高又快，卻因缺乏輕微搖晃訊號忘記加厚應力木質部，沒長多高就紛紛無故折倒。完全隔絕自然輕度摩擦的環境，反而造出缺乏骨骼強度的溫室脆貨。',
      en: 'Trees planted inside sealed windless Biosphere 2 surged tall swiftly—then snapped unexpectedly under their own weight because calm air never whispered the sway cues triggering sturdy wood thickening. Gentle friction calibrates true structural resilience.'
    },
    note: {
      zh: 'Jaffe (1973) 定名此機制為「觸碰形態發生」（thigmomorphogenesis），提醒溫室育苗常須模擬微風輕晃防倒伏。',
      en: 'Named by Jaffe (1973): brief routine sway cues spur stockier, deeper-rooted plants built for real gales.'
    },
    query: 'thigmomorphogenesis wind Biosphere 2 trees collapse stress wood'
  },
  {
    id: 'immune-memory-tcell-fast-recall',
    title: { zh: '經驗記憶 T 細胞駐守皮膚肺臟省去二戰時漫長總部動員等待', en: 'Resident Memory Tissue Guards' },
    sci: 'T_RM cells · Local recall',
    field: { zh: '就地快反', en: 'Forward Staging' },
    tag: 'resilience',
    body: {
      zh: '第一次見識陌生病毒必須花兩週啟動淋巴結查表動員；成功擊退後，身體把一批精銳「組織駐留記憶細胞」直接留駐在肺壁、腸道與皮膚邊界線，下次同敵人再犯幾小時內就能就地殲滅。把已驗證的快取規則派駐在入口邊緣，消弭重複往返總部延遲。',
      en: 'Naive defenses need weeks rallying centrally against brand-new germs; afterward, veteran tissue-resident memory cells park right inside skin and lungs to ambush repeat invaders inside hours. Push verified threat caches straight out to the edge.'
    },
    note: {
      zh: '這也是為何許多黏膜疫苗研究致力喚起鼻腔與呼吸道內駐留 T_RM 細胞而非單看抽血抗體濃度。',
      en: 'Mucosal vaccine designs target resident edge scouts directly to stop spread before systemic infection.'
    },
    query: 'tissue resident memory T cells TRM local immunity edge'
  },
  {
    id: 'mammal-heart-ischemia-precond',
    title: { zh: '極短暫無害缺血預演讓心臟耐受隨後來襲的嚴重阻塞', en: 'Ischemic Preconditioning Buffer' },
    sci: 'Murry et al. (1986) · Heart',
    field: { zh: '預演抗災', en: 'Chaos Rehearsal' },
    tag: 'resilience',
    body: {
      zh: '醫學驚訝發現心臟若先經歷幾分鐘微短暫且無害的血流暫停並恢復，隨即遭遇長達四十分鐘的嚴重阻塞時，心肌壞死面積居然大幅縮小超過一半。小規模、可控、可逆的混沌預演（類似軟體界混沌工程）能喚醒原本沉睡的應急備援路徑。',
      en: 'Brief harmless bursts of restricted blood flow followed by recovery slash heart damage dramatically when a major blockage hits soon after—waking dormant cellular safeguards ahead of crisis. Safe tiny chaos drills surface hidden armor before disasters strike.'
    },
    note: {
      zh: 'Murry et al., Circulation (1986) 首度報導「缺血預適應」，呼應現代分散式系統常做的定期故障演練。',
      en: 'Biological echo of chaos engineering drills rehearsing failover circuits calmly during steady days.'
    },
    query: 'ischemic preconditioning cardioprotection Murry 1986'
  },
  {
    id: 'whale-noise-resilience-plasticity',
    title: { zh: '多條獨立遷徙族群混合的漁場比單一族群更扛得住氣候波動（組合效應）', en: 'Salmon Stock Portfolio Stability' },
    sci: 'Bristol Bay sockeye · Schindler 2010',
    field: { zh: '分散異質', en: 'Stock Diversification' },
    tag: 'resilience',
    body: {
      zh: '阿拉斯加布里斯托灣擁有數百條支流各自獨立適應不同水溫與融冰時序的紅鮭亞族群：這一年冷流勝出、下一年暖支流稱王，使整座海灣總捕獲量百年穩如磐石，遠比單靠水庫養殖的單一明星品系可靠。守住分散微異質亞群就能平抑數十年的氣候大起大落。',
      en: 'Hundreds of subtly distinct Bristol Bay salmon runs peak in different streams and years, keeping total harvests astonishingly steady across shifting ocean decades—unlike fragile single-hatchery rivers. Retaining messy local diversity outperforms chasing one champion strain.'
    },
    note: {
      zh: 'Schindler et al., Nature (2010) 量化指出若缺乏這些多樣支流亞群，當地鮭魚漁業年年劇烈變動率將飆升逾倍並頻繁歇業。',
      en: 'Schindler et al., Nature (2010) showed stock diversity slashes harvest failure risks dramatically.'
    },
    query: 'Bristol Bay sockeye salmon portfolio effect Schindler 2010 Nature'
  },
  {
    id: 'plant-root-aerenchyma-flood-pipe',
    title: { zh: '水稻在淹水時主動讓部分根細胞「受控自殺」挖出空心通氣管', en: 'Rice Flood-Triggered Air Pipes' },
    sci: 'Lysigenous aerenchyma · PCD',
    field: { zh: '犧牲築路', en: 'Hollow-Out Salvage' },
    tag: 'resilience',
    body: {
      zh: '一旦田地積水缺氧，水稻與玉米根部主動犧牲一圈皮層細胞自溶騰空，改造成一路連通葉面到根尖的內部換氣軟管，既保命又省掉額外能量需求。當通道被外部水災封死，從內部優雅捨棄次要模組打通救命氧道。',
      en: 'When floods choke soil oxygen, rice and corn roots trigger tidy programmed death across rings of inner cortex cells—carving open internal air snorkels piping leaf oxygen downward nonstop. Shedding internal filler carves lifelines inside choked frames.'
    },
    note: {
      zh: '乙烯激素在缺氧積水處快速累積無法逸散，恰充當點燃「挖空打洞」程序的精準開關。',
      en: 'Trapped ethylene gas alerts submerged cells automatically whenever surrounding pores drown.'
    },
    query: 'rice root aerenchyma ethylene programmed cell death flooding'
  },
  {
    id: 'lichen-respiration-dry-off',
    title: { zh: '乾旱地區的捲尾蝸牛與蛙類懂得鑽進白蟻丘或地鼠廢棄洞借蔭過關', en: 'Commensal Shelter Borrowing' },
    sci: 'Burrow microclimate refuge',
    field: { zh: '借殼避難', en: 'Borrowed Shelters' },
    tag: 'resilience',
    body: {
      zh: '澳大利亞森林野火與北美熱浪中，上百種不會挖洞的小蜥蜴、蛙類與昆蟲迅速鑽進袋熊或土撥鼠留下的深層地洞逃生，死亡率遠低於露宿地表同伴。關鍵韌性不必每個人自己從零造防空洞，學會共享或寄宿現存穩固避難所即可保命。',
      en: 'Across raging bushfires and scorching spells, countless non-digging lizards, frogs, and beetles crowd safely inside deep burrows dug by wombats and tortoises. Survival rarely demands owning custom bunkers—sharing sturdy existing infrastructure saves multitudes.'
    },
    note: {
      zh: 'Pike & Mitchell (2013) 與後續野火相機實證囊袋熊洞穴在澳洲林火後成為超過十數種野生動物的共用諾亞方舟。',
      en: 'Wombat burrows double as thriving community bomb shelters through intense Australian bushfires.'
    },
    query: 'wombat burrow wildfire refuge commensal species shelter'
  },
  {
    id: 'ant-nest-sand-flood-drain',
    title: { zh: '雨林行軍與樹棲物種遇暴雨自動把水導入疏水層而非硬堵', en: 'Hydrophobic Drainage Design' },
    sci: 'Porous water-shedding shells',
    field: { zh: '疏勝於堵', en: 'Drain Over Dam' },
    tag: 'resilience',
    body: {
      zh: '許多多雨地區白蟻丘與葉下蜘蛛巢絕不傻傻拿實心泥壁死擋傾盆豪雨，而刻意留出多孔排水斜坡與外層蠟質疏水簷，順勢把水引開不積留核心。強壓總愛往縫隙鑽，設計優雅的排卸路徑永遠比無止境補漏牆牢靠。',
      en: 'Rainforest nests and mounds avoid solid water traps, leaning instead on sloped eaves, waxed hoods, and porous drains channeling torrents swiftly away from fragile brood. Routing fierce surges harmlessly past beats fighting hydrostatic pressure head-on.'
    },
    note: {
      zh: '這也正是現代海綿城市透水鋪面與傳統斜屋頂建築歷經數千年驗證的共通原則。',
      en: 'Mirrors sponge-city bioswales and steep overhanging eaves across humid vernacular architecture.'
    },
    query: 'termite mound hydrophobic drainage umbrella rainforest rain'
  },
  {
    id: 'bat-white-nose-immune-wake',
    title: { zh: '冬眠動物若在寒冬頻頻被驚醒，會因耗盡脂肪在開春前陣亡', en: 'Interrupted Recovery Kills Reserves' },
    sci: 'Pseudogymnoascus · Arousal drain',
    field: { zh: '保護休眠', en: 'Guard Downtime' },
    tag: 'resilience',
    body: {
      zh: '侵襲北美數百萬隻蝙蝠的白鼻症真菌並非直接毒殺宿主，而是刺激牠們在冰天雪地裡反覆提前甦醒理毛消耗珍貴脂肪，導致還沒等到春天昆蟲出現就活活餓死。在最脆弱的蓄能復原窗期裡，看似無害的高頻小干擾足以抽乾整份生存本金。',
      en: 'White-nose fungus kills hibernating bats indirectly by irritating them awake too frequently in midwinter, burning scarce fat stores on pointless rewarms long before spring insects arrive. Petty recurring interruptions drain tight recovery runways fatally.'
    },
    note: {
      zh: '單次從 5°C 冬眠回溫至 37°C 所燃燒的熱量，往往抵得上安靜續睡整整好幾週的消耗。',
      en: 'Each needless cold-weather reboot burns calories worth weeks of quiet steady dormancy.'
    },
    query: 'bat white nose syndrome arousal fat depletion hibernation'
  },
  {
    id: 'octopus-camo-break-outline',
    title: { zh: '章魚與蝶魚不追求完全隱身，而是用高對比色塊「打碎輪廓邊界」', en: 'Disruptive Outline Camouflage' },
    sci: 'Cott (1940) · False edges',
    field: { zh: '破壞輪廓', en: 'Break Silhouettes' },
    tag: 'resilience',
    body: {
      zh: '在背景不斷變化難以完美複製的複雜礁岩裡，比起追求零色差隱形，許多魚與蛙改在身上畫出橫切眼睛與身體邊緣的高對比色帶，讓掠食者大腦辨識系統無法把牠拼回完整「獵物外廓」。掩護核心弱點時，打斷可辨識的邊界特徵常比追求絕對隱形容易百倍。',
      en: 'Rather than matching every pebbled backdrop seamlessly, butterflies, octopuses, and reef fish slash bold contrasting bands across edges and eyes so predator vision fails to stitch a recognizable silhouette. Scrambled contours defeat detectors faster than perfect paint.'
    },
    note: {
      zh: '自然史學家 Hugh Cott (1940) 系統歸納「破壞性色斑」，甚至直接影響了兩次大戰軍艦的眩惑迷彩設計。',
      en: 'Classic principle guiding visual camouflage from reef corals straight to naval dazzle patterns.'
    },
    query: 'disruptive coloration camouflage silhouette breaking Cott 1940'
  },
  {
    id: 'tree-compartmentalization-codit',
    title: { zh: '大樹無法治癒腐爛，只能建起四道化學隔牆把病菌永遠鎖死在內圈', en: 'CODIT: Wall Off Unfixable Rot' },
    sci: 'Shigo · Compartmentalization',
    field: { zh: '築牆封存', en: 'Wall-Off Strategy' },
    tag: 'resilience',
    body: {
      zh: '動物受傷能搬走死肉長出新皮，但百年巨木對已經蛀爛的老木質幾乎無法更換；於是樹木會沿着上、下、內、外立刻分泌樹脂與酚類拉起四道防禦高牆（CODIT），寧可把中心空心腐朽永久封死也不讓真菌擴散進外側年輕形成層。修不好的舊傷就立刻築防火牆隔離封存。',
      en: 'Trees never heal dead inner wood—instead they throw up four chemical barrier walls (CODIT) sealing fungus permanently inside isolated pockets so living outer rings keep climbing safely for centuries. Quarantine unfixable legacy rot cleanly.'
    },
    note: {
      zh: '森林病理學家 Alex Shigo 提出著名的「樹木損傷隔間化理論」（CODIT），徹底改變現代修剪樹木的觀念。',
      en: 'Shigo’s CODIT model transformed arboriculture—showing clean branch-collar cuts help walls close tight.'
    },
    query: 'CODIT compartmentalization of decay in trees Alex Shigo'
  },
  {
    id: 'tardigrade-dsup-dna-shield',
    title: { zh: '水熊蟲專屬蛋白 Dsup 像透明護套般貼包染色體抵禦輻射裂解', en: 'Tardigrade Dsup DNA Coating' },
    sci: 'Ramazzottius varieornatus',
    field: { zh: '緊身護套', en: 'Direct Shielding' },
    tag: 'resilience',
    body: {
      zh: '除了玻璃態停機，部分水熊蟲還演化出一種無定形柔軟蛋白 Dsup，能如緩衝保鮮膜般輕貼在自家 DNA 雙股外圍吸收有害自由基攻擊，大幅壓低斷裂率。高價值不可重來的核心資產，值得配上一件貼身防護外套。',
      en: 'Alongside glassy dormancy, Ramazzottius tardigrades wrap chromatin gently in a flexible shield protein (Dsup) that sweeps away radiation-spawned hydroxyl radicals right before strands snap. Wrap irreplaceable core code in custom padded sleeves.'
    },
    note: {
      zh: 'Hashimoto et al., Nature Communications (2016) 嘗試將 Dsup 轉殖進培養人類細胞後竟也顯著壓低約四成 X 光 DNA 損傷。',
      en: 'Inserting tardigrade Dsup into human cultured cells trimmed radiation DNA breaks noticeably.'
    },
    query: 'tardigrade Dsup damage suppressor protein Hashimoto 2016'
  },
  {
    id: 'coral-bleach-deep-recovery-seed',
    title: { zh: '森林野火後的灰燼雖黑卻恰好給新生幼苗滅盡病菌兼鋪好礦肥', en: 'Ash-Bed Sterilized Restart' },
    sci: 'Post-fire nutrient surge',
    field: { zh: '災後沃土', en: 'Restart Dividends' },
    tag: 'resilience',
    body: {
      zh: '高強度野火燒光枯草與競爭灌木後，表面鋪滿的草木灰迅速釋放鹼性鉀鈣礦質並短暫熱消毒了表層有害真菌孢子，讓預留種子的先鋒花草迎來難得豐收期。毀滅與滋養常是一枚硬幣的兩面，關鍵在於誰預先準備好了重啟種子。',
      en: 'Cooling wildfire ash neutralizes soil acidity, unlocks locked potassium and phosphorus, and pasteurizes surface pathogens—handing waiting pioneer seeds a surprisingly fertile clean desk. Turmoil rewards whoever packed restart seeds ahead.'
    },
    note: {
      zh: '當然若野火受人為氣候變遷推升至過於熾烈頻繁，反而會徹底燒死地下種子與真菌造成荒漠化。',
      en: 'Extreme unnatural megafires overshoot helpful windows, baking living soil horizons sterile.'
    },
    query: 'post wildfire ash bed nutrient surge pioneer germination ecology'
  },
  {
    id: 'immune-innate-fast-adaptive-slow',
    title: { zh: '雙速免疫系統：笨而快的先天部隊先頂三天，慢而準的特種部隊再收尾', en: 'Two-Speed Innate & Adaptive Defense' },
    sci: 'Fast generalist + slow specialist',
    field: { zh: '雙速防線', en: 'Two-Speed Shield' },
    tag: 'resilience',
    body: {
      zh: '人類面對陌生病毒若全等抗體量身訂做，一星期內就會喪命；因此身體並行兩支隊伍：反應僅數分鐘但粗糙的先天免疫（發炎／巨噬細胞）先死守前線爭取時間，讓需要十天編寫高精準密碼的適應性抗體部隊完工清場。快糙防線買下慢精武器完工的時間。',
      en: 'Custom antibodies take days to tune, so bodies pair dumb instant innate guards arriving in minutes to hold the line with slow precision adaptive fleets arriving later to clear pathogens cleanly. Fast blunt shields buy time for tailored surgical fixes.'
    },
    note: {
      zh: '此「快而粗＋慢而精」雙速架構成熟度極高，與安全工程的通用速率限制搭配人工精準審查如出一轍。',
      en: 'Matches fast blunt rate-limiters stalling floods while bespoke patch rules build behind them.'
    },
    query: 'innate vs adaptive immunity two speed defense cooperation'
  },
  {
    id: 'whale-noise-mask-pause',
    title: { zh: '遇見強噪音干擾時，動物會聰明拉長等待靜默期或改寫頻率保住完整訊息', en: 'Acoustic Burst-Wait Resilience' },
    sci: 'Intermittent noise gaps',
    field: { zh: '隙縫重傳', en: 'Gap-Timed Retry' },
    tag: 'resilience',
    body: {
      zh: '城市鳥類、青蛙與海豚面對忽高忽低的汽車與輪船轟鳴時，不會一味狂喊失聲，而是自動抓住車流停頓與風浪落空的短暫安靜縫隙補傳關鍵封包。通道充滿陣發噪音時，聰明的間歇重傳遠勝暴力拉高功率。',
      en: 'Amid roaring traffic or passing cargo ships, urban songbirds, frogs, and dolphins slip critical signals into quiet pauses between bursts rather than shouting hoarsely through walls of clamor. Timing retries cleanly beats blasting brute power.'
    },
    note: {
      zh: '這種動態時隙切換策略在現代 Wi-Fi 與行動通訊跳頻重傳協定裡同樣屬於基本配備。',
      en: 'Mirrors listen-before-talk retry pacing across congested wireless channels.'
    },
    query: 'bird whale gap detection noise timing acoustic masking'
  },
  {
    id: 'tardigrade-hydrostatic-tunnel-tun',
    title: { zh: '水熊蟲進乾燥休眠時主動收縮成緊實圓桶形「tun 態」鎖住結構應變', en: 'Tardigrade Tun Compact Armor' },
    sci: 'Milnesium · Tun geometry',
    field: { zh: '幾何封存', en: 'Compact Lockdown' },
    tag: 'resilience',
    body: {
      zh: '面臨劇烈乾旱前，水熊蟲把八條胖腿內縮將體表壓縮成最小接觸面積的圓桶狀「tun 態」，搭配細胞內海藻糖與無定形蛋白共同鎖緊膜結構以免碎裂。遇到難以硬撐的長期風暴，先收攏多餘外伸肢體並切換緊湊待機形貌。',
      en: 'Before drying out completely, tardigrades tuck legs inward into tight barrel-like “tuns” that shrink exposed area while glassy proteins freeze delicate membranes intact. Pull protruding limbs home tightly whenever harsh pauses approach.'
    },
    note: {
      zh: '復水時只需簡單物理滲透膨脹數十分鐘至幾小時便自動撐開八腿回復日常漫遊。',
      en: 'Simple water influx unfolds compact tuns smoothly back into walking form in under an hour.'
    },
    query: 'tardigrade tun state anhydrobiosis compaction survival'
  },
  {
    id: 'hydra-negligible-senescence-stem',
    title: { zh: '淡水水螅幾乎不會老化，全靠三套持續更新的幹細胞線性流水線', en: 'Hydra Endless Stem-Cell Renewal' },
    sci: 'Hydra vulgaris · FoxO factor',
    field: { zh: '永恆換新', en: 'Perpetual Refresh' },
    tag: 'resilience',
    body: {
      zh: '淡水水螅體長僅幾毫米，實驗追蹤數年死亡率幾乎完全不隨年齡攀升，秘訣在於轉錄因子 FoxO 推動體內幹細胞不斷往兩端推擠並汰除老舊體細胞，讓整具軀幹永遠處在「剛出廠」年輕態。沒有不可替換的老零件，時間就難寫下衰老債。',
      en: 'Tiny freshwater hydras keep death rates nearly flat across years because relentless FoxO-driven stem streams constantly push aging skin off extremities—keeping every cell young. Systems lacking trapped permanent parts largely dodge classic aging curves.'
    },
    note: {
      zh: 'Schaible et al., PNAS (2015) 連續八年追蹤逾兩千隻水螅，確認其年齡相關死亡曲線幾乎呈水平直線。',
      en: 'Schaible et al. (2015) verified negligible aging over eight years of controlled Hydra cohorts.'
    },
    query: 'Hydra vulgaris negligible senescence FoxO stem cell Schaible 2015'
  },
  {
    id: 'gecko-tail-fracture-plane-pre',
    title: { zh: '蜥蜴尾巴並非隨機扯斷，而是預先刻好「微栓塞＋平滑折痕線」防失血過多', en: 'Pre-Scored Tail-Drop Break Planes' },
    sci: 'Autotomy fracture planes',
    field: { zh: '預設熔斷', en: 'Pre-Scored Fuses' },
    tag: 'resilience',
    body: {
      zh: '壁虎與蜥蜴尾椎骨中央天生留著一條垂直弱化骨折線，且血管周圍藏有括約肌環：被咬瞬間只須微微收縮即順折痕俐落脫落並秒速止血，避免傷口撕扯進骨盆腔致命。懂得預先設計好「最安全斷點」的模組，災難來時才能無痛割離。',
      en: 'Lizard tail vertebrae hide pre-scored split seams ringed by muscular blood-shutoff cuffs: when grabbed, one twitch snaps smoothly right along the safe line with minimal bleeding. Engineer clean break-away fuses ahead of unpredictable impact.'
    },
    note: {
      zh: 'Bakkegard & Rhea 等研究揭示部分壁虎甚至只在抓力越過臨界強度閾值時才引爆骨折面，避免平常爬樹誤掉尾巴。',
      en: 'Built-in force thresholds ensure tails detach under real predator bites while surviving rough branches.'
    },
    query: 'lizard caudal autotomy pre-scored fracture plane sphincter bleeding'
  },
  {
    id: 'plant-heat-shock-chaperone-refold',
    title: { zh: '熱休克蛋白充當細胞「折疊救護員」，專門把被高溫烤歪的蛋白拉回正形', en: 'Chaperone Proteins Fix Misfolds' },
    sci: 'Hsp70 / GroEL molecular cage',
    field: { zh: '就地修復', en: 'Refolding Rescue' },
    tag: 'resilience',
    body: {
      zh: '蛋白質遇高溫容易糾結變形成無用甚至有毒凝塊；細胞常備 GroEL/Hsp70 桶狀分子伴侶，一把抓起扭曲蛋白塞進隔離安全室遮蔽雜訊幫牠重新正確摺疊復活，省掉整條敲掉重寫的巨耗能。在故障早期拉進安全沙盒修正比徹底報廢重製省事得多。',
      en: 'Heat twists working proteins into tangled useless clumps, so cells rush misfolds into hollow chaperone chambers (like GroEL) shielded from crowds to refold cleanly intact—saving steep rebuild costs. Isolate glitches early for calm reset over wholesale demolition.'
    },
    note: {
      zh: '部分頑固無法救回的損傷蛋白才轉送蛋白酶體（proteasome）切碎回收胺基酸原料。',
      en: 'Unfixable misfolds pass smoothly onward to proteasome shredders for clean amino-acid salvage.'
    },
    query: 'heat shock protein chaperone GroEL Hsp70 protein refolding'
  },
  {
    id: 'immune-complement-cascade-check',
    title: { zh: '先天補體系統用「常駐微滴漏監測」秒速鎖定異物，卻靠自身膜標記免遭誤傷', en: 'Complement Watchdog Self-Shield' },
    sci: 'C3 tick-over · Factor H',
    field: { zh: '預設警巡', en: 'Tick-Over Patrol' },
    tag: 'resilience',
    body: {
      zh: '人體血液裡隨時流動著補體蛋白 C3，刻意用極慢速度不斷「隨機水解」微試探周圍所有表面：一旦碰上沒貼自家保護通行證（唾液酸/Factor H）的陌生細菌就瞬間爆量包圍打洞，碰上自家細胞則秒速熄滅。寧可常駐低功耗隨機抽檢，配合明確自我認證盾牌。',
      en: 'Blood complement proteins maintain constant low-level “tick-over” probes landing everywhere: bare alien microbes trigger instant punching swarms while host cells flash Factor H badges to disarm probes safely. Low-cost background probing catches stealth intrusions fast.'
    },
    note: {
      zh: '一旦 Factor H 等自身認證標記缺陷（如非典型溶血尿毒症），這套超敏感巡邏隊便會瞬間誤炸自身腎血管。',
      en: 'Flawed self-badges unleash ferocious friendly fire, underscoring tight trust-key calibration.'
    },
    query: 'complement system C3 tick-over Factor H self recognition'
  },
  {
    id: 'octopus-ink-cloud-sensory-decoy',
    title: { zh: '章魚與烏賊的墨汁不只是黑煙幕，還混合「假自己輪廓＋麻醉嗅覺分子」雙重脫身', en: 'Cephalopod Decoy Ink Pseudomorph' },
    sci: 'Melanin + Tyrosinase + Mucus',
    field: { zh: '誘餌掩護', en: 'Sensory Decoy' },
    tag: 'resilience',
    body: {
      zh: '逃生時烏賊噴出的濃墨混有黏液形成與自己尺寸相當的「假烏賊團」（pseudomorph），同時內含干擾鯊魚與海鰻嗅覺受體的化學物質。最高效的撤退不單是蒙住敵人雙眼，還要丟下一具能吸走對方注意力的廉價假目標。',
      en: 'Escape squids eject dense mucus-bound ink blobs shaped like phantom silhouettes laced with molecules that numb predator smell receptors—buying precious split seconds to jet away clear. Cheap convincing decoys outsmart blind smoke clouds alone.'
    },
    note: {
      zh: 'Wood et al. (2008) 記錄龍蝦與魚類碰見烏賊墨汁中的化學干擾劑會顯著降低繼續追獵意願。',
      en: 'Derby (2014) synthesized how ink simultaneously disrupts visual tracking, taste, and olfaction.'
    },
    query: 'cephalopod ink pseudomorph olfactory decoy defense Derby 2014'
  },
  {
    id: 'coral-mollusk-pearl-encapsulation',
    title: { zh: '珍珠其實是母貝遭遇「排不出來的異物」時改採層層包膜隔離的安全方案', en: 'Pearl Encapsulation Quarantine' },
    sci: 'Nacreous foreign-body seal',
    field: { zh: '包覆隔離', en: 'Encapsulate Risk' },
    tag: 'resilience',
    body: {
      zh: '一粒沙或寄生蟲鑽入軟體動物殼肉之間若排不出來又會磨傷器官，牡蠣乾脆啟動分泌機一層層塗抹平滑珍珠質把它死死包圓隔離成光滑珠子，不再刮傷內臟。當問題既無法消除又無法外排，改用平滑無害的防護膜封存起來是最務實的容錯。',
      en: 'When stubborn grit or tiny parasites lodge deep inside soft mantle tissue beyond flushing out, oysters wrap the intruder in smooth concentric pearl coats—neutralizing sharp friction safely for life. Seal unremovable flaws cleanly inside harmless shells.'
    },
    note: {
      zh: '類似機制在人類肺部面對結核桿菌時也會構築石灰化肉芽腫（granuloma）將無法根除病原封鎖隔離。',
      en: 'Human lungs mirror this isolation trick by walling off persistent microbes inside calcified granulomas.'
    },
    query: 'pearl formation foreign body encapsulation nacre mollusk'
  },
  {
    id: 'seed-polyembryony-multiple-shots',
    title: { zh: '柑橘與松樹偶爾在單一顆種子內塞進多顆胚胎，就算一顆受損仍有備胎萌發', en: 'Seed Polyembryony Spare Embryos' },
    sci: 'Citrus · Multi-embryo hedge',
    field: { zh: '單殼多備', en: 'Multi-Seed Hedge' },
    tag: 'resilience',
    body: {
      zh: '許多柑橘與裸子植物在同一個種皮裡同時孕育多份胚胎，常混搭「一份有性雜交變異版＋幾份與母樹相同的無性複製版」：如果突發環境變異雜交敗北，穩健複製胚立即補位發芽。同一個高成本容器裡裝雙保險，大幅壓低空白損耗。',
      en: 'Citrus seeds commonly pack several embryos inside one sturdy shell—often blending a novel sexual bet beside steady clonal backups of the mother. Bundling multiple redundant starts into one expensive hull slashes germination failure rates sharply.'
    },
    note: {
      zh: '園藝嫁接與育種者常特別辨識並淘汰較弱的雜交胚，或反之挑選單一雜交苗培育全新水果品系。',
      en: 'Explains why planting one tangerine pip occasionally sprouts twins or triplets from a single coat.'
    },
    query: 'polyembryony citrus pine spare embryo germination resilience'
  },
  {
    id: 'mammal-vascular-vasodilation-shunt',
    title: { zh: '失血休克時身體主動「切斷四肢與腸道血流」把僅剩血壓全鎖給心腦保命', en: 'Shock Triage Blood Shunting' },
    sci: 'Centralization · Sympathetic clamp',
    field: { zh: '優先限電', en: 'Load Shedding' },
    tag: 'resilience',
    body: {
      zh: '發生嚴重創傷大失血時，交感神經毫秒內收縮皮膚、手指與消化道血管，將僅餘血液強行集中保護大腦與心肌這兩座核心主機不致斷電死亡。面對急劇枯竭的關鍵資源，平均主義會害全體同時崩潰，立即斷掉非關鍵負載才是生機。',
      en: 'During severe hemorrhage, bodies slam peripheral valves shut—chilling skin and pausing digestion instantly so scarce pressure stays glued exclusively on heart and brain cores. Fair sharing kills everyone in steep crashes; ruthless load-shedding rescues vital cores.'
    },
    note: {
      zh: '當然若失血時間過長未補血，長期被斷電的腎臟與腸道仍會蒙受缺血損傷，突顯急診處置只買下寶貴黃金窗期。',
      en: 'Triage shunts buy short rescue windows before starved peripheral organs accumulate ischemic debt.'
    },
    query: 'hemorrhagic shock vasoconstriction vital organ blood shunting'
  },
  {
    id: 'arctic-moss-rejuvenation-400yr',
    title: { zh: '冰川退縮暴露出冰封四百年的古老苔蘚竟重新抽綠，證明「低溫暫存」奇效', en: '400-Year Frozen Moss Revival' },
    sci: 'La Farge et al., PNAS (2013)',
    field: { zh: '極凍復甦', en: 'Deep Cold Archive' },
    tag: 'resilience',
    body: {
      zh: '加拿大北極小冰河退卻後，科學家將壓在厚冰層下長達四百年的凍黑苔蘚帶回溫室澆水，沒想到它竟從看似徹底死亡的莖頂奇蹟重新抽出嫩綠新枝。低溫隔絕氧氣與雜菌破壞，讓無複雜內臟的簡約結構變成可跨越數世紀的冷凍備份檔。',
      en: 'Retreating Arctic glaciers exposed blackened mosses entombed beneath thick ice for 400+ years—yet fragments sprouted fresh bright shoots inside warm labs without cloning tricks. Cold anoxic isolation preserves simple robust modules straight across centuries.'
    },
    note: {
      zh: '後續南極實驗更將跨千年永凍土古老苔蘚（Roads et al. 2014）成功復活，刷新多細胞植物休眠紀錄。',
      en: 'Antarctic core studies later revived intact moss tissue locked frozen for over 1,500 years.'
    },
    query: '400 year frozen moss regeneration glacier La Farge 2013 PNAS'
  },
  {
    id: 'pine-bark-self-prune-lower',
    title: { zh: '老齡大樹自動讓曬不到陽光的低處枯枝乾死斷落，減少風阻與火梯風險', en: 'Tree Self-Pruning Deadwood Ladder' },
    sci: 'Cladoptosis · Crown lift',
    field: { zh: '自動剪枝', en: 'Self-Pruning' },
    tag: 'resilience',
    body: {
      zh: '成熟松樹與桉樹會果斷截斷底部陰影區不再回本的老枝，讓它們乾脆脫落使樹冠向上抬升：一來省掉白養虧損資產的維護水分，二來切斷地表野火沿低枝爬上樹冠的「火梯」。定期乾淨剪除低效能歷史包袱，更能守住主體安全。',
      en: 'Maturing pines and eucalypts starve shaded lower limbs deliberately until they drop off clean—stopping maintenance leaks while erasing “ladder fuels” that would carry ground fires into living crowns. Pruning stale limbs slashes both burn rate and fire risk.'
    },
    note: {
      zh: '林業與防火管理也常模仿這套機制進行「人工修枝疏伐」，阻斷地表火升級為毀滅性樹冠火。',
      en: 'Foresters mimic natural self-pruning deliberately to halt ground flames from climbing crowns.'
    },
    query: 'tree self pruning lower branches fire ladder cladoptosis'
  },
  {
    id: 'mammal-redundant-kidney-lung-pair',
    title: { zh: '雙腎、雙肺與雙側腦半球內建近對稱備援，單側報銷也能維持日常生存', en: 'Bilateral Paired Organ Redundancy' },
    sci: 'Functional reserve margin',
    field: { zh: '雙機備援', en: 'Dual-Node Reserve' },
    tag: 'resilience',
    body: {
      zh: '多數脊椎動物把關鍵過濾與交換器官配置成雙份對稱備援，就算失去一顆腎臟或單邊肺葉，剩下那側代償擴張後依然足夠支撐正常生命週期。看似平常浪費一半體積的「閒置餘裕」，在意外創傷來臨那一天值回百倍票價。',
      en: 'Pairing vital filters like kidneys and lungs keeps animals running smoothly even after losing an entire side—the remaining partner expands output to hold normal life. Everyday “excess capacity” pays infinite dividends on the one day disaster visits.'
    },
    note: {
      zh: '實際上人體單顆健康腎臟僅靠剩餘約三成功能也能勉強維生，彰顯演化對核心維生器預留的驚人安全係數。',
      en: 'Massive built-in safety factors routinely outlast minor wear without triggering immediate failure.'
    },
    query: 'paired organ redundancy kidney reserve safety factor evolution'
  },
  {
    id: 'coral-bleach-heterotrophic-backup',
    title: { zh: '平時靠藻類供糖的珊瑚一旦遇見高溫白化，立刻轉靠觸手吃浮游肉類度過危機', en: 'Coral Heterotrophic Switch Backup' },
    sci: 'Mixotrophy · Dual-mode fuel',
    field: { zh: '雙模供能', en: 'Dual-Fuel Switch' },
    tag: 'resilience',
    body: {
      zh: '許多礁岩珊瑚不只養共生藻靠陽光「喝甜糖」，還保留原始捕食觸手；高溫導致共生藻流失白化期間，具備強健異營捕食能力的珊瑚能迅速提高吃肉比例補回能量，大幅拉高存活率。擁有兩套互不重疊能源供應鏈的混血架構，斷了一條仍撐得住。',
      en: 'Sunlit corals bank sugars from algae in normal seas yet keep sticky tentacles active—switching sharply to eating drifting plankton during bleaching droughts to ride out missing solar meals. Dual independent fuel sources buffer sudden outages far better than one.'
    },
    note: {
      zh: 'Grottoli et al., Nature (2006) 實測證實能在白化後切換至「異營捕食」的物種復原力遠勝純依賴光能者。',
      en: 'Grottoli et al., Nature (2006) proved heterotrophic switching slashes post-bleaching mortality dramatically.'
    },
    query: 'coral bleaching heterotrophic feeding recovery Grottoli 2006'
  },
  {
    id: 'mammal-fever-cell-apoptosis-clean',
    title: { zh: '細胞發現壞掉無法修復時主動啟動整齊「凋亡打包」（Apoptosis），免炸裂傷及鄰居', en: 'Tidy Apoptosis vs Messy Necrosis' },
    sci: 'Programmed cell death · Blebbing',
    field: { zh: '優雅退場', en: 'Graceful Teardown' },
    tag: 'resilience',
    body: {
      zh: '細胞被暴力撕碎（壞死）會噴灑發炎毒素毒害四周健康同伴；受到無可挽回損傷時，健康細胞選擇啟動乾淨的「程式化凋亡」，自行濃縮包裹進小泡讓清潔巨噬細胞平靜吞收不留疤。設計任何複雜組件時，都要寫好優雅安靜的退場腳本。',
      en: 'Violent cell rupture spills corrosive juices injuring innocent neighbors; orderly apoptosis neatly shrinks and bags dying parts so cleanup crews swallow debris free of collateral fire. Graceful teardown scripts prevent local retirements from poisoning crowds.'
    },
    note: {
      zh: '這套優雅退場機制同時也負責塑造胚胎發育中手指分開等精細雕刻工程。',
      en: 'Identical clean pruning carves separated fingers out of early webbed embryonic paddles.'
    },
    query: 'apoptosis vs necrosis programmed cell death tissue homeostasis'
  },
  {
    id: 'bird-feather-wax-oil-barrier',
    title: { zh: '水鳥定期分泌尾脂腺蠟油塗遍全身羽縫，兼做防水、抑菌與軟化抗脆', en: 'Preen Oil Multi-Barrier Coating' },
    sci: 'Uropygial gland · Hydrophobic coat',
    field: { zh: '日常保養', en: 'Routine Coating' },
    tag: 'resilience',
    body: {
      zh: '企鵝、鴨子與信天翁每天花大量時間把尾脂腺油脂一層層抿遍羽毛：這薄層不僅鎖死水氣防止失溫沉水，更混有抑菌抗真菌化合物護羽不斷裂。極少戲劇性搶修的長壽結構，背後全靠枯燥規律的高頻微保養。',
      en: 'Ducks and seabirds brush preen oil steadily through every feather—simultaneously repelling freezing seawater, suppressing feather-eating bacteria, and keeping barbs supple. Quiet routine maintenance prevents dramatic catastrophic rescues.'
    },
    note: {
      zh: '一旦遭遇海域原油洩漏破壞表面張力與油脂隔熱層，水鳥便會迅速失溫下沉失去自救能力。',
      en: 'Oil spills destroy this delicate hydrophobic armor instantly, leading to rapid fatal chill.'
    },
    query: 'uropygial gland preen oil waterproofing antimicrobial bird feathers'
  },
  {
    id: 'plant-root-mycorrhizal-heavy-metal',
    title: { zh: '部分耐重金屬真菌靠細胞壁螯合鎖住銅鎘鉛，替荒廢礦場上的植物築防毒濾芯', en: 'Mycorrhizal Heavy-Metal Filtering' },
    sci: 'Metal sequestration · Remediation',
    field: { zh: '入口攔毒', en: 'Entry Filtration' },
    tag: 'resilience',
    body: {
      zh: '在被重金屬毒化的廢棄礦山邊緣，少數外生菌根真菌用富含幾丁質與黑色素的厚菌絲壁像濾網般吸死毒離子，讓植物得以吸收潔淨水分與氮磷奇蹟存活。在污染嚴重的邊界入口多架一道廉價吸附前濾層，就能救回整個後端系統。',
      en: 'Along toxic abandoned mine spoils, tolerant fungi trap cadmium, lead, and copper inside thick melanized hyphal walls before solutes ever reach delicate plant roots. Cheap passive pre-filters keep downstream sensitive hardware clean.'
    },
    note: {
      zh: '此自然現象也推動了低擾動「菌根植生復育」（mycoremediation / phytoremediation）環境清理技術。',
      en: 'Guides low-impact bioremediation reclaiming contaminated industrial plots without hauling topsoil away.'
    },
    query: 'ectomycorrhizal fungi heavy metal sequestration mine restoration'
  },
  {
    id: 'bivalve-shell-repair-patch',
    title: { zh: '貝殼意外被螃蟹夾裂或岩石刮破時，外套膜會從內部直接「打補丁」封死破口', en: 'Mollusk Internal Shell Patching' },
    sci: 'Nacreous inner repair layer',
    field: { zh: '內部貼補', en: 'Internal Patching' },
    tag: 'resilience',
    body: {
      zh: '軟體動物無力把龜裂外殼送回工廠重鑄；只要內裡柔軟外套膜沒傷到要害，便立即分泌有機基質與碳酸鈣從裂縫內側疊上一塊略厚的「平滑補丁」阻斷海水入侵，留下外部永久傷疤卻絲毫不減存活率。保住內壓密合優先於外貌完美無瑕。',
      en: 'If crabs crack a mollusk’s outer armor without piercing the soft mantle inside, living tissue rapidly plasters smooth calcium patches from within—leaving honest scars outside while restoring watertight integrity safely. Sealing leaks beats chasing cosmetic perfection.'
    },
    note: {
      zh: '許多高齡野生蛤蜊與珍珠貝殼內側常見不規則隆起的修復痕跡，見證一次次倖存過往。',
      en: 'Layered interior bumps archive decades of brushed escapes right inside surviving shells.'
    },
    query: 'mollusk bivalve shell crack repair mantle biomineralization'
  },

  // === Physics, Sensing & Self-Organization (expanded) (+110) ===
  {
    id: 'belousov-zhabotinsky-chem-waves',
    title: { zh: '無生命的化學燒杯也能自發跳動出螺旋波振盪時鐘', en: 'BZ Self-Sustaining Chemical Waves' },
    sci: 'Belousov–Zhabotinsky reaction',
    field: { zh: '化學自組', en: 'Chemical Waves' },
    tag: 'physics',
    body: {
      zh: '把幾種普通氧化還原藥劑均勻攪拌進培養皿裡，它竟然不會安靜衰減成一灘平淡灰水，而會自己浮現像心臟跳動或黏菌聚波一樣規律擴散的同心圓與螺旋波。離散均衡態的非線性回饋，無須大腦或基因就能憑空造出時空秩序。',
      en: 'Mix a handful of reagents in a flat dish and the Belousov–Zhabotinsky brew refuses to settle dull—instead spinning pulsing spiral waves reminiscent of heartbeats and slime-mold ripples. Far-from-equilibrium feedback brews vivid clocks from plain chemistry.'
    },
    note: {
      zh: '蘇聯學者 Boris Belousov (1951) 最初投稿時遭權威審稿拒斥「違反熱力學第二定律」，十餘年後才獲全面翻案。',
      en: 'Initially dismissed by reviewers misreading equilibrium entropy rules, now a cornerstone of nonlinear physics.'
    },
    query: 'Belousov Zhabotinsky reaction spiral waves nonlinear dynamics'
  },
  {
    id: 'rayleigh-benard-convection-cells',
    title: { zh: '底部微加熱就能讓均勻液層自發排出整齊六角對流蜂巢', en: 'Rayleigh–Bénard Convection Cells' },
    sci: 'Thermal buoyancy symmetry break',
    field: { zh: '熱對流秩序', en: 'Convection Order' },
    tag: 'physics',
    body: {
      zh: '平底鍋內薄薄一層油只要上下溫差跨過臨界值，原本雜亂隨機熱運動的液體分子會突然自我組織成整齊六角或條狀對流翻滾格（貝納德胞），把散熱效率一口氣拉升。當外部能量流越過門檻，混亂自己就會折疊出結構。',
      en: 'Gently heat a shallow oil layer from below past a sharp temperature gradient and chaotic molecules snap spontaneously into neat rolling hexagons or stripes to dump heat faster. Energy throughput pushes uniform matter straight into crisp geometry.'
    },
    note: {
      zh: '普利高津（Ilya Prigogine）憑此類「耗散結構」（dissipative structures）理論榮獲 1977 年諾貝爾化學獎。',
      en: 'Textbook dissipative structure highlighted by Nobel laureate Ilya Prigogine.'
    },
    query: 'Rayleigh Benard convection hexagonal cells dissipative structure'
  },
  {
    id: 'sand-dune-barchan-self-org',
    title: { zh: '單向穩定風勢把茫茫散沙自己雕塑成等速前進的新月沙丘', en: 'Barchan Dunes Self-Organization' },
    sci: 'Saltation · Wind ripple scale',
    field: { zh: '地貌物理', en: 'Granular Self-Org' },
    tag: 'physics',
    body: {
      zh: '沒有設計師也沒有模板，風吹沙粒跳躍著碰撞堆積，自動演化出迎風緩坡、背風陡斜的規律「新月形沙丘」，甚至小型沙丘跑得比大型沙丘快並會吞併或互相排開保持間距。微小粒子的不對稱搬運即可湧現宏觀動態地貌。',
      en: 'Uniform desert winds whip hopping sand grains into crisp crescent barchans with gentle windward climbs and steep slip faces—smaller dunes cruising briskly past bigger ones across centuries. Asymmetric local hopping molds moving planetary sculptures.'
    },
    note: {
      zh: '同套顆粒物理不僅適用撒哈拉沙漠，連火星與土衛六甲烷冰沙地表也拍到一模一樣的新月沙丘幾何。',
      en: 'Identical barchan crescents march across Mars and Titan driven solely by universal saltation physics.'
    },
    query: 'barchan sand dune formation self organization saltation Mars'
  },
  {
    id: 'rivers-meander-sinuosity-law',
    title: { zh: '寬平流域的河流為何總愛畫出 S 形曲流而非衝直？', en: 'River Meander Wavelength Law' },
    sci: 'Helicoidal secondary flow',
    field: { zh: '流體自組', en: 'Fluvial Physics' },
    tag: 'physics',
    body: {
      zh: '水流碰到一點小彎便藉離心力沖刷外側凹岸、沉積內側凸岸，正回饋拉大彎度並把彎道波長穩定錨在河寬約十倍上下，直到某天首尾切穿截彎取直留下牛軛湖再重頭來過。極小的初始偏折配上不對稱沖刷，就會讓直線失穩長成優美韻律。',
      en: 'A tiny nudge curves a channel so outer banks scour fast while inner bends drop silt—growing classic S-curves whose wavelengths cluster roughly near ten river widths until cutoffs leave oxbow lakes behind. Tiny biases compound cleanly into sweeping bends.'
    },
    note: {
      zh: 'Leopold & Wolman (1960) 跨世界各地河川測量證實這組穩定的曲流波長與河寬線性縮放關係。',
      en: 'Remarkably consistent ratio measured across tiny meadow brooks to mighty lowland rivers alike.'
    },
    query: 'river meander wavelength width ratio oxbow helicoidal flow'
  },
  {
    id: 'karman-vortex-street-clouds',
    title: { zh: '小島背後整排交替打轉的「卡門渦街」竟然橫跨數百公里天空', en: 'Island-Wake Cloud Vortex Streets' },
    sci: 'Strouhal number St ≈ 0.2',
    field: { zh: '渦街通用', en: 'Universal Wakes' },
    tag: 'physics',
    body: {
      zh: '風吹過孤立高聳海島（如濟州島或加那利群島）背風面，低雲層竟然拉出宛如絲線般整齊交替左旋右旋的氣旋列，跟旗桿在微風裡晃動發出嗡鳴或魚尾擺動同一個物理方程。從微米細絲到數百公里海島，無因次雷諾數鎖住同一套節拍。',
      en: 'Steady marine winds blowing past steep islands trail alternating rows of cloud spirals stretching hundreds of kilometers—exact twin of wind whistling off taut wires or trout weaving behind boulders. Dimensionless physics repeats motifs across ten orders of scale.'
    },
    note: {
      zh: '斯特勞哈爾數（Strouhal number）描述這類交替脫落渦旋的無因次頻率，廣泛用於鳥翅拍頻與橋樑防震計算。',
      en: 'Strouhal frequency ratios govern both swimming fish tails and wind-bridge vibration warnings.'
    },
    query: 'von Karman vortex street island clouds Strouhal number'
  },
  {
    id: 'sync-metronome-coupled-pendulum',
    title: { zh: '連毫無神經的三十台木座節拍器只要共用一塊搖晃木板就會齊步同拍', en: 'Coupled Metronomes Self-Sync' },
    sci: 'Huygens (1665) · Weak coupling',
    field: { zh: '耦合同步', en: 'Passive Sync' },
    tag: 'physics',
    body: {
      zh: '荷蘭物理學家惠更斯發現掛在同一根橫樑上的兩座擺鐘總會慢慢鎖定相反同步；把幾十台雜亂起步的節拍器放在鋪了空鋁罐的浮動木板上，幾分鐘後便全部齊響。不必寫中央時鐘程式，只需極微弱的共享反作用力媒介就能拉齊整群節奏。',
      en: 'Put dozens of out-of-step metronomes atop one freely sliding wooden plank and subtle side-to-side kicks nudge everyone cleanly into lockstep inside minutes. Weak shared physical coupling replaces central master clocks effortlessly.'
    },
    note: {
      zh: '從千禧橋行人搖晃共振到月相潮汐鎖定，都服從同一套弱耦合振盪器相位收斂數學。',
      en: 'Exact same coupling physics famously set London’s Millennium Bridge swaying sideways on opening day.'
    },
    query: 'Huygens coupled metronomes pendulum synchronization Millennium Bridge'
  },
  {
    id: 'firefly-vs-kuramoto-phase-crit',
    title: { zh: '倉本模型揭露：群體「突然齊心同步」並非漸進，而像結冰一樣陡峭相變', en: 'Kuramoto Synchronization Threshold' },
    sci: 'Kuramoto (1975) · Critical K_c',
    field: { zh: '相變臨界', en: 'Phase Transitions' },
    tag: 'physics',
    body: {
      zh: '一群頻率各異的振盪個體若彼此影響太弱就各吹各調一盤散沙，但只要耦合強度剛剛好越過臨界閾值 K_c，大片同步就會在瞬間如結冰般炸裂湧現。複雜系統常對前期微調毫不反應，直到越過最後那根稻草才驟然改寫全盤格局。',
      en: 'Oscillators with mismatched tempos ignore each other completely until mutual coupling nudges past one sharp threshold—whereupon broad coherent lockstep erupts suddenly like freezing water. Systems sit deaf for ages before snapping abruptly together.'
    },
    note: {
      zh: '應用橫跨神經癲癇放電分析、螢火蟲齊閃、乃至高壓電網跨洲頻率穩定度預測。',
      en: 'Widely applied across neuroscience, power-grid blackouts, and biological circadian rhythm tuning.'
    },
    query: 'Kuramoto model phase transition critical coupling synchronization'
  },
  {
    id: 'barnacle-goose-resonance-heart',
    title: { zh: '呼吸與心跳頻率的微小諧振耦合（RSA）幫肺部省下無謂泵血浪費', en: 'Respiratory Sinus Arrhythmia' },
    sci: 'RSA · Heart-lung coupling',
    field: { zh: '相位省功', en: 'Coupled Efficiency' },
    tag: 'physics',
    body: {
      zh: '健康人吸氣時心跳略快、吐氣時心跳略慢，這種看似「不整齊」的微幅擺盪其實正讓心臟把較多血流精準打進剛充飽氧氣的肺泡，避免在吐氣空檔空轉泵送。讓兩個相關節律彼此鎖相微調，能比死板恆速節省真實生理能耗。',
      en: 'Healthy human pulses quicken gently on inhalation and slow on exhalation (RSA), matching peak cardiac output straight onto freshly oxygenated lungs while resting during exhales. Slight phase-coupled wobble beats rigid mechanical metronome speed.'
    },
    note: {
      zh: '醫學上常用心率變異度（HRV）評估這項副交感神經與呼吸耦合緩衝力是否健康有彈性。',
      en: 'Higher heart-rate variability reflects lively adaptable autonomic brakes rather than rigid stress.'
    },
    query: 'respiratory sinus arrhythmia heart lung efficiency coupling HRV'
  },
  {
    id: 'plant-wilson-chladni-standing-wave',
    title: { zh: '蜘蛛與袋鼠靠肌腱共振頻率踩點跳躍大幅放大步幅能效', en: 'Resonance-Tuned Elastic Gaits' },
    sci: 'Natural frequency matching',
    field: { zh: '共振省能', en: 'Tuned Resonance' },
    tag: 'physics',
    body: {
      zh: '就像盪鞦韆只在最高點輕推一下就越來越高，蚱蜢、袋鼠與飛蟲的拍翅胸腔都精準調校到自身肌肉共振頻率，讓每次往復反彈回收逾九成動能。別跟系統的固有振動頻率對著幹，順著節奏輕推才能省力十倍。',
      en: 'Like pushing a playground swing gently right at its natural arc, flying insects and hopping kangaroos tune stroke pacing directly to elastic thoracic and tendon resonance—recycling momentum smoothly every beat. Push with natural frequency instead of fighting inertia.'
    },
    note: {
      zh: '多數蜜蜂與雙翅目蒼蠅甚至靠胸部「異步飛行肌」觸發高於神經脈衝頻率數倍的自持機械共振拍翅（>200 Hz）。',
      en: 'Asynchronous insect flight muscles bounce off elastic thorax walls faster than individual nerve spikes fire.'
    },
    query: 'insect flight resonance asynchronous muscle thorax spring'
  },
  {
    id: 'bates-brownian-ratchet-myosin',
    title: { zh: '細胞分子馬達利用隨機熱噪音加上單向棘輪不消耗巨力也能穩定搬貨', en: 'Brownian Ratchet Molecular Motors' },
    sci: 'Feynman ratchet · ATP bias',
    field: { zh: '噪音整流', en: 'Rectified Noise' },
    tag: 'physics',
    body: {
      zh: '在奈米尺度世界裡分子隨時遭受劇烈隨機水分子撞擊；細胞肌球與驅動蛋白並未硬抗這場風暴，反而靠消耗一點點 ATP 鎖住「向後退」的門檻，只放行「向前撞」的隨機抖動穩步走完長軸突。裝一道低功耗單向棘輪就能把混亂雜訊整流為有效推進。',
      en: 'Nanoscale motors drown in violent thermal jostling, yet kinesin and myosin don’t overpower storms—tiny ATP nudges lock backward slips while harvesting helpful forward bounces steadily along tracks. A slight directional ratchet turns chaos into freight.'
    },
    note: {
      zh: 'Richard Feynman 與 Astumian 釐清此過程嚴格服從熱力學第二定律：棘輪仍須消耗 ATP 維持非平衡，絕非永動機。',
      en: 'Thermal noise provides agitation; modest chemical fuel breaks symmetry cleanly to avoid perpetual-motion myths.'
    },
    query: 'Brownian ratchet molecular motor kinesin ATP Feynman Astumian'
  },
  {
    id: 'coffee-ring-capillary-edge',
    title: { zh: '咖啡漬乾後色環全堆在邊緣，展示不均勻蒸發如何自發濃縮微粒', en: 'Coffee-Ring Capillary Sorting' },
    sci: 'Deegan et al. (1997) · Pinning',
    field: { zh: '邊界濃縮', en: 'Passive Edge Drag' },
    tag: 'physics',
    body: {
      zh: '桌上乾掉的咖啡或水彩漬總把深色顆粒整齊推擠成外圍一圈黑框：因邊緣接觸線被釘住且蒸發較快，液體只能不斷從圓心往外補充並順便搬空內部微粒。想控制微粒落點，只要操控邊緣蒸發速率就能零攪拌精準沉降。',
      en: 'Drying coffee leaves dark pigment rings strictly along the rim because pinned edges evaporate fastest, pulling fluid—and drifting specks—radially outward nonstop. Modulating edge flux herds suspended cargo silently with zero stirrers.'
    },
    note: {
      zh: '反之若混入橢圓長條粒子或誘發馬蘭戈尼（Marangoni）逆流，便能把微粒均勻鋪平應用於噴墨列印與生醫晶片。',
      en: 'Suppressing coffee rings via shape or flow eddies drives precision inkjet and solar coating manufacturing.'
    },
    query: 'coffee ring effect Deegan 1997 capillary flow pinning'
  },
  {
    id: 'marangoni-tear-wine-flow',
    title: { zh: '液體表面張力微小差異驅動「馬蘭戈尼流」自行搬運塗膜與水黽急逃', en: 'Marangoni Surface Propulsion' },
    sci: 'Surface-tension gradient',
    field: { zh: '界面驅動', en: 'Tension Drive' },
    tag: 'physics',
    body: {
      zh: '微小的酒精或清潔劑濃度差會瞬間削弱局部表面張力，把周圍液面用力拉開；隱翅蟲（Stenus）落水時立刻從尾部擠出一點降低張力的化學劑，瞬間像火箭一樣被「前拉後減」的水皮拽回岸邊。改寫邊界張力常數就能獲得無推進器彈射力。',
      en: 'Drop a speck of surfactant behind a water-stranded rove beetle (Stenus) and weakened surface tension behind lets intact skin ahead snap it briskly toward shore like a soap boat—pure Marangoni propulsion free of paddles. Altering interface physics substitutes for motors.'
    },
    note: {
      zh: '同樣表面張力梯度也造就葡萄酒杯壁緩慢流落的「酒淚」（tears of wine）與肺部表面活性劑平鋪流動。',
      en: 'Same tension gradients explain tears of wine and smooth spreading of protective lung films.'
    },
    query: 'Stenus rove beetle Marangoni propulsion surfactant surface tension'
  },
  {
    id: 'snapping-shrimp-cavitation-bubble',
    title: { zh: '槍蝦單憑氣泡崩塌瞬間產生的等離子閃光與聲震擊暈獵物', en: 'Snapping Shrimp Cavitation Gun' },
    sci: 'Alpheus · Bubble collapse shock',
    field: { zh: '相變爆破', en: 'Cavitation Leverage' },
    tag: 'physics',
    body: {
      zh: '幾公分長的槍蝦關上大螯瞬間噴射高速水柱拉出低壓微氣泡，氣泡下一毫秒被外水壓碎時產生的震波與瞬時數千度局部熱點竟能震暈遠方小魚並發出微弱閃光（蝦光效應）。借力介質自己的空化相變就能用小肌肉擊出宏觀衝擊波。',
      en: 'A finger-sized snapping shrimp shuts its claw fast enough to tear seawater into a vacuum bubble; when ambient pressure crushes the bubble shut, violent shockwaves and brief light flashes stun nearby fish. Harness phase collapse to magnify tiny effort.'
    },
    note: {
      zh: 'Versluis et al., Science (2000) 證實聲音其實不是來自硬殼對撞，而是微小氣泡劇烈內爆崩塌所引起。',
      en: 'Versluis et al. (2000) proved the ocean-loud snap comes straight from bubble implosion, not shell clacking.'
    },
    query: 'snapping shrimp cavitation bubble shockwave Versluis 2000 Science'
  },
  {
    id: 'sonar-whale-click-multipath',
    title: { zh: '蝙蝠與海豚利用寬頻掃頻（FM）壓縮脈衝同時兼顧遠距與毫米解析度', en: 'Chirp Pulse Compression Sonar' },
    sci: 'Matched-filter echolocation',
    field: { zh: '訊號壓縮', en: 'Chirp Compression' },
    tag: 'physics',
    body: {
      zh: '短脈衝分辨精準卻帶不動能量，長脈衝距離遠卻把前後目標糊成一團；捕蟲蝙蝠發明了從高頻急速掃到低頻的「線性調頻」（chirp）叫聲，回來時再經神經匹配濾波壓縮回尖峰，一次拿滿遠距偵測與亞毫米細節。',
      en: 'Ultra-short pings resolve fine details yet starve energy, while long hums reach far yet blur targets; hunting bats sweep steep downward frequency chirps decoded like radar matched filters to snag range and millimeter sharpness together. Smart encoding breaks trade-offs cleanly.'
    },
    note: {
      zh: '人類雷達與醫學超音波工程師直到二十世紀中葉才獨立數學發明完全相同的脈衝壓縮技術。',
      en: 'Bat broadband chirps match modern phased-array pulse-compression radar straight down to ambiguity plots.'
    },
    query: 'bat FM chirp echolocation matched filter pulse compression radar'
  },
  {
    id: 'owl-ear-asymmetry-3d-localize',
    title: { zh: '貓頭鷹左右耳一高一低不對稱排位，一耳鎖左右一耳鎖上下秒出 3D 座標', en: 'Asymmetric Owl Ears 3D Lock' },
    sci: 'Tyto alba · ITD + ILD',
    field: { zh: '不對稱優勢', en: 'Asymmetric Sensing' },
    tag: 'physics',
    body: {
      zh: '大多數脊椎動物執著於完美左右對稱，倉鴞卻刻意將左耳洞長高、右耳洞長低：水平聲音靠「到達時間差」（ITD）精算左右角，垂直仰角靠兩耳高低收集的「音量與頻譜差」（ILD）精算高低角。刻意打破微小對稱性，才解得出原本簡併維度裡的死結。',
      en: 'Symmetry leaves horizontal animals guessing whether rustles come from above or below; barn owls mount one ear higher than the other—decoding left-right from timing delays and up-down from volume cues for pinpoint darkness pounces. Purposeful asymmetry breaks spatial ambiguity.'
    },
    note: {
      zh: 'Knudsen & Konishi (1978) 透過精密電生理紀錄繪出倉鴞中腦視頂蓋內一組驚人清晰的「二維聽覺空間地圖」。',
      en: 'Mapped directly inside owl midbrains by Mark Konishi and Eric Knudsen (1978).'
    },
    query: 'barn owl asymmetric ears ITD ILD Knudsen Konishi 1978'
  },
  {
    id: 'mantis-shrimp-16-receptor-myth',
    title: { zh: '螳螂蝦有十六種感光細胞不是為了看更鮮豔色彩而是「免大腦硬查表省延遲」', en: 'Mantis Shrimp Fast Lookup Eyes' },
    sci: 'Stomatopoda · 12-channel scan',
    field: { zh: '硬體查表', en: 'Lookup Over Compute' },
    tag: 'physics',
    body: {
      zh: '人類只有三種視錐細胞卻靠大腦軟體混合算出百萬色階；科普曾以為十六種受體的螳螂蝦眼裡充滿奇幻彩虹，實驗卻大吃一驚：牠分辨鄰近色差的能力遠輸人類！原來牠是用多通道並聯直接硬編碼「快查表」把反應延遲砍到極致省下昂貴腦算力。',
      en: 'Popular lore assumed 16 color receptors gift mantis shrimp dazzling rainbows beyond human dreams—yet tests (Thoen et al. 2014) found poor shade matching. Instead of slow brain color mixing, they route quick narrow bands like hardware lookup tables for instant ambush reflexes.'
    },
    note: {
      zh: 'Thoen et al., Science (2014) 以行為實驗徹底翻案，提醒別將「感測元件數量」直接等同「高階演算細膩度」。',
      en: 'Thoen et al., Science (2014) proved brute parallel bins trade fine nuance for lightning reflex speed.'
    },
    query: 'mantis shrimp color vision poor discrimination Thoen 2014 Science'
  },
  {
    id: 'polar-sky-polarized-compass',
    title: { zh: '許多昆蟲即使烏雲蔽日仍能讀取天空瑞利散射偏振光精準定出北向', en: 'Polarized Skylight Navigation' },
    sci: 'Rayleigh sky polarization band',
    field: { zh: '隱藏維度', en: 'Hidden Channels' },
    tag: 'physics',
    body: {
      zh: '人類肉眼幾乎無視陽光穿過大氣層形成的偏振角度圖紋；蜜蜂、沙漠蟻甚至糞金龜複眼頂端專門配備旋轉微絨毛「背邊緣區」（DRA），就算太陽躲在厚雲後，只要瞥見一小塊藍天就能瞬間反推太陽方位角。別忘了肉眼看不見的場域通道依然充滿豐富座標。',
      en: 'Humans miss the crisp concentric polarization map painted across clear skies by scattered sunlight; bees, desert ants, and dung beetles lock onto tiny sky patches via specialized upper facets to hold dead-straight tracks even behind clouds. Invisible axes carry rock-steady beacons.'
    },
    note: {
      zh: 'Dacke et al., Current Biology (2013) 更驚人揭露夜間滾糞金龜連沒有月光時都懂得利用銀河星帶方向筆直推糞逃離混戰。',
      en: 'Nocturnal dung beetles even navigate straight lines beneath starlight using the faint glowing Milky Way band.'
    },
    query: 'insect polarized sky navigation dung beetle Milky Way Dacke 2013'
  },
  {
    id: 'pigeon-visual-motion-stabilize',
    title: { zh: '鴿子走路「一頓一頓」點頭不是滑稽而是幫視覺系統定格消除運動模糊', en: 'Pigeon Head-Bob Stabilization' },
    sci: 'Hold-and-thrust optokinetic',
    field: { zh: '定格去模糊', en: 'Hold-Then-Snap' },
    tag: 'physics',
    body: {
      zh: '高速追蹤發現鴿子並不是前後晃腦，而是把頭部在空中絕對靜止「鎖死」等身體往前走完一步，下一瞬間再超快前衝到下個靜止座標；只有定格那幾毫秒大腦才拍得出清晰無殘影的視差風景。邊走邊抖永遠模糊，停穩取樣再高速跳躍才銳利。',
      en: 'Pigeons aren’t clumsily bobbing—they pin heads frozen stationary relative to the ground while bodies glide underneath, then snap briskly to the next locked anchor to keep imagery crisp and blur-free. Freeze briefly to capture clean frames before leaping forward.'
    },
    note: {
      zh: 'Frost (1978) 跑步機實證一旦讓鴿子視野隨身體不動，牠便立刻停止點頭回復平移姿態。',
      en: 'Treadmill experiments proved head-bobbing halts completely when visual backgrounds stay locked steady.'
    },
    query: 'pigeon head bobbing visual stabilization Frost 1978'
  },
  {
    id: 'electric-eel-doublet-probe',
    title: { zh: '電鰻放完高壓暈魚前先吐兩道弱電脈衝把躲起來的獵物「嚇抽筋暴露位置」', en: 'Electric Eel Remote Muscle Ping' },
    sci: 'Electrophorus · Doublet pulses',
    field: { zh: '主動探測', en: 'Active Ping Reveal' },
    tag: 'physics',
    body: {
      zh: '完全靜止躲在泥裡的魚連電場變化都極微弱；亞馬遜電鰻會先放出兩道微秒間隔的「高壓雙脈衝」，隔空直接誘發隱藏獵物運動神經抖動抽搐造成明顯水波暴露座標，隨即再接連發動全身麻痺放電。敵人裝死不動時，輕敲一記低成本測試脈衝就能引出真實反應。',
      en: 'Static hidden fish vanish inside murky mud until electric eels fire twin high-voltage test clicks that remotely twitch prey muscles into betraying ripples—locking exact strikes before releasing full immobilizing volleys. Gentle probe pings expose silent targets cleanly.'
    },
    note: {
      zh: 'Catania, Science (2014) 透過透明電阻阻隔與高速攝影實證電鰻能像遠端開關一樣隔空觸發他魚肌神經抽搐。',
      en: 'Catania, Science (2014) revealed electric eels remotely command prey motor neurons straight through water.'
    },
    query: 'electric eel doublet pulse remote muscle twitch Catania 2014'
  },
  {
    id: 'bat-cilia-flow-speedometer',
    title: { zh: '蝙蝠翼膜上長著比髮絲還細的微感毛，即時測量氣流剝離防止失速', en: 'Bat Wing-Hair Stall Sensors' },
    sci: 'Merkel-linked microhairs',
    field: { zh: '邊界感測', en: 'Edge Telemetry' },
    tag: 'physics',
    body: {
      zh: '大棕蝠薄膜翅膀分佈數千根微米級觸覺細毛，一旦轉彎過急導致局部氣流開始逆流剝離（失速前兆），微毛立刻倒伏向大腦發出警報好讓牠毫秒級收彎調角。把低延遲感測毛直接種在最易失穩的空氣邊界上，能飛在危險極限邊緣卻零墜機。',
      en: 'Bat flight membranes sprout sparse rows of microscopic domed hairs tuned to sense reversed boundary flow milliseconds before wing stall hits—prompting tiny rapid camber tweaks during dizzy turns. Plant hair-trigger gauges straight along unstable rims.'
    },
    note: {
      zh: 'Sterbing-D’Angelo et al., PNAS (2011) 證明只要剃掉這些翼膜微毛，蝙蝠急轉彎的速度與精準操控力就明顯下滑。',
      en: 'Depilating those faint hairs noticeably blunts bats’ tight maneuvering speed in darkened flight tunnels.'
    },
    query: 'bat wing touch hairs airflow stall control Sterbing-D Angelo 2011'
  },
  {
    id: 'pid-chemotaxis-saccade-fly',
    title: { zh: '果蠅靠「氣味濃度變化＋側風方向」瞬間折線搶攻果香源頭', en: 'Fly Cast-and-Surge Plume Tracking' },
    sci: 'Drosophila · Anemotaxis',
    field: { zh: '雙線尋源', en: 'Cast-and-Surge' },
    tag: 'physics',
    body: {
      zh: '真實空氣中的氣味並不是平滑漸層山坡，而是被亂流扯碎的一團團間歇煙團；果蠅只要一聞到甜味就立刻逆風直線衝刺（surge），一旦丟失氣味則原地左右大弧度搖擺搜尋（cast）直到重獲線索。把追蹤雜訊信號簡化為「抓到就逆流直衝、丟了就橫向掃描」。',
      en: 'Turbulence shreds scent plumes into erratic wisps rather than tidy gradients; flies surge straight upwind the instant they hit a puff, then cast wide crosswind zigzags whenever threads snap. Alternating tight thrust with wide sweeps conquers broken signals.'
    },
    note: {
      zh: '這套「逆風衝刺—側風掃描」演算法（cast-and-surge）已廣泛實裝於無人機氣體洩漏與搜救定位模組。',
      en: 'Direct algorithmic staple inside gas-leak locating drones and chemical plume robots.'
    },
    query: 'fly moth cast and surge odor plume tracking anemotaxis'
  },
  {
    id: 'sandpile-avalanche-powerlaw',
    title: { zh: '持續緩慢加沙終究讓沙堆逼近「臨界坡度」，下一粒微沙即可引發大小不一雪崩', en: 'Bak–Tang–Wiesenfeld Sandpile' },
    sci: 'Self-organized criticality (SOC)',
    field: { zh: '臨界雪崩', en: 'Critical Cascades' },
    tag: 'physics',
    body: {
      zh: '你無須精準調參數，只要不停慢慢往桌心落下一粒粒乾沙，沙堆坡度便會自己爬向崩潰邊緣並停在那裡；從此同樣一粒微沙有時只滑落幾顆、有時卻引爆半壁崩塌，規模遵循無特徵冪律分布。平靜表面下的極端連鎖崩盤未必需要大導火線。',
      en: 'Trickling grains slowly onto a heap tunes its slope automatically to a razor brink where identical tiny drops spark anything from faint slides to massive avalanches along power-law odds. Mature crowded systems let tiny glitches trigger huge resets.'
    },
    note: {
      zh: '由 Per Bak 等人於 1987 年提出，用來協助理解森林野火、地震、金融震盪與物種滅絕脈衝的宏觀尺度分布。',
      en: 'Illuminates why rare massive ruptures sit intrinsically inside balanced, slowly loaded networks.'
    },
    query: 'Bak Tang Wiesenfeld sandpile self organized criticality 1987'
  },
  {
    id: 'heart-pacemaker-coupled-chaos',
    title: { zh: '健康心跳間距其實略帶複雜微幅起伏，過度死板節拍反是心臟衰竭前兆', en: 'Healthy Heart Fractal Variability' },
    sci: '1/f fractal variability',
    field: { zh: '健康雜訊', en: 'Healthy Fluctuation' },
    tag: 'physics',
    body: {
      zh: '直覺總覺得機器越準、心跳越像鐘錶滴答響就越健康；然而心電圖物理分析證實健康年輕人的心跳其實呈現豐富多尺度的微幅分形波動（代表隨時預備因應變化），反倒是重度心衰病患的心率僵化成死板單一週期。真正穩健從不是零波動的僵硬平線。',
      en: 'Intuition prizes clockwork regularity, yet healthy human pulse intervals exhibit lively multi-scale fractal sway ready to flex instantaneously; eerily rigid metronomic heartbeats frequently foreshadow acute cardiac failure. Fragility wears stiffness, vitality keeps subtle play.'
    },
    note: {
      zh: 'Goldberger et al., PNAS (2002) 徹底挑戰了把健康簡化為「靜態絕對恆常」的傳統控制觀。',
      en: 'Goldberger et al. (2002) mapped loss of fractal complexity straight to aging and cardiac decline.'
    },
    query: 'healthy heart rate fractal complexity Goldberger 2002 PNAS'
  },
  {
    id: 'slime-mold-chemical-repulsion-maze',
    title: { zh: '自然界幾乎所有斑馬條紋與豹紋都來自「局部活化＋遠距抑制」同一組方程', en: 'Short-Range Activation, Long Inhibition' },
    sci: 'Alan Turing (1952) · Gierer–Meinhardt',
    field: { zh: '圖案湧現', en: 'Pattern Emergence' },
    tag: 'physics',
    body: {
      zh: '化學家與數學家證實只要一條簡單雙變數法則：「A 物質刺激自己跟 B 生成，而擴散更快的 B 反過來抑制周圍的 A」，便能隨參數微調自然繪出斑點、條紋、迷宮腦紋與指頭分布。把局部自我放大綁上跑更快的遠距煞車，無須藍圖即可穩定刻劃週期結構。',
      en: 'Pair a sluggish local self-amplifier with a nimble wide-ranging inhibitor and blank uniform tissue erupts reliably into zebra stripes, leopard rosettes, coral mazes, or evenly spaced hair follicles. Local hype plus broad dampening paints living order.'
    },
    note: {
      zh: 'Gierer & Meinhardt (1972) 將圖靈 1952 年經典構想精煉為極簡直觀的活化—抑制物理設計法則。',
      en: 'Confirmed empirically across developing fish stripes, reptile scales, and vertebrate digit spacing.'
    },
    query: 'Turing pattern local activation lateral inhibition Gierer Meinhardt'
  },
  {
    id: 'desert-tiger-bush-vegetation',
    title: { zh: '乾燥坡地植物沒種樹人規劃卻自動排成一排排等距弧帶「虎斑林」截留雨水', en: 'Tiger-Bush Vegetation Bands' },
    sci: 'Dryland Turing self-org',
    field: { zh: '荒漠斑紋', en: 'Dryland Patterns' },
    tag: 'physics',
    body: {
      zh: '薩赫勒與澳洲極旱坡地的雨水太少養不活均勻草毯，於是稀疏植物靠「局部吸水聚肥＋遠處搶走徑流」自發濃縮排成清晰平行條帶：光禿斜坡負責集雨導流，低窪綠帶一口氣吞滿水分茂密生長。稀缺環境不靠平均灑水，而會自動聚成高效節點帶。',
      en: 'Across parched African slopes too dry for solid lawns, shrubs spontaneously pack into crisp striped contour bands: bare upper crusts funnel scarce rain downhill straight into thirsty thickets waiting below. Scarcity focuses diffused drops into workable bands.'
    },
    note: {
      zh: 'Rietkerk et al., Science (2004) 提醒當乾旱加劇迫使條帶型態忽然崩裂成稀疏小圓斑時，往往已是沙漠化臨界預警訊號。',
      en: 'Spatial pattern shifts serve as vivid early warning beacons ahead of irreversible desert tipping points.'
    },
    query: 'tiger bush vegetation pattern Turing dryland Rietkerk 2004'
  },
  {
    id: 'mussel-bed-self-organized-stripes',
    title: { zh: '荷蘭泥灘淡菜群自發結成整齊條紋，用犧牲幾米寬度擋住浪蝕提高總存活', en: 'Mussel Bed Wave-Pattern Boost' },
    sci: 'Mytilus edulis · Self-org bands',
    field: { zh: '聚散平衡', en: 'Structured Density' },
    tag: 'physics',
    body: {
      zh: '淡菜在平平無奇的泥灘上竟自動長成波浪狀整齊條帶：密集帶彼此抓緊防浪、帶間留空降低彼此搶光浮游生物的擁擠壓力，使整片海床產能與韌性大幅勝過均勻散鋪。把同樣的族群數從均勻平鋪改排成疏密條帶，就能一舉兼顧合作互保與減少內耗。',
      en: 'On featureless Dutch tidal flats, mussels self-organize into rippled bands—dense inside clumps to cling safely against storms while leaving open strips to prevent starving one another of plankton. Rhythmic spacing captures cohesion and breathing room together.'
    },
    note: {
      zh: 'van de Koppel et al., Science (2008) 驗證此空間自組織將整體群落韌性拉升逾兩倍。',
      en: 'van de Koppel et al. (2008) proved banded geometry directly doubles overall mussel bed persistence.'
    },
    query: 'mussel bed self organized pattern stripes van de Koppel 2008'
  },
  {
    id: 'shark-lateral-ampullae-earth-mag',
    title: { zh: '鯊魚除了偵測心跳微電場還能靠游過地球磁場產生的「感應微電壓」導航', en: 'Shark Electromagnetic Compass' },
    sci: 'Faraday induction · Ampullae',
    field: { zh: '跨場導航', en: 'Field Induction' },
    tag: 'physics',
    body: {
      zh: '鹽水是導電體，鯊魚與鰩魚橫越地球磁場游動時會藉法拉第電磁感應在體表產生極微弱電位差，恰好落在勞倫氏壺腹感測器的靈敏度範圍內，一機雙用解開跨洋精準導航之謎。理解身邊大尺度的耦合場定律，往往能免費解鎖全新定位座標。',
      en: 'As conductive sharks cruise through Earth’s geomagnetic lines, subtle Faraday voltages induce faintly across their snout pores—turning everyday electric prey sensors into cross-ocean compasses free. Riding coupled physical laws multiplies sensory reach cheaply.'
    },
    note: {
      zh: 'Keller et al., Current Biology (2021) 以實驗室電磁線圈操控模擬佛羅里達與澳洲磁場座標，證實窄頭雙髻鯊能辨識磁傾與強度定向返家。',
      en: 'Keller et al. (2021) showed wild sharks read geomagnetic intensity and inclination to pinpoint map coordinates.'
    },
    query: 'shark magnetoreception geomagnetic map Keller 2021 Current Biology'
  },
  {
    id: 'bird-magneto-radical-pair-eye',
    title: { zh: '部分候鳥不只感應地磁強弱，還是靠「傾角」判斷往赤道還是往極區飛', en: 'Inclination Compass Physics' },
    sci: 'Inclination vs polarity compass',
    field: { zh: '幾何羅盤', en: 'Inclination Lock' },
    tag: 'physics',
    body: {
      zh: '與人類總指北方的條形磁鐵指南針不同，歐亞知更鳥等許多候鳥採用「磁傾角羅盤」：分辨磁力線相對地面的傾斜度（區分「往極區陡斜」還是「往赤道平緩」），因此在人類南北磁極週期翻轉的地質歷史中依舊穩健運作。選對不怕基準翻轉的不變量做導航更長久。',
      en: 'Unlike bar-magnet compasses that scramble when Earth’s poles flip, migratory songbirds use inclination angles—telling “poleward steep” from “equatorward shallow” independent of magnetic polarity. Anchoring orientation to reversal-proof invariants ages well across eons.'
    },
    note: {
      zh: '實驗若反轉垂直磁場分量而非水平南北，知更鳥立刻轉向 180°，印證其運作確實依賴傾角而非單純北極方向。',
      en: 'Wiltschko & Wiltschko (1972) proved songbirds read angle steepness rather than North-vs-South labels.'
    },
    query: 'bird inclination magnetic compass Wiltschko polarity reversal'
  },
  {
    id: 'sea-turtle-geomagnetic-imprint',
    title: { zh: '海龜出生刻錄下家鄉磁場座標指紋，二十年後跨半個地球精準返灘產卵', en: 'Sea Turtle Magnetic Map Imprint' },
    sci: 'Natal magnetic imprinting',
    field: { zh: '座標指紋', en: 'Imprinted Maps' },
    tag: 'physics',
    body: {
      zh: '剛破殼數公分長的赤蠵龜爬進海裡漂泊二十年横渡大西洋，長大後竟能準確返還當初出生的同一片沙灘產卵，全靠在稚齡就把當地獨特的「磁場強度＋磁傾角雙變數組合」寫入記憶座標。極簡兩個非平行物理讀數，足以在毫無地標的茫茫大洋標出唯一街區地址。',
      en: 'Tiny hatchling turtles drift across entire oceans for decades yet still steer back to their birth beaches by imprinting the unique local pairing of magnetic field strength and inclination angle. Two orthogonal global gradients pin reliable addresses across blank seas.'
    },
    note: {
      zh: 'Brothers & Lohmann, Current Biology (2015) 分析佛州數十年築巢紀錄證實地球磁場緩慢漂移時海龜產卵點竟也跟著微量偏移。',
      en: 'Decades of Florida nest logs mirror gentle Earth geomagnetic contour drift almost kilometer for kilometer.'
    },
    query: 'sea turtle natal geomagnetic imprinting Lohmann 2015'
  },
  {
    id: 'spider-ear-acoustic-silk-detect',
    title: { zh: '跳蛛沒有耳朵卻靠腿毛感測空氣粒子速度，意外能聽見數公尺外的人聲', en: 'Jumping Spider Distant Air Hearing' },
    sci: 'Phidippus audax · Trichobothria',
    field: { zh: '微粒感測', en: 'Velocity Sensing' },
    tag: 'physics',
    body: {
      zh: '一般脊椎動物耳膜感測的是聲壓變化；微小的跳蛛與許多昆蟲體表長滿輕巧細毛（聽毛），直接跟著空氣粒子往返速度搖擺，因此在無鼓膜情況下仍能清晰捕捉數公尺外黃蜂拍翅與人類說話低頻音。測量介質本身的速度場往往比捕捉壓差更靈敏。',
      en: 'Without eardrums detecting pressure waves, tiny jumping spiders pick up buzzing wasps—and faint human voices—meters away using ultralight leg hairs swept straight by moving air particles. Measuring velocity vectors beats chasing faint pressure swings at micro scales.'
    },
    note: {
      zh: 'Shamble et al., Current Biology (2016) 記錄跳蛛聽神經在播放黃蜂振翅低頻聲時即刻定住警戒不動。',
      en: 'Shamble et al. (2016) startled spider neural traces from meters across sound chambers without pressure ears.'
    },
    query: 'jumping spider hearing trichobothria air velocity Shamble 2016'
  },
  {
    id: 'insect-campaniform-strain-gauge',
    title: { zh: '蒼蠅翅膀根部埋著數十顆天然應變規，微秒級感測陣風與體角變化', en: 'Fly Wing-Base Strain Gauges' },
    sci: 'Campaniform sensilla · Halteres',
    field: { zh: '體內陀螺', en: 'Onboard Gyroscope' },
    tag: 'physics',
    body: {
      zh: '蒼蠅後翅早已退化改裝成兩根高速震動小圓槌「平衡棒」（halteres），搭配翼根密布的鐘形應變感受器，利用科氏力即時讀出翻滾偏航角速度，在幾十毫秒內補正猛烈側風或蠅拍來襲。把微小高頻參考振盪器裝在邊側，即可低成本造出生物陀螺儀。',
      en: 'Flies shrunk hindwings into vibrating clubbed gyroscopes (halteres) studded with strain pores that read Coriolis twists in real time—steering fierce evasive rolls within milliseconds. One tuned oscillating probe unlocks instant 3D attitude sensing.'
    },
    note: {
      zh: '雙翅目蒼蠅也憑此機構稱霸昆蟲界空中閃避反應速度王座，反應延遲短至約十毫秒以下。',
      en: 'Powers acrobatic flight reversals far faster than optic eyes alone could ever compute.'
    },
    query: 'fly halteres Coriolis gyroscope campaniform sensilla flight control'
  },
  {
    id: 'dolphin-biosonar-phase-blind-cancel',
    title: { zh: '回聲定位動物會趁發聲瞬間自動「暫時關低耳朵敏感度」免被自己震聾', en: 'Echo-Gating Self-Deafening Reflex' },
    sci: 'Stapedius reflex · Bats & dolphins',
    field: { zh: '防回授遮蔽', en: 'Self-Echo Gating' },
    tag: 'physics',
    body: {
      zh: '捕蟲蝙蝠叫聲分貝直逼搖滾演唱會，若全數灌回自己耳朵瞬間就震暈失聰；於是中耳微肌會在發聲前幾毫秒自動扣緊減敏，剛閉嘴瞬間立刻放開聆聽百萬分之一強度的微弱蟲回音。主動偵測系統的收發端必須用精準時門徹底隔開自我回音。',
      en: 'Hunting bats blast ear-splitting pings yet protect delicate cochleas by tightening tiny middle-ear muscles milliseconds ahead of every scream, popping ears wide open instantly afterward to catch whisper-soft echoes. Mute receivers cleanly while shouting.'
    },
    note: {
      zh: '與雷達工程裡的雙工開關（T/R switch）以及通訊手機通話時的回音消除（echo cancellation）原理完全一致。',
      en: 'Exact biological twin of radar transmit-receive blanking gates and speakerphone echo suppression.'
    },
    query: 'bat stapedius reflex middle ear attenuation echolocation'
  },
  {
    id: 'firefly-cold-light-luciferase-myth',
    title: { zh: '螢火蟲發光常被吹捧成「幾乎百分之百效率」，實測精準數字約為四成一', en: 'Firefly Quantum Yield Reality Check' },
    sci: 'Photinus · ~41% quantum yield',
    field: { zh: '數字考證', en: 'Efficiency Check' },
    tag: 'physics',
    body: {
      zh: '數十年來科普書反覆宣稱螢火蟲冷光能量轉換率高達「90%–98%」，2008 年日本精密再測才揭露舊數據來自實驗誤差，真實量子產率約在 41% 左右，依然驚人且極低熱輻射，卻提醒任何神話指標都得接受獨立儀器複核。',
      en: 'Classic trivia long boasted firefly glow hits ~98% perfection; careful recalibration (Ando et al. 2008) pinned true quantum yield closer to ~41%—still remarkably cool and efficient compared with incandescent bulbs, yet proof to re-measure beloved numbers.'
    },
    note: {
      zh: 'Ando et al., Nature Photonics (2008) 徹底修正 1960 年代廣被引用的過高發光產率數字。',
      en: 'Myth check: Ando et al., Nature Photonics (2008) trimmed the famed 88–98% legend back down to ~41%.'
    },
    query: 'firefly bioluminescence quantum yield 41 percent Ando 2008'
  },
  {
    id: 'gecko-water-drop-jump-selfclean',
    title: { zh: '蟬翅與壁虎皮上奈米柱令相鄰兩顆微霧珠「融合彈跳」自己飛離表面', en: 'Coalescence-Induced Droplet Jump' },
    sci: 'Surface-to-kinetic energy snap',
    field: { zh: '界面彈射', en: 'Self-Propelled Drops' },
    tag: 'physics',
    body: {
      zh: '熊蜂或蟬翅膀覆滿超疏水微柱，露水凝成兩顆緊鄰小水珠並意外合體成一顆大珠時，表面積突然縮減釋出的過剩表面能竟會將整顆水珠反彈垂直跳離葉翅表面。善用狀態合併釋放的位能差，連灰塵與水滴都能自己把自己踢下機。',
      en: 'When twin tiny dew drops merge atop superhydrophobic cicada wings, sudden excess surface energy converts cleanly into kinetic leap—popping droplets straight off into mid-air carrying dust along. Let merging events eject clutter automatically.'
    },
    note: {
      zh: 'Wisdom et al., PNAS (2013) 高速攝影實拍蟬翅如何零風無震動地利用「融合跳珠」自動排清塵菌。',
      en: 'Wisdom et al. (2013) caught spontaneous leaping drops cleaning cicada wings in completely still air.'
    },
    query: 'cicada wing jumping droplets coalescence self cleaning Wisdom 2013'
  },
  {
    id: 'plant-turgor-water-hammer-snap',
    title: { zh: '泥炭蘚爆破與鳳仙花彈果利用內部高壓流體打造毫秒無馬達彈藥', en: 'Hydrostatic Explosive Seed Cannons' },
    sci: 'Sphagnum vortex-ring shot',
    field: { zh: '壓縮發射', en: 'Hydrostatic Launch' },
    tag: 'physics',
    body: {
      zh: '低矮泥炭蘚沒有昆蟲幫忙傳孢子，成熟後把內部空氣壓縮到五倍大氣壓再瞬間爆蓋發射，連同一個漂亮渦環將數萬顆孢子精準轟上十多公分高空進入風層。把慢速蒸發壓力蓄積於密封小囊內，即可讓低矮個體瞬間跨過靜滯貼地空氣邊界。',
      en: 'Ankle-high Sphagnum moss dries capsules tightly until internal air hits five atmospheres, then pops lids with neat smoke-ring vortices firing spores skyward into drifting wind currents. Slow compression punches tiny builders safely past dead ground layers.'
    },
    note: {
      zh: 'Whitaker & Edwards, Science (2010) 用每秒萬格高速相機揭開泥炭蘚竟然能發射與烏賊相似的穩定氣體渦環。',
      en: 'Whitaker & Edwards, Science (2010) filmed pressurized moss capsules shooting ballistic vortex rings.'
    },
    query: 'Sphagnum moss spore vortex ring burst Whitaker Edwards 2010'
  },
  {
    id: 'wood-cell-non-newtonian-impact',
    title: { zh: '動物關節滑液與大象足墊呈「非牛頓流體」特性，慢動柔滑快撞剛硬護衝擊', en: 'Non-Newtonian Joint Cushioning' },
    sci: 'Shear-thickening & thinning',
    field: { zh: '動態黏度', en: 'Adaptive Viscosity' },
    tag: 'physics',
    body: {
      zh: '膝關節裡富含玻尿酸的關節液遇輕慢彎曲時極為順滑減磨（剪稀），一旦突然衝擊落地高剪應力則瞬間展現彈性緩衝撐開骨面免於摩擦磨損；許多生物黏液皆具非牛頓物理。會隨施力速度切換軟硬的智能材料，無須感測器與開關就自動保護關節。',
      en: 'Synovial joint fluid stays wonderfully slick during gentle strolls yet thickens elastically under sudden impact shocks to cushion cartilage cleanly apart. Velocity-sensitive rheology builds self-tuning suspension free of electronic valves.'
    },
    note: {
      zh: '這項流變性質也被複製用於可軟可硬的運動衝擊防護墊（如 D3O 類剪增膠）。',
      en: 'Exact fluid physics inspiring flexible impact armor that stiffens only when struck hard.'
    },
    query: 'synovial fluid hyaluronic acid non-Newtonian shear viscoelastic'
  },
  {
    id: 'fish-swim-snell-window-vision',
    title: { zh: '水下魚類與海鳥須繞開「史乃爾窗」全反射鏡面才能看清跨界敵影', en: 'Snell’s Window Underwater Limit' },
    sci: '97.6° total internal reflection cone',
    field: { zh: '跨界視窗', en: 'Boundary Horizon' },
    tag: 'physics',
    body: {
      zh: '光線從空氣斜射入海水會在水下形成一圈約 97° 張角的圓形透光天窗（史乃爾窗），超過臨界角之外的水面則化為銀亮鏡子反射海底景象。理解介質轉換時真實可見視野幾何，便知道哪些死角連最銳利對手也完全看不透。',
      en: 'Refraction squeezes the entire hemisphere of sky above a pond into one bright overhead 97° circle (Snell’s window); outside that rim, the surface turns into a blinding mirror hiding approaching hunters. Learn interface limits to map blind spots exactly.'
    },
    note: {
      zh: '射水魚從水下朝水面外葉子吐水射擊昆蟲時，還必須精準修正光線跨介質折射產生的位置幻影。',
      en: 'Archerfish compensate cleanly for optical refraction shifts before firing precision water jets upward.'
    },
    query: 'Snell window underwater fish vision archerfish refraction'
  },
  {
    id: 'archerfish-water-jet-gravity-focus',
    title: { zh: '射水魚吐出水柱竟會在飛行途中「後端追上前端」壓縮成重拳砸落蟲子', en: 'Archerfish Ballistic Jet Bunching' },
    sci: 'Toxotes jaculatrix · Velocity ramp',
    field: { zh: '動態壓縮', en: 'Velocity Focusing' },
    tag: 'physics',
    body: {
      zh: '水柱在空中飛行時若前後等速只會散成水花；射水魚刻意讓吐水速度由慢漸快，使尾端高速水團在擊中葉蟲前的最後毫秒追撞前端聚成高密度水彈，衝擊力倍增逾六倍。只需沿時間軸微調輸出加速曲線，即可在飛行中自動聚焦力量。',
      en: 'Instead of firing flat streams that fray into mist, archerfish ramp jet speed continuously higher so rear slugs overtake front droplets right at impact—packing a crushing liquid punch without extra jaw muscle. Time-shaped ramps focus diffuse force mid-flight.'
    },
    note: {
      zh: 'Vailati et al., PLoS ONE (2012) 以高速錄影證實此「動態聚焦水彈」將遠距離擊落率大幅提高。',
      en: 'Vailati et al. (2012) mapped hydrodynamic bunching magnifying impact power up to sixfold.'
    },
    query: 'archerfish water jet velocity ramp focusing Vailati 2012'
  },
  {
    id: 'cat-lapping-inertia-gravity-race',
    title: { zh: '家貓喝水不靠舀水而靠舌尖輕點水皮拉出微水柱，搶在重力拉斷前咬住', en: 'Cat Lapping Inertia–Gravity Race' },
    sci: 'Surface-pinch column · Reis 2010',
    field: { zh: '臨界時機', en: 'Critical Pinch' },
    tag: 'physics',
    body: {
      zh: '高速攝影揭露貓咪舌尖並非湯匙舀水，而是往下輕觸液面以每秒四次速度拉起一根反抗重力的漂亮水柱，精準抓住「慣性往上飆與重力往下扯」剛好平衡的斷裂前毫秒閉口咬斷喝下，同時把嘴巴維持完全乾爽。拿捏動態臨界點能免去笨重容器。',
      en: 'Slow-motion film revealed cats lap cleanly without scooping: curved tongue tips graze water upward drawing a liquid column, snapping jaws shut at the exact split-second where upward inertia balances gravity before collapse. Perfect timing replaces clunky buckets.'
    },
    note: {
      zh: 'Reis et al., Science (2010) 實測證實家貓、老虎與豹子全依體重按比例微調這道精準的拍頻公式（f ∝ M^(−1/6)）。',
      en: 'Reis et al. (2010) found big cats scale exact lapping rhythm cleanly against gravity via simple mass math.'
    },
    query: 'cat lapping mechanics inertia gravity Reis 2010 Science'
  },
  {
    id: 'dog-wet-shake-frequency-scale',
    title: { zh: '小老鼠甩乾水珠要每秒三十次，大黑熊只要四次（離心力尺度律）', en: 'Wet-Mammal Shake Scaling Law' },
    sci: 'f ∝ R^(−0.5) · Centrifugal drying',
    field: { zh: '物理縮放', en: 'Scale-Tuned Tempo' },
    tag: 'physics',
    body: {
      zh: '喬治亞理工學院拍遍數十種哺乳類甩水瞬間：要震飛毛髮表面張力拉住的水珠所需離心力固定，而離心力與半徑乘角速度平方成正比，因此體型越小甩動頻率必須越快（老鼠約 30 Hz、狗約 4.5 Hz、熊約 4 Hz）。同一個物理問題換了體量規模，最佳運轉節奏必然跟著重算。',
      en: 'Shaking rain free demands fixed centrifugal acceleration against surface tension, so tiny mice oscillate near ~30 shakes/sec while big bears lumber around ~4/sec—obeying tight radius-frequency scaling. Never copy another entity’s tempo without re-scaling for size.'
    },
    note: {
      zh: 'Dickerson et al., J. R. Soc. Interface (2012) 實測這項跨越五個重量級距的精妙生物流體定律，可在幾秒內甩去七成殘水。',
      en: 'Dickerson et al. (2012) clocked hairy mammals shedding ~70% of soak water in under a second.'
    },
    query: 'wet dog shake frequency scaling law Dickerson 2012'
  },
  {
    id: 'whale-breach-physics-splash',
    title: { zh: '海星蠕動、軟體魚與蚯蚓皆用「蠕動波」靠摩擦逆差鑽破窄縫', en: 'Peristaltic Friction Crawling' },
    sci: 'Retrograde & direct waves',
    field: { zh: '波動推進', en: 'Wave Locomotion' },
    tag: 'physics',
    body: {
      zh: '沒有腳也没有輪子的蚯蚓同時具備「縱肌縮胖錨定地面」與「環肌拉長往前探」兩組正交肌群，靠交替行進波把身體一段段釘住推進。在狹窄無轉向空間的隧道與管線裡，內建可伸縮錨點的蠕動推進器幾乎是無敵解。',
      en: 'Limbless earthworms drive cleanly down tight dirt tubes by coordinating circular muscles (narrowing forward stretches) against longitudinal muscles (bulging sideways to grip walls). Alternated local anchors beat wheels inside cramped winding tunnels.'
    },
    note: {
      zh: '機器人學界廣泛複製此「軟體蠕動機構」研發腸胃內視鏡與災區廢墟微管搜救機器人。',
      en: 'Guides soft-robotics colonoscopes and cramped-pipe inspection crawlers across medicine and industry.'
    },
    query: 'earthworm peristaltic locomotion circular longitudinal muscles robotics'
  },
  {
    id: 'spider-eye-parallax-jump-focus',
    title: { zh: '跳蛛靠「不同焦距的四層模糊視網膜」一眼量出獵物精準距離', en: 'Jumping Spider Defocus Depth' },
    sci: 'Hasarius adansoni · Chromatic blur',
    field: { zh: '模糊測距', en: 'Depth From Blur' },
    tag: 'physics',
    body: {
      zh: '人類靠兩眼視差測距，但跳蛛雙眼距離太近視差幾乎沒用；牠的主眼竟直接把視網膜疊成四層，透過綠光在前層清楚、後層自然離焦模糊的「模糊度差」一瞬間算出獵物距離準確率達百分九十九。連一般光學嫌棄的「對焦失誤模糊」都能直接改裝成測距雷達。',
      en: 'Tiny jumping spiders lack eye spacing wide enough for stereo depth, so their principal eyes stack four retina layers—measuring how sharply green light blurs across tiers to pinpoint leap range effortlessly. Turn optical “defocus error” into crisp distance math.'
    },
    note: {
      zh: 'Nagata et al., Science (2012) 以紅綠雙色實驗直接騙過跳蛛讓牠對紅光背景穩定跳偏，徹底證實離焦測距假說。',
      en: 'Nagata et al., Science (2012) nailed the proof by throwing spider leaps off strictly under red illumination.'
    },
    query: 'jumping spider depth perception image defocus Nagata 2012'
  },
  {
    id: 'squid-iridescence-polarized-code',
    title: { zh: '烏賊利用偏振光條紋進行水下「大多數捕食者看不見」的私密對話', en: 'Cephalopod Polarized Stealth Signals' },
    sci: 'Sepia · Linear polarization',
    field: { zh: '隱密頻段', en: 'Private Spectrum' },
    tag: 'physics',
    body: {
      zh: '人類與多數海魚幾乎看不出光的偏振角，烏賊與章魚體表卻能隨意切換偏振光反射條紋，在清澈淺海裡公開向同類求偶或示威，而在掠食者眼中依舊完好隱身。當公共頻道擠滿眼線時，把訊息寫進多數人缺乏解碼器的隱藏維度裡。',
      en: 'Because many predatory fishes stay blind to light polarization, cuttlefish flash vivid polarized stripes openly across sunlit reefs—whispering social cues right past hunting eyes completely unseen. Hide vital chatter inside under-watched orthogonal channels.'
    },
    note: {
      zh: '不過也有學界提醒部分情境下烏賊偏振條紋也可能具備強化高渾濁水域目標對比度的視覺輔助功能。',
      en: 'Polarized reflections double as contrast enhancers slicing through murky glare underwater.'
    },
    query: 'cuttlefish polarized light communication stealth predation'
  },
  {
    id: 'gecko-water-repel-cassie-baxter',
    title: { zh: '空氣墊讓液滴懸浮於微凸頂端（凱西態），大幅降低沾濕與熱傳導', en: 'Cassie–Baxter Air-Cushion State' },
    sci: 'Cassie–Baxter vs Wenzel',
    field: { zh: '兩態潤濕', en: 'Wetting Regimes' },
    tag: 'physics',
    body: {
      zh: '表面微粗糙並不會自動防水：若水珠停在凸點上托住底下空氣層（凱西態），它會如荷珠般秒速滾飛；但一旦受高壓刺破空氣層灌入溝槽（溫澤態），它反過來黏得更死。設計防污防滑邊界時，必須核對極端衝擊壓力下系統會不會崩進鎖死態。',
      en: 'Micro-texture turns water slick only while droplets ride perched atop trapped air cushions (Cassie state); punch pressure high enough to drown the grooves (Wenzel state) and water locks tighter than on glass. Verify high-load collapse thresholds, never just gentle tests.'
    },
    note: {
      zh: '這道狀態翻轉界線也解釋了為什麼水黽遇上猛烈大暴雨打擊仍有可能被迫沉沒掙扎。',
      en: 'Explains how pounding raindrop momentum can smash hydrophobic coats abruptly into sticky wet failure.'
    },
    query: 'Cassie Baxter Wenzel state transition superhydrophobic lotus'
  },
  {
    id: 'shark-tooth-piezoelectric-bone',
    title: { zh: '骨骼受壓產生微小壓電電流引導礦物質往應力最重處結晶補強', en: 'Bone Piezoelectric Remodeling' },
    sci: 'Fukada & Yasuda (1957)',
    field: { zh: '電場導向', en: 'Stress-to-Signal' },
    tag: 'physics',
    body: {
      zh: '骨膠原纖維在承受彎曲壓力時會產生微伏級壓電訊號，受壓側帶負電吸引成骨沉積、拉伸側則略呈正電；加上微管液流剪力協作，材料本身直接把機械負載轉譯為即時維修施工藍圖。無需外部指揮系統，讓零件受力自己發報需求。',
      en: 'Mechanical flexing generates subtle piezoelectric charges across collagen matrices in bone alongside micro-fluid shear, guiding mineral repair directly toward heavily loaded flanks. Let everyday stress signal reinforcement straight where needed.'
    },
    note: {
      zh: '現代學界指出壓電電位與骨細胞液體剪應力訊號兩者並肩驅動了古老著名的「沃夫定律」骨重塑機制。',
      en: 'Works alongside osteocyte canalicular flow sensing to keep dynamic skeletons finely tuned.'
    },
    query: 'bone piezoelectricity Fukada Yasuda collagen remodeling'
  },
  {
    id: 'ant-solar-polar-compass-uv',
    title: { zh: '沙丘波紋波長被風速與粒徑鎖定，如同水流與水面波動同源', en: 'Aeolian Ripple Physics Scaling' },
    sci: 'Impact-splash wavelength',
    field: { zh: '自然節律', en: 'Ripple Wavelengths' },
    tag: 'physics',
    body: {
      zh: '乾燥海邊與沙漠總會出現整齊劃一、每隔十幾公分一道的細沙波紋，其精準間距竟幾乎只取決於跳躍沙粒撞擊地面飛濺出的平均「拋射距離」（impact splash）。微小反覆碰撞的特徵距離會自己印出一整片宏觀周期條紋。',
      en: 'Neat ripples ribbing desert flats emerge straight from one micro-scale number: the typical bounce distance splashed by hopping sand grains slamming loose dust. Repeated micro-impact radii print tidy global stripes everywhere.'
    },
    note: {
      zh: 'Bagnold (1941) 經典沙漠物理專著《The Physics of Blown Sand and Desert Dunes》完整推導出沙波與沙丘兩大獨立尺度。',
      en: 'Ralph Bagnold’s 1941 wartime desert classic laid the lasting physics of wind-carved sand waves.'
    },
    query: 'Bagnold sand ripple wavelength impact splash aeolian physics'
  },
  {
    id: 'butterfly-proboscis-capillary-pump',
    title: { zh: '蝴蝶捲曲口器靠「微槽毛細＋雙相壓力」像海綿吸管般吸取花蜜與露水', en: 'Butterfly Hybrid Capillary Straw' },
    sci: 'Lepidoptera · Split-tube fiber',
    field: { zh: '毛細雙工', en: 'Hybrid Wicking' },
    tag: 'physics',
    body: {
      zh: '過往教科書以為蝴蝶口器純粹像光滑塑膠吸管一樣靠口咽抽氣；微米斷層掃描卻揭露牠更像「微縫海綿吸管」：側壁縫隙靠毛細張力自動吸進哪怕只有幾滴的淺薄露水，再輔以咽泵吸上喉嚨。同時備妥被動毛細與主動抽吸兩段，從乾濕兩界都不落空。',
      en: 'Far from a simple drinking straw, butterfly proboscis walls weave slotted fibers acting like living sponge tubes—wicking paper-thin droplets passively before sipping deeper sips with throat pumps. Hybrid passive-active intakes handle both puddles and floods cleanly.'
    },
    note: {
      zh: 'Lehnert et al. / Kornev et al. (2013) 證實其奈米微槽能輕鬆吸收黏稠度差異懸殊的果漿、露水與泥灘礦物水。',
      en: 'Adaptive micro-gaps handle thin nectar, damp mud films, and sticky tree sap effortlessly.'
    },
    query: 'butterfly proboscis capillary sponge drinking straw Kornev 2013'
  },
  {
    id: 'leaf-stomata-diffusion-edge',
    title: { zh: '氣孔「邊緣效應」讓無數微小散開小孔的總通氣率遠勝同等面積一個大洞', en: 'Perimeter-Dominated Pore Diffusion' },
    sci: 'Stefan’s diameter law (∝ r, not r²)',
    field: { zh: '邊緣紅利', en: 'Small-Hole Leverage' },
    tag: 'physics',
    body: {
      zh: '穿過超小氣孔的氣體擴散速率其實正比於孔的「周長（半徑 r）」而非「面積（r²）」！因此植物葉片在總開口面積不到 2% 的極窄範圍內鋪滿數萬個微米氣孔，卻換回接近整片完全敞開水面一半的二氧化碳吞吐量並大幅鎖水。切細分散開通往往勝過開一扇巨門。',
      en: 'Gas escaping tiny pores scales with perimeter rather than open area (Stefan’s law), so packing thousands of microscopic stomata across <2% of a leaf captures staggering CO₂ flux while curbing water drag. Lots of tiny distributed ports outperform one giant hatch.'
    },
    note: {
      zh: '物理學家 Josef Stefan 於 1881 年推導出這項令植物生理界驚嘆的微孔擴散紅利定律。',
      en: 'Classic diffusion geometry explaining why nature favors dense micro-pore arrays over gaping slits.'
    },
    query: 'Stefan diameter law stomatal diffusion perimeter leaf area'
  },
  {
    id: 'whale-singing-harmonic-phase',
    title: { zh: '陸地與水中動物多數利用「頻率越低體型越大」的自然物理誠實訊號', en: 'Physics-Enforced Honest Pitch' },
    sci: 'Formant dispersion · Mass scaling',
    field: { zh: '物理錨定', en: 'Unfakeable Physics' },
    tag: 'physics',
    body: {
      zh: '紅鹿吼叫、鱷魚震波與人類低沉嗓音的共振頻率直接受聲道長度與聲帶質量鎖死，小個子很難光靠裝腔作勢偽裝出巨獸共鳴音。最堅固可靠的驗證指標永遠直接錨定在難以篡改的底層物理尺寸上。',
      en: 'Low resonant booms depend rigidly on vocal-tract length and body mass—small rivals cannot fake towering bass timbre effortlessly across red deer, alligators, or frogs. Tie trust signals directly to hard physics that refuses cheap forgery.'
    },
    note: {
      zh: '當然少數如考拉或鎚頭果蝠也演化出誇張下垂喉囊稍加「誇大聲量」，展開自然界的微幅音響軍備賽。',
      en: 'Exceptions like descending larynxes in red deer and koalas bend physics modestly inside signaling races.'
    },
    query: 'red deer vocal formant honest signal body size physics Fitch'
  },
  {
    id: 'spider-silk-supercontraction',
    title: { zh: '蜘蛛絲遇見晨露高濕會自動「超收縮」拉緊鬆弛網面回復彈性', en: 'Spider Silk Humidity Re-Tension' },
    sci: 'Supercontraction · Morning dew',
    field: { zh: '濕度校準', en: 'Passive Retuning' },
    tag: 'physics',
    body: {
      zh: '整夜被狂風與蟲撞扯鬆的蜘蛛網到了清晨吸到濕氣，牽引絲竟能自動收縮最高達五成，順道替整張網重新校正預張力與結構共振頻率而不需蜘蛛親手重拉。巧妙選擇對環境基線敏感的材料就能換取免費定期校準。',
      en: 'Morning dew saturates slackened dragline threads, triggering spontaneous “supercontraction” that re-tensions sagging webs back to taut hunting readiness automatically. Pick materials attuned to daily cycles for zero-effort periodic retuning.'
    },
    note: {
      zh: 'Agnarsson et al. 與 Boutry & Blackledge 定量揭示超收縮既調節彈性剛度亦同步維持蜘蛛讀波靈敏度。',
      en: 'Restores crisp acoustic vibration tuning after overnight wear without spinning fresh silk.'
    },
    query: 'spider silk supercontraction humidity tension recovery Blackledge'
  },
  {
    id: 'bee-static-charge-flower-sense',
    title: { zh: '飛行的蜜蜂帶微正電，能憑花朵剛被吸走花蜜的「微弱靜電變化」秒判是否空花', en: 'Bee Floral Electric-Field Sensing' },
    sci: 'Bumblebee mechanosensory hairs',
    field: { zh: '隱形標籤', en: 'Electro-Stamps' },
    tag: 'physics',
    body: {
      zh: '飛行磨擦讓大黃蜂累積微正電，而接地植物花朵微帶負電；一旦某蜂剛造訪吸乾花蜜，花朵電場會瞬間偏移數分鐘——下一隻飛近的蜂憑細毛感應到「剛被用過」的靜電殘影就直接略過省時。把剛更新過的「已造訪標記」留在免費物理場域上，省掉整套通訊系統。',
      en: 'Airborne bees pick up positive static charge against grounded negative blooms; each visit flips a flower’s electric aura briefly, warning passing bees via quivering hairs not to waste trips on dry cups. Brief passive field stamps act as effortless “taken” flags.'
    },
    note: {
      zh: 'Clarke et al., Science (2013) 首度實測證實熊蜂確實能偵測花朵靜電場形狀並學會區分剛訪花與滿蜜花。',
      en: 'Clarke et al. (2013) proved bumblebees read subtle floral electric fields as live nectar receipts.'
    },
    query: 'bumblebee floral electric field Clarke 2013 Science nectar'
  },
  {
    id: 'earthworm-fluid-skeleton-hydrostat',
    title: { zh: '章魚腕足與大象鼻子全無硬骨頭，靠「體液不可壓縮」達成無限自由度操縱', en: 'Hydrostatic Zero-Bone Actuators' },
    sci: 'Muscular hydrostat',
    field: { zh: '軟性致動', en: 'Infinite Degrees' },
    tag: 'physics',
    body: {
      zh: '象鼻、人類舌頭與章魚觸手裡一根骨頭都沒有，只靠縱向、環向與斜向三組緊密肌肉擠壓不可壓縮的水性組織——一處壓細另一處就必然拉長彎曲——自由度近乎無限且極耐撞擊。在空間受限與形狀難預測場域，軟體等容液壓遠比多軸死硬關節靈活。',
      en: 'Elephant trunks, octopus arms, and human tongues hold zero bones—cross-woven muscles squeeze incompressible fluid tissue so squeezing one plane bends or extends another seamlessly. Constant-volume soft hydraulics thrive wherever rigid hinges jam.'
    },
    note: {
      zh: 'Kier & Smith (1985) 統一闡述「肌肉液壓骨架」（muscular hydrostat）是軟機器人柔性機械臂的靈感始祖。',
      en: 'Classic Kier & Smith (1985) blueprint powering soft-robotic surgical manipulators worldwide.'
    },
    query: 'muscular hydrostat elephant trunk octopus tongue Kier Smith 1985'
  },
  {
    id: 'coyote-sound-refractions-night',
    title: { zh: '沙漠夜晚冷地暖空把聲波彎折壓回地面，讓鳴叫與警報傳得比白晝遠數倍', en: 'Nocturnal Thermal Sound Ducting' },
    sci: 'Atmospheric temperature inversion',
    field: { zh: '聲學導波', en: 'Thermal Inversion' },
    tag: 'physics',
    body: {
      zh: '白天炙熱地面向上遞冷，聲波會被折射彎向高空迅速消散；夜晚地表驟冷形成逆溫層反而把聲音壓回貼地傳播數公里。了解環境物理場的日夜翻轉，便能只選對時段發出最低功率的遠距廣播。',
      en: 'Sunny ground bends acoustic waves harmlessly skyward; cool desert nights invert air layers to curve sound straight back down across kilometers—handing nocturnal frogs, lions, and coyotes booming reach free. Time broadcasts strictly for favorable medium shifts.'
    },
    note: {
      zh: 'Larom et al. (1997) 實測證實非洲草原象低頻次聲波在黎明前與黃昏的傳播覆蓋面積可達烈日正午的數倍之大。',
      en: 'Larom et al. (1997) measured elephant infrasound ranges tripling cleanly inside twilight inversions.'
    },
    query: 'elephant infrasound temperature inversion twilight range Larom 1997'
  },
  {
    id: 'gecko-water-drop-bounce-super',
    title: { zh: '自然界中幾乎所有飛撲或急停皆服從「控制論負回饋＋前饋預測」雙環', en: 'Predictive Forward-Model Control' },
    sci: 'Efference copy · Cerebellum',
    field: { zh: '前饋預測', en: 'Feedforward Control' },
    tag: 'physics',
    body: {
      zh: '神經訊號傳輸其實慢得要命（視網膜到大腦動輒一百毫秒）；若網球手與老鷹全等眼睛看見誤差才補救早就錯過目標，於是大腦內建「內部物理模擬器」在動作發出瞬間先預測後果提前抵消誤差，視覺只負責事後微調校準。高延遲系統必得靠前饋預測撐起即時流暢度。',
      en: 'Biological nerves lag painfully slow (~100 ms), so hawks and pianists pair feedback with an internal forward simulator predicting outcomes before sensory reports arrive—reserving vision merely for gentle drift fixes. Laggy networks need predictive models to stay crisp.'
    },
    note: {
      zh: '小腦與運動皮質送出的「傳出副本」（efference copy）同時解釋為何你自己搔自己癢卻完全不會覺得癢。',
      en: 'Efference copies explain why self-tickling falls flat—brains subtract their own predicted touch.'
    },
    query: 'forward model efference copy motor control latency cerebellum'
  },
  {
    id: 'slime-mold-wave-memory-freq',
    title: { zh: '多頭絨泡菌竟然懂得記住「每隔六十分鐘就變冷一次」的節奏並提早減速', en: 'Slime Mold Periodic Anticipation' },
    sci: 'Physarum · Interval memory',
    field: { zh: '節奏預測', en: 'Cyclic Anticipation' },
    tag: 'physics',
    body: {
      zh: '沒有大腦也沒有神經元的單細胞黏菌，在連續三次每隔一小時遭遇十分鐘冷乾氣流減速後，第四次即使沒有任何冷氣吹來，到了整點時間竟然也自己提前放慢爬行速度「等待危機」。即使最簡陋的振盪器系統也能編碼簡單時序週期進行預判。',
      en: 'After three cold-dry blasts spaced precisely 60 minutes apart, brainless Physarum slows down right on cue at hour four even when weather stays balmy—anticipating periodic stress solely via internal chemical oscillators. Simple rhythms anticipate recurring cycles cheap.'
    },
    note: {
      zh: 'Saigusa et al., Phys. Rev. Lett. (2008) 發表這項震撼非線性物理界的無腦週期預測實驗。',
      en: 'Saigusa et al., PRL (2008) demonstrated simple biological oscillators memorizing rhythmic external pulses.'
    },
    query: 'Physarum polycephalum anticipate periodic events Saigusa 2008 PRL'
  },
  {
    id: 'butterfly-wing-vein-flapping-drag',
    title: { zh: '飛蟲拍翼瞬間「拍合後猛然甩開」（Clap and Fling）在微小尺寸搾出巨大升力', en: 'Insect Clap-and-Fling Lift' },
    sci: 'Weis-Fogh (1973) · Encarsia',
    field: { zh: '微渦增升', en: 'Vortex Boosting' },
    tag: 'physics',
    body: {
      zh: '體長不到一毫米的微型寄生蜂在黏稠空氣中幾乎無法靠傳統機翼飛起；牠乾脆讓兩片薄翼在高處啪一聲貼合、再先開前緣如打開書本般吸入低壓空氣產生超強啟動渦流，瞬間搾出足以起飛的超額升力。在極限條件下善用邊界瞬態干涉能超越穩態公式極限。',
      en: 'Microscopic wasps too tiny for smooth glide wings smash twin blades shut overhead and peel them apart like an opening book—sucking intense low-pressure circulation straight between them for emergency lift. Smart transient interference beats steady-state physics ceilings.'
    },
    note: {
      zh: 'Torkel Weis-Fogh (1973) 解開此機構；許多蝴蝶甚至靠柔韌翅膀杯狀拍合藉此獲得額外逃生衝刺加速度（Johansson & Henningsson 2021）。',
      en: 'Confirmed across butterflies too (Johansson & Henningsson 2021) as cupped flexible clap boosters.'
    },
    query: 'clap and fling insect flight Weis-Fogh butterfly cupped wing'
  },
  {
    id: 'bat-doppler-hair-sensor-wind',
    title: { zh: '鯨豚、鳥類與人類走路皆不約而同落入「弗勞德數」（Fr ≈ 0.5）換檔邊界', en: 'Froude Number Gait Boundary' },
    sci: 'Fr = v² / (g·L)',
    field: { zh: '無因次邊界', en: 'Universal Cutoff' },
    tag: 'physics',
    body: {
      zh: '無論是身高十幾公分的鵪鶉、人類還是數十噸重的恐龍化石，從走路切換成跑步的臨界速度全由同一個無因次指標「弗勞德數 ≈ 0.5」控制——超過此點倒單擺向心力會把身體甩離地面飛起。找出背後主宰全局的無因次比值，才能跨體型精準預測崩潰或換檔點。',
      en: 'Whether quail, child, adult human, or giant dinosaur, switching from walking to running triggers right near Froude number ~0.5—where pendulum centripetal lift threatens to pop feet cleanly off ground. Master dimensionless ratios to forecast limits across scales.'
    },
    note: {
      zh: 'R. McNeill Alexander 據此成功反推出已滅絕暴龍與大型蜥腳類恐龍當年的實際行走與小跑速限。',
      en: 'Paleontologists plug leg length directly into Alexander’s Froude equation to reconstruct ancient dino speeds.'
    },
    query: 'Froude number walk run transition McNeill Alexander 0.5'
  },
  {
    id: 'dolphin-bubble-wall-impedance',
    title: { zh: '座頭鯨吐出密實氣泡牆形成聲學「鏡面屏障」將魚聲與回音封死在圈內', en: 'Bubble Curtain Acoustic Shield' },
    sci: 'Air-water impedance cliff',
    field: { zh: '阻抗隔絕', en: 'Impedance Wall' },
    tag: 'physics',
    body: {
      zh: '空氣與海水的聲阻抗相差數千倍，因此一片看似脆弱飄忽的薄薄氣泡幕在水下竟如同實心混凝土牆般反射聲波並震嚇魚群不敢衝出。利用極小密度的相態邊界製造強烈阻抗斷層，是低耗材阻斷能量穿透過境的妙招。',
      en: 'Because air and water carry wildly mismatched acoustic impedances, thin curtains of rising bubbles bounce booming sound back almost like solid walls—corralling fish schools neatly inside acoustic fences. Steep impedance cliffs block waves cheaply.'
    },
    note: {
      zh: '人類海上離岸風電打樁工程如今也普遍借用環繞「氣泡帷幕」來大幅衰減水下巨響保護鯨豚聽覺。',
      en: 'Offshore wind farms wrap hammering piles in bubble curtains specifically to spare marine mammals’ ears.'
    },
    query: 'bubble curtain acoustic impedance offshore piling whale protection'
  },
  {
    id: 'wood-spider-web-frequency-filter',
    title: { zh: '蜥蜴斷尾掉在地上會持續劇烈抽搐超過半小時，靠「離線中樞脈衝器」騙敵', en: 'Detached Tail Autonomous Thrash' },
    sci: 'Central pattern generator (CPG)',
    field: { zh: '離線節律', en: 'Autonomous CPG' },
    tag: 'physics',
    body: {
      zh: '斷落在地的守宮尾巴完全沒接大腦，卻能在草叢裡做出變化多端且持久的翻滾跳躍誘騙貓鳥轉移焦點，背後全靠尾脊髓裡自給自足的「中樞模式產生器」（CPG）振盪電路與肌電反饋。將簡易節律引擎分散內嵌於子模組，連斷線後都能自行演完退場劇本。',
      en: 'Severed gecko tails keep twisting wildly on leaves for minutes disconnected from the brain, powered strictly by self-contained spinal oscillators (CPGs) turning residual ATP into convincing decoys. Local rhythm loops execute graceful routines totally offline.'
    },
    note: {
      zh: 'Higham & Russell, Biology Letters (2010) 透過肌電追蹤證實斷尾居然能依地面摩擦回饋調整出不同節奏翻跳型態。',
      en: 'Higham & Russell (2010) recorded context-sensitive flip patterns from completely unattached tails.'
    },
    query: 'autotomized gecko tail central pattern generator Higham 2010'
  },
  {
    id: 'mammal-circadian-entrainment-blue',
    title: { zh: '眼球除了看世界的視桿與視錐，還藏著只測藍光日夜的第三種感光通道', en: 'Non-Visual Blue-Light Clock Sensor' },
    sci: 'ipRGC · Melanopsin (~480 nm)',
    field: { zh: '雙軌感官', en: 'Dedicated Clock Eye' },
    tag: 'physics',
    body: {
      zh: '就算完全失明看不見任何影像的患者，體內生理時鐘有時仍能正常追隨日出日落：因為視網膜另有少數專門測藍光總亮度的「視黑素感光神經節細胞」（ipRGC）繞過成像區直通大腦時鐘中樞。把「精緻成像」與「低解析環境基準校準」拆成兩條線路，永不彼此牽絆。',
      en: 'Even some blind people track dawn and dusk reliably via specialized retinal ganglion cells sensing ambient blue sky brightness strictly—wired straight to master clocks, bypassing image vision completely. Keep high-res feeds separate from simple ambient synchronization sensors.'
    },
    note: {
      zh: 'Berson et al. 與 Hattar et al., Science (2002) 揭曉這套第三感光系統，也解釋深夜滑藍光螢幕會強烈延後褪黑激素分泌。',
      en: 'Explains why cool blue LED screens trick internal circadian clocks into mistaking midnight for bright noon.'
    },
    query: 'melanopsin ipRGC circadian entrainment 480 nm Berson 2002'
  },
  {
    id: 'coral-bleach-heat-diff-balance',
    title: { zh: '海浪捲動波浪碎沫與風吹水面波紋遵循「能量級聯」一路破碎成微米熱量', en: 'Kolmogorov Turbulent Energy Cascade' },
    sci: 'Richardson · k^(−5/3) spectrum',
    field: { zh: '亂流拆解', en: 'Energy Cascade' },
    tag: 'physics',
    body: {
      zh: '海洋巨浪、颶風氣旋到咖啡拉花奶泡裡的亂流，總先把大尺度能量無損拆成中渦流、再撕成微渦流，直到小到黏滯力接管才平穩化為微弱溫熱消散。多層級緩衝轉化能讓毀滅性的宏觀動能安穩耗散在微觀邊界裡。',
      en: 'Ocean swells, hurricanes, and stirred tea pour kinetic power from giant eddies steadily down into finer and finer swirls until viscous friction finally converts motion calmly into gentle warmth. Staged cascading bleeds fierce shocks softly away.'
    },
    note: {
      zh: '物理學家 Kolmogorov (1941) 推導出著名的 `-5/3` 慣性子區能量譜冪律，跨尺度支配地球所有高雷諾數流體。',
      en: 'Kolmogorov’s −5/3 scaling remains one of classical physics’ most enduring cross-domain laws.'
    },
    query: 'Kolmogorov turbulence energy cascade minus five thirds spectrum'
  },
  {
    id: 'lotus-leaf-super-elastic-water',
    title: { zh: '壁虎攀壁與蒼蠅爬天花板依靠微觀「凡得瓦引力」且完全不受重力方向影響', en: 'Scale-Free Van der Waals Grip' },
    sci: 'Electrodynamic short-range force',
    field: { zh: '微觀黏力', en: 'Short-Range Glue' },
    tag: 'physics',
    body: {
      zh: '兩個極度平坦乾燥的物體只要距離貼近到奈米等級，即使完全無膠水無磁鐵，分子瞬時偶極產生的凡得瓦微力相加起來也足以吊起驚人重量。把接觸距離壓縮千倍並切成數億根順應凹凸的細毛，就能讓微弱物理力躍升為主力引擎。',
      en: 'Push any two dry surfaces within nanometers and fleeting dipole attractions sum into powerful dry adhesion—no glue, magnet, or suction cup needed. Breaking one stiff pad into millions of compliant micro-tips multiplies real contact area enormously.'
    },
    note: {
      zh: '壁虎腳底總面積雖僅幾平方公分，若全部奈米鏟狀毛同時貼合理論可產生足以拉住百公斤級的驚人靜態剪切力。',
      en: 'Contact splitting scales adhesion steeply with total perimeter rather than flat surface area alone.'
    },
    query: 'gecko contact splitting van der Waals adhesion Arzt 2003 PNAS'
  },
  {
    id: 'salmon-magnetic-orientation-field',
    title: { zh: '沙丁魚與蜜蜂體內發現微米磁鐵礦顆粒可能提供局部地磁感測，但完整機轉仍審慎查證', en: 'Biogenic Magnetite Nuance' },
    sci: 'Magnetosomes · Magnetotactic bacteria',
    field: { zh: '磁感考證', en: 'Magnetosome Audit' },
    tag: 'physics',
    body: {
      zh: '趨磁細菌體內確定能長出一串筆直的「磁小體」奈米磁鐵像微型指南針般被動對齊地磁上下指引找回缺氧泥底；至於鳥類與魚類是否同樣依賴神經內磁鐵晶體配合隱花色素量子羅盤，學界至今仍在嚴格重複驗證，拒將推測當定論。',
      en: 'Magnetotactic bacteria unambiguously string straight chains of magnetite crystals that steer cells passively along magnetic field lines down toward anoxic mud; in birds and trout, exact magnetite links remain under tough scrutiny alongside quantum radical-pair clocks. Hold verified proofs clear of speculation.'
    },
    note: {
      zh: 'Treiber et al., Nature (2012) 證實早先被譽為鴿喙磁受體的細胞其實大多只是含鐵巨噬免疫細胞，經典修正案例。',
      en: 'Treiber et al. (2012) revised pigeon-beak lore by identifying iron-rich dots as immune macrophages instead.'
    },
    query: 'magnetotactic bacteria magnetosome pigeon beak iron macrophage Treiber'
  },
  {
    id: 'tumble-homeostasis-integral-control',
    title: { zh: '大腸桿菌能自動適應高出十萬倍濃度的蔗糖背景仍保持靈敏，靠內建「積分負回饋」', en: 'Bacterial Perfect Integral Control' },
    sci: 'CheR/CheB methylation · Robustness',
    field: { zh: '背景歸零', en: 'Background Reset' },
    tag: 'physics',
    body: {
      zh: '走進強糖水區若感測器瞬間「爆表失明」就再也找不到更濃處；大腸桿菌靠緩慢甲基化受體蛋白把高背景濃度當作新零點自動歸零（精準適應），繼續對微幅梯度敏銳反應。任何要在跨五個數量級場域存活的偵測器，都必須內建自動去基線的積分回饋。',
      en: 'Without dynamic re-zeroing, stepping into rich sugar would blind a bacterium permanently; slow methylation tags cancel ambient background steadily back to baseline so tiny fresh slopes still pop clearly. Build integral auto-zeroing into every wide-range sensor.'
    },
    note: {
      zh: 'Barkai & Leibler, Nature (1997) 與 Yi et al., PNAS (2000) 證明細菌趨化迴路是極簡卻數學上嚴格的「強健積分控制器」。',
      en: 'Exact molecular implementation of industrial PID integral control inside a single tiny microbe.'
    },
    query: 'E. coli chemotaxis integral feedback control Barkai Leibler Yi'
  },
  {
    id: 'fish-lateral-line-dipole-map',
    title: { zh: '盲洞魚與普通魚靠體側水壓陣列直接讀出對手距離與方向（水動力成像）', en: 'Lateral-Line Hydrodynamic Imaging' },
    sci: 'Neuromasts · Dipole velocity field',
    field: { zh: '壓力視覺', en: 'Flow Imaging' },
    tag: 'physics',
    body: {
      zh: '在漆黑洞穴裡毫無眼睛的盲魚，沿身側一字排開的微毛孔陣列能精密重建附近泳動魚類或靜止牆壁排開的微水流場，在伸手不見五指的混濁環境裡照樣精準閃避轉彎。感官不一定要追逐光子，流體場本身的彎曲變化也能畫出完整地圖。',
      en: 'Sightless cavefish thread murky obstacles smoothly by mapping subtle pressure ripples deflected off rocks and rival swimmers across lateral-line pore arrays. Whenever optical sight fails, ambient field distortions paint vivid usable silhouettes.'
    },
    note: {
      zh: '水中機器人與潛艇研究界正參考盲魚側線壓差陣列打造「近場零光聲納防撞感測條」。',
      en: 'Inspires silent passive obstacle-avoidance strips mounted along autonomous underwater drones.'
    },
    query: 'blind cavefish lateral line hydrodynamic imaging neuromast'
  },
  {
    id: 'electric-fish-active-sphere-image',
    title: { zh: '弱電魚藉物體「扭曲自身電場線」分辨岩石與導電魚肉的電容差異', en: 'Active Electrolocation Capacitance' },
    sci: 'Apteronotus · Conductivity map',
    field: { zh: '電場探傷', en: 'Field Distortion' },
    tag: 'physics',
    body: {
      zh: '非洲象鼻魚與南美刀魚在渾濁泥河中持續包圍自己一層低壓偶極電場：導體獵物讓電力線聚攏、絕緣石塊讓電力線彎散，魚皮膚表面數千顆電受體甚至能讀出「電容相位差」秒判活體與死物。只讀單純強度分不清真假，補上相位資訊就能區別活生生材質。',
      en: 'Mud-river elephantnose fish shroud themselves in weak electric bubbles: rocks push lines outward while conductive prey pulls them tight, and phase shifts separate living flesh from dead twigs. Adding phase readouts distinguishes materials amplitude misses.'
    },
    note: {
      zh: '非洲象鼻魚擁有動物界已知「腦重／體重比例」最驚人的巨大小腦瓣（mormyrocerebellum），專供即時運算電場影像。',
      en: 'Giant specialized cerebella crunch continuous real-time electric images across every swim stroke.'
    },
    query: 'elephantnose fish active electrolocation capacitance phase shift'
  },
  {
    id: 'frog-ear-pressure-gradient-pin',
    title: { zh: '樹蛙體格太小無法靠雙耳時間差定位聲音，改靠「兩耳相通的空氣管」放大相位差', en: 'Internally Coupled Frog Ears' },
    sci: 'Pressure-gradient receiver',
    field: { zh: '內部耦合', en: 'Coupled Detectors' },
    tag: 'physics',
    body: {
      zh: '小青蛙兩耳距離不到一公分，聲波到達左右兩側的時間差短到幾十微秒極難分辨；於是演化把兩側鼓膜直接用空氣腔管接通到口腔內部，讓聲波同時從內外夾擊同一片鼓膜產生強烈方向性振幅差。硬體間距太小時，將兩側訊號在內部耦合干涉反而把差異拉大。',
      en: 'Tiny tree frogs have ears far too close for clean arrival timing, so open air tunnels link both eardrums straight through the mouth—turning faint outside delays into big directional interference swings. Coupling cramped sensors internally amplifies resolution.'
    },
    note: {
      zh: '同樣聰明的「內部耦合耳」微機械設計也被複製於極小助聽器與迷你定位麥克風陣列（Ormia fly inspiration）。',
      en: 'Even tinier Ormia parasitoid flies use mechanically coupled ear bridges inspiring nano directional microphones.'
    },
    query: 'Ormia ochracea frog coupled ears directional microphone Miles'
  },
  {
    id: 'gecko-water-repel-leaf-acoustic',
    title: { zh: '鯨豚、鳥類與人類聲帶發聲竟然共享同套物理「肌彈氣動振盪機制」', en: 'Universal Myoelastic Voice Engine' },
    sci: 'Self-sustained vocal fold oscillation',
    field: { zh: '跨界發聲', en: 'Shared Voice Physics' },
    tag: 'physics',
    body: {
      zh: '不論是大象低吼、人類歌唱還是藍鯨在深海低頻嗡鳴，生物都靠氣流穿過柔軟彈性瓣膜誘發伯努利負壓自發震盪，免去神經以每秒數百赫茲硬抽動肌肉。善用「穩定流體＋彈性瓣膜」即可極低神經負荷生出極豐富諧波與音量變化。',
      en: 'From singing humans to booming whales and honking ducks, airflow sweeping past springy tissue folds sparks self-sustaining vibrations—no nerves required to twitch hundreds of times per second. Fluid flow over supple valves outputs rich sound effortlessly.'
    },
    note: {
      zh: 'Elemans et al., Nature (2024) 證實鬚鯨喉部演化出專屬巨大脂肪墊共鳴振動機構，依然服從相同的空氣／氣動自激振盪物理。',
      en: 'Elemans et al., Nature (2024) mapped giant vocal cushions powering deep-sea baleen songs.'
    },
    query: 'baleen whale larynx voice production Elemans 2024 Nature'
  },
  {
    id: 'sperm-whale-ambergris-lipid-buff',
    title: { zh: '植物幹細胞靠「兩套極簡相反激素（生長素／細胞分裂素）」決定長根還是長葉', en: 'Hormone Ratio Developmental Switch' },
    sci: 'Auxin vs Cytokinin ratio',
    field: { zh: '雙閥比例', en: 'Ratio Steering' },
    tag: 'physics',
    body: {
      zh: '植物不必為每個器官設計繁複地址清單，只要在培養皿裡調高「生長素／細胞分裂素比值」組織便專心抽根，調高相反比例就瘋長枝葉，中間等量則安靜長成癒傷組織。控制龐大複雜系統常不需上百顆旋鈕，抓準一組對抗比例尺就能平滑切換狀態。',
      en: 'Tweak auxin higher than cytokinin in plant tissue and bare blobs sprout roots; flip the ratio upward and leafy shoots erupt; tie them even and calm undifferentiated callus grows. Opposing ratios steer complex branching cleanly with minimal dials.'
    },
    note: {
      zh: 'Skoog & Miller (1957) 發現的這組雙激素比例律至今仍是全球蘭花組培與植物生物技術的核心基石。',
      en: 'Skoog & Miller’s classic 1957 discovery powers plant tissue culture and propagation globally.'
    },
    query: 'auxin cytokinin ratio root shoot Skoog Miller 1957'
  },
  {
    id: 'phytoplankton-gyrotaxis-swim',
    title: { zh: '微藻上浮聚集靠「重力拉偏重心＋剪切流扭轉」的純物理自動導航（迴轉趨性）', en: 'Microalgal Passive Gyrotaxis' },
    sci: 'Bottom-heavy swimming equilibrium',
    field: { zh: '純物理導', en: 'Passive Steering' },
    tag: 'physics',
    body: {
      zh: '許多微細海洋浮游藻根本沒有眼睛也沒有平衡神經，純粹長得「底部稍微沉重」讓重力天然把鼻子朝上對齊陽光區，遇見水流渦旋時又會被自動聚進上升流束中（迴轉趨性）。單純偏移一點重心就能在不裝任何晶片下完成自動姿態校準。',
      en: 'Eyeless ocean algae find sunlit surface waters cleanly simply by packing organelles slightly bottom-heavy so gravity tips heads upward automatically—and current shear herds them into rising ribbons. Slight mass offsets solve navigation with zero software.'
    },
    note: {
      zh: 'Kessler (1985) 與 Durham et al. (2013) 證實這項純物理傾角效應足以在平靜海面造出密集薄層藻華。',
      en: 'Durham et al. (2013) showed turbulent ocean vortices sort gyrotactic microbes spontaneously into dense patches.'
    },
    query: 'gyrotaxis phytoplankton bottom heavy swimming shear Durham 2013'
  },
  {
    id: 'lizard-heat-shiver-thermal-hyst',
    title: { zh: '多數變溫與溫血生物開關溫控皆帶有「滯後區」（Hysteresis）防止狂開狂關', en: 'Thermal Hysteresis Anti-Chatter' },
    sci: 'Deadband / Schmitt trigger',
    field: { zh: '防抖死區', en: 'Anti-Chatter Bands' },
    tag: 'physics',
    body: {
      zh: '如果冷氣設在剛好 25.0°C 一度不差，溫度只要上下抖 0.01 度壓縮機就會一秒狂跳十次燒毀；無論人體發汗顫抖、植物氣孔還是沙漠蜥蜴進出陰影穴口，開與關的門檻永遠刻意錯開兩三度。預留一段安靜滯後死區，能保護執行機構不被邊界雜訊撕碎。',
      en: 'Desert lizards duck underground above ~38°C yet don’t pop straight back out until cooling near ~33°C—leaving a wide calm gap between start and stop thresholds so borderline flickers never thrash actuators wildly. Hysteresis silences chatter everywhere.'
    },
    note: {
      zh: '與電子學裡的「施密特觸發器」（Schmitt trigger）與家用恆溫控制器死區設計屬同款穩定通則。',
      en: 'Biological counterpart to Schmitt triggers and thermostat deadbands curing noisy boundary switches.'
    },
    query: 'thermoregulation hysteresis deadband Schmitt trigger desert lizard'
  },
  {
    id: 'squid-chromatic-neural-diffusion',
    title: { zh: '許多自然界極限現象皆遵循「幾何布朗／Lévy 間歇」爭議：長步飛行更需統計檢核', en: 'Lévy Flight Empirical Reality Check' },
    sci: 'Power-law step length audit',
    field: { zh: '統計複核', en: 'Model Skepticism' },
    tag: 'physics',
    body: {
      zh: '九十年代生態物理界一度熱衷宣稱從信天翁、鯊魚到人類覓食全都是完美的「Lévy 隨機長短跳」最佳演算法；後來嚴格再測（Edwards et al. 2007）卻發現許多早年數據混入了錯誤分箱或複合指數分布。面對過度迷人且放諸四海皆準的冪律故事，永遠保持獨立模型比較。',
      en: 'Exciting early papers crowned Lévy-flight walks the universal optimal foraging law from albatrosses to sharks—before rigorous re-tests (Edwards et al. 2007) found simpler composite searches explained many datasets better. Universal power-law tales deserve strict null tests.'
    },
    note: {
      zh: '當然在極端稀疏未知目標搜尋中，穿插少量長跳躍的混合搜尋策略本身依然具穩固模擬與實證價值。',
      en: 'Composite short-search-plus-long-relocation tactics remain practically superb even without strict pure power laws.'
    },
    query: 'Levy flight foraging controversy Edwards 2007 Nature albatross'
  },
  {
    id: 'fractal-allometry-pipe-model',
    title: { zh: '大樹樹冠橫截面總面積往往近似等於下方主樹幹截面積（達文西法則）', en: 'Da Vinci Tree Area Rule' },
    sci: 'A₀ ≈ Σ Aᵢ · Pipe model nuance',
    field: { zh: '截面守恆', en: 'Area Conservation' },
    tag: 'physics',
    body: {
      zh: '達文西早在筆記本觀察到：「一棵大樹所有分枝在同一高度的橫截面積總和，幾乎等於下方主幹的橫截面積。」這讓內部輸送管道與機械支承像一束獨立平行細吸管般順暢延展而不發生流體塞車；當然現代研究也提醒樹種與風力負載會把指數微微推偏 2.0 附近。',
      en: 'Leonardo da Vinci sketched that tree trunk cross-sections roughly match the summed areas of their branching daughters—picturing woody stems as neat parallel drinking-straw bundles. Modern scans confirm the heuristic closely while noting wind-load exponent shifts.'
    },
    note: {
      zh: 'Eloy, Phys. Rev. Lett. (2011) 更進一步從「抵抗強風吹折」純結構力學角度推導出相同的面積守恆傾向。',
      en: 'Eloy (2011) linked da Vinci’s rule directly to optimizing canopy trunks against gust bending fractures.'
    },
    query: 'Leonardo da Vinci tree branching area rule Eloy 2011 PRL'
  },
  {
    id: 'plant-wilson-gravitropism-statolith',
    title: { zh: '植物根尖靠「滾動的澱粉重石」感測哪邊是地下（澱粉體平衡石）', en: 'Plant Gravity-Sensing Pebbles' },
    sci: 'Amyloplast statoliths',
    field: { zh: '極簡傾斜儀', en: 'Gravity Pebbles' },
    tag: 'physics',
    body: {
      zh: '沒有耳朵也沒有神經系統的植物，在根尖與莖部細胞內裝著一粒粒比細胞質沉重的高密度澱粉粒（平衡石），只要整株樹被風吹歪，澱粉石立刻滑落壓向新底側觸發生長素改道彎回垂直。一顆自由滾動的小重石就是最便宜可靠的傾斜儀。',
      en: 'Devoid of brains or inner ears, plant tips stow dense tumbling starch grains inside pocket cells; tilt a potted sprout sideways and pebbles roll instantly onto the new lower wall, redirecting auxin to straighten shoots skyward. Free gravity marbles beat complex accelerometers.'
    },
    note: {
      zh: '近期物理研究（Bérut et al. 2018）甚至發現植物細胞靠主動震動讓澱粉石保持「低摩擦流化」，連僅幾度的微小歪斜都能偵測出來。',
      en: 'Bérut et al. (2018) revealed subtle intracellular jitter unjams starch grains so even 1° tilts register cleanly.'
    },
    query: 'plant gravitropism amyloplast statoliths Bérut 2018 PNAS'
  },
  {
    id: 'dolphin-ring-vortex-play',
    title: { zh: '部分水生植物與荷葉透過氣室氣體微壓差進行「主動熱加壓通氣」', en: 'Lotus Thermal Air Pump' },
    sci: 'Nelumbo nucifera · Thermo-osmosis',
    field: { zh: '熱壓通氣', en: 'Thermal Pumping' },
    tag: 'physics',
    body: {
      zh: '荷花扎根在完全缺氧臭泥裡，荷葉中心氣孔早晨受陽光微微加熱升溫比空氣高兩三度，觸發微孔熱滲透效應將含氧鮮空氣持續壓進中空葉柄直達泥底根莖，再由老葉排回廢氣。僅靠極微幾度日照溫差就能造出一台零零件長距離空壓機。',
      en: 'Rooted inside suffocating pond mud, sunlit young lotus leaves warm slightly above ambient air to drive subtle thermo-osmotic pressure—pumping fresh oxygen down hollow stems deep into roots and venting waste up older leaves. Two degrees of free sunshine replace mechanical blowers.'
    },
    note: {
      zh: 'Dacey (1980) 在黃色睡蓮首度量測此無機械「熱壓強制通風流」，每分鐘可輸送大量空氣至數公尺外根網。',
      en: 'Dacey (1980) clocked liters of daylight-driven pressurized airflow feeding buried lily rhizomes daily.'
    },
    query: 'lotus water lily thermo osmotic pressurized ventilation Dacey 1980'
  },
  {
    id: 'pine-wood-acoustics-violin',
    title: { zh: '冷杉均勻細密縱向木質細胞讓聲音順軸極速傳播，成就小提琴完美共鳴板', en: 'Spruce Wood Anisotropic Sound' },
    sci: 'Picea abies · High E/ρ ratio',
    field: { zh: '材質聲學', en: 'Acoustic Ratio' },
    tag: 'physics',
    body: {
      zh: '高海拔慢生的歐洲雲杉擁有極度輕盈且筆直均勻的管胞排列，讓縱向「剛度除以密度」（比楊氏模量）極高且內摩擦阻尼極低，音色得以清亮久駐。把極小質量與極高軸向連續性結合，就是頂級能量傳導載體的物理密碼。',
      en: 'Slow-grown alpine spruce packs straight, light, low-damping wood cells whose soaring stiffness-to-density ratio carries clear crisp vibration straight along the grain—making luthiers cherish old timber for violins and pianos. Continuity plus lightness breeds pure resonance.'
    },
    note: {
      zh: '現代碳纖維複合面板正致力透過控制纖維方向與泡棉夾芯逼近天然百年雲杉的聲學損耗指標。',
      en: 'Synthetics strive to match spruce’s effortless blend of high velocity sound speed and subtle warmth.'
    },
    query: 'spruce tonewood stiffness density ratio acoustics violin physics'
  },
  {
    id: 'mammal-circadian-noise-robust',
    title: { zh: '細胞時鐘靠「極長蛋白質翻譯延遲＋負回饋」自動生出穩定二十四小時節拍', en: 'Delayed Negative-Feedback Clocks' },
    sci: 'Delay differential oscillator',
    field: { zh: '延遲振盪', en: 'Delay Oscillators' },
    tag: 'physics',
    body: {
      zh: '即時生效的負回饋只會把系統拉成靜止直線；但只要刻意塞進一段幾小時的「合成→進核→抑制→分解」延遲，系統就會穩定永動震盪出約 24 小時節律。延遲在控制工程裡常是頭痛災難，卻正是生命打造穩定內建時鐘的核心零件。',
      en: 'Instant negative feedback flattens outputs dead; insert a purposeful hours-long lag between building a repressor and letting it brake production, and steady self-sustaining ~24-hour oscillations wake spontaneously. Controlled lag switches static brakes into rhythmic clocks.'
    },
    note: {
      zh: 'Jeffrey Hall、Michael Rosbash 與 Michael Young 因此套基因轉錄翻譯延遲振盪（TTFL）機轉榮獲 2017 年諾貝爾生理學或醫學獎。',
      en: 'Earned the 2017 Nobel Prize mapping the elegant PER/TIM negative-feedback loop across Drosophila.'
    },
    query: 'circadian oscillator delayed negative feedback TTFL Nobel 2017'
  },
  {
    id: 'bird-feather-oil-angle-rainbow',
    title: { zh: '水滴落入沸騰高溫鐵鍋會浮起滑動（萊頓弗羅斯特）；生物蒸汽與微毛則借類似氣墊減阻', en: 'Vapor & Air-Cushion Slip Physics' },
    sci: 'Plastron diving · Air sheath',
    field: { zh: '氣膜隔水', en: 'Plastron Breathing' },
    tag: 'physics',
    body: {
      zh: '水下潛水甲蟲與水蜘蛛並沒背著氧氣鋼瓶，而是藉疏水密毛鎖住一層銀亮「氣膜」（plastron）：既壓低接觸阻力又像永久物理鰓般，靠氧氣擴散分壓自動從周圍海水中源源不絕汲取新氧進氣膜裡長期潛伏。穩固微氣層把邊界變成零消耗呼吸器。',
      en: 'Diving beetles and water spiders never lug heavy air tanks—velvety water-hating hairs clamp a silvery air film (plastron) that doubles as a permanent physical gill pulling dissolved oxygen straight from water around them. Stable micro-bubbles turn liquid threats breathable.'
    },
    note: {
      zh: '與潛水員需不斷補充高壓氣瓶相反，只要不碰清潔劑破壞表面張力且水流含氧足夠，氣膜鰓可維持近乎無限潛期。',
      en: 'Works indefinitely in oxygenated streams unless soap pollutants destroy surface tension and drown the coat.'
    },
    query: 'plastron physical gill diving spider beetle air film respiration'
  },
  {
    id: 'mammal-ear-cochlea-logarithmic',
    title: { zh: '人類耳蝸把一萬倍頻率與一兆倍音量壓進對數螺旋通道，免系統瞬間溢位', en: 'Cochlear Logarithmic Compression' },
    sci: 'Tonotopic basilar membrane',
    field: { zh: '對數壓縮', en: 'Dynamic Range' },
    tag: 'physics',
    body: {
      zh: '從針落在地到噴射引擎起飛，外界聲能橫跨十二個數量級；人類耳蝸靠基底膜由窄硬（高音）漸變寬軟（低音）的指數螺旋設計配合外毛細胞動態放大微弱音，把龐大物理世界壓縮進有限神經放電窗裡。面對跨多個數量級的輸入，對數映射是防止溢位與致盲的唯一法門。',
      en: 'Sound power spans a trillion-fold range from whispers to jets; the coiled cochlea grades membrane stiffness exponentially alongside active amplifiers to compress fierce intensity spans neatly into tight neural bands. Logarithmic scaling defeats saturation cleanly.'
    },
    note: {
      zh: '人類視覺亮度感測、觸壓韋伯—費希納定律與地震芮氏規模同樣全數立基於對數尺度壓縮哲學。',
      en: 'Weber–Fechner scaling mirrors the same logarithmic instinct across vision, weight, and brightness.'
    },
    query: 'cochlea tonotopic logarithmic compression dynamic range basilar membrane'
  },
  {
    id: 'wave-diffraction-elephant-foot',
    title: { zh: '極低頻次聲波（<20 Hz）波長數十公尺能輕鬆繞過樹幹山丘覆蓋十公里平原', en: 'Infrasound Long-Wave Diffraction' },
    sci: 'λ > obstacle · Rayleigh bypass',
    field: { zh: '長波繞射', en: 'Obstacle Bypass' },
    tag: 'physics',
    body: {
      zh: '高頻鳥叫穿進茂密叢林很快被樹葉吸收擋死；非洲象與藍鯨乾脆壓低頻率至人類聽不見的次聲波段（波長遠大於樹幹），讓聲波毫不費力繞射穿過森林與岩石屏障直達數公里外家族。想穿過充滿雜碎障礙的場域，拉長特徵波長就能直接無痛繞道。',
      en: 'High chirps bounce helplessly off trunks and leaves, so elephants and blue whales rumble below human hearing—wavelengths spanning tens of meters bend smoothly right around boulders and dense groves for miles. Long slow waves sail effortlessly past small clutter.'
    },
    note: {
      zh: 'Payne et al. (1986) 帶著錄音設備在大象身旁發現原本「安靜的空氣」竟充滿密集震盪的低頻長距對話。',
      en: 'Katy Payne’s accidental discovery in a zoo unlocked decades of African elephant infrasound ecology.'
    },
    query: 'elephant infrasound diffraction long wavelength Payne 1986'
  },
  {
    id: 'fluid-boundary-layer-laminar-turb',
    title: { zh: '高爾夫球凹坑與鳥類絨羽同樣借微亂流延遲「氣流分離」，反而總阻力驟降', en: 'Tripped Turbulence Lowers Pressure Drag' },
    sci: 'Drag crisis · Re transition',
    field: { zh: '反向降阻', en: 'Controlled Turbulence' },
    tag: 'physics',
    body: {
      zh: '直覺總以為流線型應該越鏡面光滑阻力越低，但對於圓球與鈍體，一點點微小粗糙擾動會讓邊界層提早轉入微亂流並緊緊貼住背面不剝離，讓尾端低壓拖曳阻力瞬間腰斬（阻力危機）。適度微亂流比僵死層流更抗撕裂與剝離。',
      en: 'Mirror-smooth balls shed giant dragging wakes; subtle dimples trip a lively turbulent boundary skin that hugs rear curves far longer, slashing total pressure drag abruptly (drag crisis). Slight controlled chatter keeps fast flows glued cleanly in place.'
    },
    note: {
      zh: '同樣物理效應解釋了為何部分植物毛茸莖表面與快游動物皮膚微紋在特定雷諾數區間反而顯著減阻。',
      en: 'Reverses textbook intuition whenever wake separation dominates over simple skin friction.'
    },
    query: 'drag crisis golf ball dimples turbulent boundary layer separation'
  },
  {
    id: 'sand-hourglass-constant-flow',
    title: { zh: '為何沙漏不管上面剩多少沙，流出速度永遠恆定？（不同於水鐘越低越慢）', en: 'Hourglass Constant Janssen Flow' },
    sci: 'Janssen effect · Wall friction',
    field: { zh: '恆速卸壓', en: 'Constant-Rate Flow' },
    tag: 'physics',
    body: {
      zh: '水壺出水口越淺水流越慢，因為全靠上方水柱靜壓推擠；但乾燥沙漏裡的沙粒彼此靠摩擦拱起並把大半重量轉嫁給玻璃壁承受（楊森效應），使洞口壓力始終維持恆定達成完美等速計時。學會將頂端累積的巨量壓力轉導給堅固側壁分擔，就能保持穩定平滑輸出。',
      en: 'Water clocks slow steadily as water depth falls, yet dry hourglasses drain near-constant speed regardless of load—friction arches shunt overhead grain weight sideways onto glass walls so nozzle pressure never spikes (Janssen effect). Divert heavy loads into side walls for steady flow.'
    },
    note: {
      zh: '糧倉設計師若忽略楊森效應錯算穀倉側壁受力分布，往往會在滿載卸料瞬間發生嚴重倉壁爆裂。',
      en: 'Critical structural lesson across agricultural silos and granular hoppers worldwide.'
    },
    query: 'Janssen effect hourglass constant flow granular arch silo pressure'
  },
  {
    id: 'soap-film-steiner-tree-analog',
    title: { zh: '把四根釘子插進肥皂水提起，表面張力瞬間幫你解出難倒電腦的「史泰納最短樹」', en: 'Soap Film Analog Steiner Solver' },
    sci: 'Minimal energy analog computing',
    field: { zh: '物理算力', en: 'Analog Compute' },
    tag: 'physics',
    body: {
      zh: '找出連接多座城市且總長度最短的公路網（允許額外新增交叉點）屬於數學界知名的 NP-hard 難題；但只要在兩片壓克力板對應點釘柱並浸入肥皂水再緩緩拉起，液膜會藉表面張力極小化自動交匯成精準的 120° 最佳化解答。讓物理定律直接替你執行高速類比運算。',
      en: 'Finding the shortest branching road tying arbitrary towns with optional new hubs (Steiner tree) grows brutally hard for digital search—yet dipping matched pegs between glass plates into soap film snaps out near-optimal 120° solutions instantaneously. Let physics crunch hard minima free.'
    },
    note: {
      zh: '當然隨著點數增加肥皂膜有時也會停在局部次佳極小點，提醒我們物理類比求解器同樣受初始邊界引導。',
      en: 'Occasionally settles into local minima, echoing why real natural optima balance speed with slight imperfection.'
    },
    query: 'soap film Steiner tree minimal network analog computing'
  },
  {
    id: 'butterfly-wing-scaling-heat',
    title: { zh: '蝴蝶翅膀色彩與血管散熱雙層共構，說明生物極少只為單一指標設計', en: 'Multi-Objective Pareto Surfaces' },
    sci: 'Color · Heat · Drag · Flight',
    field: { zh: '多目標權衡', en: 'Pareto Balance' },
    tag: 'physics',
    body: {
      zh: '大鳳蝶翅膀表面同時承受「求偶顏色、飛行重量、防潑水、避免過熱燒死活翅脈」四條彼此衝突的嚴苛指標；自然界最終交付的從不是單一項目的極端跑分王，而是一組緊貼「柏拉圖前緣」（Pareto frontier）的優雅折衝平衡解。',
      en: 'A single butterfly wing balances dazzling mate color, featherlight lift, water shedding, and thermal safety across living veins simultaneously. Nature rarely builds extreme single-metric champions—it delivers poise tucked right onto the Pareto frontier.'
    },
    note: {
      zh: 'Tsai et al., Nature Communications (2020) 以紅外顯微成像揭開活翅脈微區散熱與黑色鱗片絕熱結構的精準共構。',
      en: 'Tsai et al. (2020) imaged living butterfly wings dodging lethal midday heat across micro-scale cooling zones.'
    },
    query: 'butterfly wing living veins radiational cooling Tsai 2020 Nature'
  },
  {
    id: 'plant-water-cavitation-pop',
    title: { zh: '乾旱樹木導管氣泡爆裂時竟然會發出人耳聽不見的高頻「超音波哀鳴」', en: 'Plant Drought Ultrasonic Clicks' },
    sci: 'Xylem cavitation acoustics',
    field: { zh: '壓力警報', en: 'Stress Acoustics' },
    tag: 'physics',
    body: {
      zh: '缺水大樹內部的負壓水柱一旦被空氣撕裂成氣栓，瞬間會彈射發出 20–100 kHz 的超音波啪嗒聲（氣穴現象）；實驗證實老鼠與部分飛蛾甚至聽得出枯萎植物的這些微弱乾旱警報音。物理系統在斷裂前夕常先漏出微弱頻譜雜音供提早截聽。',
      en: 'When parched xylem columns snap apart into air bubbles, stretching wood pops faint ultrasonic clicks between 20–100 kHz—audible stress markers detected by nearby instruments and sensitive insects alike. Failing structures broadcast quiet acoustic warnings well before collapse.'
    },
    note: {
      zh: 'Khait et al., Cell (2023) 紀錄乾燥受壓番茄與煙草發出的高頻氣泡爆裂音，同時明確提醒這屬於純物理應力現象而非植物有意識「喊痛」。',
      en: 'Myth check: Khait et al. (2023) caught real ultrasonic clicks—driven by passive hydraulic stress, not conscious screaming.'
    },
    query: 'plant ultrasonic sounds drought cavitation Khait 2023 Cell'
  },
  {
    id: 'whale-singing-echo-shadow',
    title: { zh: '越靠近相變臨界點的生物網路對微小擾動越敏感，能一口氣切換全體姿態', en: 'Criticality Balances Memory & Agility' },
    sci: 'Edge of chaos · Phase boundary',
    field: { zh: '臨界邊界', en: 'Edge of Chaos' },
    tag: 'physics',
    body: {
      zh: '過冷死板狀態（有序過頭）存得住記憶卻毫無應變力；完全混亂狀態（無序過頭）敏捷卻瞬間遺忘所有資訊。物理與神經模擬屢次發現：最複雜聰明的系統總愛懸停在有序與混沌交界的窄縫裡，同時賺取長期記憶與瞬時全網反應力。',
      en: 'Frozen order safeguards memory yet resists change; wild chaos pivots wildly yet erases every pattern. Complex living networks—from cortical spikes to flocks—consistently perch along the razor transition combining sturdy recall with electric adaptability.'
    },
    note: {
      zh: 'Mora & Bialek (2011) 與 Munoz (2018) 整理跨神經、免疫與群體鳥類在臨界邊界附近運作的多重統計特徵。',
      en: 'Active debate weighs true razor criticality against robust slightly sub-critical safety cushions.'
    },
    query: 'criticality biological systems edge of chaos Mora Bialek Munoz'
  },
  {
    id: 'earth-tidal-circalunar-clock',
    title: { zh: '潮間帶海蟹與沙蠶即使搬進黑暗恆溫實驗室，體內仍精準跟著 12.4 小時潮汐起落', en: 'Internal Circatidal Clock' },
    sci: '12.4 h lunar tidal rhythm',
    field: { zh: '多頻時鐘', en: 'Stacked Clocks' },
    tag: 'physics',
    body: {
      zh: '除了追隨太陽的 24 小時晝夜鐘，住在海岸線的招潮蟹與潮蟲還獨立掛載了一顆 12.4 小時月亮潮汐鐘，就算搬離大海數週仍準時在退潮瞬間活躍。處在受多重外部節拍交疊塑造的世界裡，別拿單一週期鐘去硬套所有事件。',
      en: 'Even locked inside pitch-dark steady lab tanks away from oceans, coastal crabs and sea lice keep stirring precisely every 12.4 hours aligned to invisible lunar tides. Worlds shaped by multiple forces call for separate overlaid oscillators.'
    },
    note: {
      zh: '研究顯示許多沿岸生物的「晝夜鐘」與「潮汐鐘」甚至位於不同神經模組中獨立運作再進行輸出加權。',
      en: 'Zhang et al., Current Biology (2013) demonstrated distinct clock gears powering tidal vs solar cycles.'
    },
    query: 'circatidal clock 12.4 hours marine crab lunar rhythm Zhang 2013'
  },
  {
    id: 'honeybee-waggle-quantum-myth',
    title: { zh: '水母與海龜利用極低雷諾摩擦與柔性邊緣，實現無齒輪平滑轉向消能', en: 'Compliant Hinges Cut Joint Wear' },
    sci: 'Living flexures vs pin joints',
    field: { zh: '柔性鉸鏈', en: 'Flexure Hinges' },
    tag: 'physics',
    body: {
      zh: '人類機械慣用兩個金屬圈加一根轉軸硬碰摩擦，久了必進砂磨損發熱卡死；生物關節與昆蟲翅根卻大量採用連續彈性變形的「柔性鉸鏈」（如彈性蛋白節肢片 resilin），零空隙、零滑動摩擦且自帶能量回彈。減少多餘零件接縫就是延長精密壽命的捷徑。',
      en: 'Pin-and-axle hinges invite grit, backlash, and dry wear; insects and plants bend gracefully through seamless elastic flexure pads (like resilin wing hinges) sporting zero gaps, zero friction slip, and brisk bounce-back. Replacing sliding seams with soft flex multiplies service life.'
    },
    note: {
      zh: '彈性蛋白 resilin 是自然界已知彈性回能效率極高的橡膠蛋白，回彈率可超過九成且耐受上億次反覆彎折。',
      en: 'Resilin springs survive hundreds of millions of insect wingbeats with barely detectable fatigue.'
    },
    query: 'resilin insect wing hinge flexure joint elastic efficiency'
  },
  {
    id: 'coral-bleach-heat-diff-surface',
    title: { zh: '海灘砂紋、木紋與動物斑點都是物理約束在有限材料預算下的最短表達', en: 'Physics Prunes the Search Space' },
    sci: 'Morphogenesis + physics limits',
    field: { zh: '物理剪枝', en: 'Constraint Leverage' },
    tag: 'physics',
    body: {
      zh: '演化從不需要在毫無邊界的設計空間裡瞎試一兆種荒謬形狀；擴散、重力、表面張力與幾何拓撲早在第一秒就先替生命畫好極窄的「可行走廊」。真正的創作者懂得順著自然物理限制借力，而不是跟無情的定律硬碰硬燒光預算。',
      en: 'Evolution never blindly enumerates infinite absurd blueprints—diffusion limits, gravity, minimal surfaces, and fracture laws chop most nonsense out on day one. Working cleanly alongside physical constraints shrinks every complex search down to elegant essence.'
    },
    note: {
      zh: '致敬形態發生學先驅 D’Arcy Thompson 1917 年不朽名著《On Growth and Form》的核心洞察。',
      en: 'Inspired by D’Arcy Wentworth Thompson’s landmark 1917 meditation, On Growth and Form.'
    },
    query: 'D Arcy Thompson On Growth and Form physical constraints morphogenesis'
  },
  {
    id: 'bird-feather-micro-struct-black',
    title: { zh: '天堂鳥「超黑羽毛」用亂數微陷阱把 99.95% 陽光困在裡面反彈到死', en: 'Bird-of-Paradise Super-Black Traps' },
    sci: 'McCoy et al. (2018) · Cavity trap',
    field: { zh: '多次反射', en: 'Optical Trap' },
    tag: 'physics',
    body: {
      zh: '黑色顏料極限最多吸光約九成五，但雄性極樂鳥羽毛的細毛竟扭曲成傾斜密排的微深坑陷阱，迫使射入光子在羽枝間不斷彈射數十次全數轉成微熱，黑到彷彿撕開空間的黑洞襯托亮色求偶羽。把微小瑕疵折疊成迷宮，就能徹底吞沒不想漏出的雜訊。',
      en: 'Plain black pigment stops near ~95% absorption, yet bird-of-paradise barbules twist into jagged tilted light pits that bounce stray photons repeatedly inward until 99.95% vanish—framing bright ornaments in velvet voids. Layered micro-mazes trap runaway scatter cleanly.'
    },
    note: {
      zh: 'McCoy et al., Nature Communications (2018) 證實這套天然「結構超黑」（structural black）比肩人類實驗室奈米碳管 Vantablack。',
      en: 'McCoy et al. (2018) matched structural bird blacks directly against synthetic nanotube traps.'
    },
    query: 'bird of paradise super black feathers McCoy 2018 Nature'
  },
  {
    id: 'plant-wilting-solar-heat-pipe',
    title: { zh: '地球生命本質上並非對抗熵增的怪物，而是借消耗太陽高質能順便加速局域有序的通道', en: 'Entropy Export Powers Local Order' },
    sci: 'Schrödinger (1944) · Negentropy',
    field: { zh: '熱力本質', en: 'Order From Flux' },
    tag: 'physics',
    body: {
      zh: '生命從未違反熱力學第二定律：一顆種子之所以能長成精密大樹，關鍵在於它不停吸收高能低熵的太陽短波光子並向寒冷太空排洩龐大低質紅外廢熱。任何想維持高度整齊優雅的小系統，背後都必須接通一條暢通無阻的廢熱與混亂排放管。',
      en: 'Life never bends thermodynamics—it thrives strictly by ingesting crisp low-entropy solar photons while dumping copious diffuse heat back toward cold space. Keeping any complex interior neat demands maintaining clear outbound ducts for accumulating clutter.'
    },
    note: {
      zh: '物理學家薛丁格（Erwin Schrödinger）1944 年名著《生命是什麼？》用「負熵」與非平衡開放系統一語點破跨世紀難題。',
      en: 'Schrödinger’s 1944 book What Is Life? linked non-equilibrium flux directly to information storage.'
    },
    query: 'Schrodinger What Is Life negative entropy thermodynamic open system'
  },
  {
    id: 'batesian-fire-ant-drop-bounce',
    title: { zh: '動物神經反應速度遵循希克定律（選項越多，決策延遲對數上升）', en: 'Hick’s Law in Predator Choice' },
    sci: 'Reaction time ∝ log₂(n + 1)',
    field: { zh: '選項代價', en: 'Choice Overload' },
    tag: 'physics',
    body: {
      zh: '當多數魚群突然炸開或鳥群密集混飛時，掠食者反應延遲隨潛在目標數呈對數拉長（混淆效應），錯失僅僅半秒的咬合窗口。這與認知心理學著名的「希克定律」完全重疊：無論人類介面還是天敵大腦，增加同質干擾選項都會直接拖垮決策速度。',
      en: 'Exploding bait balls buy tiny fish split-second escapes because predator reaction time climbs logarithmically with simultaneous lookalike options—mirroring Hick’s law in human interfaces. Flooding choice space stalls action reliably across brains and species alike.'
    },
    note: {
      zh: '反過來看，想讓自身介面清晰果斷，就得靠精準剪枝只留下少數關鍵選項加速決定。',
      en: 'Design flip-side: trimming cluttered controls sharpens human judgment speeds identically.'
    },
    query: 'Hick law reaction time predator confusion effect log options'
  },
  {
    id: 'water-strider-marangoni-gap',
    title: { zh: '最小作用量原理與肥皂泡極小曲面，揭示宇宙總愛沿「最省餘力彎道」收斂', en: 'Least-Action Optimization Arc' },
    sci: 'δS = 0 · Fermat · Euler–Lagrange',
    field: { zh: '自然極值', en: 'Least Action' },
    tag: 'physics',
    body: {
      zh: '從光線進入水中會自動選耗時最短的彎折路徑（費馬原理），到拋出的石子與行星軌道都貼著「最小作用量」軌跡滑行——自然界並不盲目暴力嘗試每一條彎路，而在約束場裡自然滑向能量梯度最低谷。讀懂自然界的極小原則，比堆疊繁雜條件更接近本質。',
      en: 'Refracted light automatically trims travel time across glass, falling arcs hug minimal-action curves, and soap skins squeeze straight to minimum area—physics perpetually slides toward frugal valleys without brute trial. Align work cleanly with gradients instead of paddling upstream.'
    },
    note: {
      zh: '這也恰是本集「自然演算法」所有演化、幾何與群體策略最終收斂的共同底層詩意。',
      en: 'Unifying principle closing our deck: diverse forms across kingdoms whisper variations on frugal flow.'
    },
    query: 'principle of least action Fermat principle nature optimization physics'
  },
  {
    id: 'praying-mantis-3d-stereo-vision',
    title: { zh: '螳螂演化出截然不同於人類的「只鎖動態變化」3D 立體視覺大大節省算力', en: 'Mantis Motion-Only 3D Vision' },
    sci: 'Sphodromantis · Contrast-free stereo',
    field: { zh: '極簡演算', en: 'Motion-Only Stereo' },
    tag: 'physics',
    body: {
      zh: '人類靠兩眼比對靜態畫面紋理推算立體深度；小腦袋的螳螂算不動整張靜態風景，乾脆演算出「只比較移動邊緣亮度變化」的極簡立體視覺（戴 3D 濾鏡眼鏡已獲實證），既省下九成算力又不影響精準捕捉飛蠅。專注追蹤變動差異而非重算靜止背景。',
      en: 'Human stereo compares static pixels exhaustively; tiny-brained mantises ignore stationary scenery entirely and fuse 3D depth strictly from moving luminance shifts—verified via custom mini 3D glasses. Diffing change deltas beats reprocessing static frames nonstop.'
    },
    note: {
      zh: 'Nityananda et al., Current Biology (2018) 發現這套完全獨立於哺乳類之外的極簡深度演算法直接啟發低功耗機器視覺感測器。',
      en: 'Nityananda et al. (2018) taped miniature tinted glasses onto mantises to prove motion-only stereopsis.'
    },
    query: 'praying mantis 3D vision motion stereo glasses Nityananda 2018'
  },
  {
    id: 'barnacle-goose-flow-reentry',
    title: { zh: '植物氣流邊緣「捲曲吸力」與魚類鰓蓋節律，皆在壓低非定常分離耗損', en: 'Dynamic Vortex Reattachment' },
    sci: 'Unsteady flow control',
    field: { zh: '動態重附', en: 'Flow Reattachment' },
    tag: 'physics',
    body: {
      zh: '固定硬翼角度太陡時氣流瞬間剝離失速；昆蟲與鳥類拍翅時卻靠不斷重啟邊界渦流（前緣渦 LEV），在失速瞬間硬生生把流場吸貼回翼面賺取數倍穩態外升力。面對激烈動態邊界，主動節律擾動反而穩過死板靜態平衡。',
      en: 'Fixed steep wings stall out catastrophically, yet flapping birds and bugs continuously restart leading-edge vortices that hug lift surfaces far past static angles. Rhythmic pulsing stabilizes regimes where static setups collapse.'
    },
    note: {
      zh: 'Ellington et al., Nature (1996) 首度用煙霧風洞揭曉天蛾翅膀上這顆奇蹟般緊附不散的高升力前緣旋渦。',
      en: 'Ellington et al. (1996) photographed hovering hawkmoth leading-edge vortices transforming flight physics.'
    },
    query: 'hawkmoth leading edge vortex LEV Ellington 1996 Nature'
  },
  {
    id: 'surface-tension-cheerios-effect',
    title: { zh: '漂浮在牛奶上的穀片會自動聚成一團（麥片效應），正如蚊卵與水生浮萍集結', en: 'Cheerios Effect Meniscus Pull' },
    sci: 'Capillary meniscus attraction',
    field: { zh: '介面吸附', en: 'Passive Clustering' },
    tag: 'physics',
    body: {
      zh: '毫無引力的幾片玉米穀片或微小浮萍在液面上會自動互相拉攏成塊，全因液體受重力與張力彎曲形成斜坡「彎月面」，讓同類漂浮物順著坡度滑到彼此身邊（麥片效應）。只要共享同一張彈性邊界膜，微小成員不必自備通訊就能自然聚攏成群。',
      en: 'Breakfast cereal flakes drift spontaneously into clumps across milk because each light disc bends the surface slightly, letting matching floaters slide gently together down curved menisci—just like rafting mosquito eggs and duckweed. Flexible surfaces cluster peers passively.'
    },
    note: {
      zh: 'Vella & Mahadevan, Am. J. Phys. (2005) 完整給出「同親水或同疏水相吸、一親一疏相斥」的麥片效應解析力公式。',
      en: 'Explains spontaneous aggregation of water-strider rafts, pollen grains, and self-assembling microchips.'
    },
    query: 'Cheerios effect meniscus attraction duckweed Vella Mahadevan 2005'
  },
  {
    id: 'gecko-water-drop-skating',
    title: { zh: '水母與海龜利用柔軟翼尖的微小被動彎折消除渦流損耗，與機翼小翼同源', en: 'Flexible Wingtip Feather Slots' },
    sci: 'Slotted primary feathers · Eagles',
    field: { zh: '翼尖拆分', en: 'Vortex Splitting' },
    tag: 'physics',
    body: {
      zh: '大鷲與禿鷹滑翔時翅尖張開像五根翹起的手指（初級飛羽開槽），把原本會強力拖慢自己的單一粗壯翼尖大渦旋撕碎為五道弱小微渦並回收部分上洗升力。將巨大的單一耗散熱點拆成數個分散微小支點，立刻削減尖峰損耗。',
      en: 'Soaring eagles splay outer wing feathers like upturned fingers, slicing one fat energy-sucking wingtip vortex into several modest wisps while curbing induced drag markedly. Splitting giant failure spots into slender forks smooths efficiency cleanly.'
    },
    note: {
      zh: '現代客機翅膀末端向上微翹的「翼梢小翼」（winglets）正源自航空界對大鳥開槽翹羽的長期仿生觀察。',
      en: 'Directly echoed by curved winglets saving billions of liters of airline fuel globally every year.'
    },
    query: 'eagle slotted wingtip primary feathers winglet induced drag'
  },
  {
    id: 'snakes-sidewinding-hill-physics',
    title: { zh: '響尾蛇爬鬆軟陡沙坡時改用「側繞步態」把滑坡難題拆成「接觸面積調變」', en: 'Sidewinder Sand-Climb Control' },
    sci: 'Crotalus cerastes · Wave template',
    field: { zh: '軟基攀爬', en: 'Granular Control' },
    tag: 'physics',
    body: {
      zh: '直行蛇爬上陡峭乾沙丘時會瘋狂打滑原地打轉；角響尾蛇把垂直與水平兩組正弦波相位錯開，隨著坡度陡峭精準拉長貼地支撐段面積並舉起非承重段換位，穩定爬坡毫無流沙崩塌。面對鬆散易滑介面，調節貼地接觸比例比加大馬力有用十倍。',
      en: 'Ordinary slithering tumbles backward down steep dunes, so sidewinder rattlesnakes overlay twin perpendicular waves—lengthening grounded anchor strips dynamically as slopes steepen while lifting sliding segments completely free. Shape contact length rather than mashing harder.'
    },
    note: {
      zh: 'Marvi et al., Science (2014) 實測與蛇形機器人驗證這套雙波調幅法則立即解決了災區廢墟軟坡攀爬難題。',
      en: 'Marvi et al. (2014) transferred sidewinder contact tuning straight into climbing rescue snakebots.'
    },
    query: 'sidewinder rattlesnake sand dune climb Marvi 2014 Science'
  },
  {
    id: 'electric-discharge-lightning-tree',
    title: { zh: '閃電分岔、河流支流、微血管與肺氣道為何長著同一副樹狀分形面孔？', en: 'Dielectric Breakdown Branching' },
    sci: 'Laplacian growth instability',
    field: { zh: '場論同構', en: 'Field-Driven Trees' },
    tag: 'physics',
    body: {
      zh: '表面毫不相干的閃電、冰霜結晶、黏液侵蝕裂縫與植物根系，只要生長速度正比於邊界「場梯度」（電場／壓差／濃度差），尖端突出處便搶得更強梯度長更快，立刻自動分岔為同一家族的拉普拉斯樹狀結構。不同物質常被同一條微分方程雕刻成親兄弟。',
      en: 'Lightning forks, dendritic ice, river gullies, and viscous fingering echo identical tree shapes whenever protruding tips amplify local field pull—snowballing growth straight into Laplacian branching. Shared math paints matching skeletons across wildly unrelated matter.'
    },
    note: {
      zh: '物理學家稱此類動態不穩定生長為「擴散限制聚集」（DLA）與「介電擊穿模型」（DBM）。',
      en: 'Witten & Sander (1981) unified jagged fractal clustering under Diffusion-Limited Aggregation.'
    },
    query: 'Laplacian growth dielectric breakdown diffusion limited aggregation tree'
  },
  {
    id: 'bat-doppler-constant-bearing',
    title: { zh: '老鷹與蜻蜓攔截逃竄飛蟲全靠「保持目標視角不變」（恆定方位角攔截）', en: 'Constant-Bearing Intercept Rule' },
    sci: 'Motion camouflage · PN guidance',
    field: { zh: '極簡導引', en: 'Simple Pursuit' },
    tag: 'physics',
    body: {
      zh: '攔截一隻高速繞圈逃跑的蚊蟲不需在腦中求解複雜微分軌跡方程式：蜻蜓與游隼只要持續調整自身速度，讓目標停留在視網膜上「相對方位角完全不動」就會自然與獵物在前方撞成一點（航海員避撞法則反向版）。抓住不變的幾何零點即可用極簡運算解開動態攔截。',
      en: 'Dragonflies snatch dodging midges without solving calculus: they simply steer so the prey’s bearing stays locked stationary on the eye—guaranteed collision ahead if distance keeps shrinking. Hold one tiny visual invariant flat to intercept chaotic movers cleanly.'
    },
    note: {
      zh: 'Mizutani et al., Nature (2003) 與飛彈「比例導引律」（proportional navigation）皆證明這套「零視角漂移」的跨界威力。',
      en: 'Identical invariant sailors use to spot collisions—and engineers embed in guided navigation loops.'
    },
    query: 'dragonfly hunting motion camouflage constant bearing intercept Mizutani'
  },
  {
    id: 'spider-silk-drag-twist-free',
    title: { zh: '為何高空吊著的蜘蛛不會像普通繩子一樣原地瘋狂旋轉頭暈？（高阻尼扭轉）', en: 'Spider Silk Anti-Spin Damping' },
    sci: 'Viscoelastic torsional damping',
    field: { zh: '抗旋阻尼', en: 'Twist Stability' },
    tag: 'physics',
    body: {
      zh: '人類用凱夫勒防彈線吊著物體一轉就久久無法停下；蜘蛛垂絲受到微風扭轉後卻會因內部無定形蛋白分子鏈快速內耗阻尼，幾乎立刻把轉動能量轉化成微弱熱能平穩停住，讓蜘蛛穩定對準獵物毫不昏旋。好懸掛線不只抗拉，還須內建靜音消震阻尼。',
      en: 'Ordinary fishing line spins helplessly once twisted, yet dangling dragline silk eats rotational recoil rapidly via internal viscoelastic friction—keeping descending spiders calm, steady, and aimed straight ahead. Built-in damping beats chasing infinite tensile stiffness alone.'
    },
    note: {
      zh: 'Liu et al., Applied Physics Letters (2017) 量化蛛絲的異常高扭轉阻尼特性，為精密抗擺吊索提供靈感。',
      en: 'High shape-memory recovery plus soft hysteresis cuts pendulum wobble cleanly after gusts.'
    },
    query: 'spider silk torsional damping oscillation Liu 2017 APL'
  },
  {
    id: 'whale-singing-subsurface-duct',
    title: { zh: '海獅與海豚用「眼睛眨瞬間折射微調」切換空氣清晰與水下清晰雙視界', en: 'Dual-Medium Amphibious Eye Optics' },
    sci: 'Anableps · Split pupil fish',
    field: { zh: '雙境視窗', en: 'Dual-Medium Optics' },
    tag: 'physics',
    body: {
      zh: '住在水面交界處的四眼魚（Anableps）乾脆把每顆眼珠切出上下雙瞳孔，上方透鏡扁平專看空氣飛蟲、下方橢圓厚曲專盯水下天敵，兩幅影像同時落到同片視網膜的不同上下分區。與其逼單一組件兩頭妥協失焦，不如直接為兩個迥異介質配專屬入口鏡。',
      en: 'Surface-skimming four-eyed fish slice each pupil in half right along the waterline: flat upper lens optics sharpen airborne bugs while bulging lower curvature corrects submerged ripples simultaneously on one split retina. Split entry ports cleanly whenever media split.'
    },
    note: {
      zh: '海狸、海鳥與企鵝則選擇進化出能劇烈收縮水晶體的調節肌肉，在單一光路內快速切換水陸焦距。',
      en: 'Diving cormorants pair ultra-soft lenses with fierce iris muscles to bend light cleanly under water.'
    },
    query: 'four eyed fish Anableps dual pupil amphibious vision optics'
  },
  {
    id: 'fire-ant-viscoelastic-ooze',
    title: { zh: '一整罐上千隻活螞蟻竟然兼具「固體彈球」與「濃蜂蜜液體」的雙重物理相態', en: 'Active-Matter Dual Solid–Fluid' },
    sci: 'Solenopsis · Shear thinning swarm',
    field: { zh: '活體相變', en: 'Active Matter' },
    tag: 'physics',
    body: {
      zh: '拿玻璃棒輕壓一堆紅火蟻球它會像橡皮糖一樣彈性反彈；若持續施壓或倒出燒杯它又像濃糖漿般順滑緩慢傾瀉而出。無須指揮，只要個體在低壓時牢牢抓住彼此、高壓時暫時鬆手換位，群體本身就化身可隨壓力自動軟硬切換的「智慧活性物質」。',
      en: 'Tap a clustered mound of fire ants gently and it rebounds solid like rubber; pour it slowly from a funnel and ants relax grips cleanly to flow like thick honey. Tunable attachment times turn tiny discrete bodies into responsive active matter.'
    },
    note: {
      zh: 'Tennenbaum et al., Nature Materials (2016) 透過流變儀精準量測這項生物界罕見的「活性黏彈性」相變特徵。',
      en: 'Tennenbaum et al. (2016) probed live ant balls in rheometers, founding benchmarks for programmable robot swarms.'
    },
    query: 'fire ant ball active matter rheology solid fluid Tennenbaum 2016'
  },
  {
    id: 'snake-infrared-contrast-sub',
    title: { zh: '蝴蝶鱗片與蓮葉同時利用「奈米粗糙＋低表面能化學」雙層疊加才能達到超疏水', en: 'Two-Scale Roughness Super-Repel' },
    sci: 'Micro + nano hierarchical lotus',
    field: { zh: '雙尺疊加', en: 'Two-Scale Armor' },
    tag: 'physics',
    body: {
      zh: '單純把表面打磨極度光滑就算塗滿蠟，水珠接觸角仍難超越 120°；唯有在微米凸包上再疊一層奈米細絨（雙尺度分級粗糙），才得以鎖穩微氣泡衝破 150° 超疏水門檻讓水珠彈飛。很多關鍵物理門檻並非單一參數加厚，而是「雙尺度幾何嵌套」才觸發質變。',
      en: 'Even pure glossy wax stalls near ~110° water contact; superhydrophobic lotus leaves stack nanoscale hairs atop micro-bumps so air cushions drive droplets past 150° to bead and sprint clean. Crossing sharp thresholds often demands nested dual scales.'
    },
    note: {
      zh: 'Barthlott & Neinhuis (1997) 以電子顯微鏡系統揭示「蓮葉效應」如何藉微奈米雙級架構兼顧防水與帶走污泥顆粒。',
      en: 'Barthlott & Neinhuis (1997) transformed surface coatings by pairing micro-hills with waxy nano-hairs.'
    },
    query: 'lotus effect hierarchical micro nano roughness Barthlott Neinhuis 1997'
  },
  {
    id: 'peacock-feather-sound-infrasound',
    title: { zh: '孔雀開屏震動羽毛竟能發出人類聽不見的次聲波「顫音」，同時刺激雌孔雀視覺與觸覺', en: 'Peacock Infrasound Fan Vibration' },
    sci: 'Pavo cristatus · 26 Hz resonance',
    field: { zh: '多感共振', en: 'Multi-Channel Cue' },
    tag: 'physics',
    body: {
      zh: '孔雀求偶抖動尾屏時，羽管共振產生人耳極難察覺的低頻振動波（<20–30 Hz），不只傳播得遠還能讓身旁雌孔雀羽冠跟著物理共振抖動。疊合視覺幾何與低頻觸震雙通道，更能穿透環境干擾穩定傳達強勢狀態。',
      en: 'Shivering peacock trains hum subtle infrasound waves tuned near the natural resonant frequency of a hen’s crest feathers—making rivals’ head plumes quiver visibly in sync. Synchronizing visual sparkle with silent tactile booms pierces noisy clearings.'
    },
    note: {
      zh: 'Freeman & Hare (2015) 與 Dakin et al. (2016) 實測證實孔雀眼斑振動共振頻率精準鎖定在低頻區並引發物理共鳴。',
      en: 'Dakin et al. (2016) mapped eye-spot feather stiffness locking display shimmer onto resonant bass pulses.'
    },
    query: 'peacock train rattling infrasound crest resonance Dakin 2016'
  },
  {
    id: 'bird-feather-oil-thin-film',
    title: { zh: '某些甲蟲與植物利用「光柵超薄干擾」產生極不費材料的警戒虹彩但易被角度隱藏', en: 'Iridescence Angle-Shifting Cloaks' },
    sci: 'Thin-film constructive color',
    field: { zh: '視角濾波', en: 'Angle-Gated Signal' },
    tag: 'physics',
    body: {
      zh: '肥皂泡薄膜與孔雀羽毛會隨觀看角度閃爍截然不同的彩虹光澤：正看耀眼吸睛，從側面偏角看則瞬間轉暗融進陰影。這種與視角高度耦合的物理光學，讓生物能同時實現「定向炫耀」與「轉身低調」而無須更換皮膚色素。',
      en: 'Thin-film iridescent wings flash electric jewel tones straight on yet snap abruptly dull off-axis—delivering bold dazzle along narrow viewing cones while slipping dark into backdrop foliage sideways. Angle-dependent physics gives free cloaking angles.'
    },
    note: {
      zh: '實驗亦顯示彩虹閃爍色斑（iridescence）有時反倒會擾亂掠食鳥對邊緣輪廓的距離與色彩恆常性判斷（Kjernsmo et al. 2020）。',
      en: 'Kjernsmo et al. (2020) proved shimmering jewel-beetle glare actually camouflages targets from hunting birds.'
    },
    query: 'beetle iridescence camouflage interference Kjernsmo 2020 Current Biology'
  },
  {
    id: 'plant-stomata-harmonic-oscillate',
    title: { zh: '植物氣孔在乾燥與風吹交錯下偶爾會自己進入數十分鐘週期的「同步水力震盪」', en: 'Plant Hydraulic Stomatal Waves' },
    sci: 'Feedback delay oscillation',
    field: { zh: '耦合振盪', en: 'Hydraulic Loops' },
    tag: 'physics',
    body: {
      zh: '植物氣孔開大了蒸散太猛導致葉水勢驟降被迫急關，關上後水又補充回來使壓力回升再重開；只要傳輸延遲剛好，整株植物葉片便會自動晃出週期二十分鐘的「呼吸震盪」。有延遲的負回饋即使在完全恆定陽光下，也會自己唱出穩定波形。',
      en: 'Wide-open pores pull leaf water thin until rapid loss snaps them shut; rebounding supply reopens them minutes later—sparking self-sustained 20–40 minute waves even under dead-steady lab lamps. Delayed negative loops sing rhythms without external clocks.'
    },
    note: {
      zh: '研究亦指出若適度阻尼調節反應速度，便能防止這些水力震盪過度拉扯導管引發氣泡栓塞。',
      en: 'Careful damping prevents overshoots from straining fragile xylem water columns under intense noon sun.'
    },
    query: 'stomatal oscillations plant hydraulic delay feedback rhythm'
  },
  {
    id: 'ant-solar-polar-rain-drop',
    title: { zh: '雨滴從高空砸向小蚊子為何打不死牠？靠「極輕質量跟著雨滴一起加速度下降」', en: 'Mosquito Raindrop Momentum Survival' },
    sci: 'Mass ratio ~1:50 · Free-fall ride',
    field: { zh: '順勢卸力', en: 'Co-Moving Yield' },
    tag: 'physics',
    body: {
      zh: '一滴雨重達蚊子五十倍，照直覺應該像一輛公車砸扁路人；然而高速攝影揭露蚊子質量輕得根本擋不住雨滴，於是牠乾脆瞬間放棄抵抗、順勢貼著雨滴一起被砸向地面加速，直到接近地面才滑開脫身，承受的衝擊力微乎其微。遇到絕對無法硬抗的巨浪，徹底放鬆隨波滑行反而全身而退。',
      en: 'A raindrop outweighs a mosquito ~50-fold, yet high-speed film caught bugs shrugging off mid-air hits by simply refusing to resist—riding the falling drop smoothly downward like zero-inertia feathers before detaching unscathed. Yield totally to giant forces you cannot brake.'
    },
    note: {
      zh: 'Dickerson et al., PNAS (2012) 實測證實蚊子硬停在桌上反而必死無疑，唯懸在半空「無阻隨動」才能將碰撞力壓降至安全線內。',
      en: 'Dickerson et al. (2012) showed airborne freedom spares fragile exoskeletons from crushing impulse spikes.'
    },
    query: 'mosquito raindrop survival momentum Dickerson 2012 PNAS'
  },
  {
    id: 'wood-cell-spiral-buckling-tendril',
    title: { zh: '爬藤植物捲鬚能把原本筆直的細絲扭成「中間反向打結」的雙手性彈簧', en: 'Tendril Perversion Reversed Helices' },
    sci: 'Darwin · Intrinsic curvature twist',
    field: { zh: '拓撲守恆', en: 'Topological Twist' },
    tag: 'physics',
    body: {
      zh: '絲瓜與百香果的捲鬚抓牢兩端固定點後不能隨意旋轉鬆脫，但總扭轉數（linking number）必須守恆為零，於是它自然在中點生出一道「翻轉節點」，左半邊左旋、右半邊右旋拉緊成極具緩衝力的天然電話線彈簧。約束邊界鎖死時，創造反向成對平衡就能消解內部累積扭矩。',
      en: 'Once a cucumber tendril grabs a trellis at both fixed ends, twisting tighter forces total net turns to remain zero—so it flips smoothly halfway into mirrored left- and right-handed coils acting as an unbreakable storm spring. Opposing pairs absorb locked torsion cleanly.'
    },
    note: {
      zh: '達爾文 1865 年細膩記錄了此「捲鬚反轉」（tendril perversion）幾何現象，Gerbode et al., Science (2012) 徹底揭開其不對稱細胞纖維驅動原理。',
      en: 'Gerbode et al. (2012) reproduced classic tendril perversion cleanly using stretched twin-rubber strips.'
    },
    query: 'cucumber tendril perversion coiling chirality Gerbode 2012 Science'
  },
  {
    id: 'fractal-allometry-scaling-zipf',
    title: { zh: '從城市人口、溪流長度到詞頻與基因表現，自然與人類的開放競逐常收斂至厚尾冪律', en: 'Preferential Growth Heavy Tails' },
    sci: 'Yule–Simon · Heavy-tail dynamics',
    field: { zh: '動態厚尾', en: 'Preferential Tails' },
    tag: 'physics',
    body: {
      zh: '當新資源與新節點傾向依「現有規模比例」掛接（乘法成長或優先連結），系統便會自然拋棄鐘型常態曲線，演變成少數巨無霸配海量微個體的偏態厚尾分布。只要成長是累積連乘而非獨立相加，平均值就會悄悄失去代表性。',
      en: 'Whenever newcomers attach faster to bigger incumbents or grow multiplicatively, bell curves vanish behind skewed heavy tails ruled by rare giants plus countless tiny dots. In compounding arenas, plain averages mislead dangerously.'
    },
    note: {
      zh: '學界提醒：實際觀測亦須嚴格區分嚴格冪律、對數常態分布（log-normal）與截斷指數分布（Clauset et al. 2009），絕不濫貼標籤。',
      en: 'Rigorous stats (Clauset et al. 2009) demand checking log-normal alternatives before claiming pure power laws.'
    },
    query: 'heavy tail log normal power law Clauset 2009 preferential attachment'
  }
];

if (typeof module !== 'undefined') module.exports = { NATURE_HEURISTICS };
