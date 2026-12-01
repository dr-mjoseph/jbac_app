import { Component, ChangeDetectorRef } from '@angular/core';
import { IonicPage, NavController, LoadingController } from 'ionic-angular';
import { ServiceProvider } from '../../providers/service/service';
import {
  HOSPITAL_SERVICES_OPTIONS,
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
  searchTerm: string = '';

  indianStates: IndianStateOption[] = INDIAN_STATES_AND_DISTRICTS;
  availableDistricts: string[] = [];
  serviceOptions: string[] = HOSPITAL_SERVICES_OPTIONS.slice();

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

  fetchHospitals() {
    this.isLoading = true;
    const loader = this.loadingCtrl.create({ content: 'ఆసుపత్రులు లోడ్ అవుతున్నాయి...' });
    loader.present();

    this.service.getHospitals({}).subscribe(
      (res: any) => {
        loader.dismiss().catch(() => {});
        this.isLoading = false;
        const rows = (res && Array.isArray(res.data)) ? res.data : (Array.isArray(res) ? res : []);
        this.allHospitals = rows.map((h: any) => ({
          id: h.id,
          owner_name: h.owner_name,
          qualification: h.qualification,
          doctor_reg_number: h.doctor_reg_number,
          denomination: h.denomination,
          hospital_name: h.hospital_name,
          hospital_reg_number: h.hospital_reg_number,
          services_offered: h.services_offered,
          specializations: h.specializations,
          total_beds: h.total_beds,
          state_name: h.state_name || h.state,
          district_name: h.district_name || h.district,
          address: h.address,
          services_list: this.parseTags(h.services_list || h.services_offered),
          specializations_list: this.parseTags(h.specializations_list || h.specializations)
        }));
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

    const recParts = rec.split('-').map(p => p.trim()).filter(Boolean);
    const selParts = sel.split('-').map(p => p.trim()).filter(Boolean);
    const recEng = recParts[recParts.length - 1] || rec;
    const selEng = selParts[selParts.length - 1] || sel;
    return recEng.indexOf(selEng) !== -1 || selEng.indexOf(recEng) !== -1;
  }

  applyFilters() {
    const q = (this.searchTerm || '').trim().toLowerCase();
    const srv = (this.selectedService || '').trim().toLowerCase();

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
      if (q) {
        const haystack = [
          h.hospital_name,
          h.owner_name,
          h.specializations,
          h.qualification,
          h.services_offered,
          h.denomination,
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
    this.searchTerm = '';
    this.availableDistricts = [];
    this.applyFilters();
  }
}
