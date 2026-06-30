import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { OgrenciService } from './ogrenci';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule], 
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  ogrenciler: any[] = [];
  
  // Formdan gelecek veriyi tutacak taslak
  yeniOgrenci = { ad: '', bolum: '' }; 

  constructor(
    private ogrenciService: OgrenciService,
    private cdr: ChangeDetectorRef 
  ) {}

  ngOnInit(): void {
    this.ogrencileriGetir();
  }

  ogrencileriGetir(): void {
    this.ogrenciService.getOgrenciler().subscribe({
      next: (data) => {
        this.ogrenciler = data;
        this.cdr.detectChanges(); 
      },
      error: (hata) => console.error('Veri çekilirken hata oluştu:', hata)
    });
  }

  // Kaydet butonuna basılınca çalışacak metod
  kaydet(): void {
    this.ogrenciService.ogrenciEkle(this.yeniOgrenci).subscribe({
      next: (cevap) => {
        console.log('Öğrenci eklendi!', cevap);
        this.ogrencileriGetir(); // Listeyi yenilemek için tekrar çağrılıyor
        this.yeniOgrenci = { ad: '', bolum: '' }; 
      },
      error: (hata) => console.error('Eklerken hata oldu:', hata)
    });
  }
  sil(id:number): void{
    this.ogrenciService.ogrenciSil(id).subscribe({
      next: () => {
        console.log(id + ' idli öğrenci başarıyla silindi!');
        this.ogrencileriGetir();
      },
      error: (hata) => console.error('Silinirken hata oluştu', hata)
    });
  }
}