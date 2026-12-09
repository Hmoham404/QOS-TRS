// UI messages. French source keys are also the French fallback.
import departmentMessages from './department-messages.js';
import reportMessages from './report-messages.js';
import shiftTimeMessages from './shift-time-messages.js';
import methodMessages from './method-messages.js';
import laborMessages from './labor-messages.js';
import operatorMessages from './operator-messages.js';
import qualityMessages from './quality-messages.js';
export default {
  ...qualityMessages,
  'Heures de tri = somme (nombre MOD × durée par opérateur).': {en:'Sorting hours = sum (operator count × hours per operator).',ar:'ساعات الفرز = مجموع (عدد العمال × المدة لكل عامل).',it:'Ore di selezione = somma (numero operatori × ore per operatore).',zh:'分拣工时 = 总和（人数 × 每人工时）。'},
  'Évolution production': {en:'Production trend',ar:'تطور الإنتاج',it:'Andamento produzione',zh:'产量趋势'},
  'Évolution rebut': {en:'Reject trend',ar:'تطور الرفض',it:'Andamento scarti',zh:'废品率趋势'},
  'Heure par heure': {en:'Hour by hour',ar:'ساعة بساعة',it:'Ora per ora',zh:'逐小时'},
  'Planning': {en:'Plan',ar:'المخطط',it:'Piano',zh:'计划'},
  'Seuil': {en:'Limit',ar:'الحد',it:'Soglia',zh:'阈值'},
  'Rebut': {en:'Rejects',ar:'المرفوض',it:'Scarti',zh:'废品'},
  'Planning atteint ou dépassé': {en:'Plan met or exceeded',ar:'تحقيق المخطط أو تجاوزه',it:'Piano raggiunto o superato',zh:'达到或超过计划'},
  'Sous le planning': {en:'Below plan',ar:'أقل من المخطط',it:'Sotto il piano',zh:'低于计划'},
  'Rebut dans la limite': {en:'Reject rate within limit',ar:'نسبة الرفض ضمن الحد',it:'Scarti entro la soglia',zh:'废品率在阈值内'},
  'Rebut au-dessus de la limite': {en:'Reject rate above limit',ar:'نسبة الرفض تتجاوز الحد',it:'Scarti sopra la soglia',zh:'废品率超过阈值'},
  'Seuil de rebut (%)': {en:'Reject limit (%)',ar:'حد الرفض (%)',it:'Soglia scarti (%)',zh:'废品率阈值（%）'},
  'Renseignez un seuil entre 0 et 100 %.': {en:'Enter a limit between 0 and 100%.',ar:'أدخل حدًا بين 0 و100٪.',it:'Inserisci una soglia tra 0 e 100%.',zh:'请输入0到100%之间的阈值。'},
  'Planning du poste réparti proportionnellement sur les créneaux horaires. Les heures non saisies restent vides.': {en:'The shift plan is distributed proportionally across time slots. Unentered hours remain empty.',ar:'يوزع مخطط الوردية بالتناسب على الفترات الزمنية. تبقى الساعات غير المسجلة فارغة.',it:'Il piano del turno è distribuito proporzionalmente tra le fasce orarie. Le ore non inserite restano vuote.',zh:'班次计划按时段长度分配。未录入的小时保持空白。'},
  'Rebut horaire = (rebuts démarrage + rebuts production) ÷ quantité totale de l’heure × 100. Sans production, le taux reste non calculable.': {en:'Hourly reject rate = (startup + production rejects) ÷ total hourly quantity × 100. Without production, the rate is unavailable.',ar:'الرفض بالساعة = (رفض البدء + رفض الإنتاج) ÷ إجمالي كمية الساعة × 100. دون إنتاج لا يمكن حساب النسبة.',it:'Scarti orari = (scarti avvio + produzione) ÷ quantità totale dell’ora × 100. Senza produzione, il tasso non è calcolabile.',zh:'小时废品率 =（启动废品 + 生产废品）÷ 小时总量 × 100。无产出时无法计算。'},
  'Aucun planning renseigné : les points restent neutres.': {en:'No plan entered: points remain neutral.',ar:'لم يسجل مخطط: تبقى النقاط محايدة.',it:'Nessun piano inserito: i punti restano neutri.',zh:'未填写计划：数据点保持中性。'},
  'Détail des heures': {en:'Hourly details',ar:'تفاصيل الساعات',it:'Dettaglio delle ore',zh:'小时明细'},
  'Équipe de tri': {en:'Sorting team',ar:'فريق الفرز',it:'Squadra di selezione',zh:'分拣团队'},
  'Nombre d’opérateurs': {en:'Number of operators',ar:'عدد العمال',it:'Numero di operatori',zh:'操作员人数'},
  'Durée par opérateur (h)': {en:'Hours per operator',ar:'المدة لكل عامل (ساعة)',it:'Ore per operatore',zh:'每位操作员工时（小时）'},
  'Ajouter un groupe': {en:'Add a group',ar:'إضافة مجموعة',it:'Aggiungi un gruppo',zh:'添加分组'},
  'Supprimer le groupe': {en:'Remove group',ar:'حذف المجموعة',it:'Rimuovi gruppo',zh:'删除分组'},
  'Détailler par groupe': {en:'Enter groups',ar:'تفصيل المجموعات',it:'Dettaglia per gruppo',zh:'按组填写'},
  'Détail des équipes de tri': {en:'Sorting team breakdown',ar:'تفاصيل فرق الفرز',it:'Dettaglio squadre di selezione',zh:'分拣团队明细'},
  'Renseignez pour chaque groupe un nombre entier d’opérateurs et une durée supérieure à 0 et au plus 24 h.': {en:'For each group, enter a whole number of operators and a duration above 0 and up to 24 hours.',ar:'أدخل لكل مجموعة عدد عمال صحيحًا ومدة أكبر من صفر ولا تتجاوز 24 ساعة.',it:'Per ogni gruppo, inserisci un numero intero di operatori e una durata maggiore di 0 e fino a 24 ore.',zh:'每组须填写整数人数，以及大于0且不超过24小时的时长。'},
  'Les totaux du tri doivent correspondre aux groupes d’opérateurs.': {en:'Sorting totals must match the operator groups.',ar:'يجب أن تتطابق إجماليات الفرز مع مجموعات العمال.',it:'I totali della selezione devono corrispondere ai gruppi di operatori.',zh:'分拣合计必须与操作员分组一致。'},
  'Exécutez supabase/21_sorting_labor.sql dans SQL Editor pour enregistrer les groupes du tri. Le brouillon est conservé.': {en:'Run supabase/21_sorting_labor.sql in SQL Editor to save sorting groups. Your draft is retained.',ar:'نفّذ supabase/21_sorting_labor.sql في SQL Editor لحفظ مجموعات الفرز. تم الاحتفاظ بالمسودة.',it:'Esegui supabase/21_sorting_labor.sql in SQL Editor per salvare i gruppi. La bozza viene conservata.',zh:'请在SQL Editor中执行supabase/21_sorting_labor.sql以保存分组。草稿已保留。'},
  'OEE et DLE pondérés · Cliquez pour voir le calcul': {en:'Weighted OEE and DLE · Click to view calculation',ar:'OEE وDLE موزونان · انقر لعرض الحساب',it:'OEE e DLE ponderati · Clicca per vedere il calcolo',zh:'加权OEE和DLE · 点击查看计算'},
  'Contribution des départements': {en:'Department contributions',ar:'مساهمة الأقسام',it:'Contributi dei reparti',zh:'部门贡献'},
  'Somme (OEE département × quantité conforme)': {en:'Sum (department OEE × good quantity)',ar:'مجموع (OEE القسم × الكمية المطابقة)',it:'Somma (OEE reparto × quantità conforme)',zh:'总和（部门OEE × 合格数量）'},
  'OEE × quantité conforme': {en:'OEE × good quantity',ar:'OEE × الكمية المطابقة',it:'OEE × quantità conforme',zh:'OEE × 合格数量'},
  'OEE usine = somme (OEE département × quantité conforme) ÷ somme des quantités conformes.': {en:'Factory OEE = sum (department OEE × good quantity) ÷ sum of good quantities.',ar:'OEE المصنع = مجموع (OEE القسم × الكمية المطابقة) ÷ مجموع الكميات المطابقة.',it:'OEE stabilimento = somma (OEE reparto × quantità conforme) ÷ somma delle quantità conformi.',zh:'工厂OEE = 总和（部门OEE × 合格数量）÷ 合格数量总和。'},
  'Poids dans le calcul': {en:'Weight in calculation',ar:'الوزن في الحساب',it:'Peso nel calcolo',zh:'计算权重'},
  'Temps théorique conforme (h)': {en:'Theoretical good-unit time (h)',ar:'الوقت النظري للقطع المطابقة (ساعة)',it:'Tempo teorico pezzi conformi (h)',zh:'合格品理论时间（小时）'},
  'Temps requis (h)': {en:'Required time (h)',ar:'الوقت المطلوب (ساعة)',it:'Tempo richiesto (h)',zh:'所需时间（小时）'},
  'Heures MOD travaillées': {en:'Actual direct labor hours',ar:'ساعات العمل المباشر الفعلية',it:'Ore MOD effettivamente lavorate',zh:'实际直接人工工时'},
  'DLE usine = total des heures gagnées ÷ total des heures MOD travaillées × 100. Chaque opération conserve son standard de main-d’œuvre.': {en:'Factory DLE = total earned hours ÷ total actual labor hours × 100. Each operation retains its labor standard.',ar:'DLE المصنع = مجموع الساعات المكتسبة ÷ مجموع ساعات العمل المباشر × 100. تحتفظ كل عملية بمعيار عملها.',it:'DLE stabilimento = ore guadagnate totali ÷ ore MOD lavorate totali × 100. Ogni operazione mantiene il proprio standard di manodopera.',zh:'工厂DLE = 总标准工时 ÷ 实际总人工工时 × 100。每道工序保留其人工标准。'},
  'OEE usine = total des temps théoriques des conformes ÷ total des temps requis × 100. Chaque opération conserve son cycle.': {en:'Factory OEE = total theoretical time for good units ÷ total required time × 100. Each operation retains its cycle.',ar:'OEE المصنع = مجموع الأوقات النظرية للقطع المطابقة ÷ مجموع الأوقات المطلوبة × 100. تحتفظ كل عملية بدورتها.',it:'OEE stabilimento = tempo teorico totale dei conformi ÷ tempo richiesto totale × 100. Ogni operazione mantiene il proprio ciclo.',zh:'工厂OEE = 合格品理论总时间 ÷ 所需总时间 × 100。每道工序保留其周期。'},
  'Rebut des opérations : pièces rebutées ÷ quantité totale traitée × 100. Un produit peut être compté à plusieurs opérations ; ce taux ne mesure pas le rebut des produits finis.': {en:'Operation rejects: rejected units ÷ total processed quantity × 100. A product may be counted at multiple operations; this is not a finished-product reject rate.',ar:'رفض العمليات: القطع المرفوضة ÷ إجمالي الكمية المعالجة × 100. قد يُحسب المنتج في عدة عمليات؛ هذه ليست نسبة رفض المنتجات النهائية.',it:'Scarti delle operazioni: pezzi scartati ÷ quantità totale trattata × 100. Un prodotto può essere contato in più operazioni; non è il tasso di scarto dei prodotti finiti.',zh:'工序不良率：不良品数量 ÷ 总处理数量 × 100。同一产品可能经过多道工序；该比率不是成品不良率。'},
  'Répartissez les heures des opérateurs entre leurs activités : les mêmes heures ne doivent être saisies qu’une seule fois. Les relevés historiques sans effectif utilisent leurs heures MOD enregistrées.': {en:'Allocate operators’ hours across their activities: enter each hour only once. Historical records without headcount use their recorded labor hours.',ar:'وزع ساعات العمال بين أنشطتهم، وسجل كل ساعة مرة واحدة فقط. تستخدم السجلات التاريخية دون عدد عمال ساعات العمل المحفوظة.',it:'Ripartire le ore degli operatori tra le attività: ogni ora va inserita una sola volta. I rilevamenti storici senza organico usano le ore MOD registrate.',zh:'请将操作工工时分配到各项活动，每小时仅录入一次。没有人数的历史记录使用已保存的人工工时。'},
  'Données du calcul': {en:'Calculation inputs',ar:'بيانات الحساب',it:'Dati del calcolo',zh:'计算数据'},
  'Uniquement les saisies des dates, activités et équipements sélectionnés.': {en:'Only entries for the selected dates, activities and equipment.',ar:'فقط إدخالات التواريخ والأنشطة والمعدات المحددة.',it:'Solo inserimenti delle date, attività e attrezzature selezionate.',zh:'仅显示所选日期、活动和设备的录入数据。'},
  'Performance = somme (quantité totale × cycle par pièce) ÷ somme ((ouverture − arrêts planifiés) × 60) × 100.': {en:'Performance = sum (total quantity × cycle per unit) ÷ sum ((opening time − planned stops) × 60) × 100.',ar:'الأداء = مجموع (الكمية الإجمالية × دورة القطعة) ÷ مجموع ((وقت الفتح − التوقف المخطط) × 60) × 100.',it:'Performance = somma (quantità totale × ciclo per pezzo) ÷ somma ((apertura − fermi pianificati) × 60) × 100.',zh:'性能 = 总和（总数量 × 单件周期）÷ 总和（（开放时间 − 计划停机）× 60）× 100。'},
  'Ouverture (min)': {en:'Opening time (min)',ar:'وقت الفتح (دقيقة)',it:'Apertura (min)',zh:'开放时间（分钟）'},
  'Arrêts planifiés (min)': {en:'Planned stops (min)',ar:'التوقفات المخططة (دقيقة)',it:'Fermi pianificati (min)',zh:'计划停机（分钟）'},
  'Arrêts non planifiés (min)': {en:'Unplanned stops (min)',ar:'التوقفات غير المخططة (دقيقة)',it:'Fermi non pianificati (min)',zh:'非计划停机（分钟）'},
  'Sélectionnez un jour pour voir le calcul.': {en:'Select a day to see its calculation.',ar:'اختر يوماً لعرض الحساب.',it:'Seleziona un giorno per vedere il calcolo.',zh:'选择一天查看计算。'},
  'Détail du calcul': {en:'Calculation details',ar:'تفاصيل الحساب',it:'Dettaglio del calcolo',zh:'计算详情'},
  'Jour par jour': {en:'Day by day',ar:'يوماً بيوم',it:'Giorno per giorno',zh:'逐日明细'},
  'Toute la période': {en:'Entire period',ar:'الفترة كاملة',it:'Intero periodo',zh:'整个期间'},
  'Relevés utilisés': {en:'Source records',ar:'السجلات المستخدمة',it:'Rilevamenti utilizzati',zh:'所用记录'},
  'Cliquez sur une période pour voir les jours, puis sur un jour pour comprendre son calcul.': {en:'Select a period to see its days, then a day to explore its calculation.',ar:'اختر فترة لعرض أيامها، ثم يوماً لفهم حسابه.',it:'Seleziona un periodo per vedere i giorni, poi un giorno per capirne il calcolo.',zh:'选择期间查看每日数据，再选择某天了解其计算。'},
  'Sélectionnez un jour pour voir les relevés et le calcul.': {en:'Select a day to see its records and calculation.',ar:'اختر يوماً لعرض السجلات والحساب.',it:'Seleziona un giorno per vedere rilevamenti e calcolo.',zh:'选择一天查看记录和计算。'},
  'Le taux est calculé sur les totaux, pas sur la moyenne des pourcentages. Les temps théoriques utilisent le cycle et le standard conservés dans chaque relevé.': {en:'The rate uses totals rather than an average of percentages. Theoretical times use the cycle and standard saved in each record.',ar:'تُحسب النسبة من المجاميع وليس من متوسط النسب. تستخدم الأوقات النظرية الدورة والمعيار المحفوظين في كل سجل.',it:'Il tasso usa i totali anziché la media delle percentuali. I tempi teorici usano il ciclo e lo standard salvati in ogni rilevamento.',zh:'比率按总量计算，而非百分比的平均值。理论时间采用各记录保存的周期和标准时间。'},
  'Temps théorique des conformes (s)': {en:'Theoretical time for good units (s)',ar:'الوقت النظري للقطع المطابقة (ث)',it:'Tempo teorico pezzi conformi (s)',zh:'合格品理论时间（秒）'},
  'Temps théorique total (s)': {en:'Total theoretical time (s)',ar:'إجمالي الوقت النظري (ث)',it:'Tempo teorico totale (s)',zh:'总理论时间（秒）'},
  'Temps requis (s)': {en:'Required time (s)',ar:'الوقت المطلوب (ث)',it:'Tempo richiesto (s)',zh:'所需时间（秒）'},
  'Temps requis (min)': {en:'Required time (min)',ar:'الوقت المطلوب (دقيقة)',it:'Tempo richiesto (min)',zh:'所需时间（分钟）'},
  'Temps machine (min)': {en:'Machine time (min)',ar:'وقت الآلة (دقيقة)',it:'Tempo macchina (min)',zh:'设备运行时间（分钟）'},
  'Cycle (s/pièce)': {en:'Cycle (s/unit)',ar:'الدورة (ث/قطعة)',it:'Ciclo (s/pezzo)',zh:'周期（秒/件）'},
  'Standard (s/pièce)': {en:'Standard (s/unit)',ar:'المعيار (ث/قطعة)',it:'Standard (s/pezzo)',zh:'标准时间（秒/件）'},
  ...reportMessages,
  ...laborMessages,
  ...departmentMessages,
  ...shiftTimeMessages,
  ...methodMessages,
  ...operatorMessages,
  "Trois échelles de temps sur une seule courbe": {"en":"Three time scales on one chart","ar":"ثلاثة مقاييس زمنية على منحنى واحد","it":"Tre scale temporali in un unico grafico","zh":"一张曲线展示三个时间尺度"},
  "Les valeurs sont calculées à partir des relevés de chaque période. Les périodes sans données restent vides.": {"en":"Values are calculated from the records in each period. Periods without data remain empty.","ar":"تُحسب القيم من سجلات كل فترة، وتبقى الفترات دون بيانات فارغة.","it":"I valori sono calcolati sui dati di ogni periodo. I periodi senza dati rimangono vuoti.","zh":"数值根据各时段的记录计算，无数据的时段留空。"},
  "3 derniers mois": {"en":"Last 3 months","ar":"آخر 3 أشهر","it":"Ultimi 3 mesi","zh":"最近3个月"},
  "Mois actuel": {"en":"Current month","ar":"الشهر الحالي","it":"Mese corrente","zh":"本月"},
  "Semaine actuelle": {"en":"Current week","ar":"الأسبوع الحالي","it":"Settimana corrente","zh":"本周"},
  "Aucun relevé pour les périodes affichées.": {"en":"No records for the periods shown.","ar":"لا توجد سجلات للفترات المعروضة.","it":"Nessun dato per i periodi visualizzati.","zh":"所示时段没有记录。"},
  "Voir la courbe": {"en":"View chart","ar":"عرض المنحنى","it":"Visualizza grafico","zh":"查看曲线"},
  "Tout l’historique enregistré du département": {"en":"All recorded department history","ar":"كامل السجل المحفوظ للقسم","it":"Tutto lo storico registrato del reparto","zh":"部门全部历史记录"},
  "Chaque point représente le taux du jour, de la semaine (lundi à dimanche) ou du mois. Les points sont placés au début de chaque période.": {"en":"Each point represents the rate for the day, week (Monday to Sunday), or month. Points are placed at the start of each period.","ar":"تمثل كل نقطة معدل اليوم أو الأسبوع (من الاثنين إلى الأحد) أو الشهر، وتوضع في بداية الفترة.","it":"Ogni punto rappresenta il tasso del giorno, della settimana (da lunedì a domenica) o del mese ed è posizionato all’inizio del periodo.","zh":"每个点表示日、周（周一至周日）或月的比率，位于对应时段的开始。"},
  "Aucun relevé enregistré pour ce département.": {"en":"No records saved for this department.","ar":"لا توجد سجلات محفوظة لهذا القسم.","it":"Nessun dato registrato per questo reparto.","zh":"该部门没有已保存的记录。"},
  "Comparaison des départements": {"en":"Department comparison","ar":"مقارنة الأقسام","it":"Confronto dei reparti","zh":"部门对比"},
  "TOUS LES ATELIERS": {"en":"ALL WORKSHOPS","ar":"جميع الورش","it":"TUTTI I REPARTI","zh":"所有车间"},
  "Une vue commune de la production": {"en":"A shared view of production","ar":"نظرة مشتركة على الإنتاج","it":"Una vista comune della produzione","zh":"生产总览"},
  "Comparez les indicateurs de chaque département sur la même période.": {"en":"Compare each department’s indicators over the same period.","ar":"قارن مؤشرات كل قسم خلال الفترة نفسها.","it":"Confronta gli indicatori di ogni reparto nello stesso periodo.","zh":"比较各部门同一时期的指标。"},
  "Sans dates, tous les relevés disponibles sont inclus. Les taux sont pondérés à partir des données de chaque atelier.": {"en":"Without dates, all available records are included. Rates are weighted using each workshop’s data.","ar":"في غياب التواريخ، تُدرج جميع السجلات المتاحة. تُحسب المعدلات المرجحة من بيانات كل ورشة.","it":"Senza date sono inclusi tutti i dati disponibili. I tassi sono ponderati sui dati di ogni reparto.","zh":"未选择日期时包含所有可用记录。比率根据各车间数据加权计算。"},
  "DÉPARTEMENT": {"en":"DEPARTMENT","ar":"القسم","it":"REPARTO","zh":"部门"},
  "Données indisponibles": {"en":"Data unavailable","ar":"البيانات غير متاحة","it":"Dati non disponibili","zh":"数据不可用"},
  "Aucun relevé pour cette période.": {"en":"No records for this period.","ar":"لا توجد سجلات لهذه الفترة.","it":"Nessun dato per questo periodo.","zh":"该时段没有记录。"},
  "Panne machine": {
    "en": "Machine breakdown",
    "ar": "عطل الآلة",
    "it": "Guasto macchina",
    "zh": "设备故障"
  },
  "Démarrage / réglage": {
    "en": "Startup / adjustment",
    "ar": "بدء التشغيل / الضبط",
    "it": "Avvio / regolazione",
    "zh": "启动 / 调整"
  },
  "Changement de moule": {
    "en": "Mold change",
    "ar": "تغيير القالب",
    "it": "Cambio stampo",
    "zh": "换模"
  },
  "Arrêt planifié": {
    "en": "Planned stop",
    "ar": "توقف مخطط",
    "it": "Fermo pianificato",
    "zh": "计划停机"
  },
  "Après-Midi": {
    "en": "Afternoon",
    "ar": "بعد الظهر",
    "it": "Pomeriggio",
    "zh": "下午班"
  },
  "J+": {
    "en": "D+",
    "ar": "يوم+",
    "it": "G+",
    "zh": "次日+"
  },
  "Le journal doit être une liste.": {
    "en": "The log must be a list.",
    "ar": "يجب أن يكون السجل قائمة.",
    "it": "Il registro deve essere un elenco.",
    "zh": "日志必须是列表。"
  },
  "Activez le journal détaillé pour enregistrer les arrêts horodatés.": {
    "en": "Enable the detailed log to record timed stops.",
    "ar": "فعّل السجل المفصل لحفظ التوقفات المؤقتة.",
    "it": "Attivare il registro dettagliato per salvare i fermi orari.",
    "zh": "请启用详细日志以记录定时停机。"
  },
  "Renseignez une heure de début valide.": {
    "en": "Enter a valid start time.",
    "ar": "أدخل وقت بداية صحيحاً.",
    "it": "Inserire un orario di inizio valido.",
    "zh": "请输入有效的开始时间。"
  },
  "Le journal doit contenir au maximum 100 arrêts.": {
    "en": "The log may contain up to 100 stops.",
    "ar": "يمكن أن يحتوي السجل على 100 توقف كحد أقصى.",
    "it": "Il registro può contenere al massimo 100 fermi.",
    "zh": "日志最多可包含100次停机。"
  },
  "Chaque arrêt doit avoir une catégorie et une durée positive dans les limites du poste.": {
    "en": "Each stop needs a category and a positive duration within the shift.",
    "ar": "يجب تحديد فئة ومدة موجبة لكل توقف ضمن حدود الوردية.",
    "it": "Ogni fermo richiede una categoria e una durata positiva entro il turno.",
    "zh": "每次停机都需指定类别和班次范围内的正时长。"
  },
  "Deux arrêts ne peuvent pas se chevaucher.": {
    "en": "Two stops cannot overlap.",
    "ar": "لا يمكن أن يتداخل توقفان.",
    "it": "Due fermi non possono sovrapporsi.",
    "zh": "两次停机不能重叠。"
  },
  "Une cause d’arrêt doit contenir au maximum 120 caractères.": {
    "en": "A stop cause must not exceed 120 characters.",
    "ar": "يجب ألا يتجاوز سبب التوقف 120 حرفاً.",
    "it": "La causa del fermo non può superare 120 caratteri.",
    "zh": "停机原因不能超过120个字符。"
  },
  "Les durées du journal doivent correspondre aux totaux d’arrêt.": {
    "en": "Log durations must match stop totals.",
    "ar": "يجب أن تتطابق مدد السجل مع إجمالي التوقفات.",
    "it": "Le durate del registro devono corrispondere ai totali dei fermi.",
    "zh": "日志时长必须与停机总时长一致。"
  },
  "Marche déclarée": {
    "en": "Reported running time",
    "ar": "التشغيل المصرح به",
    "it": "Marcia dichiarata",
    "zh": "申报运行时间"
  },
  "Agrandir :": {
    "en": "Expand:",
    "ar": "تكبير:",
    "it": "Ingrandisci:",
    "zh": "放大："
  },
  "ATELIER INJECTION / VUE RÉUNION": {
    "en": "INJECTION WORKSHOP / MEETING VIEW",
    "ar": "ورشة الحقن / عرض الاجتماع",
    "it": "REPARTO INIEZIONE / VISTA RIUNIONE",
    "zh": "注塑车间 / 会议视图"
  },
  "Fermer": {
    "en": "Close",
    "ar": "إغلاق",
    "it": "Chiudi",
    "zh": "关闭"
  },
  "min": {
    "en": "min",
    "ar": "دقيقة",
    "it": "min",
    "zh": "分钟"
  },
  "Arrêts": {
    "en": "Stops",
    "ar": "التوقفات",
    "it": "Fermi",
    "zh": "停机"
  },
  "Journal complet": {
    "en": "Complete log",
    "ar": "سجل مكتمل",
    "it": "Registro completo",
    "zh": "完整日志"
  },
  "Horaires non renseignés": {
    "en": "Times not entered",
    "ar": "الأوقات غير مسجلة",
    "it": "Orari non inseriti",
    "zh": "未填写时间"
  },
  "Chronologie de marche et d’arrêt reconstituée à partir du journal": {
    "en": "Running and stop timeline reconstructed from the log",
    "ar": "تسلسل التشغيل والتوقف المستخرج من السجل",
    "it": "Cronologia di marcia e fermo ricostruita dal registro",
    "zh": "根据日志重建的运行与停机时间线"
  },
  "MARCHE": {
    "en": "RUNNING",
    "ar": "تشغيل",
    "it": "MARCIA",
    "zh": "运行"
  },
  "ARRÊT": {
    "en": "STOPPED",
    "ar": "توقف",
    "it": "FERMO",
    "zh": "停机"
  },
  "{0}, de {1} à {2}, {3} minutes": {
    "en": "{0}, from {1} to {2}, {3} minutes",
    "ar": "{0}، من {1} إلى {2}، {3} دقيقة",
    "it": "{0}, dalle {1} alle {2}, {3} minuti",
    "zh": "{0}，从{1}到{2}，{3}分钟"
  },
  "Survolez ou sélectionnez un arrêt pour afficher sa cause et sa durée.": {
    "en": "Hover over or select a stop to see its cause and duration.",
    "ar": "مرر المؤشر أو اختر توقفاً لعرض السبب والمدة.",
    "it": "Passare sul fermo o selezionarlo per visualizzarne causa e durata.",
    "zh": "悬停或选择一次停机以查看原因和时长。"
  },
  "Le journal donne les horaires ; le bilan présente les durées enregistrées.": {
    "en": "The log provides times; the review shows recorded durations.",
    "ar": "يوضح السجل الأوقات ويعرض التقرير المدد المسجلة.",
    "it": "Il registro fornisce gli orari; il bilancio mostra le durate registrate.",
    "zh": "日志提供时间，汇总显示已记录的时长。"
  },
  "h de relevé": {
    "en": "h recorded",
    "ar": "ساعة مسجلة",
    "it": "h registrate",
    "zh": "小时记录"
  },
  "Aucun relevé": {
    "en": "No records",
    "ar": "لا توجد سجلات",
    "it": "Nessuna registrazione",
    "zh": "无记录"
  },
  "Temps d’arrêt": {
    "en": "Stop duration",
    "ar": "مدة التوقف",
    "it": "Durata del fermo",
    "zh": "停机时长"
  },
  "Part cumulée": {
    "en": "Cumulative share",
    "ar": "النسبة التراكمية",
    "it": "Quota cumulata",
    "zh": "累计占比"
  },
  "Autres causes ({0})": {
    "en": "Other causes ({0})",
    "ar": "أسباب أخرى ({0})",
    "it": "Altre cause ({0})",
    "zh": "其他原因（{0}）"
  },
  "Analyses de production": {
    "en": "Production analysis",
    "ar": "تحليل الإنتاج",
    "it": "Analisi della produzione",
    "zh": "生产分析"
  },
  "ANALYSER POUR AGIR": {
    "en": "ANALYZE TO ACT",
    "ar": "التحليل لاتخاذ القرار",
    "it": "ANALIZZARE PER AGIRE",
    "zh": "分析以行动"
  },
  "Trois regards sur votre production.": {
    "en": "Three views of your production.",
    "ar": "ثلاث رؤى لإنتاجكم.",
    "it": "Tre prospettive sulla produzione.",
    "zh": "从三个角度分析生产。"
  },
  "Selon les filtres sélectionnés": {
    "en": "Based on selected filters",
    "ar": "حسب المرشحات المحددة",
    "it": "In base ai filtri selezionati",
    "zh": "基于所选筛选条件"
  },
  "Production & arrêts": {
    "en": "Production & stops",
    "ar": "الإنتاج والتوقفات",
    "it": "Produzione e fermi",
    "zh": "生产与停机"
  },
  "LE DÉROULÉ DU POSTE": {
    "en": "SHIFT TIMELINE",
    "ar": "تسلسل الوردية",
    "it": "CRONOLOGIA DEL TURNO",
    "zh": "班次时间线"
  },
  "Relevé observé": {
    "en": "Selected record",
    "ar": "السجل المحدد",
    "it": "Registrazione selezionata",
    "zh": "所选记录"
  },
  "Relevé de la chronologie": {
    "en": "Timeline record",
    "ar": "سجل التسلسل الزمني",
    "it": "Registrazione della cronologia",
    "zh": "时间线记录"
  },
  "Pareto des arrêts machine": {
    "en": "Machine stop Pareto",
    "ar": "باريتو توقفات الآلات",
    "it": "Pareto dei fermi macchina",
    "zh": "设备停机帕累托图"
  },
  "LES CAUSES PRIORITAIRES": {
    "en": "MAIN CAUSES",
    "ar": "الأسباب الرئيسية",
    "it": "CAUSE PRINCIPALI",
    "zh": "主要原因"
  },
  "min perdues": {
    "en": "min lost",
    "ar": "دقيقة مفقودة",
    "it": "min persi",
    "zh": "损失分钟"
  },
  "Aucun arrêt dans ce périmètre": {
    "en": "No stops in this scope",
    "ar": "هذا النطاق خالٍ من التوقفات",
    "it": "Nessun fermo nel perimetro",
    "zh": "此范围内无停机"
  },
  "Inclure les arrêts planifiés": {
    "en": "Include planned stops",
    "ar": "تضمين التوقفات المخططة",
    "it": "Includi fermi pianificati",
    "zh": "包含计划停机"
  },
  "Durée (min)": {
    "en": "Duration (min)",
    "ar": "المدة (دقيقة)",
    "it": "Durata (min)",
    "zh": "时长（分钟）"
  },
  "Cumul (%)": {
    "en": "Cumulative (%)",
    "ar": "التراكمي (%)",
    "it": "Cumulata (%)",
    "zh": "累计（%）"
  },
  "Seuil repère : 80 %": {
    "en": "Reference threshold: 80%",
    "ar": "العتبة المرجعية: 80٪",
    "it": "Soglia di riferimento: 80%",
    "zh": "参考阈值：80%"
  },
  "Aucun arrêt à classer.": {
    "en": "No stops to rank.",
    "ar": "لا توجد توقفات للترتيب.",
    "it": "Nessun fermo da classificare.",
    "zh": "无可排序的停机。"
  },
  "relevés détaillés · les autres sont classés par catégorie. Chaque minute est comptée une seule fois.": {
    "en": "detailed records; the others are grouped by category. Each minute is counted once.",
    "ar": "سجلات مفصلة؛ والبقية مصنفة حسب الفئة. تُحتسب كل دقيقة مرة واحدة.",
    "it": "registrazioni dettagliate; le altre sono raggruppate per categoria. Ogni minuto è contato una sola volta.",
    "zh": "条详细记录；其他记录按类别汇总，每分钟只计一次。"
  },
  "Temps utile de production": {
    "en": "Useful production time",
    "ar": "وقت الإنتاج المفيد",
    "it": "Tempo utile di produzione",
    "zh": "有效生产时间"
  },
  "LES MINUTES QUI PRODUISENT": {
    "en": "PRODUCTIVE MINUTES",
    "ar": "دقائق الإنتاج",
    "it": "MINUTI PRODUTTIVI",
    "zh": "生产分钟数"
  },
  "Par poste": {
    "en": "By shift",
    "ar": "حسب الوردية",
    "it": "Per turno",
    "zh": "按班次"
  },
  "Par heure": {
    "en": "By hour",
    "ar": "حسب الساعة",
    "it": "Per ora",
    "zh": "按小时"
  },
  "Relevé observé ci-dessus": {
    "en": "Record selected above",
    "ar": "السجل المحدد أعلاه",
    "it": "Registrazione selezionata sopra",
    "zh": "上方所选记录"
  },
  "Tous les relevés filtrés": {
    "en": "All filtered records",
    "ar": "جميع السجلات المرشحة",
    "it": "Tutte le registrazioni filtrate",
    "zh": "所有筛选记录"
  },
  "Temps utile": {
    "en": "Useful time",
    "ar": "الوقت المفيد",
    "it": "Tempo utile",
    "zh": "有效时间"
  },
  "Planifié": {
    "en": "Planned",
    "ar": "مخطط",
    "it": "Pianificato",
    "zh": "计划"
  },
  "Planifiés": {
    "en": "Planned",
    "ar": "مخططة",
    "it": "Pianificati",
    "zh": "计划"
  },
  "Temps machine disponible": {
    "en": "Available machine time",
    "ar": "وقت الآلة المتاح",
    "it": "Tempo macchina disponibile",
    "zh": "可用设备时间"
  },
  "h": {
    "en": "h",
    "ar": "ساعة",
    "it": "h",
    "zh": "小时"
  },
  "Le détail horaire attend son journal.": {
    "en": "The hourly view needs a log.",
    "ar": "يتطلب العرض بالساعة سجلاً مفصلاً.",
    "it": "La vista oraria richiede un registro.",
    "zh": "小时视图需要详细日志。"
  },
  "Complétez les arrêts du relevé choisi dans le graphique 01.": {
    "en": "Complete the stops for the record selected in chart 01.",
    "ar": "أكمل توقفات السجل المحدد في الرسم 01.",
    "it": "Completare i fermi della registrazione selezionata nel grafico 01.",
    "zh": "请补全图01所选记录的停机信息。"
  },
  "Renseigner les horaires": {
    "en": "Enter times",
    "ar": "إدخال الأوقات",
    "it": "Inserisci orari",
    "zh": "填写时间"
  },
  "Temps utile = temps machine, après tous les arrêts.": {
    "en": "Useful time = machine time after all stops.",
    "ar": "الوقت المفيد = وقت الآلة بعد خصم جميع التوقفات.",
    "it": "Tempo utile = tempo macchina dopo tutti i fermi.",
    "zh": "有效时间＝扣除全部停机后的设备时间。"
  },
  "Découpage en tranches de 60 min depuis le début du relevé.": {
    "en": "60-minute intervals from the record start.",
    "ar": "فترات من 60 دقيقة بدءاً من بداية السجل.",
    "it": "Intervalli di 60 minuti dall’inizio della registrazione.",
    "zh": "从记录开始按60分钟划分。"
  },
  "Cumul de minutes-machine ; plusieurs presses peuvent dépasser la durée d’un seul poste.": {
    "en": "Machine minutes are cumulative; several presses can exceed one shift’s duration.",
    "ar": "دقائق الآلات تراكمية؛ قد يتجاوز مجموع عدة مكابس مدة وردية واحدة.",
    "it": "I minuti macchina sono cumulativi; più presse possono superare la durata di un turno.",
    "zh": "设备分钟数为累计值，多台设备可超过单个班次时长。"
  },
  "Comment ces trois graphiques sont-ils calculés ?": {
    "en": "How are these three charts calculated?",
    "ar": "كيف تُحسب هذه الرسوم الثلاثة؟",
    "it": "Come vengono calcolati questi tre grafici?",
    "zh": "这三个图表如何计算？"
  },
  "01 — Chronologie.": {
    "en": "01 — Timeline.",
    "ar": "01 — التسلسل الزمني.",
    "it": "01 — Cronologia.",
    "zh": "01 — 时间线。"
  },
  "Chaque arrêt possède un début, une fin et une cause. La courbe descend pendant l’arrêt et remonte à la reprise. Aucun horaire n’est déduit des anciens totaux.": {
    "en": "Each stop has a start, an end and a cause. The curve drops during stops and rises when running resumes. Old totals do not imply exact times.",
    "ar": "لكل توقف بداية ونهاية وسبب. ينخفض المنحنى أثناء التوقف ويرتفع عند استئناف التشغيل. لا تُستنتج أوقات من الإجماليات القديمة.",
    "it": "Ogni fermo ha inizio, fine e causa. La curva scende durante il fermo e risale alla ripresa. Nessun orario viene dedotto dai vecchi totali.",
    "zh": "每次停机都有开始、结束和原因。停机时曲线下降，恢复时上升；不会从历史总量推算时间。"
  },
  "02 — Pareto.": {
    "en": "02 — Pareto.",
    "ar": "02 — باريتو.",
    "it": "02 — Pareto.",
    "zh": "02 — 帕累托。"
  },
  "Les minutes sont regroupées par cause, triées de la plus importante à la plus faible ; la ligne indique le pourcentage cumulé. Les totaux anciens servent de catégories générales.": {
    "en": "Minutes are grouped by cause and ranked from highest to lowest; the line shows the cumulative percentage. Historical totals form general categories.",
    "ar": "تُجمع الدقائق حسب السبب وتُرتب تنازلياً؛ يوضح الخط النسبة التراكمية. تشكل الإجماليات التاريخية فئات عامة.",
    "it": "I minuti sono raggruppati per causa e ordinati in modo decrescente; la linea indica la percentuale cumulata. I totali storici formano categorie generali.",
    "zh": "分钟数按原因汇总并降序排列，曲线显示累计比例；历史总量作为一般类别。"
  },
  "03 — Temps utile.": {
    "en": "03 — Useful time.",
    "ar": "03 — الوقت المفيد.",
    "it": "03 — Tempo utile.",
    "zh": "03 — 有效时间。"
  },
  "Par poste : ouverture moins tous les arrêts. Par heure : intersection de chaque intervalle de marche avec la tranche horaire. Il s’agit du temps machine, distinct du temps net théorique des pièces conformes.": {
    "en": "By shift: opening time minus all stops. By hour: running intervals within each hour. This is machine time, not the theoretical time of good parts.",
    "ar": "حسب الوردية: وقت الفتح ناقص جميع التوقفات. حسب الساعة: فترات التشغيل داخل كل ساعة. هذا وقت الآلة وليس الوقت النظري للقطع المطابقة.",
    "it": "Per turno: apertura meno tutti i fermi. Per ora: intervalli di marcia in ogni ora. È tempo macchina, distinto dal tempo teorico dei pezzi conformi.",
    "zh": "按班次：开机时间减去全部停机。按小时：每小时内的运行区间。这是设备时间，并非合格品的理论时间。"
  },
  "Bilan J−1": {
    "en": "Previous day",
    "ar": "اليوم السابق",
    "it": "Giorno precedente",
    "zh": "前一天"
  },
  "Vue d’ensemble": {
    "en": "Overview",
    "ar": "نظرة عامة",
    "it": "Panoramica",
    "zh": "总览"
  },
  "Saisie de production": {
    "en": "Production entry",
    "ar": "إدخال الإنتاج",
    "it": "Inserimento produzione",
    "zh": "生产录入"
  },
  "Historique des relevés": {
    "en": "Record history",
    "ar": "سجل الإنتاج",
    "it": "Storico registrazioni",
    "zh": "记录历史"
  },
  "Presses & moules": {
    "en": "Presses & molds",
    "ar": "المكابس والقوالب",
    "it": "Presse e stampi",
    "zh": "设备与模具"
  },
  "La veille, presse par presse.": {
    "en": "Yesterday, press by press.",
    "ar": "أمس، مكبساً بمكبس.",
    "it": "Ieri, pressa per pressa.",
    "zh": "逐台设备查看昨日生产。"
  },
  "Bilan journalier de l’atelier": {
    "en": "Daily workshop review",
    "ar": "التقرير اليومي للورشة",
    "it": "Bilancio giornaliero del reparto",
    "zh": "车间日报"
  },
  "La performance, en perspective.": {
    "en": "Performance in perspective.",
    "ar": "رؤية شاملة للأداء.",
    "it": "La performance in prospettiva.",
    "zh": "全面掌握生产绩效。"
  },
  "Tableau de bord de l’atelier": {
    "en": "Workshop dashboard",
    "ar": "لوحة قيادة الورشة",
    "it": "Dashboard del reparto",
    "zh": "车间仪表盘"
  },
  "Les indicateurs dans le temps.": {
    "en": "Indicators over time.",
    "ar": "المؤشرات عبر الزمن.",
    "it": "Gli indicatori nel tempo.",
    "zh": "指标随时间变化。"
  },
  "Courbes de performance": {
    "en": "Performance trends",
    "ar": "منحنيات الأداء",
    "it": "Andamento delle prestazioni",
    "zh": "绩效趋势"
  },
  "Chaque poste compte.": {
    "en": "Every shift counts.",
    "ar": "كل وردية مهمة.",
    "it": "Ogni turno conta.",
    "zh": "每个班次都很重要。"
  },
  "La mémoire de votre atelier.": {
    "en": "Your workshop history.",
    "ar": "ذاكرة ورشتكم.",
    "it": "La memoria del reparto.",
    "zh": "车间历史记录。"
  },
  "Un atelier bien référencé.": {
    "en": "A well-organized workshop.",
    "ar": "ورشة منظمة المراجع.",
    "it": "Un reparto ben organizzato.",
    "zh": "管理有序的车间。"
  },
  "Votre espace de travail.": {
    "en": "Your workspace.",
    "ar": "مساحة عملكم.",
    "it": "Il tuo spazio di lavoro.",
    "zh": "您的工作空间。"
  },
  "Aucun relevé sur cette période": {
    "en": "No records for this period",
    "ar": "هذه الفترة خالية من السجلات",
    "it": "Nessuna registrazione nel periodo",
    "zh": "此期间无记录"
  },
  "Modifiez les filtres ou ajoutez une saisie de production.": {
    "en": "Change the filters or add a production record.",
    "ar": "غيّر المرشحات أو أضف سجل إنتاج.",
    "it": "Modificare i filtri o aggiungere una registrazione di produzione.",
    "zh": "请更改筛选条件或添加生产记录。"
  },
  "Non calculable": {
    "en": "Not calculable",
    "ar": "غير قابل للحساب",
    "it": "Non calcolabile",
    "zh": "无法计算"
  },
  "À vérifier": {
    "en": "To check",
    "ar": "للمراجعة",
    "it": "Da verificare",
    "zh": "待核查"
  },
  "Objectif atteint": {
    "en": "Target achieved",
    "ar": "تم تحقيق الهدف",
    "it": "Obiettivo raggiunto",
    "zh": "已达目标"
  },
  "Sous objectif": {
    "en": "Below target",
    "ar": "أقل من الهدف",
    "it": "Sotto obiettivo",
    "zh": "低于目标"
  },
  "Date": {
    "en": "Date",
    "ar": "التاريخ",
    "it": "Data",
    "zh": "日期"
  },
  "Presse": {
    "en": "Press",
    "ar": "المكبس",
    "it": "Pressa",
    "zh": "设备"
  },
  "Code moule": {
    "en": "Mold code",
    "ar": "رمز القالب",
    "it": "Codice stampo",
    "zh": "模具编号"
  },
  "Article": {
    "en": "Item",
    "ar": "الصنف",
    "it": "Articolo",
    "zh": "产品"
  },
  "Ouverture (min)": {
    "en": "Opening (min)",
    "ar": "الفتح (دقيقة)",
    "it": "Apertura (min)",
    "zh": "开机（分钟）"
  },
  "Arrêts planifiés (min)": {
    "en": "Planned stops (min)",
    "ar": "التوقفات المخططة (دقيقة)",
    "it": "Fermi pianificati (min)",
    "zh": "计划停机（分钟）"
  },
  "Temps requis (min)": {
    "en": "Required time (min)",
    "ar": "الوقت المطلوب (دقيقة)",
    "it": "Tempo richiesto (min)",
    "zh": "计划生产时间（分钟）"
  },
  "Pannes (min)": {
    "en": "Breakdowns (min)",
    "ar": "الأعطال (دقيقة)",
    "it": "Guasti (min)",
    "zh": "故障（分钟）"
  },
  "Démarrage/arrêt (min)": {
    "en": "Startup/stop (min)",
    "ar": "بدء التشغيل/التوقف (دقيقة)",
    "it": "Avvio/arresto (min)",
    "zh": "启动/停机（分钟）"
  },
  "Changement moule (min)": {
    "en": "Mold change (min)",
    "ar": "تغيير القالب (دقيقة)",
    "it": "Cambio stampo (min)",
    "zh": "换模（分钟）"
  },
  "Temps machine (min)": {
    "en": "Machine time (min)",
    "ar": "وقت الآلة (دقيقة)",
    "it": "Tempo macchina (min)",
    "zh": "设备运行时间（分钟）"
  },
  "Quantité totale": {
    "en": "Total quantity",
    "ar": "الكمية الإجمالية",
    "it": "Quantità totale",
    "zh": "总数量"
  },
  "Conformes": {
    "en": "Good parts",
    "ar": "القطع المطابقة",
    "it": "Conformi",
    "zh": "合格品"
  },
  "Rebuts démarrage": {
    "en": "Startup rejects",
    "ar": "مرفوضات بدء التشغيل",
    "it": "Scarti di avvio",
    "zh": "启动废品"
  },
  "Rebuts production": {
    "en": "Production rejects",
    "ar": "مرفوضات الإنتاج",
    "it": "Scarti di produzione",
    "zh": "生产废品"
  },
  "Cycle (s/pièce)": {
    "en": "Cycle (s/part)",
    "ar": "الدورة (ثانية/قطعة)",
    "it": "Ciclo (s/pezzo)",
    "zh": "周期（秒/件）"
  },
  "Disponibilité (%)": {
    "en": "Availability (%)",
    "ar": "الإتاحة (%)",
    "it": "Disponibilità (%)",
    "zh": "可用率（%）"
  },
  "Performance (%)": {
    "en": "Performance (%)",
    "ar": "الأداء (%)",
    "it": "Prestazione (%)",
    "zh": "性能（%）"
  },
  "Qualité (%)": {
    "en": "Quality (%)",
    "ar": "الجودة (%)",
    "it": "Qualità (%)",
    "zh": "质量（%）"
  },
  "OEE (%)": {
    "en": "OEE (%)",
    "ar": "الفعالية الإجمالية (%)",
    "it": "OEE (%)",
    "zh": "OEE（%）"
  },
  "Standard (s)": {
    "en": "Standard (s)",
    "ar": "المعيار (ثانية)",
    "it": "Standard (s)",
    "zh": "标准工时（秒）"
  },
  "Heures dépensées": {
    "en": "Labor hours",
    "ar": "ساعات العمل",
    "it": "Ore impiegate",
    "zh": "投入工时"
  },
  "Recette (h)": {
    "en": "Earned hours (h)",
    "ar": "الساعات المكتسبة (ساعة)",
    "it": "Ore maturate (h)",
    "zh": "标准产出工时（小时）"
  },
  "DLE (%)": {
    "en": "DLE (%)",
    "ar": "كفاءة العمل (%)",
    "it": "DLE (%)",
    "zh": "劳动效率（%）"
  },
  "Début du relevé": {
    "en": "Record start",
    "ar": "بداية السجل",
    "it": "Inizio registrazione",
    "zh": "记录开始时间"
  },
  "Arrêts horodatés (JSON)": {
    "en": "Timed stops (JSON)",
    "ar": "التوقفات المؤقتة (JSON)",
    "it": "Fermi orari (JSON)",
    "zh": "定时停机（JSON）"
  },
  "Quantité planifiée": {
    "en": "Planned quantity",
    "ar": "الكمية المخططة",
    "it": "Quantità pianificata",
    "zh": "计划数量"
  },
  "Configuration à compléter": {
    "en": "Complete the configuration",
    "ar": "أكمل الإعدادات",
    "it": "Completare la configurazione",
    "zh": "请完成配置"
  },
  "Fermer le menu": {
    "en": "Close menu",
    "ar": "إغلاق القائمة",
    "it": "Chiudi menu",
    "zh": "关闭菜单"
  },
  "Atelier Injection": {
    "en": "Injection workshop",
    "ar": "ورشة الحقن",
    "it": "Reparto iniezione",
    "zh": "注塑车间"
  },
  "Espace de production": {
    "en": "Production workspace",
    "ar": "مساحة الإنتاج",
    "it": "Spazio di produzione",
    "zh": "生产空间"
  },
  "PILOTAGE DE L’ATELIER": {
    "en": "WORKSHOP MANAGEMENT",
    "ar": "إدارة الورشة",
    "it": "GESTIONE DEL REPARTO",
    "zh": "车间管理"
  },
  "De la mesure": {
    "en": "From measurement",
    "ar": "من القياس",
    "it": "Dalla misurazione",
    "zh": "从测量"
  },
  "à l’amélioration.": {
    "en": "to improvement.",
    "ar": "إلى التحسين.",
    "it": "al miglioramento.",
    "zh": "到改善。"
  },
  "Chaque relevé éclaire la performance de l’atelier.": {
    "en": "Every record sheds light on workshop performance.",
    "ar": "كل سجل يوضح أداء الورشة.",
    "it": "Ogni registrazione chiarisce le prestazioni del reparto.",
    "zh": "每条记录都有助于了解车间绩效。"
  },
  "Équipe atelier": {
    "en": "Workshop team",
    "ar": "فريق الورشة",
    "it": "Squadra del reparto",
    "zh": "车间团队"
  },
  "Espace local": {
    "en": "Local workspace",
    "ar": "مساحة محلية",
    "it": "Spazio locale",
    "zh": "本地空间"
  },
  "Accès direct · atelier partagé": {
    "en": "Direct access · shared workshop",
    "ar": "دخول مباشر · ورشة مشتركة",
    "it": "Accesso diretto · reparto condiviso",
    "zh": "直接访问 · 共享车间"
  },
  "Données sur cet appareil": {
    "en": "Data on this device",
    "ar": "بيانات على هذا الجهاز",
    "it": "Dati su questo dispositivo",
    "zh": "本设备数据"
  },
  "Ouvrir le menu": {
    "en": "Open menu",
    "ar": "فتح القائمة",
    "it": "Apri menu",
    "zh": "打开菜单"
  },
  "Copie hors connexion": {
    "en": "Offline copy",
    "ar": "نسخة دون اتصال",
    "it": "Copia offline",
    "zh": "离线副本"
  },
  "Atelier partagé": {
    "en": "Shared workshop",
    "ar": "ورشة مشتركة",
    "it": "Reparto condiviso",
    "zh": "共享车间"
  },
  "Mode local": {
    "en": "Local mode",
    "ar": "الوضع المحلي",
    "it": "Modalità locale",
    "zh": "本地模式"
  },
  "Quitter la réunion": {
    "en": "Exit meeting",
    "ar": "إنهاء وضع الاجتماع",
    "it": "Esci dalla riunione",
    "zh": "退出会议"
  },
  "Mode réunion": {
    "en": "Meeting mode",
    "ar": "وضع الاجتماع",
    "it": "Modalità riunione",
    "zh": "会议模式"
  },
  "Nouvelle saisie": {
    "en": "New entry",
    "ar": "إدخال جديد",
    "it": "Nuovo inserimento",
    "zh": "新增记录"
  },
  "Données du classeur · sauvegarde dans ce navigateur": {
    "en": "Workbook data · saved in this browser",
    "ar": "بيانات المصنف · محفوظة في هذا المتصفح",
    "it": "Dati del file · salvati in questo browser",
    "zh": "工作簿数据 · 保存在此浏览器"
  },
  "Configurer le partage": {
    "en": "Set up sharing",
    "ar": "إعداد المشاركة",
    "it": "Configura condivisione",
    "zh": "配置共享"
  },
  "Réessayer": {
    "en": "Retry",
    "ar": "إعادة المحاولة",
    "it": "Riprova",
    "zh": "重试"
  },
  "Chargement des données…": {
    "en": "Loading data…",
    "ar": "جارٍ تحميل البيانات…",
    "it": "Caricamento dati…",
    "zh": "正在加载数据…"
  },
  "Périmètre": {
    "en": "Scope",
    "ar": "النطاق",
    "it": "Perimetro",
    "zh": "范围"
  },
  "Du": {
    "en": "From",
    "ar": "من",
    "it": "Dal",
    "zh": "从"
  },
  "Date de début": {
    "en": "Start date",
    "ar": "تاريخ البداية",
    "it": "Data iniziale",
    "zh": "开始日期"
  },
  "au": {
    "en": "to",
    "ar": "إلى",
    "it": "al",
    "zh": "至"
  },
  "Date de fin": {
    "en": "End date",
    "ar": "تاريخ النهاية",
    "it": "Data finale",
    "zh": "结束日期"
  },
  "Filtrer par presse": {
    "en": "Filter by press",
    "ar": "التصفية حسب المكبس",
    "it": "Filtra per pressa",
    "zh": "按设备筛选"
  },
  "Toutes les presses": {
    "en": "All presses",
    "ar": "جميع المكابس",
    "it": "Tutte le presse",
    "zh": "所有设备"
  },
  "Filtrer par poste": {
    "en": "Filter by shift",
    "ar": "التصفية حسب الوردية",
    "it": "Filtra per turno",
    "zh": "按班次筛选"
  },
  "Tous les postes": {
    "en": "All shifts",
    "ar": "جميع الورديات",
    "it": "Tutti i turni",
    "zh": "所有班次"
  },
  "Actualiser les données": {
    "en": "Refresh data",
    "ar": "تحديث البيانات",
    "it": "Aggiorna dati",
    "zh": "刷新数据"
  },
  "Relevé enregistré avec succès.": {
    "en": "Record saved successfully.",
    "ar": "تم حفظ السجل بنجاح.",
    "it": "Registrazione salvata correttamente.",
    "zh": "记录保存成功。"
  },
  "ATELIER INJECTION": {
    "en": "INJECTION WORKSHOP",
    "ar": "ورشة الحقن",
    "it": "REPARTO INIEZIONE",
    "zh": "注塑车间"
  },
  "Des données utiles. Des décisions concrètes.": {
    "en": "Useful data. Clear decisions.",
    "ar": "بيانات مفيدة. قرارات واضحة.",
    "it": "Dati utili. Decisioni concrete.",
    "zh": "实用数据，明确决策。"
  },
  "Fermer la notification": {
    "en": "Close notification",
    "ar": "إغلاق الإشعار",
    "it": "Chiudi notifica",
    "zh": "关闭通知"
  },
  "Tous les relevés": {
    "en": "All records",
    "ar": "جميع السجلات",
    "it": "Tutte le registrazioni",
    "zh": "所有记录"
  },
  "Retrouvez et corrigez les saisies de votre atelier.": {
    "en": "Find and correct your workshop entries.",
    "ar": "ابحث عن إدخالات الورشة وصححها.",
    "it": "Trova e correggi le registrazioni del reparto.",
    "zh": "查找并更正车间记录。"
  },
  "Rechercher un relevé": {
    "en": "Search records",
    "ar": "البحث في السجلات",
    "it": "Cerca registrazione",
    "zh": "搜索记录"
  },
  "Rechercher une presse, un article…": {
    "en": "Search a press or item…",
    "ar": "ابحث عن مكبس أو صنف…",
    "it": "Cerca pressa o articolo…",
    "zh": "搜索设备或产品…"
  },
  "Exporter CSV": {
    "en": "Export CSV",
    "ar": "تصدير CSV",
    "it": "Esporta CSV",
    "zh": "导出CSV"
  },
  "Date / poste": {
    "en": "Date / shift",
    "ar": "التاريخ / الوردية",
    "it": "Data / turno",
    "zh": "日期 / 班次"
  },
  "Planifiées": {
    "en": "Planned",
    "ar": "المخطط",
    "it": "Pianificate",
    "zh": "计划"
  },
  "Rebuts": {
    "en": "Rejects",
    "ar": "المرفوضات",
    "it": "Scarti",
    "zh": "废品"
  },
  "OEE": {
    "en": "OEE",
    "ar": "الفعالية الإجمالية",
    "it": "OEE",
    "zh": "OEE"
  },
  "DLE": {
    "en": "DLE",
    "ar": "كفاءة العمل",
    "it": "DLE",
    "zh": "劳动效率"
  },
  "État": {
    "en": "Status",
    "ar": "الحالة",
    "it": "Stato",
    "zh": "状态"
  },
  "Action": {
    "en": "Action",
    "ar": "الإجراء",
    "it": "Azione",
    "zh": "操作"
  },
  "Modifier": {
    "en": "Edit",
    "ar": "تعديل",
    "it": "Modifica",
    "zh": "编辑"
  },
  "relevés ·": {
    "en": "records ·",
    "ar": "سجلات ·",
    "it": "registrazioni ·",
    "zh": "条记录 ·"
  },
  "Précédent": {
    "en": "Previous",
    "ar": "السابق",
    "it": "Precedente",
    "zh": "上一页"
  },
  "Suivant": {
    "en": "Next",
    "ar": "التالي",
    "it": "Successivo",
    "zh": "下一页"
  },
  "Sauvegarde & connexion": {
    "en": "Backup & connection",
    "ar": "النسخ الاحتياطي والاتصال",
    "it": "Backup e connessione",
    "zh": "备份与连接"
  },
  "Base Supabase": {
    "en": "Supabase database",
    "ar": "قاعدة Supabase",
    "it": "Database Supabase",
    "zh": "Supabase数据库"
  },
  "Sauvegarde locale": {
    "en": "Local backup",
    "ar": "نسخة احتياطية محلية",
    "it": "Backup locale",
    "zh": "本地备份"
  },
  "Les relevés sont partagés entre les appareils, sans compte. Toute personne disposant du lien peut consulter et modifier l’atelier.": {
    "en": "Records are shared across devices without an account. Anyone with the link can view and edit the workshop.",
    "ar": "تُشارك السجلات بين الأجهزة دون حساب. يمكن لأي شخص يملك الرابط عرض الورشة وتعديلها.",
    "it": "Le registrazioni sono condivise tra dispositivi senza account. Chiunque abbia il link può consultare e modificare il reparto.",
    "zh": "记录无需账号即可在设备间共享。任何持有链接的人都可查看和修改车间数据。"
  },
  "Les modifications sont conservées uniquement dans ce navigateur. Exportez une sauvegarde avant de changer d’appareil ou de vider les données du navigateur.": {
    "en": "Changes are saved only in this browser. Export a backup before changing devices or clearing browser data.",
    "ar": "تُحفظ التغييرات في هذا المتصفح فقط. صدّر نسخة احتياطية قبل تغيير الجهاز أو مسح بيانات المتصفح.",
    "it": "Le modifiche restano solo in questo browser. Esportare un backup prima di cambiare dispositivo o cancellare i dati.",
    "zh": "更改仅保存在此浏览器中。更换设备或清除浏览器数据前，请导出备份。"
  },
  "Sauvegarder toutes les données": {
    "en": "Back up all data",
    "ar": "نسخ جميع البيانات احتياطياً",
    "it": "Salva tutti i dati",
    "zh": "备份全部数据"
  },
  "Connexion à Supabase": {
    "en": "Connect to Supabase",
    "ar": "الاتصال بـ Supabase",
    "it": "Connessione a Supabase",
    "zh": "连接Supabase"
  },
  "Exécuter": {
    "en": "Run",
    "ar": "نفّذ",
    "it": "Eseguire",
    "zh": "执行"
  },
  "Importer le classeur avec": {
    "en": "Import the workbook with",
    "ar": "استورد المصنف باستخدام",
    "it": "Importare il file con",
    "zh": "导入工作簿，使用"
  },
  "Ajouter le journal avec": {
    "en": "Add the log with",
    "ar": "أضف السجل باستخدام",
    "it": "Aggiungere il registro con",
    "zh": "添加日志，使用"
  },
  "Renforcer les horaires avec": {
    "en": "Validate schedules with",
    "ar": "تحقق من الأوقات باستخدام",
    "it": "Verificare gli orari con",
    "zh": "校验时间，使用"
  },
  "Activer la quantité planifiée et l’accès direct avec": {
    "en": "Enable planning and direct access with",
    "ar": "فعّل التخطيط والدخول المباشر باستخدام",
    "it": "Attivare pianificazione e accesso diretto con",
    "zh": "启用计划和直接访问，使用"
  },
  "Renseigner les deux valeurs du fichier": {
    "en": "Enter both values in",
    "ar": "أدخل القيمتين في الملف",
    "it": "Inserire entrambi i valori nel file",
    "zh": "填写两个配置值，文件为"
  },
  "et relancer l’application.": {
    "en": "and restart the application.",
    "ar": "ثم أعد تشغيل التطبيق.",
    "it": "e riavviare l’applicazione.",
    "zh": "并重启应用。"
  },
  "Le guide README détaille la mise en ligne. Les nouvelles saisies locales ne sont pas transférées automatiquement vers Supabase.": {
    "en": "The README explains deployment. New local entries are not transferred to Supabase automatically.",
    "ar": "يوضح دليل README النشر. لا تُنقل الإدخالات المحلية الجديدة تلقائياً إلى Supabase.",
    "it": "Il README descrive la pubblicazione. I nuovi inserimenti locali non sono trasferiti automaticamente a Supabase.",
    "zh": "README说明了部署步骤。本地新增记录不会自动转移到Supabase。"
  },
  "Objectif OEE": {
    "en": "OEE target",
    "ar": "هدف الفعالية الإجمالية",
    "it": "Obiettivo OEE",
    "zh": "OEE目标"
  },
  "Seuil d’analyse pour les graphiques et les états. Préférence de ce navigateur ; valeur initiale proposée : 85 %.": {
    "en": "Analysis threshold for charts and statuses. Browser preference; initial suggested value: 85%.",
    "ar": "عتبة تحليل الرسوم والحالات. إعداد لهذا المتصفح؛ القيمة الأولية المقترحة 85٪.",
    "it": "Soglia per grafici e stati. Preferenza del browser; valore iniziale proposto: 85%.",
    "zh": "图表和状态的分析阈值。此浏览器的偏好设置；初始建议值为85%。"
  },
  "Objectif (%)": {
    "en": "Target (%)",
    "ar": "الهدف (%)",
    "it": "Obiettivo (%)",
    "zh": "目标（%）"
  },
  "Une méthode transparente": {
    "en": "A transparent method",
    "ar": "طريقة واضحة",
    "it": "Un metodo trasparente",
    "zh": "透明的计算方法"
  },
  "La synthèse utilise les temps et quantités cumulés.": {
    "en": "The summary uses cumulative times and quantities.",
    "ar": "يستخدم الملخص الأوقات والكميات التراكمية.",
    "it": "Il riepilogo usa tempi e quantità cumulati.",
    "zh": "汇总使用累计时间和数量。"
  },
  "Disponibilité": {
    "en": "Availability",
    "ar": "الإتاحة",
    "it": "Disponibilità",
    "zh": "可用率"
  },
  "Temps machine ÷ temps requis": {
    "en": "Machine time ÷ required time",
    "ar": "وقت الآلة ÷ الوقت المطلوب",
    "it": "Tempo macchina ÷ tempo richiesto",
    "zh": "设备运行时间 ÷ 计划生产时间"
  },
  "Performance": {
    "en": "Performance",
    "ar": "الأداء",
    "it": "Prestazione",
    "zh": "性能"
  },
  "Quantité totale × cycle ÷ temps requis en secondes": {
    "en": "Total quantity × cycle ÷ required time in seconds",
    "ar": "الكمية الإجمالية × الدورة ÷ الوقت المطلوب بالثواني",
    "it": "Quantità totale × ciclo ÷ tempo richiesto in secondi",
    "zh": "总数量 × 周期 ÷ 计划生产秒数"
  },
  "Qualité": {
    "en": "Quality",
    "ar": "الجودة",
    "it": "Qualità",
    "zh": "质量"
  },
  "Quantité conforme ÷ quantité totale": {
    "en": "Good quantity ÷ total quantity",
    "ar": "الكمية المطابقة ÷ الكمية الإجمالية",
    "it": "Quantità conforme ÷ quantità totale",
    "zh": "合格数量 ÷ 总数量"
  },
  "OEE atelier": {
    "en": "Workshop OEE",
    "ar": "فعالية الورشة الإجمالية",
    "it": "OEE del reparto",
    "zh": "车间OEE"
  },
  "Σ (conformes × cycle) ÷ Σ temps requis en secondes": {
    "en": "Σ (good parts × cycle) ÷ Σ required seconds",
    "ar": "مجموع (المطابق × الدورة) ÷ مجموع الثواني المطلوبة",
    "it": "Σ (conformi × ciclo) ÷ Σ secondi richiesti",
    "zh": "Σ（合格品 × 周期）÷ Σ计划生产秒数"
  },
  "Recette en heures ÷ heures dépensées": {
    "en": "Earned hours ÷ labor hours",
    "ar": "الساعات المكتسبة ÷ ساعات العمل",
    "it": "Ore maturate ÷ ore impiegate",
    "zh": "标准产出工时 ÷ 投入工时"
  },
  "Les périodes sans temps requis sont non calculables. Les ratios dépassant 100 % sont conservés et signalés. La performance inclut les pertes de disponibilité ; le produit disponibilité × performance × qualité ne correspond donc pas à l’OEE.": {
    "en": "Periods without required time are not calculable. Ratios above 100% are retained and flagged. Performance includes availability losses, so availability × performance × quality does not equal OEE.",
    "ar": "لا يمكن حساب الفترات دون وقت مطلوب. تُعرض النسب التي تتجاوز 100٪ مع التنبيه إليها. يشمل الأداء خسائر الإتاحة، لذا لا يساوي حاصل ضرب الإتاحة والأداء والجودة مؤشر OEE.",
    "it": "I periodi senza tempo richiesto non sono calcolabili. I valori oltre il 100% sono mantenuti e segnalati. La prestazione include le perdite di disponibilità, quindi disponibilità × prestazione × qualità non equivale all’OEE.",
    "zh": "没有计划生产时间的时段无法计算。超过100%的比率会保留并标记。性能包含可用率损失，因此可用率 × 性能 × 质量不等于OEE。"
  },
  "PILOTAGE INDUSTRIEL / INJECTION": {
    "en": "INDUSTRIAL MANAGEMENT / INJECTION",
    "ar": "الإدارة الصناعية / الحقن",
    "it": "GESTIONE INDUSTRIALE / INIEZIONE",
    "zh": "工业管理 / 注塑"
  },
  "Votre atelier.": {
    "en": "Your workshop.",
    "ar": "ورشتكم.",
    "it": "Il tuo reparto.",
    "zh": "您的车间。"
  },
  "Une nouvelle perspective.": {
    "en": "A new perspective.",
    "ar": "رؤية جديدة.",
    "it": "Una nuova prospettiva.",
    "zh": "全新视角。"
  },
  "Suivez la production, comprenez les arrêts": {
    "en": "Track production, understand stops",
    "ar": "تابع الإنتاج وافهم التوقفات",
    "it": "Segui la produzione, comprendi i fermi",
    "zh": "跟踪生产、了解停机"
  },
  "et identifiez vos leviers de performance.": {
    "en": "and find ways to improve performance.",
    "ar": "وحدد فرص تحسين الأداء.",
    "it": "e individua come migliorare le prestazioni.",
    "zh": "并发现绩效改进机会。"
  },
  "presses renseignées": {
    "en": "presses reported",
    "ar": "مكابس مسجلة",
    "it": "presse registrate",
    "zh": "台设备有记录"
  },
  "relevés sur la période": {
    "en": "records in the period",
    "ar": "سجلات خلال الفترة",
    "it": "registrazioni nel periodo",
    "zh": "条期间记录"
  },
  "MESURER. COMPRENDRE. AGIR.": {
    "en": "MEASURE. UNDERSTAND. ACT.",
    "ar": "قِس. افهم. تصرّف.",
    "it": "MISURARE. CAPIRE. AGIRE.",
    "zh": "测量、理解、行动。"
  },
  "Pertes de cadence": {
    "en": "Speed losses",
    "ar": "خسائر السرعة",
    "it": "Perdite di velocità",
    "zh": "速度损失"
  },
  "Objectif": {
    "en": "Target",
    "ar": "الهدف",
    "it": "Obiettivo",
    "zh": "目标"
  },
  "Aucun relevé pour cette presse": {
    "en": "No records for this press",
    "ar": "هذا المكبس خالٍ من السجلات",
    "it": "Nessuna registrazione per questa pressa",
    "zh": "此设备无记录"
  },
  "Choisissez une autre presse ou modifiez la période et le poste.": {
    "en": "Choose another press or change the period and shift.",
    "ar": "اختر مكبساً آخر أو غيّر الفترة والوردية.",
    "it": "Scegli un’altra pressa o modifica periodo e turno.",
    "zh": "请选择其他设备或更改期间和班次。"
  },
  "min ·": {
    "en": "min ·",
    "ar": "دقيقة ·",
    "it": "min ·",
    "zh": "分钟 ·"
  },
  "des pertes": {
    "en": "of losses",
    "ar": "من الخسائر",
    "it": "delle perdite",
    "zh": "的损失"
  },
  "Presse sélectionnée": {
    "en": "Selected press",
    "ar": "المكبس المحدد",
    "it": "Pressa selezionata",
    "zh": "所选设备"
  },
  "Affichage des graphiques": {
    "en": "Chart display",
    "ar": "عرض الرسوم",
    "it": "Visualizzazione grafici",
    "zh": "图表显示"
  },
  "Type de graphique": {
    "en": "Chart type",
    "ar": "نوع الرسم",
    "it": "Tipo di grafico",
    "zh": "图表类型"
  },
  "Afficher les courbes": {
    "en": "Show line charts",
    "ar": "عرض المنحنيات",
    "it": "Mostra curve",
    "zh": "显示折线图"
  },
  "Courbes": {
    "en": "Trends",
    "ar": "المنحنيات",
    "it": "Curve",
    "zh": "趋势"
  },
  "Afficher les histogrammes": {
    "en": "Show bar charts",
    "ar": "عرض الأعمدة",
    "it": "Mostra istogrammi",
    "zh": "显示柱状图"
  },
  "Histogrammes": {
    "en": "Bar charts",
    "ar": "الأعمدة",
    "it": "Istogrammi",
    "zh": "柱状图"
  },
  "Évolution par jour de production ·": {
    "en": "Trend by production day ·",
    "ar": "التطور حسب يوم الإنتاج ·",
    "it": "Andamento per giorno di produzione ·",
    "zh": "按生产日变化 ·"
  },
  "Les filtres s’appliquent à tous les graphiques.": {
    "en": "Filters apply to every chart.",
    "ar": "تنطبق المرشحات على جميع الرسوم.",
    "it": "I filtri si applicano a tutti i grafici.",
    "zh": "筛选条件适用于所有图表。"
  },
  "OEE global atelier": {
    "en": "Overall workshop OEE",
    "ar": "فعالية الورشة الإجمالية",
    "it": "OEE globale reparto",
    "zh": "车间整体OEE"
  },
  "OEE de la presse": {
    "en": "Press OEE",
    "ar": "فعالية المكبس",
    "it": "OEE della pressa",
    "zh": "设备OEE"
  },
  "Pondéré par le temps requis": {
    "en": "Weighted by required time",
    "ar": "مرجح بالوقت المطلوب",
    "it": "Ponderato per il tempo richiesto",
    "zh": "按计划生产时间加权"
  },
  "DLE atelier": {
    "en": "Workshop DLE",
    "ar": "كفاءة عمل الورشة",
    "it": "DLE del reparto",
    "zh": "车间劳动效率"
  },
  "DLE de la presse": {
    "en": "Press DLE",
    "ar": "كفاءة عمل المكبس",
    "it": "DLE della pressa",
    "zh": "设备劳动效率"
  },
  "Heures acquises / heures dépensées": {
    "en": "Earned hours / labor hours",
    "ar": "الساعات المكتسبة / ساعات العمل",
    "it": "Ore maturate / ore impiegate",
    "zh": "标准产出工时 / 投入工时"
  },
  "Respect du planning": {
    "en": "Plan completion",
    "ar": "تحقيق الخطة",
    "it": "Rispetto del piano",
    "zh": "计划达成率"
  },
  "{0} conformes / {1} planifiées": {
    "en": "{0} good / {1} planned",
    "ar": "{0} مطابقة / {1} مخططة",
    "it": "{0} conformi / {1} pianificate",
    "zh": "{0}合格 / {1}计划"
  },
  "Pertes de l’OEE": {
    "en": "OEE losses",
    "ar": "خسائر الفعالية",
    "it": "Perdite OEE",
    "zh": "OEE损失"
  },
  "Arrêts, cadence et rebuts": {
    "en": "Stops, speed and rejects",
    "ar": "التوقفات والسرعة والمرفوضات",
    "it": "Fermi, velocità e scarti",
    "zh": "停机、速度与废品"
  },
  "Modifiez les dates, la presse ou le poste pour afficher les courbes.": {
    "en": "Change the dates, press or shift to display trends.",
    "ar": "غيّر التواريخ أو المكبس أو الوردية لعرض المنحنيات.",
    "it": "Modificare date, pressa o turno per visualizzare le curve.",
    "zh": "请更改日期、设备或班次以显示趋势。"
  },
  "OEE global de l’atelier": {
    "en": "Overall workshop OEE",
    "ar": "الفعالية الإجمالية للورشة",
    "it": "OEE globale del reparto",
    "zh": "车间整体OEE"
  },
  "RENDEMENT SYNTHÉTIQUE": {
    "en": "OVERALL EQUIPMENT EFFECTIVENESS",
    "ar": "الفعالية الإجمالية للمعدات",
    "it": "EFFICIENZA COMPLESSIVA",
    "zh": "设备综合效率"
  },
  "Temps théorique des pièces conformes / temps requis. Seuls les jours avec une saisie sont affichés, y compris un dimanche travaillé.": {
    "en": "Theoretical good-part time / required time. Only days with records are shown, including Sundays worked.",
    "ar": "الوقت النظري للقطع المطابقة / الوقت المطلوب. تُعرض أيام السجلات فقط، بما فيها الأحد عند العمل.",
    "it": "Tempo teorico dei conformi / tempo richiesto. Sono mostrati solo i giorni registrati, incluse le domeniche lavorate.",
    "zh": "合格品理论时间 / 计划生产时间。仅显示有记录的日期，包括工作周日。"
  },
  "DLE de l’atelier": {
    "en": "Workshop DLE",
    "ar": "كفاءة العمل في الورشة",
    "it": "DLE del reparto",
    "zh": "车间劳动效率"
  },
  "RENDEMENT MAIN-D’ŒUVRE": {
    "en": "LABOR EFFICIENCY",
    "ar": "كفاءة اليد العاملة",
    "it": "EFFICIENZA DEL LAVORO",
    "zh": "劳动效率"
  },
  "Somme des heures acquises / somme des heures dépensées. Sans heures dépensées, le DLE est non calculable.": {
    "en": "Total earned hours / total labor hours. Without labor hours, DLE is not calculable.",
    "ar": "مجموع الساعات المكتسبة / مجموع ساعات العمل. دون ساعات عمل لا يمكن حساب الكفاءة.",
    "it": "Totale ore maturate / totale ore impiegate. Senza ore impiegate il DLE non è calcolabile.",
    "zh": "标准产出总工时 / 投入总工时。无投入工时则无法计算劳动效率。"
  },
  "OEE par machine": {
    "en": "OEE by machine",
    "ar": "الفعالية حسب الآلة",
    "it": "OEE per macchina",
    "zh": "各设备OEE"
  },
  "COMPARAISON DES PRESSES": {
    "en": "PRESS COMPARISON",
    "ar": "مقارنة المكابس",
    "it": "CONFRONTO PRESSE",
    "zh": "设备比较"
  },
  "Presse du graphique OEE par machine": {
    "en": "Press for the machine OEE chart",
    "ar": "مكبس رسم الفعالية حسب الآلة",
    "it": "Pressa del grafico OEE per macchina",
    "zh": "设备OEE图的设备筛选"
  },
  "Une série par presse renseignée. Le choix de presse dans ce graphique s’applique uniquement à cette comparaison.": {
    "en": "One series per reported press. The press selection in this chart applies only to this comparison.",
    "ar": "سلسلة لكل مكبس مسجل. يطبق اختيار المكبس في هذا الرسم على هذه المقارنة فقط.",
    "it": "Una serie per pressa registrata. La selezione della pressa in questo grafico vale solo per questo confronto.",
    "zh": "每台有记录的设备一条序列。本图中的设备选择仅适用于此比较。"
  },
  "Taux de respect du planning": {
    "en": "Plan completion rate",
    "ar": "نسبة تحقيق الخطة",
    "it": "Tasso di rispetto del piano",
    "zh": "计划达成率"
  },
  "PRODUCTION & ENGAGEMENT": {
    "en": "PRODUCTION & COMMITMENT",
    "ar": "الإنتاج والالتزام",
    "it": "PRODUZIONE E IMPEGNI",
    "zh": "生产与承诺"
  },
  "Réalisé / planifié": {
    "en": "Actual / planned",
    "ar": "الفعلي / المخطط",
    "it": "Realizzato / pianificato",
    "zh": "实际 / 计划"
  },
  "Objectif 100 %": {
    "en": "Target 100%",
    "ar": "الهدف 100٪",
    "it": "Obiettivo 100%",
    "zh": "目标100%"
  },
  "Quantité planifiée totale nulle": {
    "en": "Total planned quantity is zero",
    "ar": "إجمالي الكمية المخططة صفر",
    "it": "Quantità pianificata totale pari a zero",
    "zh": "计划总量为零"
  },
  "Quantités planifiées non renseignées": {
    "en": "Planned quantities not entered",
    "ar": "الكميات المخططة غير مسجلة",
    "it": "Quantità pianificate non inserite",
    "zh": "未填写计划数量"
  },
  "Renseignez une quantité planifiée supérieure à zéro dans la saisie pour calculer ce taux.": {
    "en": "Enter a planned quantity greater than zero to calculate this rate.",
    "ar": "أدخل كمية مخططة أكبر من صفر لحساب هذه النسبة.",
    "it": "Inserire una quantità pianificata superiore a zero per calcolare il tasso.",
    "zh": "请输入大于零的计划数量以计算此比率。"
  },
  "Pièces conformes / quantité planifiée × 100.": {
    "en": "Good parts / planned quantity × 100.",
    "ar": "القطع المطابقة / الكمية المخططة × 100.",
    "it": "Pezzi conformi / quantità pianificata × 100.",
    "zh": "合格品 / 计划数量 × 100。"
  },
  "relevés avec planning sur": {
    "en": "records with a plan out of",
    "ar": "سجلات بخطة من أصل",
    "it": "registrazioni con piano su",
    "zh": "条有计划记录，共"
  },
  "; les relevés sans planning sont exclus des deux quantités. Un plan nul ne permet pas de calculer un taux.": {
    "en": "; records without a plan are excluded from both quantities. A zero plan does not yield a rate.",
    "ar": "؛ تُستبعد السجلات دون خطة من الكميتين. لا يمكن حساب النسبة لخطة صفرية.",
    "it": "; le registrazioni senza piano sono escluse da entrambe le quantità. Un piano nullo non permette il calcolo.",
    "zh": "；无计划记录从两个数量中排除。计划为零时无法计算比率。"
  },
  "COMPRENDRE LES PERTES": {
    "en": "UNDERSTAND LOSSES",
    "ar": "فهم الخسائر",
    "it": "COMPRENDERE LE PERDITE",
    "zh": "了解损失"
  },
  "Pertes de l’OEE ·": {
    "en": "OEE losses ·",
    "ar": "خسائر الفعالية ·",
    "it": "Perdite OEE ·",
    "zh": "OEE损失 ·"
  },
  "Répartition des pertes de l’OEE : {0} minutes": {
    "en": "OEE loss breakdown: {0} minutes",
    "ar": "توزيع خسائر الفعالية: {0} دقيقة",
    "it": "Ripartizione perdite OEE: {0} minuti",
    "zh": "OEE损失分布：{0}分钟"
  },
  "de pertes": {
    "en": "of losses",
    "ar": "من الخسائر",
    "it": "di perdite",
    "zh": "损失"
  },
  "Aucune perte calculée": {
    "en": "No calculated losses",
    "ar": "لا توجد خسائر محسوبة",
    "it": "Nessuna perdita calcolata",
    "zh": "无计算损失"
  },
  "Aucune durée d’arrêt, perte de cadence ou durée théorique de rebut sur ce périmètre.": {
    "en": "No stops, speed losses or theoretical reject time in this scope.",
    "ar": "هذا النطاق خالٍ من التوقفات وخسائر السرعة والوقت النظري للمرفوضات.",
    "it": "Nessun fermo, perdita di velocità o tempo teorico di scarto nel perimetro.",
    "zh": "此范围内无停机、速度损失或废品理论时间。"
  },
  "Parts des pertes en minutes, hors pauses planifiées. Cadence : temps machine moins temps théorique de toutes les pièces ; rebuts : quantité rebutée × cycle théorique.": {
    "en": "Loss shares in minutes, excluding planned breaks. Speed: machine time minus theoretical time for all parts; rejects: rejected quantity × theoretical cycle.",
    "ar": "حصص الخسائر بالدقائق دون الاستراحات المخططة. السرعة: وقت الآلة ناقص الوقت النظري لكل القطع؛ المرفوضات: الكمية المرفوضة × الدورة النظرية.",
    "it": "Quote delle perdite in minuti, escluse le pause pianificate. Velocità: tempo macchina meno tempo teorico di tutti i pezzi; scarti: quantità scartata × ciclo teorico.",
    "zh": "损失占比按分钟计算，不含计划休息。速度：设备时间减去全部产品理论时间；废品：废品数量×理论周期。"
  },
  "Les performances supérieures à 100 % représentent": {
    "en": "Performance above 100% represents",
    "ar": "الأداء فوق 100٪ يمثل",
    "it": "Le prestazioni oltre il 100% rappresentano",
    "zh": "超过100%的性能代表"
  },
  "min de gain théorique, affichées séparément et non soustraites du camembert.": {
    "en": "min of theoretical gain, shown separately and not subtracted from the pie chart.",
    "ar": "دقيقة من الكسب النظري، تُعرض منفصلة ولا تُطرح من المخطط الدائري.",
    "it": "min di guadagno teorico, mostrati separatamente e non sottratti dal grafico a torta.",
    "zh": "分钟理论增益，单独显示，不从饼图中扣除。"
  },
  "Voir les valeurs par jour": {
    "en": "View daily values",
    "ar": "عرض القيم اليومية",
    "it": "Vedi valori giornalieri",
    "zh": "查看每日数值"
  },
  "Indicateurs quotidiens ·": {
    "en": "Daily indicators ·",
    "ar": "المؤشرات اليومية ·",
    "it": "Indicatori giornalieri ·",
    "zh": "每日指标 ·"
  },
  "OEE global": {
    "en": "Overall OEE",
    "ar": "الفعالية الإجمالية",
    "it": "OEE globale",
    "zh": "整体OEE"
  },
  "Cette presse possède déjà un journal sur ce créneau ({0}, {1}). Corrigez le début ou la durée du relevé : deux productions ne peuvent pas se chevaucher.": {
    "en": "This press already has a log in this time slot ({0}, {1}). Correct the start or duration: two productions cannot overlap.",
    "ar": "لهذا المكبس سجل في هذه الفترة ({0}، {1}). صحح البداية أو المدة: لا يمكن أن يتداخل إنتاجان.",
    "it": "La pressa ha già un registro in questo intervallo ({0}, {1}). Correggere inizio o durata: due produzioni non possono sovrapporsi.",
    "zh": "此设备在该时段已有日志（{0}，{1}）。请更正开始时间或时长，两次生产不能重叠。"
  },
  "A travaillé": {
    "en": "Worked",
    "ar": "تم التشغيل",
    "it": "Ha lavorato",
    "zh": "已运行"
  },
  "Arrêt déclaré": {
    "en": "Reported stop",
    "ar": "توقف مصرح به",
    "it": "Fermo dichiarato",
    "zh": "申报停机"
  },
  "Non renseignée": {
    "en": "Not reported",
    "ar": "غير مسجلة",
    "it": "Non registrata",
    "zh": "未申报"
  },
  "Horaires qui se chevauchent": {
    "en": "Overlapping schedules",
    "ar": "أوقات متداخلة",
    "it": "Orari sovrapposti",
    "zh": "时间重叠"
  },
  "Corrigez les journaux de cette presse avant de lire sa chronologie. Les totaux restent ceux des relevés.": {
    "en": "Correct the press logs before reading its timeline. Totals still reflect the recorded entries.",
    "ar": "صحح سجلات المكبس قبل قراءة تسلسله الزمني. تبقى الإجماليات كما في السجلات.",
    "it": "Correggere i registri della pressa prima di leggere la cronologia. I totali restano quelli registrati.",
    "zh": "查看时间线前请更正设备日志，总计仍以记录为准。"
  },
  "de marche déclarée · horaires à compléter": {
    "en": "reported running time · enter times",
    "ar": "من التشغيل المصرح به · أكمل الأوقات",
    "it": "di marcia dichiarata · completare gli orari",
    "zh": "申报运行 · 请补全时间"
  },
  "Les totaux Excel sont disponibles. Renseignez les débuts et fins des pauses pour tracer leurs positions réelles.": {
    "en": "Excel totals are available. Enter the start and end of breaks to show their actual positions.",
    "ar": "إجماليات Excel متاحة. أدخل بداية ونهاية الاستراحات لعرض مواقعها الفعلية.",
    "it": "I totali Excel sono disponibili. Inserire inizio e fine delle pause per mostrarne le posizioni reali.",
    "zh": "Excel总量可用。请输入休息的起止时间以显示实际位置。"
  },
  "Chronologie défilante de la presse": {
    "en": "Scrollable press timeline",
    "ar": "تسلسل زمني قابل للتمرير",
    "it": "Cronologia scorrevole della pressa",
    "zh": "可滚动设备时间线"
  },
  "Courbe marche et arrêt de {0}": {
    "en": "Running and stop chart for {0}",
    "ar": "منحنى التشغيل والتوقف للمكبس {0}",
    "it": "Curva di marcia e fermo di {0}",
    "zh": "{0}运行与停机曲线"
  },
  "Arrêt / pause": {
    "en": "Stop / break",
    "ar": "توقف / استراحة",
    "it": "Fermo / pausa",
    "zh": "停机 / 休息"
  },
  "Horaire non renseigné": {
    "en": "Time not entered",
    "ar": "الوقت غير مسجل",
    "it": "Orario non inserito",
    "zh": "未填写时间"
  },
  "Sélectionnez un creux pour voir la cause.": {
    "en": "Select a dip to see its cause.",
    "ar": "اختر انخفاضاً لعرض سببه.",
    "it": "Selezionare un calo per visualizzarne la causa.",
    "zh": "选择低谷以查看原因。"
  },
  "Analyse": {
    "en": "Analysis",
    "ar": "تحليل",
    "it": "Analisi",
    "zh": "分析"
  },
  "CHRONOLOGIE DE LA PRESSE": {
    "en": "PRESS TIMELINE",
    "ar": "تسلسل المكبس الزمني",
    "it": "CRONOLOGIA DELLA PRESSA",
    "zh": "设备时间线"
  },
  "Marche": {
    "en": "Running",
    "ar": "التشغيل",
    "it": "Marcia",
    "zh": "运行"
  },
  "pcs": {
    "en": "pcs",
    "ar": "قطعة",
    "it": "pz",
    "zh": "件"
  },
  "{0} pièces · {1} relevé{2}": {
    "en": "{0} parts · {1} record(s)",
    "ar": "{0} قطعة · {1} سجل",
    "it": "{0} pezzi · {1} registrazioni",
    "zh": "{0}件 · {1}条记录"
  },
  "Production non déclarée": {
    "en": "Production not reported",
    "ar": "الإنتاج غير مصرح به",
    "it": "Produzione non dichiarata",
    "zh": "未申报生产"
  },
  "Saisir ce poste": {
    "en": "Enter this shift",
    "ar": "إدخال هذه الوردية",
    "it": "Inserisci questo turno",
    "zh": "录入此班次"
  },
  "Modifier le journal": {
    "en": "Edit log",
    "ar": "تعديل السجل",
    "it": "Modifica registro",
    "zh": "编辑日志"
  },
  "Pauses & causes d’arrêt": {
    "en": "Breaks & stop causes",
    "ar": "الاستراحات وأسباب التوقف",
    "it": "Pause e cause dei fermi",
    "zh": "休息与停机原因"
  },
  "Voir la liste": {
    "en": "Show list",
    "ar": "عرض القائمة",
    "it": "Mostra elenco",
    "zh": "查看列表"
  },
  "Aucun arrêt déclaré dans les journaux.": {
    "en": "No stops reported in the logs.",
    "ar": "لم تُسجّل توقفات في السجلات.",
    "it": "Nessun fermo dichiarato nei registri.",
    "zh": "日志中未申报停机。"
  },
  "Aucune durée d’arrêt déclarée. Horaires incomplets.": {
    "en": "No stop durations reported. Times are incomplete.",
    "ar": "لم تُسجّل مدد توقف. الأوقات غير مكتملة.",
    "it": "Nessuna durata di fermo dichiarata. Orari incompleti.",
    "zh": "未申报停机时长，时间信息不完整。"
  },
  "· total de catégorie": {
    "en": "· category total",
    "ar": "· إجمالي الفئة",
    "it": "· totale categoria",
    "zh": "· 类别总计"
  },
  "Horaires inconnus": {
    "en": "Unknown times",
    "ar": "أوقات غير معروفة",
    "it": "Orari sconosciuti",
    "zh": "时间未知"
  },
  "Filtres du bilan journalier": {
    "en": "Daily review filters",
    "ar": "مرشحات التقرير اليومي",
    "it": "Filtri del bilancio giornaliero",
    "zh": "日报筛选"
  },
  "Jour précédent": {
    "en": "Previous day",
    "ar": "اليوم السابق",
    "it": "Giorno precedente",
    "zh": "前一天"
  },
  "Date analysée": {
    "en": "Review date",
    "ar": "تاريخ التحليل",
    "it": "Data analizzata",
    "zh": "分析日期"
  },
  "Date du bilan journalier": {
    "en": "Daily review date",
    "ar": "تاريخ التقرير اليومي",
    "it": "Data del bilancio giornaliero",
    "zh": "日报日期"
  },
  "Jour suivant": {
    "en": "Next day",
    "ar": "اليوم التالي",
    "it": "Giorno successivo",
    "zh": "后一天"
  },
  "J−1": {
    "en": "D−1",
    "ar": "اليوم السابق",
    "it": "G−1",
    "zh": "前一天"
  },
  "Presse du bilan journalier": {
    "en": "Daily review press",
    "ar": "مكبس التقرير اليومي",
    "it": "Pressa del bilancio giornaliero",
    "zh": "日报设备"
  },
  "Poste du bilan journalier": {
    "en": "Daily review shift",
    "ar": "وردية التقرير اليومي",
    "it": "Turno del bilancio giornaliero",
    "zh": "日报班次"
  },
  "Actualiser le bilan": {
    "en": "Refresh review",
    "ar": "تحديث التقرير",
    "it": "Aggiorna bilancio",
    "zh": "刷新日报"
  },
  "J−1 / LA VEILLE EN UN REGARD": {
    "en": "PREVIOUS DAY / AT A GLANCE",
    "ar": "اليوم السابق / نظرة سريعة",
    "it": "GIORNO PRECEDENTE / IN SINTESI",
    "zh": "前一天 / 概览"
  },
  "BILAN JOURNALIER / ATELIER INJECTION": {
    "en": "DAILY REVIEW / INJECTION WORKSHOP",
    "ar": "التقرير اليومي / ورشة الحقن",
    "it": "BILANCIO GIORNALIERO / REPARTO INIEZIONE",
    "zh": "日报 / 注塑车间"
  },
  "{0} presse{1} travaillé. {2} poste{3} avec de la marche déclarée.": {
    "en": "{0} press(es) worked. {2} shift(s) with reported running time.",
    "ar": "تم تشغيل {0} مكبس. {2} وردية بتشغيل مصرح به.",
    "it": "{0} presse hanno lavorato. {2} turni con marcia dichiarata.",
    "zh": "{0}台设备已运行，{2}个班次有申报运行时间。"
  },
  "Aucune marche déclarée pour ce périmètre.": {
    "en": "No running time reported in this scope.",
    "ar": "هذا النطاق خالٍ من التشغيل المصرح به.",
    "it": "Nessuna marcia dichiarata nel perimetro.",
    "zh": "此范围内未申报运行时间。"
  },
  "Les relevés de cette journée restent à renseigner.": {
    "en": "This day’s records still need to be entered.",
    "ar": "لا تزال سجلات هذا اليوم بحاجة إلى إدخال.",
    "it": "Le registrazioni di questa giornata devono ancora essere inserite.",
    "zh": "此日期的记录尚待填写。"
  },
  "TEMPS MACHINE CUMULÉ": {
    "en": "CUMULATIVE MACHINE TIME",
    "ar": "وقت الآلة التراكمي",
    "it": "TEMPO MACCHINA CUMULATO",
    "zh": "累计设备时间"
  },
  "presses renseignées ·": {
    "en": "presses reported ·",
    "ar": "مكابس مسجلة ·",
    "it": "presse registrate ·",
    "zh": "台设备有记录 ·"
  },
  "relevés": {
    "en": "records",
    "ar": "سجلات",
    "it": "registrazioni",
    "zh": "条记录"
  },
  "Presses ayant travaillé": {
    "en": "Presses that worked",
    "ar": "المكابس التي عملت",
    "it": "Presse che hanno lavorato",
    "zh": "已运行设备"
  },
  "Arrêts, pauses incluses": {
    "en": "Stops including breaks",
    "ar": "التوقفات مع الاستراحات",
    "it": "Fermi, pause incluse",
    "zh": "停机（含休息）"
  },
  "Pièces conformes": {
    "en": "Good parts",
    "ar": "القطع المطابقة",
    "it": "Pezzi conformi",
    "zh": "合格品"
  },
  "Journaux horaires": {
    "en": "Timed logs",
    "ar": "السجلات المؤقتة",
    "it": "Registri orari",
    "zh": "定时日志"
  },
  "La date est celle du début du poste. Une nuit commencée le": {
    "en": "The date is the shift start date. A night shift starting on",
    "ar": "التاريخ هو تاريخ بداية الوردية. الوردية الليلية التي تبدأ في",
    "it": "La data è quella di inizio turno. Una notte iniziata il",
    "zh": "日期为班次开始日期。夜班开始于"
  },
  "reste dans ce bilan après minuit. Les heures sont celles de l’atelier, saisies dans le journal.": {
    "en": "stays in this review after midnight. Times are the workshop times entered in the log.",
    "ar": "تبقى في هذا التقرير بعد منتصف الليل. الأوقات هي أوقات الورشة المدخلة في السجل.",
    "it": "resta in questo bilancio dopo mezzanotte. Gli orari sono quelli del reparto inseriti nel registro.",
    "zh": "，午夜后仍归入此日报。时间为日志中填写的车间时间。"
  },
  "QUI A TRAVAILLÉ, ET COMBIEN ?": {
    "en": "WHICH PRESSES WORKED, AND HOW MUCH?",
    "ar": "أي المكابس عملت وكم أنتجت؟",
    "it": "QUALI PRESSE HANNO LAVORATO, E QUANTO?",
    "zh": "哪些设备运行，产出多少？"
  },
  "Les presses, poste par poste.": {
    "en": "Presses, shift by shift.",
    "ar": "المكابس، وردية بوردية.",
    "it": "Le presse, turno per turno.",
    "zh": "逐班查看设备。"
  },
  "Exporter": {
    "en": "Export",
    "ar": "تصدير",
    "it": "Esporta",
    "zh": "导出"
  },
  "Total marche": {
    "en": "Total running time",
    "ar": "إجمالي التشغيل",
    "it": "Marcia totale",
    "zh": "总运行时间"
  },
  "Situation": {
    "en": "Situation",
    "ar": "الوضع",
    "it": "Situazione",
    "zh": "情况"
  },
  "Archivée": {
    "en": "Archived",
    "ar": "مؤرشفة",
    "it": "Archiviata",
    "zh": "已归档"
  },
  "Non renseigné": {
    "en": "Not entered",
    "ar": "غير مسجل",
    "it": "Non inserito",
    "zh": "未填写"
  },
  "LES ARRÊTS DANS LE TEMPS": {
    "en": "STOPS OVER TIME",
    "ar": "التوقفات عبر الزمن",
    "it": "I FERMI NEL TEMPO",
    "zh": "停机时间分布"
  },
  "Une presse. Une chronologie.": {
    "en": "One press. One timeline.",
    "ar": "مكبس واحد. تسلسل زمني واحد.",
    "it": "Una pressa. Una cronologia.",
    "zh": "一台设备，一条时间线。"
  },
  "presses avec relevés": {
    "en": "presses with records",
    "ar": "مكابس لها سجلات",
    "it": "presse con registrazioni",
    "zh": "台设备有记录"
  },
  "Aucun relevé pour le": {
    "en": "No records for",
    "ar": "لا توجد سجلات ليوم",
    "it": "Nessuna registrazione per il",
    "zh": "无记录，日期为"
  },
  "La date sélectionnée reste inchangée, même si la veille n’a pas de données.": {
    "en": "The selected date stays unchanged, even if yesterday has no data.",
    "ar": "يبقى التاريخ المحدد دون تغيير، حتى لو لم تتوفر بيانات للأمس.",
    "it": "La data selezionata resta invariata, anche se ieri non ci sono dati.",
    "zh": "即使昨日无数据，所选日期也保持不变。"
  },
  "Matin": {
    "en": "Morning",
    "ar": "الصباح",
    "it": "Mattina",
    "zh": "早班"
  },
  "Saisir cette journée": {
    "en": "Enter this day",
    "ar": "إدخال هذا اليوم",
    "it": "Inserisci questa giornata",
    "zh": "录入此日期"
  },
  "Dernière journée renseignée ·": {
    "en": "Latest reported day ·",
    "ar": "آخر يوم مسجل ·",
    "it": "Ultimo giorno registrato ·",
    "zh": "最近记录日期 ·"
  },
  "Démarrage / arrêt": {
    "en": "Startup / stop",
    "ar": "بدء التشغيل / التوقف",
    "it": "Avvio / arresto",
    "zh": "启动 / 停机"
  },
  "Du temps requis": {
    "en": "Of required time",
    "ar": "من الوقت المطلوب",
    "it": "Del tempo richiesto",
    "zh": "占计划生产时间"
  },
  "À la cadence théorique": {
    "en": "At theoretical speed",
    "ar": "بالسرعة النظرية",
    "it": "Alla velocità teorica",
    "zh": "按理论速度"
  },
  "OEE GLOBAL": {
    "en": "OVERALL OEE",
    "ar": "الفعالية الإجمالية",
    "it": "OEE GLOBALE",
    "zh": "整体OEE"
  },
  "ATELIER": {
    "en": "WORKSHOP",
    "ar": "الورشة",
    "it": "REPARTO",
    "zh": "车间"
  },
  "Sans production": {
    "en": "No production",
    "ar": "لا يوجد إنتاج",
    "it": "Senza produzione",
    "zh": "无生产"
  },
  "Temps machine": {
    "en": "Machine time",
    "ar": "وقت الآلة",
    "it": "Tempo macchina",
    "zh": "设备时间"
  },
  "Rendement main-d’œuvre": {
    "en": "Labor efficiency",
    "ar": "كفاءة اليد العاملة",
    "it": "Efficienza del lavoro",
    "zh": "劳动效率"
  },
  "presses renseignées /": {
    "en": "presses reported /",
    "ar": "مكابس مسجلة /",
    "it": "presse registrate /",
    "zh": "台设备有记录 /"
  },
  "PRENDRE DU RECUL": {
    "en": "TAKE A STEP BACK",
    "ar": "رؤية أوسع",
    "it": "UNO SGUARDO D’INSIEME",
    "zh": "回顾趋势"
  },
  "Les tendances de l’atelier.": {
    "en": "Workshop trends.",
    "ar": "اتجاهات الورشة.",
    "it": "Le tendenze del reparto.",
    "zh": "车间趋势。"
  },
  "Synthèse de la période": {
    "en": "Period summary",
    "ar": "ملخص الفترة",
    "it": "Sintesi del periodo",
    "zh": "期间汇总"
  },
  "Saisir la production": {
    "en": "Enter production",
    "ar": "إدخال الإنتاج",
    "it": "Inserisci produzione",
    "zh": "录入生产"
  },
  "ÉVOLUTION DE L’ATELIER": {
    "en": "WORKSHOP TREND",
    "ar": "تطور الورشة",
    "it": "ANDAMENTO DEL REPARTO",
    "zh": "车间趋势"
  },
  "La performance au fil des jours": {
    "en": "Performance over time",
    "ar": "الأداء عبر الأيام",
    "it": "Le prestazioni nel tempo",
    "zh": "绩效随时间变化"
  },
  "Indicateur du graphique": {
    "en": "Chart indicator",
    "ar": "مؤشر الرسم",
    "it": "Indicatore del grafico",
    "zh": "图表指标"
  },
  "en %": {
    "en": "in %",
    "ar": "بالنسبة المئوية",
    "it": "in %",
    "zh": "百分比"
  },
  "Calcul pondéré sur les relevés de la période.": {
    "en": "Weighted calculation over the period’s records.",
    "ar": "حساب مرجح لسجلات الفترة.",
    "it": "Calcolo ponderato sulle registrazioni del periodo.",
    "zh": "按期间记录加权计算。"
  },
  "jours renseignés": {
    "en": "reported days",
    "ar": "أيام مسجلة",
    "it": "giorni registrati",
    "zh": "个记录日"
  },
  "LES LEVIERS D’ACTION": {
    "en": "IMPROVEMENT LEVERS",
    "ar": "فرص التحسين",
    "it": "LEVE DI MIGLIORAMENTO",
    "zh": "改进机会"
  },
  "Répartition des arrêts": {
    "en": "Stop breakdown",
    "ar": "توزيع التوقفات",
    "it": "Ripartizione dei fermi",
    "zh": "停机分布"
  },
  "d’arrêts hors arrêts planifiés": {
    "en": "of stops excluding planned stops",
    "ar": "من التوقفات دون المخططة",
    "it": "di fermi esclusi quelli pianificati",
    "zh": "停机（不含计划停机）"
  },
  "Arrêts planifiés": {
    "en": "Planned stops",
    "ar": "التوقفات المخططة",
    "it": "Fermi pianificati",
    "zh": "计划停机"
  },
  "VUE PAR ÉQUIPEMENT": {
    "en": "BY EQUIPMENT",
    "ar": "حسب المعدات",
    "it": "PER ATTREZZATURA",
    "zh": "按设备"
  },
  "Performance des presses": {
    "en": "Press performance",
    "ar": "أداء المكابس",
    "it": "Prestazioni delle presse",
    "zh": "设备绩效"
  },
  "Production conforme": {
    "en": "Good production",
    "ar": "الإنتاج المطابق",
    "it": "Produzione conforme",
    "zh": "合格产量"
  },
  "Les presses sans relevé dans le périmètre ne sont pas classées.": {
    "en": "Presses without records in this scope are not ranked.",
    "ar": "لا تُرتب المكابس دون سجلات في هذا النطاق.",
    "it": "Le presse senza registrazioni nel perimetro non sono classificate.",
    "zh": "此范围内无记录的设备不参与排名。"
  },
  "RYTHME DE PRODUCTION": {
    "en": "PRODUCTION RHYTHM",
    "ar": "إيقاع الإنتاج",
    "it": "RITMO DI PRODUZIONE",
    "zh": "生产节奏"
  },
  "Comparaison des postes": {
    "en": "Shift comparison",
    "ar": "مقارنة الورديات",
    "it": "Confronto turni",
    "zh": "班次比较"
  },
  "relevés à examiner": {
    "en": "records to review",
    "ar": "سجلات للمراجعة",
    "it": "registrazioni da esaminare",
    "zh": "条待检查记录"
  },
  "La performance dépasse 100 %. Vérifiez les cycles théoriques et les quantités. Les valeurs originales sont conservées.": {
    "en": "Performance exceeds 100%. Check theoretical cycles and quantities. Original values are retained.",
    "ar": "يتجاوز الأداء 100٪. تحقق من الدورات النظرية والكميات. تُحفظ القيم الأصلية.",
    "it": "La prestazione supera il 100%. Verificare cicli teorici e quantità. I valori originali sono conservati.",
    "zh": "性能超过100%。请检查理论周期和数量。原始值予以保留。"
  },
  "QUALITÉ DES DONNÉES": {
    "en": "DATA QUALITY",
    "ar": "جودة البيانات",
    "it": "QUALITÀ DEI DATI",
    "zh": "数据质量"
  },
  "La sauvegarde locale est illisible. Conservez-la avant toute réinitialisation.": {
    "en": "The local backup cannot be read. Keep a copy before resetting.",
    "ar": "تعذر قراءة النسخة المحلية. احتفظ بها قبل إعادة التهيئة.",
    "it": "Il backup locale è illeggibile. Conservarlo prima di ripristinare.",
    "zh": "本地备份无法读取。重置前请保留副本。"
  },
  "Exécutez supabase/05_planning_public_access.sql dans SQL Editor pour ouvrir cet atelier.": {
    "en": "Run supabase/05_planning_public_access.sql in SQL Editor to open this workshop.",
    "ar": "نفّذ supabase/05_planning_public_access.sql في SQL Editor لفتح هذه الورشة.",
    "it": "Eseguire supabase/05_planning_public_access.sql in SQL Editor per aprire il reparto.",
    "zh": "请在SQL Editor中执行supabase/05_planning_public_access.sql以开放此车间。"
  },
  "La base Supabase est injoignable. Vérifiez l’adresse du projet et son état dans Supabase. Aucune connexion utilisateur n’est demandée. Vos brouillons sont conservés sur cet appareil.": {
    "en": "Supabase is unreachable. Check the project address and status. No sign-in is required. Drafts remain on this device.",
    "ar": "تعذر الوصول إلى Supabase. تحقق من عنوان المشروع وحالته. لا يلزم تسجيل الدخول. تبقى المسودات على هذا الجهاز.",
    "it": "Supabase non è raggiungibile. Verificare indirizzo e stato del progetto. Non serve accedere. Le bozze restano sul dispositivo.",
    "zh": "无法连接Supabase。请检查项目地址和状态。无需登录，草稿保留在此设备上。"
  },
  "Internet est nécessaire pour charger cet atelier une première fois. Vos brouillons sont conservés sur cet appareil.": {
    "en": "Internet is required to load the workshop for the first time. Drafts remain on this device.",
    "ar": "يلزم الإنترنت لتحميل الورشة لأول مرة. تبقى المسودات على هذا الجهاز.",
    "it": "Serve Internet per il primo caricamento. Le bozze restano sul dispositivo.",
    "zh": "首次加载车间需要联网。草稿保留在此设备上。"
  },
  "Base à mettre à jour : exécutez supabase/05_planning_public_access.sql dans SQL Editor, puis actualisez.": {
    "en": "Database update required: run supabase/05_planning_public_access.sql in SQL Editor, then refresh.",
    "ar": "يلزم تحديث القاعدة: نفّذ supabase/05_planning_public_access.sql في SQL Editor ثم حدّث.",
    "it": "Aggiornare il database: eseguire supabase/05_planning_public_access.sql in SQL Editor, poi aggiornare.",
    "zh": "数据库需更新：在SQL Editor执行supabase/05_planning_public_access.sql后刷新。"
  },
  "Hors connexion : votre brouillon est conservé sur cet appareil. Reconnectez-vous puis enregistrez le relevé.": {
    "en": "Offline: your draft remains on this device. Reconnect, then save the record.",
    "ar": "دون اتصال: تبقى مسودتك على الجهاز. أعد الاتصال ثم احفظ السجل.",
    "it": "Offline: la bozza resta sul dispositivo. Riconnettersi e salvare.",
    "zh": "当前离线：草稿保留在此设备上。请重新联网后保存记录。"
  },
  "Le journal nécessite la mise à jour Supabase : exécutez supabase/03_stop_journal.sql dans SQL Editor, puis réessayez. Votre saisie est conservée à l’écran.": {
    "en": "The log requires a Supabase update: run supabase/03_stop_journal.sql in SQL Editor, then retry. Your entry stays on screen.",
    "ar": "يتطلب السجل تحديث Supabase: نفّذ supabase/03_stop_journal.sql في SQL Editor ثم أعد المحاولة. تبقى بياناتك على الشاشة.",
    "it": "Il registro richiede un aggiornamento Supabase: eseguire supabase/03_stop_journal.sql in SQL Editor e riprovare. L’inserimento resta a schermo.",
    "zh": "日志需要更新Supabase：在SQL Editor执行supabase/03_stop_journal.sql后重试。当前输入保留在屏幕上。"
  },
  "Un relevé existe déjà pour cette date, ce poste, cette presse et cet article. Modifiez-le depuis l’historique.": {
    "en": "A record already exists for this date, shift, press and item. Edit it from history.",
    "ar": "يوجد سجل لهذا التاريخ والوردية والمكبس والصنف. عدّله من السجل التاريخي.",
    "it": "Esiste già una registrazione per data, turno, pressa e articolo. Modificarla dallo storico.",
    "zh": "此日期、班次、设备和产品已有记录。请从历史记录编辑。"
  },
  "Exécutez supabase/05_planning_public_access.sql dans SQL Editor. Le brouillon et sa quantité planifiée sont conservés.": {
    "en": "Run supabase/05_planning_public_access.sql in SQL Editor. The draft and its planned quantity are retained.",
    "ar": "نفّذ supabase/05_planning_public_access.sql في SQL Editor. تُحفظ المسودة وكميتها المخططة.",
    "it": "Eseguire supabase/05_planning_public_access.sql in SQL Editor. La bozza e la quantità pianificata sono conservate.",
    "zh": "请在SQL Editor执行supabase/05_planning_public_access.sql。草稿及计划数量予以保留。"
  },
  "Ce relevé a été modifié par un autre utilisateur. Actualisez avant de réessayer.": {
    "en": "Another user changed this record. Refresh before trying again.",
    "ar": "عدّل مستخدم آخر هذا السجل. حدّث قبل المحاولة مجدداً.",
    "it": "Un altro utente ha modificato la registrazione. Aggiornare prima di riprovare.",
    "zh": "其他用户已修改此记录。请刷新后重试。"
  },
  "Ce relevé existe déjà. Modifiez-le depuis l’historique.": {
    "en": "This record already exists. Edit it from history.",
    "ar": "هذا السجل موجود بالفعل. عدّله من السجل التاريخي.",
    "it": "La registrazione esiste già. Modificarla dallo storico.",
    "zh": "记录已存在，请从历史记录编辑。"
  },
  "Ce relevé a changé dans un autre onglet. Actualisez la page.": {
    "en": "This record changed in another tab. Refresh the page.",
    "ar": "تغيّر هذا السجل في تبويب آخر. حدّث الصفحة.",
    "it": "La registrazione è cambiata in un’altra scheda. Aggiornare la pagina.",
    "zh": "此记录已在其他标签页更改，请刷新页面。"
  },
  "Reconnectez-vous pour enregistrer cette référence dans la base partagée.": {
    "en": "Reconnect to save this reference in the shared database.",
    "ar": "أعد الاتصال لحفظ هذا المرجع في القاعدة المشتركة.",
    "it": "Riconnettersi per salvare il riferimento nel database condiviso.",
    "zh": "请重新联网以将此资料保存到共享数据库。"
  },
  "Cette référence existe déjà.": {
    "en": "This reference already exists.",
    "ar": "هذا المرجع موجود بالفعل.",
    "it": "Il riferimento esiste già.",
    "zh": "此资料已存在。"
  },
  "Le fichier n’a pas pu être préparé pour Android.": {
    "en": "The file could not be prepared for Android.",
    "ar": "تعذر تجهيز الملف لأندرويد.",
    "it": "Impossibile preparare il file per Android.",
    "zh": "无法为Android准备文件。"
  },
  "Nuit": {
    "en": "Night",
    "ar": "الليل",
    "it": "Notte",
    "zh": "夜班"
  },
  "La quantité planifiée doit être un entier positif ou nul, au maximum 2 147 483 647.": {
    "en": "Planned quantity must be a non-negative integer, up to 2,147,483,647.",
    "ar": "يجب أن تكون الكمية المخططة عدداً صحيحاً غير سالب حتى 2,147,483,647.",
    "it": "La quantità pianificata deve essere un intero non negativo, massimo 2.147.483.647.",
    "zh": "计划数量必须为非负整数，最大2,147,483,647。"
  },
  "Choisissez une date valide.": {
    "en": "Choose a valid date.",
    "ar": "اختر تاريخاً صحيحاً.",
    "it": "Scegliere una data valida.",
    "zh": "请选择有效日期。"
  },
  "Choisissez un poste.": {
    "en": "Choose a shift.",
    "ar": "اختر وردية.",
    "it": "Scegliere un turno.",
    "zh": "请选择班次。"
  },
  "Choisissez une presse et un article.": {
    "en": "Choose a press and an item.",
    "ar": "اختر مكبساً وصنفاً.",
    "it": "Scegliere pressa e articolo.",
    "zh": "请选择设备和产品。"
  },
  "Les valeurs doivent être des nombres positifs ou nuls.": {
    "en": "Values must be non-negative numbers.",
    "ar": "يجب أن تكون القيم أعداداً غير سالبة.",
    "it": "I valori devono essere numeri non negativi.",
    "zh": "数值必须为非负数。"
  },
  "Les quantités doivent être entières.": {
    "en": "Quantities must be integers.",
    "ar": "يجب أن تكون الكميات أعداداً صحيحة.",
    "it": "Le quantità devono essere intere.",
    "zh": "数量必须为整数。"
  },
  "Le temps d’ouverture doit être compris entre 1 et 1 440 minutes.": {
    "en": "Opening time must be between 1 and 1,440 minutes.",
    "ar": "يجب أن يكون وقت الفتح بين 1 و1440 دقيقة.",
    "it": "Il tempo di apertura deve essere tra 1 e 1.440 minuti.",
    "zh": "开机时间必须在1至1440分钟之间。"
  },
  "Le total des arrêts dépasse le temps d’ouverture.": {
    "en": "Total stops exceed opening time.",
    "ar": "يتجاوز إجمالي التوقفات وقت الفتح.",
    "it": "Il totale dei fermi supera l’apertura.",
    "zh": "总停机时长超过开机时间。"
  },
  "Le cycle et le temps standard doivent être supérieurs à zéro.": {
    "en": "Cycle and standard time must be greater than zero.",
    "ar": "يجب أن تتجاوز الدورة والوقت المعياري الصفر.",
    "it": "Ciclo e tempo standard devono essere maggiori di zero.",
    "zh": "周期和标准工时必须大于零。"
  },
  "Une production nécessite un temps machine supérieur à zéro.": {
    "en": "Production requires positive machine running time.",
    "ar": "يتطلب الإنتاج وقت تشغيل آلة أكبر من صفر.",
    "it": "La produzione richiede un tempo macchina maggiore di zero.",
    "zh": "生产需要大于零的设备运行时间。"
  },
  "Brouillons sur cet appareil (": {
    "en": "Drafts on this device (",
    "ar": "المسودات على هذا الجهاز (",
    "it": "Bozze su questo dispositivo (",
    "zh": "此设备上的草稿（"
  },
  "Ces saisies ne sont pas encore enregistrées dans l’atelier.": {
    "en": "These entries have not been saved in the workshop yet.",
    "ar": "لم تُحفظ هذه الإدخالات في الورشة بعد.",
    "it": "Questi inserimenti non sono ancora salvati nel reparto.",
    "zh": "这些输入尚未保存到车间。"
  },
  "Reprendre ·": {
    "en": "Resume ·",
    "ar": "استئناف ·",
    "it": "Riprendi ·",
    "zh": "继续 ·"
  },
  "Le stockage de cet appareil est indisponible ou plein. Gardez cette page ouverte et enregistrez votre saisie.": {
    "en": "Device storage is unavailable or full. Keep this page open and save your entry.",
    "ar": "تخزين الجهاز غير متاح أو ممتلئ. أبقِ الصفحة مفتوحة واحفظ إدخالك.",
    "it": "La memoria è piena o non disponibile. Tenere aperta la pagina e salvare.",
    "zh": "设备存储不可用或已满。请保持页面打开并保存输入。"
  },
  "Enregistrez le relevé avant la mise à jour : le brouillon n’a pas pu être conservé.": {
    "en": "Save the record before updating: the draft could not be stored.",
    "ar": "احفظ السجل قبل التحديث: تعذر حفظ المسودة.",
    "it": "Salvare prima dell’aggiornamento: impossibile conservare la bozza.",
    "zh": "更新前请保存记录：草稿未能存储。"
  },
  "Ce relevé existe déjà. Ouvrez-le dans l’historique pour le modifier.": {
    "en": "This record already exists. Open it from history to edit.",
    "ar": "هذا السجل موجود. افتحه من السجل التاريخي لتعديله.",
    "it": "La registrazione esiste già. Aprirla dallo storico per modificarla.",
    "zh": "此记录已存在，请从历史记录打开编辑。"
  },
  "01 / CONTEXTE": {
    "en": "01 / CONTEXT",
    "ar": "01 / السياق",
    "it": "01 / CONTESTO",
    "zh": "01 / 基本信息"
  },
  "Relevé du": {
    "en": "Record for",
    "ar": "سجل يوم",
    "it": "Registrazione del",
    "zh": "记录日期"
  },
  "Un nouveau relevé": {
    "en": "A new record",
    "ar": "سجل جديد",
    "it": "Una nuova registrazione",
    "zh": "新增记录"
  },
  "Saisie manuelle": {
    "en": "Manual entry",
    "ar": "إدخال يدوي",
    "it": "Inserimento manuale",
    "zh": "手动录入"
  },
  "Date de production": {
    "en": "Production date",
    "ar": "تاريخ الإنتاج",
    "it": "Data di produzione",
    "zh": "生产日期"
  },
  "Poste": {
    "en": "Shift",
    "ar": "الوردية",
    "it": "Turno",
    "zh": "班次"
  },
  "Choisir une presse": {
    "en": "Choose a press",
    "ar": "اختر مكبساً",
    "it": "Scegli una pressa",
    "zh": "选择设备"
  },
  "· archivée": {
    "en": "· archived",
    "ar": "· مؤرشفة",
    "it": "· archiviata",
    "zh": "· 已归档"
  },
  "Code moule / article": {
    "en": "Mold / item code",
    "ar": "رمز القالب / الصنف",
    "it": "Codice stampo / articolo",
    "zh": "模具 / 产品编号"
  },
  "Choisir un article": {
    "en": "Choose an item",
    "ar": "اختر صنفاً",
    "it": "Scegli un articolo",
    "zh": "选择产品"
  },
  "· archivé": {
    "en": "· archived",
    "ar": "· مؤرشف",
    "it": "· archiviato",
    "zh": "· 已归档"
  },
  "Désignation article": {
    "en": "Item description",
    "ar": "وصف الصنف",
    "it": "Descrizione articolo",
    "zh": "产品名称"
  },
  "Date du début du poste : une nuit qui finit le lendemain reste rattachée à cette date. Vérifiez l’heure de début du journal.": {
    "en": "Use the shift start date: a night ending the next day belongs to this date. Check the log start time.",
    "ar": "استخدم تاريخ بداية الوردية: الليل المنتهي في اليوم التالي يتبع هذا التاريخ. تحقق من وقت بداية السجل.",
    "it": "Usare la data di inizio turno: una notte che finisce il giorno dopo appartiene a questa data. Verificare l’orario di inizio.",
    "zh": "使用班次开始日期：次日结束的夜班仍归入此日期。请核对日志开始时间。"
  },
  "{0} empreintes · {1} s / cycle moule": {
    "en": "{0} cavities · {1} s / mold cycle",
    "ar": "{0} تجويف · {1} ثانية / دورة القالب",
    "it": "{0} cavità · {1} s / ciclo stampo",
    "zh": "{0}模腔 · {1}秒 / 模具周期"
  },
  "Ajoutez d’abord un article dans Presses & moules.": {
    "en": "First add an item in Presses & molds.",
    "ar": "أضف أولاً صنفاً في المكابس والقوالب.",
    "it": "Aggiungere prima un articolo in Presse e stampi.",
    "zh": "请先在设备与模具中添加产品。"
  },
  "Cycle retenu :": {
    "en": "Applied cycle:",
    "ar": "الدورة المعتمدة:",
    "it": "Ciclo applicato:",
    "zh": "采用周期："
  },
  "s / pièce": {
    "en": "s / part",
    "ar": "ثانية / قطعة",
    "it": "s / pezzo",
    "zh": "秒 / 件"
  },
  "Un relevé existe déjà pour cette combinaison date, poste, presse et article.": {
    "en": "A record already exists for this date, shift, press and item combination.",
    "ar": "يوجد سجل بالفعل لهذه المجموعة من التاريخ والوردية والمكبس والصنف.",
    "it": "Esiste già una registrazione per questa combinazione di data, turno, pressa e articolo.",
    "zh": "此日期、班次、设备和产品组合已有记录。"
  },
  "02 / TEMPS DE PRODUCTION": {
    "en": "02 / PRODUCTION TIME",
    "ar": "02 / وقت الإنتاج",
    "it": "02 / TEMPI DI PRODUZIONE",
    "zh": "02 / 生产时间"
  },
  "Le temps de votre poste": {
    "en": "Your shift time",
    "ar": "وقت ورديتك",
    "it": "Il tempo del turno",
    "zh": "班次时间"
  },
  "Temps d’ouverture": {
    "en": "Opening time",
    "ar": "وقت الفتح",
    "it": "Tempo di apertura",
    "zh": "开机时间"
  },
  "Temps requis": {
    "en": "Required time",
    "ar": "الوقت المطلوب",
    "it": "Tempo richiesto",
    "zh": "计划生产时间"
  },
  "Temps machine calculé": {
    "en": "Calculated machine time",
    "ar": "وقت الآلة المحسوب",
    "it": "Tempo macchina calcolato",
    "zh": "计算设备时间"
  },
  "03 / QUANTITÉS & MAIN-D’ŒUVRE": {
    "en": "03 / QUANTITIES & LABOR",
    "ar": "03 / الكميات واليد العاملة",
    "it": "03 / QUANTITÀ E MANODOPERA",
    "zh": "03 / 数量与人工"
  },
  "La production réalisée": {
    "en": "Actual production",
    "ar": "الإنتاج الفعلي",
    "it": "La produzione realizzata",
    "zh": "实际生产"
  },
  "Quantité conforme": {
    "en": "Good quantity",
    "ar": "الكمية المطابقة",
    "it": "Quantità conforme",
    "zh": "合格数量"
  },
  "Rebuts démarrage / réglage": {
    "en": "Startup / adjustment rejects",
    "ar": "مرفوضات بدء التشغيل / الضبط",
    "it": "Scarti di avvio / regolazione",
    "zh": "启动 / 调整废品"
  },
  "Temps standard": {
    "en": "Standard time",
    "ar": "الوقت المعياري",
    "it": "Tempo standard",
    "zh": "标准工时"
  },
  "Les heures dépensées correspondent au temps de main-d’œuvre total affecté à ce relevé.": {
    "en": "Labor hours are the total worker time assigned to this record.",
    "ar": "ساعات العمل هي إجمالي وقت اليد العاملة المخصص لهذا السجل.",
    "it": "Le ore impiegate sono il tempo totale di manodopera assegnato alla registrazione.",
    "zh": "投入工时为分配给此记录的总人工时间。"
  },
  "Commentaire du poste": {
    "en": "Shift comment",
    "ar": "تعليق الوردية",
    "it": "Commento del turno",
    "zh": "班次备注"
  },
  "facultatif": {
    "en": "optional",
    "ar": "اختياري",
    "it": "facoltativo",
    "zh": "可选"
  },
  "Incident, réglage particulier, point à partager en réunion…": {
    "en": "Incident, special adjustment, item to discuss in a meeting…",
    "ar": "حادث، ضبط خاص، نقطة للمناقشة في الاجتماع…",
    "it": "Incidente, regolazione particolare, punto da discutere…",
    "zh": "故障、特殊调整、会议讨论事项…"
  },
  "CALCUL EN DIRECT": {
    "en": "LIVE CALCULATION",
    "ar": "حساب مباشر",
    "it": "CALCOLO IN TEMPO REALE",
    "zh": "实时计算"
  },
  "Votre poste en un regard": {
    "en": "Your shift at a glance",
    "ar": "ورديتك في نظرة",
    "it": "Il turno in sintesi",
    "zh": "班次概览"
  },
  "Taux de rendement synthétique": {
    "en": "Overall equipment effectiveness",
    "ar": "الفعالية الإجمالية للمعدات",
    "it": "Efficienza complessiva degli impianti",
    "zh": "设备综合效率"
  },
  "Réalisation du plan": {
    "en": "Plan achievement",
    "ar": "تحقيق الخطة",
    "it": "Realizzazione del piano",
    "zh": "计划达成"
  },
  "Recette": {
    "en": "Earned hours",
    "ar": "الساعات المكتسبة",
    "it": "Ore maturate",
    "zh": "标准产出工时"
  },
  "Les champs gris se calculent automatiquement à chaque modification.": {
    "en": "Gray fields recalculate automatically after each change.",
    "ar": "تُعاد حساب الحقول الرمادية تلقائياً بعد كل تغيير.",
    "it": "I campi grigi si ricalcolano automaticamente a ogni modifica.",
    "zh": "灰色字段在每次更改后自动重新计算。"
  },
  "Performance supérieure à 100 %. Vérifiez la quantité et le cycle théorique.": {
    "en": "Performance above 100%. Check quantity and theoretical cycle.",
    "ar": "الأداء فوق 100٪. تحقق من الكمية والدورة النظرية.",
    "it": "Prestazione oltre il 100%. Verificare quantità e ciclo teorico.",
    "zh": "性能超过100%，请检查数量和理论周期。"
  },
  "Poste sans temps requis : l’OEE est non calculable.": {
    "en": "No required time: OEE is not calculable.",
    "ar": "دون وقت مطلوب: الفعالية غير قابلة للحساب.",
    "it": "Senza tempo richiesto: OEE non calcolabile.",
    "zh": "无计划生产时间：OEE无法计算。"
  },
  "Brouillon conservé sur cet appareil. Il reste à enregistrer le relevé.": {
    "en": "Draft stored on this device. Save the record to finish.",
    "ar": "المسودة محفوظة على الجهاز. احفظ السجل للإتمام.",
    "it": "Bozza conservata sul dispositivo. Salvare la registrazione per completare.",
    "zh": "草稿已保存在此设备上。请保存记录以完成。"
  },
  "Enregistrer les modifications": {
    "en": "Save changes",
    "ar": "حفظ التعديلات",
    "it": "Salva modifiche",
    "zh": "保存更改"
  },
  "Enregistrer le relevé": {
    "en": "Save record",
    "ar": "حفظ السجل",
    "it": "Salva registrazione",
    "zh": "保存记录"
  },
  "Modifications non enregistrées": {
    "en": "Unsaved changes",
    "ar": "تعديلات غير محفوظة",
    "it": "Modifiche non salvate",
    "zh": "未保存的更改"
  },
  "Prêt pour votre saisie": {
    "en": "Ready for your entry",
    "ar": "جاهز للإدخال",
    "it": "Pronto per l’inserimento",
    "zh": "可以开始录入"
  },
  "Accès en consultation uniquement": {
    "en": "Read-only access",
    "ar": "وصول للقراءة فقط",
    "it": "Accesso in sola lettura",
    "zh": "只读访问"
  },
  "Calcul automatique": {
    "en": "Automatic calculation",
    "ar": "حساب تلقائي",
    "it": "Calcolo automatico",
    "zh": "自动计算"
  },
  "Impossible d’ouvrir l’atelier": {
    "en": "Unable to open the workshop",
    "ar": "تعذر فتح الورشة",
    "it": "Impossibile aprire il reparto",
    "zh": "无法打开车间"
  },
  "Vos données enregistrées sont conservées.": {
    "en": "Your saved data is retained.",
    "ar": "بياناتك المحفوظة محفوظة.",
    "it": "I dati salvati sono conservati.",
    "zh": "已保存的数据予以保留。"
  },
  "PRESSE À INJECTER": {
    "en": "INJECTION PRESS",
    "ar": "مكبس حقن",
    "it": "PRESSA A INIEZIONE",
    "zh": "注塑机"
  },
  "Représentation illustrative en trois dimensions d’une presse à injecter": {
    "en": "Illustrative three-dimensional injection press",
    "ar": "رسم توضيحي ثلاثي الأبعاد لمكبس حقن",
    "it": "Rappresentazione illustrativa tridimensionale di una pressa a iniezione",
    "zh": "注塑机三维示意图"
  },
  "QOS / INJECTION": {
    "en": "QOS / INJECTION",
    "ar": "QOS / الحقن",
    "it": "QOS / INIEZIONE",
    "zh": "QOS / 注塑"
  },
  "INJECTION UNIT": {
    "en": "INJECTION UNIT",
    "ar": "وحدة الحقن",
    "it": "UNITÀ INIEZIONE",
    "zh": "注塑单元"
  },
  "Vue illustrative · sans télémétrie": {
    "en": "Illustration · no telemetry",
    "ar": "رسم توضيحي · دون قياسات حية",
    "it": "Vista illustrativa · senza telemetria",
    "zh": "示意图 · 无实时遥测"
  },
  "Tourner la presse à gauche": {
    "en": "Rotate press left",
    "ar": "تدوير المكبس يساراً",
    "it": "Ruota la pressa a sinistra",
    "zh": "向左旋转设备"
  },
  "Tourner la presse à droite": {
    "en": "Rotate press right",
    "ar": "تدوير المكبس يميناً",
    "it": "Ruota la pressa a destra",
    "zh": "向右旋转设备"
  },
  "L’accès hors connexion n’a pas pu être préparé. Réessayez avec une connexion active.": {
    "en": "Offline access could not be prepared. Retry with an active connection.",
    "ar": "تعذر تجهيز الوصول دون اتصال. أعد المحاولة باتصال نشط.",
    "it": "Impossibile preparare l’accesso offline. Riprovare con una connessione attiva.",
    "zh": "未能准备离线访问。请联网后重试。"
  },
  "La demande a été fermée. Vous pouvez aussi utiliser le menu du navigateur.": {
    "en": "The request was closed. You can also use the browser menu.",
    "ar": "أُغلق الطلب. يمكنك استخدام قائمة المتصفح.",
    "it": "La richiesta è stata chiusa. Puoi usare anche il menu del browser.",
    "zh": "请求已关闭。您也可以使用浏览器菜单。"
  },
  "Installer QOS sur mobile": {
    "en": "Install QOS on mobile",
    "ar": "تثبيت QOS على الهاتف",
    "it": "Installa QOS su mobile",
    "zh": "在手机安装QOS"
  },
  "Votre atelier sur mobile": {
    "en": "Your workshop on mobile",
    "ar": "ورشتكم على الهاتف",
    "it": "Il reparto sul tuo telefono",
    "zh": "手机上的车间"
  },
  "Installez QOS sur votre écran d’accueil depuis Safari.": {
    "en": "Install QOS on your home screen using Safari.",
    "ar": "ثبّت QOS على الشاشة الرئيسية باستخدام Safari.",
    "it": "Installa QOS nella schermata Home tramite Safari.",
    "zh": "通过Safari将QOS安装到主屏幕。"
  },
  "Téléchargez l’application Android ou installez QOS depuis votre navigateur.": {
    "en": "Download the Android app or install QOS from your browser.",
    "ar": "نزّل تطبيق أندرويد أو ثبّت QOS من المتصفح.",
    "it": "Scarica l’app Android o installa QOS dal browser.",
    "zh": "下载Android应用，或通过浏览器安装QOS。"
  },
  "Télécharger l’APK Android": {
    "en": "Download Android APK",
    "ar": "تنزيل APK لأندرويد",
    "it": "Scarica APK Android",
    "zh": "下载Android APK"
  },
  "Installer sur iPhone": {
    "en": "Install on iPhone",
    "ar": "تثبيت على iPhone",
    "it": "Installa su iPhone",
    "zh": "在iPhone安装"
  },
  "Installer depuis le navigateur": {
    "en": "Install from browser",
    "ar": "التثبيت من المتصفح",
    "it": "Installa dal browser",
    "zh": "通过浏览器安装"
  },
  "Android : après le téléchargement, ouvrez le fichier APK et confirmez l’installation. iPhone : installation depuis Safari.": {
    "en": "Android: open the downloaded APK and confirm installation. iPhone: install using Safari.",
    "ar": "أندرويد: افتح ملف APK بعد التنزيل وأكد التثبيت. iPhone: ثبّت باستخدام Safari.",
    "it": "Android: apri l’APK scaricato e conferma l’installazione. iPhone: installa da Safari.",
    "zh": "Android：打开下载的APK并确认安装。iPhone：通过Safari安装。"
  },
  "Hors connexion": {
    "en": "Offline",
    "ar": "دون اتصال",
    "it": "Offline",
    "zh": "离线"
  },
  "Dernière copie disponible": {
    "en": "Latest available copy",
    "ar": "آخر نسخة متاحة",
    "it": "Ultima copia disponibile",
    "zh": "最新可用副本"
  },
  "Les brouillons restent sur cet appareil. Reconnectez-vous puis enregistrez-les pour les partager.": {
    "en": "Drafts remain on this device. Reconnect and save them to share.",
    "ar": "تبقى المسودات على هذا الجهاز. أعد الاتصال واحفظها للمشاركة.",
    "it": "Le bozze restano sul dispositivo. Riconnettersi e salvarle per condividerle.",
    "zh": "草稿保留在此设备上。请联网并保存以共享。"
  },
  "Les relevés restent enregistrables sur cet appareil. Ils ne sont pas partagés avec les autres appareils.": {
    "en": "Records can still be saved on this device. They are not shared with other devices.",
    "ar": "يمكن حفظ السجلات على هذا الجهاز. لا تُشارك مع الأجهزة الأخرى.",
    "it": "Le registrazioni restano salvabili sul dispositivo. Non sono condivise con altri dispositivi.",
    "zh": "仍可在此设备保存记录，但不会与其他设备共享。"
  },
  "Données consultées le {0}.": {
    "en": "Data last viewed on {0}.",
    "ar": "آخر استعراض للبيانات في {0}.",
    "it": "Dati consultati il {0}.",
    "zh": "数据上次查看于{0}。"
  },
  "Une nouvelle version est prête": {
    "en": "A new version is ready",
    "ar": "نسخة جديدة جاهزة",
    "it": "È pronta una nuova versione",
    "zh": "新版本已准备就绪"
  },
  "Vos brouillons conservés seront disponibles après la mise à jour.": {
    "en": "Your stored drafts will remain available after the update.",
    "ar": "ستبقى مسوداتك المحفوظة متاحة بعد التحديث.",
    "it": "Le bozze conservate saranno disponibili dopo l’aggiornamento.",
    "zh": "更新后仍可使用已保存的草稿。"
  },
  "Mettre à jour": {
    "en": "Update",
    "ar": "تحديث",
    "it": "Aggiorna",
    "zh": "更新"
  },
  "Installer QOS Injection": {
    "en": "Install QOS Injection",
    "ar": "تثبيت QOS Injection",
    "it": "Installa QOS Injection",
    "zh": "安装QOS Injection"
  },
  "Fermer les instructions": {
    "en": "Close instructions",
    "ar": "إغلاق التعليمات",
    "it": "Chiudi istruzioni",
    "zh": "关闭说明"
  },
  "Sur iPhone ou iPad :": {
    "en": "On iPhone or iPad:",
    "ar": "على iPhone أو iPad:",
    "it": "Su iPhone o iPad:",
    "zh": "在iPhone或iPad上："
  },
  "Ouvrez l’adresse de l’atelier dans Safari.": {
    "en": "Open the workshop address in Safari.",
    "ar": "افتح عنوان الورشة في Safari.",
    "it": "Apri l’indirizzo del reparto in Safari.",
    "zh": "在Safari打开车间地址。"
  },
  "Ouvrez le menu de partage.": {
    "en": "Open the share menu.",
    "ar": "افتح قائمة المشاركة.",
    "it": "Apri il menu di condivisione.",
    "zh": "打开分享菜单。"
  },
  "Choisissez": {
    "en": "Choose",
    "ar": "اختر",
    "it": "Scegli",
    "zh": "选择"
  },
  "Sur l’écran d’accueil": {
    "en": "Add to Home Screen",
    "ar": "إضافة إلى الشاشة الرئيسية",
    "it": "Aggiungi alla schermata Home",
    "zh": "添加到主屏幕"
  },
  ", puis": {
    "en": ", then",
    "ar": "، ثم",
    "it": ", poi",
    "zh": "，然后"
  },
  "Ajouter": {
    "en": "Add",
    "ar": "إضافة",
    "it": "Aggiungi",
    "zh": "添加"
  },
  ". Activez « Ouvrir comme app » si cette option est proposée.": {
    "en": ". Enable “Open as app” if this option appears.",
    "ar": ". فعّل «فتح كتطبيق» إذا ظهر هذا الخيار.",
    "it": ". Attiva «Apri come app» se disponibile.",
    "zh": "。如有此选项，请启用“作为应用打开”。"
  },
  "Sur Android, ouvrez ce site dans Chrome ou Edge :": {
    "en": "On Android, open this site in Chrome or Edge:",
    "ar": "على أندرويد، افتح الموقع في Chrome أو Edge:",
    "it": "Su Android, apri il sito in Chrome o Edge:",
    "zh": "在Android上，用Chrome或Edge打开此网站："
  },
  "Ouvrez le menu du navigateur.": {
    "en": "Open the browser menu.",
    "ar": "افتح قائمة المتصفح.",
    "it": "Apri il menu del browser.",
    "zh": "打开浏览器菜单。"
  },
  "Installer l’application": {
    "en": "Install app",
    "ar": "تثبيت التطبيق",
    "it": "Installa applicazione",
    "zh": "安装应用"
  },
  "ou": {
    "en": "or",
    "ar": "أو",
    "it": "oppure",
    "zh": "或"
  },
  "Ajouter à l’écran d’accueil": {
    "en": "Add to home screen",
    "ar": "إضافة إلى الشاشة الرئيسية",
    "it": "Aggiungi alla schermata Home",
    "zh": "添加到主屏幕"
  },
  "Confirmez l’installation si le navigateur la propose.": {
    "en": "Confirm installation if the browser offers it.",
    "ar": "أكد التثبيت إذا اقترحه المتصفح.",
    "it": "Conferma l’installazione se proposta dal browser.",
    "zh": "如果浏览器提示安装，请确认。"
  },
  "Sur ordinateur, utilisez l’icône d’installation dans la barre d’adresse ou le menu du navigateur.": {
    "en": "On a computer, use the installation icon in the address bar or the browser menu.",
    "ar": "على الحاسوب، استخدم رمز التثبيت في شريط العنوان أو قائمة المتصفح.",
    "it": "Sul computer, usa l’icona nella barra degli indirizzi o il menu del browser.",
    "zh": "在电脑上，使用地址栏中的安装图标或浏览器菜单。"
  },
  "Si l’option n’apparaît pas, vérifiez que vous utilisez l’adresse HTTPS publiée et que l’application n’est pas déjà installée. Le navigateur décide si la confirmation native est disponible.": {
    "en": "If the option is missing, check that you are using the published HTTPS address and the app is not already installed. The browser controls installation availability.",
    "ar": "إذا غاب الخيار، تحقق من استخدام عنوان HTTPS المنشور ومن عدم تثبيت التطبيق مسبقاً. يتحكم المتصفح في إتاحة التثبيت.",
    "it": "Se l’opzione manca, verifica l’indirizzo HTTPS pubblicato e che l’app non sia già installata. La disponibilità dipende dal browser.",
    "zh": "若无此选项，请确认使用已发布的HTTPS地址且尚未安装应用。安装选项由浏览器决定。"
  },
  "Utilisez la même adresse sur tous les appareils pour retrouver la base commune.": {
    "en": "Use the same address on every device to access the shared database.",
    "ar": "استخدم العنوان نفسه على جميع الأجهزة للوصول إلى القاعدة المشتركة.",
    "it": "Usa lo stesso indirizzo su tutti i dispositivi per accedere al database comune.",
    "zh": "所有设备使用同一地址以访问共享数据库。"
  },
  "Mode local : installer QOS ne partage pas les données. La connexion à Supabase est nécessaire pour travailler à plusieurs appareils.": {
    "en": "Local mode: installing QOS does not share data. Supabase is required to work across devices.",
    "ar": "الوضع المحلي: تثبيت QOS لا يشارك البيانات. يلزم Supabase للعمل عبر الأجهزة.",
    "it": "Modalità locale: installare QOS non condivide i dati. Serve Supabase per lavorare tra dispositivi.",
    "zh": "本地模式：安装QOS不会共享数据。跨设备协作需要Supabase。"
  },
  "Le nom est obligatoire.": {
    "en": "Name is required.",
    "ar": "الاسم مطلوب.",
    "it": "Il nome è obbligatorio.",
    "zh": "名称为必填项。"
  },
  "Vérifiez le code, les empreintes et les temps.": {
    "en": "Check code, cavities and times.",
    "ar": "تحقق من الرمز والتجاويف والأوقات.",
    "it": "Verificare codice, cavità e tempi.",
    "zh": "请检查编号、模腔和时间。"
  },
  "Presse enregistrée.": {
    "en": "Press saved.",
    "ar": "تم حفظ المكبس.",
    "it": "Pressa salvata.",
    "zh": "设备已保存。"
  },
  "Article enregistré.": {
    "en": "Item saved.",
    "ar": "تم حفظ الصنف.",
    "it": "Articolo salvato.",
    "zh": "产品已保存。"
  },
  "Presses": {
    "en": "Presses",
    "ar": "المكابس",
    "it": "Presse",
    "zh": "设备"
  },
  "Moules & articles": {
    "en": "Molds & items",
    "ar": "القوالب والأصناف",
    "it": "Stampi e articoli",
    "zh": "模具与产品"
  },
  "Rechercher une référence": {
    "en": "Search references",
    "ar": "البحث في المراجع",
    "it": "Cerca riferimento",
    "zh": "搜索资料"
  },
  "Ajouter une presse": {
    "en": "Add a press",
    "ar": "إضافة مكبس",
    "it": "Aggiungi pressa",
    "zh": "添加设备"
  },
  "Ajouter un article": {
    "en": "Add an item",
    "ar": "إضافة صنف",
    "it": "Aggiungi articolo",
    "zh": "添加产品"
  },
  "Aucune référence trouvée": {
    "en": "No references found",
    "ar": "لم يُعثر على مراجع",
    "it": "Nessun riferimento trovato",
    "zh": "未找到资料"
  },
  "Ajoutez une référence ou modifiez votre recherche.": {
    "en": "Add a reference or change your search.",
    "ar": "أضف مرجعاً أو غيّر البحث.",
    "it": "Aggiungi un riferimento o modifica la ricerca.",
    "zh": "请添加资料或更改搜索条件。"
  },
  "Empreintes": {
    "en": "Cavities",
    "ar": "التجاويف",
    "it": "Cavità",
    "zh": "模腔数"
  },
  "Cycle moule": {
    "en": "Mold cycle",
    "ar": "دورة القالب",
    "it": "Ciclo stampo",
    "zh": "模具周期"
  },
  "s": {
    "en": "s",
    "ar": "ثانية",
    "it": "s",
    "zh": "秒"
  },
  "Cycle / pièce": {
    "en": "Cycle / part",
    "ar": "الدورة / قطعة",
    "it": "Ciclo / pezzo",
    "zh": "周期 / 件"
  },
  "Standard / pièce": {
    "en": "Standard / part",
    "ar": "المعيار / قطعة",
    "it": "Standard / pezzo",
    "zh": "标准工时 / 件"
  },
  "relevés enregistrés": {
    "en": "saved records",
    "ar": "سجلات محفوظة",
    "it": "registrazioni salvate",
    "zh": "条已保存记录"
  },
  "Nom de la presse": {
    "en": "Press name",
    "ar": "اسم المكبس",
    "it": "Nome pressa",
    "zh": "设备名称"
  },
  "Ex. D320.1": {
    "en": "e.g. D320.1",
    "ar": "مثال D320.1",
    "it": "Es. D320.1",
    "zh": "例如D320.1"
  },
  "Ex. Cover KIKO": {
    "en": "e.g. Cover KIKO",
    "ar": "مثال Cover KIKO",
    "it": "Es. Cover KIKO",
    "zh": "例如Cover KIKO"
  },
  "Nombre d’empreintes": {
    "en": "Number of cavities",
    "ar": "عدد التجاويف",
    "it": "Numero di cavità",
    "zh": "模腔数量"
  },
  "Cycle moule (s)": {
    "en": "Mold cycle (s)",
    "ar": "دورة القالب (ثانية)",
    "it": "Ciclo stampo (s)",
    "zh": "模具周期（秒）"
  },
  "Temps standard (s / pièce)": {
    "en": "Standard time (s / part)",
    "ar": "الوقت المعياري (ثانية / قطعة)",
    "it": "Tempo standard (s / pezzo)",
    "zh": "标准工时（秒 / 件）"
  },
  "Cycle calculé / pièce": {
    "en": "Calculated cycle / part",
    "ar": "الدورة المحسوبة / قطعة",
    "it": "Ciclo calcolato / pezzo",
    "zh": "计算周期 / 件"
  },
  "Les changements de cycle s’appliquent aux futurs relevés. L’historique conserve ses valeurs.": {
    "en": "Cycle changes apply to future records. Historical records retain their values.",
    "ar": "تُطبق تغييرات الدورة على السجلات المستقبلية. تحتفظ السجلات التاريخية بقيمها.",
    "it": "Le modifiche al ciclo valgono per le registrazioni future. Lo storico conserva i propri valori.",
    "zh": "周期更改适用于未来记录，历史记录保留原值。"
  },
  "Disponible pour les nouvelles saisies": {
    "en": "Available for new entries",
    "ar": "متاح للإدخالات الجديدة",
    "it": "Disponibile per nuovi inserimenti",
    "zh": "可用于新记录"
  },
  "Décochez pour archiver cette référence sans supprimer l’historique.": {
    "en": "Uncheck to archive this reference without deleting history.",
    "ar": "ألغِ التحديد لأرشفة المرجع دون حذف السجل التاريخي.",
    "it": "Deseleziona per archiviare senza eliminare lo storico.",
    "zh": "取消勾选可归档此资料，历史记录不会删除。"
  },
  "Annuler": {
    "en": "Cancel",
    "ar": "إلغاء",
    "it": "Annulla",
    "zh": "取消"
  },
  "Enregistrer": {
    "en": "Save",
    "ar": "حفظ",
    "it": "Salva",
    "zh": "保存"
  },
  "Choisissez une autre période pour afficher votre production.": {
    "en": "Choose another period to display production.",
    "ar": "اختر فترة أخرى لعرض الإنتاج.",
    "it": "Scegli un altro periodo per mostrare la produzione.",
    "zh": "请选择其他期间以查看生产。"
  },
  "Temps de marche": {
    "en": "Running time",
    "ar": "وقت التشغيل",
    "it": "Tempo di marcia",
    "zh": "运行时间"
  },
  "BILAN DU RELEVÉ": {
    "en": "RECORD REVIEW",
    "ar": "ملخص السجل",
    "it": "BILANCIO REGISTRAZIONE",
    "zh": "记录概览"
  },
  "{0} pour cent du temps d’ouverture en marche": {
    "en": "{0} percent of opening time running",
    "ar": "{0} بالمئة من وقت الفتح في التشغيل",
    "it": "{0} per cento del tempo di apertura in marcia",
    "zh": "开机时间中{0}%处于运行状态"
  },
  "du temps d’ouverture": {
    "en": "of opening time",
    "ar": "من وقت الفتح",
    "it": "del tempo di apertura",
    "zh": "占开机时间"
  },
  "Temps machine en marche": {
    "en": "Machine running time",
    "ar": "وقت تشغيل الآلة",
    "it": "Tempo macchina in marcia",
    "zh": "设备运行时间"
  },
  "Durée du relevé": {
    "en": "Record duration",
    "ar": "مدة السجل",
    "it": "Durata registrazione",
    "zh": "记录时长"
  },
  "UNE VUE DISPONIBLE IMMÉDIATEMENT": {
    "en": "AN IMMEDIATELY AVAILABLE VIEW",
    "ar": "عرض متاح فوراً",
    "it": "UNA VISTA SUBITO DISPONIBILE",
    "zh": "即时可用的视图"
  },
  "Chaque minute a sa place.": {
    "en": "Every minute has its place.",
    "ar": "لكل دقيقة مكانها.",
    "it": "Ogni minuto ha il suo posto.",
    "zh": "每分钟都有意义。"
  },
  "Données du relevé": {
    "en": "Record data",
    "ar": "بيانات السجل",
    "it": "Dati della registrazione",
    "zh": "记录数据"
  },
  "Temps utile déclaré": {
    "en": "Reported useful time",
    "ar": "الوقت المفيد المصرح به",
    "it": "Tempo utile dichiarato",
    "zh": "申报有效时间"
  },
  "Arrêts cumulés": {
    "en": "Cumulative stops",
    "ar": "التوقفات التراكمية",
    "it": "Fermi cumulati",
    "zh": "累计停机"
  },
  "Toutes catégories incluses": {
    "en": "All categories included",
    "ar": "جميع الفئات مشمولة",
    "it": "Tutte le categorie incluse",
    "zh": "包含所有类别"
  },
  "Production": {
    "en": "Production",
    "ar": "الإنتاج",
    "it": "Produzione",
    "zh": "生产"
  },
  "Répartition du temps d’ouverture": {
    "en": "Opening time breakdown",
    "ar": "توزيع وقت الفتح",
    "it": "Ripartizione del tempo di apertura",
    "zh": "开机时间分布"
  },
  "Répartition des durées, sans ordre chronologique": {
    "en": "Duration breakdown, without chronological order",
    "ar": "توزيع المدد دون ترتيب زمني",
    "it": "Ripartizione delle durate senza ordine cronologico",
    "zh": "时长分布，不按时间顺序"
  },
  "0 min": {
    "en": "0 min",
    "ar": "0 دقيقة",
    "it": "0 min",
    "zh": "0分钟"
  },
  "Durées cumulées · aucun horaire déduit": {
    "en": "Cumulative durations · no inferred times",
    "ar": "مدد تراكمية · دون استنتاج أوقات",
    "it": "Durate cumulate · nessun orario dedotto",
    "zh": "累计时长 · 不推算时间"
  },
  "% du relevé": {
    "en": "% of record",
    "ar": "٪ من السجل",
    "it": "% della registrazione",
    "zh": "%记录占比"
  },
  "Sélectionnez une catégorie pour voir sa part du temps total.": {
    "en": "Select a category to see its share of total time.",
    "ar": "اختر فئة لعرض حصتها من الوقت الإجمالي.",
    "it": "Seleziona una categoria per vederne la quota sul tempo totale.",
    "zh": "选择类别以查看其占总时间的比例。"
  },
  "Envie de voir les arrêts sur une courbe horaire ?": {
    "en": "Want to see stops on a timeline?",
    "ar": "هل تريد رؤية التوقفات على منحنى زمني؟",
    "it": "Vuoi vedere i fermi su una cronologia?",
    "zh": "想在时间线上查看停机吗？"
  },
  "Renseignez leurs débuts et fins. La chronologie détaillée remplacera automatiquement ce bilan.": {
    "en": "Enter their start and end times. The detailed timeline will replace this review automatically.",
    "ar": "أدخل أوقات البداية والنهاية. سيحل التسلسل المفصل محل هذا الملخص تلقائياً.",
    "it": "Inserisci inizio e fine. La cronologia dettagliata sostituirà automaticamente questo bilancio.",
    "zh": "请填写起止时间，详细时间线将自动替换此概览。"
  },
  "CHRONOLOGIE DU POSTE": {
    "en": "SHIFT TIMELINE",
    "ar": "تسلسل الوردية",
    "it": "CRONOLOGIA DEL TURNO",
    "zh": "班次时间线"
  },
  "Journal des arrêts": {
    "en": "Stop log",
    "ar": "سجل التوقفات",
    "it": "Registro dei fermi",
    "zh": "停机日志"
  },
  "Pause équipe": {
    "en": "Team break",
    "ar": "استراحة الفريق",
    "it": "Pausa squadra",
    "zh": "团队休息"
  },
  "Maintenance planifiée": {
    "en": "Planned maintenance",
    "ar": "صيانة مخططة",
    "it": "Manutenzione pianificata",
    "zh": "计划维护"
  },
  "Défaut hydraulique": {
    "en": "Hydraulic fault",
    "ar": "عطل هيدروليكي",
    "it": "Guasto idraulico",
    "zh": "液压故障"
  },
  "Réglage injection": {
    "en": "Injection adjustment",
    "ar": "ضبط الحقن",
    "it": "Regolazione iniezione",
    "zh": "注塑调整"
  },
  "Manque matière": {
    "en": "Material shortage",
    "ar": "نقص المواد",
    "it": "Mancanza materiale",
    "zh": "缺料"
  },
  "Utiliser les arrêts horodatés": {
    "en": "Use timed stops",
    "ar": "استخدام التوقفات المؤقتة",
    "it": "Usa fermi con orario",
    "zh": "使用定时停机"
  },
  "Remplace les durées globales par la somme des événements saisis.": {
    "en": "Replaces overall durations with the sum of entered events.",
    "ar": "يستبدل المدد الإجمالية بمجموع الأحداث المدخلة.",
    "it": "Sostituisce le durate globali con la somma degli eventi inseriti.",
    "zh": "使用录入事件的时长之和替代总时长。"
  },
  "Heure de début du relevé": {
    "en": "Record start time",
    "ar": "وقت بداية السجل",
    "it": "Orario di inizio registrazione",
    "zh": "记录开始时间"
  },
  "Fin prévue :": {
    "en": "Expected end:",
    "ar": "النهاية المتوقعة:",
    "it": "Fine prevista:",
    "zh": "预计结束："
  },
  "Vérifiez l’horaire proposé. Pour une fin après minuit, choisissez le jour J+1.": {
    "en": "Check the proposed time. For an end after midnight, choose D+1.",
    "ar": "تحقق من الوقت المقترح. للنهاية بعد منتصف الليل اختر اليوم التالي.",
    "it": "Verifica l’orario proposto. Per una fine dopo mezzanotte, scegli G+1.",
    "zh": "请核对建议时间。午夜后结束请选择次日。"
  },
  "Saisissez": {
    "en": "Enter",
    "ar": "أدخل",
    "it": "Inserisci",
    "zh": "请填写"
  },
  "tous": {
    "en": "all",
    "ar": "جميع",
    "it": "tutti",
    "zh": "全部"
  },
  "les arrêts. Les intervalles restants seront considérés comme du temps de marche déclaré. Pour un ancien relevé, reconstituez tous les arrêts avant d’enregistrer.": {
    "en": "stops. Remaining intervals are treated as reported running time. For an old record, reconstruct every stop before saving.",
    "ar": "التوقفات. تُعتبر الفترات المتبقية تشغيلًا مصرحاً به. للسجلات القديمة أعد تكوين جميع التوقفات قبل الحفظ.",
    "it": "i fermi. Gli intervalli restanti sono considerati marcia dichiarata. Per uno storico, ricostruisci tutti i fermi prima di salvare.",
    "zh": "停机。其余区间视为申报运行时间。编辑历史记录时，请在保存前补全全部停机。"
  },
  "Saisir les arrêts en": {
    "en": "Enter stops using",
    "ar": "إدخال التوقفات بواسطة",
    "it": "Inserisci fermi in",
    "zh": "停机录入方式"
  },
  "Heures & dates": {
    "en": "Times & dates",
    "ar": "الأوقات والتواريخ",
    "it": "Orari e date",
    "zh": "时间与日期"
  },
  "Minutes depuis le début": {
    "en": "Minutes from start",
    "ar": "الدقائق منذ البداية",
    "it": "Minuti dall’inizio",
    "zh": "距开始的分钟数"
  },
  "Catégorie": {
    "en": "Category",
    "ar": "الفئة",
    "it": "Categoria",
    "zh": "类别"
  },
  "Catégorie arrêt {0}": {
    "en": "Stop {0} category",
    "ar": "فئة التوقف {0}",
    "it": "Categoria fermo {0}",
    "zh": "停机{0}类别"
  },
  "Cause précise": {
    "en": "Specific cause",
    "ar": "السبب الدقيق",
    "it": "Causa specifica",
    "zh": "具体原因"
  },
  "Cause arrêt {0}": {
    "en": "Stop {0} cause",
    "ar": "سبب التوقف {0}",
    "it": "Causa fermo {0}",
    "zh": "停机{0}原因"
  },
  "Ex. défaut hydraulique": {
    "en": "e.g. hydraulic fault",
    "ar": "مثال: عطل هيدروليكي",
    "it": "Es. guasto idraulico",
    "zh": "例如液压故障"
  },
  "Retirer arrêt {0}": {
    "en": "Remove stop {0}",
    "ar": "إزالة التوقف {0}",
    "it": "Rimuovi fermo {0}",
    "zh": "删除停机{0}"
  },
  "Aucun arrêt saisi. Enregistrer ainsi déclare le relevé entièrement en marche.": {
    "en": "No stops entered. Saving this declares continuous running for the record.",
    "ar": "لم تُدخل توقفات. الحفظ هكذا يصرح بالتشغيل المتواصل خلال السجل.",
    "it": "Nessun fermo inserito. Salvare così dichiara marcia continua per la registrazione.",
    "zh": "未填写停机。如此保存表示此记录全程运行。"
  },
  "Ajouter un arrêt": {
    "en": "Add a stop",
    "ar": "إضافة توقف",
    "it": "Aggiungi fermo",
    "zh": "添加停机"
  },
  "Les totaux suffisent au Pareto et à la comparaison des postes. Activez le journal pour afficher les arrêts sur la courbe horaire.": {
    "en": "Totals are enough for Pareto and shift comparison. Enable the log to show stops on the timeline.",
    "ar": "تكفي الإجماليات لباريتو ومقارنة الورديات. فعّل السجل لعرض التوقفات على المنحنى الزمني.",
    "it": "I totali bastano per Pareto e confronto turni. Attiva il registro per mostrare i fermi sulla cronologia.",
    "zh": "总量可用于帕累托和班次比较。启用日志以在时间线上显示停机。"
  },
  "Début": {
    "en": "Start",
    "ar": "البداية",
    "it": "Inizio",
    "zh": "开始"
  },
  "(min)": {
    "en": "(min)",
    "ar": "(دقيقة)",
    "it": "(min)",
    "zh": "（分钟）"
  },
  "{0} arrêt {1}": {
    "en": "{0} stop {1}",
    "ar": "{0} التوقف {1}",
    "it": "{0} fermo {1}",
    "zh": "{0} 停机{1}"
  },
  "Heure de {0} arrêt {1}": {
    "en": "Stop {1} {0} time",
    "ar": "وقت {0} التوقف {1}",
    "it": "Orario di {0} fermo {1}",
    "zh": "停机{1}{0}时间"
  },
  "début": {
    "en": "start",
    "ar": "بداية",
    "it": "inizio",
    "zh": "开始"
  },
  "Jour de {0} arrêt {1}": {
    "en": "Stop {1} {0} day",
    "ar": "يوم {0} التوقف {1}",
    "it": "Giorno di {0} fermo {1}",
    "zh": "停机{1}{0}日期"
  },
  "Jour du poste": {
    "en": "Shift day",
    "ar": "يوم الوردية",
    "it": "Giorno del turno",
    "zh": "班次日期"
  },
  "· J": {
    "en": "· D",
    "ar": "· اليوم",
    "it": "· G",
    "zh": "· 当日"
  },
  "· J+1": {
    "en": "· D+1",
    "ar": "· اليوم التالي",
    "it": "· G+1",
    "zh": "· 次日"
  },
  "La configuration du site est incomplète : renseignez VITE_SUPABASE_URL et VITE_SUPABASE_PUBLISHABLE_KEY (ou VITE_SUPABASE_ANON_KEY) dans Vercel, puis redéployez.": {
    "en": "Site configuration is incomplete. Set VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY (or VITE_SUPABASE_ANON_KEY) in Vercel, then redeploy.",
    "ar": "إعداد الموقع غير مكتمل. اضبط VITE_SUPABASE_URL وVITE_SUPABASE_PUBLISHABLE_KEY أو VITE_SUPABASE_ANON_KEY في Vercel ثم أعد النشر.",
    "it": "Configurazione incompleta. Impostare VITE_SUPABASE_URL e VITE_SUPABASE_PUBLISHABLE_KEY (o VITE_SUPABASE_ANON_KEY) in Vercel e ripubblicare.",
    "zh": "网站配置不完整。请在Vercel设置VITE_SUPABASE_URL和VITE_SUPABASE_PUBLISHABLE_KEY（或VITE_SUPABASE_ANON_KEY）后重新部署。"
  },
  "L’URL Supabase doit être une adresse HTTPS valide.": {
    "en": "Supabase URL must be a valid HTTPS address.",
    "ar": "يجب أن يكون عنوان Supabase عنوان HTTPS صحيحاً.",
    "it": "L’URL Supabase deve essere un indirizzo HTTPS valido.",
    "zh": "Supabase网址必须是有效的HTTPS地址。"
  },
  "Le site utilise une configuration d’exemple. Remplacez-la dans Vercel par l’URL et la clé publique de votre projet Supabase, puis redéployez.": {
    "en": "The site uses example settings. Replace the project URL and public key in Vercel, then redeploy.",
    "ar": "يستخدم الموقع إعدادات تجريبية. استبدل عنوان المشروع ومفتاحه العام في Vercel ثم أعد النشر.",
    "it": "Il sito usa impostazioni di esempio. Sostituire URL e chiave pubblica in Vercel e ripubblicare.",
    "zh": "网站正在使用示例配置。请在Vercel替换项目网址和公钥后重新部署。"
  },
  "Utilisez la clé publique Supabase (publishable ou anon), jamais une clé secrète ou service_role.": {
    "en": "Use the Supabase public key (publishable or anon), never a secret or service_role key.",
    "ar": "استخدم مفتاح Supabase العام فقط، ولا تستخدم مفتاحاً سرياً أو service_role.",
    "it": "Usare la chiave pubblica Supabase (publishable o anon), mai una chiave segreta o service_role.",
    "zh": "请使用Supabase公钥（publishable或anon），不要使用secret或service_role密钥。"
  },
  "Traduction": {
    "en": "Language",
    "ar": "اللغة",
    "it": "Lingua",
    "zh": "语言"
  },
  "Cumul": {
    "en": "Cumulative",
    "ar": "التراكمي",
    "it": "Cumulata",
    "zh": "累计"
  },
  "Modification": {
    "en": "Editing",
    "ar": "تعديل",
    "it": "Modifica",
    "zh": "编辑中"
  },
  "Rechercher…": {
    "en": "Search…",
    "ar": "بحث…",
    "it": "Cerca…",
    "zh": "搜索…"
  },
  "Lendemain": {
    "en": "Next day",
    "ar": "اليوم التالي",
    "it": "Giorno successivo",
    "zh": "次日"
  },
  "Presse ou article inactif": {
    "en": "Inactive press or item",
    "ar": "المكبس أو الصنف غير نشط",
    "it": "Pressa o articolo inattivo",
    "zh": "设备或产品未启用"
  },
  "Article inactif": {
    "en": "Inactive item",
    "ar": "الصنف غير نشط",
    "it": "Articolo inattivo",
    "zh": "产品未启用"
  },
  "Presse inactive": {
    "en": "Inactive press",
    "ar": "المكبس غير نشط",
    "it": "Pressa inattiva",
    "zh": "设备未启用"
  },
  "Le début du journal doit être une heure valide à la minute près.": {
    "en": "Log start must be a valid time to the nearest minute.",
    "ar": "يجب أن تكون بداية السجل وقتاً صحيحاً بدقة الدقيقة.",
    "it": "L’inizio del registro deve essere un orario valido al minuto.",
    "zh": "日志开始时间必须为精确到分钟的有效时间。"
  },
  "Cette presse possède déjà un journal sur ce créneau. Corrigez le début ou la durée du relevé.": {
    "en": "This press already has a log in this time slot. Correct the start or duration.",
    "ar": "لهذا المكبس سجل في هذه الفترة. صحح البداية أو المدة.",
    "it": "La pressa ha già un registro in questo intervallo. Correggere inizio o durata.",
    "zh": "此设备在该时段已有日志，请更正开始时间或时长。"
  },
  "Configuration": {
    "en": "Settings",
    "ar": "الإعدادات",
    "it": "Configurazione",
    "zh": "设置"
  },
  "Atelier": {
    "en": "Workshop",
    "ar": "الورشة",
    "it": "Reparto",
    "zh": "车间"
  },
  "Département": {
    "en": "Department",
    "ar": "القسم",
    "it": "Reparto",
    "zh": "部门"
  },
  "Changer de département": {
    "en": "Switch department",
    "ar": "تغيير القسم",
    "it": "Cambia reparto",
    "zh": "切换部门"
  },
  "Choisir un département": {
    "en": "Choose a department",
    "ar": "اختر قسماً",
    "it": "Scegli un reparto",
    "zh": "选择部门"
  },
  "Injection": {
    "en": "Injection",
    "ar": "الحقن",
    "it": "Iniezione",
    "zh": "注塑"
  },
  "Assemblage": {
    "en": "Assembly",
    "ar": "التجميع",
    "it": "Assemblaggio",
    "zh": "装配"
  },
  "Soudure": {
    "en": "Welding",
    "ar": "اللحام",
    "it": "Saldatura",
    "zh": "焊接"
  },
  "Métallisation": {
    "en": "Metallization",
    "ar": "الطلاء المعدني",
    "it": "Metallizzazione",
    "zh": "金属化"
  },
  "Sérigraphie": {
    "en": "Screen printing",
    "ar": "الطباعة بالشاشة",
    "it": "Serigrafia",
    "zh": "丝网印刷"
  },
  "Espace de production vide": {
    "en": "Empty production workspace",
    "ar": "مساحة إنتاج فارغة",
    "it": "Spazio di produzione vuoto",
    "zh": "空白生产空间"
  },
  "Aucune donnée dans ce département": {
    "en": "No data in this department",
    "ar": "هذا القسم خالٍ من البيانات",
    "it": "Nessun dato in questo reparto",
    "zh": "此部门暂无数据"
  },
  "Cet espace est réservé à ce département. Ses relevés et ses équipements apparaîtront ici une fois configurés.": {
    "en": "This workspace belongs to this department. Its records and equipment will appear here once configured.",
    "ar": "هذه المساحة مخصصة لهذا القسم. ستظهر سجلاته ومعداته هنا بعد الإعداد.",
    "it": "Questo spazio appartiene al reparto. Registrazioni e attrezzature appariranno dopo la configurazione.",
    "zh": "此空间专属于该部门。完成配置后，其记录和设备将显示在此处。"
  },
  "Retour à Injection": {
    "en": "Back to Injection",
    "ar": "العودة إلى الحقن",
    "it": "Torna a Iniezione",
    "zh": "返回注塑"
  },
  "Département sélectionné": {
    "en": "Selected department",
    "ar": "القسم المحدد",
    "it": "Reparto selezionato",
    "zh": "当前部门"
  },
  "Exporter Excel": {
    "en": "Export Excel",
    "ar": "تصدير Excel",
    "it": "Esporta Excel",
    "zh": "导出Excel"
  },
  "Export Excel": {
    "en": "Excel export",
    "ar": "تصدير Excel",
    "it": "Esportazione Excel",
    "zh": "Excel导出"
  },
  "Export en cours…": {
    "en": "Exporting…",
    "ar": "جارٍ التصدير…",
    "it": "Esportazione…",
    "zh": "正在导出…"
  },
  "Exporter les données du périmètre": {
    "en": "Export data in this scope",
    "ar": "تصدير بيانات النطاق",
    "it": "Esporta dati del perimetro",
    "zh": "导出当前范围数据"
  },
  "Exporter toutes les données": {
    "en": "Export all data",
    "ar": "تصدير جميع البيانات",
    "it": "Esporta tutti i dati",
    "zh": "导出全部数据"
  },
  "Téléchargez un classeur Excel contenant la synthèse et tous les relevés de l’atelier Injection.": {
    "en": "Download an Excel workbook with the summary and all Injection workshop records.",
    "ar": "نزّل مصنف Excel يحتوي على الملخص وجميع سجلات ورشة الحقن.",
    "it": "Scarica un file Excel con il riepilogo e tutte le registrazioni del reparto Iniezione.",
    "zh": "下载包含注塑车间汇总和全部记录的Excel工作簿。"
  },
  "Téléchargez un classeur Excel avec une synthèse et les relevés détaillés correspondant aux filtres.": {
    "en": "Download an Excel workbook with a summary and detailed records matching your filters.",
    "ar": "نزّل مصنف Excel بملخص وسجلات مفصلة مطابقة للمرشحات.",
    "it": "Scarica un file Excel con riepilogo e registrazioni dettagliate corrispondenti ai filtri.",
    "zh": "下载包含汇总和符合筛选条件的详细记录的Excel工作簿。"
  },
  "Aucun relevé à exporter": {
    "en": "No records to export",
    "ar": "لا توجد سجلات للتصدير",
    "it": "Nessuna registrazione da esportare",
    "zh": "无可导出记录"
  },
  "Export impossible. Réessayez.": {
    "en": "Export failed. Please retry.",
    "ar": "تعذر التصدير. أعد المحاولة.",
    "it": "Esportazione non riuscita. Riprovare.",
    "zh": "导出失败，请重试。"
  },
  "Synthèse": {
    "en": "Summary",
    "ar": "الملخص",
    "it": "Riepilogo",
    "zh": "汇总"
  },
  "Relevés": {
    "en": "Records",
    "ar": "السجلات",
    "it": "Registrazioni",
    "zh": "记录"
  },
  "Indicateur": {
    "en": "Indicator",
    "ar": "المؤشر",
    "it": "Indicatore",
    "zh": "指标"
  },
  "Valeur": {
    "en": "Value",
    "ar": "القيمة",
    "it": "Valore",
    "zh": "数值"
  },
  "Période": {
    "en": "Period",
    "ar": "الفترة",
    "it": "Periodo",
    "zh": "期间"
  },
  "Nombre de relevés": {
    "en": "Record count",
    "ar": "عدد السجلات",
    "it": "Numero registrazioni",
    "zh": "记录数"
  },
  "Date d’export": {
    "en": "Export date",
    "ar": "تاريخ التصدير",
    "it": "Data esportazione",
    "zh": "导出日期"
  },
  "Commentaire": {
    "en": "Comment",
    "ar": "التعليق",
    "it": "Commento",
    "zh": "备注"
  },
  "Oui": {
    "en": "Yes",
    "ar": "نعم",
    "it": "Sì",
    "zh": "是"
  },
  "Non": {
    "en": "No",
    "ar": "لا",
    "it": "No",
    "zh": "否"
  },
  "Disponible": {
    "en": "Available",
    "ar": "متاح",
    "it": "Disponibile",
    "zh": "可用"
  },
  "Masquer": {
    "en": "Hide",
    "ar": "إخفاء",
    "it": "Nascondi",
    "zh": "隐藏"
  },
  "Consulter": {
    "en": "View",
    "ar": "عرض",
    "it": "Consulta",
    "zh": "查看"
  },
  "Connexion…": {
    "en": "Connecting…",
    "ar": "جارٍ الاتصال…",
    "it": "Connessione…",
    "zh": "正在连接…"
  },
  "Enregistrement…": {
    "en": "Saving…",
    "ar": "جارٍ الحفظ…",
    "it": "Salvataggio…",
    "zh": "正在保存…"
  },
  "une presse": {
    "en": "a press",
    "ar": "مكبس",
    "it": "una pressa",
    "zh": "设备"
  },
  "un article": {
    "en": "an item",
    "ar": "صنف",
    "it": "un articolo",
    "zh": "产品"
  },
  "Fin": {
    "en": "End",
    "ar": "النهاية",
    "it": "Fine",
    "zh": "结束"
  },
  "fin": {
    "en": "end",
    "ar": "نهاية",
    "it": "fine",
    "zh": "结束"
  },
  "de marche": {
    "en": "running",
    "ar": "من التشغيل",
    "it": "di marcia",
    "zh": "运行"
  },
  "· modification": {
    "en": "· edit",
    "ar": "· تعديل",
    "it": "· modifica",
    "zh": "· 编辑"
  },
  "Postes": {
    "en": "Shifts",
    "ar": "الورديات",
    "it": "Turni",
    "zh": "班次"
  },
  "Pannes": {
    "en": "Breakdowns",
    "ar": "الأعطال",
    "it": "Guasti",
    "zh": "故障"
  },
  "Recette (heures)": {
    "en": "Earned hours",
    "ar": "الساعات المكتسبة",
    "it": "Ore maturate",
    "zh": "标准产出工时"
  },
  "Temps standard (s)": {
    "en": "Standard time (s)",
    "ar": "الوقت المعياري (ثانية)",
    "it": "Tempo standard (s)",
    "zh": "标准工时（秒）"
  },
  "Saisies manuelles · calculs automatiques": {
    "en": "Manual entries · automatic calculations",
    "ar": "إدخالات يدوية · حسابات تلقائية",
    "it": "Inserimenti manuali · calcoli automatici",
    "zh": "手动录入 · 自动计算"
  },
  "Mettre à jour l’APK pour exporter un fichier Excel.": {
    "en": "Update the APK to export Excel files.",
    "ar": "حدّث تطبيق APK لتصدير ملفات Excel.",
    "it": "Aggiorna l’APK per esportare file Excel.",
    "zh": "请更新APK以导出Excel文件。"
  },
  "Manque d'effectif": {
    "en": "Staff shortage",
    "ar": "نقص العمالة",
    "it": "Carenza di personale",
    "zh": "人员不足"
  },
  "Panne moule": {
    "en": "Mould breakdown",
    "ar": "عطل القالب",
    "it": "Guasto stampo",
    "zh": "模具故障"
  },
  "Manque périphériques": {
    "en": "Missing peripheral equipment",
    "ar": "نقص المعدات المساعدة",
    "it": "Mancanza di periferiche",
    "zh": "辅助设备缺失"
  },
  "Rupture MP": {
    "en": "Raw material shortage",
    "ar": "نفاد المواد الخام",
    "it": "Esaurimento materie prime",
    "zh": "原材料短缺"
  },
  "Problème qualité": {
    "en": "Quality issue",
    "ar": "مشكلة في الجودة",
    "it": "Problema di qualità",
    "zh": "质量问题"
  },
  "Coupure d'énergie": {
    "en": "Power outage",
    "ar": "انقطاع الطاقة",
    "it": "Interruzione di energia",
    "zh": "能源中断"
  },
  "Réglage": {
    "en": "Adjustment",
    "ar": "ضبط",
    "it": "Regolazione",
    "zh": "调试"
  },
  "Autres pertes": {
    "en": "Other losses",
    "ar": "خسائر أخرى",
    "it": "Altre perdite",
    "zh": "其他损失"
  },
  "PERTES DE DISPONIBILITÉ": {
    "en": "AVAILABILITY LOSSES",
    "ar": "خسائر الإتاحة",
    "it": "PERDITE DI DISPONIBILITÀ",
    "zh": "可用率损失"
  },
  "Où part le temps ?": {
    "en": "Where does the time go?",
    "ar": "أين يضيع الوقت؟",
    "it": "Dove si perde il tempo?",
    "zh": "时间损失在哪里？"
  },
  "min de pertes": {
    "en": "min lost",
    "ar": "دقيقة خسائر",
    "it": "min persi",
    "zh": "分钟损失"
  },
  "Renseignez chaque durée une seule fois. Le journal détaillé remplit ces champs automatiquement.": {
    "en": "Enter each duration once. The detailed log fills these fields automatically.",
    "ar": "أدخل كل مدة مرة واحدة. يملأ السجل التفصيلي هذه الحقول تلقائيًا.",
    "it": "Inserisci ogni durata una sola volta. Il registro dettagliato compila automaticamente questi campi.",
    "zh": "每段停机时长仅填写一次。详细日志会自动填写这些字段。"
  },
  "Ajouter les causes de pertes avec ": {
    "en": "Add loss categories with ",
    "ar": "إضافة أسباب الخسائر باستخدام ",
    "it": "Aggiungere le cause di perdita con ",
    "zh": "使用以下文件添加损失原因："
  },
  "Exécutez supabase/06_loss_categories.sql dans SQL Editor. Le brouillon et ses pertes sont conservés.": {
    "en": "Run supabase/06_loss_categories.sql in SQL Editor. Your draft and its losses are preserved.",
    "ar": "نفّذ supabase/06_loss_categories.sql في محرر SQL. تم الاحتفاظ بالمسودة وخسائرها.",
    "it": "Esegui supabase/06_loss_categories.sql in SQL Editor. La bozza e le sue perdite sono conservate.",
    "zh": "请在 SQL 编辑器中执行 supabase/06_loss_categories.sql。草稿及其损失数据已保留。"
  },
  "Manque d'effectif (min)": {
    "en": "Staff shortage (min)",
    "ar": "نقص العمالة (min)",
    "it": "Carenza di personale (min)",
    "zh": "人员不足 (min)"
  },
  "Panne moule (min)": {
    "en": "Mould breakdown (min)",
    "ar": "عطل القالب (min)",
    "it": "Guasto stampo (min)",
    "zh": "模具故障 (min)"
  },
  "Panne machine (min)": {
    "en": "Machine breakdown (min)",
    "ar": "عطل الآلة (min)",
    "it": "Guasto macchina (min)",
    "zh": "设备故障 (min)"
  },
  "Manque périphériques (min)": {
    "en": "Missing peripheral equipment (min)",
    "ar": "نقص المعدات المساعدة (min)",
    "it": "Mancanza di periferiche (min)",
    "zh": "辅助设备缺失 (min)"
  },
  "Rupture MP (min)": {
    "en": "Raw material shortage (min)",
    "ar": "نفاد المواد الخام (min)",
    "it": "Esaurimento materie prime (min)",
    "zh": "原材料短缺 (min)"
  },
  "Problème qualité (min)": {
    "en": "Quality issue (min)",
    "ar": "مشكلة في الجودة (min)",
    "it": "Problema di qualità (min)",
    "zh": "质量问题 (min)"
  },
  "Coupure d'énergie (min)": {
    "en": "Power outage (min)",
    "ar": "انقطاع الطاقة (min)",
    "it": "Interruzione di energia (min)",
    "zh": "能源中断 (min)"
  },
  "Réglage (min)": {
    "en": "Adjustment (min)",
    "ar": "ضبط (min)",
    "it": "Regolazione (min)",
    "zh": "调试 (min)"
  },
  "Autres pertes (min)": {
    "en": "Other losses (min)",
    "ar": "خسائر أخرى (min)",
    "it": "Altre perdite (min)",
    "zh": "其他损失 (min)"
  },
  "Apparence": {
    "en": "Appearance",
    "ar": "المظهر",
    "it": "Aspetto",
    "zh": "外观"
  },
  "Mode jour": {
    "en": "Day mode",
    "ar": "الوضع النهاري",
    "it": "Modalità giorno",
    "zh": "日间模式"
  },
  "Mode nuit": {
    "en": "Night mode",
    "ar": "الوضع الليلي",
    "it": "Modalità notte",
    "zh": "夜间模式"
  },
  "Jour": {
    "en": "Day",
    "ar": "نهار",
    "it": "Giorno",
    "zh": "日间"
  },
  "Temps recette": {"en":"Earned time","ar":"الوقت المكتسب","it":"Tempo guadagnato","zh":"标准工时"},
  "Temps dépensé": {"en":"Labor time spent","ar":"وقت العمل المستهلك","it":"Tempo di lavoro impiegato","zh":"实际人工工时"}

};
