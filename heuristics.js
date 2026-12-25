'use strict';

// Curated corpus of 120 verified evolutionary biology, low-energy strategies,
// and complex systems heuristics. Texts are authored in Traditional Chinese (zh)
// and English (en); other UI locales fall back gracefully to en.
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
  }
];

if (typeof module !== 'undefined') module.exports = { NATURE_HEURISTICS };
