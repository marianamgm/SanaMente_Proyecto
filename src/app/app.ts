import { AfterViewInit, Component } from '@angular/core';
import { ClinicalNotesComponent } from './components/clinical-notes/clinical-notes';
import { ClinicalTimelineComponent } from './components/clinical-timeline/clinical-timeline';
import { FamilyPortalComponent } from './components/family-portal/family-portal';
import { InternmentComponent } from './components/internment/internment';
import { PatientDirectoryComponent } from './components/patient-directory/patient-directory';
import { ReportsComponent } from './components/reports/reports';
import { SpecialistsComponent } from './components/specialists/specialists';
import { initializeSanamenteDemo } from './demo-controller';

@Component({
  selector: 'app-root',
  imports: [
    PatientDirectoryComponent,
    SpecialistsComponent,
    InternmentComponent,
    ClinicalNotesComponent,
    ClinicalTimelineComponent,
    ReportsComponent,
    FamilyPortalComponent,
  ],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements AfterViewInit {
  ngAfterViewInit(): void {
    initializeSanamenteDemo();
  }
}