import { Component, ChangeDetectorRef, NgZone } from '@angular/core';
import { IonicPage, NavController, AlertController, LoadingController, ToastController } from 'ionic-angular';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ServiceProvider } from '../../providers/service/service';
import {
  FALLBACK_HOSPITAL_DENOMINATIONS,
  HOSPITAL_SERVICES_OPTIONS,
  HOSPITAL_SPECIALIZATION_OPTIONS
} from '../../providers/service/hospital_master_data';

@IonicPage()
@Component({
  selector: 'page-hospital-register',
  templateUrl: 'hospital-register.html',
})
export class HospitalRegisterPage {
  hospitalForm: FormGroup;
  submitted: boolean = false;
  gettingLocation: boolean = false;

  denominations: any[] = FALLBACK_HOSPITAL_DENOMINATIONS.slice();
  showOtherDenomination: boolean = false;

  serviceOptions: string[] = HOSPITAL_SERVICES_OPTIONS.slice();
  selectedServices: string[] = [];

  specializationOptions: string[] = HOSPITAL_SPECIALIZATION_OPTIONS.slice();
  selectedSpecializations: string[] = [];
  customSpecializationInput: string = '';

  districts: any[] = [];
  constituency: any[] = [];
  mandals: any[] = [];
  panchayati: any[] = [];

  constructor(
    public navCtrl: NavController,
    public fb: FormBuilder,
    public alertCtrl: AlertController,
    public loadingCtrl: LoadingController,
    public toastCtrl: ToastController,
    public service: ServiceProvider,
    public cdRef: ChangeDetectorRef,
    public zone: NgZone
  ) {
    this.hospitalForm = this.fb.group({
      owner_name: ['', [Validators.required, Validators.minLength(2)]],
      qualification: ['', [Validators.required]],
      doctor_registered: ['YES', [Validators.required]],
      denomination_id: ['', [Validators.required]],
      denomination_other: [''],
      hospital_name: ['', [Validators.required, Validators.minLength(2)]],
      hospital_registered: ['YES', [Validators.required]],
      services_offered: [[], [Validators.required]],
      specializations: [[], [Validators.required]],
      total_beds: ['', [Validators.required, Validators.pattern(/^[1-9][0-9]*$/)]],
      state_id: ['1', [Validators.required]],
      district_id: ['', [Validators.required]],
      constituency_id: ['', [Validators.required]],
      location: [''],
      mandal_id: ['', [Validators.required]],
      village_id: ['', [Validators.required]],
      address: ['', [Validators.required, Validators.minLength(5)]]
    });
  }

  ionViewDidLoad() {
    this.loadDenominations();
    this.loadDistrictsForState('1');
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

  onSpecializationsChange(val: any) {
    this.selectedSpecializations = Array.isArray(val) ? val.slice() : [];
  }

  addCustomSpecialization() {
    const raw = (this.customSpecializationInput || '').trim();
    if (!raw) return;
    const parts = raw.split(',').map(p => p.trim()).filter(Boolean);
    for (let i = 0; i < parts.length; i++) {
      const part = parts[i];
      if (!this.specializationOptions.some(s => s.toLowerCase() === part.toLowerCase())) {
        this.specializationOptions = this.specializationOptions.concat([part]);
      }
      if (!this.selectedSpecializations.some(s => s.toLowerCase() === part.toLowerCase())) {
        this.selectedSpecializations = this.selectedSpecializations.concat([part]);
      }
    }
    this.customSpecializationInput = '';
    this.hospitalForm.patchValue({ specializations: this.selectedSpecializations });
  }

  removeSpecialization(spec: string) {
    this.selectedSpecializations = this.selectedSpecializations.filter(s => s !== spec);
    this.hospitalForm.patchValue({ specializations: this.selectedSpecializations });
  }

  loadDistrictsForState(stateId: any) {
    if (!stateId) return;
    this.service.getdistrict(stateId).subscribe(
      (res: any) => {
        if (res && res.status == 200 && Array.isArray(res.data)) {
          this.districts = res.data;
          this.cdRef.detectChanges();
        }
      },
      () => {}
    );
  }

  onStateChange(stateId: any) {
    this.hospitalForm.patchValue({
      district_id: '',
      constituency_id: '',
      mandal_id: '',
      village_id: ''
    });
    this.districts = [];
    this.constituency = [];
    this.mandals = [];
    this.panchayati = [];
    if (stateId) {
      this.loadDistrictsForState(stateId);
    }
  }

  getconstency(id: any) {
    this.hospitalForm.patchValue({
      constituency_id: '',
      mandal_id: '',
      village_id: ''
    });
    this.constituency = [];
    this.mandals = [];
    this.panchayati = [];
    if (!id) return;
    this.service.getconsistencys(id).subscribe(
      (res: any) => {
        if (res && res.data) {
          this.constituency = res.data.filter((data: any) => data.dstrct_id == id);
          this.cdRef.detectChanges();
        }
      },
      () => {}
    );
  }

  getmandals(id: any) {
    this.hospitalForm.patchValue({
      mandal_id: '',
      village_id: ''
    });
    this.mandals = [];
    this.panchayati = [];
    if (!id) return;
    this.service.getmandals(id).subscribe(
      (res: any) => {
        if (res && res.status == 200 && res.data) {
          this.mandals = res.data.filter((data: any) => data.const_id == id);
          this.cdRef.detectChanges();
        }
      },
      () => {}
    );
  }

  gepanchayati(id: any) {
    this.hospitalForm.patchValue({ village_id: '' });
    this.panchayati = [];
    if (!id) return;
    this.service.gepanchayatis(id).subscribe(
      (res: any) => {
        if (res && res.status == 200 && res.data) {
          this.panchayati = res.data.filter((data: any) => data.mndl_id == id);
          this.cdRef.detectChanges();
        }
      },
      () => {}
    );
  }

  getCurrentLocation() {
    if (navigator && navigator.geolocation) {
      this.gettingLocation = true;
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          this.zone.run(() => {
            const url = `https://www.google.com/maps?q=${pos.coords.latitude},${pos.coords.longitude}`;
            this.hospitalForm.patchValue({ location: url });
            this.gettingLocation = false;
            this.toastCtrl.create({
              message: 'ప్రస్తుత లొకేషన్ విజయవంతంగా తీసుకోబడింది',
              duration: 2000
            }).present();
          });
        },
        () => {
          this.zone.run(() => {
            this.gettingLocation = false;
            this.alertCtrl.create({
              mode: 'ios',
              title: 'లొకేషన్ పొందలేకపోయాము',
              message: 'దయచేసి లొకేషన్ అనుమతిని ఆన్ చేయండి లేదా గూగుల్ మ్యాప్స్ లింక్‌ను మాన్యువల్‌గా నమోదు చేయండి.',
              buttons: ['OK']
            }).present();
          });
        },
        { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
      );
    } else {
      this.alertCtrl.create({
        mode: 'ios',
        title: 'Location Unsupported',
        message: 'ఈ పరికరంలో జియోలొకేషన్ సపోర్ట్ లేదు.',
        buttons: ['OK']
      }).present();
    }
  }

  submitHospital() {
    this.submitted = true;
    const raw = this.hospitalForm.value;
    const servicesArr: string[] = Array.isArray(raw.services_offered)
      ? raw.services_offered
      : this.selectedServices;
    const specsArr: string[] = Array.isArray(raw.specializations)
      ? raw.specializations
      : this.selectedSpecializations;

    if (this.hospitalForm.invalid || servicesArr.length === 0 || specsArr.length === 0) {
      const missing: string[] = [];
      if (this.hospitalForm.get('owner_name').invalid) missing.push('Name of the Owner');
      if (this.hospitalForm.get('qualification').invalid) missing.push('Qualification');
      if (this.hospitalForm.get('doctor_registered').invalid) missing.push('Doctor Registered');
      if (this.hospitalForm.get('denomination_id').invalid || (this.showOtherDenomination && this.hospitalForm.get('denomination_other').invalid)) missing.push('Denomination');
      if (this.hospitalForm.get('hospital_name').invalid) missing.push('Hospital Name');
      if (this.hospitalForm.get('hospital_registered').invalid) missing.push('Hospital Registered');
      if (servicesArr.length === 0) missing.push('Services Offered');
      if (specsArr.length === 0) missing.push('Specializations');
      if (this.hospitalForm.get('total_beds').invalid) missing.push('Total Beds Capacity');
      if (this.hospitalForm.get('state_id').invalid) missing.push('State');
      if (this.hospitalForm.get('district_id').invalid) missing.push('District');
      if (this.hospitalForm.get('constituency_id').invalid) missing.push('Constituency');
      if (this.hospitalForm.get('mandal_id').invalid) missing.push('Mandal');
      if (this.hospitalForm.get('village_id').invalid) missing.push('Panchayat');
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
    const stateLabel = String(raw.state_id) === '2'
      ? 'తెలంగాణ (Telangana - TG)'
      : 'ఆంధ్రప్రదేశ్ (Andhra Pradesh - AP)';
    const matchedDist = this.districts.filter((d: any) => String(d.id) === String(raw.district_id))[0];
    const matchedConst = this.constituency.filter((c: any) => String(c.id) === String(raw.constituency_id))[0];
    const matchedMandal = this.mandals.filter((m: any) => String(m.id) === String(raw.mandal_id))[0];
    const matchedPanchayat = this.panchayati.filter((p: any) => String(p.id) === String(raw.village_id))[0];

    const payload = {
      owner_name: String(raw.owner_name || '').trim(),
      qualification: String(raw.qualification || '').trim(),
      doctor_registered: raw.doctor_registered || 'YES',
      denomination_id: matchedDenom && !isNaN(Number(matchedDenom.id)) ? Number(matchedDenom.id) : null,
      denomination: matchedDenom ? matchedDenom.denomation_name : String(raw.denomination_other || 'Other').trim(),
      denomination_other: String(raw.denomination_other || '').trim(),
      hospital_name: String(raw.hospital_name || '').trim(),
      hospital_registered: raw.hospital_registered || 'YES',
      services_offered: servicesArr.join(', '),
      specializations: specsArr.join(', '),
      total_beds: Number(raw.total_beds),
      state_id: Number(raw.state_id),
      state_name: stateLabel,
      district_id: Number(raw.district_id),
      district_name: matchedDist ? matchedDist.distrct_nm : '',
      constituency_id: Number(raw.constituency_id),
      constituency_name: matchedConst ? matchedConst.const_nm : '',
      mandal_id: Number(raw.mandal_id),
      mandal_name: matchedMandal ? matchedMandal.mndl_nm : '',
      village_id: Number(raw.village_id),
      panchayat_name: matchedPanchayat ? matchedPanchayat.pnchyt_nm : '',
      location: String(raw.location || '').trim(),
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
    this.constituency = [];
    this.mandals = [];
    this.panchayati = [];
    this.hospitalForm.reset({
      owner_name: '',
      qualification: '',
      doctor_registered: 'YES',
      denomination_id: '',
      denomination_other: '',
      hospital_name: '',
      hospital_registered: 'YES',
      services_offered: [],
      specializations: [],
      total_beds: '',
      state_id: '1',
      district_id: '',
      constituency_id: '',
      location: '',
      mandal_id: '',
      village_id: '',
      address: ''
    });
    const otherCtrl = this.hospitalForm.get('denomination_other');
    if (otherCtrl) {
      otherCtrl.clearValidators();
      otherCtrl.updateValueAndValidity();
    }
    this.loadDistrictsForState('1');
  }
}
