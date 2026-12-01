import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
import { HospitalRegisterPage } from './hospital-register';

@NgModule({
  declarations: [
    HospitalRegisterPage,
  ],
  imports: [
    IonicPageModule.forChild(HospitalRegisterPage),
  ],
})
export class HospitalRegisterPageModule {}
