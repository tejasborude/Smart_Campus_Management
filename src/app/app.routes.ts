import { Routes } from '@angular/router';
import { MainLayout } from './layout/main-layout/main-layout';
import { StudentList } from './pages/student-list/student-list';
import { TeacherList } from './pages/teacher-list/teacher-list';
import { CourseList } from './pages/course-list/course-list';
import { ClassList } from './pages/class-list/class-list';
import { LibraryList } from './pages/library-list/library-list';
import { Login } from './pages/login/login';
import { Register } from './pages/register/register';
import { authGuard } from './guards/auth-guard';

export const routes: Routes = [

  {
    path: 'login',
    component: Login,
    data: { title: 'Login' }
  },

  {
    path: 'register',
    component: Register,
    data: { title: 'Register' }
  },

  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },

  {
    path: '',
    component: MainLayout,
    canActivate: [authGuard],
    children: [
      {
        path: '',
        redirectTo: 'students',
        pathMatch: 'full'
      },
      {
        path: 'students',
        component: StudentList,
        data: { title: 'Students' }
      },
      {
        path: 'teachers',
        component: TeacherList,
        data: { title: 'Teachers' }
      },
      {
        path: 'courses',
        component: CourseList,
        data: { title: 'Courses' }
      },
      {
        path: 'classes',
        component: ClassList,
        data: { title: 'Classes' }
      },
      {
        path: 'library',
        component: LibraryList,
        data: { title: 'Library' }
      }
    ]
  }

];
