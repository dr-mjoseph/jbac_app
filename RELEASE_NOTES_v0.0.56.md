# Release Notes - JBAC Mobile & Web Application v0.0.56

**Release Date:** December 1, 2026  
**Build Target:** Android API Level 36 (`targetSdkVersion 36`)  
**Version Code:** `56`  
**Version Name:** `0.0.56`  
**Package Name:** `io.ionic.starterjbac`

---

## Key Updates in v0.0.56

1. **Christian Hospitals Registration (`HospitalRegisterPage` & `https://jbac.in/hospitalregister`)**:
   - **Registration Status Radios (`YES` / `NO`)**: Replaced the mandatory Doctor Registration Number and Hospital Registration Number text fields with required **`Doctor Registered: YES / NO`** and **`Hospital Registered: YES / NO`** options (and made legacy registration number columns nullable in AWS RDS `christian_hospitals`).
   - **Expanded Specializations**: Expanded `HOSPITAL_SPECIALIZATION_OPTIONS` to 40+ medical & surgical specializations with searchable multi-select dropdown support + custom tag input on both Web and Mobile.
   - **Full `addinstitute`-Style Cascading Address Section**:
     - Replaced simple state/district inputs with the full cascading Address layout matching `https://jbac.in/addinstitute`:
       1. `రాష్ట్రం / State *` (`ఆంధ్రప్రదేశ్ - AP`, `తెలంగాణ - TG`)
       2. `Select Districts *` (Dependent district list)
       3. `నియోజకవర్గం ఎంచుకోండి *` (Dependent constituency)
       4. `గూగుల్ లొకేషన్ లింక్ (Google Location Link)` + **`📍 ప్రస్తుత లొకేషన్`** button (`getCurrentLocation()`)
       5. `Select Mandal *` (Dependent mandal)
       6. `పంచాయతీ ఎంచుకోండి *` (Dependent panchayat / village)
       7. `పూర్తి చిరునామా (Hospital Address) *`
2. **Christian Hospitals Directory (`HospitalsPage` & `https://jbac.in/hospitals`)**:
   - Added a **`స్పెషలైజేషన్ (Specialization)`** dropdown filter right alongside **`వైద్య సేవలు (Services)`** in the filter bar (containing the expanded 40+ specializations + any custom registered values).
   - Updated directory cards to show `Hospital Registered: YES / NO`, `Doctor Registered: YES / NO`, cascading Panchayat / Mandal / Constituency / District / State details, and a direct clickable **`📍 Google Location`** map button when provided.

---

## Signed Mobile Release Deliverables

- **Signed Release APK**: `jbacApp-0.0.56.apk` (`130,705,361` bytes; 4-byte zipalign verified; `apksigner verify` v2 + v3 verified)
- **Signed Release AAB**: `jbacApp-0.0.56.aab` (`127,741,406` bytes; signed via `jarsigner` (`SHA256withRSA`) with `Jbac.keystore`)
- **Google Play Bundle**: `appreleasesigned.aab` (`127,741,406` bytes; verified with `jarsigner -verify`)

---

## Verification & Compliance

- **Target SDK**: `36` (`targetSdkVersion: '36'`)
- **Minimum SDK**: `24` (`minSdkVersion 24`)
- **Version Code**: `56`
- **Version Name**: `0.0.56`
