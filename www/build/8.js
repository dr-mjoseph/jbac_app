webpackJsonp([8],{

/***/ 436:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
Object.defineProperty(__webpack_exports__, "__esModule", { value: true });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "HospitalRegisterPageModule", function() { return HospitalRegisterPageModule; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_core__ = __webpack_require__(0);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1_ionic_angular__ = __webpack_require__(24);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__hospital_register__ = __webpack_require__(498);
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};



var HospitalRegisterPageModule = /** @class */ (function () {
    function HospitalRegisterPageModule() {
    }
    HospitalRegisterPageModule = __decorate([
        Object(__WEBPACK_IMPORTED_MODULE_0__angular_core__["I" /* NgModule */])({
            declarations: [
                __WEBPACK_IMPORTED_MODULE_2__hospital_register__["a" /* HospitalRegisterPage */],
            ],
            imports: [
                __WEBPACK_IMPORTED_MODULE_1_ionic_angular__["n" /* IonicPageModule */].forChild(__WEBPACK_IMPORTED_MODULE_2__hospital_register__["a" /* HospitalRegisterPage */]),
            ],
        })
    ], HospitalRegisterPageModule);
    return HospitalRegisterPageModule;
}());

//# sourceMappingURL=hospital-register.module.js.map

/***/ }),

/***/ 466:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "b", function() { return HOSPITAL_SERVICES_OPTIONS; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "c", function() { return HOSPITAL_SPECIALIZATION_OPTIONS; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return FALLBACK_HOSPITAL_DENOMINATIONS; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "d", function() { return INDIAN_STATES_AND_DISTRICTS; });
var HOSPITAL_SERVICES_OPTIONS = [
    'OPD',
    'IPD',
    'Emergency / 24x7',
    'ICU',
    'NICU / PICU',
    'Maternity & Delivery',
    'Diagnostics / Lab',
    'Radiology / X-Ray / CT / MRI',
    'Pharmacy',
    'Surgery / Operation Theatre',
    'Physiotherapy',
    'Dental Care',
    'Eye Care / Ophthalmology',
    'Dialysis Unit',
    'Ambulance Service',
    'Blood Bank',
    'Outreach / Medical Camps',
    'Other'
];
var HOSPITAL_SPECIALIZATION_OPTIONS = [
    'General Medicine',
    'Cardiology',
    'Pediatrics',
    'Orthopedics',
    'Gynecology & Obstetrics',
    'General Surgery',
    'Neurology',
    'ENT',
    'Dermatology',
    'Ophthalmology',
    'Psychiatry & Counselling',
    'Urology',
    'Nephrology',
    'Pulmonology',
    'Oncology',
    'Gastroenterology',
    'Emergency Medicine',
    'Family Medicine',
    'Diabetology'
];
var FALLBACK_HOSPITAL_DENOMINATIONS = [
    { id: 1, denomation_name: 'అసెంబ్లీ ఆఫ్ గాడ్-Assembly of God' },
    { id: 2, denomation_name: 'బాప్టిస్ట్-BAPTIST' },
    { id: 3, denomation_name: 'బైబిల్ మిషన్-Bible Mission' },
    { id: 4, denomation_name: 'బ్రదరన్-Bretheran' },
    { id: 5, denomation_name: 'చర్చ్ అఫ్ క్రైస్ట్-Church of Christ' },
    { id: 6, denomation_name: 'సిఎస్ఐ-CSI' },
    { id: 7, denomation_name: 'ఎవాంజలికల్ ఫెలోషిప్-Evangilical Fellowship' },
    { id: 8, denomation_name: 'గోదావరి డెల్టా మిషన్(GDM)-Godavari Delta Mission' },
    { id: 9, denomation_name: 'హెబ్రోను-HEBRON' },
    { id: 10, denomation_name: 'యెహోవా సాక్షులు-Jehova Witness' },
    { id: 11, denomation_name: 'లూథరన్-LUTHERAN' },
    { id: 12, denomation_name: 'ఆర్థడాక్స్-Orthodox' },
    { id: 13, denomation_name: 'పెంతికోస్తు-Penticost' },
    { id: 14, denomation_name: 'కాథలిక్కులు-Catholics' },
    { id: 15, denomation_name: 'సాల్వేషన్ ఆర్మీ-SALVATION ARMY' },
    { id: 16, denomation_name: 'సెవెంత్ డే-Seventh Day' },
    { id: 17, denomation_name: 'ది పెంటికోస్టల్ మిషన్(TPM)-The Penticostal Mission' },
    { id: 18, denomation_name: 'ఇతర డినామినేషన్-Other Denomination' }
];
var INDIAN_STATES_AND_DISTRICTS = [
    {
        id: 1,
        code: 'AP',
        name: 'Andhra Pradesh (ఆంధ్రప్రదేశ్)',
        districts: [
            'Alluri Sitharama Raju', 'Anakapalli', 'Anantapur', 'Annamayya', 'Bapatla',
            'Chittoor', 'Dr. B.R. Ambedkar Konaseema', 'East Godavari', 'Eluru', 'Guntur',
            'Kakinada', 'Krishna', 'Kurnool', 'Nandyal', 'NTR', 'Palnadu',
            'Parvathipuram Manyam', 'Prakasam', 'Sri Potti Sriramulu Nellore',
            'Sri Sathya Sai', 'Srikakulam', 'Tirupati', 'Visakhapatnam',
            'Vizianagaram', 'West Godavari', 'YSR Kadapa'
        ]
    },
    {
        id: 2,
        code: 'TG',
        name: 'Telangana (తెలంగాణ)',
        districts: [
            'Adilabad', 'Bhadradri Kothagudem', 'Hanumakonda', 'Hyderabad', 'Jagtial',
            'Jangaon', 'Jayashankar Bhupalpally', 'Jogulamba Gadwal', 'Kamareddy',
            'Karimnagar', 'Khammam', 'Kumuram Bheem Asifabad', 'Mahabubabad',
            'Mahabubnagar', 'Mancherial', 'Medak', 'Medchal-Malkajgiri', 'Mulugu',
            'Nagarkurnool', 'Nalgonda', 'Narayanpet', 'Nirmal', 'Nizamabad',
            'Peddapalli', 'Rajanna Sircilla', 'Ranga Reddy', 'Sangareddy', 'Siddipet',
            'Suryapet', 'Vikarabad', 'Wanaparthy', 'Warangal', 'Yadadri Bhuvanagiri'
        ]
    },
    {
        id: 3,
        code: 'KA',
        name: 'Karnataka',
        districts: [
            'Bagalkot', 'Ballari', 'Belagavi', 'Bengaluru Rural', 'Bengaluru Urban',
            'Bidar', 'Chamarajanagara', 'Chikkaballapura', 'Chikkamagaluru',
            'Chitradurga', 'Dakshina Kannada', 'Davanagere', 'Dharwad', 'Gadag',
            'Hassan', 'Haveri', 'Kalaburagi', 'Kodagu', 'Kolar', 'Koppal',
            'Mandya', 'Mysuru', 'Raichur', 'Ramanagara', 'Shivamogga', 'Tumakuru',
            'Udupi', 'Uttara Kannada', 'Vijayanagara', 'Vijayapura', 'Yadgir'
        ]
    },
    {
        id: 4,
        code: 'TN',
        name: 'Tamil Nadu',
        districts: [
            'Ariyalur', 'Chengalpattu', 'Chennai', 'Coimbatore', 'Cuddalore',
            'Dharmapuri', 'Dindigul', 'Erode', 'Kallakurichi', 'Kancheepuram',
            'Kanniyakumari', 'Karur', 'Krishnagiri', 'Madurai', 'Mayiladuthurai',
            'Nagapattinam', 'Namakkal', 'Nilgiris', 'Perambalur', 'Pudukkottai',
            'Ramanathapuram', 'Ranipet', 'Salem', 'Sivaganga', 'Tenkasi',
            'Thanjavur', 'Theni', 'Thoothukudi', 'Tiruchirappalli', 'Tirunelveli',
            'Tirupathur', 'Tiruppur', 'Tiruvallur', 'Tiruvannamalai', 'Tiruvarur',
            'Vellore', 'Viluppuram', 'Virudhunagar'
        ]
    },
    {
        id: 5,
        code: 'KL',
        name: 'Kerala',
        districts: [
            'Alappuzha', 'Ernakulam', 'Idukki', 'Kannur', 'Kasaragod', 'Kollam',
            'Kottayam', 'Kozhikode', 'Malappuram', 'Palakkad', 'Pathanamthitta',
            'Thiruvananthapuram', 'Thrissur', 'Wayanad'
        ]
    },
    {
        id: 6,
        code: 'MH',
        name: 'Maharashtra',
        districts: [
            'Ahmednagar', 'Akola', 'Amravati', 'Aurangabad (Chhatrapati Sambhajinagar)',
            'Beed', 'Bhandara', 'Buldhana', 'Chandrapur', 'Dhule', 'Gadchiroli',
            'Gondia', 'Hingoli', 'Jalgaon', 'Jalna', 'Kolhapur', 'Latur',
            'Mumbai City', 'Mumbai Suburban', 'Nagpur', 'Nanded', 'Nandurbar',
            'Nashik', 'Osmanabad (Dharashiv)', 'Palghar', 'Parbhani', 'Pune',
            'Raigad', 'Ratnagiri', 'Sangli', 'Satara', 'Sindhudurg', 'Solapur',
            'Thane', 'Wardha', 'Washim', 'Yavatmal'
        ]
    },
    {
        id: 7,
        code: 'OD',
        name: 'Odisha',
        districts: [
            'Angul', 'Balangir', 'Balasore', 'Bargarh', 'Bhadrak', 'Boudh',
            'Cuttack', 'Deogarh', 'Dhenkanal', 'Gajapati', 'Ganjam',
            'Jagatsinghpur', 'Jajpur', 'Jharsuguda', 'Kalahandi', 'Kandhamal',
            'Kendrapara', 'Kendujhar', 'Khordha', 'Koraput', 'Malkangiri',
            'Mayurbhanj', 'Nabarangpur', 'Nayagarh', 'Nuapada', 'Puri',
            'Rayagada', 'Sambalpur', 'Subarnapur', 'Sundargarh'
        ]
    },
    {
        id: 8,
        code: 'CG',
        name: 'Chhattisgarh',
        districts: [
            'Balod', 'Baloda Bazar', 'Balrampur', 'Bastar', 'Bemetara', 'Bijapur',
            'Bilaspur', 'Dantewada', 'Dhamtari', 'Durg', 'Gariaband',
            'Gaurela-Pendra-Marwahi', 'Janjgir-Champa', 'Jashpur', 'Kabirdham',
            'Kanker', 'Khairagarh-Chhuikhadan-Gandai', 'Kondagaon', 'Korba',
            'Korea', 'Mahasamund', 'Manendragarh-Chirmiri-Bharatpur',
            'Mohla-Manpur-Ambagarh Chowki', 'Mungeli', 'Narayanpur', 'Raigarh',
            'Raipur', 'Rajnandgaon', 'Sakti', 'Sarangarh-Bilaigarh', 'Sukma',
            'Surajpur', 'Surguja'
        ]
    },
    {
        id: 9,
        code: 'MP',
        name: 'Madhya Pradesh',
        districts: [
            'Agar Malwa', 'Alirajpur', 'Anuppur', 'Ashoknagar', 'Balaghat',
            'Barwani', 'Betul', 'Bhind', 'Bhopal', 'Burhanpur', 'Chhatarpur',
            'Chhindwara', 'Damoh', 'Datia', 'Dewas', 'Dhar', 'Dindori', 'Guna',
            'Gwalior', 'Harda', 'Indore', 'Jabalpur', 'Jhabua', 'Katni',
            'Khandwa', 'Khargone', 'Maihar', 'Mandla', 'Mandsaur', 'Mauganj',
            'Morena', 'Narmadapuram', 'Narsinghpur', 'Neemuch', 'Niwari',
            'Pandhurna', 'Panna', 'Raisen', 'Rajgarh', 'Ratlam', 'Rewa', 'Sagar',
            'Satna', 'Sehore', 'Seoni', 'Shahdol', 'Shajapur', 'Sheopur',
            'Shivpuri', 'Sidhi', 'Singrauli', 'Tikamgarh', 'Ujjain', 'Umaria',
            'Vidisha'
        ]
    },
    {
        id: 10,
        code: 'GJ',
        name: 'Gujarat',
        districts: [
            'Ahmedabad', 'Amreli', 'Anand', 'Aravalli', 'Banaskantha', 'Bharuch',
            'Bhavnagar', 'Botad', 'Chhota Udaipur', 'Dahod', 'Dang',
            'Devbhoomi Dwarka', 'Gandhinagar', 'Gir Somnath', 'Jamnagar', 'Junagadh',
            'Kheda', 'Kutch', 'Mahisagar', 'Mehsana', 'Morbi', 'Narmada',
            'Navsari', 'Panchmahal', 'Patan', 'Porbandar', 'Rajkot', 'Sabarkantha',
            'Surat', 'Surendranagar', 'Tapi', 'Vadodara', 'Valsad'
        ]
    },
    {
        id: 11,
        code: 'RJ',
        name: 'Rajasthan',
        districts: [
            'Ajmer', 'Alwar', 'Banswara', 'Baran', 'Barmer', 'Bharatpur',
            'Bhilwara', 'Bikaner', 'Bundi', 'Chittorgarh', 'Churu', 'Dausa',
            'Dholpur', 'Dungarpur', 'Hanumangarh', 'Jaipur', 'Jaisalmer', 'Jalore',
            'Jhalawar', 'Jhunjhunu', 'Jodhpur', 'Karauli', 'Kota', 'Nagaur',
            'Pali', 'Pratapgarh', 'Rajsamand', 'Sawai Madhopur', 'Sikar', 'Sirohi',
            'Sri Ganganagar', 'Tonk', 'Udaipur'
        ]
    },
    {
        id: 12,
        code: 'UP',
        name: 'Uttar Pradesh',
        districts: [
            'Agra', 'Aligarh', 'Ambedkar Nagar', 'Amethi', 'Amroha', 'Auraiya',
            'Ayodhya', 'Azamgarh', 'Baghpat', 'Bahraich', 'Ballia', 'Balrampur',
            'Banda', 'Barabanki', 'Bareilly', 'Basti', 'Bhadohi', 'Bijnor',
            'Budaun', 'Bulandshahr', 'Chandauli', 'Chitrakoot', 'Deoria', 'Etah',
            'Etawah', 'Farrukhabad', 'Fatehpur', 'Firozabad', 'Gautam Buddha Nagar',
            'Ghaziabad', 'Ghazipur', 'Gonda', 'Gorakhpur', 'Hamirpur', 'Hapur',
            'Hardoi', 'Hathras', 'Jalaun', 'Jaunpur', 'Jhansi', 'Kannauj',
            'Kanpur Dehat', 'Kanpur Nagar', 'Kasganj', 'Kaushambi', 'Kushinagar',
            'Lakhimpur Kheri', 'Lalitpur', 'Lucknow', 'Maharajganj', 'Mahoba',
            'Mainpuri', 'Mathura', 'Mau', 'Meerut', 'Mirzapur', 'Moradabad',
            'Muzaffarnagar', 'Pilibhit', 'Pratapgarh', 'Prayagraj', 'Raebareli',
            'Rampur', 'Saharanpur', 'Sambhal', 'Sant Kabir Nagar', 'Shahjahanpur',
            'Shamli', 'Shravasti', 'Siddharthnagar', 'Sitapur', 'Sonbhadra',
            'Sultanpur', 'Unnao', 'Varanasi'
        ]
    },
    {
        id: 13,
        code: 'BR',
        name: 'Bihar',
        districts: [
            'Araria', 'Arwal', 'Aurangabad', 'Banka', 'Begusarai', 'Bhagalpur',
            'Bhojpur', 'Buxar', 'Darbhanga', 'East Champaran', 'Gaya', 'Gopalganj',
            'Jamui', 'Jehanabad', 'Kaimur', 'Katihar', 'Khagaria', 'Kishanganj',
            'Lakhisarai', 'Madhepura', 'Madhubani', 'Munger', 'Muzaffarpur',
            'Nalanda', 'Nawada', 'Patna', 'Purnia', 'Rohtas', 'Saharsa',
            'Samastipur', 'Saran', 'Sheikhpura', 'Sheohar', 'Sitamarhi', 'Siwan',
            'Supaul', 'Vaishali', 'West Champaran'
        ]
    },
    {
        id: 14,
        code: 'WB',
        name: 'West Bengal',
        districts: [
            'Alipurduar', 'Bankura', 'Birbhum', 'Cooch Behar', 'Dakshin Dinajpur',
            'Darjeeling', 'Hooghly', 'Howrah', 'Jalpaiguri', 'Jhargram',
            'Kalimpong', 'Kolkata', 'Malda', 'Murshidabad', 'Nadia',
            'North 24 Parganas', 'Paschim Bardhaman', 'Paschim Medinipur',
            'Purba Bardhaman', 'Purba Medinipur', 'Purulia', 'South 24 Parganas',
            'Uttar Dinajpur'
        ]
    },
    {
        id: 15,
        code: 'JH',
        name: 'Jharkhand',
        districts: [
            'Bokaro', 'Chatra', 'Deoghar', 'Dhanbad', 'Dumka', 'East Singhbhum',
            'Garhwa', 'Giridih', 'Godda', 'Gumla', 'Hazaribagh', 'Jamtara',
            'Khunti', 'Koderma', 'Latehar', 'Lohardaga', 'Pakur', 'Palamu',
            'Ramgarh', 'Ranchi', 'Sahebganj', 'Seraikela Kharsawan', 'Simdega',
            'West Singhbhum'
        ]
    },
    {
        id: 16,
        code: 'AS',
        name: 'Assam',
        districts: [
            'Bajali', 'Baksa', 'Barpeta', 'Biswanath', 'Bongaigaon', 'Cachar',
            'Charaideo', 'Chirang', 'Darrang', 'Dhemaji', 'Dhubri', 'Dibrugarh',
            'Dima Hasao', 'Goalpara', 'Golaghat', 'Hailakandi', 'Hojai', 'Jorhat',
            'Kamrup', 'Kamrup Metropolitan', 'Karbi Anglong', 'Karimganj',
            'Kokrajhar', 'Lakhimpur', 'Majuli', 'Morigaon', 'Nagaon', 'Nalbari',
            'Sivasagar', 'Sonitpur', 'South Salmara-Mankachar', 'Tamulpur',
            'Tinsukia', 'Udalguri', 'West Karbi Anglong'
        ]
    },
    {
        id: 17,
        code: 'PB',
        name: 'Punjab',
        districts: [
            'Amritsar', 'Barnala', 'Bathinda', 'Faridkot', 'Fatehgarh Sahib',
            'Fazilka', 'Ferozepur', 'Gurdaspur', 'Hoshiarpur', 'Jalandhar',
            'Kapurthala', 'Ludhiana', 'Malerkotla', 'Mansa', 'Moga', 'Mohali',
            'Muktsar', 'Pathankot', 'Patiala', 'Rupnagar', 'Sangrur',
            'Shaheed Bhagat Singh Nagar', 'Tarn Taran'
        ]
    },
    {
        id: 18,
        code: 'HR',
        name: 'Haryana',
        districts: [
            'Ambala', 'Bhiwani', 'Charkhi Dadri', 'Faridabad', 'Fatehabad',
            'Gurugram', 'Hisar', 'Jhajjar', 'Jind', 'Kaithal', 'Karnal',
            'Kurukshetra', 'Mahendragarh', 'Nuh', 'Palwal', 'Panchkula', 'Panipat',
            'Rewari', 'Rohtak', 'Sirsa', 'Sonipat', 'Yamunanagar'
        ]
    },
    {
        id: 19,
        code: 'UK',
        name: 'Uttarakhand',
        districts: [
            'Almora', 'Bageshwar', 'Chamoli', 'Champawat', 'Dehradun', 'Haridwar',
            'Nainital', 'Pauri Garhwal', 'Pithoragarh', 'Rudraprayag',
            'Tehri Garhwal', 'Udham Singh Nagar', 'Uttarkashi'
        ]
    },
    {
        id: 20,
        code: 'HP',
        name: 'Himachal Pradesh',
        districts: [
            'Bilaspur', 'Chamba', 'Hamirpur', 'Kangra', 'Kinnaur', 'Kullu',
            'Lahaul and Spiti', 'Mandi', 'Shimla', 'Sirmaur', 'Solan', 'Una'
        ]
    },
    {
        id: 21,
        code: 'GA',
        name: 'Goa',
        districts: ['North Goa', 'South Goa']
    },
    {
        id: 22,
        code: 'TR',
        name: 'Tripura',
        districts: [
            'Dhalai', 'Gomati', 'Khowai', 'North Tripura', 'Sepahijala',
            'South Tripura', 'Unakoti', 'West Tripura'
        ]
    },
    {
        id: 23,
        code: 'ML',
        name: 'Meghalaya',
        districts: [
            'East Garo Hills', 'East Jaintia Hills', 'East Khasi Hills',
            'Eastern West Khasi Hills', 'North Garo Hills', 'Ri-Bhoi',
            'South Garo Hills', 'South West Garo Hills', 'South West Khasi Hills',
            'West Garo Hills', 'West Jaintia Hills', 'West Khasi Hills'
        ]
    },
    {
        id: 24,
        code: 'MN',
        name: 'Manipur',
        districts: [
            'Bishnupur', 'Chandel', 'Churachandpur', 'Imphal East', 'Imphal West',
            'Jiribam', 'Kakching', 'Kamjong', 'Kangpokpi', 'Noney', 'Pherzawl',
            'Senapati', 'Tamenglong', 'Tengnoupal', 'Thoubal', 'Ukhrul'
        ]
    },
    {
        id: 25,
        code: 'NL',
        name: 'Nagaland',
        districts: [
            'Chumoukedima', 'Dimapur', 'Kiphire', 'Kohima', 'Longleng',
            'Mokokchung', 'Mon', 'Niuland', 'Noklak', 'Peren', 'Phek',
            'Shamator', 'Tseminyu', 'Tuensang', 'Wokha', 'Zunheboto'
        ]
    },
    {
        id: 26,
        code: 'AR',
        name: 'Arunachal Pradesh',
        districts: [
            'Anjaw', 'Changlang', 'Dibang Valley', 'East Kameng', 'East Siang',
            'Itanagar Capital Complex', 'Kamle', 'Kra Daadi', 'Kurung Kumey',
            'Lepa Rada', 'Lohit', 'Longding', 'Lower Dibang Valley', 'Lower Siang',
            'Lower Subansiri', 'Namsai', 'Pakke Kessang', 'Papum Pare',
            'Shi Yomi', 'Siang', 'Tawang', 'Tirap', 'Upper Siang',
            'Upper Subansiri', 'West Kameng', 'West Siang'
        ]
    },
    {
        id: 27,
        code: 'MZ',
        name: 'Mizoram',
        districts: [
            'Aizawl', 'Champhai', 'Hnahthial', 'Khawzawl', 'Kolasib',
            'Lawngtlai', 'Lunglei', 'Mamit', 'Saitual', 'Serchhip', 'Siaha'
        ]
    },
    {
        id: 28,
        code: 'SK',
        name: 'Sikkim',
        districts: ['Gangtok', 'Gyalshing', 'Mangan', 'Namchi', 'Pakyong', 'Soreng']
    },
    {
        id: 29,
        code: 'DL',
        name: 'Delhi (NCT)',
        districts: [
            'Central Delhi', 'East Delhi', 'New Delhi', 'North Delhi',
            'North East Delhi', 'North West Delhi', 'Shahdara', 'South Delhi',
            'South East Delhi', 'South West Delhi', 'West Delhi'
        ]
    },
    {
        id: 30,
        code: 'PY',
        name: 'Puducherry',
        districts: ['Karaikal', 'Mahe', 'Puducherry', 'Yanam']
    },
    {
        id: 31,
        code: 'CH',
        name: 'Chandigarh',
        districts: ['Chandigarh']
    },
    {
        id: 32,
        code: 'JK',
        name: 'Jammu & Kashmir',
        districts: [
            'Anantnag', 'Bandipora', 'Baramulla', 'Budgam', 'Doda', 'Ganderbal',
            'Jammu', 'Kathua', 'Kishtwar', 'Kulgam', 'Kupwara', 'Poonch',
            'Pulwama', 'Rajouri', 'Ramban', 'Reasi', 'Samba', 'Shopian',
            'Srinagar', 'Udhampur'
        ]
    },
    {
        id: 33,
        code: 'LA',
        name: 'Ladakh',
        districts: ['Kargil', 'Leh']
    },
    {
        id: 34,
        code: 'AN',
        name: 'Andaman & Nicobar Islands',
        districts: ['Nicobar', 'North and Middle Andaman', 'South Andaman']
    },
    {
        id: 35,
        code: 'DN',
        name: 'Dadra & Nagar Haveli and Daman & Diu',
        districts: ['Dadra and Nagar Haveli', 'Daman', 'Diu']
    },
    {
        id: 36,
        code: 'LD',
        name: 'Lakshadweep',
        districts: ['Lakshadweep']
    }
];
//# sourceMappingURL=hospital_master_data.js.map

/***/ }),

/***/ 498:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return HospitalRegisterPage; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_core__ = __webpack_require__(0);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1_ionic_angular__ = __webpack_require__(24);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__angular_forms__ = __webpack_require__(21);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__providers_service_service__ = __webpack_require__(128);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4__providers_service_hospital_master_data__ = __webpack_require__(466);
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};





var HospitalRegisterPage = /** @class */ (function () {
    function HospitalRegisterPage(navCtrl, fb, alertCtrl, loadingCtrl, toastCtrl, service, cdRef) {
        this.navCtrl = navCtrl;
        this.fb = fb;
        this.alertCtrl = alertCtrl;
        this.loadingCtrl = loadingCtrl;
        this.toastCtrl = toastCtrl;
        this.service = service;
        this.cdRef = cdRef;
        this.submitted = false;
        this.denominations = __WEBPACK_IMPORTED_MODULE_4__providers_service_hospital_master_data__["a" /* FALLBACK_HOSPITAL_DENOMINATIONS */].slice();
        this.showOtherDenomination = false;
        this.serviceOptions = __WEBPACK_IMPORTED_MODULE_4__providers_service_hospital_master_data__["b" /* HOSPITAL_SERVICES_OPTIONS */].slice();
        this.selectedServices = [];
        this.specializationOptions = __WEBPACK_IMPORTED_MODULE_4__providers_service_hospital_master_data__["c" /* HOSPITAL_SPECIALIZATION_OPTIONS */].slice();
        this.selectedSpecializations = [];
        this.customSpecializationInput = '';
        this.indianStates = __WEBPACK_IMPORTED_MODULE_4__providers_service_hospital_master_data__["d" /* INDIAN_STATES_AND_DISTRICTS */];
        this.availableDistricts = [];
        this.hospitalForm = this.fb.group({
            owner_name: ['', [__WEBPACK_IMPORTED_MODULE_2__angular_forms__["f" /* Validators */].required, __WEBPACK_IMPORTED_MODULE_2__angular_forms__["f" /* Validators */].minLength(2)]],
            qualification: ['', [__WEBPACK_IMPORTED_MODULE_2__angular_forms__["f" /* Validators */].required]],
            doctor_reg_number: ['', [__WEBPACK_IMPORTED_MODULE_2__angular_forms__["f" /* Validators */].required]],
            denomination_id: ['', [__WEBPACK_IMPORTED_MODULE_2__angular_forms__["f" /* Validators */].required]],
            denomination_other: [''],
            hospital_name: ['', [__WEBPACK_IMPORTED_MODULE_2__angular_forms__["f" /* Validators */].required, __WEBPACK_IMPORTED_MODULE_2__angular_forms__["f" /* Validators */].minLength(2)]],
            hospital_reg_number: ['', [__WEBPACK_IMPORTED_MODULE_2__angular_forms__["f" /* Validators */].required]],
            services_offered: [[], [__WEBPACK_IMPORTED_MODULE_2__angular_forms__["f" /* Validators */].required]],
            specializations: ['', [__WEBPACK_IMPORTED_MODULE_2__angular_forms__["f" /* Validators */].required]],
            total_beds: ['', [__WEBPACK_IMPORTED_MODULE_2__angular_forms__["f" /* Validators */].required, __WEBPACK_IMPORTED_MODULE_2__angular_forms__["f" /* Validators */].pattern(/^[1-9][0-9]*$/)]],
            state_name: ['', [__WEBPACK_IMPORTED_MODULE_2__angular_forms__["f" /* Validators */].required]],
            district_name: ['', [__WEBPACK_IMPORTED_MODULE_2__angular_forms__["f" /* Validators */].required]],
            address: ['', [__WEBPACK_IMPORTED_MODULE_2__angular_forms__["f" /* Validators */].required, __WEBPACK_IMPORTED_MODULE_2__angular_forms__["f" /* Validators */].minLength(5)]]
        });
    }
    HospitalRegisterPage.prototype.ionViewDidLoad = function () {
        this.loadDenominations();
    };
    HospitalRegisterPage.prototype.gotohome = function () {
        this.navCtrl.setRoot('HomePage');
    };
    HospitalRegisterPage.prototype.loadDenominations = function () {
        var _this = this;
        this.service.getdenomation().subscribe(function (res) {
            if (res && Array.isArray(res.data) && res.data.length > 0) {
                _this.denominations = res.data
                    .map(function (d, idx) {
                    var label = String(d.denomation_name || d.denomination_name || d.name || '').trim();
                    return { id: d.id || idx + 1, denomation_name: label };
                })
                    .filter(function (d) { return d.denomation_name.length > 0; });
            }
        }, function () {
            _this.denominations = __WEBPACK_IMPORTED_MODULE_4__providers_service_hospital_master_data__["a" /* FALLBACK_HOSPITAL_DENOMINATIONS */].slice();
        });
    };
    HospitalRegisterPage.prototype.onDenominationChange = function (val) {
        var found = this.denominations.filter(function (d) { return String(d.id) === String(val); })[0];
        var label = found ? String(found.denomation_name || '') : '';
        this.showOtherDenomination = /other|ఇతర/i.test(label) || String(val) === 'other';
        var otherCtrl = this.hospitalForm.get('denomination_other');
        if (otherCtrl) {
            if (this.showOtherDenomination) {
                otherCtrl.setValidators([__WEBPACK_IMPORTED_MODULE_2__angular_forms__["f" /* Validators */].required]);
            }
            else {
                otherCtrl.clearValidators();
                otherCtrl.setValue('');
            }
            otherCtrl.updateValueAndValidity();
        }
    };
    HospitalRegisterPage.prototype.onServicesChange = function (val) {
        this.selectedServices = Array.isArray(val) ? val.slice() : [];
    };
    HospitalRegisterPage.prototype.removeService = function (srv) {
        this.selectedServices = this.selectedServices.filter(function (item) { return item !== srv; });
        this.hospitalForm.patchValue({ services_offered: this.selectedServices });
    };
    HospitalRegisterPage.prototype.isSpecializationSelected = function (spec) {
        return this.selectedSpecializations.indexOf(spec) !== -1;
    };
    HospitalRegisterPage.prototype.toggleSpecialization = function (spec) {
        if (this.isSpecializationSelected(spec)) {
            this.selectedSpecializations = this.selectedSpecializations.filter(function (s) { return s !== spec; });
        }
        else {
            this.selectedSpecializations = this.selectedSpecializations.concat([spec]);
        }
        this.syncSpecializationsControl();
    };
    HospitalRegisterPage.prototype.addCustomSpecialization = function () {
        var raw = (this.customSpecializationInput || '').trim();
        if (!raw)
            return;
        var parts = raw.split(',').map(function (p) { return p.trim(); }).filter(Boolean);
        var _loop_1 = function (i) {
            var part = parts[i];
            var exists = this_1.selectedSpecializations.some(function (s) { return s.toLowerCase() === part.toLowerCase(); });
            if (!exists) {
                this_1.selectedSpecializations = this_1.selectedSpecializations.concat([part]);
            }
        };
        var this_1 = this;
        for (var i = 0; i < parts.length; i++) {
            _loop_1(i);
        }
        this.customSpecializationInput = '';
        this.syncSpecializationsControl();
    };
    HospitalRegisterPage.prototype.removeSpecialization = function (spec) {
        this.selectedSpecializations = this.selectedSpecializations.filter(function (s) { return s !== spec; });
        this.syncSpecializationsControl();
    };
    HospitalRegisterPage.prototype.syncSpecializationsControl = function () {
        var val = this.selectedSpecializations.join(', ');
        this.hospitalForm.patchValue({ specializations: val });
    };
    HospitalRegisterPage.prototype.onStateChange = function (selectedStateName) {
        var _this = this;
        this.hospitalForm.patchValue({ district_name: '' });
        this.availableDistricts = [];
        if (!selectedStateName)
            return;
        var matchedState = this.indianStates.filter(function (s) { return s.name === selectedStateName; })[0];
        if (matchedState) {
            this.availableDistricts = matchedState.districts.map(function (dName) { return ({ name: dName }); });
            if (matchedState.id === 1 || matchedState.id === 2) {
                this.service.getdistrict(matchedState.id).subscribe(function (res) {
                    if (res && res.status === 200 && Array.isArray(res.data) && res.data.length > 0) {
                        _this.availableDistricts = res.data.map(function (d) { return ({
                            id: d.id,
                            name: d.distrct_nm || d.district_name || d.name
                        }); });
                        _this.cdRef.detectChanges();
                    }
                }, function () { });
            }
        }
    };
    HospitalRegisterPage.prototype.submitHospital = function () {
        var _this = this;
        this.submitted = true;
        this.syncSpecializationsControl();
        var raw = this.hospitalForm.value;
        var servicesArr = Array.isArray(raw.services_offered)
            ? raw.services_offered
            : this.selectedServices;
        if (this.hospitalForm.invalid || servicesArr.length === 0 || this.selectedSpecializations.length === 0) {
            var missing = [];
            if (this.hospitalForm.get('owner_name').invalid)
                missing.push('Name of the Owner');
            if (this.hospitalForm.get('qualification').invalid)
                missing.push('Qualification');
            if (this.hospitalForm.get('doctor_reg_number').invalid)
                missing.push("Doctor's Reg No");
            if (this.hospitalForm.get('denomination_id').invalid || (this.showOtherDenomination && this.hospitalForm.get('denomination_other').invalid))
                missing.push('Denomination');
            if (this.hospitalForm.get('hospital_name').invalid)
                missing.push('Hospital Name');
            if (this.hospitalForm.get('hospital_reg_number').invalid)
                missing.push('Hospital Reg No');
            if (servicesArr.length === 0)
                missing.push('Services Offered');
            if (this.selectedSpecializations.length === 0)
                missing.push('Specializations');
            if (this.hospitalForm.get('total_beds').invalid)
                missing.push('Total Beds Capacity');
            if (this.hospitalForm.get('state_name').invalid)
                missing.push('State');
            if (this.hospitalForm.get('district_name').invalid)
                missing.push('District');
            if (this.hospitalForm.get('address').invalid)
                missing.push('Hospital Address');
            this.alertCtrl.create({
                mode: 'ios',
                title: 'దయచేసి వివరాలను పూరించండి',
                message: 'Required fields missing: ' + missing.join(', '),
                buttons: ['OK']
            }).present();
            return;
        }
        var matchedDenom = this.denominations.filter(function (d) { return String(d.id) === String(raw.denomination_id); })[0];
        var matchedState = this.indianStates.filter(function (s) { return s.name === raw.state_name; })[0];
        var matchedDist = this.availableDistricts.filter(function (d) { return d.name === raw.district_name; })[0];
        var payload = {
            owner_name: String(raw.owner_name || '').trim(),
            qualification: String(raw.qualification || '').trim(),
            doctor_reg_number: String(raw.doctor_reg_number || '').trim(),
            denomination_id: matchedDenom && !isNaN(Number(matchedDenom.id)) ? Number(matchedDenom.id) : null,
            denomination: matchedDenom ? matchedDenom.denomation_name : String(raw.denomination_other || 'Other').trim(),
            denomination_other: String(raw.denomination_other || '').trim(),
            hospital_name: String(raw.hospital_name || '').trim(),
            hospital_reg_number: String(raw.hospital_reg_number || '').trim(),
            services_offered: servicesArr.join(', '),
            specializations: this.selectedSpecializations.join(', '),
            total_beds: Number(raw.total_beds),
            state_id: matchedState ? matchedState.id : null,
            state_name: String(raw.state_name || '').trim(),
            district_id: matchedDist && matchedDist.id ? matchedDist.id : null,
            district_name: String(raw.district_name || '').trim(),
            address: String(raw.address || '').trim()
        };
        var loader = this.loadingCtrl.create({ content: 'నమోదు జరుగుతోంది... దయచేసి వేచి ఉండండి...' });
        loader.present();
        this.service.registerHospital(payload).subscribe(function (res) {
            loader.dismiss().catch(function () { });
            if (res && res.status === 200) {
                var hName = payload.hospital_name;
                _this.resetFormCompletely();
                _this.alertCtrl.create({
                    mode: 'ios',
                    title: 'ఆసుపత్రి నమోదు విజయవంతమైంది! 🎉',
                    message: hName + " \u0C35\u0C3F\u0C35\u0C30\u0C3E\u0C32\u0C41 \u0C35\u0C3F\u0C1C\u0C2F\u0C35\u0C02\u0C24\u0C02\u0C17\u0C3E \u0C28\u0C2E\u0C4B\u0C26\u0C41 \u0C1A\u0C47\u0C2F\u0C2C\u0C21\u0C4D\u0C21\u0C3E\u0C2F\u0C3F.",
                    buttons: [
                        {
                            text: 'మరో నమోదు (New)',
                            role: 'cancel'
                        },
                        {
                            text: 'ఆసుపత్రులు చూడండి (Directory)',
                            handler: function () {
                                _this.navCtrl.push('HospitalsPage');
                            }
                        }
                    ]
                }).present();
            }
            else {
                _this.alertCtrl.create({
                    mode: 'ios',
                    title: 'నమోదు విఫలమైంది',
                    message: (res && res.message) ? res.message : 'Unable to register hospital. Please check all inputs.',
                    buttons: ['OK']
                }).present();
            }
        }, function (err) {
            loader.dismiss().catch(function () { });
            console.error('Mobile hospital registration error:', err);
            _this.alertCtrl.create({
                mode: 'ios',
                title: 'సర్వర్ సమస్య',
                message: 'Network error while submitting. Please try again.',
                buttons: ['OK']
            }).present();
        });
    };
    HospitalRegisterPage.prototype.resetFormCompletely = function () {
        this.submitted = false;
        this.selectedServices = [];
        this.selectedSpecializations = [];
        this.customSpecializationInput = '';
        this.showOtherDenomination = false;
        this.availableDistricts = [];
        this.hospitalForm.reset({
            owner_name: '',
            qualification: '',
            doctor_reg_number: '',
            denomination_id: '',
            denomination_other: '',
            hospital_name: '',
            hospital_reg_number: '',
            services_offered: [],
            specializations: '',
            total_beds: '',
            state_name: '',
            district_name: '',
            address: ''
        });
        var otherCtrl = this.hospitalForm.get('denomination_other');
        if (otherCtrl) {
            otherCtrl.clearValidators();
            otherCtrl.updateValueAndValidity();
        }
    };
    HospitalRegisterPage = __decorate([
        Object(__WEBPACK_IMPORTED_MODULE_0__angular_core__["m" /* Component */])({
            selector: 'page-hospital-register',template:/*ion-inline-start:"C:\Users\rajes\StudioProjects\jbac_app\src\pages\hospital-register\hospital-register.html"*/'<ion-header>\n  <ion-navbar color="primary">\n    <ion-title style="text-align: center; font-size: 15px;">\n      <b>క్రిస్టియన్ ఆసుపత్రి నమోదు</b>\n    </ion-title>\n    <ion-buttons end>\n      <button ion-button icon-only (click)="gotohome()">\n        <ion-icon name="home"></ion-icon>\n      </button>\n    </ion-buttons>\n  </ion-navbar>\n</ion-header>\n\n<ion-content class="pagecss">\n  <div class="form-card">\n    <div class="header-box">\n      <div style="font-size: 30px; margin-bottom: 4px;">🏥</div>\n      <h3 style="margin: 0; font-size: 16px; font-weight: bold;">క్రిస్టియన్ ఆసుపత్రి రిజిస్ట్రేషన్</h3>\n      <p style="margin: 4px 0 0 0; font-size: 11.5px; opacity: 0.92;">\n        Christian Hospital Registration — Owner, Medical Services &amp; Location Details\n      </p>\n    </div>\n\n    <form [formGroup]="hospitalForm" (ngSubmit)="submitHospital()">\n\n      <div class="section-heading">1. యజమాని &amp; వైద్యుని వివరాలు (Owner &amp; Doctor Details)</div>\n\n      <ion-item class="custom-item">\n        <ion-label stacked>యజమాని పేరు (Name of the Owner) <span class="req">*</span></ion-label>\n        <ion-input type="text" formControlName="owner_name" placeholder="e.g. Dr. Samuel Paul"></ion-input>\n      </ion-item>\n\n      <ion-item class="custom-item">\n        <ion-label stacked>విద్యార్హత (Qualification) <span class="req">*</span></ion-label>\n        <ion-input type="text" formControlName="qualification" placeholder="e.g. MBBS, MD, MS"></ion-input>\n      </ion-item>\n\n      <ion-item class="custom-item">\n        <ion-label stacked>డాక్టర్ రిజిస్ట్రేషన్ నంబర్ (Doctor\'s Reg No) <span class="req">*</span></ion-label>\n        <ion-input type="text" formControlName="doctor_reg_number" placeholder="e.g. APMC/FMR/2018/10452"></ion-input>\n      </ion-item>\n\n      <ion-item class="custom-item">\n        <ion-label stacked>డాక్టర్ డినామినేషన్ (Christian Denomination) <span class="req">*</span></ion-label>\n        <ion-select formControlName="denomination_id" (ionChange)="onDenominationChange($event)"\n                    okText="ఎంచుకోండి" cancelText="రద్దు" placeholder="డినామినేషన్ ఎంచుకోండి">\n          <ion-option *ngFor="let item of denominations" [value]="item.id">{{ item.denomation_name }}</ion-option>\n        </ion-select>\n      </ion-item>\n\n      <ion-item class="custom-item" *ngIf="showOtherDenomination">\n        <ion-label stacked>ఇతర డినామినేషన్ పేరు (Specify Denomination) <span class="req">*</span></ion-label>\n        <ion-input type="text" formControlName="denomination_other" placeholder="Enter your denomination name"></ion-input>\n      </ion-item>\n\n      <div class="section-heading">2. ఆసుపత్రి వివరాలు &amp; సేవలు (Hospital Profile &amp; Services)</div>\n\n      <ion-item class="custom-item">\n        <ion-label stacked>ఆసుపత్రి పేరు (Hospital Name) <span class="req">*</span></ion-label>\n        <ion-input type="text" formControlName="hospital_name" placeholder="e.g. Bethesda Mission Hospital"></ion-input>\n      </ion-item>\n\n      <ion-item class="custom-item">\n        <ion-label stacked>ఆసుపత్రి రిజిస్ట్రేషన్ నంబర్ (Hospital Reg No) <span class="req">*</span></ion-label>\n        <ion-input type="text" formControlName="hospital_reg_number" placeholder="e.g. CEA-AP-2021-5521"></ion-input>\n      </ion-item>\n\n      <ion-item class="custom-item">\n        <ion-label stacked>అందించే వైద్య సేవలు (Services Offered - Multi-select) <span class="req">*</span></ion-label>\n        <ion-select formControlName="services_offered" multiple="true"\n                    (ionChange)="onServicesChange($event)"\n                    okText="ఎంచుకోండి" cancelText="రద్దు" placeholder="OPD, IPD, ICU, Emergency...">\n          <ion-option *ngFor="let srv of serviceOptions" [value]="srv">{{ srv }}</ion-option>\n        </ion-select>\n      </ion-item>\n\n      <div class="chip-wrap" *ngIf="selectedServices.length > 0">\n        <span class="chip-pill chip-blue" *ngFor="let srv of selectedServices" tappable (click)="removeService(srv)">\n          {{ srv }} ×\n        </span>\n      </div>\n\n      <!-- Specializations Multi-Select Tags & Custom Entry -->\n      <div class="spec-box">\n        <div class="spec-title">\n          స్పెషలైజేషన్స్ (Specializations) <span class="req">*</span>\n        </div>\n        <div class="spec-hint">ట్యాగ్‌లపై నొక్కి ఎంచుకోండి లేదా కొత్తది జత చేయండి:</div>\n        <div class="chip-wrap">\n          <button type="button" *ngFor="let spec of specializationOptions"\n                  class="spec-btn"\n                  [class.spec-btn-active]="isSpecializationSelected(spec)"\n                  (click)="toggleSpecialization(spec)">\n            {{ isSpecializationSelected(spec) ? \'✓ \' : \'+ \' }}{{ spec }}\n          </button>\n        </div>\n        <div class="custom-spec-row">\n          <input type="text" [(ngModel)]="customSpecializationInput" [ngModelOptions]="{standalone: true}"\n                 class="custom-spec-input" placeholder="Other specialization (e.g. Neonatology)">\n          <button type="button" class="custom-spec-add-btn" (click)="addCustomSpecialization()">+ Add</button>\n        </div>\n        <div class="chip-wrap" *ngIf="selectedSpecializations.length > 0">\n          <span class="chip-pill chip-green" *ngFor="let spec of selectedSpecializations" tappable (click)="removeSpecialization(spec)">\n            {{ spec }} ×\n          </span>\n        </div>\n      </div>\n\n      <ion-item class="custom-item">\n        <ion-label stacked>మొత్తం పడకల సామర్థ్యం (Total Beds Capacity) <span class="req">*</span></ion-label>\n        <ion-input type="number" inputmode="numeric" min="1" formControlName="total_beds" placeholder="e.g. 50"></ion-input>\n      </ion-item>\n\n      <div class="section-heading">3. ప్రాంతం &amp; పూర్తి చిరునామా (Location &amp; Address)</div>\n\n      <ion-item class="custom-item">\n        <ion-label stacked>రాష్ట్రం (State) <span class="req">*</span></ion-label>\n        <ion-select formControlName="state_name" (ionChange)="onStateChange($event)"\n                    okText="ఎంచుకోండి" cancelText="రద్దు" placeholder="రాష్ట్రాన్ని ఎంచుకోండి (Select State)">\n          <ion-option *ngFor="let st of indianStates" [value]="st.name">{{ st.name }}</ion-option>\n        </ion-select>\n      </ion-item>\n\n      <ion-item class="custom-item">\n        <ion-label stacked>జిల్లా (District) <span class="req">*</span></ion-label>\n        <ion-select formControlName="district_name"\n                    [disabled]="availableDistricts.length === 0"\n                    okText="ఎంచుకోండి" cancelText="రద్దు"\n                    [placeholder]="availableDistricts.length > 0 ? \'జిల్లాను ఎంచుకోండి (Select District)\' : \'ముందుగా రాష్ట్రాన్ని ఎంచుకోండి\'">\n          <ion-option *ngFor="let d of availableDistricts" [value]="d.name">{{ d.name }}</ion-option>\n        </ion-select>\n      </ion-item>\n\n      <ion-item class="custom-item">\n        <ion-label stacked>పూర్తి చిరునామా (Hospital Address) <span class="req">*</span></ion-label>\n        <ion-textarea rows="3" formControlName="address" placeholder="Door No, Street, Town / City, Pincode"></ion-textarea>\n      </ion-item>\n\n      <div class="action-bar">\n        <button ion-button block type="submit" class="submit-btn">\n          ఆసుపత్రిని నమోదు చేయండి (Submit Registration)\n        </button>\n        <button ion-button block outline type="button" class="reset-btn" (click)="resetFormCompletely()">\n          రీసెట్ (Reset Form)\n        </button>\n      </div>\n    </form>\n  </div>\n</ion-content>\n'/*ion-inline-end:"C:\Users\rajes\StudioProjects\jbac_app\src\pages\hospital-register\hospital-register.html"*/,
        }),
        __metadata("design:paramtypes", [__WEBPACK_IMPORTED_MODULE_1_ionic_angular__["s" /* NavController */],
            __WEBPACK_IMPORTED_MODULE_2__angular_forms__["a" /* FormBuilder */],
            __WEBPACK_IMPORTED_MODULE_1_ionic_angular__["b" /* AlertController */],
            __WEBPACK_IMPORTED_MODULE_1_ionic_angular__["o" /* LoadingController */],
            __WEBPACK_IMPORTED_MODULE_1_ionic_angular__["w" /* ToastController */],
            __WEBPACK_IMPORTED_MODULE_3__providers_service_service__["a" /* ServiceProvider */],
            __WEBPACK_IMPORTED_MODULE_0__angular_core__["j" /* ChangeDetectorRef */]])
    ], HospitalRegisterPage);
    return HospitalRegisterPage;
}());

//# sourceMappingURL=hospital-register.js.map

/***/ })

});
//# sourceMappingURL=8.js.map