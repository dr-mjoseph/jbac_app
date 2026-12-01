webpackJsonp([7],{

/***/ 440:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
Object.defineProperty(__webpack_exports__, "__esModule", { value: true });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "HospitalsPageModule", function() { return HospitalsPageModule; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_core__ = __webpack_require__(0);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1_ionic_angular__ = __webpack_require__(24);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__hospitals__ = __webpack_require__(501);
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};



var HospitalsPageModule = /** @class */ (function () {
    function HospitalsPageModule() {
    }
    HospitalsPageModule = __decorate([
        Object(__WEBPACK_IMPORTED_MODULE_0__angular_core__["I" /* NgModule */])({
            declarations: [
                __WEBPACK_IMPORTED_MODULE_2__hospitals__["a" /* HospitalsPage */],
            ],
            imports: [
                __WEBPACK_IMPORTED_MODULE_1_ionic_angular__["n" /* IonicPageModule */].forChild(__WEBPACK_IMPORTED_MODULE_2__hospitals__["a" /* HospitalsPage */]),
            ],
        })
    ], HospitalsPageModule);
    return HospitalsPageModule;
}());

//# sourceMappingURL=hospitals.module.js.map

/***/ }),

/***/ 469:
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
    'Vaccination / Immunization',
    'Telemedicine',
    'Outreach / Medical Camps',
    'Other'
];
var HOSPITAL_SPECIALIZATION_OPTIONS = [
    'General Medicine',
    'Cardiology',
    'Cardiothoracic Surgery',
    'Pediatrics',
    'Neonatology',
    'Orthopedics & Joint Replacement',
    'Spine Surgery',
    'Gynecology & Obstetrics',
    'High-Risk Pregnancy & Infertility',
    'General & Laparoscopic Surgery',
    'Neurology',
    'Neurosurgery',
    'ENT (Ear, Nose & Throat)',
    'Dermatology & Cosmetology',
    'Ophthalmology / Eye Care',
    'Psychiatry & Behavioural Health',
    'Urology & Andrology',
    'Nephrology & Dialysis',
    'Pulmonology & Chest Medicine',
    'Oncology (Medical & Surgical)',
    'Gastroenterology & Hepatology',
    'Endocrinology & Diabetology',
    'Rheumatology',
    'Haematology',
    'Plastic & Reconstructive Surgery',
    'Vascular Surgery',
    'Emergency & Trauma Care',
    'Critical Care / ICU Medicine',
    'Anesthesiology',
    'Pain Management & Palliative Care',
    'Geriatrics',
    'Physical Medicine & Rehabilitation',
    'Sports Medicine',
    'Dental & Maxillofacial Surgery',
    'Radiology & Interventional Imaging',
    'Pathology & Laboratory Medicine',
    'Infectious Diseases',
    'Family & Community Medicine',
    'Pediatric Surgery',
    'Physiotherapy & Nutrition'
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

/***/ 501:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return HospitalsPage; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_core__ = __webpack_require__(0);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1_ionic_angular__ = __webpack_require__(24);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__providers_service_service__ = __webpack_require__(128);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__providers_service_hospital_master_data__ = __webpack_require__(469);
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};




var HospitalsPage = /** @class */ (function () {
    function HospitalsPage(navCtrl, loadingCtrl, service, cdRef) {
        this.navCtrl = navCtrl;
        this.loadingCtrl = loadingCtrl;
        this.service = service;
        this.cdRef = cdRef;
        this.allHospitals = [];
        this.filteredHospitals = [];
        this.isLoading = false;
        this.showFilters = true;
        this.selectedState = '';
        this.selectedDistrict = '';
        this.selectedService = '';
        this.selectedSpecialization = '';
        this.searchTerm = '';
        this.indianStates = __WEBPACK_IMPORTED_MODULE_3__providers_service_hospital_master_data__["d" /* INDIAN_STATES_AND_DISTRICTS */];
        this.availableDistricts = [];
        this.serviceOptions = __WEBPACK_IMPORTED_MODULE_3__providers_service_hospital_master_data__["b" /* HOSPITAL_SERVICES_OPTIONS */].slice();
        this.specializationOptions = __WEBPACK_IMPORTED_MODULE_3__providers_service_hospital_master_data__["c" /* HOSPITAL_SPECIALIZATION_OPTIONS */].slice();
    }
    HospitalsPage.prototype.ionViewWillEnter = function () {
        this.fetchHospitals();
    };
    HospitalsPage.prototype.gotohome = function () {
        this.navCtrl.setRoot('HomePage');
    };
    HospitalsPage.prototype.openRegistration = function () {
        this.navCtrl.push('HospitalRegisterPage');
    };
    HospitalsPage.prototype.openMapLink = function (url) {
        if (!url)
            return;
        window.open(url, '_system');
    };
    HospitalsPage.prototype.formatSubLocation = function (h) {
        return [h ? h.panchayat_name : '', h ? h.mandal_name : '', h ? h.constituency_name : '']
            .filter(function (x) { return !!x; })
            .join(', ');
    };
    HospitalsPage.prototype.fetchHospitals = function () {
        var _this = this;
        this.isLoading = true;
        var loader = this.loadingCtrl.create({ content: 'ఆసుపత్రులు లోడ్ అవుతున్నాయి...' });
        loader.present();
        this.service.getHospitals({}).subscribe(function (res) {
            loader.dismiss().catch(function () { });
            _this.isLoading = false;
            var rows = (res && Array.isArray(res.data)) ? res.data : (Array.isArray(res) ? res : []);
            var mergedSpecs = __WEBPACK_IMPORTED_MODULE_3__providers_service_hospital_master_data__["c" /* HOSPITAL_SPECIALIZATION_OPTIONS */].slice();
            _this.allHospitals = rows.map(function (h) {
                var sList = _this.parseTags(h.services_list || h.services_offered);
                var spList = _this.parseTags(h.specializations_list || h.specializations);
                for (var i = 0; i < spList.length; i++) {
                    var sp = spList[i];
                    if (sp && mergedSpecs.indexOf(sp) === -1) {
                        mergedSpecs.push(sp);
                    }
                }
                return {
                    id: h.id,
                    owner_name: h.owner_name,
                    qualification: h.qualification,
                    doctor_registered: h.doctor_registered || 'YES',
                    denomination: h.denomination,
                    hospital_name: h.hospital_name,
                    hospital_registered: h.hospital_registered || 'YES',
                    services_offered: h.services_offered,
                    specializations: h.specializations,
                    total_beds: h.total_beds,
                    state_name: h.state_name || h.state,
                    district_name: h.district_name || h.district,
                    constituency_name: h.constituency_name,
                    mandal_name: h.mandal_name,
                    panchayat_name: h.panchayat_name,
                    location: h.location,
                    address: h.address,
                    services_list: sList,
                    specializations_list: spList
                };
            });
            _this.specializationOptions = mergedSpecs;
            _this.applyFilters();
        }, function (err) {
            loader.dismiss().catch(function () { });
            _this.isLoading = false;
            console.error('Error loading mobile hospitals:', err);
        });
    };
    HospitalsPage.prototype.parseTags = function (val) {
        if (Array.isArray(val)) {
            return val.map(function (v) { return String(v || '').trim(); }).filter(Boolean);
        }
        if (typeof val === 'string') {
            return val.split(',').map(function (s) { return s.trim(); }).filter(Boolean);
        }
        return [];
    };
    HospitalsPage.prototype.onStateFilterChange = function () {
        var _this = this;
        this.selectedDistrict = '';
        this.availableDistricts = [];
        if (this.selectedState) {
            var matched = this.indianStates.filter(function (s) { return s.name === _this.selectedState; })[0];
            if (matched) {
                this.availableDistricts = matched.districts.slice();
                if (matched.id === 1 || matched.id === 2) {
                    this.service.getdistrict(matched.id).subscribe(function (res) {
                        if (res && res.status === 200 && Array.isArray(res.data) && res.data.length > 0) {
                            _this.availableDistricts = res.data.map(function (d) { return d.distrct_nm || d.district_name || d.name; });
                            _this.cdRef.detectChanges();
                        }
                    }, function () { });
                }
            }
        }
        this.applyFilters();
    };
    HospitalsPage.prototype.matchesLocationText = function (recordVal, selectedVal) {
        if (!selectedVal)
            return true;
        var rec = (recordVal || '').toLowerCase().trim();
        var sel = selectedVal.toLowerCase().trim();
        if (!rec)
            return false;
        if (rec === sel || rec.indexOf(sel) !== -1 || sel.indexOf(rec) !== -1)
            return true;
        var cleanWords = function (txt) {
            return txt.replace(/[()]/g, ' ').split(/[-,\s]+/).map(function (w) { return w.trim(); }).filter(function (w) { return w.length >= 3; });
        };
        var recWords = cleanWords(rec);
        var selWords = cleanWords(sel);
        return selWords.some(function (sw) { return recWords.some(function (rw) { return rw.indexOf(sw) !== -1 || sw.indexOf(rw) !== -1; }); });
    };
    HospitalsPage.prototype.applyFilters = function () {
        var _this = this;
        var q = (this.searchTerm || '').trim().toLowerCase();
        var srv = (this.selectedService || '').trim().toLowerCase();
        var spec = (this.selectedSpecialization || '').trim().toLowerCase();
        this.filteredHospitals = this.allHospitals.filter(function (h) {
            if (_this.selectedState && !_this.matchesLocationText(h.state_name, _this.selectedState)) {
                return false;
            }
            if (_this.selectedDistrict && !_this.matchesLocationText(h.district_name, _this.selectedDistrict)) {
                return false;
            }
            if (srv) {
                var servicesText = (h.services_offered || '').toLowerCase();
                var servicesArr = Array.isArray(h.services_list) ? h.services_list : [];
                var hasService = servicesText.indexOf(srv) !== -1 || servicesArr.some(function (s) { return s.toLowerCase().indexOf(srv) !== -1; });
                if (!hasService)
                    return false;
            }
            if (spec) {
                var specsText = (h.specializations || '').toLowerCase();
                var specsArr = Array.isArray(h.specializations_list) ? h.specializations_list : [];
                var hasSpec = specsText.indexOf(spec) !== -1 || specsArr.some(function (s) { return s.toLowerCase().indexOf(spec) !== -1; });
                if (!hasSpec)
                    return false;
            }
            if (q) {
                var haystack = [
                    h.hospital_name,
                    h.owner_name,
                    h.specializations,
                    h.qualification,
                    h.services_offered,
                    h.denomination,
                    h.constituency_name,
                    h.mandal_name,
                    h.panchayat_name,
                    h.district_name,
                    h.state_name,
                    h.address
                ].filter(Boolean).join(' ').toLowerCase();
                if (haystack.indexOf(q) === -1)
                    return false;
            }
            return true;
        });
    };
    HospitalsPage.prototype.clearFilters = function () {
        this.selectedState = '';
        this.selectedDistrict = '';
        this.selectedService = '';
        this.selectedSpecialization = '';
        this.searchTerm = '';
        this.availableDistricts = [];
        this.applyFilters();
    };
    HospitalsPage = __decorate([
        Object(__WEBPACK_IMPORTED_MODULE_0__angular_core__["m" /* Component */])({
            selector: 'page-hospitals',template:/*ion-inline-start:"C:\Users\rajes\StudioProjects\jbac_app\src\pages\hospitals\hospitals.html"*/'<ion-header>\n  <ion-navbar color="primary">\n    <ion-title style="text-align: center; font-size: 15px;">\n      <b>క్రిస్టియన్ ఆసుపత్రులు (Hospitals)</b>\n    </ion-title>\n    <ion-buttons end>\n      <button ion-button icon-only (click)="gotohome()">\n        <ion-icon name="home"></ion-icon>\n      </button>\n    </ion-buttons>\n  </ion-navbar>\n</ion-header>\n\n<ion-content class="pagecss">\n  <div class="dir-wrapper">\n\n    <!-- Top Action Banner -->\n    <div class="dir-banner">\n      <div>\n        <div class="banner-title">🏥 క్రైస్తవ ఆసుపత్రుల డైరెక్టరీ</div>\n        <div class="banner-sub">Christian Hospitals &amp; Medical Services</div>\n      </div>\n      <button ion-button small color="light" class="reg-shortcut-btn" (click)="openRegistration()">\n        + Register\n      </button>\n    </div>\n\n    <!-- Search & Filter Controls -->\n    <div class="filter-box">\n      <ion-searchbar [(ngModel)]="searchTerm"\n                     (ionInput)="applyFilters()"\n                     placeholder="Search hospital, owner, specialization...">\n      </ion-searchbar>\n\n      <div class="filter-toggle-row">\n        <span class="result-count">\n          Showing <b>{{ filteredHospitals.length }}</b> of {{ allHospitals.length }}\n        </span>\n        <div>\n          <button ion-button small outline (click)="showFilters = !showFilters">\n            {{ showFilters ? \'Hide Filters ▲\' : \'Filters ▼\' }}\n          </button>\n          <button ion-button small clear color="danger" (click)="clearFilters()">\n            Reset\n          </button>\n        </div>\n      </div>\n\n      <div *ngIf="showFilters" class="filter-fields">\n        <ion-item class="filter-item">\n          <ion-label stacked>రాష్ట్రం (State)</ion-label>\n          <ion-select [(ngModel)]="selectedState" (ionChange)="onStateFilterChange()" okText="OK" cancelText="Cancel">\n            <ion-option value="">అన్నీ (All States)</ion-option>\n            <ion-option *ngFor="let st of indianStates" [value]="st.name">{{ st.name }}</ion-option>\n          </ion-select>\n        </ion-item>\n\n        <ion-item class="filter-item">\n          <ion-label stacked>జిల్లా (District)</ion-label>\n          <ion-select [(ngModel)]="selectedDistrict" (ionChange)="applyFilters()"\n                      [disabled]="!selectedState" okText="OK" cancelText="Cancel">\n            <ion-option value="">{{ selectedState ? \'అన్ని జిల్లాలు (All)\' : \'Select State First\' }}</ion-option>\n            <ion-option *ngFor="let dist of availableDistricts" [value]="dist">{{ dist }}</ion-option>\n          </ion-select>\n        </ion-item>\n\n        <ion-item class="filter-item">\n          <ion-label stacked>వైద్య సేవలు (Services)</ion-label>\n          <ion-select [(ngModel)]="selectedService" (ionChange)="applyFilters()" okText="OK" cancelText="Cancel">\n            <ion-option value="">అన్ని సేవలు (All Services)</ion-option>\n            <ion-option *ngFor="let srv of serviceOptions" [value]="srv">{{ srv }}</ion-option>\n          </ion-select>\n        </ion-item>\n\n        <ion-item class="filter-item">\n          <ion-label stacked>స్పెషలైజేషన్ (Specialization)</ion-label>\n          <ion-select [(ngModel)]="selectedSpecialization" (ionChange)="applyFilters()" okText="OK" cancelText="Cancel">\n            <ion-option value="">అన్ని విభాగాలు (All Specializations)</ion-option>\n            <ion-option *ngFor="let spec of specializationOptions" [value]="spec">{{ spec }}</ion-option>\n          </ion-select>\n        </ion-item>\n      </div>\n    </div>\n\n    <!-- Empty State -->\n    <div *ngIf="!isLoading && filteredHospitals.length === 0" class="empty-card">\n      <div style="font-size: 40px;">🏥</div>\n      <h4>ఆసుపత్రులు కనుగొనబడలేదు</h4>\n      <p>No Christian hospitals match your current filter selection.</p>\n      <button ion-button small color="primary" (click)="clearFilters()" *ngIf="allHospitals.length > 0">\n        Reset Filters\n      </button>\n      <button ion-button small color="secondary" (click)="openRegistration()">\n        + Register Hospital\n      </button>\n    </div>\n\n    <!-- Stacked Hospital Directory Cards -->\n    <div class="hospital-card" *ngFor="let h of filteredHospitals">\n      <div class="card-top">\n        <div class="card-title-group">\n          <div class="hospital-name">{{ h.hospital_name }}</div>\n          <div class="hospital-reg">Hospital Registered: <b>{{ h.hospital_registered || \'YES\' }}</b></div>\n        </div>\n        <span class="beds-badge">🛏️ {{ h.total_beds }} Beds</span>\n      </div>\n\n      <div class="card-body">\n        <div class="meta-line">\n          <span class="meta-label">Owner &amp; Doctor:</span>\n          <span class="meta-value">{{ h.owner_name }} ({{ h.qualification }})</span>\n        </div>\n        <div class="meta-line">\n          <span class="meta-label">Doctor Registered:</span>\n          <span class="meta-value">{{ h.doctor_registered || \'YES\' }}</span>\n        </div>\n        <div class="meta-line">\n          <span class="meta-label">Denomination:</span>\n          <span class="meta-value">{{ h.denomination }}</span>\n        </div>\n\n        <div class="tags-section">\n          <div class="meta-label">Services Offered:</div>\n          <div class="tags-row">\n            <span class="tag-pill tag-blue" *ngFor="let srv of h.services_list">{{ srv }}</span>\n          </div>\n        </div>\n\n        <div class="tags-section">\n          <div class="meta-label">Specializations:</div>\n          <div class="tags-row">\n            <span class="tag-pill tag-green" *ngFor="let spec of h.specializations_list">{{ spec }}</span>\n          </div>\n        </div>\n\n        <div class="address-box">\n          <div class="loc-line">📍 {{ h.district_name }}, {{ h.state_name }}</div>\n          <div class="addr-line" *ngIf="h.constituency_name || h.mandal_name || h.panchayat_name">\n            {{ formatSubLocation(h) }}\n          </div>\n          <div class="addr-line">{{ h.address }}</div>\n          <div *ngIf="h.location" style="margin-top: 8px;">\n            <button ion-button small outline color="danger" (click)="openMapLink(h.location)">\n              📍 Google Location\n            </button>\n          </div>\n        </div>\n      </div>\n    </div>\n\n  </div>\n</ion-content>\n'/*ion-inline-end:"C:\Users\rajes\StudioProjects\jbac_app\src\pages\hospitals\hospitals.html"*/,
        }),
        __metadata("design:paramtypes", [__WEBPACK_IMPORTED_MODULE_1_ionic_angular__["s" /* NavController */],
            __WEBPACK_IMPORTED_MODULE_1_ionic_angular__["o" /* LoadingController */],
            __WEBPACK_IMPORTED_MODULE_2__providers_service_service__["a" /* ServiceProvider */],
            __WEBPACK_IMPORTED_MODULE_0__angular_core__["j" /* ChangeDetectorRef */]])
    ], HospitalsPage);
    return HospitalsPage;
}());

//# sourceMappingURL=hospitals.js.map

/***/ })

});
//# sourceMappingURL=7.js.map