const urlParams = new URLSearchParams(window.location.search);
const IS_MIC_GRANT_TAB = urlParams.get('grantMic') === '1';

const micSetupCard = document.getElementById('micSetupCard');
const grantMicNowBtn = document.getElementById('grantMicNowBtn');
const micSetupStatus = document.getElementById('micSetupStatus');
const appRoot = document.getElementById('appRoot');

const statusBadge = document.getElementById('statusBadge');
const feedbackToggleBtn = document.getElementById('feedbackToggleBtn');
const feedbackPanel = document.getElementById('feedbackPanel');
const feedbackNameInput = document.getElementById('feedbackNameInput');
const feedbackMsgInput = document.getElementById('feedbackMsgInput');
const sendFeedbackBtn = document.getElementById('sendFeedbackBtn');
const cancelFeedbackBtn = document.getElementById('cancelFeedbackBtn');
const feedbackStatus = document.getElementById('feedbackStatus');

const helpToggleBtn = document.getElementById('helpToggleBtn');
const helpPanel = document.getElementById('helpPanel');
const scheduleBar = document.getElementById('scheduleBar');
const clockStrip = document.getElementById('clockStrip');
const clockStatusText = document.getElementById('clockStatusText');
const recheckClockBtn = document.getElementById('recheckClockBtn');
const arpDateStrip = document.getElementById('arpDateStrip');
const arpDateText = document.getElementById('arpDateText');
const useArpDateBtn = document.getElementById('useArpDateBtn');

const updateBanner = document.getElementById('updateBanner');
const updateBannerText = document.getElementById('updateBannerText');
const reloadExtBtn = document.getElementById('reloadExtBtn');
const armAnywayBtn = document.getElementById('armAnywayBtn');
const alertBanner = document.getElementById('alertBanner');

const mistakeAdvisorBox = document.getElementById('mistakeAdvisorBox');
const mistakeAdvisorList = document.getElementById('mistakeAdvisorList');

const voiceSpeakBtn = document.getElementById('voiceSpeakBtn');
const voiceTypeToggleBtn = document.getElementById('voiceTypeToggleBtn');
const voicePanel = document.getElementById('voicePanel');
const voiceStatusText = document.getElementById('voiceStatusText');
const voiceTranscriptInput = document.getElementById('voiceTranscriptInput');
const applyVoiceBtn = document.getElementById('applyVoiceBtn');
const openMicSetupBtn = document.getElementById('openMicSetupBtn');
const closeVoiceBtn = document.getElementById('closeVoiceBtn');

const savedTripsSelect = document.getElementById('savedTripsSelect');
const openSaveBtn = document.getElementById('openSaveBtn');
const deleteTripBtn = document.getElementById('deleteTripBtn');
const savePanel = document.getElementById('savePanel');
const tripNameInput = document.getElementById('tripNameInput');
const confirmSaveBtn = document.getElementById('confirmSaveBtn');
const cancelSaveBtn = document.getElementById('cancelSaveBtn');

const modeSelect = document.getElementById('modeSelect');
const quotaSelect = document.getElementById('quotaSelect');
const fromInput = document.getElementById('fromInput');
const toInput = document.getElementById('toInput');
const fromStationChipsWrap = document.getElementById('fromStationChipsWrap');
const fromStationChipsLabel = document.getElementById('fromStationChipsLabel');
const fromStationChips = document.getElementById('fromStationChips');
const toStationChipsWrap = document.getElementById('toStationChipsWrap');
const toStationChipsLabel = document.getElementById('toStationChipsLabel');
const toStationChips = document.getElementById('toStationChips');

const dateInput = document.getElementById('dateInput');
const trainInput = document.getElementById('trainInput');
const classSelect = document.getElementById('classSelect');
const backupClassSelect = document.getElementById('backupClassSelect');
const backupClassHint = document.getElementById('backupClassHint');

// Stage 3 Elements
const timeFilterSelect = document.getElementById('timeFilterSelect');
const scoutTrainsBtn = document.getElementById('scoutTrainsBtn');
const checkSeatsBtn = document.getElementById('checkSeatsBtn');
const scoutStatus = document.getElementById('scoutStatus');
const seatAdviceBox = document.getElementById('seatAdviceBox');
const trainResultsList = document.getElementById('trainResultsList');

const paymentMethodSelect = document.getElementById('paymentMethodSelect');
const foodPrefSelect = document.getElementById('foodPrefSelect');
const netbankingBankWrap = document.getElementById('netbankingBankWrap');
const netbankingBankSelect = document.getElementById('netbankingBankSelect');
const paymentHint = document.getElementById('paymentHint');
const foodHint = document.getElementById('foodHint');

const psgnSectionLabel = document.getElementById('psgnSectionLabel');
const manageAliasesBtn = document.getElementById('manageAliasesBtn');
const aliasChipsBar = document.getElementById('aliasChipsBar');
const aliasPanel = document.getElementById('aliasPanel');
const aliasNicknameInput = document.getElementById('aliasNicknameInput');
const aliasMasterNameInput = document.getElementById('aliasMasterNameInput');
const saveAliasBtn = document.getElementById('saveAliasBtn');
const closeAliasBtn = document.getElementById('closeAliasBtn');
const aliasList = document.getElementById('aliasList');

const psgnList = document.getElementById('psgnList');
const addPsgnBtn = document.getElementById('addPsgnBtn');
const reservationChoiceSelect = document.getElementById('reservationChoiceSelect');
const resChoiceHint = document.getElementById('resChoiceHint');

const copyTripBtn = document.getElementById('copyTripBtn');
const pasteTripBtn = document.getElementById('pasteTripBtn');
const pastePanel = document.getElementById('pastePanel');
const pasteTextarea = document.getElementById('pasteTextarea');
const applyPasteBtn = document.getElementById('applyPasteBtn');
const cancelPasteBtn = document.getElementById('cancelPasteBtn');

const armBtn = document.getElementById('armBtn');
const stopBtn = document.getElementById('stopBtn');
const feedbackEl = document.getElementById('feedback');

const REPO_RAW_BASE = 'https://raw.githubusercontent.com/nirmitbansal/Vande-Sisters-Extension/main';
const FEEDBACK_URL = 'https://formspree.io/f/mwlblkwl';

const ALL_INDIA_STATIONS_URLS = [
  'https://raw.githubusercontent.com/IamYVJ/Indian_Railway_Stations_JSON/main/railwayStationsList.json',
  'https://raw.githubusercontent.com/apurbadebnath/indianrlystations/master/station_list.json'
];

const ALL_CLASSES = ['SL', '3E', '3A', '2A', '1A', 'CC', 'EC', '2S'];
const NETBANKING_BANKS = [
  'City Union Bank',
  'Punjab National Bank',
  'IDFC First Bank',
  'Canara Bank',
  'Indian Bank',
  'Kotak Mahindra Bank',
  'Karur Vysya Bank',
  'State Bank of India'
];
const MAX_PASSENGERS_GENERAL = 6;
const MAX_PASSENGERS_TATKAL = 4;

const RESERVATION_CHOICES = {
  NONE: { value: '', label: 'None (No Preference)' },
  SAME_COACH: {
    value: 'Book, only if all berths are allotted in same coach.',
    label: 'Book, only if all berths are allotted in same coach.'
  },
  ONE_LOWER: {
    value: 'Book, only if at least 1 lower berth is allotted.',
    label: 'Book, only if at least 1 lower berth is allotted.'
  },
  TWO_LOWER: {
    value: 'Book, only if 2 lower berths are allotted.',
    label: 'Book, only if 2 lower berths are allotted.'
  }
};

// --- Multi-Station Cities & Deterministic Station Dictionary ---
const MULTI_STATION_CITIES = {
  mumbai: {
    cityLabel: 'Mumbai',
    stations: [
      { code: 'MMCT', name: 'Mumbai Central' },
      { code: 'BDTS', name: 'Bandra Term' },
      { code: 'CSMT', name: 'CSMT' },
      { code: 'LTT', name: 'LTT Kurla' },
      { code: 'BVI', name: 'Borivali' },
      { code: 'DR', name: 'Dadar' },
      { code: 'TNA', name: 'Thane' },
      { code: 'PNVL', name: 'Panvel' },
      { code: 'KYN', name: 'Kalyan' }
    ]
  },
  bombay: {
    cityLabel: 'Mumbai',
    stations: [
      { code: 'MMCT', name: 'Mumbai Central' },
      { code: 'BDTS', name: 'Bandra Term' },
      { code: 'CSMT', name: 'CSMT' },
      { code: 'LTT', name: 'LTT Kurla' },
      { code: 'BVI', name: 'Borivali' },
      { code: 'PNVL', name: 'Panvel' }
    ]
  },
  'navi mumbai': {
    cityLabel: 'Navi Mumbai',
    stations: [
      { code: 'PNVL', name: 'Panvel' },
      { code: 'TNA', name: 'Thane' },
      { code: 'LTT', name: 'LTT Kurla' }
    ]
  },
  delhi: {
    cityLabel: 'Delhi',
    stations: [
      { code: 'NDLS', name: 'New Delhi' },
      { code: 'NZM', name: 'H. Nizamuddin' },
      { code: 'DLI', name: 'Old Delhi' },
      { code: 'ANVT', name: 'Anand Vihar' },
      { code: 'DEE', name: 'Sarai Rohilla' },
      { code: 'DEC', name: 'Delhi Cantt' }
    ]
  },
  jaipur: {
    cityLabel: 'Jaipur',
    stations: [
      { code: 'JP', name: 'Jaipur Jn' },
      { code: 'DPA', name: 'Durgapura' },
      { code: 'GADJ', name: 'Gandhinagar Jpr' },
      { code: 'KKU', name: 'Kanakpura' }
    ]
  },
  kolkata: {
    cityLabel: 'Kolkata',
    stations: [
      { code: 'HWH', name: 'Howrah' },
      { code: 'SDAH', name: 'Sealdah' },
      { code: 'KOAA', name: 'Kolkata' },
      { code: 'SHM', name: 'Shalimar' },
      { code: 'SRC', name: 'Santragachi' }
    ]
  },
  calcutta: {
    cityLabel: 'Kolkata',
    stations: [
      { code: 'HWH', name: 'Howrah' },
      { code: 'SDAH', name: 'Sealdah' },
      { code: 'KOAA', name: 'Kolkata' },
      { code: 'SHM', name: 'Shalimar' }
    ]
  },
  bengaluru: {
    cityLabel: 'Bengaluru',
    stations: [
      { code: 'SBC', name: 'KSR Bengaluru' },
      { code: 'YPR', name: 'Yesvantpur' },
      { code: 'SMVB', name: 'SMVT Bengaluru' },
      { code: 'KJM', name: 'KR Puram' }
    ]
  },
  bangalore: {
    cityLabel: 'Bengaluru',
    stations: [
      { code: 'SBC', name: 'KSR Bengaluru' },
      { code: 'YPR', name: 'Yesvantpur' },
      { code: 'SMVB', name: 'SMVT Bengaluru' },
      { code: 'KJM', name: 'KR Puram' }
    ]
  },
  chennai: {
    cityLabel: 'Chennai',
    stations: [
      { code: 'MAS', name: 'Chennai Central' },
      { code: 'MS', name: 'Chennai Egmore' },
      { code: 'TBM', name: 'Tambaram' }
    ]
  },
  madras: {
    cityLabel: 'Chennai',
    stations: [
      { code: 'MAS', name: 'Chennai Central' },
      { code: 'MS', name: 'Chennai Egmore' },
      { code: 'TBM', name: 'Tambaram' }
    ]
  },
  hyderabad: {
    cityLabel: 'Hyderabad',
    stations: [
      { code: 'SC', name: 'Secunderabad' },
      { code: 'HYB', name: 'Hyderabad Deccan' },
      { code: 'KCG', name: 'Kacheguda' },
      { code: 'LPI', name: 'Lingampalli' }
    ]
  },
  ahmedabad: {
    cityLabel: 'Ahmedabad',
    stations: [
      { code: 'ADI', name: 'Ahmedabad Jn' },
      { code: 'SBIB', name: 'Sabarmati BG' },
      { code: 'SBT', name: 'Sabarmati Jn' }
    ]
  },
  lucknow: {
    cityLabel: 'Lucknow',
    stations: [
      { code: 'LKO', name: 'Lucknow NR' },
      { code: 'LJN', name: 'Lucknow NE' },
      { code: 'GTNR', name: 'Gomti Nagar' },
      { code: 'ASH', name: 'Aishbagh' }
    ]
  },
  varanasi: {
    cityLabel: 'Varanasi',
    stations: [
      { code: 'BSB', name: 'Varanasi Jn' },
      { code: 'BSBS', name: 'Banaras' },
      { code: 'DDU', name: 'Pt DD Upadhyaya' }
    ]
  },
  banaras: {
    cityLabel: 'Varanasi',
    stations: [
      { code: 'BSB', name: 'Varanasi Jn' },
      { code: 'BSBS', name: 'Banaras' },
      { code: 'DDU', name: 'Pt DD Upadhyaya' }
    ]
  },
  patna: {
    cityLabel: 'Patna',
    stations: [
      { code: 'PNBE', name: 'Patna Jn' },
      { code: 'DNR', name: 'Danapur' },
      { code: 'RJPB', name: 'Rajendra Nagar' },
      { code: 'PPTA', name: 'Patliputra' }
    ]
  },
  bhopal: {
    cityLabel: 'Bhopal',
    stations: [
      { code: 'BPL', name: 'Bhopal Jn' },
      { code: 'RKMP', name: 'Rani Kamalapati' }
    ]
  },
  goa: {
    cityLabel: 'Goa',
    stations: [
      { code: 'MAO', name: 'Madgaon' },
      { code: 'THVM', name: 'Thivim' },
      { code: 'KRMI', name: 'Karmali' },
      { code: 'VSG', name: 'Vasco da Gama' }
    ]
  },
  kochi: {
    cityLabel: 'Kochi',
    stations: [
      { code: 'ERS', name: 'Ernakulam Jn' },
      { code: 'ERN', name: 'Ernakulam Town' }
    ]
  },
  ernakulam: {
    cityLabel: 'Ernakulam',
    stations: [
      { code: 'ERS', name: 'Ernakulam Jn' },
      { code: 'ERN', name: 'Ernakulam Town' }
    ]
  },
  kanpur: {
    cityLabel: 'Kanpur',
    stations: [
      { code: 'CNB', name: 'Kanpur Central' },
      { code: 'CPA', name: 'Kanpur Anwarganj' }
    ]
  },
  prayagraj: {
    cityLabel: 'Prayagraj',
    stations: [
      { code: 'PRYJ', name: 'Prayagraj Jn' },
      { code: 'PCOI', name: 'Prayagraj Chheoki' },
      { code: 'SFG', name: 'Subedarganj' }
    ]
  },
  allahabad: {
    cityLabel: 'Prayagraj',
    stations: [
      { code: 'PRYJ', name: 'Prayagraj Jn' },
      { code: 'PCOI', name: 'Prayagraj Chheoki' }
    ]
  },
  agra: {
    cityLabel: 'Agra',
    stations: [
      { code: 'AGC', name: 'Agra Cantt' },
      { code: 'AF', name: 'Agra Fort' },
      { code: 'RKM', name: 'Raja Ki Mandi' }
    ]
  }
};

const DIRECT_STATION_MAP = {
  // Mumbai & Konkan / Western Suburbs
  'mumbai central': 'MMCT',
  'bandra terminus': 'BDTS',
  bandra: 'BDTS',
  'c shivaji mah t': 'CSMT',
  'c shivaji maharaj t': 'CSMT',
  'chhatrapati shivaji': 'CSMT',
  'chhatrapati shivaji maharaj terminus': 'CSMT',
  csmt: 'CSMT',
  cst: 'CSMT',
  vt: 'CSMT',
  'lokmanya tilak t': 'LTT',
  'lokmanya tilak': 'LTT',
  ltt: 'LTT',
  kurla: 'LTT',
  borivali: 'BVI',
  dadar: 'DR',
  'dadar wr': 'DDR',
  'dadar cr': 'DR',
  thane: 'TNA',
  panvel: 'PNVL',
  'panvel jn': 'PNVL',
  kalyan: 'KYN',
  'kalyan jn': 'KYN',
  'vasai road': 'BSR',
  vasai: 'BSR',
  virar: 'VR',
  andheri: 'ADH',
  palghar: 'PLG',
  boisar: 'BOR',
  'dahanu road': 'DRD',
  dahanu: 'DRD',

  // NCR & Delhi
  'new delhi': 'NDLS',
  'h nizamuddin': 'NZM',
  'hazrat nizamuddin': 'NZM',
  nizamuddin: 'NZM',
  'old delhi': 'DLI',
  'delhi jn': 'DLI',
  'delhi junction': 'DLI',
  'anand vihar trm': 'ANVT',
  'anand vihar': 'ANVT',
  'delhi s rohilla': 'DEE',
  'sarai rohilla': 'DEE',
  'delhi cantt': 'DEC',
  gurgaon: 'GGN',
  gurugram: 'GGN',
  faridabad: 'FDB',
  ghaziabad: 'GZB',
  noida: 'NDLS',

  // Rajasthan & North-Central Corridor (including Dholpur / Dhaulpur)
  dholpur: 'DHO',
  dhaulpur: 'DHO',
  'dholpur jn': 'DHO',
  'dhaulpur jn': 'DHO',
  morena: 'MRA',
  'jaipur jn': 'JP',
  'jaipur junction': 'JP',
  durgapura: 'DPA',
  'gandhinagar jpr': 'GADJ',
  'gandhinagar jaipur': 'GADJ',
  kanakpura: 'KKU',
  udaipur: 'UDZ',
  'udaipur city': 'UDZ',
  jodhpur: 'JU',
  'jodhpur jn': 'JU',
  bikaner: 'BKN',
  'bikaner jn': 'BKN',
  ajmer: 'AII',
  'ajmer jn': 'AII',
  beawar: 'BER',
  'marwar jn': 'MJ',
  marwar: 'MJ',
  'pali marwar': 'PMY',
  pali: 'PMY',
  kota: 'KOTA',
  'kota jn': 'KOTA',
  'sawai madhopur': 'SWM',
  'gangapur city': 'GGC',
  gangapur: 'GGC',
  'hindaun city': 'HAN',
  hindaun: 'HAN',
  bayana: 'BXN',
  'abu road': 'ABR',
  falna: 'FA',
  sikar: 'SIKR',
  churu: 'CUR',
  jhunjhunu: 'JJN',
  ringas: 'RGS',
  phulera: 'FL',
  kishangarh: 'KSG',
  bhilwara: 'BHL',
  chittaurgarh: 'COR',
  chittorgarh: 'COR',
  alwar: 'AWR',
  bharatpur: 'BTE',
  'bharatpur jn': 'BTE',
  jaisalmer: 'JSM',
  barmer: 'BME',
  nagaur: 'NGO',
  suratgarh: 'SOG',
  'shri ganganagar': 'SGNR',
  ganganagar: 'SGNR',
  hanumangarh: 'HMH',

  // UP, MP & Central Belt
  'agra cantt': 'AGC',
  'agra fort': 'AF',
  'raja ki mandi': 'RKM',
  achhnera: 'AH',
  tundla: 'TDL',
  'tundla jn': 'TDL',
  firozabad: 'FZD',
  shikohabad: 'SKB',
  etawah: 'ETW',
  aligarh: 'ALJN',
  mathura: 'MTJ',
  'mathura jn': 'MTJ',
  gwalior: 'GWL',
  'gwalior jn': 'GWL',
  jhansi: 'VGLJ',
  'virangana lakshmibai': 'VGLJ',
  'v lakshmibai jhs': 'VGLJ',
  lalitpur: 'LAR',
  bina: 'BINA',
  'bina jn': 'BINA',
  vidisha: 'BHS',
  'bhopal jn': 'BPL',
  'rani kamalapati': 'RKMP',
  habibganj: 'RKMP',
  itarsi: 'ET',
  'itarsi jn': 'ET',
  pipariya: 'PPI',
  narsinghpur: 'NU',
  khandwa: 'KNW',
  burhanpur: 'BAU',
  indore: 'INDB',
  'indore jn': 'INDB',
  ujjain: 'UJN',
  ratlam: 'RTM',
  'ratlam jn': 'RTM',
  nagda: 'NAD',
  mandsaur: 'MDS',
  neemuch: 'NMH',
  dewas: 'DWX',
  jabalpur: 'JBP',
  katni: 'KTE',
  satna: 'STA',
  rewa: 'REWA',
  maihar: 'MYR',
  'kanpur central': 'CNB',
  'prayagraj jn': 'PRYJ',
  'prayagraj junction': 'PRYJ',
  'lucknow nr': 'LKO',
  'lucknow ne': 'LJN',
  'gomti nagar': 'GTNR',
  aishbagh: 'ASH',
  'varanasi jn': 'BSB',
  'pt dd upadhyaya': 'DDU',
  mughalsarai: 'DDU',
  gorakhpur: 'GKP',
  'ayodhya dham': 'AY',
  ayodhya: 'AY',
  faizabad: 'FD',
  sultanpur: 'SLN',
  pratapgarh: 'PBH',
  jaunpur: 'JNU',
  azamgarh: 'AMH',
  ballia: 'BUI',
  mau: 'MAU',
  deoria: 'DEOS',
  basti: 'BST',
  gonda: 'GD',
  bareilly: 'BE',
  shahjahanpur: 'SPN',
  hardoi: 'HRI',
  moradabad: 'MB',
  rampur: 'RMU',
  meerut: 'MTC',
  'meerut city': 'MTC',
  muzaffarnagar: 'MOZ',
  saharanpur: 'SRE',

  // Gujarat
  'sabarmati bg': 'SBIB',
  sabarmati: 'SBIB',
  'ahmedabad jn': 'ADI',
  'ahmedabad junction': 'ADI',
  vadodara: 'BRC',
  'vadodara jn': 'BRC',
  baroda: 'BRC',
  surat: 'ST',
  navsari: 'NVS',
  vapi: 'VAPI',
  valsad: 'BL',
  bharuch: 'BH',
  ankleshwar: 'AKV',
  anand: 'ANND',
  nadiad: 'ND',
  mehsana: 'MSH',
  palanpur: 'PNU',
  rajkot: 'RJT',
  jamnagar: 'JAM',
  bhavnagar: 'BVC',
  junagadh: 'JND',
  veraval: 'VRL',
  somnath: 'SMNH',
  bhuj: 'BHUJ',
  gandhidham: 'GIMB',
  dwarka: 'DWK',
  porbandar: 'PBR',
  surendranagar: 'SUNR',

  // Haryana, Punjab, HP, J&K, Uttarakhand
  hisar: 'HSR',
  sirsa: 'SSA',
  bhiwani: 'BNW',
  rohtak: 'ROK',
  panipat: 'PNP',
  karnal: 'KUN',
  kurukshetra: 'KKDE',
  rewari: 'RE',
  'ambala cantt': 'UMB',
  ambala: 'UMB',
  chandigarh: 'CDG',
  ludhiana: 'LDH',
  amritsar: 'ASR',
  jalandhar: 'JUC',
  'jalandhar cantt': 'JRC',
  phagwara: 'PGW',
  bathinda: 'BTI',
  patiala: 'PTA',
  pathankot: 'PTK',
  'pathankot cantt': 'PTKC',
  'jammu tawi': 'JAT',
  jammu: 'JAT',
  udhampur: 'UHP',
  katra: 'SVDK',
  'shri mata vaishno devi katra': 'SVDK',
  'vaishno devi': 'SVDK',
  haridwar: 'HW',
  dehradun: 'DDN',
  roorkee: 'RK',
  rishikesh: 'RKSH',
  'yog nagari rishikesh': 'YNRK',
  haldwani: 'HDW',
  kathgodam: 'KGM',
  rudrapur: 'RUPC',

  // Maharashtra, Chhattisgarh, Goa
  pune: 'PUNE',
  'pune jn': 'PUNE',
  'pune junction': 'PUNE',
  shivajinagar: 'SVJR',
  hadapsar: 'HDP',
  lonavala: 'LNL',
  nashik: 'NK',
  'nashik road': 'NK',
  nasik: 'NK',
  manmad: 'MMR',
  bhusaval: 'BSL',
  bhusawal: 'BSL',
  jalgaon: 'JL',
  dhule: 'DHI',
  nandurbar: 'NDB',
  akola: 'AK',
  amravati: 'AMI',
  badnera: 'BD',
  wardha: 'WR',
  nagpur: 'NGP',
  chandrapur: 'CD',
  ballharshah: 'BPQ',
  gondia: 'G',
  solapur: 'SUR',
  kolhapur: 'KOP',
  miraj: 'MRJ',
  sangli: 'SLI',
  karad: 'KRD',
  satara: 'STR',
  ahmednagar: 'ANG',
  shirdi: 'SNSI',
  'sainagar shirdi': 'SNSI',
  ratnagiri: 'RN',
  kudal: 'KUDL',
  sawantwadi: 'SWV',
  aurangabad: 'AWB',
  'chhatrapati sambhajinagar': 'AWB',
  jalna: 'J',
  parbhani: 'PBN',
  nanded: 'NED',
  latur: 'LUR',
  raipur: 'R',
  'raipur jn': 'R',
  bilaspur: 'BSP',
  durg: 'DURG',
  rajnandgaon: 'RJN',
  raigarh: 'RIG',
  korba: 'KRBA',
  jagdalpur: 'JDB',
  madgaon: 'MAO',
  thivim: 'THVM',
  karmali: 'KRMI',
  'vasco da gama': 'VSG',
  vasco: 'VSG',

  // East & North-East
  howrah: 'HWH',
  'howrah jn': 'HWH',
  sealdah: 'SDAH',
  shalimar: 'SHM',
  santragachi: 'SRC',
  'patna jn': 'PNBE',
  danapur: 'DNR',
  'rajendra nagar': 'RJPB',
  patliputra: 'PPTA',
  ara: 'ARA',
  buxar: 'BXR',
  gaya: 'GAYA',
  muzaffarpur: 'MFP',
  hajipur: 'HJP',
  chhapra: 'CPR',
  siwan: 'SV',
  darbhanga: 'DBG',
  samastipur: 'SPJ',
  barauni: 'BJU',
  begusarai: 'BGS',
  khagaria: 'KGG',
  katihar: 'KIR',
  purnia: 'PRNA',
  kishanganj: 'KNE',
  bhagalpur: 'BGP',
  jamalpur: 'JMP',
  kiul: 'KIUL',
  jasidih: 'JSME',
  deoghar: 'DGHR',
  ranchi: 'RNC',
  hatia: 'HTE',
  tatanagar: 'TATA',
  jamshedpur: 'TATA',
  dhanbad: 'DHN',
  gomoh: 'GMO',
  parasनाथ: 'PNME',
  parasnath: 'PNME',
  koderma: 'KQR',
  bokaro: 'BKSC',
  'bokaro steel city': 'BKSC',
  asansol: 'ASN',
  durgapur: 'DGR',
  barddhaman: 'BWN',
  burdwan: 'BWN',
  kharagpur: 'KGP',
  malda: 'MLDT',
  'malda town': 'MLDT',
  'new jalpaiguri': 'NJP',
  siliguri: 'NJP',
  alipurduar: 'APDJ',
  'cooch behar': 'NCB',
  guwahati: 'GHY',
  kamakhya: 'KYQ',
  dibrugarh: 'DBRG',
  tinsukia: 'NTSK',
  jorhat: 'JTTN',
  dimapur: 'DMV',
  silchar: 'SCL',
  agartala: 'AGTL',
  bhubaneswar: 'BBS',
  puri: 'PURI',
  cuttack: 'CTC',
  balasore: 'BLS',
  bhadrak: 'BHC',
  rourkela: 'ROU',
  jharsuguda: 'JSG',
  sambalpur: 'SBP',
  berhampur: 'BAM',
  brahmapur: 'BAM',
  rayagada: 'RGDA',

  // South
  yesvantpur: 'YPR',
  'yesvantpur jn': 'YPR',
  'ksr bengaluru': 'SBC',
  'smvt bengaluru': 'SMVB',
  krishnarajapurm: 'KJM',
  'mgr chennai ctl': 'MAS',
  'chennai central': 'MAS',
  'chennai egmore': 'MS',
  egmore: 'MS',
  tambaram: 'TBM',
  secunderabad: 'SC',
  'secunderabad jn': 'SC',
  'hyderabad decan': 'HYB',
  kacheguda: 'KCG',
  'ernakulam jn': 'ERS',
  'ernakulam town': 'ERN',
  visakhapatnam: 'VSKP',
  vizag: 'VSKP',
  vizianagaram: 'VZM',
  srikakulam: 'CHE',
  vijayawada: 'BZA',
  tirupati: 'TPTY',
  renigunta: 'RU',
  guntur: 'GNT',
  tenali: 'TEL',
  ongole: 'OGL',
  nellore: 'NLR',
  gudur: 'GDR',
  rajahmundry: 'RJY',
  kakinada: 'CCT',
  eluru: 'EE',
  kurnool: 'KRNT',
  anantapur: 'ATP',
  dharmavaram: 'DMM',
  guntakal: 'GTL',
  kadapa: 'HX',
  warangal: 'WL',
  kazipet: 'KZJ',
  khammam: 'KMT',
  nizamabad: 'NZB',
  mysuru: 'MYS',
  mysore: 'MYS',
  mangaluru: 'MAQ',
  'mangaluru central': 'MAQ',
  'mangaluru jn': 'MAJN',
  mangalore: 'MAQ',
  udupi: 'UD',
  karwar: 'KAWR',
  hubballi: 'UBL',
  hubli: 'UBL',
  dharwad: 'DWR',
  belagavi: 'BGM',
  belgaum: 'BGM',
  davangere: 'DVG',
  shivamogga: 'SMET',
  shimoga: 'SMET',
  tumakuru: 'TK',
  tumkur: 'TK',
  hassan: 'HAS',
  hospet: 'HPT',
  hosapete: 'HPT',
  ballari: 'BAY',
  bellary: 'BAY',
  kalaburagi: 'KLBG',
  gulbarga: 'KLBG',
  raichur: 'RC',
  bidar: 'BIDR',
  coimbatore: 'CBE',
  tiruppur: 'TUP',
  madurai: 'MDU',
  dindigul: 'DG',
  tiruchirappalli: 'TPJ',
  trichy: 'TPJ',
  thanjavur: 'TJ',
  kumbakonam: 'KMU',
  mayiladuthurai: 'MV',
  villupuram: 'VM',
  virudhunagar: 'VPT',
  tirunelveli: 'TEN',
  tuticorin: 'TN',
  thoothukudi: 'TN',
  nagercoil: 'NCJ',
  kanniyakumari: 'CAPE',
  kanyakumari: 'CAPE',
  rameswaram: 'RMM',
  salem: 'SA',
  erode: 'ED',
  karur: 'KRR',
  jolarpettai: 'JTJ',
  katpadi: 'KPD',
  vellore: 'KPD',
  chengalpattu: 'CGL',
  puducherry: 'PDY',
  pondicherry: 'PDY',
  thiruvananthapuram: 'TVC',
  trivandrum: 'TVC',
  kozhikode: 'CLT',
  calicut: 'CLT',
  thrissur: 'TCR',
  trichur: 'TCR',
  palakkad: 'PGT',
  shoranur: 'SRR',
  kannur: 'CAN',
  kasaragod: 'KGQ',
  kollam: 'QLN',
  alappuzha: 'ALLP',
  alleppey: 'ALLP',
  kottayam: 'KTYM',
  chengannur: 'CNGR',
  tiruvalla: 'TRVL',
  kayamkulam: 'KYJ'
};

// --- Phonetic & Suffix Helpers for Indian Station Names ---
function stripStationSuffixes(str) {
  return (str || '')
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\b(railway|station|junction|jn|terminus|trm|term|cantt|cantonment|bg|mg|ng)\b/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function makePhoneticStationKey(str) {
  const clean = stripStationSuffixes(str);
  if (clean.length < 5) return clean;
  return clean
    .replace(/chh/g, 'ch')
    .replace(/ph/g, 'f')
    .replace(/w/g, 'v')
    .replace(/au|ou/g, 'o')
    .replace(/oo/g, 'u')
    .replace(/ee/g, 'i')
    .replace(/aa/g, 'a');
}

const PHONETIC_DIRECT_MAP = new Map();
for (const [name, code] of Object.entries(DIRECT_STATION_MAP)) {
  const pKey = makePhoneticStationKey(name);
  if (pKey && pKey.length >= 5 && !PHONETIC_DIRECT_MAP.has(pKey)) {
    PHONETIC_DIRECT_MAP.set(pKey, code);
  }
}

// --- All-India 10,733-Station Auto-Cached Index ---
let allIndiaExactNameMap = new Map();
let allIndiaPhoneticMap = new Map();
let allIndiaCodeSet = new Set(Object.values(DIRECT_STATION_MAP));
for (const cityObj of Object.values(MULTI_STATION_CITIES)) {
  for (const st of cityObj.stations) allIndiaCodeSet.add(st.code);
}
let allIndiaFetchInFlight = null;

function shouldPreferStationCode(newCode, existingCode, rawName) {
  if (!existingCode) return true;
  const newIsJn = /\b(jn|junction|central|cantt|terminus)\b/i.test(rawName || '');
  if (newCode.length < existingCode.length) return true;
  if (newCode.length === existingCode.length && newIsJn) return true;
  return false;
}

function indexAllIndiaStationPairs(pairs) {
  if (!Array.isArray(pairs) || pairs.length === 0) return;
  allIndiaExactNameMap = new Map();
  allIndiaPhoneticMap = new Map();

  for (const entry of pairs) {
    if (!Array.isArray(entry) || entry.length < 2) continue;
    const code = String(entry[0] || '').trim().toUpperCase();
    const rawName = String(entry[1] || '').trim().toLowerCase();
    if (!code || !rawName) continue;

    allIndiaCodeSet.add(code);

    const exactClean = rawName.replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim();
    const stripped = stripStationSuffixes(exactClean);

    if (exactClean && shouldPreferStationCode(code, allIndiaExactNameMap.get(exactClean), rawName)) {
      allIndiaExactNameMap.set(exactClean, code);
    }
    if (stripped && shouldPreferStationCode(code, allIndiaExactNameMap.get(stripped), rawName)) {
      allIndiaExactNameMap.set(stripped, code);
    }

    const pKey = makePhoneticStationKey(stripped || exactClean);
    if (pKey && pKey.length >= 5 && shouldPreferStationCode(code, allIndiaPhoneticMap.get(pKey), rawName)) {
      allIndiaPhoneticMap.set(pKey, code);
    }
  }
}

async function ensureAllIndiaStationsLoaded() {
  if (allIndiaExactNameMap.size > 500) return true;
  if (allIndiaFetchInFlight) return allIndiaFetchInFlight;

  allIndiaFetchInFlight = (async () => {
    try {
      const stored = await chrome.storage.local.get(['cachedIndiaStationsV1']);
      if (Array.isArray(stored.cachedIndiaStationsV1) && stored.cachedIndiaStationsV1.length > 500) {
        indexAllIndiaStationPairs(stored.cachedIndiaStationsV1);
        return true;
      }
    } catch (_) {}

    for (const url of ALL_INDIA_STATIONS_URLS) {
      try {
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), 4500);
        const resp = await fetch(url, { signal: controller.signal });
        clearTimeout(timer);
        if (!resp.ok) continue;

        const data = await resp.json();
        const rawList = Array.isArray(data)
          ? data
          : (data && typeof data === 'object' ? Object.values(data).find((v) => Array.isArray(v)) : null) || [];

        const pairs = [];
        for (const item of rawList) {
          if (!item || typeof item !== 'object') continue;
          const code = String(item.stnCode || item.code || '').trim().toUpperCase();
          const name = String(item.stnName || item.name || '').trim().toLowerCase();
          if (code && name && /^[A-Z]{1,5}$/.test(code)) {
            pairs.push([code, name]);
          }
        }

        if (pairs.length > 500) {
          indexAllIndiaStationPairs(pairs);
          await chrome.storage.local.set({ cachedIndiaStationsV1: pairs });
          return true;
        }
      } catch (_) {}
    }
    return false;
  })();

  try {
    return await allIndiaFetchInFlight;
  } finally {
    allIndiaFetchInFlight = null;
  }
}

function lookupStationInAllIndiaIndex(cleanPhrase) {
  if (!cleanPhrase) return '';
  if (allIndiaExactNameMap.has(cleanPhrase)) return allIndiaExactNameMap.get(cleanPhrase);

  const stripped = stripStationSuffixes(cleanPhrase);
  if (stripped && allIndiaExactNameMap.has(stripped)) return allIndiaExactNameMap.get(stripped);

  const pKey = makePhoneticStationKey(stripped || cleanPhrase);
  if (pKey && pKey.length >= 5 && allIndiaPhoneticMap.has(pKey)) {
    return allIndiaPhoneticMap.get(pKey);
  }
  return '';
}

let savedTrips = [];
let familyAliases = [];
let activeAlert = null;
let feedbackTimer = null;
let lastArpDateIso = '';
let istClockOffsetMs = 0;

let pendingMultiCity = { from: null, to: null };
let lastScoutedTrains = [];

// Voice recognition state
let recognition = null;
let isListening = false;
let voiceFinalTranscript = '';
let voiceSilenceTimer = null;
let shouldApplyOnVoiceEnd = false;

// --- One-Time Microphone Permission Tab Mode ---
if (IS_MIC_GRANT_TAB) {
  document.body.classList.add('mic-grant-mode');
  if (appRoot) appRoot.classList.add('hidden');
  if (micSetupCard) micSetupCard.classList.remove('hidden');

  if (grantMicNowBtn) {
    grantMicNowBtn.addEventListener('click', async () => {
      grantMicNowBtn.disabled = true;
      micSetupStatus.className = 'feedback-status';
      micSetupStatus.textContent = '';

      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        stream.getTracks().forEach((track) => track.stop());
        micSetupStatus.textContent =
          'Microphone enabled! Closing tab — open Vande Sisters and tap "🎤 Speak Trip".';
        micSetupStatus.className = 'feedback-status ok';
        setTimeout(() => window.close(), 1400);
      } catch (_) {
        grantMicNowBtn.disabled = false;
        micSetupStatus.textContent =
          'Microphone access was blocked. Click the tune/lock icon on the left side of Chrome\'s address bar above, set Microphone to "Allow", and click the button again.';
        micSetupStatus.className = 'feedback-status err';
      }
    });
  }
}

function openMicPermissionTab() {
  const url = chrome.runtime.getURL('popup.html?grantMic=1');
  if (chrome.tabs && chrome.tabs.create) {
    chrome.tabs.create({ url });
  } else {
    window.open(url, '_blank');
  }
}

function showFeedback(msg, isError = false, durationMs = 3400) {
  if (!feedbackEl) return;
  feedbackEl.textContent = msg;
  feedbackEl.className = isError ? 'feedback err' : 'feedback ok';
  if (feedbackTimer) clearTimeout(feedbackTimer);
  feedbackTimer = setTimeout(() => {
    feedbackEl.className = 'feedback';
    feedbackEl.textContent = '';
  }, durationMs);
}

function isTatkalSelected() {
  return quotaSelect.value.toUpperCase().includes('TATKAL');
}

function getMaxPassengersForQuota() {
  return isTatkalSelected() ? MAX_PASSENGERS_TATKAL : MAX_PASSENGERS_GENERAL;
}

function isoToDdMmYyyy(iso) {
  const m = (iso || '').trim().match(/^(\d{4})-(\d{2})-(\d{2})$/);
  return m ? `${m[3]}/${m[2]}/${m[1]}` : '';
}

function anyDateToIso(dateStr) {
  const parts = (dateStr || '').trim().split(/[\/\-]/);
  if (parts.length !== 3) return '';
  let y, m, d;
  if (parts[0].length === 4) {
    [y, m, d] = parts;
  } else {
    [d, m, y] = parts;
  }
  const day = parseInt(d, 10);
  const mon = parseInt(m, 10);
  const yr = parseInt(y, 10);
  if (!day || !mon || !yr || day > 31 || mon > 12 || yr < 2020) return '';
  return `${yr}-${String(mon).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}

function normalizeFoodPreference(raw) {
  const s = (raw || '').trim().toLowerCase().replace(/[^a-z0-9]/g, '');
  if (!s) return 'WANT_FOOD';
  if (s === 'no' || s === 'nofood' || s === 'skipfood' || s === 'withoutfood' || s === 'false') {
    return 'NO_FOOD';
  }
  return 'WANT_FOOD';
}

function normalizePaymentMethod(raw) {
  const s = (raw || '').trim().toLowerCase().replace(/[^a-z0-9]/g, '');
  if (!s) return 'QR_SCAN';
  if (s.includes('netbank') || s.includes('nb')) return 'NETBANKING';
  if (s.includes('credit') || s.includes('card') || s.includes('ipay')) return 'CREDIT_CARD';
  if (s.includes('wallet')) return 'E_WALLET';
  if (s.includes('qr') || s.includes('upi') || s.includes('paytm')) return 'QR_SCAN';
  return 'QR_SCAN';
}

function normalizeNetbankingBank(raw) {
  const clean = (raw || '').trim().toLowerCase().replace(/[^a-z0-9]/g, '');
  if (!clean) return '';
  const match = NETBANKING_BANKS.find((b) => {
    const bc = b.toLowerCase().replace(/[^a-z0-9]/g, '');
    return bc === clean || bc.includes(clean) || clean.includes(bc);
  });
  return match || '';
}

function updatePaymentUI() {
  const method = paymentMethodSelect.value;
  const isNetbanking = method === 'NETBANKING';
  netbankingBankWrap.classList.toggle('hidden', !isNetbanking);

  paymentHint.className = 'hint';
  if (method === 'QR_SCAN') {
    paymentHint.textContent = 'Selects BHIM/UPI -> Multiple Payment Service -> Paytm QR.';
  } else if (method === 'CREDIT_CARD') {
    paymentHint.textContent = 'Selects Cards/Wallets -> IRCTC iPay -> IRCTC iPay New -> Pay & Book.';
  } else if (method === 'NETBANKING') {
    paymentHint.textContent = 'Selects Cards/Wallets -> Netbanking -> your chosen bank -> Pay & Book.';
  } else if (method === 'E_WALLET') {
    paymentHint.className = 'hint ewallet-note';
    paymentHint.textContent = 'Uses IRCTC e-Wallet. If balance is insufficient, it automatically routes to Credit Card (IRCTC iPay).';
  }

  if (foodHint) {
    foodHint.textContent =
      foodPrefSelect.value === 'NO_FOOD'
        ? 'On catering trains: ticks "I don\'t want Food/Beverages" & clicks OK.'
        : 'On catering trains: keeps default Master List food preference.';
  }
}

// --- IST Date Helpers ---
function getIstBaseYmd() {
  const nowIstMs = Date.now() + istClockOffsetMs;
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  }).formatToParts(new Date(nowIstMs));

  return {
    y: parseInt(parts.find((p) => p.type === 'year').value, 10),
    m: parseInt(parts.find((p) => p.type === 'month').value, 10),
    d: parseInt(parts.find((p) => p.type === 'day').value, 10)
  };
}

function getIstDateParts(offsetDays = 0) {
  const { y, m, d } = getIstBaseYmd();
  const targetUtc = new Date(Date.UTC(y, m - 1, d + offsetDays));
  const ty = targetUtc.getUTCFullYear();
  const tm = String(targetUtc.getUTCMonth() + 1).padStart(2, '0');
  const td = String(targetUtc.getUTCDate()).padStart(2, '0');

  return { iso: `${ty}-${tm}-${td}`, formatted: `${td}/${tm}/${ty}`, dayOfWeek: targetUtc.getUTCDay() };
}

function computeTodayArpDate() {
  return getIstDateParts(60);
}

function updateArpDateStrip() {
  const showArp = !isTatkalSelected() && modeSelect.value.toUpperCase() === 'ARP';
  if (!showArp) {
    arpDateStrip.classList.add('hidden');
    return;
  }
  const arp = computeTodayArpDate();
  lastArpDateIso = arp.iso;
  arpDateText.textContent = `Today's 60-Day ARP Date: ${arp.formatted}`;
  arpDateStrip.classList.remove('hidden');
}

// --- Multi-Station City Chips UI & Deterministic All-India Station Resolver ---
function clearStationChips(side) {
  pendingMultiCity[side] = null;
  const wrap = side === 'from' ? fromStationChipsWrap : toStationChipsWrap;
  const container = side === 'from' ? fromStationChips : toStationChips;
  const inp = side === 'from' ? fromInput : toInput;
  if (wrap) wrap.classList.add('hidden');
  if (container) container.replaceChildren();
  if (inp) inp.classList.remove('needs-station-pick');
}

function showStationChipsForCity(side, cityInfo, autoPickedCode = '') {
  pendingMultiCity[side] = cityInfo;
  const wrap = side === 'from' ? fromStationChipsWrap : toStationChipsWrap;
  const label = side === 'from' ? fromStationChipsLabel : toStationChipsLabel;
  const container = side === 'from' ? fromStationChips : toStationChips;
  const inp = side === 'from' ? fromInput : toInput;
  if (!wrap || !container || !inp) return;

  container.replaceChildren();
  const dirLabel = side === 'from' ? 'From' : 'To';
  label.textContent = autoPickedCode
    ? `${cityInfo.cityLabel} (${dirLabel}) — matched ${autoPickedCode} from Saved Trips (or tap another):`
    : `Pick ${cityInfo.cityLabel} (${dirLabel}) station (or click 🔍 Trains):`;

  if (!autoPickedCode) {
    inp.value = '';
    inp.classList.add('needs-station-pick');
  } else {
    inp.value = autoPickedCode;
    inp.classList.remove('needs-station-pick');
  }

  for (const st of cityInfo.stations) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'station-chip';
    btn.textContent = st.code;
    btn.title = `${st.code} — ${st.name}`;
    btn.addEventListener('click', () => {
      inp.value = st.code;
      clearStationChips(side);
      autoSaveDraft();
      showFeedback(`${dirLabel} Station set to ${st.code} (${st.name})`);
    });
    container.appendChild(btn);
  }

  wrap.classList.remove('hidden');
}

function findSavedTripStationForCity(cityInfo, trainNumber, side) {
  const cleanTrain = (trainNumber || '').trim();
  if (!cleanTrain || !Array.isArray(savedTrips)) return '';
  const validCodes = new Set(cityInfo.stations.map((s) => s.code));

  for (const trip of savedTrips) {
    if (!trip || !trip.plan) continue;
    if (String(trip.plan.trainNumber || '').trim() !== cleanTrain) continue;
    const candidate = (side === 'from' ? trip.plan.fromStation : trip.plan.toStation || '').toUpperCase();
    if (validCodes.has(candidate)) return candidate;
  }
  return '';
}

function resolvePlacePhrase(rawPhrase) {
  const clean = (rawPhrase || '')
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  if (!clean) return null;

  // 1. Multi-station city match (e.g. Mumbai, Delhi, Jaipur, Kolkata, Bengaluru, etc.)
  if (MULTI_STATION_CITIES[clean]) {
    return { kind: 'multi', city: MULTI_STATION_CITIES[clean] };
  }

  // 2. Direct built-in station match (e.g. Dholpur, Dhaulpur -> DHO, Bandra -> BDTS, Morena -> MRA)
  if (DIRECT_STATION_MAP[clean]) {
    return { kind: 'direct', code: DIRECT_STATION_MAP[clean] };
  }

  const stripped = stripStationSuffixes(clean);
  if (stripped) {
    if (MULTI_STATION_CITIES[stripped]) {
      return { kind: 'multi', city: MULTI_STATION_CITIES[stripped] };
    }
    if (DIRECT_STATION_MAP[stripped]) {
      return { kind: 'direct', code: DIRECT_STATION_MAP[stripped] };
    }
  }

  // 3. Phonetic built-in match (e.g. Dhaulpur <-> Dholpur, Chittaurgarh <-> Chittorgarh)
  const pKey = makePhoneticStationKey(stripped || clean);
  if (pKey && pKey.length >= 5 && PHONETIC_DIRECT_MAP.has(pKey)) {
    return { kind: 'direct', code: PHONETIC_DIRECT_MAP.get(pKey) };
  }

  // 4. All-India 10,733-station cached dataset match (exact, stripped, and phonetic)
  const cachedCode = lookupStationInAllIndiaIndex(clean);
  if (cachedCode) {
    return { kind: 'direct', code: cachedCode };
  }

  // 5. Direct IRCTC station code (e.g. BRC, DHO, MMCT, JP)
  const upperSingle = clean.toUpperCase();
  if (/^[A-Z]{1,5}$/.test(upperSingle) && (allIndiaCodeSet.has(upperSingle) || clean.length <= 4)) {
    return { kind: 'direct', code: upperSingle };
  }

  // 6. Sub-phrase scan inside longer phrase (e.g. "mumbai city" -> Mumbai)
  const words = (stripped || clean).split(' ').filter(Boolean);
  for (let len = Math.min(4, words.length); len >= 1; len--) {
    for (let start = 0; start + len <= words.length; start++) {
      const sub = words.slice(start, start + len).join(' ');
      if (MULTI_STATION_CITIES[sub]) return { kind: 'multi', city: MULTI_STATION_CITIES[sub] };
      if (DIRECT_STATION_MAP[sub]) return { kind: 'direct', code: DIRECT_STATION_MAP[sub] };
      const subCached = lookupStationInAllIndiaIndex(sub);
      if (subCached) return { kind: 'direct', code: subCached };
      const subP = makePhoneticStationKey(sub);
      if (subP && subP.length >= 5 && PHONETIC_DIRECT_MAP.has(subP)) {
        return { kind: 'direct', code: PHONETIC_DIRECT_MAP.get(subP) };
      }
    }
  }

  // 7. Never silently drop an explicit spoken station name & leave stale MMCT behind
  return { kind: 'unverified', rawName: (stripped || clean).toUpperCase() };
}

function applyResolvedPlaceToSide(side, resolvedObj, trainNumber) {
  const inp = side === 'from' ? fromInput : toInput;
  if (!resolvedObj) return false;

  if (resolvedObj.kind === 'direct') {
    clearStationChips(side);
    inp.value = resolvedObj.code;
    return true;
  }

  if (resolvedObj.kind === 'multi') {
    const savedCode = findSavedTripStationForCity(resolvedObj.city, trainNumber, side);
    showStationChipsForCity(side, resolvedObj.city, savedCode);
    return true;
  }

  if (resolvedObj.kind === 'unverified') {
    clearStationChips(side);
    inp.value = resolvedObj.rawName;
    inp.classList.add('needs-station-pick');
    // Trigger background 10,733-station load and auto-resolve as soon as ready
    ensureAllIndiaStationsLoaded().then((loaded) => {
      if (!loaded) return;
      const currentVal = inp.value.trim().toLowerCase();
      const code = lookupStationInAllIndiaIndex(currentVal);
      if (code) {
        inp.value = code;
        inp.classList.remove('needs-station-pick');
        autoSaveDraft();
      }
    });
    return true;
  }

  return false;
}

function handleManualStationInputCheck(side) {
  const inp = side === 'from' ? fromInput : toInput;
  const raw = inp.value.trim().toLowerCase().replace(/\s+/g, ' ');
  if (!raw) {
    if (!pendingMultiCity[side]) clearStationChips(side);
    return;
  }

  const resolved = resolvePlacePhrase(raw);
  if (resolved && resolved.kind === 'multi') {
    applyResolvedPlaceToSide(side, resolved, trainInput.value);
    autoSaveDraft();
    return;
  }
  if (resolved && resolved.kind === 'direct') {
    inp.value = resolved.code;
    clearStationChips(side);
    autoSaveDraft();
    return;
  }

  pendingMultiCity[side] = null;
}

function resolveScrapedStationToCode(scrapedName, sideFallbackCode = '') {
  const raw = (scrapedName || '').trim();
  if (!raw) return sideFallbackCode;

  const parenCode = raw.match(/\(([A-Z]{1,5})\)/);
  if (parenCode) return parenCode[1];

  const resolved = resolvePlacePhrase(raw);
  if (resolved && resolved.kind === 'direct') return resolved.code;
  if (resolved && resolved.kind === 'multi') return resolved.city.stations[0].code;

  for (const cityObj of Object.values(MULTI_STATION_CITIES)) {
    const stripped = stripStationSuffixes(raw);
    for (const st of cityObj.stations) {
      const stLower = st.name.toLowerCase();
      if (raw.toLowerCase().includes(stLower) || (stripped && stLower.includes(stripped))) {
        return st.code;
      }
    }
  }

  return sideFallbackCode;
}

function getEffectiveSearchStationCode(side, avoidCode = '') {
  const inp = side === 'from' ? fromInput : toInput;
  const val = inp.value.trim().toUpperCase();
  if (val && !MULTI_STATION_CITIES[val.toLowerCase()]) {
    const resolved = resolvePlacePhrase(val);
    if (resolved && resolved.kind === 'direct') return resolved.code;
    return val;
  }
  if (pendingMultiCity[side] && pendingMultiCity[side].stations.length > 0) {
    const distinct = pendingMultiCity[side].stations.find((s) => s.code !== avoidCode);
    return distinct ? distinct.code : pendingMultiCity[side].stations[0].code;
  }
  return '';
}

// --- Stage 3 (#3 & #6): Live IRCTC Tab Bridge, Train Finder & Seat/Quota Advisor ---
function setScoutStatus(msg, isError = false) {
  if (!scoutStatus) return;
  if (!msg) {
    scoutStatus.className = 'scout-status';
    scoutStatus.textContent = '';
    return;
  }
  scoutStatus.textContent = msg;
  scoutStatus.className = isError ? 'scout-status open err' : 'scout-status open';
}

function queryTabsAsync(queryInfo) {
  return new Promise((resolve) => {
    try {
      chrome.tabs.query(queryInfo, (tabs) => resolve(Array.isArray(tabs) ? tabs : []));
    } catch (_) {
      resolve([]);
    }
  });
}

function sendTabMessageAsync(tabId, payload) {
  return new Promise((resolve) => {
    try {
      chrome.tabs.sendMessage(tabId, payload, (resp) => {
        if (chrome.runtime.lastError) {
          resolve({ __connError: chrome.runtime.lastError.message });
        } else {
          resolve(resp || { ok: false, error: 'No response from IRCTC tab.' });
        }
      });
    } catch (e) {
      resolve({ __connError: String(e) });
    }
  });
}

function waitForTabComplete(tabId, timeoutMs = 8000) {
  return new Promise((resolve) => {
    const start = Date.now();
    const timer = setInterval(() => {
      if (Date.now() - start > timeoutMs) {
        clearInterval(timer);
        resolve(false);
        return;
      }
      chrome.tabs.get(tabId, (tab) => {
        if (chrome.runtime.lastError || !tab) {
          clearInterval(timer);
          resolve(false);
          return;
        }
        if (tab.status === 'complete') {
          clearInterval(timer);
          setTimeout(() => resolve(true), 600);
        }
      });
    }, 250);
  });
}

async function getOrOpenIrctcTab() {
  const tabs = await queryTabsAsync({ url: 'https://*.irctc.co.in/*' });
  if (tabs.length > 0) {
    return tabs.find((t) => t.active) || tabs[0];
  }

  return new Promise((resolve) => {
    chrome.tabs.create({ url: 'https://www.irctc.co.in/nget/train-search', active: false }, async (newTab) => {
      if (!newTab || !newTab.id) {
        resolve(null);
        return;
      }
      await waitForTabComplete(newTab.id, 9000);
      resolve(newTab);
    });
  });
}

async function sendScoutRequestToIrctc(payload) {
  setScoutStatus('Connecting to IRCTC tab...');
  const tab = await getOrOpenIrctcTab();
  if (!tab || !tab.id) {
    return { ok: false, error: 'Could not open irctc.co.in tab.' };
  }

  let resp = await sendTabMessageAsync(tab.id, payload);
  if (resp && resp.__connError) {
    setScoutStatus('Refreshing IRCTC tab once to connect...');
    chrome.tabs.reload(tab.id);
    await waitForTabComplete(tab.id, 8500);
    resp = await sendTabMessageAsync(tab.id, payload);
    if (resp && resp.__connError) {
      return { ok: false, error: 'Refresh your open irctc.co.in tab once (F5) and try again.' };
    }
  }
  return resp;
}

function matchesDepartureTimeBucket(depTime, bucket) {
  if (!bucket || bucket === 'ANY' || !depTime) return true;
  const m = depTime.match(/^(\d{2}):(\d{2})$/);
  if (!m) return true;
  const hour = parseInt(m[1], 10);
  if (bucket === 'MORNING') return hour >= 5 && hour < 12;
  if (bucket === 'AFTERNOON') return hour >= 12 && hour < 17;
  if (bucket === 'EVENING') return hour >= 17 && hour < 21;
  if (bucket === 'NIGHT') return hour >= 21 || hour < 5;
  return true;
}

function renderTrainFinderResults(trains) {
  trainResultsList.replaceChildren();
  const bucket = timeFilterSelect ? timeFilterSelect.value : 'ANY';
  const filtered = (trains || []).filter((t) => matchesDepartureTimeBucket(t.depTime, bucket));

  if (filtered.length === 0) {
    trainResultsList.classList.remove('open');
    if (trains && trains.length > 0) {
      setScoutStatus(`Found ${trains.length} train(s), but none in that time slot — switch filter to "Any Time".`, true);
    }
    return;
  }

  const bucketName = bucket === 'ANY' ? '' : ` ${bucket.toLowerCase()}`;
  setScoutStatus(`Found ${filtered.length}${bucketName} train(s) on IRCTC — tap Use or Seats:`);

  for (const tr of filtered) {
    const fallbackFrom = getEffectiveSearchStationCode('from');
    const fallbackTo = getEffectiveSearchStationCode('to', fallbackFrom);
    const resolvedFrom = resolveScrapedStationToCode(tr.fromName, fallbackFrom);
    const resolvedTo = resolveScrapedStationToCode(tr.toName, fallbackTo);

    const item = document.createElement('div');
    item.className = 'train-item';

    const mainDiv = document.createElement('div');
    mainDiv.className = 'train-item-main';

    const titleDiv = document.createElement('div');
    titleDiv.className = 'train-item-title';
    titleDiv.textContent = `${tr.trainNumber} · ${tr.trainName}`;
    titleDiv.title = `${tr.trainNumber} ${tr.trainName}`;

    const subDiv = document.createElement('div');
    subDiv.className = 'train-item-sub';
    const timePart = tr.depTime && tr.arrTime ? `${tr.depTime} → ${tr.arrTime}` : 'Timings on IRCTC';
    const routePart = resolvedFrom && resolvedTo ? ` (${resolvedFrom}→${resolvedTo})` : '';
    const clsPart = tr.classes && tr.classes.length > 0 ? ` · ${tr.classes.join(', ')}` : '';
    subDiv.textContent = `${timePart}${routePart}${clsPart}`;

    mainDiv.append(titleDiv, subDiv);

    const btnsDiv = document.createElement('div');
    btnsDiv.className = 'train-item-btns';

    const useBtn = document.createElement('button');
    useBtn.type = 'button';
    useBtn.className = 'btn-xs btn-blue';
    useBtn.textContent = 'Use';
    useBtn.title = 'Fill Train No. & Stations into form';
    useBtn.addEventListener('click', () => {
      trainInput.value = tr.trainNumber;
      if (resolvedFrom) {
        fromInput.value = resolvedFrom;
        clearStationChips('from');
      }
      if (resolvedTo) {
        toInput.value = resolvedTo;
        clearStationChips('to');
      }
      if (tr.classes && tr.classes.length > 0 && !tr.classes.includes(classSelect.value)) {
        const preferredOrder = ['3A', '3E', '2A', 'CC', 'SL', '1A', 'EC', '2S'];
        const bestMatch = preferredOrder.find((c) => tr.classes.includes(c)) || tr.classes[0];
        setSelectValueSafe(classSelect, bestMatch, classSelect.value);
        syncBackupClassOptions();
      }
      autoSaveDraft();
      showFeedback(`Selected Train ${tr.trainNumber} (${resolvedFrom || '?'} → ${resolvedTo || '?'})`);
    });

    const seatsBtn = document.createElement('button');
    seatsBtn.type = 'button';
    seatsBtn.className = 'btn-xs btn-light';
    seatsBtn.textContent = 'Seats';
    seatsBtn.title = 'Check live seat availability across classes';
    seatsBtn.addEventListener('click', () => {
      trainInput.value = tr.trainNumber;
      if (resolvedFrom) {
        fromInput.value = resolvedFrom;
        clearStationChips('from');
      }
      if (resolvedTo) {
        toInput.value = resolvedTo;
        clearStationChips('to');
      }
      autoSaveDraft();
      runLiveSeatAndQuotaCheck(tr.trainNumber);
    });

    btnsDiv.append(useBtn, seatsBtn);
    item.append(mainDiv, btnsDiv);
    trainResultsList.appendChild(item);
  }

  trainResultsList.classList.add('open');
}

function classifySeatStatus(statusStr) {
  const s = (statusStr || '').toUpperCase();
  if (!s) return { tier: 'other', count: 0 };
  if (s.includes('REGRET') || s.includes('NOT AVAILABLE') || s.includes('CANCELLED') || s.includes('DEPARTED')) {
    return { tier: 'dead', count: 0 };
  }
  if (s.includes('AVAILABLE') || s.includes('CURR_AVBL') || /\bAVL\b/.test(s)) {
    const m = s.match(/(\d+)/);
    return { tier: 'avl', count: m ? parseInt(m[1], 10) : 1 };
  }
  if (s.includes('RAC')) {
    const m = s.match(/RAC\s*(\d+)/);
    return { tier: 'rac', count: m ? parseInt(m[1], 10) : 99 };
  }
  if (s.includes('WL')) {
    const allNums = Array.from(s.matchAll(/(\d+)/g)).map((m) => parseInt(m[1], 10));
    const latestWl = allNums.length > 0 ? allNums[allNums.length - 1] : 999;
    return { tier: 'wl', count: latestWl };
  }
  return { tier: 'other', count: 999 };
}

function buildProbeClassOrder(mainCls) {
  const priorityMap = {
    '3A': ['3A', '3E', '2A', 'SL'],
    '3E': ['3E', '3A', '2A', 'SL'],
    '2A': ['2A', '3A', '1A', '3E'],
    '1A': ['1A', '2A', '3A'],
    SL: ['SL', '3E', '3A', '2S'],
    CC: ['CC', 'EC', '2S', '3A'],
    EC: ['EC', 'CC', '2A'],
    '2S': ['2S', 'SL', 'CC', '3E']
  };
  return priorityMap[mainCls] || [mainCls, '3A', '3E', '2A', 'SL'];
}

function renderSeatAndQuotaAdvice(data) {
  seatAdviceBox.replaceChildren();
  const results = Array.isArray(data && data.results) ? data.results : [];
  if (results.length === 0) {
    seatAdviceBox.classList.remove('open');
    return;
  }

  const pillsWrap = document.createElement('div');
  pillsWrap.className = 'seat-pills';

  const analyzed = results.map((r) => {
    const info = classifySeatStatus(r.status);
    return { ...r, ...info };
  });

  for (const item of analyzed) {
    const pill = document.createElement('span');
    const clsTag =
      item.tier === 'avl' ? 'avl' : item.tier === 'rac' ? 'rac' : item.tier === 'wl' || item.tier === 'dead' ? 'wl' : '';
    pill.className = `seat-pill ${clsTag}`.trim();
    const fareTxt = item.fare ? ` (${item.fare})` : '';
    pill.textContent = `${item.travelClass}: ${item.status}${fareTxt}`;
    pillsWrap.appendChild(pill);
  }
  seatAdviceBox.appendChild(pillsWrap);

  const mainCls = classSelect.value.toUpperCase();
  const mainEntry = analyzed.find((a) => a.travelClass === mainCls);
  const confirmedOthers = analyzed.filter((a) => a.travelClass !== mainCls && a.tier === 'avl');
  const racOthers = analyzed.filter((a) => a.travelClass !== mainCls && a.tier === 'rac');

  const adviceText = document.createElement('div');
  const actionsWrap = document.createElement('div');
  actionsWrap.className = 'seat-actions';

  if (mainEntry && mainEntry.tier === 'avl') {
    const bestBackup = confirmedOthers[0] || racOthers[0];
    adviceText.textContent = bestBackup
      ? `${mainCls} has confirmed seats (${mainEntry.status})! You can also set ${bestBackup.travelClass} (${bestBackup.status}) as Backup Class.`
      : `${mainCls} has confirmed seats (${mainEntry.status}) on Train ${data.trainNumber}. Ready to Arm!`;

    if (bestBackup && !isTatkalSelected() && backupClassSelect.value !== bestBackup.travelClass) {
      const bkBtn = document.createElement('button');
      bkBtn.type = 'button';
      bkBtn.className = 'btn-xs btn-blue';
      bkBtn.textContent = `Set ${bestBackup.travelClass} as Backup`;
      bkBtn.addEventListener('click', () => {
        syncBackupClassOptions(bestBackup.travelClass);
        autoSaveDraft();
        showFeedback(`Backup Class set to ${bestBackup.travelClass}`);
      });
      actionsWrap.appendChild(bkBtn);
    }
  } else if (confirmedOthers.length > 0 || racOthers.length > 0) {
    const bestAlt = confirmedOthers[0] || racOthers[0];
    const mainStatusLabel = mainEntry ? mainEntry.status : 'unavailable';
    adviceText.textContent = `${mainCls} is ${mainStatusLabel}, while ${bestAlt.travelClass} has ${bestAlt.status} on Train ${data.trainNumber}!`;

    const switchBtn = document.createElement('button');
    switchBtn.type = 'button';
    switchBtn.className = 'btn-xs btn-blue';
    switchBtn.textContent = `Switch Main to ${bestAlt.travelClass}`;
    switchBtn.addEventListener('click', () => {
      setSelectValueSafe(classSelect, bestAlt.travelClass, classSelect.value);
      syncBackupClassOptions();
      autoSaveDraft();
      showFeedback(`Main Class switched to ${bestAlt.travelClass}!`);
    });
    actionsWrap.appendChild(switchBtn);

    if (!isTatkalSelected()) {
      const backupBtn = document.createElement('button');
      backupBtn.type = 'button';
      backupBtn.className = 'btn-xs btn-light';
      backupBtn.textContent = `Keep ${mainCls} + Backup ${bestAlt.travelClass}`;
      backupBtn.addEventListener('click', () => {
        syncBackupClassOptions(bestAlt.travelClass);
        autoSaveDraft();
        showFeedback(`Backup Class set to ${bestAlt.travelClass}`);
      });
      actionsWrap.appendChild(backupBtn);
    }
  } else {
    const currQuota = (data.quota || quotaSelect.value).toUpperCase();
    if (currQuota === 'GENERAL') {
      adviceText.textContent =
        'All checked General classes are waitlisted/unavailable. Traveling with seniors or ladies? Check another quota for hidden confirmed berths:';

      const srBtn = document.createElement('button');
      srBtn.type = 'button';
      srBtn.className = 'btn-xs btn-amber';
      srBtn.textContent = 'Check Sr. Citizen Quota';
      srBtn.addEventListener('click', () => {
        setSelectValueSafe(quotaSelect, 'LOWER BERTH/SR.CITIZEN', 'GENERAL');
        enforcePassengerLimit(false);
        syncBackupClassOptions();
        autoSaveDraft();
        runLiveSeatAndQuotaCheck(data.trainNumber);
      });

      const ladiesBtn = document.createElement('button');
      ladiesBtn.type = 'button';
      ladiesBtn.className = 'btn-xs btn-light';
      ladiesBtn.textContent = 'Check Ladies Quota';
      ladiesBtn.addEventListener('click', () => {
        setSelectValueSafe(quotaSelect, 'LADIES', 'GENERAL');
        enforcePassengerLimit(false);
        syncBackupClassOptions();
        autoSaveDraft();
        runLiveSeatAndQuotaCheck(data.trainNumber);
      });

      actionsWrap.append(srBtn, ladiesBtn);
    } else {
      adviceText.textContent = `No confirmed seats in ${currQuota} quota on Train ${data.trainNumber}. Try another train above or tomorrow's Tatkal.`;
    }
  }

  seatAdviceBox.appendChild(adviceText);
  if (actionsWrap.children.length > 0) {
    seatAdviceBox.appendChild(actionsWrap);
  }
  seatAdviceBox.classList.add('open');
}

async function runLiveTrainScout() {
  await ensureAllIndiaStationsLoaded();
  handleManualStationInputCheck('from');
  handleManualStationInputCheck('to');

  const fromCode = getEffectiveSearchStationCode('from');
  const toCode = getEffectiveSearchStationCode('to', fromCode);
  const travelDate = isoToDdMmYyyy(dateInput.value);
  const quota = quotaSelect.value.toUpperCase();

  if (!fromCode || !toCode) {
    setScoutStatus('Enter From and To stations first before scouting trains.', true);
    return;
  }
  if (fromCode === toCode) {
    setScoutStatus(`From and To stations are both "${fromCode}" — update one station first.`, true);
    return;
  }
  if (!travelDate) {
    setScoutStatus('Select a Journey Date first before scouting trains.', true);
    return;
  }

  scoutTrainsBtn.disabled = true;
  checkSeatsBtn.disabled = true;
  seatAdviceBox.classList.remove('open');
  setScoutStatus(`Scouting ${fromCode} → ${toCode} trains on IRCTC...`);

  try {
    const resp = await sendScoutRequestToIrctc({
      type: 'VANDE_SCOUT_TRAINS',
      fromStation: fromCode,
      toStation: toCode,
      travelDate,
      quota
    });

    if (!resp || !resp.ok) {
      setScoutStatus((resp && resp.error) || 'Could not read trains from IRCTC.', true);
      return;
    }

    lastScoutedTrains = resp.trains || [];
    renderTrainFinderResults(lastScoutedTrains);
  } finally {
    scoutTrainsBtn.disabled = false;
    checkSeatsBtn.disabled = false;
  }
}

async function runLiveSeatAndQuotaCheck(overrideTrainNo = '') {
  await ensureAllIndiaStationsLoaded();
  handleManualStationInputCheck('from');
  handleManualStationInputCheck('to');

  const targetTrain = (overrideTrainNo || trainInput.value || '').trim();
  const travelDate = isoToDdMmYyyy(dateInput.value);
  if (!targetTrain) {
    setScoutStatus('Enter a Train No. first — or tap "🔍 Trains" to pick one.', true);
    return;
  }
  if (!travelDate) {
    setScoutStatus('Select a Journey Date first before checking seats.', true);
    return;
  }

  const fromCode = getEffectiveSearchStationCode('from');
  const toCode = getEffectiveSearchStationCode('to', fromCode);
  const mainCls = classSelect.value.toUpperCase();
  const classesToProbe = buildProbeClassOrder(mainCls);
  const quota = quotaSelect.value.toUpperCase();

  scoutTrainsBtn.disabled = true;
  checkSeatsBtn.disabled = true;
  setScoutStatus(`Checking live ${quota} seats on Train ${targetTrain}...`);

  try {
    const resp = await sendScoutRequestToIrctc({
      type: 'VANDE_CHECK_SEATS',
      trainNumber: targetTrain,
      travelDate,
      fromStation: fromCode,
      toStation: toCode,
      quota,
      classesToProbe
    });

    if (!resp || !resp.ok) {
      setScoutStatus((resp && resp.error) || 'Could not check seats on IRCTC.', true);
      return;
    }

    setScoutStatus(`Live seat check for Train ${targetTrain} (${quota}):`);
    renderSeatAndQuotaAdvice(resp);
  } finally {
    scoutTrainsBtn.disabled = false;
    checkSeatsBtn.disabled = false;
  }
}

// --- Stage 2 (#2): Voice-to-Form & Everyday English/Hinglish Parser ---
function escapeRegex(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

const ROUTE_STOP_TOKENS = new Set([
  'on', 'in', 'at', 'for', 'by', 'via', 'using', 'with', 'without', 'train', 'trains', 'number', 'no',
  'ticket', 'tickets', 'seat', 'seats', 'berth', 'berths', 'date', 'today', 'aaj', 'tomorrow', 'tmrw',
  'kal', 'parso', 'parson', 'day', 'next', 'this', 'coming', 'agle', 'jan', 'january', 'feb', 'february',
  'mar', 'march', 'apr', 'april', 'may', 'jun', 'june', 'jul', 'july', 'aug', 'august', 'sep', 'sept',
  'september', 'oct', 'october', 'nov', 'november', 'dec', 'december', 'monday', 'tuesday', 'wednesday',
  'thursday', 'friday', 'saturday', 'sunday', 'morning', 'subah', 'afternoon', 'dopahar', 'evening',
  'shaam', 'night', 'overnight', 'raat', 'tatkal', 'premium', 'arp', 'normal', 'general', 'ladies',
  'senior', 'citizen', 'quota', 'mode', 'class', 'backup', 'ac', 'sleeper', 'chair', 'economy',
  'executive', 'tier', 'sl', 'cc', 'ec', 'skip', 'want', 'food', 'khana', 'bina', 'pay', 'payment',
  'qr', 'upi', 'paytm', 'gpay', 'phonepe', 'bhim', 'card', 'credit', 'debit', 'wallet', 'ewallet',
  'netbanking', 'bank', 'same', 'lower', 'passengers', 'passenger', 'ke', 'liye', 'mein', 'me', 'ko',
  'tak', 'aur', 'and', 'karo', 'karni', 'hai', 'chahiye', 'please'
]);

const FROM_BACKWARD_STOP_TOKENS = new Set([
  ...ROUTE_STOP_TOKENS,
  'from', 'book', 'booking', 'find', 'search', 'show', 'which', 'get', 'need', 'ka', 'ki'
]);

function extractCleanFromPhrase(rawLeft) {
  const clean = (rawLeft || '')
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  if (!clean) return '';

  const fromParts = clean.split(/\bfrom\b/i);
  if (fromParts.length > 1) {
    const afterLastFrom = fromParts[fromParts.length - 1].trim();
    if (afterLastFrom) return afterLastFrom;
  }

  const tokens = clean.split(' ').filter(Boolean);
  const collected = [];
  for (let i = tokens.length - 1; i >= 0; i--) {
    const tok = tokens[i];
    if (/\d/.test(tok) || FROM_BACKWARD_STOP_TOKENS.has(tok)) break;
    collected.unshift(tok);
    if (collected.length >= 5) break;
  }
  return collected.join(' ');
}

function extractCleanToPhrase(rawRight) {
  const clean = (rawRight || '')
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  if (!clean) return '';

  const tokens = clean.split(' ').filter(Boolean);
  const collected = [];
  for (const tok of tokens) {
    if (/\d/.test(tok) || ROUTE_STOP_TOKENS.has(tok)) break;
    collected.push(tok);
    if (collected.length >= 5) break;
  }
  return collected.join(' ');
}

function extractRouteFromSpeech(text) {
  const patterns = [
    /\bfrom\s+(.+?)\s+\bto\b\s+(.+)/i,
    /(.+?)\s+\bse\b\s+(.+)/i,
    /(.+?)\s+\bto\b\s+(.+)/i
  ];

  for (const re of patterns) {
    const m = text.match(re);
    if (!m) continue;
    const fromPhrase = extractCleanFromPhrase(m[1]);
    const toPhrase = extractCleanToPhrase(m[2]);
    const fromPlace = fromPhrase ? resolvePlacePhrase(fromPhrase) : null;
    const toPlace = toPhrase ? resolvePlacePhrase(toPhrase) : null;
    if (fromPlace || toPlace) {
      return { fromPlace, toPlace, fromPhrase, toPhrase };
    }
  }

  return { fromPlace: null, toPlace: null, fromPhrase: '', toPhrase: '' };
}

function extractSpokenDate(text) {
  const lower = text.toLowerCase();

  const numDate = lower.match(/\b(\d{1,2}[\/\-]\d{1,2}[\/\-]20\d{2}|20\d{2}[\/\-]\d{1,2}[\/\-]\d{1,2})\b/);
  if (numDate) {
    const iso = anyDateToIso(numDate[1]);
    if (iso) return { formatted: isoToDdMmYyyy(iso), matchedRaw: numDate[0] };
  }

  const monthMap = {
    jan: 1, january: 1,
    feb: 2, february: 2,
    mar: 3, march: 3,
    apr: 4, april: 4,
    may: 5,
    jun: 6, june: 6,
    jul: 7, july: 7,
    aug: 8, august: 8,
    sep: 9, sept: 9, september: 9,
    oct: 10, october: 10,
    nov: 11, november: 11,
    dec: 12, december: 12
  };
  const monthNamesPattern = Object.keys(monthMap).join('|');

  const dmyRe = new RegExp(`\\b(\\d{1,2})(?:st|nd|rd|th)?\\s+(?:of\\s+)?(${monthNamesPattern})(?:\\s+(20\\d{2}))?\\b`, 'i');
  const mdyRe = new RegExp(`\\b(${monthNamesPattern})\\s+(\\d{1,2})(?:st|nd|rd|th)?(?:[,\\s]+(20\\d{2}))?\\b`, 'i');

  let day = 0;
  let mon = 0;
  let yr = 0;
  let matchedRaw = '';

  const m1 = lower.match(dmyRe);
  const m2 = !m1 ? lower.match(mdyRe) : null;

  if (m1) {
    day = parseInt(m1[1], 10);
    mon = monthMap[m1[2].toLowerCase()];
    yr = m1[3] ? parseInt(m1[3], 10) : 0;
    matchedRaw = m1[0];
  } else if (m2) {
    mon = monthMap[m2[1].toLowerCase()];
    day = parseInt(m2[2], 10);
    yr = m2[3] ? parseInt(m2[3], 10) : 0;
    matchedRaw = m2[0];
  }

  if (day >= 1 && day <= 31 && mon >= 1 && mon <= 12) {
    const todayBase = getIstBaseYmd();
    if (!yr) {
      yr = todayBase.y;
      const candidateIso = `${yr}-${String(mon).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
      if (candidateIso < getIstDateParts(0).iso) yr += 1;
    }
    return {
      formatted: `${String(day).padStart(2, '0')}/${String(mon).padStart(2, '0')}/${yr}`,
      matchedRaw
    };
  }

  if (/\b(day\s+after\s+tomorrow|parso|parson)\b/i.test(lower)) {
    return { formatted: getIstDateParts(2).formatted, matchedRaw: 'parso' };
  }
  if (/\b(tomorrow|tmrw|kal)\b/i.test(lower)) {
    return { formatted: getIstDateParts(1).formatted, matchedRaw: 'tomorrow' };
  }
  if (/\b(today|aaj)\b/i.test(lower)) {
    return { formatted: getIstDateParts(0).formatted, matchedRaw: 'today' };
  }
  if (/\b(60\s*days?|arp\s*date)\b/i.test(lower)) {
    return { formatted: getIstDateParts(60).formatted, matchedRaw: 'arp60' };
  }

  const weekdays = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
  const wdMatch = lower.match(/\b(?:(next|agle|coming|this)\s+)?(sunday|monday|tuesday|wednesday|thursday|friday|saturday)\b/i);
  if (wdMatch) {
    const targetDow = weekdays.indexOf(wdMatch[2].toLowerCase());
    const todayDow = getIstDateParts(0).dayOfWeek;
    let diff = (targetDow - todayDow + 7) % 7;
    if (diff === 0) diff = 7;
    return { formatted: getIstDateParts(diff).formatted, matchedRaw: wdMatch[0] };
  }

  return null;
}

function extractClassesFromSpeech(text) {
  const classPatterns = [
    { code: '3E', re: /\b(3\s*e|three\s*e|3\s*ac\s*economy|ac\s*economy|economy)\b/gi },
    { code: '3A', re: /\b(3\s*a|3\s*ac|third\s*ac|3rd\s*ac|three\s*tier|3\s*tier|teen\s*ac)\b/gi },
    { code: '2A', re: /\b(2\s*a|2\s*ac|second\s*ac|2nd\s*ac|two\s*tier|2\s*tier|do\s*ac)\b/gi },
    { code: '1A', re: /\b(1\s*a|1\s*ac|first\s*ac|1st\s*ac|first\s*class\s*ac)\b/gi },
    { code: 'EC', re: /\b(e\s*c|executive\s*chair\s*car|executive\s*class|executive)\b/gi },
    { code: 'CC', re: /\b(c\s*c|ac\s*chair\s*car|chair\s*car)\b/gi },
    { code: 'SL', re: /\b(s\s*l|sleeper\s*class|sleeper)\b/gi },
    { code: '2S', re: /\b(2\s*s|second\s*sitting|2nd\s*sitting)\b/gi }
  ];

  const found = [];
  for (const pat of classPatterns) {
    let m;
    while ((m = pat.re.exec(text)) !== null) {
      found.push({ code: pat.code, index: m.index });
    }
  }
  found.sort((a, b) => a.index - b.index);

  const uniqueOrdered = [];
  for (const item of found) {
    if (!uniqueOrdered.some((u) => u.code === item.code)) uniqueOrdered.push(item);
  }
  if (uniqueOrdered.length === 0) return { mainClass: '', backupClass: '' };

  const backupMatch = text.match(/\bbackup\b/i);
  if (backupMatch && uniqueOrdered.length >= 2) {
    const bIdx = backupMatch.index;
    const before = uniqueOrdered.filter((c) => c.index < bIdx);
    const after = uniqueOrdered.filter((c) => c.index > bIdx);
    if (before.length > 0 && after.length > 0) {
      return { mainClass: before[0].code, backupClass: after[0].code };
    }
  }

  return {
    mainClass: uniqueOrdered[0].code,
    backupClass: backupMatch && uniqueOrdered[1] ? uniqueOrdered[1].code : ''
  };
}

function extractPassengersFromSpeech(text, routeInfo, dateInfo) {
  const lower = text.toLowerCase();
  const matched = [];

  // 1. Match saved Family Nicknames (#5)
  if (Array.isArray(familyAliases) && familyAliases.length > 0) {
    const sortedAliases = [...familyAliases].sort((a, b) => b.nickname.length - a.nickname.length);
    const hits = [];
    for (const alias of sortedAliases) {
      const nick = alias.nickname.trim();
      if (!nick) continue;
      const re = new RegExp(`\\b${escapeRegex(nick.toLowerCase())}\\b`, 'i');
      const m = lower.match(re);
      if (m) {
        hits.push({ masterName: alias.masterName, index: m.index });
      }
    }
    hits.sort((a, b) => a.index - b.index);
    for (const h of hits) {
      if (!matched.some((p) => p.toLowerCase() === h.masterName.toLowerCase())) {
        matched.push(h.masterName);
      }
    }
  }

  const nonNameWords = new Set([
    ...FROM_BACKWARD_STOP_TOKENS,
    'to', 'se', 'express', 'exp', 'superfast', 'sf', 'mail', 'rajdhani', 'duronto', 'shatabdi',
    'vande', 'bharat', 'garib', 'rath', 'sampark', 'kranti', 'humsafar', 'tejas', 'amrit',
    'intercity', 'jan', 'passenger', 'confirm', 'confirmed', 'only', 'coach', 'sbi', 'pnb',
    'idfc', 'canara', 'indian', 'kotak', 'karur', 'vysya', 'city', 'union', 'state', 'india',
    'us', 'my', 'our'
  ]);

  // 2. Check explicit "for <Name1 and Name2>" or "passengers <Name1, Name2>"
  const explicitMatch = text.match(
    /\b(?:passengers?|for)\s+([a-zA-Z][a-zA-Z\s,]{1,70}?)(?=\s+\b(?:from|to|se|on|in|train|tomorrow|kal|today|aaj|parso|next|this|agle|morning|subah|afternoon|evening|shaam|night|overnight|raat|tatkal|premium|arp|normal|general|ladies|senior|class|3a|3e|2a|1a|sl|cc|ec|2s|sleeper|no\s+food|skip\s+food|without\s+food|with\s+food|want\s+food|khana|pay|payment|by|via|qr|upi|paytm|card|wallet|ewallet|netbanking|same\s+coach|lower)\b|$)/i
  );

  if (explicitMatch && explicitMatch[1]) {
    const parts = explicitMatch[1]
      .split(/,|\band\b|\baur\b/i)
      .map((s) => s.trim())
      .filter(Boolean);

    for (const part of parts) {
      const words = part.toLowerCase().split(/\s+/).filter(Boolean);
      if (words.length === 0 || words.every((w) => nonNameWords.has(w))) continue;
      const aliasObj = resolveNickname(part);
      const finalName = aliasObj ? aliasObj.masterName : part.toUpperCase();
      if (finalName.length >= 2 && !matched.some((p) => p.toLowerCase() === finalName.toLowerCase())) {
        matched.push(finalName);
      }
    }
  }

  if (matched.length > 0) return matched;

  // 3. Fallback for trailing/unprefixed names (e.g. "dhaulpur to mumbai 26 dec train 3a ved garg")
  let remainder = lower;
  if (routeInfo && routeInfo.fromPhrase && routeInfo.toPhrase) {
    const routeRe = new RegExp(
      `(?:\\bfrom\\s+)?${escapeRegex(routeInfo.fromPhrase)}\\s+(?:to|se)\\s+${escapeRegex(routeInfo.toPhrase)}`,
      'i'
    );
    remainder = remainder.replace(routeRe, ' | ');
  }
  if (dateInfo && dateInfo.matchedRaw) {
    remainder = remainder.replace(new RegExp(escapeRegex(dateInfo.matchedRaw.toLowerCase()), 'i'), ' | ');
  }

  remainder = remainder
    .replace(/\b([123]\s*a|[123]rd\s*ac|3\s*e|2\s*s|s\s*l|c\s*c|e\s*c)\b/gi, ' | ')
    .replace(/\b\d+\b/g, ' | ')
    .replace(/[^a-z\s|,]/g, ' ');

  const rawChunks = remainder.split(/[|,]/);
  for (const chunk of rawChunks) {
    const subParts = chunk.split(/\band\b|\baur\b/i);
    for (const sub of subParts) {
      const keptWords = sub
        .trim()
        .split(/\s+/)
        .filter((w) => w.length >= 2 && !nonNameWords.has(w));
      if (keptWords.length >= 1 && keptWords.length <= 4) {
        const candidatePhrase = keptWords.join(' ');
        // Skip if leftover word is just a known station name
        if (MULTI_STATION_CITIES[candidatePhrase] || DIRECT_STATION_MAP[candidatePhrase]) continue;
        const aliasObj = resolveNickname(candidatePhrase);
        const finalName = aliasObj ? aliasObj.masterName : candidatePhrase.toUpperCase();
        if (!matched.some((p) => p.toLowerCase() === finalName.toLowerCase())) {
          matched.push(finalName);
        }
      }
    }
  }

  return matched;
}

function parseNaturalTripCommand(rawText) {
  if (!rawText || !rawText.trim()) return null;

  const text = rawText
    .trim()
    .replace(/\b(\d)\s+(\d)\s+(\d)\s+(\d)\s+(\d)\b/g, '$1$2$3$4$5')
    .replace(/\b(train(?:\s+number|\s+no\.?)?\s*)(\d{2})\s+(\d{3})\b/gi, '$1$2$3')
    .replace(/\b(train(?:\s+number|\s+no\.?)?\s*)(\d{3})\s+(\d{2})\b/gi, '$1$2$3');

  const updates = {};
  let fieldCount = 0;

  // Time-of-day preference for Stage 3 Train Finder
  if (/\b(morning|subah)\b/i.test(text)) {
    updates.timeBucket = 'MORNING';
    fieldCount++;
  } else if (/\b(afternoon|dopahar)\b/i.test(text)) {
    updates.timeBucket = 'AFTERNOON';
    fieldCount++;
  } else if (/\b(evening|shaam)\b/i.test(text)) {
    updates.timeBucket = 'EVENING';
    fieldCount++;
  } else if (/\b(overnight|night|raat)\b/i.test(text)) {
    updates.timeBucket = 'NIGHT';
    fieldCount++;
  }

  if (/\b(find\s+trains?|search\s+trains?|which\s+trains?|show\s+trains?)\b/i.test(text)) {
    updates.autoScoutTrains = true;
  }

  // Quota & Mode
  if (/\bpremium\s*tatkal\b/i.test(text)) {
    updates.quota = 'PREMIUM TATKAL';
    updates.mode = 'NORMAL';
    fieldCount++;
  } else if (/\btatkal\b/i.test(text)) {
    updates.quota = 'TATKAL';
    updates.mode = 'NORMAL';
    fieldCount++;
  } else if (/\bladies\b/i.test(text)) {
    updates.quota = 'LADIES';
    fieldCount++;
  } else if (/\b(senior\s*citizen|sr\.?\s*citizen|lower\s*berth\s*quota)\b/i.test(text)) {
    updates.quota = 'LOWER BERTH/SR.CITIZEN';
    fieldCount++;
  } else if (/\bgeneral(?:\s+quota)?\b/i.test(text)) {
    updates.quota = 'GENERAL';
    fieldCount++;
  }

  if (!updates.quota || !updates.quota.includes('TATKAL')) {
    if (/\b(arp|advance\s+reservation|8\s*am|8\s*baje)\b/i.test(text)) {
      updates.mode = 'ARP';
      fieldCount++;
    } else if (/\bnormal\s+mode\b/i.test(text)) {
      updates.mode = 'NORMAL';
      fieldCount++;
    }
  }

  // Date
  const dateInfo = extractSpokenDate(text);
  if (dateInfo && dateInfo.formatted) {
    updates.travelDate = dateInfo.formatted;
    fieldCount++;
  } else if (updates.quota && updates.quota.includes('TATKAL') && !dateInput.value) {
    updates.travelDate = getIstDateParts(1).formatted;
  } else if (updates.mode === 'ARP' && !dateInput.value) {
    updates.travelDate = getIstDateParts(60).formatted;
  }

  // Train Number
  const textWithoutDate = dateInfo && dateInfo.matchedRaw ? text.replace(dateInfo.matchedRaw, ' ') : text;
  const explicitTrain = textWithoutDate.match(/\btrain(?:\s+number|\s+no\.?)?\s*[:\-]?\s*(\d{4,5})\b/i);
  const fiveDigitTrain = !explicitTrain ? textWithoutDate.match(/\b(\d{5})\b/) : null;
  if (explicitTrain) {
    updates.trainNumber = explicitTrain[1];
    fieldCount++;
  } else if (fiveDigitTrain) {
    updates.trainNumber = fiveDigitTrain[1];
    fieldCount++;
  }

  // Classes
  const clsInfo = extractClassesFromSpeech(text);
  if (clsInfo.mainClass) {
    updates.travelClass = clsInfo.mainClass;
    fieldCount++;
  }
  if (clsInfo.backupClass) {
    updates.backupClass = clsInfo.backupClass;
    fieldCount++;
  }

  // Food Preference
  if (
    /\b(no\s+food|skip\s+food|without\s+food|don'?t\s+want\s+food|dont\s+want\s+food|food\s+no|food\s+nahi|khana\s+nahi|bina\s+khane)\b/i.test(
      text
    )
  ) {
    updates.foodPreference = 'NO_FOOD';
    fieldCount++;
  } else if (/\b(want\s+food|with\s+food|add\s+food|include\s+food|food\s+yes|khana\s+chahiye)\b/i.test(text)) {
    updates.foodPreference = 'WANT_FOOD';
    fieldCount++;
  }

  // Payment & Bank
  const bankAliases = [
    { bank: 'State Bank of India', re: /\b(state\s+bank(?:\s+of\s+india)?|sbi)\b/i },
    { bank: 'Punjab National Bank', re: /\b(punjab\s+national(?:\s+bank)?|pnb)\b/i },
    { bank: 'IDFC First Bank', re: /\b(idfc(?:\s+first)?(?:\s+bank)?)\b/i },
    { bank: 'Canara Bank', re: /\b(canara(?:\s+bank)?)\b/i },
    { bank: 'Indian Bank', re: /\b(indian\s+bank)\b/i },
    { bank: 'Kotak Mahindra Bank', re: /\b(kotak(?:\s+mahindra)?(?:\s+bank)?)\b/i },
    { bank: 'Karur Vysya Bank', re: /\b(karur\s+vysya(?:\s+bank)?|kvb)\b/i },
    { bank: 'City Union Bank', re: /\b(city\s+union(?:\s+bank)?)\b/i }
  ];
  const matchedBankObj = bankAliases.find((b) => b.re.test(text));
  if (/\b(net\s*banking|netbank)\b/i.test(text) || matchedBankObj) {
    updates.paymentMethod = 'NETBANKING';
    if (matchedBankObj) updates.netbankingBank = matchedBankObj.bank;
    fieldCount++;
  } else if (/\b(e[\s\-]*wallet|irctc\s+wallet|wallet)\b/i.test(text)) {
    updates.paymentMethod = 'E_WALLET';
    fieldCount++;
  } else if (/\b(credit\s*card|debit\s*card|by\s+card|ipay)\b/i.test(text)) {
    updates.paymentMethod = 'CREDIT_CARD';
    fieldCount++;
  } else if (/\b(qr(?:\s*scan|\s*code)?|upi|paytm|gpay|google\s*pay|phonepe|bhim)\b/i.test(text)) {
    updates.paymentMethod = 'QR_SCAN';
    fieldCount++;
  }

  // Reservation Choice
  if (/\b(same\s+coach|ek\s+hi\s+coach)\b/i.test(text)) {
    updates.reservationChoice = RESERVATION_CHOICES.SAME_COACH.value;
    fieldCount++;
  } else if (/\b(2\s+lower|two\s+lower|do\s+lower)\b/i.test(text)) {
    updates.reservationChoice = RESERVATION_CHOICES.TWO_LOWER.value;
    fieldCount++;
  } else if (/\b(1\s+lower|one\s+lower|at\s+least\s+1\s+lower|at\s+least\s+one\s+lower|lower\s+berth)\b/i.test(text) && !updates.quota) {
    updates.reservationChoice = RESERVATION_CHOICES.ONE_LOWER.value;
    fieldCount++;
  }

  // Route
  const route = extractRouteFromSpeech(text);
  if (route.fromPlace) {
    updates.fromPlace = route.fromPlace;
    fieldCount++;
  }
  if (route.toPlace) {
    updates.toPlace = route.toPlace;
    fieldCount++;
  }

  // Passengers
  const psgns = extractPassengersFromSpeech(text, route, dateInfo);
  if (psgns.length > 0) {
    updates.passengers = psgns;
    fieldCount++;
  }

  return fieldCount > 0 ? updates : null;
}

function applyNaturalLanguageToForm(rawText) {
  const updates = parseNaturalTripCommand(rawText);
  if (!updates) {
    showFeedback('Could not catch trip details — try saying stations, train number, date, or class.', true, 4200);
    return false;
  }

  if (updates.timeBucket && timeFilterSelect) {
    timeFilterSelect.value = updates.timeBucket;
  }

  const current = readFormAsPlan();
  const routeWasUpdated = Boolean(updates.fromPlace || updates.toPlace);
  const nextTrainNumber =
    updates.trainNumber !== undefined
      ? updates.trainNumber
      : routeWasUpdated
      ? ''
      : current.trainNumber;

  const merged = {
    ...current,
    mode: updates.mode || current.mode,
    quota: updates.quota || current.quota,
    travelDate: updates.travelDate || current.travelDate,
    trainNumber: nextTrainNumber,
    travelClass: updates.travelClass || current.travelClass,
    backupClass: updates.backupClass !== undefined ? updates.backupClass : current.backupClass,
    paymentMethod: updates.paymentMethod || current.paymentMethod,
    netbankingBank:
      updates.netbankingBank !== undefined
        ? updates.netbankingBank
        : updates.paymentMethod && updates.paymentMethod !== 'NETBANKING'
        ? ''
        : current.netbankingBank,
    foodPreference: updates.foodPreference || current.foodPreference,
    reservationChoice:
      updates.reservationChoice !== undefined ? updates.reservationChoice : current.reservationChoice,
    passengers: updates.passengers && updates.passengers.length > 0 ? updates.passengers : current.passengers
  };

  fillFormFromPlan(merged, true);

  if (updates.fromPlace) {
    applyResolvedPlaceToSide('from', updates.fromPlace, nextTrainNumber);
  }
  if (updates.toPlace) {
    applyResolvedPlaceToSide('to', updates.toPlace, nextTrainNumber);
  }

  savedTripsSelect.value = '';
  deleteTripBtn.disabled = true;
  autoSaveDraft();

  if (updates.autoScoutTrains || (!nextTrainNumber && updates.timeBucket)) {
    runLiveTrainScout();
    return true;
  }

  const needsStationPick =
    fromInput.classList.contains('needs-station-pick') || toInput.classList.contains('needs-station-pick');

  if (needsStationPick) {
    showFeedback('Filled trip — pick a station chip or tap "🔍 Trains" to see exact boarding points!', false, 4500);
  } else {
    showFeedback('Trip filled! Tap "🔍 Trains" / "💺 Seats" or click Arm Agent.');
  }
  return true;
}

// --- Web Speech API Microphone Controller ---
function setVoiceListeningUI(listening, statusMsg = '') {
  isListening = listening;
  if (listening) {
    voiceSpeakBtn.textContent = '⏹ Done Speaking';
    voiceSpeakBtn.classList.add('listening');
    voiceStatusText.classList.add('listening');
    voiceStatusText.textContent =
      statusMsg || 'Listening (English / Hinglish)... pause or tap Done when finished.';
  } else {
    voiceSpeakBtn.textContent = '🎤 Speak Trip';
    voiceSpeakBtn.classList.remove('listening');
    voiceStatusText.classList.remove('listening');
    if (statusMsg) voiceStatusText.textContent = statusMsg;
  }
}

function stopVoiceRecognition(applyNow = true) {
  if (voiceSilenceTimer) {
    clearTimeout(voiceSilenceTimer);
    voiceSilenceTimer = null;
  }
  shouldApplyOnVoiceEnd = applyNow;
  if (recognition && isListening) {
    try {
      recognition.stop();
    } catch (_) {}
  } else if (applyNow && voiceTranscriptInput.value.trim()) {
    applyNaturalLanguageToForm(voiceTranscriptInput.value);
  }
}

async function startVoiceRecognition() {
  ensureAllIndiaStationsLoaded();

  const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRec) {
    voicePanel.classList.add('open');
    setVoiceListeningUI(false, 'Speech recognition is not supported in this browser. Type your trip below:');
    voiceTranscriptInput.focus();
    return;
  }

  if (navigator.permissions && navigator.permissions.query) {
    try {
      const perm = await navigator.permissions.query({ name: 'microphone' });
      if (perm.state === 'prompt') {
        openMicPermissionTab();
        return;
      }
      if (perm.state === 'denied') {
        voicePanel.classList.add('open');
        openMicSetupBtn.classList.remove('hidden');
        setVoiceListeningUI(false, 'Microphone is blocked — click "Enable Mic" below to allow it once.');
        return;
      }
    } catch (_) {}
  }

  voicePanel.classList.add('open');
  openMicSetupBtn.classList.add('hidden');
  voiceFinalTranscript = '';
  voiceTranscriptInput.value = '';
  shouldApplyOnVoiceEnd = true;

  recognition = new SpeechRec();
  recognition.lang = 'en-IN';
  recognition.continuous = true;
  recognition.interimResults = true;

  recognition.onstart = () => {
    setVoiceListeningUI(true);
  };

  recognition.onresult = (event) => {
    let interim = '';
    for (let i = event.resultIndex; i < event.results.length; i++) {
      const chunk = event.results[i][0].transcript;
      if (event.results[i].isFinal) {
        voiceFinalTranscript += `${chunk} `;
      } else {
        interim += chunk;
      }
    }
    voiceTranscriptInput.value = `${voiceFinalTranscript}${interim}`.trim();

    if (voiceSilenceTimer) clearTimeout(voiceSilenceTimer);
    voiceSilenceTimer = setTimeout(() => {
      if (isListening) stopVoiceRecognition(true);
    }, 2200);
  };

  recognition.onerror = (event) => {
    if (voiceSilenceTimer) {
      clearTimeout(voiceSilenceTimer);
      voiceSilenceTimer = null;
    }
    shouldApplyOnVoiceEnd = false;

    if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
      openMicSetupBtn.classList.remove('hidden');
      setVoiceListeningUI(false, 'Click "Enable Mic" below for one-time microphone permission.');
      return;
    }
    if (event.error === 'no-speech') {
      setVoiceListeningUI(false, 'No speech heard — tap "🎤 Speak Trip" and speak clearly.');
      return;
    }
    setVoiceListeningUI(false, `Mic error (${event.error}) — try again or type below.`);
  };

  recognition.onend = () => {
    if (voiceSilenceTimer) {
      clearTimeout(voiceSilenceTimer);
      voiceSilenceTimer = null;
    }
    const textToApply = voiceTranscriptInput.value.trim();
    const doApply = shouldApplyOnVoiceEnd && Boolean(textToApply);
    shouldApplyOnVoiceEnd = false;

    setVoiceListeningUI(
      false,
      doApply ? 'Heard you! Filled matching form fields below:' : 'Speak or type your trip in English or Hinglish:'
    );

    if (doApply) {
      applyNaturalLanguageToForm(textToApply);
    }
  };

  try {
    recognition.start();
  } catch (_) {
    setVoiceListeningUI(false, 'Could not start microphone — try again.');
  }
}

// --- Feature #7: Pre-Booking Mistake Catcher ---
function runPreFlightMistakeCheck() {
  if (!mistakeAdvisorBox || !mistakeAdvisorList) return;
  const warnings = [];

  const fromCode = fromInput.value.trim().toUpperCase();
  const toCode = toInput.value.trim().toUpperCase();
  const trainNo = trainInput.value.trim();
  const journeyIso = (dateInput.value || '').trim();
  const quota = quotaSelect.value.toUpperCase();
  const mode = modeSelect.value.toUpperCase();
  const payment = paymentMethodSelect.value;
  const bank = netbankingBankSelect.value;

  if (fromInput.classList.contains('needs-station-pick')) {
    warnings.push(
      pendingMultiCity.from
        ? 'Pick your exact From station chip (or tap "🔍 Trains" to auto-fill from a train).'
        : `Verify exact IRCTC station code for From station "${fromCode}".`
    );
  }
  if (toInput.classList.contains('needs-station-pick')) {
    warnings.push(
      pendingMultiCity.to
        ? 'Pick your exact To station chip (or tap "🔍 Trains" to auto-fill from a train).'
        : `Verify exact IRCTC station code for To station "${toCode}".`
    );
  }
  if (fromCode && toCode && fromCode === toCode) {
    warnings.push(`From and To stations are both "${fromCode}".`);
  }
  if (trainNo && !/^\d{4,5}$/.test(trainNo)) {
    warnings.push(`Train No. "${trainNo}" should normally be a 4- or 5-digit number.`);
  }
  if (payment === 'NETBANKING' && !bank) {
    warnings.push('Netbanking is selected, but no bank is chosen.');
  }

  if (journeyIso) {
    const todayIst = getIstDateParts(0).iso;
    const tomorrowIst = getIstDateParts(1).iso;
    const arp60Ist = getIstDateParts(60).iso;

    if (journeyIso < todayIst) {
      warnings.push(`Journey date (${isoToDdMmYyyy(journeyIso)}) is in the past.`);
    }

    if (quota.includes('TATKAL')) {
      if (journeyIso !== tomorrowIst) {
        warnings.push(
          `Tatkal opens 1 day before journey (${getIstDateParts(1).formatted}), not ${isoToDdMmYyyy(journeyIso)}.`
        );
      }
      if (psgnList.children.length > MAX_PASSENGERS_TATKAL) {
        warnings.push('Tatkal allows at most 4 passengers on one PNR.');
      }
    } else if (mode === 'ARP' && journeyIso !== arp60Ist) {
      warnings.push(
        `60-day ARP today is ${getIstDateParts(60).formatted} — verify ${isoToDdMmYyyy(journeyIso)} is the exact opening date.`
      );
    }
  }

  mistakeAdvisorList.replaceChildren();
  if (warnings.length === 0) {
    mistakeAdvisorBox.classList.remove('open');
    return;
  }

  for (const w of warnings) {
    const li = document.createElement('li');
    li.textContent = w;
    mistakeAdvisorList.appendChild(li);
  }
  mistakeAdvisorBox.classList.add('open');
}

// --- Feature #5: Family Nickname Memory ---
function resolveNickname(rawName) {
  const clean = (rawName || '').trim().toLowerCase();
  if (!clean || !Array.isArray(familyAliases) || familyAliases.length === 0) return null;

  const exact = familyAliases.find((a) => a.nickname.toLowerCase() === clean);
  if (exact) return exact;

  const firstToken = clean.split(/\s+/)[0];
  if (firstToken && firstToken.length >= 2) {
    const tokenMatch = familyAliases.find((a) => a.nickname.toLowerCase() === firstToken);
    if (tokenMatch) return tokenMatch;
  }
  return null;
}

function applyNicknameToForm(aliasObj) {
  if (!aliasObj || !aliasObj.masterName) return;
  const max = getMaxPassengersForQuota();
  const inputs = Array.from(psgnList.querySelectorAll('input'));

  const alreadyPresent = inputs.some(
    (inp) => inp.value.trim().toLowerCase() === aliasObj.masterName.toLowerCase()
  );
  if (alreadyPresent) {
    showFeedback(`${aliasObj.nickname} (${aliasObj.masterName}) is already added.`);
    return;
  }

  const emptyInp = inputs.find((inp) => !inp.value.trim());
  if (emptyInp) {
    emptyInp.value = aliasObj.masterName;
    syncReservationChoiceOptions();
    autoSaveDraft();
    showFeedback(`Added ${aliasObj.nickname} -> ${aliasObj.masterName}`);
    return;
  }

  if (psgnList.children.length < max) {
    addPassengerRow(aliasObj.masterName, false);
    autoSaveDraft();
    showFeedback(`Added ${aliasObj.nickname} -> ${aliasObj.masterName}`);
  } else {
    const msg = isTatkalSelected()
      ? 'Tatkal allows max 4 passengers.'
      : 'Maximum 6 passengers reached.';
    showFeedback(msg, true);
  }
}

function renderAliasUI() {
  if (!aliasChipsBar || !aliasList) return;

  aliasChipsBar.replaceChildren();
  if (familyAliases.length > 0) {
    aliasChipsBar.classList.remove('hidden');
    for (const item of familyAliases) {
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'alias-chip';
      chip.textContent = `+ ${item.nickname}`;
      chip.title = `${item.nickname} -> ${item.masterName}`;
      chip.addEventListener('click', () => applyNicknameToForm(item));
      aliasChipsBar.appendChild(chip);
    }
  } else {
    aliasChipsBar.classList.add('hidden');
  }

  aliasList.replaceChildren();
  if (familyAliases.length === 0) {
    const emptyMsg = document.createElement('div');
    emptyMsg.className = 'hint';
    emptyMsg.textContent = 'No nicknames saved yet. Add Mom, Dad, etc. above.';
    aliasList.appendChild(emptyMsg);
    return;
  }

  for (const item of familyAliases) {
    const row = document.createElement('div');
    row.className = 'alias-item';

    const txt = document.createElement('span');
    txt.className = 'alias-item-text';
    txt.textContent = `${item.nickname} → ${item.masterName}`;
    txt.title = `${item.nickname} -> ${item.masterName}`;

    const delBtn = document.createElement('button');
    delBtn.type = 'button';
    delBtn.className = 'btn-xs btn-danger-light';
    delBtn.textContent = '×';
    delBtn.title = 'Remove nickname';
    delBtn.addEventListener('click', async () => {
      familyAliases = familyAliases.filter((a) => a.id !== item.id);
      await chrome.storage.local.set({ familyAliases });
      renderAliasUI();
    });

    row.append(txt, delBtn);
    aliasList.appendChild(row);
  }
}

// --- Live IST Clock Check ---
async function fetchServerUtcMs() {
  try {
    const t0 = Date.now();
    const resp = await fetch(`https://www.irctc.co.in/?_t=${t0}`, { method: 'HEAD', cache: 'no-store' });
    const t1 = Date.now();
    const dateHdr = resp.headers.get('date');
    if (dateHdr) {
      const parsed = Date.parse(dateHdr);
      if (!Number.isNaN(parsed)) {
        return { serverMs: parsed + 500, localMidMs: (t0 + t1) / 2, source: 'IRCTC', coarse: true };
      }
    }
  } catch (_) {}

  try {
    const t0 = Date.now();
    const resp = await fetch('https://timeapi.io/api/time/current/zone?timeZone=Asia/Kolkata', { cache: 'no-store' });
    const t1 = Date.now();
    if (resp.ok) {
      const data = await resp.json();
      if (data && data.dateTime) {
        const parsed = Date.parse(`${data.dateTime.split('.')[0]}+05:30`);
        if (!Number.isNaN(parsed)) {
          return { serverMs: parsed, localMidMs: (t0 + t1) / 2, source: 'IST', coarse: false };
        }
      }
    }
  } catch (_) {}

  try {
    const t0 = Date.now();
    const resp = await fetch('https://worldtimeapi.org/api/timezone/Asia/Kolkata', { cache: 'no-store' });
    const t1 = Date.now();
    if (resp.ok) {
      const data = await resp.json();
      if (data && typeof data.unixtime === 'number') {
        return { serverMs: data.unixtime * 1000, localMidMs: (t0 + t1) / 2, source: 'IST', coarse: false };
      }
    }
  } catch (_) {}

  return null;
}

async function checkIstClockSync() {
  clockStrip.className = 'info-strip';
  clockStatusText.textContent = 'Checking IST clock sync...';

  const res = await fetchServerUtcMs();
  if (!res) {
    clockStrip.className = 'info-strip';
    clockStatusText.textContent = 'IST clock check unavailable (offline)';
    runPreFlightMistakeCheck();
    return;
  }

  const driftMs = res.localMidMs - res.serverMs;
  istClockOffsetMs = -driftMs;
  const absSec = Math.abs(driftMs) / 1000;
  const warnThresholdSec = res.coarse ? 2.5 : 2.0;

  if (absSec < warnThresholdSec) {
    clockStrip.className = 'info-strip ok';
    clockStatusText.textContent = `Clock synced with ${res.source} (±${absSec.toFixed(1)}s)`;
  } else {
    const dir = driftMs > 0 ? 'FAST' : 'SLOW';
    clockStrip.className = 'info-strip warn';
    clockStatusText.textContent = `Clock is ${absSec.toFixed(1)}s ${dir} vs ${res.source} — sync laptop time!`;
  }

  updateArpDateStrip();
  runPreFlightMistakeCheck();
}

// --- Version Check & Emergency Arm Anyway Support ---
function getLocalVersion() {
  return String(chrome.runtime.getManifest().version || '').replace(/^v/i, '').trim();
}

function isNewerVersion(remoteVer, localVer) {
  const r = String(remoteVer || '').replace(/^v/i, '').split('.').map((n) => parseInt(n, 10) || 0);
  const l = String(localVer || '').replace(/^v/i, '').split('.').map((n) => parseInt(n, 10) || 0);
  const len = Math.max(r.length, l.length);
  for (let i = 0; i < len; i++) {
    if ((r[i] || 0) > (l[i] || 0)) return true;
    if ((r[i] || 0) < (l[i] || 0)) return false;
  }
  return false;
}

async function fetchRemoteManifestVersion(timeoutMs = 1500) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const resp = await fetch(`${REPO_RAW_BASE}/manifest.json?t=${Date.now()}`, {
      cache: 'no-store',
      signal: controller.signal
    });
    if (!resp.ok) return null;
    const data = await resp.json();
    return data && data.version ? String(data.version).replace(/^v/i, '').trim() : null;
  } catch (_) {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

function showUpdateBanner(remoteVer, localVer, isBlockingArm = false) {
  if (!updateBanner || !updateBannerText) return;
  if (isBlockingArm) {
    updateBannerText.textContent =
      `Newer v${remoteVer} is out (you have v${localVer}). Double-click "Update-Vande-Sisters" on Desktop & click Reload — or use Arm Anyway if booking opens right now.`;
    updateBanner.classList.add('open', 'urgent');
    armAnywayBtn.classList.remove('hidden');
    updateBanner.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  } else {
    updateBannerText.textContent =
      `Update v${remoteVer} available (installed: v${localVer}). Double-click "Update-Vande-Sisters" on your Desktop, then click Reload.`;
    updateBanner.classList.remove('urgent');
    updateBanner.classList.add('open');
    armAnywayBtn.classList.add('hidden');
  }
}

async function checkForExtensionUpdateOnLoad() {
  const localVer = getLocalVersion();
  const remoteVer = await fetchRemoteManifestVersion(2500);
  if (remoteVer && isNewerVersion(remoteVer, localVer)) {
    showUpdateBanner(remoteVer, localVer, false);
  } else if (updateBanner) {
    updateBanner.classList.remove('open', 'urgent');
  }
}

// --- In-Popup User Feedback ---
function setFeedbackPanelStatus(msg, isError = false) {
  if (!feedbackStatus) return;
  if (!msg) {
    feedbackStatus.className = 'feedback-status';
    feedbackStatus.textContent = '';
    return;
  }
  feedbackStatus.textContent = msg;
  feedbackStatus.className = isError ? 'feedback-status err' : 'feedback-status ok';
}

// --- Backup Class Sync ---
function syncBackupClassOptions(preferredBackup = null) {
  const mainClass = classSelect.value.toUpperCase();
  const prevBackup = (preferredBackup !== null ? preferredBackup : backupClassSelect.value || '').toUpperCase();

  backupClassSelect.replaceChildren();

  if (isTatkalSelected()) {
    const disabledOpt = document.createElement('option');
    disabledOpt.value = '';
    disabledOpt.textContent = 'Not available in Tatkal';
    backupClassSelect.appendChild(disabledOpt);
    backupClassSelect.value = '';
    backupClassSelect.disabled = true;
    backupClassHint.textContent = 'Backup class is disabled in Tatkal (AC opens 10 AM, Sleeper 11 AM).';
    return;
  }

  backupClassSelect.disabled = false;
  const noneOpt = document.createElement('option');
  noneOpt.value = '';
  noneOpt.textContent = 'None';
  backupClassSelect.appendChild(noneOpt);

  const allowedBackups = ALL_CLASSES.filter((c) => c !== mainClass);
  for (const cls of allowedBackups) {
    const opt = document.createElement('option');
    opt.value = cls;
    opt.textContent = cls;
    backupClassSelect.appendChild(opt);
  }

  backupClassSelect.value = allowedBackups.includes(prevBackup) ? prevBackup : '';
  backupClassHint.textContent =
    modeSelect.value === 'ARP'
      ? 'ARP backup: automatically tried if Main Class hits REGRET / Not Available.'
      : 'Optional: tried automatically if Main Class is unavailable.';
}

// --- Reservation Choice Sync ---
function normalizeReservationChoiceValue(raw) {
  const s = (raw || '').trim().toLowerCase();
  if (!s || s === 'none' || s === 'default' || s === 'reservation choice') return '';
  if (s.includes('same coach')) return RESERVATION_CHOICES.SAME_COACH.value;
  if (s.includes('2 lower') || s.includes('two lower')) return RESERVATION_CHOICES.TWO_LOWER.value;
  if (s.includes('1 lower') || s.includes('at least 1') || s.includes('one lower')) {
    return RESERVATION_CHOICES.ONE_LOWER.value;
  }
  return '';
}

function getFilledPassengerCount() {
  return Array.from(psgnList.querySelectorAll('input'))
    .map((inp) => parsePassengerLine(inp.value))
    .filter(Boolean).length;
}

function syncReservationChoiceOptions(preferredValue = null) {
  const count = getFilledPassengerCount();
  const prevValue =
    preferredValue !== null ? normalizeReservationChoiceValue(preferredValue) : reservationChoiceSelect.value;

  const allowedOptions =
    count > 1
      ? [
          RESERVATION_CHOICES.NONE,
          RESERVATION_CHOICES.SAME_COACH,
          RESERVATION_CHOICES.ONE_LOWER,
          RESERVATION_CHOICES.TWO_LOWER
        ]
      : [RESERVATION_CHOICES.NONE, RESERVATION_CHOICES.ONE_LOWER];

  reservationChoiceSelect.replaceChildren();
  for (const optDef of allowedOptions) {
    const opt = document.createElement('option');
    opt.value = optDef.value;
    opt.textContent = optDef.label;
    reservationChoiceSelect.appendChild(opt);
  }

  reservationChoiceSelect.value = allowedOptions.some((o) => o.value === prevValue) ? prevValue : '';
  resChoiceHint.textContent =
    count > 1
      ? `${count} passengers entered — all reservation choices available.`
      : 'Single passenger — add 2+ names to unlock same-coach & 2-lower-berth choices.';
}

// --- Passengers List & Tatkal Max 4 / ARP Max 6 Enforcement ---
function updatePassengerHeaderLabel() {
  const max = getMaxPassengersForQuota();
  const count = psgnList.children.length;
  const tag = isTatkalSelected() ? 'Tatkal Max 4' : 'Max 6';
  psgnSectionLabel.textContent = `Passengers (${count}/${max} · ${tag})`;
}

function enforcePassengerLimit(showWarningIfTrimmed = false) {
  const max = getMaxPassengersForQuota();
  let trimmed = false;
  while (psgnList.children.length > max) {
    psgnList.lastElementChild.remove();
    trimmed = true;
  }
  refreshPassengerPlaceholders();
  syncReservationChoiceOptions();

  if (trimmed && showWarningIfTrimmed) {
    showFeedback(
      'In Tatkal, a maximum of 4 passengers can be added on a single PNR. Extra passengers were removed.',
      true,
      4500
    );
  }
}

function formatPassengerInput(p) {
  if (!p) return '';
  if (typeof p === 'string') return p;
  return [p.name, p.age, p.gender, p.berth].filter(Boolean).join(', ');
}

function parsePassengerLine(raw) {
  const parts = (raw || '').split(',').map((s) => s.trim());
  if (!parts[0]) return null;
  const matchedAlias = resolveNickname(parts[0]);
  const resolvedName = matchedAlias ? matchedAlias.masterName : parts[0];
  return {
    name: resolvedName,
    age: parts[1] || '',
    gender: parts[2] || '',
    berth: parts[3] || ''
  };
}

function addPassengerRow(value = '', skipSync = false) {
  const max = getMaxPassengersForQuota();
  if (psgnList.children.length >= max) {
    if (!skipSync) {
      const msg = isTatkalSelected()
        ? 'In Tatkal, a maximum of 4 passengers can be added on a single PNR.'
        : 'Maximum 6 passengers can be added on a single PNR.';
      showFeedback(msg, true, 4000);
    }
    return false;
  }

  const row = document.createElement('div');
  row.className = 'psgn-row';

  const input = document.createElement('input');
  input.type = 'text';
  input.placeholder = `Passenger ${psgnList.children.length + 1} name`;
  input.value = value;
  input.addEventListener('input', () => {
    syncReservationChoiceOptions();
    autoSaveDraft();
  });

  const removeBtn = document.createElement('button');
  removeBtn.type = 'button';
  removeBtn.className = 'btn-sm btn-light';
  removeBtn.textContent = '×';
  removeBtn.title = 'Remove passenger';
  removeBtn.addEventListener('click', () => {
    if (psgnList.children.length > 1) {
      row.remove();
      refreshPassengerPlaceholders();
    } else {
      input.value = '';
    }
    syncReservationChoiceOptions();
    autoSaveDraft();
  });

  row.append(input, removeBtn);
  psgnList.appendChild(row);
  refreshPassengerPlaceholders();
  if (!skipSync) syncReservationChoiceOptions();
  return true;
}

function refreshPassengerPlaceholders() {
  Array.from(psgnList.querySelectorAll('input')).forEach((inp, idx) => {
    inp.placeholder = `Passenger ${idx + 1} name`;
  });
  updatePassengerHeaderLabel();
}

// --- Alerts & Status UI ---
function renderAlertBanner(alertObj) {
  activeAlert = alertObj && alertObj.message ? alertObj : null;
  if (activeAlert) {
    alertBanner.textContent = activeAlert.message;
    alertBanner.classList.add('open');
    armBtn.textContent = 'Confirm & Start Booking';
    armBtn.classList.add('confirm-mode');
  } else {
    alertBanner.textContent = '';
    alertBanner.classList.remove('open');
    armBtn.textContent = 'Arm Agent';
    armBtn.classList.remove('confirm-mode');
  }
}

function setStatusUI(armed) {
  if (armed) {
    statusBadge.textContent = 'ARMED';
    statusBadge.className = 'badge armed';
    armAnywayBtn.classList.add('hidden');
    updateBanner.classList.remove('urgent');
  } else if (activeAlert) {
    statusBadge.textContent = 'CHECK DETAILS';
    statusBadge.className = 'badge attention';
  } else {
    statusBadge.textContent = 'STOPPED';
    statusBadge.className = 'badge stopped';
  }
  armBtn.disabled = armed;
  stopBtn.disabled = !armed;
  if (scoutTrainsBtn) scoutTrainsBtn.disabled = armed;
  if (checkSeatsBtn) checkSeatsBtn.disabled = armed;
}

function updateScheduleBanner() {
  const quota = quotaSelect.value.toUpperCase();
  const mode = modeSelect.value.toUpperCase();
  const cls = classSelect.value.toUpperCase();

  if (quota.includes('TATKAL')) {
    const isNonAc = cls === 'SL' || cls === '2S' || cls === 'FC';
    scheduleBar.textContent = isNonAc
      ? 'Tatkal 11:00 AM - Non-AC (Device Clock)'
      : 'Tatkal 10:00 AM - AC (Device Clock)';
    scheduleBar.className = 'schedule-bar tatkal';
    modeSelect.disabled = true;
  } else {
    modeSelect.disabled = false;
    if (mode === 'ARP') {
      scheduleBar.textContent = 'ARP 08:00 AM - All Classes (Device Clock)';
      scheduleBar.className = 'schedule-bar arp';
    } else {
      scheduleBar.textContent = 'NORMAL - Immediate Booking';
      scheduleBar.className = 'schedule-bar';
    }
  }

  updateArpDateStrip();
  runPreFlightMistakeCheck();
}

function setSelectValueSafe(selectEl, value, fallback) {
  const upper = (value || '').trim().toUpperCase();
  const match = Array.from(selectEl.options).find((o) => o.value.toUpperCase() === upper);
  selectEl.value = match ? match.value : fallback;
}

function readFormAsPlan() {
  const maxPsgn = getMaxPassengersForQuota();
  const passengers = Array.from(psgnList.querySelectorAll('input'))
    .map((inp) => parsePassengerLine(inp.value))
    .filter(Boolean)
    .slice(0, maxPsgn);

  const mainClass = classSelect.value.toUpperCase();
  const rawBackup = isTatkalSelected() ? '' : (backupClassSelect.value || '').toUpperCase();
  const backupClass = rawBackup && rawBackup !== mainClass ? rawBackup : '';
  const paymentMethod = normalizePaymentMethod(paymentMethodSelect.value);
  const netbankingBank = paymentMethod === 'NETBANKING' ? netbankingBankSelect.value : '';
  const foodPreference = foodPrefSelect ? normalizeFoodPreference(foodPrefSelect.value) : 'WANT_FOOD';

  return {
    mode: modeSelect.value === 'ARP' ? 'ARP' : 'NORMAL',
    fromStation: fromInput.value.trim().toUpperCase(),
    toStation: toInput.value.trim().toUpperCase(),
    travelDate: isoToDdMmYyyy(dateInput.value),
    trainNumber: trainInput.value.trim(),
    travelClass: mainClass,
    backupClass,
    quota: quotaSelect.value.toUpperCase(),
    paymentMethod,
    netbankingBank,
    foodPreference,
    reservationChoice: reservationChoiceSelect.value || '',
    passengers
  };
}

function validatePlan(plan) {
  const missing = [];
  if (
    !plan.fromStation ||
    MULTI_STATION_CITIES[plan.fromStation.toLowerCase()] ||
    fromInput.classList.contains('needs-station-pick')
  ) {
    missing.push('From Station code');
  }
  if (
    !plan.toStation ||
    MULTI_STATION_CITIES[plan.toStation.toLowerCase()] ||
    toInput.classList.contains('needs-station-pick')
  ) {
    missing.push('To Station code');
  }
  if (plan.fromStation && plan.toStation && plan.fromStation === plan.toStation) {
    missing.push('distinct From & To stations');
  }
  if (!plan.travelDate) missing.push('Journey Date');
  if (!plan.trainNumber) missing.push('Train No.');
  if (!plan.travelClass) missing.push('Main Class');
  if (plan.paymentMethod === 'NETBANKING' && !plan.netbankingBank) missing.push('Netbanking Bank');
  if (!plan.passengers || plan.passengers.length === 0) missing.push('at least 1 Passenger');
  return missing;
}

function isUnchangedFromFailedAlert(plan, alertObj) {
  if (!alertObj || !alertObj.failedPlan) return false;
  const f = alertObj.failedPlan;
  return (
    (f.mode || 'NORMAL') === plan.mode &&
    (f.quota || 'GENERAL') === plan.quota &&
    (f.fromStation || '') === plan.fromStation &&
    (f.toStation || '') === plan.toStation &&
    (f.travelDate || '') === plan.travelDate &&
    (f.trainNumber || '') === plan.trainNumber &&
    (f.travelClass || '') === plan.travelClass &&
    (f.backupClass || '') === (plan.backupClass || '')
  );
}

function fillFormFromPlan(plan, warnIfTrimmed = false) {
  if (!plan) return;
  clearStationChips('from');
  clearStationChips('to');

  setSelectValueSafe(modeSelect, plan.mode, 'NORMAL');
  setSelectValueSafe(quotaSelect, plan.quota, 'GENERAL');
  fromInput.value = (plan.fromStation || '').toUpperCase();
  toInput.value = (plan.toStation || '').toUpperCase();
  dateInput.value = anyDateToIso(plan.travelDate);
  trainInput.value = plan.trainNumber || '';
  setSelectValueSafe(classSelect, plan.travelClass, 'SL');

  syncBackupClassOptions(plan.backupClass || '');

  paymentMethodSelect.value = normalizePaymentMethod(plan.paymentMethod);
  if (foodPrefSelect) {
    foodPrefSelect.value = normalizeFoodPreference(plan.foodPreference);
  }
  netbankingBankSelect.value = normalizeNetbankingBank(plan.netbankingBank);
  updatePaymentUI();

  const maxPsgn = getMaxPassengersForQuota();
  const rawList = Array.isArray(plan.passengers) && plan.passengers.length > 0 ? plan.passengers : [''];
  const hadExtra = rawList.length > maxPsgn;

  psgnList.replaceChildren();
  rawList.slice(0, maxPsgn).forEach((p) => addPassengerRow(formatPassengerInput(p), true));

  syncReservationChoiceOptions(plan.reservationChoice || '');
  updateScheduleBanner();
  updatePassengerHeaderLabel();

  if (hadExtra && warnIfTrimmed && isTatkalSelected()) {
    showFeedback(
      'In Tatkal, a maximum of 4 passengers can be added on a single PNR. Only the first 4 were kept.',
      true,
      4500
    );
  }
}

function autoSaveDraft() {
  updateScheduleBanner();
  updatePaymentUI();
  chrome.storage.local.set({ bookingPlan: readFormAsPlan() });
}

// --- Saved Trips ---
function renderSavedTripsDropdown(selectedId = '') {
  savedTripsSelect.replaceChildren();
  const defaultOpt = document.createElement('option');
  defaultOpt.value = '';
  defaultOpt.textContent = savedTrips.length > 0 ? '-- Select a saved trip --' : '-- No saved trips yet --';
  savedTripsSelect.appendChild(defaultOpt);

  for (const trip of savedTrips) {
    const opt = document.createElement('option');
    opt.value = trip.id;
    opt.textContent = `${trip.name} (${trip.plan.fromStation}-${trip.plan.toStation} ${trip.plan.trainNumber})`;
    savedTripsSelect.appendChild(opt);
  }

  savedTripsSelect.value = selectedId || '';
  deleteTripBtn.disabled = !savedTripsSelect.value;
}

// --- WhatsApp Copy & Paste ---
function formatPlanForWhatsApp(plan) {
  const paymentLabels = {
    QR_SCAN: 'QR-Scan',
    CREDIT_CARD: 'Credit Card',
    NETBANKING: 'Netbanking',
    E_WALLET: 'E-Wallet'
  };

  const lines = [
    `MODE = ${plan.mode}`,
    `FROM = ${plan.fromStation}`,
    `TO = ${plan.toStation}`,
    `DATE = ${plan.travelDate}`,
    `TRAIN = ${plan.trainNumber}`,
    `CLASS = ${plan.travelClass}`
  ];
  if (plan.backupClass && !plan.quota.includes('TATKAL')) {
    lines.push(`BACKUP_CLASS = ${plan.backupClass}`);
  }
  lines.push(`QUOTA = ${plan.quota}`);
  lines.push(`FOOD = ${normalizeFoodPreference(plan.foodPreference) === 'NO_FOOD' ? 'No' : 'Yes'}`);
  lines.push(`PAYMENT = ${paymentLabels[plan.paymentMethod] || 'QR-Scan'}`);
  if (plan.paymentMethod === 'NETBANKING' && plan.netbankingBank) {
    lines.push(`BANK = ${plan.netbankingBank}`);
  }
  if (plan.reservationChoice) {
    lines.push(`RESERVATION_CHOICE = ${plan.reservationChoice}`);
  }
  for (const p of plan.passengers) {
    lines.push(`PASSENGER = ${formatPassengerInput(p)}`);
  }
  return lines.join('\n');
}

function parseSharedText(rawText) {
  const plan = {
    mode: 'NORMAL',
    fromStation: '',
    toStation: '',
    travelDate: '',
    trainNumber: '',
    travelClass: 'SL',
    backupClass: '',
    quota: 'GENERAL',
    paymentMethod: 'QR_SCAN',
    netbankingBank: '',
    foodPreference: 'WANT_FOOD',
    reservationChoice: '',
    passengers: []
  };

  let matchedFields = 0;
  for (const rawLine of (rawText || '').split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#') || line.startsWith('//')) continue;

    let sepIdx = line.indexOf('=');
    if (sepIdx === -1) sepIdx = line.indexOf(':');
    if (sepIdx === -1) continue;

    const key = line.slice(0, sepIdx).trim().toUpperCase().replace(/\s+/g, '_');
    const val = line.slice(sepIdx + 1).trim();
    if (!val) continue;

    if (key === 'MODE' || key === 'BOOKING_MODE') {
      plan.mode = val.toUpperCase() === 'ARP' ? 'ARP' : 'NORMAL';
      matchedFields++;
    } else if (key === 'FROM' || key === 'FROM_STATION' || key === 'ORIGIN') {
      plan.fromStation = val.toUpperCase();
      matchedFields++;
    } else if (key === 'TO' || key === 'TO_STATION' || key === 'DESTINATION') {
      plan.toStation = val.toUpperCase();
      matchedFields++;
    } else if (key === 'DATE' || key === 'TRAVEL_DATE' || key === 'JOURNEY_DATE') {
      const iso = anyDateToIso(val);
      plan.travelDate = iso ? isoToDdMmYyyy(iso) : val;
      matchedFields++;
    } else if (key === 'TRAIN' || key === 'TRAIN_NO' || key === 'TRAIN_NUMBER') {
      plan.trainNumber = val;
      matchedFields++;
    } else if (key === 'CLASS' || key === 'TRAVEL_CLASS' || key === 'MAIN_CLASS') {
      plan.travelClass = val.toUpperCase();
      matchedFields++;
    } else if (key === 'BACKUP_CLASS' || key === 'BACKUP') {
      plan.backupClass = val.toUpperCase();
      matchedFields++;
    } else if (key === 'QUOTA') {
      plan.quota = val.toUpperCase();
      matchedFields++;
    } else if (key === 'FOOD' || key === 'FOOD_PREFERENCE' || key === 'MEAL' || key === 'CATERING') {
      plan.foodPreference = normalizeFoodPreference(val);
      matchedFields++;
    } else if (key === 'PAYMENT' || key === 'PAYMENT_METHOD' || key === 'PAYMENT_PREFERENCE') {
      plan.paymentMethod = normalizePaymentMethod(val);
      matchedFields++;
    } else if (key === 'BANK' || key === 'NETBANKING_BANK') {
      plan.netbankingBank = normalizeNetbankingBank(val);
      matchedFields++;
    } else if (key === 'RESERVATION_CHOICE' || key === 'RES_CHOICE' || key === 'CHOICE') {
      plan.reservationChoice = normalizeReservationChoiceValue(val);
      matchedFields++;
    } else if (/^PASSENGERS?_?\d*$/.test(key)) {
      const parsed = parsePassengerLine(val);
      if (parsed) {
        plan.passengers.push(parsed);
        matchedFields++;
      }
    }
  }

  return matchedFields >= 2 ? plan : null;
}

// --- Arming Logic ---
function validateBeforeArming() {
  handleManualStationInputCheck('from');
  handleManualStationInputCheck('to');
  const refreshedPlan = readFormAsPlan();

  const missing = validatePlan(refreshedPlan);
  if (missing.length > 0) {
    showFeedback(`Please fill: ${missing.join(', ')}`, true);
    if (refreshedPlan.paymentMethod === 'NETBANKING' && !refreshedPlan.netbankingBank) {
      netbankingBankSelect.focus();
    }
    return false;
  }

  if (isTatkalSelected() && refreshedPlan.passengers.length > MAX_PASSENGERS_TATKAL) {
    showFeedback('In Tatkal, a maximum of 4 passengers can be added on a single PNR.', true, 4000);
    return false;
  }

  if (activeAlert && isUnchangedFromFailedAlert(refreshedPlan, activeAlert)) {
    showFeedback('Please change your Date, Class, Backup Class, Train, Station, Quota, or Mode first.', true);
    classSelect.focus();
    return false;
  }

  return true;
}

async function executeArmAgent(plan) {
  const wasAlertConfirmation = Boolean(activeAlert);
  renderAlertBanner(null);

  await chrome.storage.local.set({
    bookingPlan: plan,
    armed: true,
    paymentStarted: false,
    agentAlert: null,
    needsReSearch: true
  });
  setStatusUI(true);
  showFeedback(
    wasAlertConfirmation
      ? 'Details confirmed — updating & starting booking!'
      : 'Agent ARMED — open IRCTC and log in.'
  );
}

// --- Event Listeners & Popup Initialization ---
if (!IS_MIC_GRANT_TAB) {
  scoutTrainsBtn.addEventListener('click', () => runLiveTrainScout());
  checkSeatsBtn.addEventListener('click', () => runLiveSeatAndQuotaCheck(''));
  timeFilterSelect.addEventListener('change', () => {
    if (lastScoutedTrains.length > 0) {
      renderTrainFinderResults(lastScoutedTrains);
    }
  });

  voiceSpeakBtn.addEventListener('click', () => {
    if (isListening) {
      stopVoiceRecognition(true);
    } else {
      startVoiceRecognition();
    }
  });

  voiceTypeToggleBtn.addEventListener('click', () => {
    if (isListening) stopVoiceRecognition(false);
    ensureAllIndiaStationsLoaded();
    voicePanel.classList.toggle('open');
    if (voicePanel.classList.contains('open')) {
      voiceTranscriptInput.focus();
    }
  });

  applyVoiceBtn.addEventListener('click', async () => {
    if (isListening) {
      stopVoiceRecognition(true);
      return;
    }
    await ensureAllIndiaStationsLoaded();
    applyNaturalLanguageToForm(voiceTranscriptInput.value);
  });

  openMicSetupBtn.addEventListener('click', () => openMicPermissionTab());

  closeVoiceBtn.addEventListener('click', () => {
    if (isListening) stopVoiceRecognition(false);
    voicePanel.classList.remove('open');
  });

  reloadExtBtn.addEventListener('click', async () => {
    await chrome.storage.local.set({ bookingPlan: readFormAsPlan() });
    chrome.runtime.reload();
  });

  feedbackToggleBtn.addEventListener('click', () => {
    helpPanel.classList.remove('open');
    feedbackPanel.classList.toggle('open');
    setFeedbackPanelStatus('');
    if (feedbackPanel.classList.contains('open')) {
      feedbackMsgInput.focus();
    }
  });

  cancelFeedbackBtn.addEventListener('click', () => {
    feedbackPanel.classList.remove('open');
    setFeedbackPanelStatus('');
  });

  sendFeedbackBtn.addEventListener('click', async () => {
    const message = feedbackMsgInput.value.trim();
    const name = feedbackNameInput.value.trim();

    if (!message) {
      setFeedbackPanelStatus('Please write your feedback before clicking Send.', true);
      feedbackMsgInput.focus();
      return;
    }

    sendFeedbackBtn.disabled = true;
    sendFeedbackBtn.textContent = 'Sending...';
    setFeedbackPanelStatus('');

    if (name) {
      chrome.storage.local.set({ feedbackSenderName: name });
    }

    const plan = readFormAsPlan();
    const routeSummary =
      plan.fromStation || plan.toStation || plan.trainNumber
        ? `${plan.fromStation || '?'} -> ${plan.toStation || '?'} (Train: ${plan.trainNumber || '?'}, Quota: ${plan.quota})`
        : 'No trip entered';
    const platform =
      (navigator.userAgentData && navigator.userAgentData.platform) || navigator.platform || 'Unknown OS';
    const version = `v${getLocalVersion()}`;

    try {
      const formData = new FormData();
      formData.append('name', name || 'Family Member');
      formData.append('message', message);
      formData.append('version', version);
      formData.append('platform', platform);
      formData.append('route_context', routeSummary);

      const resp = await fetch(FEEDBACK_URL, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: formData
      });

      if (resp && resp.ok) {
        feedbackMsgInput.value = '';
        setFeedbackPanelStatus('Thank you! Your feedback has been sent.');
        setTimeout(() => {
          feedbackPanel.classList.remove('open');
          setFeedbackPanelStatus('');
        }, 1800);
      } else {
        let errMsg = 'Could not send right now. Please check internet and try again.';
        try {
          const errData = await resp.json();
          if (errData && Array.isArray(errData.errors) && errData.errors[0] && errData.errors[0].message) {
            errMsg = errData.errors[0].message;
          }
        } catch (_) {}
        setFeedbackPanelStatus(errMsg, true);
      }
    } catch (_) {
      setFeedbackPanelStatus('Network error while sending feedback. Try again in a moment.', true);
    } finally {
      sendFeedbackBtn.disabled = false;
      sendFeedbackBtn.textContent = 'Send Feedback';
    }
  });

  manageAliasesBtn.addEventListener('click', () => {
    aliasPanel.classList.toggle('open');
    renderAliasUI();
    if (aliasPanel.classList.contains('open')) {
      aliasNicknameInput.focus();
    }
  });

  closeAliasBtn.addEventListener('click', () => {
    aliasPanel.classList.remove('open');
  });

  saveAliasBtn.addEventListener('click', async () => {
    const nick = aliasNicknameInput.value.trim();
    const masterName = aliasMasterNameInput.value.trim().toUpperCase();

    if (!nick || !masterName) {
      showFeedback('Enter both a nickname (e.g., Mom) and exact Master List name.', true);
      return;
    }

    const existingIdx = familyAliases.findIndex((a) => a.nickname.toLowerCase() === nick.toLowerCase());
    if (existingIdx !== -1) {
      familyAliases[existingIdx] = { ...familyAliases[existingIdx], nickname: nick, masterName };
    } else {
      familyAliases.push({ id: `alias_${Date.now()}`, nickname: nick, masterName });
    }

    await chrome.storage.local.set({ familyAliases });
    aliasNicknameInput.value = '';
    aliasMasterNameInput.value = '';
    renderAliasUI();
    showFeedback(`Saved nickname "${nick}"!`);
  });

  savedTripsSelect.addEventListener('change', () => {
    const id = savedTripsSelect.value;
    deleteTripBtn.disabled = !id;
    if (!id) return;
    const found = savedTrips.find((t) => t.id === id);
    if (found) {
      fillFormFromPlan(found.plan, true);
      chrome.storage.local.set({ bookingPlan: readFormAsPlan(), lastSelectedTripId: id });
      showFeedback(`Loaded "${found.name}" — check date & Arm!`);
    }
  });

  openSaveBtn.addEventListener('click', () => {
    const selected = savedTrips.find((t) => t.id === savedTripsSelect.value);
    const plan = readFormAsPlan();
    const suggested =
      (selected && selected.name) ||
      (plan.fromStation && plan.toStation ? `${plan.fromStation} to ${plan.toStation}` : '');
    tripNameInput.value = suggested;
    savePanel.classList.add('open');
    tripNameInput.focus();
    tripNameInput.select();
  });

  cancelSaveBtn.addEventListener('click', () => savePanel.classList.remove('open'));

  confirmSaveBtn.addEventListener('click', async () => {
    const name = tripNameInput.value.trim();
    if (!name) {
      showFeedback('Enter a name for this trip.', true);
      tripNameInput.focus();
      return;
    }

    const plan = readFormAsPlan();
    const existingIdx = savedTrips.findIndex((t) => t.name.toLowerCase() === name.toLowerCase());
    let tripId;

    if (existingIdx !== -1) {
      tripId = savedTrips[existingIdx].id;
      savedTrips[existingIdx] = { id: tripId, name, plan };
    } else {
      tripId = `trip_${Date.now()}`;
      savedTrips.push({ id: tripId, name, plan });
    }

    await chrome.storage.local.set({ savedTrips, lastSelectedTripId: tripId, bookingPlan: plan });
    renderSavedTripsDropdown(tripId);
    savePanel.classList.remove('open');
    showFeedback(`Saved trip "${name}"!`);
  });

  deleteTripBtn.addEventListener('click', async () => {
    const id = savedTripsSelect.value;
    if (!id) return;
    const target = savedTrips.find((t) => t.id === id);
    savedTrips = savedTrips.filter((t) => t.id !== id);
    await chrome.storage.local.set({ savedTrips, lastSelectedTripId: '' });
    renderSavedTripsDropdown('');
    showFeedback(`Deleted "${target ? target.name : 'trip'}".`);
  });

  copyTripBtn.addEventListener('click', async () => {
    const plan = readFormAsPlan();
    const missing = validatePlan(plan);
    if (missing.length > 0) {
      showFeedback(`Fill ${missing.join(', ')} before copying.`, true);
      return;
    }

    const text = formatPlanForWhatsApp(plan);
    try {
      await navigator.clipboard.writeText(text);
      showFeedback('Copied! Paste and send on WhatsApp.');
    } catch (_) {
      pasteTextarea.value = text;
      pastePanel.classList.add('open');
      pasteTextarea.focus();
      pasteTextarea.select();
      showFeedback('Press Ctrl+C to copy the trip text.');
    }
  });

  pasteTripBtn.addEventListener('click', async () => {
    await ensureAllIndiaStationsLoaded();
    try {
      const clipText = await navigator.clipboard.readText();
      const parsed = parseSharedText(clipText);
      if (parsed) {
        const wasTrimmed = parsed.quota.includes('TATKAL') && parsed.passengers.length > MAX_PASSENGERS_TATKAL;
        fillFormFromPlan(parsed, true);
        savedTripsSelect.value = '';
        deleteTripBtn.disabled = true;
        autoSaveDraft();
        pastePanel.classList.remove('open');
        if (!wasTrimmed) showFeedback('Trip pasted and filled!');
        return;
      }
      if (clipText && parseNaturalTripCommand(clipText)) {
        applyNaturalLanguageToForm(clipText);
        pastePanel.classList.remove('open');
        return;
      }
    } catch (_) {}

    pasteTextarea.value = '';
    pastePanel.classList.add('open');
    pasteTextarea.focus();
  });

  applyPasteBtn.addEventListener('click', async () => {
    await ensureAllIndiaStationsLoaded();
    const raw = pasteTextarea.value;
    const parsed = parseSharedText(raw);
    if (parsed) {
      const wasTrimmed = parsed.quota.includes('TATKAL') && parsed.passengers.length > MAX_PASSENGERS_TATKAL;
      fillFormFromPlan(parsed, true);
      savedTripsSelect.value = '';
      deleteTripBtn.disabled = true;
      autoSaveDraft();
      pastePanel.classList.remove('open');
      if (!wasTrimmed) showFeedback('Trip filled from message!');
      return;
    }
    if (applyNaturalLanguageToForm(raw)) {
      pastePanel.classList.remove('open');
      return;
    }
    showFeedback('Could not find trip details in pasted text.', true);
  });

  cancelPasteBtn.addEventListener('click', () => pastePanel.classList.remove('open'));

  helpToggleBtn.addEventListener('click', () => {
    feedbackPanel.classList.remove('open');
    helpPanel.classList.toggle('open');
  });

  recheckClockBtn.addEventListener('click', () => checkIstClockSync());

  useArpDateBtn.addEventListener('click', () => {
    if (!lastArpDateIso) return;
    dateInput.value = lastArpDateIso;
    autoSaveDraft();
    showFeedback(`Journey Date set to ${isoToDdMmYyyy(lastArpDateIso)} (60-Day ARP).`);
  });

  quotaSelect.addEventListener('change', () => {
    enforcePassengerLimit(true);
    syncBackupClassOptions();
    autoSaveDraft();
  });

  classSelect.addEventListener('change', () => {
    syncBackupClassOptions();
    autoSaveDraft();
  });

  modeSelect.addEventListener('change', () => {
    syncBackupClassOptions();
    autoSaveDraft();
  });

  paymentMethodSelect.addEventListener('change', () => {
    updatePaymentUI();
    autoSaveDraft();
  });

  if (foodPrefSelect) {
    foodPrefSelect.addEventListener('change', () => {
      updatePaymentUI();
      autoSaveDraft();
    });
  }

  fromInput.addEventListener('change', () => handleManualStationInputCheck('from'));
  toInput.addEventListener('change', () => handleManualStationInputCheck('to'));

  [fromInput, toInput, dateInput, trainInput, backupClassSelect, netbankingBankSelect, reservationChoiceSelect].forEach(
    (el) => {
      el.addEventListener('input', autoSaveDraft);
      el.addEventListener('change', autoSaveDraft);
    }
  );

  addPsgnBtn.addEventListener('click', () => addPassengerRow(''));

  armBtn.addEventListener('click', async () => {
    await ensureAllIndiaStationsLoaded();
    if (!validateBeforeArming()) return;
    const plan = readFormAsPlan();
    runPreFlightMistakeCheck();

    const prevText = armBtn.textContent;
    armBtn.disabled = true;
    armBtn.textContent = 'Checking version...';

    const localVer = getLocalVersion();
    const remoteVer = await fetchRemoteManifestVersion(1500);

    armBtn.textContent = prevText;
    armBtn.disabled = false;

    if (remoteVer && isNewerVersion(remoteVer, localVer)) {
      showUpdateBanner(remoteVer, localVer, true);
      showFeedback(`Update v${remoteVer} available! Update above or click "Arm Anyway".`, true, 5000);
      return;
    }

    if (updateBanner) {
      updateBanner.classList.remove('open', 'urgent');
    }

    await executeArmAgent(plan);
  });

  armAnywayBtn.addEventListener('click', async () => {
    await ensureAllIndiaStationsLoaded();
    if (!validateBeforeArming()) return;
    const plan = readFormAsPlan();
    await executeArmAgent(plan);
  });

  stopBtn.addEventListener('click', async () => {
    renderAlertBanner(null);
    await chrome.storage.local.set({
      armed: false,
      paymentStarted: false,
      agentAlert: null,
      needsReSearch: false
    });
    setStatusUI(false);
    showFeedback('Agent STOPPED.');
  });

  chrome.storage.onChanged.addListener((changes) => {
    if (changes.agentAlert) {
      renderAlertBanner(changes.agentAlert.newValue || null);
    }
    if (changes.armed || changes.agentAlert) {
      chrome.storage.local.get(['armed'], (d) => setStatusUI(!!d.armed));
    }
  });

  // --- Initialize on Popup Open ---
  chrome.storage.local.get(
    [
      'bookingPlan',
      'savedTrips',
      'familyAliases',
      'lastSelectedTripId',
      'armed',
      'agentAlert',
      'feedbackSenderName',
      'cachedIndiaStationsV1'
    ],
    (data) => {
      if (Array.isArray(data.cachedIndiaStationsV1) && data.cachedIndiaStationsV1.length > 500) {
        indexAllIndiaStationPairs(data.cachedIndiaStationsV1);
      } else {
        ensureAllIndiaStationsLoaded();
      }

      savedTrips = Array.isArray(data.savedTrips) ? data.savedTrips : [];
      renderSavedTripsDropdown(data.lastSelectedTripId || '');

      familyAliases = Array.isArray(data.familyAliases) ? data.familyAliases : [];
      renderAliasUI();

      if (data.feedbackSenderName && feedbackNameInput) {
        feedbackNameInput.value = data.feedbackSenderName;
      }

      if (data.bookingPlan) {
        fillFormFromPlan(data.bookingPlan, false);
      } else {
        syncBackupClassOptions('');
        updatePaymentUI();
        addPassengerRow('', true);
        syncReservationChoiceOptions('');
        updateScheduleBanner();
        updatePassengerHeaderLabel();
      }

      renderAlertBanner(data.agentAlert || null);
      setStatusUI(!!data.armed);
      checkIstClockSync();
      checkForExtensionUpdateOnLoad();
      runPreFlightMistakeCheck();
    }
  );
}