import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class FlaskService {
  constructor(private http: HttpClient) {}
  getProfilo() {
    return this.http.get('https://effective-space-enigma-5gv75gvq475gc4xjv-5000.app.github.dev/profilo');
  }
}
