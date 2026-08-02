import { Component, Input, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { MenuService } from './menu-service';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.css',
})
export class Sidebar {


  menulist = signal<any[]>([]);
  @Input() open = false;

  constructor(
    private router: Router,
    private authService: AuthService,
    private menuService: MenuService
  ) { }

  ngOnInit(){
    this.getAllmenu();
  }

  logout(): void {
    this.authService.confirmLogout(this.router);
  }

  getAllmenu() {
    this.menuService.getMenuItems().subscribe({
      next: (res: any) => {
        this.menulist.set(res.data);
      },
      error: (err) => {
        console.log(err);
      }
    });
  }

}
