import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';

const Toast = Swal.mixin({
  toast: true,
  position: 'top-end',
  showConfirmButton: false,
  timer: 3000,
  timerProgressBar: true
});

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  setSession(token: string, email: string): void {
    localStorage.setItem('token', token);
    localStorage.setItem('email', email);
  }

  getEmail(): string | null {
    return localStorage.getItem('email');
  }

  clearSession(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('email');
  }

  confirmLogout(router: Router): void {
    Swal.fire({
      iconHtml: '<i class="bi bi-box-arrow-right"></i>',
      icon: 'warning',
      title: 'Log out?',
      text: 'You will need to sign in again to access your account.',
      showCancelButton: true,
      confirmButtonText: 'Log out',
      cancelButtonText: 'Cancel',
      reverseButtons: true,
      focusCancel: true,
      buttonsStyling: false,
      customClass: {
        popup: 'logout-swal-popup',
        icon: 'logout-swal-icon',
        title: 'logout-swal-title',
        htmlContainer: 'logout-swal-text',
        actions: 'logout-swal-actions',
        confirmButton: 'logout-swal-confirm',
        cancelButton: 'logout-swal-cancel'
      }
    }).then((result) => {
      if (result.isConfirmed) {
        this.clearSession();
        Toast.fire({ icon: 'success', title: 'Logged out successfully' });
        router.navigate(['/login']);
      }
    });
  }
}
