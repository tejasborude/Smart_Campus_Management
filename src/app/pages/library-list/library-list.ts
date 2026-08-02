import { Component, OnInit, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LibraryService } from './library.service';

@Component({
  selector: 'app-library-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './library-list.html',
  styleUrl: './library-list.css'
})
export class LibraryList implements OnInit {

  Allbooks = signal<any[]>([]);

  pageSize = 10;
  currentPage = signal(1);

  totalItems = computed(() => this.Allbooks().length);
  totalPages = computed(() => Math.max(1, Math.ceil(this.totalItems() / this.pageSize)));

  pagedBooks = computed(() => {
    const start = (this.currentPage() - 1) * this.pageSize;
    return this.Allbooks().slice(start, start + this.pageSize);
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

  constructor(private bookservice: LibraryService) {

  }

  ngOnInit(): void {
    this.getAllbooks();
  }

  getAllbooks() {
    this.bookservice.getBooks().subscribe({
      next: (res: any) => {
        this.Allbooks.set(res.data);
        this.currentPage.set(1);
      },
      error: (err) => {
        console.log(err)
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
