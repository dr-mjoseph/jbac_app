import { Component, ViewChild } from '@angular/core';
import { App, IonicApp, MenuController, Nav, Platform } from 'ionic-angular';
import { StatusBar } from '@ionic-native/status-bar';
import { SplashScreen } from '@ionic-native/splash-screen';
// import { HomePage } from '../pages/home/home';
import { ServiceProvider } from '../providers/service/service';

@Component({
  templateUrl: 'app.html'
})
export class MyApp {
  @ViewChild(Nav) nav: Nav;

  rootPage: any = 'HomePage';

  pages: Array<{ title: string, subtitle?: string, image: any, page: string }>;

  constructor(
    public platform: Platform,
    public statusBar: StatusBar,
    public splashScreen: SplashScreen,
    public service: ServiceProvider,
    public app: App,
    public ionicApp: IonicApp,
    public menuCtrl: MenuController
  ) {
    this.initializeApp();

        this.pages = [
      { 'title': 'ప్రొఫైల్‌ని సవరించండి', 'subtitle': 'Edit Profile & Details', 'image': 'assets/icon/svg/services.svg', 'page': 'ProfilePage' },
      { 'title': 'వివాహ & కుటుంబ కౌన్సిలింగ్', 'subtitle': 'Family & Marriage Counselling', 'image': 'assets/icon/svg/couple.svg', 'page': 'FamilyCouncellingPage' },
      { 'title': 'వివాహ సంబంధాలు', 'subtitle': 'Christian Marriage Alliances', 'image': 'assets/icon/svg/register.svg', 'page': 'MarriagePage' },
      { 'title': 'వివాహ సంబంధం నమోదు', 'subtitle': 'Register Marriage Profile', 'image': 'assets/icon/svg/register.svg', 'page': 'AddmarriagePage' },
      { 'title': 'కౌన్సిలర్ / డాక్టర్ నమోదు', 'subtitle': 'Register as Counsellor', 'image': 'assets/icon/svg/employee.svg', 'page': 'DoctorregisterPage' },
      { 'title': 'క్రిస్టియన్ ఆసుపత్రులు', 'subtitle': 'Christian Hospitals Directory', 'image': 'assets/icon/svg/services.svg', 'page': 'HospitalsPage' },
      { 'title': 'క్రిస్టియన్ ఆసుపత్రి నమోదు', 'subtitle': 'Register Christian Hospital', 'image': 'assets/icon/svg/register.svg', 'page': 'HospitalRegisterPage' },
      { 'title': 'మీకు మా సహాయం', 'subtitle': 'Helping Hands & Support', 'image': 'assets/icon/svg/helping-hand.svg', 'page': 'HelpinghandsPage' },
      { 'title': 'చర్చి పర్మిషన్ గవర్నమెంట్ ఆర్డర్స్', 'subtitle': 'Govt Orders & Church Permissions', 'image': 'assets/icon/svg/governmental.svg', 'page': 'ChurchgoPage' },
      { 'title': 'యాప్ ఎలా ఉపయోగించాలి', 'subtitle': 'App & Website Help Guide', 'image': 'assets/icon/svg/cloud-computing.svg', 'page': 'WebhelpPage' },
      { 'title': 'మీ చర్చికి మా టెక్నికల్ సొల్యూషన్స్', 'subtitle': 'Technical Church Solutions', 'image': 'assets/icon/svg/employee.svg', 'page': 'TechsolPage' },
      { 'title': 'ఫోటో గ్యాలరీ', 'subtitle': 'JBAC Photo Gallery', 'image': 'assets/icon/svg/picture.svg', 'page': 'GalleryPage' },
      { 'title': 'వీడియో గ్యాలరీ', 'subtitle': 'Video Gallery & Sermons', 'image': 'assets/icon/svg/video.svg', 'page': 'VideoGalleryPage' },
      { 'title': 'క్రైస్తవ వార్తలు', 'subtitle': 'Latest Christian News', 'image': 'assets/icon/svg/news.svg', 'page': 'NewsPage' },
      { 'title': 'క్రైస్తవులపై దాడుల నమోదు', 'subtitle': 'Report Attacks on Christians', 'image': 'assets/icon/svg/organisation.svg', 'page': 'AddattacksPage' },
      { 'title': 'JBAC వింగ్స్ సమాచారం', 'subtitle': 'JBAC Wings & Leadership', 'image': 'assets/icon/svg/project-manager.svg', 'page': 'WingPage' },
      { 'title': 'మమ్మల్ని సంప్రదించండి', 'subtitle': 'Contact JBAC Helpline', 'image': 'assets/icon/svg/contact-us.svg', 'page': 'ContactPage' },
    ];

    if (this.service && typeof this.service.updatecount === 'function') {
      try {
        this.service.updatecount().subscribe(() => {});
      } catch (e) {
        console.warn('updatecount error:', e);
      }
    }
  }

  initializeApp() {
    this.platform.ready().then(() => {
      // this.statusBar.styleDefault();
      this.statusBar.backgroundColorByHexString('#00548F'); // Set color to blue
      this.splashScreen.hide();
      if (this.nav && !this.nav.getActive()) {
        this.nav.setRoot('HomePage');
      }

      this.platform.registerBackButtonAction(() => {
        if (this.menuCtrl && this.menuCtrl.isOpen()) {
          this.menuCtrl.close();
          return;
        }
        const activePortal = (this.ionicApp._modalPortal && this.ionicApp._modalPortal.getActive()) ||
                             (this.ionicApp._overlayPortal && this.ionicApp._overlayPortal.getActive()) ||
                             (this.ionicApp._loadingPortal && this.ionicApp._loadingPortal.getActive());
        if (activePortal) {
          activePortal.dismiss().catch(() => {});
          return;
        }
        const activeNav = (this.app && this.app.getActiveNavs && this.app.getActiveNavs()[0]) || this.nav;
        if (activeNav && activeNav.canGoBack()) {
          activeNav.pop();
          return;
        }
        const view = activeNav ? activeNav.getActive() : null;
        if (view && view.id !== 'HomePage') {
          activeNav.setRoot('HomePage');
        } else {
          this.platform.exitApp();
        }
      }, 101);
    });
  }

  openPage(page) {
    if (page === 'ProfilePage') {
      const uid = localStorage.getItem('usr_id');
      if (!uid || uid === ' ' || uid === 'null' || uid === 'undefined') {
        this.nav.push('LoginPage');
        return;
      }
    }
    this.nav.push(page);
  }


}
