import { Routes, Route, Navigate } from 'react-router-dom';
import PrivateRoute from './PrivateRoute';
import { ROLES } from '../utils/constants';


// Auth
import Login from '../pages/auth/Login';

// Layouts
import SuperAdminLayout from '../layouts/SuperAdminLayout';
import AdminLayout from '../layouts/AdminLayout';
import TeacherLayout from '../layouts/TeacherLayout';
import ParentLayout from '../layouts/ParentLayout';
import StudentLayout from '../layouts/StudentLayout';

// Super Admin
import SuperAdminDashboard from '../pages/superAdmin/Dashboard';
import Ecoles from '../pages/superAdmin/Ecoles';
import CreateEcole from '../pages/superAdmin/CreateEcole';

// Admin
import AdminDashboard from '../pages/admin/Dashboard';
import Eleves from '../pages/admin/Eleves';
import Enseignants from '../pages/admin/Enseignants';
import Classes from '../pages/admin/Classes';
import Inscriptions from '../pages/admin/Inscriptions';
import AdminPaiements from '../pages/admin/Paiements';

// Enseignant
import EnseignantDashboard from '../pages/enseignant/Dashboard';
import Cours from '../pages/enseignant/Cours';
import Presences from '../pages/enseignant/Presences';

// Parent
import ParentDashboard from '../pages/parent/Dashboard';
import Enfants from '../pages/parent/Enfants';
import ParentPaiements from '../pages/parent/Paiements';

// Élève
import EleveDashboard from '../pages/eleve/Dashboard';
import EleveCours from '../pages/eleve/Cours';

const AppRoutes = () => (
  <Routes>
    <Route path="/login" element={<Login />} />

    {/* Super Admin */}
    <Route path="/super-admin" element={
      <PrivateRoute allowedRoles={[ROLES.SUPER_ADMIN]}>
        <SuperAdminLayout />
      </PrivateRoute>
    }>
      <Route index element={<SuperAdminDashboard />} />
      <Route path="ecoles" element={<Ecoles />} />
      <Route path="ecoles/create" element={<CreateEcole />} />
    </Route>

    {/* Admin */}
    <Route path="/admin" element={
      <PrivateRoute allowedRoles={[ROLES.ADMIN]}>
        <AdminLayout />
      </PrivateRoute>
    }>
      <Route index element={<AdminDashboard />} />
      <Route path="eleves" element={<Eleves />} />
      <Route path="enseignants" element={<Enseignants />} />
      <Route path="classes" element={<Classes />} />
      <Route path="inscriptions" element={<Inscriptions />} />
      <Route path="paiements" element={<AdminPaiements />} />
    </Route>

    {/* Enseignant */}
    <Route path="/enseignant" element={
      <PrivateRoute allowedRoles={[ROLES.ENSEIGNANT]}>
        <TeacherLayout />
      </PrivateRoute>
    }>
      <Route index element={<EnseignantDashboard />} />
      <Route path="cours" element={<Cours />} />
      <Route path="presences" element={<Presences />} />
    </Route>

    {/* Parent */}
    <Route path="/parent" element={
      <PrivateRoute allowedRoles={[ROLES.PARENT]}>
        <ParentLayout />
      </PrivateRoute>
    }>
      <Route index element={<ParentDashboard />} />
      <Route path="enfants" element={<Enfants />} />
      <Route path="paiements" element={<ParentPaiements />} />
    </Route>

    {/* Élève */}
    <Route path="/eleve" element={
      <PrivateRoute allowedRoles={[ROLES.ELEVE]}>
        <StudentLayout />
      </PrivateRoute>
    }>
      <Route index element={<EleveDashboard />} />
      <Route path="cours" element={<EleveCours />} />
    </Route>

    <Route path="*" element={<Navigate to="/login" replace />} />
  </Routes>
);

export default AppRoutes;