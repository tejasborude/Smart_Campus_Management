import { Component, OnInit, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TeacherService } from './teacher.service';

@Component({
  selector: 'app-teacher-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './teacher-list.html',
  styleUrl: './teacher-list.css',
})
export class TeacherList implements OnInit {

  teacherlist = signal<any[]>([]);

  pageSize = 10;
  currentPage = signal(1);

  totalItems = computed(() => this.teacherlist().length);
  totalPages = computed(() => Math.max(1, Math.ceil(this.totalItems() / this.pageSize)));

  pagedTeachers = computed(() => {
    const start = (this.currentPage() - 1) * this.pageSize;
    return this.teacherlist().slice(start, start + this.pageSize);
  });

  visiblePages = computed(() => {
    const total = this.totalPages();
    const current = this.currentPage();
    const maxVisible = 5;

    let start = Math.max(1, current - Math.floor(maxVisible / 2));
    const end = Math.min(total, start + maxVisible - 1);
    start = Math.max(1, end - maxVisible + 1);

    return Array.from({ length: end - start + 1 }, (_, i) => start + i);
  });

  constructor(private teacherService: TeacherService) {

  }

  ngOnInit() {
    this.getAllTeachers();
  }

   getAllTeachers() {
    this.teacherService.getTeachers().subscribe({
      next: (res: any) => {
        this.teacherlist.set(res.data);
        this.currentPage.set(1);
      },
      error: (err) => {
        console.log(err);
      }
    });
  }

  goToPage(page: number): void {
    if (page < 1 || page > this.totalPages()) return;
    this.currentPage.set(page);
  }

  prevPage(): void {
    this.goToPage(this.currentPage() - 1);
  }

  nextPage(): void {
    this.goToPage(this.currentPage() + 1);
  }

}
