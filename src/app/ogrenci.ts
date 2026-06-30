import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class OgrenciService {

  // Spring Boot API adresimiz (Controller'da yazdığımız adres)
  private apiUrl = 'http://localhost:8080/api/ogrenciler';

  // HttpClient nesnesini Angular'dan "Dependency Injection" ile istiyoruz
  constructor(private http: HttpClient) { }

  // Backend'den öğrenci listesini getirecek metod
  getOgrenciler(): Observable<any> {
    return this.http.get(this.apiUrl);
  }
  ogrenciEkle(yeniOgrenci: any) : Observable<any> {
    return this.http.post(this.apiUrl, yeniOgrenci);
  }
  ogrenciSil(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}