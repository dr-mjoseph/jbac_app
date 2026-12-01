import { Component, ChangeDetectorRef } from '@angular/core';
import { IonicPage, NavController, LoadingController } from 'ionic-angular';
import { ServiceProvider } from '../../providers/service/service';
import {
  HOSPITAL_SERVICES_OPTIONS,
  HOSPITAL_SPECIALIZATION_OPTIONS,
  INDIAN_STATES_AND_DISTRICTS,
  IndianStateOption
} from '../../providers/service/hospital_master_data';

@IonicPage()
@Component({
  selector: 'page-hospitals',
  templateUrl: 'hospitals.html',
})
export class HospitalsPage {
  allHospitals: any[] = [];
  filteredHospitals: any[] = [];
  isLoading: boolean = false;
  showFilters: boolean = true;

  selectedState: string = '';
  selectedDistrict: string = '';
  selectedService: string = '';
  selectedSpecialization: string = '';
  searchTerm: string = '';

  indianStates: IndianStateOption[] = INDIAN_STATES_AND_DISTRICTS;
  availableDistricts: string[] = [];
  serviceOptions: string[] = HOSPITAL_SERVICES_OPTIONS.slice();
  specializationOptions: string[] = HOSPITAL_SPECIALIZATION_OPTIONS.slice();

  constructor(
    public navCtrl: NavController,
    public loadingCtrl: LoadingController,
    public service: ServiceProvider,
    public cdRef: ChangeDetectorRef
  ) {}

  ionViewWillEnter() {
    this.fetchHospitals();
  }

  gotohome() {
    this.navCtrl.setRoot('HomePage');
  }

  openRegistration() {
    this.navCtrl.push('HospitalRegisterPage');
  }

  openMapLink(url: string) {
    if (!url) return;
    window.open(url, '_system');
  }

  formatSubLocation(h: any): string {
    return [h ? h.panchayat_name : '', h ? h.mandal_name : '', h ? h.constituency_name : '']
      .filter((x: any) => !!x)
      .join(', ');
  }

  fetchHospitals() {
    this.isLoading = true;
    const loader = this.loadingCtrl.create({ content: 'ఆసుపత్రులు లోడ్ అవుతున్నాయి...' });
    loader.present();

    this.service.getHospitals({}).subscribe(
      (res: any) => {
        loader.dismiss().catch(() => {});
        this.isLoading = false;
        const rows = (res && Array.isArray(res.data)) ? res.data : (Array.isArray(res) ? res : []);
        const mergedSpecs: string[] = HOSPITAL_SPECIALIZATION_OPTIONS.slice();

        this.allHospitals = rows.map((h: any) => {
          const sList = this.parseTags(h.services_list || h.services_offered);
          const spList = this.parseTags(h.specializations_list || h.specializations);
          for (let i = 0; i < spList.length; i++) {
            const sp = spList[i];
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
        this.specializationOptions = mergedSpecs;
        this.applyFilters();
      },
      (err: any) => {
        loader.dismiss().catch(() => {});
        this.isLoading = false;
        console.error('Error loading mobile hospitals:', err);
      }
    );
  }

  parseTags(val: any): string[] {
    if (Array.isArray(val)) {
      return val.map(v => String(v || '').trim()).filter(Boolean);
    }
    if (typeof val === 'string') {
      return val.split(',').map(s => s.trim()).filter(Boolean);
    }
    return [];
  }

  onStateFilterChange() {
    this.selectedDistrict = '';
    this.availableDistricts = [];
    if (this.selectedState) {
      const matched = this.indianStates.filter(s => s.name === this.selectedState)[0];
      if (matched) {
        this.availableDistricts = matched.districts.slice();
        if (matched.id === 1 || matched.id === 2) {
          this.service.getdistrict(matched.id).subscribe(
            (res: any) => {
              if (res && res.status === 200 && Array.isArray(res.data) && res.data.length > 0) {
                this.availableDistricts = res.data.map((d: any) => d.distrct_nm || d.district_name || d.name);
                this.cdRef.detectChanges();
              }
            },
            () => {}
          );
        }
      }
    }
    this.applyFilters();
  }

  private matchesLocationText(recordVal: string, selectedVal: string): boolean {
    if (!selectedVal) return true;
    const rec = (recordVal || '').toLowerCase().trim();
    const sel = selectedVal.toLowerCase().trim();
    if (!rec) return false;
    if (rec === sel || rec.indexOf(sel) !== -1 || sel.indexOf(rec) !== -1) return true;

    const cleanWords = (txt: string) =>
      txt.replace(/[()]/g, ' ').split(/[-,\s]+/).map(w => w.trim()).filter(w => w.length >= 3);
    const recWords = cleanWords(rec);
    const selWords = cleanWords(sel);
    return selWords.some(sw => recWords.some(rw => rw.indexOf(sw) !== -1 || sw.indexOf(rw) !== -1));
  }

  applyFilters() {
    const q = (this.searchTerm || '').trim().toLowerCase();
    const srv = (this.selectedService || '').trim().toLowerCase();
    const spec = (this.selectedSpecialization || '').trim().toLowerCase();

    this.filteredHospitals = this.allHospitals.filter((h: any) => {
      if (this.selectedState && !this.matchesLocationText(h.state_name, this.selectedState)) {
        return false;
      }
      if (this.selectedDistrict && !this.matchesLocationText(h.district_name, this.selectedDistrict)) {
        return false;
      }
      if (srv) {
        const servicesText = (h.services_offered || '').toLowerCase();
        const servicesArr: string[] = Array.isArray(h.services_list) ? h.services_list : [];
        const hasService = servicesText.indexOf(srv) !== -1 || servicesArr.some(s => s.toLowerCase().indexOf(srv) !== -1);
        if (!hasService) return false;
      }
      if (spec) {
        const specsText = (h.specializations || '').toLowerCase();
        const specsArr: string[] = Array.isArray(h.specializations_list) ? h.specializations_list : [];
        const hasSpec = specsText.indexOf(spec) !== -1 || specsArr.some(s => s.toLowerCase().indexOf(spec) !== -1);
        if (!hasSpec) return false;
      }
      if (q) {
        const haystack = [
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
        if (haystack.indexOf(q) === -1) return false;
      }
      return true;
    });
  }

  clearFilters() {
    this.selectedState = '';
    this.selectedDistrict = '';
    this.selectedService = '';
    this.selectedSpecialization = '';
    this.searchTerm = '';
    this.availableDistricts = [];
    this.applyFilters();
  }
}
