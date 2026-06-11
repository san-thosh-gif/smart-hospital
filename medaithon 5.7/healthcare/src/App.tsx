import DoctorPatientFollowUp from "./pages/doctor/DoctorPatientFollowUp";
          <Route path="/doctor/patient-follow-up" element={<DoctorPatientFollowUp />} />
import DoctorAdverseDrugReactionInbox from "./pages/doctor/DoctorAdverseDrugReactionInbox";
import PatientAdverseDrugReaction from "./pages/patient/PatientAdverseDrugReaction";
import SupplyChainManagement from "./pages/services/SupplyChainManagement";
import CorporateTieUp from "./pages/CorporateTieUp";
import ManagementDashboardHub from "./pages/services/ManagementDashboardHub";
import QualityCompliance from "./pages/services/QualityCompliance";
import UnifiedOperationalView from "./pages/services/UnifiedOperationalView";
import DigitalAccreditation from "./pages/DigitalAccreditation";
import TransplantCaseManagement from "./pages/services/TransplantCaseManagement";
import CSSDLaundryHub from "./pages/services/CSSDLaundryHub";
import CSSD from "./pages/services/CSSD";
import Laundry from "./pages/services/Laundry";
import MortuaryLogin from "./pages/services/MortuaryLogin";
import MortuaryDashboard from "./pages/services/MortuaryDashboard";
import BiomedicalWasteManagement from "./pages/services/BiomedicalWasteManagement";
          <Route path="/services/biomedical-waste" element={<BiomedicalWasteManagement />} />
import PatientDischargeSummary from "./pages/patient/PatientDischargeSummary";
import DoctorDischargeSummary from "./pages/doctor/DoctorDischargeSummary";
import OutsourcedTestLogin from "./pages/lab/OutsourcedTestLogin";
import OutsourcedTestDashboard from "./pages/lab/OutsourcedTestDashboard";
import PatientOutpatient from "./pages/patient/PatientOutpatient";
          <Route path="/patient/outpatient" element={<PatientOutpatient />} />
import BiomedicalLogin from "./pages/biomedical/BiomedicalLogin";
import BiomedicalDashboard from "./pages/biomedical/BiomedicalDashboard";
import MedicalHealthCheck from "./pages/services/MedicalHealthCheck";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";

// Patient Portal Pages
import PatientLogin from "./pages/patient/PatientLogin";
import PatientDashboard from "./pages/patient/PatientDashboard";
import PatientAppointments from "./pages/patient/PatientAppointments";
import PatientBilling from "./pages/patient/PatientBilling";
import PatientPrescriptions from "./pages/patient/PatientPrescriptions";
import PatientLabRecords from "./pages/patient/PatientLabRecords";
import PatientDietNutrition from "./pages/patient/PatientDietNutrition";
import PatientFeedback from "./pages/patient/PatientFeedback";

// Doctor Portal Pages
import DoctorLogin from "./pages/doctor/DoctorLogin";
import DoctorDashboard from "./pages/doctor/DoctorDashboard";
import DoctorPatients from "./pages/doctor/DoctorPatients";
import DoctorCreatePrescription from "./pages/doctor/DoctorCreatePrescription";
import DoctorPhysiotherapy from "./pages/doctor/DoctorPhysiotherapy";
import DoctorOccupationalTherapy from "./pages/doctor/DoctorOccupationalTherapy";
import DoctorDutyAssignments from "./pages/doctor/DoctorDutyAssignments";
import DoctorEmergency from "./pages/doctor/DoctorEmergency";

// Pharmacy Pages
import PharmacyDashboard from "./pages/pharmacy/PharmacyDashboard";
import PharmacyInventory from "./pages/pharmacy/PharmacyInventory";
import PharmacyDispense from "./pages/pharmacy/PharmacyDispense";
import NarcoticsControl from "./pages/pharmacy/NarcoticsControl";

// Nurse Portal Pages
import NurseDashboard from "./pages/nurse/NurseDashboard";
import NurseLogin from "./pages/nurse/NurseLogin";
import NurseTasks from "./pages/nurse/NurseTasks";
import NurseHandovers from "./pages/nurse/NurseHandovers";

// Admin Portal Pages
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminOperations from "./pages/admin/AdminOperations";

// Hospital Services Pages
import EmergencyServices from "./pages/services/EmergencyServices";
import AmbulanceTracking from "./pages/services/AmbulanceTracking";
import ICUManagement from "./pages/services/ICUManagement";
import OTBooking from "./pages/services/OTBooking";
import BedBooking from "./pages/services/BedBooking";
import MortuaryRecords from "./pages/services/MortuaryRecords";
import OrganTransplant from "./pages/services/OrganTransplant";
import CSSDManagement from "./pages/services/CSSDManagement";
import LaundryManagement from "./pages/services/LaundryManagement";
import LaundryStatus from "./pages/services/LaundryStatus";
import SecurityControl from "./pages/services/SecurityControl";
import InsuranceClaims from "./pages/services/InsuranceClaims";
import ComplaintManagement from "./pages/services/ComplaintManagement";
import ServicesOverview from "./pages/services/ServicesOverview";
import WardOccupancy from "./pages/services/WardOccupancy";
import MedicoLegal from "./pages/services/MedicoLegal";
import AMA from "./pages/services/AMA";
import BroughtDead from "./pages/services/BroughtDead";
import AmbulanceDispatch from "./pages/services/AmbulanceDispatch";
import AyushmanBharat from "./pages/schemes/AyushmanBharat";
import CMCHI from "./pages/schemes/CMCHI";
import JSSK from "./pages/schemes/JSSK";
import RBSK from "./pages/schemes/RBSK";
import NTEP from "./pages/schemes/NTEP";
import DigitalHealthIncentive from "./pages/schemes/DigitalHealthIncentive";
import PMDigitalHealthMission from "./pages/schemes/PMDigitalHealthMission";
import NOTTO from "./pages/schemes/NOTTO";
import DigitalHealthBlueprint from "./pages/schemes/DigitalHealthBlueprint";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          
          {/* Patient Routes */}
          <Route path="/patient/outpatient" element={<PatientOutpatient />} />
          <Route path="/patient/adverse-drug-reaction" element={<PatientAdverseDrugReaction />} />
          <Route path="/patient/login" element={<PatientLogin />} />
          <Route path="/patient/dashboard" element={<PatientDashboard />} />
          <Route path="/patient/appointments" element={<PatientAppointments />} />
          <Route path="/patient/billing" element={<PatientBilling />} />
          <Route path="/patient/prescriptions" element={<PatientPrescriptions />} />
          <Route path="/patient/lab-records" element={<PatientLabRecords />} />
          <Route path="/patient/diet-nutrition" element={<PatientDietNutrition />} />
          <Route path="/patient/feedback" element={<PatientFeedback />} />

          {/* Doctor Routes */}
          <Route path="/doctor/login" element={<DoctorLogin />} />
          <Route path="/doctor/dashboard" element={<DoctorDashboard />} />
          <Route path="/doctor/patients" element={<DoctorPatients />} />
          <Route path="/doctor/adverse-drug-reaction-inbox" element={<DoctorAdverseDrugReactionInbox />} />
    <Route path="/doctor/prescriptions" element={<DoctorCreatePrescription />} />
  <Route path="/doctor/physiotherapy" element={<DoctorPhysiotherapy />} />
  <Route path="/doctor/occupational-therapy" element={<DoctorOccupationalTherapy />} />
          <Route path="/doctor/duty-assignments" element={<DoctorDutyAssignments />} />
          <Route path="/doctor/emergency" element={<DoctorEmergency />} />

          {/* Pharmacy Routes */}
          <Route path="/pharmacy/dashboard" element={<PharmacyDashboard />} />
          <Route path="/pharmacy/inventory" element={<PharmacyInventory />} />
          <Route path="/pharmacy/dispense" element={<PharmacyDispense />} />
          <Route path="/pharmacy/narcotics" element={<NarcoticsControl />} />

          {/* Nurse Routes */}
          <Route path="/nurse/login" element={<NurseLogin />} />
          <Route path="/nurse/dashboard" element={<NurseDashboard />} />
          <Route path="/nurse/tasks" element={<NurseTasks />} />
          <Route path="/nurse/handovers" element={<NurseHandovers />} />

          {/* Admin Routes */}
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="/admin/operations" element={<AdminOperations />} />

          {/* Service Routes */}
          <Route path="/services/supply-chain-management" element={<SupplyChainManagement />} />
          <Route path="/services/biomedical-waste" element={<BiomedicalWasteManagement />} />
          <Route path="/services/transplant-case" element={<TransplantCaseManagement />} />
          <Route path="/services/cssd-laundry" element={<CSSDLaundryHub />} />
          <Route path="/services/cssd" element={<CSSD />} />
          <Route path="/services/laundry" element={<Laundry />} />
          <Route path="/services/management-dashboard" element={<ManagementDashboardHub />} />
          <Route path="/services/quality-compliance" element={<QualityCompliance />} />
          <Route path="/services/unified-operational-view" element={<UnifiedOperationalView />} />
          <Route path="/services/medical-health-check" element={<MedicalHealthCheck />} />
          <Route path="/ambulance-dispatch" element={<AmbulanceDispatch />} />
          <Route path="/brought-dead" element={<BroughtDead />} />
          <Route path="/ama" element={<AMA />} />
          <Route path="/medico-legal" element={<MedicoLegal />} />
          <Route path="/services" element={<ServicesOverview />} />
          <Route path="/emergency" element={<EmergencyServices />} />
          <Route path="/ambulance" element={<AmbulanceTracking />} />
          <Route path="/icu" element={<ICUManagement />} />
          <Route path="/ot-booking" element={<OTBooking />} />
          <Route path="/bed-booking" element={<BedBooking />} />
          <Route path="/mortuary" element={<MortuaryRecords />} />
          <Route path="/organ-transplant" element={<OrganTransplant />} />
          <Route path="/cssd" element={<CSSDManagement />} />
          <Route path="/laundry" element={<LaundryManagement />} />
          <Route path="/laundry-status" element={<LaundryStatus />} />
          <Route path="/security" element={<SecurityControl />} />
          <Route path="/insurance" element={<InsuranceClaims />} />
          <Route path="/complaints" element={<ComplaintManagement />} />
          <Route path="/ward-occupancy" element={<WardOccupancy />} />

          {/* Biomedical Equipment Management */}
          <Route path="/biomedical-login" element={<BiomedicalLogin />} />
          <Route path="/biomedical-dashboard" element={<BiomedicalDashboard />} />
          {/* Outsourced Test Lab Team */}
          <Route path="/outsourced-test-login" element={<OutsourcedTestLogin />} />
          <Route path="/outsourced-test-dashboard" element={<OutsourcedTestDashboard />} />
          {/* Discharge Summary */}
          <Route path="/patient/discharge-summary" element={<PatientDischargeSummary />} />
          <Route path="/doctor/discharge-summary" element={<DoctorDischargeSummary />} />
          {/* Mortuary Record Management */}
          <Route path="/services/mortuary-login" element={<MortuaryLogin />} />
          <Route path="/services/mortuary-dashboard" element={<MortuaryDashboard />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="/corporate-tie-up" element={<CorporateTieUp />} />
          <Route path="/digital-accreditation" element={<DigitalAccreditation />} />
          <Route path="/schemes/ayushman-bharat" element={<AyushmanBharat />} />
          <Route path="/schemes/cmchi" element={<CMCHI />} />
          <Route path="/schemes/jssk" element={<JSSK />} />
          <Route path="/schemes/rbsk" element={<RBSK />} />
          <Route path="/schemes/ntep" element={<NTEP />} />
          <Route path="/schemes/digital-health-incentive" element={<DigitalHealthIncentive />} />
          <Route path="/schemes/pm-digital-health-mission" element={<PMDigitalHealthMission />} />
          <Route path="/schemes/notto" element={<NOTTO />} />
          <Route path="/schemes/digital-health-blueprint" element={<DigitalHealthBlueprint />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
