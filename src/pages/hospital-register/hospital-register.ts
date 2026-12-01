import { Component, ChangeDetectorRef } from '@angular/core';
import { IonicPage, NavController, AlertController, LoadingController, ToastController } from 'ionic-angular';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ServiceProvider } from '../../providers/service/service';
import {
  FALLBACK_HOSPITAL_DENOMINATIONS,
  HOSPITAL_SERVICES_OPTIONS,
  HOSPITAL_SPECIALIZATION_OPTIONS,
  INDIAN_STATES_AND_DISTRICTS,
  IndianStateOption
} from '../../providers/service/hospital_master_data';

@IonicPage()
@Component({
  selector: 'page-hospital-register',
  templateUrl: 'hospital-register.html',
})
export class HospitalRegisterPage {
  hospitalForm: FormGroup;
  submitted: boolean = false;

  denominations: any[] = FALLBACK_HOSPITAL_DENOMINATIONS.slice();
  showOtherDenomination: boolean = false;

  serviceOptions: string[] = HOSPITAL_SERVICES_OPTIONS.slice();
  selectedServices: string[] = [];

  specializationOptions: string[] = HOSPITAL_SPECIALIZATION_OPTIONS.slice();
  selectedSpecializations: string[] = [];
  customSpecializationInput: string = '';

  indianStates: IndianStateOption[] = INDIAN_STATES_AND_DISTRICTS;
  availableDistricts: Array<{ id?: number; name: string }> = [];

  constructor(
    public navCtrl: NavController,
    public fb: FormBuilder,
    public alertCtrl: AlertController,
    public loadingCtrl: LoadingController,
    public toastCtrl: ToastController,
    public service: ServiceProvider,
    public cdRef: ChangeDetectorRef
  ) {
    this.hospitalForm = this.fb.group({
      owner_name: ['', [Validators.required, Validators.minLength(2)]],
      qualification: ['', [Validators.required]],
      doctor_reg_number: ['', [Validators.required]],
      denomination_id: ['', [Validators.required]],
      denomination_other: [''],
      hospital_name: ['', [Validators.required, Validators.minLength(2)]],
      hospital_reg_number: ['', [Validators.required]],
      services_offered: [[], [Validators.required]],
      specializations: ['', [Validators.required]],
      total_beds: ['', [Validators.required, Validators.pattern(/^[1-9][0-9]*$/)]],
      state_name: ['', [Validators.required]],
      district_name: ['', [Validators.required]],
      address: ['', [Validators.required, Validators.minLength(5)]]
    });
  }

  ionViewDidLoad() {
    this.loadDenominations();
  }

  gotohome() {
    this.navCtrl.setRoot('HomePage');
  }

  loadDenominations() {
    this.service.getdenomation().subscribe(
      (res: any) => {
        if (res && Array.isArray(res.data) && res.data.length > 0) {
          this.denominations = res.data
            .map((d: any, idx: number) => {
              const label = String(d.denomation_name || d.denomination_name || d.name || '').trim();
              return { id: d.id || idx + 1, denomation_name: label };
            })
            .filter((d: any) => d.denomation_name.length > 0);
        }
      },
      () => {
        this.denominations = FALLBACK_HOSPITAL_DENOMINATIONS.slice();
      }
    );
  }

  onDenominationChange(val: any) {
    const found = this.denominations.filter((d: any) => String(d.id) === String(val))[0];
    const label = found ? String(found.denomation_name || '') : '';
    this.showOtherDenomination = /other|ఇతర/i.test(label) || String(val) === 'other';
    const otherCtrl = this.hospitalForm.get('denomination_other');
    if (otherCtrl) {
      if (this.showOtherDenomination) {
        otherCtrl.setValidators([Validators.required]);
      } else {
        otherCtrl.clearValidators();
        otherCtrl.setValue('');
      }
      otherCtrl.updateValueAndValidity();
    }
  }

  onServicesChange(val: any) {
    this.selectedServices = Array.isArray(val) ? val.slice() : [];
  }

  removeService(srv: string) {
    this.selectedServices = this.selectedServices.filter(item => item !== srv);
    this.hospitalForm.patchValue({ services_offered: this.selectedServices });
  }

  isSpecializationSelected(spec: string): boolean {
    return this.selectedSpecializations.indexOf(spec) !== -1;
  }

  toggleSpecialization(spec: string) {
    if (this.isSpecializationSelected(spec)) {
      this.selectedSpecializations = this.selectedSpecializations.filter(s => s !== spec);
    } else {
      this.selectedSpecializations = this.selectedSpecializations.concat([spec]);
    }
    this.syncSpecializationsControl();
  }

  addCustomSpecialization() {
    const raw = (this.customSpecializationInput || '').trim();
    if (!raw) return;
    const parts = raw.split(',').map(p => p.trim()).filter(Boolean);
    for (let i = 0; i < parts.length; i++) {
      const part = parts[i];
      const exists = this.selectedSpecializations.some(s => s.toLowerCase() === part.toLowerCase());
      if (!exists) {
        this.selectedSpecializations = this.selectedSpecializations.concat([part]);
      }
    }
    this.customSpecializationInput = '';
    this.syncSpecializationsControl();
  }

  removeSpecialization(spec: string) {
    this.selectedSpecializations = this.selectedSpecializations.filter(s => s !== spec);
    this.syncSpecializationsControl();
  }

  syncSpecializationsControl() {
    const val = this.selectedSpecializations.join(', ');
    this.hospitalForm.patchValue({ specializations: val });
  }

  onStateChange(selectedStateName: any) {
    this.hospitalForm.patchValue({ district_name: '' });
    this.availableDistricts = [];
    if (!selectedStateName) return;

    const matchedState = this.indianStates.filter(s => s.name === selectedStateName)[0];
    if (matchedState) {
      this.availableDistricts = matchedState.districts.map((dName: string) => ({ name: dName }));
      if (matchedState.id === 1 || matchedState.id === 2) {
        this.service.getdistrict(matchedState.id).subscribe(
          (res: any) => {
            if (res && res.status === 200 && Array.isArray(res.data) && res.data.length > 0) {
              this.availableDistricts = res.data.map((d: any) => ({
                id: d.id,
                name: d.distrct_nm || d.district_name || d.name
              }));
              this.cdRef.detectChanges();
            }
          },
          () => {}
        );
      }
    }
  }

  submitHospital() {
    this.submitted = true;
    this.syncSpecializationsControl();

    const raw = this.hospitalForm.value;
    const servicesArr: string[] = Array.isArray(raw.services_offered)
      ? raw.services_offered
      : this.selectedServices;

    if (this.hospitalForm.invalid || servicesArr.length === 0 || this.selectedSpecializations.length === 0) {
      const missing: string[] = [];
      if (this.hospitalForm.get('owner_name').invalid) missing.push('Name of the Owner');
      if (this.hospitalForm.get('qualification').invalid) missing.push('Qualification');
      if (this.hospitalForm.get('doctor_reg_number').invalid) missing.push("Doctor's Reg No");
      if (this.hospitalForm.get('denomination_id').invalid || (this.showOtherDenomination && this.hospitalForm.get('denomination_other').invalid)) missing.push('Denomination');
      if (this.hospitalForm.get('hospital_name').invalid) missing.push('Hospital Name');
      if (this.hospitalForm.get('hospital_reg_number').invalid) missing.push('Hospital Reg No');
      if (servicesArr.length === 0) missing.push('Services Offered');
      if (this.selectedSpecializations.length === 0) missing.push('Specializations');
      if (this.hospitalForm.get('total_beds').invalid) missing.push('Total Beds Capacity');
      if (this.hospitalForm.get('state_name').invalid) missing.push('State');
      if (this.hospitalForm.get('district_name').invalid) missing.push('District');
      if (this.hospitalForm.get('address').invalid) missing.push('Hospital Address');

      this.alertCtrl.create({
        mode: 'ios',
        title: 'దయచేసి వివరాలను పూరించండి',
        message: 'Required fields missing: ' + missing.join(', '),
        buttons: ['OK']
      }).present();
      return;
    }

    const matchedDenom = this.denominations.filter((d: any) => String(d.id) === String(raw.denomination_id))[0];
    const matchedState = this.indianStates.filter(s => s.name === raw.state_name)[0];
    const matchedDist = this.availableDistricts.filter(d => d.name === raw.district_name)[0];

    const payload = {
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

    const loader = this.loadingCtrl.create({ content: 'నమోదు జరుగుతోంది... దయచేసి వేచి ఉండండి...' });
    loader.present();

    this.service.registerHospital(payload).subscribe(
      (res: any) => {
        loader.dismiss().catch(() => {});
        if (res && res.status === 200) {
          const hName = payload.hospital_name;
          this.resetFormCompletely();
          this.alertCtrl.create({
            mode: 'ios',
            title: 'ఆసుపత్రి నమోదు విజయవంతమైంది! 🎉',
            message: `${hName} వివరాలు విజయవంతంగా నమోదు చేయబడ్డాయి.`,
            buttons: [
              {
                text: 'మరో నమోదు (New)',
                role: 'cancel'
              },
              {
                text: 'ఆసుపత్రులు చూడండి (Directory)',
                handler: () => {
                  this.navCtrl.push('HospitalsPage');
                }
              }
            ]
          }).present();
        } else {
          this.alertCtrl.create({
            mode: 'ios',
            title: 'నమోదు విఫలమైంది',
            message: (res && res.message) ? res.message : 'Unable to register hospital. Please check all inputs.',
            buttons: ['OK']
          }).present();
        }
      },
      (err: any) => {
        loader.dismiss().catch(() => {});
        console.error('Mobile hospital registration error:', err);
        this.alertCtrl.create({
          mode: 'ios',
          title: 'సర్వర్ సమస్య',
          message: 'Network error while submitting. Please try again.',
          buttons: ['OK']
        }).present();
      }
    );
  }

  resetFormCompletely() {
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
    const otherCtrl = this.hospitalForm.get('denomination_other');
    if (otherCtrl) {
      otherCtrl.clearValidators();
      otherCtrl.updateValueAndValidity();
    }
  }
}
